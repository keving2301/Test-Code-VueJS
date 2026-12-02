const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  // Fixed dev port for this project; the map of all local projects is in ~/Projects/PORTS.md
  devServer: { port: 4500 },
})
