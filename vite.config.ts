import { defineConfig } from "vite";
import { cloudflare } from "@cloudflare/vite-plugin";
import solidPlugin from 'vite-plugin-solid';

export default defineConfig({
  plugins: [
    solidPlugin(),
    cloudflare()
  ],
});