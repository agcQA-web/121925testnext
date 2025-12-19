import type { Meta, StoryObj } from "@storybook/react";
import Test from "./Test";

const meta: Meta<typeof Test> = {
  title: "Components/Test",
  component: Test,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    className: {
      control: { type: "text" },
      description: "Additional CSS classes to apply to the container div",
    },
    children: {
      control: { type: "text" },
      description: "Content to render inside the component (currently unused in implementation)",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
  parameters: {
    docs: {
      description: {
        story: "Default Test component displaying three Header 1 elements. This component demonstrates the Header 1 typography style with three identical headers. The children prop is defined but not currently used in the implementation.",
      },
    },
  },
};

export const WithCustomClass: Story = {
  args: {
    className: "p-4 bg-gray-100 rounded-lg",
  },
  parameters: {
    docs: {
      description: {
        story: "Shows how the className prop can be used to add custom styling to the container.",
      },
    },
  },
};
