module.exports = function (api) {
  api.cache(true);
  return {
    // babel-preset-expo đã tự xử lý class fields / private methods cho Hermes.
    // Không thêm @babel/plugin-transform-class-properties & co.: chúng ép class
    // fields sang defineProperty và gây lỗi "property is not configurable"
    // trong VirtualizedList (FlatList) trên React Native 0.88.
    presets: [['babel-preset-expo', { jsxImportSource: 'nativewind' }]],
  };
};
