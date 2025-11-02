module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ["babel-preset-expo", { jsxImportSource: "nativewind" }],
      "nativewind/babel",
    ],
    plugins: [
      // Use Reanimated's plugin which includes worklets functionality
      "react-native-reanimated/plugin",
    ],
  };
};
