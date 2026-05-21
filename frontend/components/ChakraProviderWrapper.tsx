'use client';

import React from 'react';
import { Provider } from '@/components/ui/provider';
import modernDarkTheme from '../utils/theme/modernDarkTheme';

export default function ChakraProviderWrapper({ children }: { children: React.ReactNode }) {
  return (
    <Provider system={modernDarkTheme}>
      {children}
    </Provider>
  );
}
