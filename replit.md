# CV Builder Application

## Overview

A modern, bilingual (English/Arabic) CV builder web application that allows users to create professional resumes using multiple templates and export them as high-quality PDFs. The application features a live preview system, RTL/LTR language support, and a clean, Notion/Canva-inspired interface.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript using functional components and hooks

**Routing**: Wouter for lightweight client-side routing with three main pages:
- Home: Landing page with hero section, features showcase, and template previews
- Builder: Two-panel editing interface (form + live preview)
- Templates: Template selection gallery

**State Management**: 
- Context API (`CVContext`) for global CV data management
- React Query (@tanstack/react-query) for server state and caching
- Local storage persistence for CV data between sessions

**UI Component System**:
- shadcn/ui with Radix UI primitives for accessible components
- Tailwind CSS for styling with custom design tokens
- Custom theme system supporting light/dark modes
- Responsive design with mobile-first approach

**Internationalization**:
- i18next for translation management
- Supports English and Arabic with automatic RTL/LTR switching
- Language switcher in navigation with persistent language preference

**Form Handling**:
- React Hook Form with Zod schema validation
- Type-safe forms using shared schema definitions
- Real-time validation feedback

**Key Design Patterns**:
- Component composition with shadcn/ui architecture
- Custom hooks for reusable logic (useIsMobile, useToast)
- Collapsible sections in builder for better UX
- Mobile-responsive with toggle between edit/preview modes

### Backend Architecture

**Runtime**: Node.js with Express.js server

**API Structure**:
- RESTful endpoints for CV operations
- Session-based CV storage with unique session IDs
- Routes defined in `/server/routes.ts`:
  - `GET /api/cv/:sessionId` - Retrieve CV data
  - `POST /api/cv/:sessionId` - Save/update CV data

**Data Layer**:
- In-memory storage implementation (`MemStorage`) for development
- Interface-based storage abstraction (`IStorage`) for future database integration
- Drizzle ORM configured for PostgreSQL (ready for production database)

**Development Server**:
- Vite dev server integration for HMR and fast refresh
- Custom middleware for request logging
- Static file serving in production

**Build System**:
- esbuild for server bundling with optimized dependencies
- Vite for client bundling
- TypeScript compilation with path aliases
- Separate build outputs for client (`dist/public`) and server (`dist/index.cjs`)

**CV Templates**:
- Three distinct template components (Modern, Minimal, Creative)
- Print-optimized rendering for PDF export
- Template selection persisted in CV data

**PDF Generation**:
- html2pdf.js for client-side PDF export
- A4 format with optimized settings
- High-quality rendering (scale: 2, quality: 0.98)

### Data Schema

**CV Data Structure** (Zod validated):
- Personal Information: name, title, contact details, summary
- Work Experience: array of positions with company, dates, descriptions
- Education: array of degrees with institution, field, dates
- Skills: array with skill names and proficiency levels
- Template Selection: enum of available templates

**Type Safety**:
- Shared TypeScript types between client and server (`/shared/schema.ts`)
- Drizzle-Zod integration for schema validation
- Runtime validation on API endpoints

### External Dependencies

**UI Framework**:
- React 18 with TypeScript
- Wouter for routing
- Radix UI component primitives (20+ components)
- Tailwind CSS for styling
- Class Variance Authority for component variants

**Form & Validation**:
- React Hook Form for form state management
- Zod for schema validation
- @hookform/resolvers for integration

**Internationalization**:
- i18next for translation
- react-i18next for React bindings
- Custom JSON translation files for EN/AR

**Backend Stack**:
- Express.js for HTTP server
- Drizzle ORM for database operations (configured for PostgreSQL)
- @neondatabase/serverless for database driver
- Connect-pg-simple for session storage (when DB is added)

**PDF Generation**:
- html2pdf.js for client-side PDF export

**Development Tools**:
- Vite for build tooling and dev server
- tsx for TypeScript execution
- esbuild for server bundling
- PostCSS with Autoprefixer

**Database** (configured but not yet provisioned):
- PostgreSQL via Neon serverless driver
- Drizzle ORM with migrations in `/migrations`
- Schema defined in `/shared/schema.ts`
- Connection via `DATABASE_URL` environment variable

**Fonts**:
- Inter (primary sans-serif)
- Merriweather (secondary serif for elegant accents)
- JetBrains Mono (monospace)
- Loaded via Google Fonts CDN

**Asset Management**:
- Static assets served from `/attached_assets`
- Vite handles asset bundling and optimization

### تشغيل المشروع (Run the project)

مشكلة شائعة: عند تشغيل `npm install` قد تظهر رسالة "npm : The term 'npm' is not recognized" — هذا يعني أن Node.js/npm غير مُثبتان أو غير مضمَّنان في PATH.

خطوات سريعة لتشغيل المشروع على Windows:

1. تثبيت Node.js (يتضمن npm)
- خيار سريع (Windows 10/11): افتح PowerShell كمسؤول ونفّذ:
  - winget install -e --id OpenJS.NodeJS.LTS
- بديل: نزّل المثبّت من https://nodejs.org (اختر LTS) ونفّذه.
- بديل لإدارة نسخ متعددة: ثبت nvm-windows من صفحته الرسمية ثم:
  - nvm install lts
  - nvm use lts

2. تأكد من التثبيت:
- افتح Terminal جديد (مهم لإعادة تحميل PATH) ثم شغّل:
  - node -v
  - npm -v

3. داخل مجلد المشروع:
- افتح Terminal وادخل المجلد:
  - cd "C:\Users\77182\OneDrive\Desktop\ResumeCraftPro"
- ثبّت الحزم:
  - npm install

4. تشغيل الواجهة والخادم أثناء التطوير:
- لتشغيل الواجهة (Vite):
  - npm run dev
- لتشغيل الخادم (إذا أعددت سيرفر TypeScript/Express):
  - npm run server:dev
- بديل: بناء المشروع ثم التشغيل في الإنتاج:
  - npm run build
  - npm run preview
  - أو npm start (يعتمد على وجود build وملف خروج الخادم)

5. مشاكل شائعة وحلول سريعة:
- إذا ظلت رسالة "npm not recognized": تأكد من إعادة فتح Terminal بعد التثبيت، أو تحقق من PATH في إعدادات النظام.
- إذا فشل `npm install` برسائل تتعلق بالبِنا أو الحزم الأصلية: انسخ رسالة الخطأ هنا وسأحدد الحل.
- إن كنت تستخدم بدائل (yarn أو pnpm) استبدل الأوامر بما يناسب: yarn install / pnpm install و yarn dev / pnpm dev.

### تشغيل المشروع (مختصر ومباشر)

1. افتح Terminal في مجلد المشروع:
   cd "C:\Users\77182\OneDrive\Desktop\ResumeCraftPro"

2. ثبّت الحزم (مهم):
   npm run setup
   - هذا يساوي: npm install

3. شغّل بيئة التطوير:
   npm run dev
   - سكربت dev الآن يستدعي predev الذي يضمن تثبيت الحزم قبل البدء.

ملاحظات شائعة:
- إن ظهرت أخطاء مثل "Failed to resolve import 'lucide-react' ...": هذا يعني أن الحزمة غير منصّبة أو أن تثبيت الحزم فشل. أعد تشغيل:
  1) npm run setup
  2) احذف node_modules و package-lock.json ثم npm run setup مجدداً إن استمر الخطأ.
- إن رأيت تحذيرات PostCSS أو Tailwind: تأكد من أن لديك نفس نسخ Node (>=18) و أن تثبيت الحزم اكتمل بنجاح.