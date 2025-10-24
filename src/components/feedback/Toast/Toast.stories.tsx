import type { Meta, StoryObj } from "@storybook/react";
import Toast from "./Toast";
import { ToastProvider } from "./ToastContainer";
import { useToast } from "./useToast";

const meta: Meta<typeof Toast> = {
  title: "Components/Toast",
  component: Toast,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: "A notification toast component with auto-dismiss, transitions, and multiple types.",
      },
    },
  },
  argTypes: {
    type: {
      control: { type: "select" },
      options: ["info", "success", "error", "warning"],
      description: "Toast type determines the styling and icon",
    },
    duration: {
      control: { type: "number", min: 0, max: 10000, step: 500 },
      description: "Auto-dismiss duration in milliseconds (0 = no auto-dismiss)",
    },
    showProgress: {
      control: { type: "boolean" },
      description: "Show progress bar indicating remaining time",
    },
    closable: {
      control: { type: "boolean" },
      description: "Show close button",
    },
  },
};
export default meta;

type Story = StoryObj<typeof Toast>;

export const Info: Story = {
  args: {
    message: "This is an informational message",
    type: "info",
    duration: 5000,
  },
};

export const Success: Story = {
  args: {
    message: "Operation completed successfully!",
    type: "success",
    duration: 3000,
  },
};

export const Error: Story = {
  args: {
    message: "Something went wrong. Please try again.",
    type: "error",
    duration: 0, // No auto-dismiss for errors
  },
};

export const Warning: Story = {
  args: {
    message: "Please review your input before proceeding.",
    type: "warning",
    duration: 4000,
  },
};

export const WithTitle: Story = {
  args: {
    title: "File Upload",
    message: "Your file has been uploaded successfully.",
    type: "success",
    duration: 3000,
  },
};

export const LongMessage: Story = {
  args: {
    title: "System Maintenance",
    message: "The system will be undergoing scheduled maintenance from 2:00 AM to 4:00 AM EST. During this time, some features may be temporarily unavailable. We apologize for any inconvenience.",
    type: "info",
    duration: 8000,
  },
};

export const NoProgress: Story = {
  args: {
    message: "Toast without progress bar",
    type: "info",
    duration: 5000,
    showProgress: false,
  },
};

export const NotClosable: Story = {
  args: {
    message: "This toast cannot be closed manually",
    type: "info",
    duration: 5000,
    closable: false,
  },
};

export const Persistent: Story = {
  args: {
    message: "This toast will stay until manually closed",
    type: "info",
    duration: 0,
  },
};

// Interactive example using ToastProvider
const ToastDemo = () => {
  const { addToast } = useToast();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <button onClick={() => addToast({ message: "Info toast", type: "info" })}>
        Show Info Toast
      </button>
      <button onClick={() => addToast({ message: "Success!", type: "success" })}>
        Show Success Toast
      </button>
      <button onClick={() => addToast({ message: "Error occurred", type: "error" })}>
        Show Error Toast
      </button>
      <button onClick={() => addToast({ message: "Warning message", type: "warning" })}>
        Show Warning Toast
      </button>
      <button onClick={() => addToast({ 
        title: "Custom Toast", 
        message: "This is a custom toast with title", 
        type: "info",
        duration: 6000 
      })}>
        Show Custom Toast
      </button>
    </div>
  );
};

export const Interactive: Story = {
  render: () => (
    <ToastProvider>
      <ToastDemo />
    </ToastProvider>
  ),
};

// Multiple toasts example
const MultipleToastsDemo = () => {
  const { addToast } = useToast();

  const showMultiple = () => {
    addToast({ message: "First toast", type: "info", duration: 3000 });
    setTimeout(() => addToast({ message: "Second toast", type: "success", duration: 3000 }), 500);
    setTimeout(() => addToast({ message: "Third toast", type: "warning", duration: 3000 }), 1000);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <button onClick={showMultiple}>
        Show Multiple Toasts
      </button>
    </div>
  );
};

export const MultipleToasts: Story = {
  render: () => (
    <ToastProvider>
      <MultipleToastsDemo />
    </ToastProvider>
  ),
};
