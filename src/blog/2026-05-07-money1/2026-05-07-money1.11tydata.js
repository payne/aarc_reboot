const buildConfig = require("../../_data/buildConfig.js");

module.exports = {
  eleventyComputed: {
    // Don't generate this page when showMoneyDetails is false
    permalink: function(data) {
      if (!buildConfig.showMoneyDetails) {
        return false;
      }
      return data.permalink;
    }
  }
};
