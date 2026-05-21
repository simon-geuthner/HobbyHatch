"use client"

import { ChakraProvider, defaultSystem } from "@chakra-ui/react"
import {
  ColorModeProvider,
  type ColorModeProviderProps,
} from "./color-mode"

export function Provider(props: ColorModeProviderProps & { system?: any }) {
  return (
    <ChakraProvider value={props.system || defaultSystem}>
      <ColorModeProvider {...props} />
    </ChakraProvider>
  )
}
