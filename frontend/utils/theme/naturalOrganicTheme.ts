import { createSystem, defineConfig, defaultConfig } from '@chakra-ui/react';

const config = defineConfig({
  theme: {
    tokens: {
      colors: {
        brand: {
          50: { value: '#FDF7E6' },
          100: { value: '#FAEECD' },
          200: { value: '#F7E6B4' },
          300: { value: '#F4DFA1' },
          400: { value: '#F1D88E' },
          500: { value: '#EECF7B' },
          600: { value: '#BEA762' },
          700: { value: '#8E7F49' },
          800: { value: '#5E5730' },
          900: { value: '#2F2D18' },
        },
        primary: { value: '#C06C84' },
        secondary: { value: '#8A9A5B' },
        background: { value: '#FFFDD0' },
        textDark: { value: '#4A2C2A' },
        accent: { value: '#D2691E' },
      },
    },
    semanticTokens: {
      colors: {
        bg: { value: '{colors.background}' },
        fg: { value: '{colors.textDark}' },
      },
    },
  },
});

const naturalOrganicTheme = createSystem(defaultConfig, config);

export default naturalOrganicTheme;
