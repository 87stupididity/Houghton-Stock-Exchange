# Houghton Stock Exchange Design Guidelines

## Design Approach
**Reference-Based Approach** - Drawing inspiration from financial platforms like Robinhood, Webull, and traditional trading interfaces like Bloomberg Terminal, adapted for modern web standards and accessibility.

## Color Palette

### Dark Mode (Primary)
- **Background**: 220 15% 8% (deep navy-charcoal)
- **Surface**: 220 12% 12% (elevated cards/panels)
- **Primary**: 142 76% 36% (financial green for gains)
- **Danger**: 0 84% 60% (red for losses/alerts)
- **Text Primary**: 220 15% 95% (near white)
- **Text Secondary**: 220 10% 70% (muted text)
- **Border**: 220 15% 20% (subtle borders)

### Light Mode
- **Background**: 220 20% 98% (clean white-blue)
- **Surface**: 0 0% 100% (pure white cards)
- **Primary**: 142 76% 36% (consistent green)
- **Danger**: 0 84% 60% (consistent red)
- **Text Primary**: 220 20% 15% (dark charcoal)
- **Text Secondary**: 220 15% 45% (medium gray)

## Typography
- **Primary Font**: Inter (Google Fonts) - excellent readability for financial data
- **Monospace**: JetBrains Mono (Google Fonts) - for stock prices and numerical data
- **Font Sizes**: text-xs to text-2xl with careful hierarchy for data density

## Layout System
**Tailwind Spacing Units**: 1, 2, 4, 6, 8, 12 for consistent rhythm
- Dense layouts use 1-2 units for financial data tables
- Standard spacing uses 4-6 units 
- Section breaks use 8-12 units

## Layout Complexity Levels

### Simple Layout
- Clean card-based design with large buttons
- Single-column mobile-first approach
- Basic buy/sell with minimal charts
- Focus on portfolio overview and simple transactions

### Intermediate Layout  
- Two-column desktop layout with sidebar navigation
- Integrated price charts with basic technical indicators
- Advanced order types (limit, stop-loss)
- Market overview dashboard with trending stocks

### Expert Layout
- Multi-panel interface similar to professional trading platforms
- Full order book display with bid/ask spreads
- Advanced charting with multiple timeframes
- Real-time market data streams and analytics panels

## Component Library

### Navigation
- Persistent sidebar with account balance always visible
- Breadcrumb navigation for complex sections
- Quick action buttons for common trading operations

### Data Display
- Real-time updating price feeds with color-coded changes
- Sortable data tables with freeze headers
- Interactive charts with hover tooltips
- Portfolio performance cards with percentage changes

### Forms & Controls
- Floating label inputs for trading forms
- Toggle switches for order types and settings
- Range sliders for quantity selection
- Confirmation modals for all trading actions

### Trading Interface
- Order book visualization with depth charts
- Quick buy/sell buttons with confirmation states
- Portfolio allocation pie charts
- Recent transactions timeline

## Responsive Behavior
- Mobile: Single-column stack with swipeable tabs
- Tablet: Flexible grid with collapsible panels
- Desktop: Full multi-panel layout based on complexity level

## Critical UX Principles
- **Financial Data Clarity**: All monetary values prominently displayed with clear positive/negative indicators
- **Confirmation Flows**: Multi-step confirmation for all trading actions to prevent errors
- **Real-time Updates**: Live price feeds and portfolio changes without page refresh
- **Performance First**: Fast loading of critical trading data, progressive enhancement for charts

## Animations
Minimal and purposeful only:
- Smooth number counter animations for price changes
- Subtle fade transitions between complexity layouts
- Loading spinners for real-time data updates

This design balances professional trading platform aesthetics with modern web accessibility, ensuring both novice and expert traders can effectively use the platform.