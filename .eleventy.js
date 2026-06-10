const pluginRss = require("@11ty/eleventy-plugin-rss");
const buildConfig = require("./src/_data/buildConfig.js");

// Parse --pathprefix from command line arguments
function getPathPrefix() {
  const args = process.argv;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--pathprefix' && args[i + 1]) {
      return args[i + 1];
    }
    if (args[i].startsWith('--pathprefix=')) {
      return args[i].split('=')[1];
    }
  }
  return '/';
}

const pathPrefix = getPathPrefix();

module.exports = function(eleventyConfig) {
  // Register RSS plugin
  eleventyConfig.addPlugin(pluginRss);

  // URL filter that respects pathPrefix for both root-relative and relative URLs
  eleventyConfig.addFilter("url", function(url) {
    if (!url || url.startsWith("http://") || url.startsWith("https://") || url.startsWith("//")) {
      return url;
    }
    // Handle root-relative URLs (starting with /)
    if (url.startsWith("/")) {
      // Remove trailing slash from prefix if present, then add URL
      const prefix = pathPrefix.endsWith("/") ? pathPrefix.slice(0, -1) : pathPrefix;
      return prefix + url;
    }
    return url;
  });

  // Copy CSS to output
  eleventyConfig.addPassthroughCopy("src/css");

  // Copy JavaScript to output
  eleventyConfig.addPassthroughCopy("src/js");

  // Copy banner.json to output root
  eleventyConfig.addPassthroughCopy({ "src/banner.json": "banner.json" });

  // Copy data files to output
  eleventyConfig.addPassthroughCopy("src/_data");

  eleventyConfig.addPassthroughCopy("src/assets");

  // Copy image files in blog post directories to output
  eleventyConfig.addPassthroughCopy("src/blog/**/*.jpg");
  eleventyConfig.addPassthroughCopy("src/blog/**/*.png");
  eleventyConfig.addPassthroughCopy("src/blog/**/*.gif");

  // Copy image files in why directory to output
  eleventyConfig.addPassthroughCopy("src/why/**/*.png");

  // Blog collection sorted by date
  // Excludes money articles when showMoneyDetails is false
  eleventyConfig.addCollection("blog", function(collectionApi) {
    return collectionApi.getFilteredByTag("blog")
      .filter(item => {
        // Exclude money articles when showMoneyDetails is false
        if (!buildConfig.showMoneyDetails && item.data.moneyArticle) {
          return false;
        }
        return true;
      })
      .sort((a, b) => a.date - b.date);
  });

  // Date formatting filter (uses UTC to match Eleventy's date handling)
  eleventyConfig.addFilter("dateFormat", function(date) {
    const d = new Date(date);
    return d.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC"
    });
  });

  // Excerpt filter — strips HTML and truncates to ~160 characters
  eleventyConfig.addFilter("excerpt", function(content) {
    if (!content) return "";
    const text = content.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
    if (text.length <= 160) return text;
    return text.substring(0, 160).replace(/\s+\S*$/, "") + "...";
  });

  // Slugify filter for tag URLs
  eleventyConfig.addFilter("slugify", function(str) {
    if (!str) return "";
    return str.toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]/g, "");
  });

  // Transform to rewrite root-relative URLs in HTML output (for markdown content)
  if (pathPrefix !== '/') {
    const prefix = pathPrefix.endsWith("/") ? pathPrefix.slice(0, -1) : pathPrefix;
    const escapedPrefix = prefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    eleventyConfig.addTransform("pathprefix", function(content, outputPath) {
      if (outputPath && outputPath.endsWith(".html")) {
        // Rewrite href="/..." and src="/..." but skip if already prefixed or external
        const pattern = new RegExp(`(href|src)="/(?!${escapedPrefix.slice(1)})(?!/)`, 'g');
        return content.replace(pattern, `$1="${prefix}/`);
      }
      return content;
    });
  }

  return {
    pathPrefix: pathPrefix,
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      layouts: "_layouts"
    }
  };
};
