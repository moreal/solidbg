import type { Meta, StoryObj } from "storybook-solidjs-vite";
import { PickerModal } from "./PickerModal";

const meta = {
  component: PickerModal,
  args: {
    onColorChange: () => {},
    onPresetSelect: () => {},
  },
} satisfies Meta<typeof PickerModal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const PresetSelected: Story = {
  args: {
    hsl: { hue: 0, saturation: 0, lightness: 100 },
    currentColor: "#ffffff",
  },
};

export const CustomColor: Story = {
  args: {
    hsl: { hue: 210, saturation: 60, lightness: 40 },
    currentColor: "#2966a3",
  },
};

export const SlidersAtMinimum: Story = {
  args: {
    hsl: { hue: 0, saturation: 0, lightness: 0 },
    currentColor: "#000000",
  },
};

export const SlidersAtMaximum: Story = {
  args: {
    hsl: { hue: 360, saturation: 100, lightness: 100 },
    currentColor: "#123456",
  },
};
