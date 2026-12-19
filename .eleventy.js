const esbuild = require("esbuild");
module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("_src/_includes/");
  eleventyConfig.addPassthroughCopy("./_src/css/");
  // Bundle Three.js before every 11ty build
  eleventyConfig.on("eleventy.before", async () => {
    await esbuild.build({
      entryPoints: ["_src/threeScene.js"],
      bundle: true,
      minify: true,
      format: "esm",
      outdir: "_site/js",
      sourcemap: true,
    });
  });

  /* ebb: 2026-12-19: This is for petite-vue and islands */
  eleventyConfig.addPassthroughCopy({
    "node_modules/@11ty/is-land/is-land.js": "js/is-land.js",
    "node_modules/petite-vue/dist/petite-vue.es.js": "js/petite-vue.js",
  });

  // Re-run the build when the scene file changes during npm run start
  eleventyConfig.addWatchTarget("./_src/threeScene.js");
  eleventyConfig.addPassthroughCopy("./_src/img");
  eleventyConfig.addPassthroughCopy({
    "node_modules/@11ty/is-land/is-land.js": "js/is-land.js",
    "node_modules/petite-vue/dist/petite-vue.es.js": "js/petite-vue.js",
  });

  return {
    dir: {
      input: "_src",
      output: "_site",
    },
  };
};
