# React Component Library

A modern React component library built with TypeScript, Vite, and Storybook. This library provides three essential UI components with smooth animations, accessibility features, and comprehensive documentation.

## 🚀 Features

- **Input Component**: Smart input with password visibility toggle and clearable functionality
- **Toast Component**: Notification system with auto-dismiss, progress indicators, and multiple types
- **SidebarMenu Component**: Sliding sidebar with nested submenus and smooth animations
- **Storybook Integration**: Interactive documentation with live controls
- **TypeScript Support**: Full type safety and IntelliSense
- **Accessibility**: ARIA labels, keyboard navigation, and screen reader support
- **Modern Styling**: CSS animations, hover effects, and responsive design
- **Design System**: Centralized design tokens, themes, and constants
- **Custom Hooks**: Reusable hooks for common functionality
- **Utility Functions**: Helper functions for common tasks
- **Organized Structure**: Domain-based component organization

## 📦 Components

### Input Component
A versatile input component with advanced features:

- **Password Visibility Toggle**: Eye icon to show/hide password
- **Clearable**: X button to clear input value
- **Multiple Types**: text, password, email, number, tel, url
- **Controlled/Uncontrolled**: Works with both patterns
- **Accessibility**: Proper ARIA labels and keyboard navigation

### Toast Component
A notification system with rich features:

- **Auto-dismiss**: Configurable duration with progress bar
- **Multiple Types**: info, success, error, warning with distinct styling
- **Smooth Animations**: Slide-in/out transitions
- **ToastProvider**: Context-based toast management
- **Customizable**: Title, message, duration, and close behavior

### SidebarMenu Component
A sliding sidebar with nested navigation:

- **Smooth Animations**: CSS transitions for open/close
- **Nested Submenus**: Accordion-style expandable items
- **Keyboard Support**: Escape to close, Enter/Space to activate
- **Active States**: Visual indication of current page
- **Responsive**: Adapts to different screen sizes

## 🛠️ Setup Instructions

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd react-component-library
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start Storybook**
   ```bash
   npm run storybook
   ```

4. **Build Storybook** (optional)
   ```bash
   npm run build-storybook
   ```

5. **Start development server** (optional)
   ```bash
   npm run dev
   ```

## 📖 Usage

### Import Components

```typescript
import { Input, Toast, ToastProvider, useToast, SidebarMenu } from './src';
```

### Input Component

```tsx
import { Input } from './src';

// Basic usage
<Input placeholder="Enter text..." />

// Password with visibility toggle
<Input type="password" placeholder="Password" />

// Clearable input
<Input placeholder="Clearable input" clearable />

// Password with both toggle and clear
<Input type="password" placeholder="Password" clearable />
```

### Toast Component

```tsx
import { ToastProvider, useToast } from './src';

function App() {
  return (
    <ToastProvider>
      <MyComponent />
    </ToastProvider>
  );
}

function MyComponent() {
  const { addToast } = useToast();

  const showSuccess = () => {
    addToast({
      message: "Operation completed successfully!",
      type: "success",
      duration: 3000
    });
  };

  return <button onClick={showSuccess}>Show Toast</button>;
}
```

### SidebarMenu Component

```tsx
import { SidebarMenu } from './src';

const menuItems = [
  { id: "1", label: "Home", icon: "🏠" },
  { 
    id: "2", 
    label: "Products", 
    icon: "📦",
    children: [
      { id: "2-1", label: "All Products" },
      { id: "2-2", label: "Categories" },
    ]
  },
];

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <SidebarMenu
      open={sidebarOpen}
      onClose={() => setSidebarOpen(false)}
      items={menuItems}
      title="Navigation"
      activeItemId="2-1"
      onItemClick={(id) => console.log('Clicked:', id)}
    />
  );
}
```

## 🎨 Storybook

The project includes comprehensive Storybook documentation with:

- **Interactive Controls**: Live prop editing
- **Multiple States**: Different component variations
- **Accessibility Testing**: Built-in a11y addon
- **Responsive Testing**: Multiple viewport sizes
- **Documentation**: Auto-generated docs from TypeScript

### Available Stories

- **Input**: Default, Password, Clearable, Email, Number, Disabled, Controlled, Sizes
- **Toast**: Info, Success, Error, Warning, With Title, Long Message, Interactive, Multiple Toasts
- **SidebarMenu**: Simple, Nested, Complex, With Active Item, Closed, Interactive, Custom Styling

## 🧪 Development

### Project Structure

```
src/
├── components/              # Компоненти за доменами
│   ├── forms/              # Форми та інпути
│   │   └── Input/
│   │       ├── Input.tsx
│   │       ├── Input.styles.css
│   │       └── Input.stories.tsx
│   ├── feedback/           # Повідомлення та нотифікації
│   │   └── Toast/
│   │       ├── Toast.tsx
│   │       ├── Toast.styles.css
│   │       ├── Toast.stories.tsx
│   │       ├── ToastContainer.tsx
│   │       ├── useToast.ts
│   │       └── ToastTypes.ts
│   ├── navigation/         # Навігація
│   │   └── SidebarMenu/
│   │       ├── SidebarMenu.tsx
│   │       ├── SidebarMenu.styles.css
│   │       └── SidebarMenu.stories.tsx
│   └── ui/                 # Базові UI компоненти
├── hooks/                  # Кастомні хуки
│   └── index.ts
├── utils/                  # Утиліти
│   └── index.ts
├── constants/              # Константи
│   ├── designTokens.ts
│   └── components.ts
├── types/                  # TypeScript типи
│   └── index.ts
├── styles/                 # Глобальні стилі
│   ├── themes/
│   │   └── index.ts
│   ├── tokens/
│   │   └── variables.css
│   └── global.css
└── index.ts                # Головний експорт
```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run storybook` - Start Storybook
- `npm run build-storybook` - Build Storybook
- `npm run lint` - Run ESLint

## 🎯 Component Screenshots

### Input Component States

![Input Component](screenshots/input-component.png)
*Input component showing password visibility toggle and clearable functionality*

### Toast Component States

![Toast Component](screenshots/toast-component.png)
*Toast notifications with different types and progress indicators*

### SidebarMenu Component States

![SidebarMenu Component](screenshots/sidebar-component.png)
*Sliding sidebar with nested submenus and smooth animations*

### Storybook Interface

![Storybook Interface](screenshots/storybook-interface.png)
*Storybook showing interactive controls and component documentation*

## 🔧 Customization

### Design System
The library includes a comprehensive design system with:

- **Design Tokens**: Centralized colors, spacing, shadows, and transitions
- **CSS Variables**: Themeable through CSS custom properties
- **TypeScript Types**: Full type safety for all design tokens
- **Theme Support**: Light and dark themes included

```typescript
import { COLORS, SPACING, BORDER_RADIUS, SHADOWS } from './src';

// Use design tokens in your components
const customStyle = {
  backgroundColor: COLORS.primary[500],
  padding: SPACING.lg,
  borderRadius: BORDER_RADIUS.md,
  boxShadow: SHADOWS.md,
};
```

### Custom Hooks
The library provides useful custom hooks:

```typescript
import { useToggle, useInput, useEscapeKey } from './src';

function MyComponent() {
  const [isOpen, { toggle, setTrue, setFalse }] = useToggle();
  const { value, setValue, isValid, reset } = useInput('', isValidEmail);
  
  useEscapeKey(() => setFalse());
  
  return (
    <div>
      <button onClick={toggle}>Toggle</button>
      <input value={value} onChange={(e) => setValue(e.target.value)} />
    </div>
  );
}
```

### Utility Functions
Helper functions for common tasks:

```typescript
import { generateId, cn, debounce, throttle } from './src';

// Generate unique IDs
const id = generateId();

// Combine class names
const className = cn('base-class', condition && 'conditional-class');

// Debounce function calls
const debouncedSearch = debounce(searchFunction, 300);

// Throttle function calls
const throttledScroll = throttle(scrollHandler, 100);
```

### Styling
Components use CSS classes with the `rc-` prefix for easy customization:

```css
.rc-input {
  /* Custom input styles */
}

.rc-toast {
  /* Custom toast styles */
}

.rc-sidebar {
  /* Custom sidebar styles */
}
```

### Themes
The components support CSS custom properties for theming:

```css
:root {
  --color-primary: #2196f3;
  --color-background: #ffffff;
  --spacing-lg: 16px;
  --border-radius-md: 8px;
  --shadow-md: 0 4px 8px rgba(0, 0, 0, 0.12);
}
```

## 📝 TypeScript Support

All components are fully typed with TypeScript:

```typescript
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  clearable?: boolean;
}

interface ToastProps {
  message: string;
  title?: string;
  type?: 'info' | 'success' | 'error' | 'warning';
  duration?: number;
  showProgress?: boolean;
  closable?: boolean;
}
```

## ♿ Accessibility

- **ARIA Labels**: Proper labeling for screen readers
- **Keyboard Navigation**: Full keyboard support
- **Focus Management**: Proper focus handling
- **Color Contrast**: WCAG compliant color schemes
- **Screen Reader Support**: Semantic HTML structure

## 🚀 Performance

- **CSS Animations**: Hardware-accelerated transitions
- **Minimal Bundle**: Tree-shakeable components
- **TypeScript**: Compile-time optimizations
- **Vite**: Fast development and building

## 📄 License

MIT License - see LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For questions or issues, please open a GitHub issue or contact the maintainers.
