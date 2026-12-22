module.exports = {
  webpack: {
    configure: webpackConfig => {
      const fileLoader = webpackConfig.module.rules
        .flatMap(rule => rule.oneOf || [])
        .flatMap(rule => (Array.isArray(rule.use) ? rule.use : []))
        .find(({ loader }) => loader && loader.includes('file-loader'));

      if (!fileLoader || !fileLoader.options) {
        throw new Error('Unable to find CRA SVG file-loader options');
      }

      fileLoader.options.name =
        'static/media/[name].[sha256:hash:hex:8].[ext]';

      return webpackConfig;
    },
  },
};
