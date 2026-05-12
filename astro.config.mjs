import { defineConfig } from 'astro/config';

import tailwind from "@astrojs/tailwind";

// https://astro.build/config
export default defineConfig({
  server:{
    port: 4322,
  },
  integrations: [tailwind()],
  site: "https://planeshogarperu.com.pe",
  output: 'static',
  // outDir: './planeshogarperu.com.pe'
});