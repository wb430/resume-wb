import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import UnoCSS from 'unocss/vite'

// https://vite.dev/config/
export default defineConfig({
  // base:'./',
  plugins: [vue(),UnoCSS()],
  build:{
    outDir:'dist',
    minify:'esbuild',
    //小于4kb的图片转为base64编码，减少网络请求
    assetsInlineLimit:4096,
  }
})
