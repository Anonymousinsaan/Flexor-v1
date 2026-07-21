# Flexor Suite — Design System & UI Guidelines

**Version:** 1.0  
**Date:** July 21, 2026  
**Status:** Active Development  
**Repository:** [Anonymousinsaan/Flexor-v1](https://github.com/Anonymousinsaan/Flexor-v1)

---

## 1. Executive Summary

This document defines the visual design system, UI components, and interaction patterns for Flexor Suite. The design follows a cyberpunk/neon aesthetic that aligns with the high-energy, fast-paced nature of viral short-form video content creation.

### Design Philosophy

1. **Immersive** — Dark backgrounds with glowing accents create focus
2. **Energetic** — Motion and transitions reflect the fast-paced content
3. **Professional** — Clean typography and spacing ensure readability
4. **Accessible** — High contrast ratios and keyboard navigation

---

## 2. Brand Identity

### 2.1 Logo

```
┌─────────────────────────────────────┐
│                                     │
│   ╔═══════╗                         │
│   ║   F   ║  FLEXOR SUITE           │
│   ╚═══════╝  VIRAL EDITS            │
│                                     │
└─────────────────────────────────────┘
```

- **Primary Mark**: Rounded square with gradient (cyan → emerald)
- **Letter**: Bold "F" in dark background
- **Glow Effect**: Subtle blur behind logo

### 2.2 Brand Colors

| Color | Hex | Usage |
|-------|-----|-------|
| **Primary Cyan** | `#06B6D4` | Primary actions, links, accents |
| **Primary Emerald** | `#10B981` | Secondary accents, success states |
| **Background Dark** | `#08080C` | Main background |
| **Surface Dark** | `#0D0D11` | Card backgrounds, sidebar |
| **Surface Light** | `#16161E` | Elevated surfaces, inputs |
| **Text Primary** | `#F8FAFC` | Primary text (white) |
| **Text Secondary** | `#94A3B8` | Secondary text (slate-400) |
| **Text Muted** | `#64748B` | Muted text (slate-500) |
| **Border** | `#1E293B` | Subtle borders (slate-800) |

### 2.3 Gradient Palette

| Gradient | Colors | Usage |
|----------|--------|-------|
| **Brand Gradient** | `from-cyan-400 to-emerald-400` | Logo, CTAs, highlights |
| **Background Glow** | `cyan-500/5` | Ambient background effects |
| **Card Hover** | `cyan-500/20` | Interactive hover states |

---

## 3. Typography

### 3.1 Font Stack

```css
/* Primary - Space Grotesk */
--font-sans: "Space Grotesk", "Inter", ui-sans-serif, system-ui, sans-serif;

/* Monospace - JetBrains Mono */
--font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;
```

### 3.2 Type Scale

| Scale | Size | Weight | Usage |
|-------|------|--------|-------|
| **Display** | 3xl (30px) | Bold | Page titles |
| **Heading 1** | 2xl (24px) | Bold | Section headers |
| **Heading 2** | xl (20px) | Semibold | Card titles |
| **Heading 3** | base (16px) | Semibold | Subsection headers |
| **Body** | sm (14px) | Regular | Body text |
| **Small** | xs (12px) | Medium | Labels, captions |
| **Micro** | 10px | Regular | Timestamps, codes |

### 3.3 Typography Examples

```tsx
// Page Title
<h1 className="text-3xl font-sans font-bold tracking-tight text-white">
  Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
    Flexor Suite
  </span>
</h1>

// Section Header
<h2 className="text-lg font-sans font-semibold text-white">
  Your Workspace Timeline
</h2>

// Label
<label className="text-xs font-semibold text-slate-400">
  Topic Description
</label>

// Code/Monospace
<span className="font-mono text-xs text-cyan-400">
  CONVEX SCHEMA: ACTIVE
</span>
```

---

## 4. Layout System

### 4.1 Grid Structure

```
┌─────────────────────────────────────────────────────┐
│                   Mobile Header                      │
├─────────┬───────────────────────────────────────────┤
│         │                                           │
│  Side   │              Main Content                 │
│  bar    │                                           │
│  (264px)│  ┌─────────────────────────────────────┐  │
│         │  │  Content Area (max-w-7xl)           │  │
│         │  │  padding: 1.5rem (24px)             │  │
│         │  └─────────────────────────────────────┘  │
│         │                                           │
└─────────┴───────────────────────────────────────────┘
```

### 4.2 Responsive Breakpoints

| Breakpoint | Width | Behavior |
|------------|-------|----------|
| Mobile | < 768px | Stacked layout, hamburger menu |
| Tablet | 768px - 1024px | Sidebar hidden, full width |
| Desktop | > 1024px | Sidebar visible, max-w-7xl |

### 4.3 Spacing System

| Token | Value | Usage |
|-------|-------|-------|
| **xs** | 4px | Tight spacing |
| **sm** | 8px | Small gaps |
| **md** | 16px | Default spacing |
| **lg** | 24px | Section spacing |
| **xl** | 32px | Large gaps |
| **2xl** | 48px | Page margins |

### 4.4 Container Classes

```tsx
// Main Content Area
<main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto max-w-7xl mx-auto w-full space-y-6">

// Sidebar
<aside className="hidden md:block w-64 bg-[#0D0D11] border-r border-slate-800/50 shrink-0 h-screen sticky top-0">

// Mobile Header
<header className="md:hidden flex items-center justify-between px-4 py-3 bg-[#0D0D11] border-b border-slate-800/50 z-30 sticky top-0">
```

---

## 5. Component Library

### 5.1 Cards

#### Standard Card
```tsx
<div className="p-5 bg-[#0D0D11]/90 border border-slate-800/50 rounded-2xl 
  flex items-center gap-4 hover:border-cyan-500/20 transition-all duration-300">
  {/* Content */}
</div>
```

#### Interactive Card
```tsx
<div className="p-5 rounded-xl border transition-all cursor-pointer relative group 
  bg-[#16161E]/40 border-slate-800/50 hover:border-slate-700/50 
  hover:bg-[#16161E]/80">
  {/* Content */}
</div>
```

#### Active Card
```tsx
<div className="p-5 rounded-xl border transition-all cursor-pointer relative group 
  bg-[#16161E] border-cyan-500/30 shadow-lg shadow-cyan-950/10">
  {/* Content */}
</div>
```

### 5.2 Buttons

#### Primary Button
```tsx
<button className="px-5 py-3 bg-cyan-500 hover:bg-cyan-600 active:bg-cyan-700 
  text-slate-950 text-sm font-semibold rounded-xl flex items-center gap-2 
  transition-all shadow-lg shadow-cyan-500/10 active:scale-[0.98]">
  <Icon className="w-4 h-4" />
  Button Text
</button>
```

#### Secondary Button
```tsx
<button className="px-3.5 py-1.5 bg-[#16161E] hover:bg-slate-800 
  text-slate-200 text-xs font-semibold rounded-lg flex items-center gap-1 
  border border-slate-800/50 transition-colors">
  <Icon className="w-3 h-3" />
  Button Text
</button>
```

#### Ghost Button
```tsx
<button className="w-full py-2 px-3 rounded-xl text-[11px] font-semibold 
  text-slate-500 hover:text-red-400 hover:bg-red-500/5 transition-all 
  flex items-center gap-2">
  <Icon className="w-3.5 h-3.5" />
  Button Text
</button>
```

#### Icon Button (Tab)
```tsx
<button className={`w-full py-2 px-3 rounded-lg text-xs font-medium 
  flex items-center gap-3 transition-colors 
  ${isActive 
    ? "bg-slate-800/40 text-cyan-400 border border-cyan-500/20" 
    : "text-slate-400 hover:text-white hover:bg-slate-800/20"
  }`}>
  <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-cyan-400" : "text-slate-500"}`} />
  Label
</button>
```

### 5.3 Inputs

#### Text Input
```tsx
<input type="text" 
  className="w-full bg-[#16161E]/40 border border-slate-800/60 rounded-xl 
  px-4 py-2.5 text-sm text-slate-200 placeholder-slate-600 
  focus:outline-none focus:border-cyan-500/50 transition-colors"
  placeholder="Enter text..." />
```

#### Textarea
```tsx
<textarea rows={4}
  className="w-full bg-[#16161E]/40 border border-slate-800/60 rounded-xl 
  px-4 py-3 text-sm text-slate-200 placeholder-slate-600 
  focus:outline-none focus:border-cyan-500/50 transition-colors resize-none"
  placeholder="Enter description..." />
```

### 5.4 Tags/Badges

```tsx
<span className="text-[10px] font-mono px-2 py-1 bg-slate-900 text-slate-400 
  border border-slate-800 rounded-md">
  STATUS: ACTIVE
</span>

<span className="text-[10px] font-mono px-2 py-0.5 bg-slate-900 text-slate-300 
  rounded border border-slate-800 uppercase">
  fast cuts (30s)
</span>
```

### 5.5 Progress/Status Indicators

#### Loading Spinner
```tsx
<Loader2 className="w-12 h-12 text-cyan-400 animate-spin" />
```

#### Live Indicator
```tsx
<span className="flex h-2 w-2 relative">
  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
</span>
```

#### Status Badge
```tsx
<span className="text-[10px] font-mono font-bold px-1.5 py-0.5 
  bg-emerald-950/30 text-emerald-400 rounded border border-emerald-900/40">
  FETCHED
</span>
```

---

## 6. Color Application

### 6.1 Background Hierarchy

| Level | Color | Usage |
|-------|-------|-------|
| **Base** | `#08080C` | Page background |
| **Elevated** | `#0D0D11` | Cards, sidebar |
| **Surface** | `#16161E` | Inputs, active items |
| **Overlay** | `#1E293B` | Borders, dividers |

### 6.2 Text Hierarchy

| Level | Color | Usage |
|-------|-------|-------|
| **Primary** | `#F8FAFC` | Headings, important text |
| **Secondary** | `#94A3B8` | Body text, descriptions |
| **Muted** | `#64748B` | Labels, timestamps |
| **Disabled** | `#475569` | Inactive elements |

### 6.3 Accent Colors

| Color | Hex | Usage |
|-------|-----|-------|
| **Cyan** | `#06B6D4` | Primary accent, links, CTAs |
| **Emerald** | `#10B981` | Success, positive states |
| **Amber** | `#F59E0B` | Warnings, credits |
| **Purple** | `#8B5CF6` | Secondary accent |
| **Red** | `#EF4444` | Errors, destructive actions |

### 6.4 Gradient Application

```tsx
// Logo Gradient
<div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-400 to-emerald-400 
  flex items-center justify-center shadow-lg shadow-cyan-950/40 relative">
  <span className="text-slate-950 text-lg font-black tracking-tighter">F</span>
  <div className="absolute -inset-1 bg-cyan-400/25 blur-md rounded-xl -z-10" />
</div>

// Title Gradient
<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
  Flexor Suite
</span>

// Background Glow
<div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-500/5 
  rounded-full blur-[120px] pointer-events-none -z-10" />
```

---

## 7. Spacing & Sizing

### 7.1 Component Spacing

| Component | Padding | Margin | Gap |
|-----------|---------|--------|-----|
| Card | `p-5` (20px) | `space-y-6` | `gap-4` |
| Button | `px-5 py-3` | `mt-4` | `gap-2` |
| Input | `px-4 py-2.5` | `space-y-1.5` | - |
| Badge | `px-2 py-1` | - | - |

### 7.2 Border Radius

| Element | Radius | Usage |
|---------|--------|-------|
| Card | `rounded-2xl` (16px) | Main containers |
| Button | `rounded-xl` (12px) | Interactive elements |
| Input | `rounded-xl` (12px) | Form fields |
| Badge | `rounded-md` (6px) | Small elements |
| Avatar | `rounded-full` | Profile images |

---

## 8. Animation & Motion

### 8.1 Transition Classes

```tsx
// Standard Hover
className="transition-colors duration-200"

// Smooth All
className="transition-all duration-300"

// Scale on Click
className="active:scale-[0.98] transition-transform"
```

### 8.2 Keyframe Animations

```css
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(3px); }
  to { opacity: 1; transform: translateY(0); }
}

.animate-fade-in {
  animation: fadeIn 0.2s ease-out forwards;
}
```

### 8.3 Loading States

```tsx
// Spinning Loader
<Loader2 className="w-4 h-4 animate-spin text-cyan-400" />

// Pulsing Dot
<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>

// Pulsing Element
<h3 className="animate-pulse">Generating...</h3>
```

---

## 9. Dark Mode Implementation

### 9.1 Color Tokens (CSS Variables)

```css
:root {
  --background: 222 47% 4%;
  --foreground: 210 40% 98%;
  --card: 222 47% 7%;
  --card-foreground: 210 40% 98%;
  --primary: 187 94% 43%;
  --primary-foreground: 187 94% 43%;
  --secondary: 160 84% 39%;
  --muted: 217 33% 17%;
  --accent: 187 94% 43%;
  --destructive: 0 84% 60%;
  --border: 217 33% 17%;
  --input: 217 33% 17%;
  --ring: 187 94% 43%;
}
```

### 9.2 Tailwind Dark Mode

```tsx
// Default dark theme (no prefix needed)
<div className="bg-[#08080C] text-slate-300">

// Conditional light mode (if needed)
<div className="dark:bg-[#08080C]">
```

---

## 10. Accessibility

### 10.1 Color Contrast

| Element | Foreground | Background | Ratio | WCAG |
|---------|------------|------------|-------|------|
| Primary Text | `#F8FAFC` | `#08080C` | 18.1:1 | AAA |
| Secondary Text | `#94A3B8` | `#08080C` | 6.5:1 | AA |
| Muted Text | `#64748B` | `#08080C` | 4.2:1 | AA |
| Cyan Accent | `#06B6D4` | `#08080C` | 9.4:1 | AAA |

### 10.2 Keyboard Navigation

```tsx
// Focus States
<button className="focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-[#08080C]">

// Skip Link
<a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4">
  Skip to main content
</a>
```

### 10.3 Screen Reader Support

```tsx
// Icon Buttons
<button aria-label="Delete project">
  <Trash2 className="w-4 h-4" />
</button>

// Live Regions
<div role="status" aria-live="polite">
  {isGenerating && <p>Generating script...</p>}
</div>

// Semantic HTML
<nav aria-label="Main navigation">...</nav>
<main id="main-content">...</main>
```

### 10.4 Focus Management

```tsx
// Modal Focus Trap
useEffect(() => {
  if (isOpen) {
    modalRef.current?.focus();
  }
}, [isOpen]);

// Roving Tab Index for Tabs
<div role="tablist" aria-label="Workspace tabs">
  {tabs.map((tab, index) => (
    <button
      role="tab"
      aria-selected={activeTab === tab.id}
      tabIndex={activeTab === tab.id ? 0 : -1}
      key={tab.id}
    >
      {tab.label}
    </button>
  ))}
</div>
```

---

## 11. Responsive Design

### 11.1 Mobile-First Approach

```tsx
// Mobile: Stacked
// Tablet: 2 columns
// Desktop: 4 columns

<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
  {/* Cards */}
</div>
```

### 11.2 Responsive Typography

```tsx
<h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
  Welcome
</h1>

<p className="text-sm sm:text-base lg:text-lg">
  Description text
</p>
```

### 11.3 Responsive Spacing

```tsx
<main className="p-4 sm:p-6 lg:p-8">
  {/* Content */}
</main>

<div className="space-y-4 sm:space-y-6 lg:space-y-8">
  {/* Sections */}
</div>
```

---

## 12. Icon System

### 12.1 Icon Library

- **Lucide React** — Primary icon library
- **Custom SVG** — Brand-specific icons

### 12.2 Icon Sizes

| Size | Pixels | Usage |
|------|--------|-------|
| **xs** | 12px | Inline indicators |
| **sm** | 16px | Button icons, list items |
| **md** | 20px | Navigation, cards |
| **lg** | 24px | Headers, feature highlights |
| **xl** | 32px | Empty states, hero icons |

### 12.3 Icon Usage Examples

```tsx
// Inline with text
<button className="flex items-center gap-2">
  <Sparkles className="w-4 h-4" />
  Generate Script
</button>

// Standalone
<div className="p-3 bg-cyan-500/10 text-cyan-400 rounded-xl">
  <Video className="w-6 h-6" />
</div>

// Navigation item
<button className="flex items-center gap-3">
  <Icon className={`w-4 h-4 ${isActive ? "text-cyan-400" : "text-slate-500"}`} />
  <span>Label</span>
</button>
```

---

## 13. Special Effects

### 13.1 Glow Effects

```tsx
// Logo Glow
<div className="absolute -inset-1 bg-cyan-400/25 blur-md rounded-xl -z-10" />

// Background Glow
<div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-500/5 
  rounded-full blur-[120px] pointer-events-none -z-10" />

// Card Glow on Hover
<div className="hover:shadow-lg hover:shadow-cyan-950/20 transition-shadow">
```

### 13.2 Gradient Borders

```tsx
<div className="p-[1px] rounded-2xl bg-gradient-to-r from-cyan-500 to-emerald-500">
  <div className="bg-[#0D0D11] rounded-2xl p-5">
    {/* Content */}
  </div>
</div>
```

### 13.3 Animated Background

```tsx
<div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(6,182,212,0.05),transparent_50%)]" />
<div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(16,185,129,0.05),transparent_50%)]" />
```

---

## 14. Custom Scrollbars

```css
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: rgba(13, 13, 17, 0.4);
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(110, 110, 140, 0.2);
  border-radius: 4px;
}

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: rgba(110, 110, 140, 0.4);
}
```

Usage:
```tsx
<div className="overflow-y-auto custom-scrollbar h-[480px]">
  {/* Scrollable content */}
</div>
```

---

## 15. Design Tokens (Tailwind)

### 15.1 Custom Theme

```css
@theme {
  --font-sans: "Space Grotesk", "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;
}
```

### 15.2 Color Palette

| Tailwind Class | Hex | Usage |
|----------------|-----|-------|
| `bg-[#08080C]` | `#08080C` | Page background |
| `bg-[#0D0D11]` | `#0D0D11` | Card background |
| `bg-[#16161E]` | `#16161E` | Elevated surface |
| `text-slate-200` | `#E2E8F0` | Primary text |
| `text-slate-400` | `#94A3B8` | Secondary text |
| `text-slate-500` | `#64748B` | Muted text |
| `border-slate-800` | `#1E293B` | Borders |
| `text-cyan-400` | `#22D3EE` | Primary accent |
| `bg-cyan-500` | `#06B6D4` | Primary actions |
| `text-emerald-400` | `#34D399` | Success accent |
| `bg-emerald-500` | `#10B981` | Success actions |

---

## 16. Component Patterns

### 16.1 Card Pattern

```tsx
<div className="p-5 bg-[#0D0D11]/90 border border-slate-800/50 rounded-2xl 
  flex items-center gap-4 hover:border-cyan-500/20 transition-all duration-300">
  <div className="p-3 bg-cyan-500/10 text-cyan-400 rounded-xl">
    <Icon className="w-6 h-6" />
  </div>
  <div>
    <div className="text-xs text-slate-500 font-medium">Label</div>
    <div className="text-2xl font-mono font-bold text-white mt-0.5">Value</div>
  </div>
</div>
```

### 16.2 Form Pattern

```tsx
<div className="space-y-1.5">
  <label className="text-xs font-semibold text-slate-400 block">
    Label
  </label>
  <input 
    type="text"
    className="w-full bg-[#16161E]/40 border border-slate-800/60 rounded-xl 
    px-4 py-2.5 text-sm text-slate-200 placeholder-slate-600 
    focus:outline-none focus:border-cyan-500/50 transition-colors"
    placeholder="Enter value..."
  />
</div>
```

### 16.3 List Item Pattern

```tsx
<div className="p-3 bg-[#16161E]/40 border border-slate-800/40 rounded-xl 
  flex items-center justify-between gap-4 hover:border-slate-800/80 transition-colors">
  <div className="flex items-center gap-3">
    <div className="w-7 h-7 rounded bg-[#16161E] flex items-center justify-center 
      font-mono text-xs font-bold text-slate-400 border border-slate-800/60">
      #1
    </div>
    <div className="space-y-0.5">
      <span className="text-xs text-slate-400 font-semibold block">Title</span>
      <span className="text-[11px] text-slate-500 line-clamp-1 italic">Description</span>
    </div>
  </div>
  <div className="text-right">
    <span className="text-[11px] font-mono text-slate-500 block">Timestamp</span>
    <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 
      bg-emerald-950/30 text-emerald-400 rounded border border-emerald-900/40">
      STATUS
    </span>
  </div>
</div>
```

---

## 17. Page Templates

### 17.1 Auth Page

```tsx
<div className="min-h-screen bg-[#060608] flex items-center justify-center p-4">
  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(6,182,212,0.05),transparent_50%)]" />
  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(16,185,129,0.05),transparent_50%)]" />
  
  <div className="relative w-full max-w-md bg-slate-900/40 border border-slate-800 
    rounded-3xl p-8 space-y-6 backdrop-blur-md shadow-2xl">
    {/* Auth form */}
  </div>
</div>
```

### 17.2 Dashboard Page

```tsx
<div className="space-y-6">
  {/* Welcome Banner */}
  <div className="p-6 bg-[#0D0D11] border border-slate-800/50 rounded-2xl relative overflow-hidden">
    {/* Content */}
  </div>
  
  {/* Stats Grid */}
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
    {/* Stat cards */}
  </div>
  
  {/* Main Content */}
  <div className="bg-[#0D0D11] border border-slate-800/50 rounded-2xl p-6">
    {/* Content */}
  </div>
</div>
```

### 17.3 Split Panel Page

```tsx
<div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
  {/* Left Panel */}
  <div className="lg:col-span-5 bg-[#0D0D11] border border-slate-800/50 rounded-2xl p-6">
    {/* Form/Controls */}
  </div>
  
  {/* Right Panel */}
  <div className="lg:col-span-7 space-y-6">
    {/* Output/Preview */}
  </div>
</div>
```

---

## 18. Appendix

### 18.1 Design Resources

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Lucide Icons](https://lucide.dev/)
- [Framer Motion](https://www.framer.com/motion/)
- [Space Grotesk Font](https://fonts.google.com/specimen/Space+Grotesk)
- [JetBrains Mono Font](https://fonts.google.com/specimen/JetBrains+Mono)

### 18.2 Color Tool

- [Coolors](https://coolors.co/)
- [ColorHunt](https://colorhunt.co/)
- [Tailwind Color Generator](https://www.tailwindshades.com/)

### 18.3 Inspiration

- [Dribbble - Cyberpunk UI](https://dribbble.com/tags/cyberpunk-ui)
- [Behance - Dark Mode](https://www.behance.net/search/projects?search=dark+mode+ui)
- [Awwwards - Dark Websites](https://www.awwwards.com/websites/dark/)

---

**Document Author:** Flexor Design Team  
**Last Updated:** July 21, 2026  
**Next Review:** August 21, 2026
