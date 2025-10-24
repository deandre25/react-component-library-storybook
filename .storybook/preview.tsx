import React from "react";
import type { StoryFn } from "@storybook/react";
import "../src/styles/global.css";

export const decorators = [
  (Story: StoryFn) => (
    <div style={{ padding: "20px", minHeight: "100vh" }}>
      <Story />
    </div>
  ),
];

export const parameters = {
  actions: { argTypesRegex: "^on.*" },
  controls: {
    matchers: {
      color: /(background|color)$/i,
      date: /Date$/,
    },
  },
  docs: {
    toc: true,
  },
  backgrounds: {
    default: "light",
    values: [
      {
        name: "light",
        value: "#ffffff",
      },
      {
        name: "dark",
        value: "#333333",
      },
      {
        name: "gray",
        value: "#f5f5f5",
      },
    ],
  },
  viewport: {
    viewports: {
      mobile: {
        name: "Mobile",
        styles: {
          width: "375px",
          height: "667px",
        },
      },
      tablet: {
        name: "Tablet",
        styles: {
          width: "768px",
          height: "1024px",
        },
      },
      desktop: {
        name: "Desktop",
        styles: {
          width: "1024px",
          height: "768px",
        },
      },
    },
  },
};
