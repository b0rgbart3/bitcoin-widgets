import { defineConfig } from 'tsup'

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    'components/BitcoinPrice/index': 'src/components/BitcoinPrice/index.ts',
    'components/BlockHeight/index': 'src/components/BlockHeight/index.ts',
    'components/HalvingCountdown/index': 'src/components/HalvingCountdown/index.ts',
  },
  format: ['esm', 'cjs'],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  external: ['react', 'react-dom'],
  treeshake: true,
  tsconfig: 'tsconfig.build.json',
  outDir: 'dist',
})
