# Daily Routine & Meal Tracker

## Overview

A productivity web application for managing daily routine tasks and meal schedules. Users can track tasks with priorities and categories, log meals with nutritional information (calories, protein, carbs, fats), and monitor daily progress through a clean, modern interface inspired by tools like Linear and Todoist.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with CSS variables for theming (light/dark mode support)
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Forms**: React Hook Form with Zod validation
- **Build Tool**: Vite with custom plugins for Replit integration

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (ESM modules)
- **API Pattern**: RESTful endpoints under `/api/` prefix
- **Development**: Vite dev server with HMR proxied through Express
- **Production**: Static file serving from built client assets

### Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts` (shared between client and server)
- **Validation**: Zod schemas generated from Drizzle schemas via `drizzle-zod`
- **Current Storage**: In-memory storage implementation (`MemStorage` class)
- **Database Ready**: PostgreSQL configuration present in `drizzle.config.ts`

### Key Design Patterns
- **Monorepo Structure**: Client code in `client/`, server in `server/`, shared types in `shared/`
- **Path Aliases**: `@/` maps to client source, `@shared/` maps to shared code
- **Schema-First**: Database schemas define types used across the entire application
- **API Layer**: `apiRequest` utility handles fetch calls with error handling

### Data Models
- **Users**: Basic auth structure (id, username, password)
- **Tasks**: Title, description, time, category, priority, completed status
- **Meals**: Name, meal type, time, calories, macros (protein/carbs/fats), notes, completed status

## External Dependencies

### Database
- **PostgreSQL**: Required for production (configured via `DATABASE_URL` environment variable)
- **Drizzle Kit**: Database migrations stored in `/migrations` directory

### UI Framework Dependencies
- **Radix UI**: Full suite of accessible UI primitives
- **Tailwind CSS**: Utility-first styling with custom theme configuration
- **Lucide React**: Icon library
- **date-fns**: Date manipulation utilities

### Development Tools
- **Vite**: Frontend build and dev server
- **esbuild**: Server bundling for production
- **tsx**: TypeScript execution for development

### Replit-Specific
- `@replit/vite-plugin-runtime-error-modal`: Error overlay in development
- `@replit/vite-plugin-cartographer`: Development tooling
- `@replit/vite-plugin-dev-banner`: Development environment indicator