# Overview

The Houghton Stock Exchange is a comprehensive financial trading platform that simulates stock market operations. Built as a full-stack web application, it provides users with the ability to trade stocks, manage portfolios, and view market data in real-time. The platform features multiple layout complexity levels (simple, intermediate, expert) to accommodate different user experience preferences, from basic trading interfaces to advanced financial dashboards with comprehensive market analytics.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client-side application is built with React and TypeScript, utilizing a component-based architecture with shadcn/ui for the design system. The frontend follows a modern React pattern with:

- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management and caching
- **Styling**: Tailwind CSS with a custom design system inspired by financial platforms like Robinhood and Bloomberg Terminal
- **Theme System**: Context-based theme provider supporting light/dark modes and three layout complexity levels
- **Component Library**: Radix UI primitives with custom styling for consistent, accessible UI components

## Backend Architecture
The server uses Express.js with TypeScript in a RESTful API pattern:

- **Framework**: Express.js with middleware for JSON parsing, CORS, and request logging
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Authentication**: Replit Auth integration with OpenID Connect for user management
- **Session Management**: PostgreSQL-backed sessions with connect-pg-simple
- **API Design**: RESTful endpoints with consistent error handling and response formatting

## Data Storage Solutions
The application uses PostgreSQL as the primary database with Drizzle ORM providing:

- **User Management**: Complete user profiles with financial preferences and cash balances
- **Company/Stock Data**: Stock symbols, company information, and current pricing
- **Trading System**: Orders, holdings, and transaction history tracking
- **Market Data**: Portfolio analytics and market statistics
- **Session Storage**: Authentication sessions and user state persistence

## Authentication and Authorization
Security is handled through Replit's integrated authentication system:

- **OpenID Connect**: Industry-standard authentication protocol
- **Session-based Auth**: Secure session management with PostgreSQL storage
- **Route Protection**: Middleware-based authentication checks for API endpoints
- **User Context**: Persistent user state across the application

## Trading and Financial Logic
The platform implements core financial trading operations:

- **Order Management**: Market and limit orders with status tracking (pending, filled, cancelled)
- **Portfolio Calculation**: Real-time portfolio value, gain/loss calculations, and performance metrics
- **Market Data**: Company listings, stock prices, volume tracking, and market statistics
- **Transaction History**: Complete audit trail of all trading activities