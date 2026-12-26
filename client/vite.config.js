import path from 'path'
import { defineConfig } from 'vite'
import basicSsl from '@vitejs/plugin-basic-ssl';
import react from '@vitejs/plugin-react-swc';
import codegen from 'vite-plugin-graphql-codegen';
// const codegen = require("vite-plugin-graphql-codegen")
// https://vitejs.dev/config/
export default defineConfig({
  optimizeDeps: {
    include: [
      "@emotion/react",
      "@emotion/styled",
      '@mui/material/Tooltip'
    ]
  },
  plugins: [
    basicSsl(),
    codegen({
      runOnBuild: false
    }),
    react()],
  resolve: {
    alias: {
      "~": path.resolve(__dirname, "src/"),
      '@app': path.resolve(__dirname, "src/")
    }
  },
  server: {
    open: true,
    port: 3000,
    hmr: {
      host: "localhost",
      protocol: "wss",
    },
  },
})
