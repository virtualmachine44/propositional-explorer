// import { defineConfig } from 'vite';
// import react from '@vitejs/plugin-react';
// import { fileURLToPath } from 'url';
// import { dirname, resolve } from 'path';
// import dts from 'vite-plugin-dts';

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = dirname(__filename);

// export default defineConfig({
//   plugins: [
//     react(),
//     dts({ 
//       tsconfigPath: resolve(__dirname, "tsconfig.lib.json") 
//     }),
//   ],
//   build: {
//     lib: {
//       entry: resolve(__dirname, "src/index.ts"),
//       formats: ["es", "umd"],
//       name: "PropositionalExplorer",
//       fileName: (format) => `propositional-explorer-vite.${format}.js`,
//     },
//     rollupOptions: {
//       external: ["react", "react-dom", "react-redux", "@reduxjs/toolkit", "zod"],
//       output: {
//         globals: {
//           react: "React",
//           "react-dom": "ReactDOM",
//           "react-redux": "ReactRedux",
//           "@reduxjs/toolkit": "RTK",
//           zod: "zod",
//         },
//         exports: "named",
//       },
//     },
//   },
// });

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';
import dts from 'vite-plugin-dts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig({
  plugins: [
    react(),
    dts({ 
      tsconfigPath: resolve(__dirname, "tsconfig.lib.json") 
    }),
  ],
  build: {
    lib: {
      entry: resolve(__dirname, "src/index.ts"),
      formats: ["es", "umd"],
      name: "PropositionalExplorer",
      fileName: (format) => `propositional-explorer-vite.${format}.js`,
    },
    rollupOptions: {
      external: ["react", "react-dom"],
      output: {
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
        },
      },
    },
  },
});