#!/usr/bin/env python3
"""
Dead Link Checker for aksarbenarc.net

A command line utility that crawls the website, checks all links,
and reports dead links. Also generates a links.md file with all discovered links.

Usage:
    python check_links.py [--timeout SECONDS] [--output FILE]
"""

import argparse
import sys
from collections import defaultdict
from urllib.parse import urljoin, urlparse
import requests
from html.parser import HTMLParser


class LinkExtractor(HTMLParser):
    """Extract links from HTML content."""

    def __init__(self):
        super().__init__()
        self.links = []

    def handle_starttag(self, tag, attrs):
        attrs_dict = dict(attrs)
        if tag == 'a' and 'href' in attrs_dict:
            self.links.append(('a', attrs_dict['href'], attrs_dict.get('title', '')))
        elif tag == 'img' and 'src' in attrs_dict:
            self.links.append(('img', attrs_dict['src'], attrs_dict.get('alt', '')))
        elif tag == 'link' and 'href' in attrs_dict:
            self.links.append(('link', attrs_dict['href'], attrs_dict.get('rel', [''])))
        elif tag == 'script' and 'src' in attrs_dict:
            self.links.append(('script', attrs_dict['src'], ''))


def normalize_url(url, base_url):
    """Normalize a URL relative to a base URL."""
    if not url or url.startswith('#') or url.startswith('javascript:') or url.startswith('mailto:') or url.startswith('tel:'):
        return None
    return urljoin(base_url, url)


def is_internal_url(url, base_domain):
    """Check if a URL is internal to the base domain."""
    parsed = urlparse(url)
    return parsed.netloc == base_domain or parsed.netloc == ''


def check_link(url, timeout=10):
    """Check if a link is alive. Returns (status_code, error_message)."""
    try:
        response = requests.head(url, timeout=timeout, allow_redirects=True)
        # Some servers don't support HEAD, try GET if we get 405
        if response.status_code == 405:
            response = requests.get(url, timeout=timeout, allow_redirects=True, stream=True)
        return response.status_code, None
    except requests.exceptions.Timeout:
        return None, "Timeout"
    except requests.exceptions.ConnectionError:
        return None, "Connection Error"
    except requests.exceptions.TooManyRedirects:
        return None, "Too Many Redirects"
    except requests.exceptions.RequestException as e:
        return None, str(e)


def crawl_site(start_url, timeout=10):
    """
    Crawl the site starting from start_url.
    Returns dict of pages -> list of (link_type, url, description) tuples.
    """
    base_domain = urlparse(start_url).netloc
    visited = set()
    to_visit = [start_url]
    all_links = defaultdict(list)

    print(f"Crawling {start_url}...")
    print()

    while to_visit:
        current_url = to_visit.pop(0)

        if current_url in visited:
            continue

        visited.add(current_url)

        try:
            response = requests.get(current_url, timeout=timeout)
            if 'text/html' not in response.headers.get('content-type', ''):
                continue

            print(f"  Scanning: {current_url}")

            parser = LinkExtractor()
            parser.feed(response.text)

            for link_type, href, desc in parser.links:
                normalized = normalize_url(href, current_url)
                if normalized:
                    all_links[current_url].append((link_type, normalized, desc))

                    # Add internal HTML pages to crawl queue
                    if is_internal_url(normalized, base_domain):
                        parsed = urlparse(normalized)
                        # Only crawl HTML pages (no extension or .html)
                        path = parsed.path
                        if (normalized not in visited and
                            normalized not in to_visit and
                            (path.endswith('/') or path.endswith('.html') or '.' not in path.split('/')[-1])):
                            to_visit.append(normalized)

        except requests.exceptions.RequestException as e:
            print(f"  Error fetching {current_url}: {e}")

    return all_links


def check_all_links(all_links, timeout=10):
    """
    Check all discovered links for dead links.
    Returns list of (page, link_url, status_code, error) tuples for dead links.
    """
    # Get unique URLs to check
    urls_to_check = set()
    for page_links in all_links.values():
        for link_type, url, desc in page_links:
            if link_type == 'a':  # Only check anchor links, not resources
                urls_to_check.add(url)

    print(f"\nChecking {len(urls_to_check)} unique links...")
    print()

    # Check each URL
    url_status = {}
    for i, url in enumerate(sorted(urls_to_check), 1):
        status, error = check_link(url, timeout)
        url_status[url] = (status, error)

        status_str = str(status) if status else error
        symbol = "+" if status and status < 400 else "-"
        print(f"  [{i}/{len(urls_to_check)}] [{symbol}] {status_str}: {url[:80]}")

    # Compile dead links with their source pages
    dead_links = []
    for page, links in all_links.items():
        for link_type, url, desc in links:
            if link_type == 'a' and url in url_status:
                status, error = url_status[url]
                if status is None or status >= 400:
                    dead_links.append((page, url, status, error))

    return dead_links, url_status


def generate_markdown(all_links, url_status, output_file):
    """Generate a markdown file with all links."""

    # Categorize links
    internal_links = set()
    external_links = set()
    resource_links = set()
    base_domain = None

    for page in all_links:
        if not base_domain:
            base_domain = urlparse(page).netloc
        break

    for page, links in all_links.items():
        for link_type, url, desc in links:
            if link_type == 'a':
                if is_internal_url(url, base_domain):
                    internal_links.add(url)
                else:
                    external_links.add(url)
            else:
                resource_links.add((link_type, url))

    with open(output_file, 'w') as f:
        f.write("# Links Report for aksarbenarc.net\n\n")
        f.write(f"Generated by `check_links.py`\n\n")
        f.write("---\n\n")

        # Summary
        f.write("## Summary\n\n")
        f.write(f"- **Internal Links:** {len(internal_links)}\n")
        f.write(f"- **External Links:** {len(external_links)}\n")
        f.write(f"- **Resource Links (images, scripts, etc.):** {len(resource_links)}\n")
        f.write(f"- **Total Pages Crawled:** {len(all_links)}\n\n")

        # Dead links
        dead = [(url, status, error) for url, (status, error) in url_status.items()
                if status is None or status >= 400]
        if dead:
            f.write("## Dead Links\n\n")
            f.write("| URL | Status |\n")
            f.write("|-----|--------|\n")
            for url, status, error in sorted(dead):
                status_str = str(status) if status else error
                f.write(f"| {url} | {status_str} |\n")
            f.write("\n")

        # Internal links
        f.write("## Internal Links\n\n")
        for url in sorted(internal_links):
            status, error = url_status.get(url, (None, "Not checked"))
            status_str = str(status) if status else error
            symbol = "+" if status and status < 400 else "-" if status or error != "Not checked" else "?"
            f.write(f"- [{symbol}] {url}\n")
        f.write("\n")

        # External links
        f.write("## External Links\n\n")
        for url in sorted(external_links):
            status, error = url_status.get(url, (None, "Not checked"))
            status_str = str(status) if status else error
            symbol = "+" if status and status < 400 else "-" if status or error != "Not checked" else "?"
            f.write(f"- [{symbol}] {url}\n")
        f.write("\n")

        # Resource links
        f.write("## Resource Links\n\n")
        for link_type, url in sorted(resource_links):
            f.write(f"- [{link_type}] {url}\n")
        f.write("\n")

        # Links by page
        f.write("## Links by Page\n\n")
        for page in sorted(all_links.keys()):
            f.write(f"### {page}\n\n")
            links = all_links[page]
            if links:
                for link_type, url, desc in sorted(links, key=lambda x: x[1]):
                    desc_str = f" - {desc}" if desc and isinstance(desc, str) else ""
                    f.write(f"- [{link_type}] {url}{desc_str}\n")
            else:
                f.write("No links found.\n")
            f.write("\n")

    print(f"\nMarkdown report saved to: {output_file}")


def main():
    parser = argparse.ArgumentParser(
        description="Check aksarbenarc.net for dead links and generate a links report."
    )
    parser.add_argument(
        '--timeout', '-t',
        type=int,
        default=10,
        help='Timeout in seconds for each request (default: 10)'
    )
    parser.add_argument(
        '--output', '-o',
        type=str,
        default='links.md',
        help='Output markdown file (default: links.md)'
    )
    parser.add_argument(
        '--url', '-u',
        type=str,
        default='https://aksarbenarc.net/',
        help='Starting URL to crawl (default: https://aksarbenarc.net/)'
    )

    args = parser.parse_args()

    print("=" * 60)
    print("Dead Link Checker for aksarbenarc.net")
    print("=" * 60)
    print()

    # Crawl the site
    all_links = crawl_site(args.url, args.timeout)

    # Check all links
    dead_links, url_status = check_all_links(all_links, args.timeout)

    # Generate markdown report
    generate_markdown(all_links, url_status, args.output)

    # Print summary
    print()
    print("=" * 60)
    print("SUMMARY")
    print("=" * 60)
    print(f"Pages crawled: {len(all_links)}")
    print(f"Total links checked: {len(url_status)}")

    working = sum(1 for s, e in url_status.values() if s and s < 400)
    broken = sum(1 for s, e in url_status.values() if s is None or s >= 400)

    print(f"Working links: {working}")
    print(f"Broken links: {broken}")

    if dead_links:
        print()
        print("DEAD LINKS FOUND:")
        print("-" * 40)
        for page, url, status, error in dead_links:
            status_str = str(status) if status else error
            print(f"  [{status_str}] {url}")
            print(f"      Found on: {page}")
        print()
        return 1
    else:
        print()
        print("No dead links found!")
        return 0


if __name__ == '__main__':
    sys.exit(main())
