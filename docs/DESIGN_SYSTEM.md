# Design System

Complete documentation of StudentHub's design tokens, components, and design principles.

---

## 📋 Table of Contents

1. [Design Tokens](#design-tokens)
2. [Color Palette](#color-palette)
3. [Typography](#typography)
4. [Spacing](#spacing)
5. [Border Radius](#border-radius)
6. [Shadows](#shadows)
7. [Component Library](#component-library)
8. [Dark Mode](#dark-mode)
9. [Responsive Design](#responsive-design)
10. [Best Practices](#best-practices)

---

## 🎨 Design Tokens

All design tokens are centralized in `constants/index.ts` for consistency and easy maintenance.

```typescript
// constants/index.ts
export const Colors = {
  primary: '#3B82F6',           // Blue
  secondary: '#10B981',          // Green
  success: '#10B981',            // Green
  danger: '#EF4444',             // Red
  warning: '#F5A623',            // Orange
  
  background: '#F8F9FA',         // Light gray
  surface: '#FFFFFF',            // White
  text: '#1F2937',               // Dark gray
  textSecondary: '#6B7280',      // Medium gray
  border: '#E5E7EB',             // Light gray
  
  // Card backgrounds
  taskCard: '#3B82F6',           // Blue
  noteCard: '#8B5CF6',           // Purple
  gradeCard: '#10B981',          // Green
  studyCard: '#F59E0B',          // Amber
  
  // Dark mode
  dark: {
    background: '#111827',       // Very dark gray
    surface: '#1F2937',          // Dark gray
    text: '#F3F4F6',             // Off-white
    textSecondary: '#D1D5DB',    // Light gray
    border: '#374151',           // Gray
  }
};

export const Spacing = {
  xs: 4,                         // 4px
  sm: 8,                         // 8px
  md: 12,                        // 12px
  lg: 16,                        // 16px
  xl: 24,                        // 24px
  xxl: 32,                       // 32px
  xxxl: 48,                      // 48px
  
  screenPaddingHorizontal: 16,   // Screen padding
  screenPaddingVertical: 24,     // Screen padding
};

export const FontSize = {
  xs: 12,                        // Extra small
  sm: 14,                        // Small
  base: 16,                      // Base (default)
  lg: 18,                        // Large
  xl: 20,                        // Extra large
  '2xl': 24,                     // 2x Large
  '3xl': 30,                     // 3x Large
  '4xl': 36,                     // 4x Large
};

export const BorderRadius = {
  none: 0,
  sm: 4,                         // 4px
  md: 8,                         // 8px
  lg: 12,                        // 12px
  xl: 16,                        // 16px
  full: 9999,                    // Fully rounded (pills/circles)
};

export const Shadows = {
  none: {},
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 7,
  },
};
```

---

## 🎨 Color Palette

### Primary Colors

| Name | Hex | Usage |
|------|-----|-------|
| **Primary** | #3B82F6 | Buttons, links, focus states |
| **Secondary** | #10B981 | Success states, positive actions |
| **Danger** | #EF4444 | Errors, destructive actions |
| **Warning** | #F5A623 | Warnings, cautions |

### Semantic Colors

| Name | Hex | Usage |
|------|-----|-------|
| **Success** | #10B981 | Completed tasks, successful operations |
| **Error** | #EF4444 | Form errors, failures |
| **Info** | #3B82F6 | Informational messages |
| **Warning** | #F5A623 | Warning messages, pending actions |

### Neutral Colors

| Name | Hex | Usage |
|------|-----|-------|
| **Background** | #F8F9FA | Screen backgrounds |
| **Surface** | #FFFFFF | Cards, containers |
| **Text** | #1F2937 | Primary text |
| **Text Secondary** | #6B7280 | Secondary text, labels |
| **Border** | #E5E7EB | Borders, dividers |

### Card Background Colors

```typescript
export const Colors = {
  taskCard: '#3B82F6',       // Blue - Action-oriented
  noteCard: '#8B5CF6',       // Purple - Knowledge/info
  gradeCard: '#10B981',      // Green - Achievement
  studyCard: '#F59E0B',      // Amber - Time/planning
};
```

**Usage:**
- DashboardCard background color property
- Quick Access section cards
- Visual differentiation

---

## 📝 Typography

### Font Families

```typescript
// Default system fonts (platform-native)
// iOS: San Francisco
// Android: Roboto
// Web: System font stack
```

### Font Sizes

```typescript
export const FontSize = {
  xs: 12,          // Caption, helper text
  sm: 14,          // Small labels, input text
  base: 16,        // Body text, standard size
  lg: 18,          // Large body text, card titles
  xl: 20,          // Screen titles, large labels
  '2xl': 24,       // Large section headers
  '3xl': 30,       // Large headings
  '4xl': 36,       // Page titles
};
```

### Font Weights

```typescript
fontWeight: '400'   // Regular
fontWeight: '500'   // Medium
fontWeight: '600'   // Semibold
fontWeight: '700'   // Bold
```

### Typographic Hierarchy

```
Page Title (4xl, 700)
│
├─ Section Title (2xl, 700)
│  ├─ Subsection Title (lg, 600)
│  ├─ Card Title (lg, 600)
│  └─ Body Text (base, 400)
│
├─ Labels (sm, 600, uppercase)
│  └─ Help Text (xs, 400)
│
└─ Secondary Text (sm, 400)
```

### Line Heights

```typescript
// Approximate multipliers of font size
lineHeight: 20    // 1.25x (compact)
lineHeight: 22    // 1.375x (normal)
lineHeight: 24    // 1.5x (comfortable)
lineHeight: 28    // 1.75x (spacious)
```

---

## 📏 Spacing

### Spacing Scale

```typescript
export const Spacing = {
  xs: 4,           // Micro spacing (1/4 of base)
  sm: 8,           // Small spacing (1/2 of base)
  md: 12,          // Medium spacing (3/4 of base)
  lg: 16,          // Base spacing unit
  xl: 24,          // Large spacing (1.5x base)
  xxl: 32,         // Extra large (2x base)
  xxxl: 48,        // Extra extra large (3x base)
};
```

### Common Spacing Patterns

| Use Case | Value | Example |
|----------|-------|---------|
| **Element gap** | sm (8px) | Gap between list items |
| **Component padding** | md (12px) | Input field padding |
| **Card padding** | lg (16px) | DashboardCard padding |
| **Screen padding** | lg (16px) | Horizontal screen edge |
| **Section margin** | xl (24px) | Between sections |
| **Large gap** | xxl (32px) | Between major sections |

---

## 🔄 Border Radius

### Radius Scale

```typescript
export const BorderRadius = {
  none: 0,         // No radius
  sm: 4,           // Subtle (input fields, buttons)
  md: 8,           // Standard (most cards)
  lg: 12,          // Large (cards, modals)
  xl: 16,          // Extra large (containers)
  full: 9999,      // Fully rounded (circles, pills)
};
```

### Usage

| Component | Radius | Example |
|-----------|--------|---------|
| **Input fields** | sm (4px) | TextInput |
| **Buttons** | md (8px) | TouchableOpacity |
| **Cards** | lg (12px) | DashboardCard |
| **Modals** | lg (12px) | Modal header |
| **Avatars** | full | User circle |
| **Badges** | sm (4px) | Status badge |

---

## 🌑 Shadows

### Shadow Levels

```typescript
export const Shadows = {
  none: {},
  
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 7,
  },
};
```

### Shadow Usage

| Level | Elevation | Use Case |
|-------|-----------|----------|
| **none** | 0 | Flat elements, backgrounds |
| **sm** | 2 | Subtle depth (cards, chips) |
| **md** | 5 | Standard elevation (buttons, modals) |
| **lg** | 7 | Prominent elevation (floating buttons) |

### How to Apply

```typescript
// Using styles object
const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    ...Shadows.md,  // Spread operator adds all shadow properties
  },
});

// In component
<View style={styles.card}>
  {/* Content */}
</View>
```

---

## 🧩 Component Library

### Core Components

#### DashboardCard
Displays academic data in grid layout (Tasks, Grades, Notes, Study Plans)

```typescript
<DashboardCard
  title="Tasks"
  icon="checklist"
  description="5 pending"
  backgroundColor={Colors.taskCard}
  onPress={() => router.push('/(app)/tasks')}
/>
```

#### DrawerNavigator
Sidebar navigation with user profile and menu items

```typescript
<DrawerNavigator
  isOpen={drawerOpen}
  onClose={() => setDrawerOpen(false)}
  activeRoute={pathname}
/>
```

#### DateTimePicker
Native date/time selection with custom styling

```typescript
<DateTimePicker
  label="Study Date"
  value={studyDate}
  onChange={setStudyDate}
  mode="date"
  required
/>
```

#### LoadingIndicator
Full-screen or inline loading spinner

```typescript
<LoadingIndicator 
  fullScreen 
  label="Loading dashboard..." 
/>
```

#### ConfirmationDialog
Modal for confirming destructive actions

```typescript
<ConfirmationDialog
  visible={visible}
  title="Delete Task?"
  message="This action cannot be undone"
  confirmLabel="Delete"
  confirmStyle="danger"
  onConfirm={handleDelete}
  onCancel={handleCancel}
/>
```

---

## 🌙 Dark Mode

### Implementation

```typescript
// In component
const colorScheme = useColorScheme();
const isDark = colorScheme === 'dark';

// Use conditional colors
const backgroundColor = isDark 
  ? Colors.dark.background 
  : Colors.background;
```

### Dark Color Mapping

```typescript
export const Colors = {
  // Light mode (default)
  background: '#F8F9FA',
  surface: '#FFFFFF',
  text: '#1F2937',
  
  // Dark mode
  dark: {
    background: '#111827',      // Very dark background
    surface: '#1F2937',         // Slightly lighter (cards)
    text: '#F3F4F6',            // Off-white text
    textSecondary: '#D1D5DB',   // Gray text
    border: '#374151',          // Gray borders
  },
};
```

### Dark Mode Colors

| Element | Light | Dark |
|---------|-------|------|
| **Background** | #F8F9FA | #111827 |
| **Surface** | #FFFFFF | #1F2937 |
| **Text** | #1F2937 | #F3F4F6 |
| **Secondary** | #6B7280 | #D1D5DB |
| **Border** | #E5E7EB | #374151 |

---

## 📱 Responsive Design

### Screen Breakpoints

```typescript
// Mobile-first approach (all devices are mobile)
// No specific breakpoints needed in React Native
// Platforms handle scaling automatically

// For large tablets (optional future consideration):
// - Wider cards (flex-basis percentages)
// - Side-by-side navigation
// - Larger touch targets
```

### Flexible Layout Patterns

```typescript
// Use flex for responsive layouts
const styles = StyleSheet.create({
  container: {
    flex: 1,                    // Take available space
  },
  
  row: {
    flexDirection: 'row',
    gap: Spacing.md,            // Consistent spacing
  },
  
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',           // Cards wrap to next line
    gap: Spacing.md,
  },
  
  card: {
    width: '50%',               // Half-width cards
    padding: Spacing.lg,
  },
});
```

### Safe Area Handling

```typescript
// All screens properly handle safe areas
// (notches, status bars, home indicators)

import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Screen() {
  const insets = useSafeAreaInsets();
  
  return (
    <View style={{ 
      paddingTop: insets.top,
      paddingLeft: insets.left,
      paddingRight: insets.right,
      paddingBottom: insets.bottom,
    }}>
      {/* Content */}
    </View>
  );
}
```

---

## ✅ Best Practices

### DO:

✅ **Use design tokens** - Never hardcode colors or spacing
```typescript
// Good
<View style={{ padding: Spacing.lg, backgroundColor: Colors.primary }}>

// Bad
<View style={{ padding: 16, backgroundColor: '#3B82F6' }}>
```

✅ **Respect dark mode** - Always use conditional colors
```typescript
// Good
const bg = isDark ? Colors.dark.background : Colors.background;

// Bad
<View style={{ backgroundColor: Colors.background }}>
```

✅ **Use shadow constants** - Don't repeat shadow code
```typescript
// Good
<View style={Shadows.md}>

// Bad
<View style={{ shadowColor: '#000', shadowOffset: {...} }}>
```

✅ **Consistent spacing** - Use spacing scale for all gaps
```typescript
// Good
<View style={{ gap: Spacing.md, padding: Spacing.lg }}>

// Bad
<View style={{ gap: 10, padding: 15 }}>
```

✅ **Semantic naming** - Use meaningful component names
```typescript
// Good
<DashboardCard title="Tasks" />

// Bad
<View style={styles.card1} />
```

### DON'T:

❌ **Hardcode colors**
```typescript
// Bad
<View style={{ backgroundColor: '#3B82F6' }}>
```

❌ **Use arbitrary spacing**
```typescript
// Bad
<View style={{ padding: 13, margin: 7 }}>
```

❌ **Ignore dark mode**
```typescript
// Bad - doesn't respect dark mode
<Text style={{ color: Colors.text }}>
```

❌ **Repeat styles**
```typescript
// Bad - duplicated shadow code
<View style={{ shadowColor: '#000', shadowOffset: {...} }}>
```

❌ **Mix unit systems**
```typescript
// Bad
<View style={{ width: 300, height: 100 }}>  // pixels
  <Text style={{ fontSize: 1 }}>            // em units
```

---

## 🎨 Design Principles

### 1. Consistency
- Use design tokens for all visual properties
- Maintain consistent spacing and alignment
- Keep component behavior predictable

### 2. Clarity
- Clear visual hierarchy
- Meaningful color usage
- Readable typography

### 3. Accessibility
- Sufficient color contrast
- Large touch targets (min 44x44pt)
- Semantic structure

### 4. Efficiency
- Minimal visual clutter
- Clear information hierarchy
- Fast interactions

### 5. Delight
- Smooth transitions
- Responsive feedback
- Professional appearance

---

## 📚 Integration Examples

### Complete Card Component

```typescript
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Spacing, BorderRadius, Shadows, FontSize } from '../constants';

export const Card = ({ title, subtitle, isDark }) => {
  const styles = StyleSheet.create({
    card: {
      backgroundColor: isDark ? Colors.dark.surface : Colors.surface,
      borderRadius: BorderRadius.lg,
      padding: Spacing.lg,
      borderLeftWidth: 4,
      borderLeftColor: Colors.primary,
      ...Shadows.md,
    },
    title: {
      fontSize: FontSize.lg,
      fontWeight: '700',
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: Spacing.sm,
    },
    subtitle: {
      fontSize: FontSize.base,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
    },
  });

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
};
```

### Theme Switching

```typescript
export default function App() {
  const colorScheme = useColorScheme(); // 'light' or 'dark'
  
  return (
    <ThemeContext.Provider value={{ isDark: colorScheme === 'dark' }}>
      <Navigation />
    </ThemeContext.Provider>
  );
}
```

---

## 🔗 Related Documentation

- **[Architecture](ARCHITECTURE.md)** - System design
- **[Features](FEATURES.md)** - Feature showcase
- **[Setup](SETUP.md)** - Installation guide

---

**Last Updated:** January 2024
**Version:** 1.0.0
**Design System Status:** ✅ Complete & Documented
