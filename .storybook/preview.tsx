import type { Preview } from "@storybook/react-vite"
import { defaultImplementation, implementations } from "../src/components/implementations"
import "../src/styles/globals.css"

const preview: Preview = {
  globalTypes: {
    impl: {
      description: "Headless library behind each component",
      toolbar: {
        title: "Implementation",
        icon: "transfer",
        items: implementations.map(({ id, title }) => ({ value: id, title })),
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    impl: defaultImplementation,
  },
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: "error",
    },
  },
}

export default preview
