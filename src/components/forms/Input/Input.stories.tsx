import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import Input from "./Input";
import { INPUT_TYPES } from "../../../constants/components";

const meta: Meta<typeof Input> = {
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: "A versatile input component with password visibility toggle and clearable functionality.",
      },
    },
  },
  argTypes: {
    type: {
      control: { type: "select" },
      options: ["text", "password", "email", "number", "tel", "url"],
      description: "The input type",
    },
    clearable: {
      control: { type: "boolean" },
      description: "Show clear button when input has value",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Disable the input",
    },
    placeholder: {
      control: { type: "text" },
      description: "Placeholder text",
    },
  },
};
export default meta;

type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: {
    placeholder: "Enter text...",
    type: "number",
    clearable: false,
    disabled: false
  },
};

export const Password: Story = {
  args: {
    type: INPUT_TYPES.PASSWORD,
    placeholder: "Enter password",
    clearable: true,
  },
};

export const PasswordWithToggle: Story = {
  args: {
    type: "password",
    placeholder: "Password with visibility toggle",
  },
};

export const Clearable: Story = {
  args: {
    placeholder: "Clearable input",
    clearable: true,
  },
};

export const PasswordWithClear: Story = {
  args: {
    type: "password",
    placeholder: "Password with both toggle and clear",
    clearable: true,
  },
};

export const Email: Story = {
  args: {
    type: "email",
    placeholder: "Enter email address",
    clearable: true,
  },
};

export const Number: Story = {
  args: {
    type: "number",
    placeholder: "Enter number",
    clearable: true,
  },
};

export const Disabled: Story = {
  args: {
    placeholder: "Disabled input",
    disabled: true,
    value: "This is disabled",
  },
};

export const WithValue: Story = {
  args: {
    placeholder: "Input with value",
    value: "Sample text",
    clearable: true,
  },
};

// Interactive example showing controlled behavior
export const Controlled: Story = {
  render: function ControlledExample() {
    const [value, setValue] = useState("");
    
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <Input
          placeholder="Controlled input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          clearable
        />
        <p>Current value: "{value}"</p>
        <button onClick={() => setValue("")}>Clear programmatically</button>
      </div>
    );
  },
};

// Example showing different sizes
export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <div>
        <label>Small</label>
        <Input placeholder="Small input" style={{ fontSize: "12px", padding: "8px 12px" }} />
      </div>
      <div>
        <label>Default</label>
        <Input placeholder="Default input" />
      </div>
      <div>
        <label>Large</label>
        <Input placeholder="Large input" style={{ fontSize: "18px", padding: "16px 20px" }} />
      </div>
    </div>
  ),
};
