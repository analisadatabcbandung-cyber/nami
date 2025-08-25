# Overview

This is a PWA (Progressive Web Application) that replicates the OpenPilot AI driving assistant interface, specifically designed for mobile devices. The application provides a comprehensive dashboard for monitoring vehicle data, AI-powered chat assistance, and voice command functionality, similar to comma.ai's OpenPilot system.

The application features a full-stack TypeScript architecture with a React frontend, Express backend, and includes PWA capabilities for offline functionality and mobile optimization. It integrates with OpenAI's GPT-5 model for conversational AI assistance and includes comprehensive vehicle monitoring features.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React 18** with TypeScript for the main UI framework
- **Vite** as the build tool and development server with hot module replacement
- **TailwindCSS** for styling with a custom dark theme optimized for driving environments
- **shadcn/ui** component library built on Radix UI primitives for consistent, accessible components
- **Wouter** for lightweight client-side routing
- **TanStack Query** for server state management and caching
- **PWA Support** with service worker for offline functionality and mobile app-like experience

## Backend Architecture
- **Express.js** server with TypeScript for API endpoints
- **RESTful API design** with structured error handling and request logging
- **Memory-based storage** (MemStorage class) for development, with database abstraction layer (IStorage interface)
- **OpenAI integration** using GPT-5 for AI chat responses and voice command processing
- **Real-time vehicle data** simulation for dashboard updates

## Database Schema
- **PostgreSQL** with Drizzle ORM for type-safe database operations
- **Three main entities:**
  - `vehicle_data`: Speed, engagement status, navigation info, driver attention monitoring
  - `chat_messages`: AI conversation history with user/assistant differentiation  
  - `voice_commands`: Speech recognition command processing and responses
- **JSON location data** for GPS coordinates and navigation

## Authentication & Session Management
- Currently using a development-focused approach without formal authentication
- Session handling prepared through `connect-pg-simple` for PostgreSQL session storage
- Cookie-based session management infrastructure in place for future implementation

## Component Architecture
- **Modular dashboard components** with real-time data binding
- **Voice recognition** using browser Web Speech API with fallback handling
- **Mobile-first responsive design** with landscape orientation optimization
- **Custom animations** for engagement indicators and voice waveform visualization

## State Management
- **React Query** for server state with automatic refetching for real-time vehicle data
- **Local component state** for UI interactions and temporary data
- **Context providers** for shared application state like theme and toast notifications

# External Dependencies

## Core Framework Dependencies
- **@neondatabase/serverless**: PostgreSQL database connection for Neon cloud database
- **drizzle-orm**: Type-safe ORM for database operations with PostgreSQL dialect
- **@tanstack/react-query**: Server state management with caching and synchronization

## UI Component Libraries
- **@radix-ui/react-***: Comprehensive set of accessible, unstyled UI primitives
- **lucide-react**: Icon library with consistent styling
- **tailwindcss**: Utility-first CSS framework with custom theme variables
- **class-variance-authority**: Type-safe component variants
- **clsx**: Conditional className utility

## AI & Speech Integration
- **OpenAI API**: GPT-5 integration for conversational AI and voice command processing
- **Web Speech API**: Browser-native speech recognition for voice commands
- **react-hook-form**: Form handling with validation using @hookform/resolvers and zod

## Development & Build Tools
- **vite**: Fast build tool with development server and HMR
- **typescript**: Static type checking throughout the application
- **@replit/vite-plugin-***: Replit-specific development tools for runtime error handling

## Mobile & PWA Features
- **Service Worker**: Offline caching and PWA installation prompts
- **Web App Manifest**: Mobile app metadata for installation and theming
- **Responsive Design**: Mobile-first approach with touch-optimized interactions

## Geolocation Services
- **Browser Geolocation API**: Real-time location tracking for navigation features
- **Custom geolocation hooks**: Abstracted location services with error handling