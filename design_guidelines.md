# CV Builder - Design Guidelines

## Design Approach

**Hybrid Strategy**: Clean, functional builder interface inspired by **Notion** and **Canva** for the editing experience, with three distinct professional resume template styles that showcase modern design diversity.

## Typography System

**Primary Font**: Inter (Google Fonts) - clean, professional, excellent bilingual support
**Secondary Font**: Merriweather (for elegant template accents)

**Hierarchy**:
- Headings: 32px (Hero), 24px (Section), 18px (Subsection)
- Body: 16px (default), 14px (secondary)
- Small: 12px (captions, metadata)
- Weight distribution: 400 (regular), 500 (medium), 700 (bold)

**RTL/LTR Handling**: Automatic text-align switching, mirrored layouts for Arabic

## Layout System

**Spacing Primitives**: Tailwind units 2, 4, 6, 8, 12, 16 for consistent rhythm
**Container**: max-w-7xl for main content, max-w-4xl for forms
**Grid**: 12-column system for flexibility across sections

## Component Library

### Navigation
- Fixed top navbar: Logo left, nav links center, language switcher right
- Height: h-16, backdrop blur effect
- Mobile: Hamburger menu with slide-in drawer

### Home Page Structure
1. **Hero Section** (h-screen): 
   - Split layout: Left (60%) compelling headline + CTA, Right (40%) animated template preview carousel
   - Gradient background with subtle pattern overlay
   - Primary CTA: Large button "Start Building" with arrow icon
   
2. **Template Showcase**: 3-column grid displaying template cards with hover lift effect

3. **Features Section**: 2-column alternating layout (image-text pairs) highlighting PDF export, bilingual support, live preview

4. **CTA Footer**: Centered call-to-action with secondary button

### Builder Page Layout
**Two-panel split screen**:
- Left Panel (40%): Scrollable form with collapsible sections (Personal, Experience, Education, Skills)
- Right Panel (60%): Sticky live preview showing selected template
- Mobile: Stacked with toggle between edit/preview modes

### Forms
- Input fields: h-12, rounded-lg borders, subtle shadow on focus
- Section headers: Collapsible with chevron icons
- Validation: Inline error states with red accent
- Add/Remove buttons for dynamic lists (Experience, Education)

### Template Selection Page
- Grid layout: 3 columns desktop, 2 tablet, 1 mobile
- Template cards: Preview thumbnail, title, "Use Template" button, hover scale (1.02)
- Each card shows mini preview of template design

## Three Professional Templates

### Template 1: Modern Executive
- Bold left sidebar (30%) for contact/skills with accent background
- Main content (70%) with clean typography hierarchy
- Section dividers using subtle horizontal lines
- Icon integration for contact details

### Template 2: Minimal Professional
- Full-width centered layout, max-w-3xl
- Typography-first approach with generous whitespace
- Thin dividing lines between sections
- Sans-serif throughout, varying weights for hierarchy

### Template 3: Creative Grid
- Asymmetric two-column layout
- Skills presented as badge tags
- Timeline design for experience with connecting lines
- Profile photo circle (top-left placement)

## Interactive Elements

**Buttons**:
- Primary: px-8 py-3, rounded-lg, medium weight text
- Secondary: Outlined variant with hover fill
- Icon buttons: Circular, p-2, for add/remove actions

**Template Preview Cards**:
- Hover: Subtle shadow elevation + scale
- "Use Template" button appears on hover
- Active state: Border highlight

**Language Switcher**: Toggle component with flag icons, smooth slide animation

## PDF Export Styling
- Maintain template integrity in PDF
- Optimize for A4 dimensions
- Ensure high contrast for printing
- Preserve layout structure without scroll artifacts

## Responsive Breakpoints
- Mobile: < 640px (single column, stacked panels)
- Tablet: 640px - 1024px (adjusted grid columns)
- Desktop: > 1024px (full multi-column layouts)

## Images

**Hero Section**: Right-side preview carousel showing animated template transitions (mock CV examples with professional photography style, clean desk aesthetic)

**Features Section**: 3 supporting images
1. PDF export visualization (document icon with download arrow)
2. Bilingual toggle interface screenshot
3. Live preview demonstration (split-screen mockup)

**Template Cards**: Each template needs a full-page preview thumbnail showing complete CV layout

All images should use professional stock photography aesthetic - clean, well-lit, modern office/professional context.

## Accessibility
- ARIA labels for all interactive elements
- Keyboard navigation throughout builder
- Focus indicators on all form inputs
- Screen reader support for template selection
- Minimum contrast ratio 4.5:1 for text