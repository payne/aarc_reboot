const pluginRss = require("@11ty/eleventy-plugin-rss");

module.exports = function(eleventyConfig) {
  // Register RSS plugin
  eleventyConfig.addPlugin(pluginRss);

  // Copy CSS to output
  eleventyConfig.addPassthroughCopy("src/css");

  // Copy JavaScript to output
  eleventyConfig.addPassthroughCopy("src/js");

  // Copy data files to output
  eleventyConfig.addPassthroughCopy("src/_data");

  eleventyConfig.addPassthroughCopy("src/assets");

  // Copy image files in blog post directories to output
  eleventyConfig.addPassthroughCopy("src/blog/**/*.jpg");
  eleventyConfig.addPassthroughCopy("src/blog/**/*.png");
  eleventyConfig.addPassthroughCopy("src/blog/**/*.gif");

  // Blog collection sorted by date
  eleventyConfig.addCollection("blog", function(collectionApi) {
    return collectionApi.getFilteredByTag("blog").sort((a, b) => a.date - b.date);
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

  return {
    pathPrefix: "/aarc_reboot/",
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      layouts: "_layouts"
    }
  };
};
