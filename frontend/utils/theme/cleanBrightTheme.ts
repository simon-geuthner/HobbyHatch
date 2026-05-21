import { createSystem, defineConfig, defaultConfig } from '@chakra-ui/react';

const config = defineConfig({
  theme: {
    tokens: {
      colors: {
        brand: {
          50: { value: '#E6F0F5' },
          100: { value: '#BFDCEB' },
          200: { value: '#99C7E0' },
          300: { value: '#73B3D6' },
          400: { value: '#4D9ECD' },
          500: { value: '#2689C4' },
          600: { value: '#1F6EA0' },
          700: { value: '#17547C' },
          800: { value: '#0F3A58' },
          900: { value: '#082030' },
        },
        primary: { value: '#66B2FF' },
        secondaryBg: { value: '#F5F5F5' },
        textDark: { value: '#333333' },
      },
    },
    semanticTokens: {
      colors: {
        bg: { value: '{colors.secondaryBg}' },
        fg: { value: '{colors.textDark}' },
      },
    },
  },
});

const cleanBrightTheme = createSystem(defaultConfig, config);

export default cleanBrightTheme;
