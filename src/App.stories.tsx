import type { Meta, StoryObj } from "storybook-solidjs-vite";
import App from "./App";

const meta = {
  component: App,
} satisfies Meta<typeof App>;

export default meta;

export const Default: StoryObj<typeof meta> = {};
