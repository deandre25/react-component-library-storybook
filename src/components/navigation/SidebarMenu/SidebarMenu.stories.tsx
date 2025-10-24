import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import SidebarMenu from "./SidebarMenu";
import SidebarTrigger from "./SidebarTrigger";

const meta: Meta<typeof SidebarMenu> = {
  title: "Components/SidebarMenu",
  component: SidebarMenu,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: "A sliding sidebar menu component with nested submenus and smooth animations.",
      },
    },
  },
  argTypes: {
    open: {
      control: { type: "boolean" },
      description: "Whether the sidebar is open",
    },
    title: {
      control: { type: "text" },
      description: "Title displayed in the sidebar header",
    },
    activeItemId: {
      control: { type: "text" },
      description: "ID of the currently active menu item",
    },
  },
};
export default meta;

type Story = StoryObj<typeof SidebarMenu>;

const simpleItems = [
  { id: "1", label: "Home", icon: "🏠" },
  { id: "2", label: "About", icon: "ℹ️" },
  { id: "3", label: "Contact", icon: "📧" },
];

const nestedItems = [
  { id: "1", label: "Dashboard", icon: "📊" },
  { 
    id: "2", 
    label: "Products", 
    icon: "📦",
    children: [
      { id: "2-1", label: "All Products", icon: "📋" },
      { id: "2-2", label: "Categories", icon: "🏷️" },
      { id: "2-3", label: "Inventory", icon: "📦" },
    ]
  },
  { 
    id: "3", 
    label: "Users", 
    icon: "👥",
    children: [
      { id: "3-1", label: "All Users", icon: "👤" },
      { id: "3-2", label: "Roles", icon: "🔐" },
      { id: "3-3", label: "Permissions", icon: "⚡" },
    ]
  },
  { id: "4", label: "Settings", icon: "⚙️" },
];

const complexItems = [
  { id: "1", label: "Home", icon: "🏠" },
  { 
    id: "2", 
    label: "E-commerce", 
    icon: "🛒",
    children: [
      { id: "2-1", label: "Products", icon: "📦" },
      { id: "2-2", label: "Orders", icon: "📋" },
      { id: "2-3", label: "Customers", icon: "👥" },
      { id: "2-4", label: "Analytics", icon: "📊" },
    ]
  },
  { 
    id: "3", 
    label: "Content Management", 
    icon: "📝",
    children: [
      { id: "3-1", label: "Articles", icon: "📄" },
      { id: "3-2", label: "Media Library", icon: "🖼️" },
      { id: "3-3", label: "SEO", icon: "🔍" },
    ]
  },
  { 
    id: "4", 
    label: "System", 
    icon: "⚙️",
    children: [
      { id: "4-1", label: "Users", icon: "👤" },
      { id: "4-2", label: "Roles", icon: "🔐" },
      { id: "4-3", label: "Logs", icon: "📋" },
      { id: "4-4", label: "Backups", icon: "💾" },
    ]
  },
  { id: "5", label: "Help", icon: "❓" },
];

export const Simple: Story = {
  args: { 
    open: true, 
    items: simpleItems, 
    onClose: () => {},
    title: "Simple Menu"
  },
};

export const Nested: Story = {
  args: { 
    open: true, 
    items: nestedItems, 
    onClose: () => {},
    title: "Nested Menu"
  },
};

export const Complex: Story = {
  args: { 
    open: true, 
    items: complexItems, 
    onClose: () => {},
    title: "Complex Menu"
  },
};

export const WithActiveItem: Story = {
  args: { 
    open: true, 
    items: nestedItems, 
    onClose: () => {},
    title: "Menu with Active Item",
    activeItemId: "2-2"
  },
};

export const Closed: Story = {
  args: { 
    open: false, 
    items: nestedItems, 
    onClose: () => {},
    title: "Closed Menu"
  },
};

const InteractiveSidebar = () => {
  const [open, setOpen] = useState(false);
  const [activeItemId, setActiveItemId] = useState<string>("");

  const handleItemClick = (itemId: string) => {
    setActiveItemId(itemId);
  };

  return (
    <div style={{ padding: "20px" }}>
      <button 
        onClick={() => setOpen(true)}
        style={{ 
          padding: "12px 24px", 
          backgroundColor: "#007bff", 
          color: "white", 
          border: "none", 
          borderRadius: "8px",
          cursor: "pointer"
        }}
      >
        Open Sidebar
      </button>
      
      <div style={{ marginTop: "20px" }}>
        <p>Active Item: {activeItemId || "None"}</p>
      </div>

      <SidebarMenu
        open={open}
        onClose={() => setOpen(false)}
        items={nestedItems}
        title="Interactive Menu"
        activeItemId={activeItemId}
        onItemClick={handleItemClick}
      />
    </div>
  );
};

export const Interactive: Story = {
  render: () => <InteractiveSidebar />,
};

export const CustomStyling: Story = {
  args: { 
    open: true, 
    items: nestedItems, 
    onClose: () => {},
    title: "Custom Styled Menu"
  },
  parameters: {
    docs: {
      description: {
        story: "This story shows the sidebar with custom styling applied via CSS.",
      },
    },
  },
};

// Interactive story with trigger button
export const WithTrigger: StoryObj = {
  render: function WithTriggerStory() {
    const [isOpen, setIsOpen] = useState(false);
    
    const menuItems = [
      { id: "1", label: "Dashboard", icon: "📊" },
      { 
        id: "2", 
        label: "Products", 
        icon: "📦",
        children: [
          { id: "2-1", label: "All Products" },
          { id: "2-2", label: "Categories" },
          { id: "2-3", label: "Inventory" },
        ]
      },
      { 
        id: "3", 
        label: "Users", 
        icon: "👥",
        children: [
          { id: "3-1", label: "All Users" },
          { id: "3-2", label: "Roles" },
          { id: "3-3", label: "Permissions" },
        ]
      },
      { id: "4", label: "Settings", icon: "⚙️" },
    ];

    return (
      <div style={{ padding: "20px" }}>
        <SidebarTrigger onClick={() => setIsOpen(true)}>
          ☰ Open Menu
        </SidebarTrigger>
        
        <SidebarMenu
          open={isOpen}
          onClose={() => setIsOpen(false)}
          items={menuItems}
          title="Navigation Menu"
          activeItemId="2-1"
          onItemClick={() => {
            setIsOpen(false); // Close sidebar when item is clicked
          }}
        />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "This story shows how to use the SidebarTrigger button to open the sidebar. Click the trigger button to open the menu, then click outside or press Escape to close it.",
      },
    },
  },
};

// Test story to debug close functionality
export const DebugClose: StoryObj = {
  render: function DebugCloseStory() {
    const [isOpen, setIsOpen] = useState(false);
    
    const menuItems = [
      { id: "1", label: "Dashboard", icon: "📊" },
      { id: "2", label: "Settings", icon: "⚙️" },
    ];

    const handleClose = () => {
      console.log('🔴 Sidebar closing...');
      setIsOpen(false);
    };

    return (
      <div style={{ padding: "20px" }}>
        <h3>Debug Close Functionality</h3>
        <p>State: {isOpen ? '🟢 Open' : '🔴 Closed'}</p>
        
        <SidebarTrigger onClick={() => {
          console.log('🟢 Opening sidebar...');
          setIsOpen(true);
        }}>
          ☰ Open Menu
        </SidebarTrigger>
        
        <SidebarMenu
          open={isOpen}
          onClose={handleClose}
          items={menuItems}
          title="Debug Menu"
          onItemClick={(id) => {
            console.log('Item clicked:', id);
            setIsOpen(false);
          }}
        />
        
        <div style={{ marginTop: '20px', padding: '10px', background: '#f0f0f0' }}>
          <h4>Instructions:</h4>
          <ol>
            <li>Click "Open Menu" to open sidebar</li>
            <li>Click the × button to close</li>
            <li>Check browser console for logs</li>
          </ol>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "This story helps debug the close functionality. Check the browser console for logs when clicking the close button.",
      },
    },
  },
};
