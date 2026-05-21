import { createSystem, defineConfig, defaultConfig } from '@chakra-ui/react';

const config = defineConfig({
  theme: {
    tokens: {
      colors: {
        brand: {
          50: { value: '#E0E7FF' },
          100: { value: '#C5D0FF' },
          200: { value: '#AAB8FF' },
          300: { value: '#8F9FFF' },
          400: { value: '#7487FF' },
          500: { value: '#5B5FFF' },
          600: { value: '#494CCF' },
          700: { value: '#383A9F' },
          800: { value: '#27286F' },
          900: { value: '#16173F' },
        },
        primary: { value: '#5B5FFF' },
        background: { value: '#1A202C' },
        textLight: { value: '#E2E8F0' },
        accent: { value: '#00FFC0' },
      },
    },
    semanticTokens: {
      colors: {
        bg: { value: '{colors.background}' },
        fg: { value: '{colors.textLight}' },
      },
    },
  },
});

const modernDarkTheme = createSystem(defaultConfig, config);

export default modernDarkTheme;
