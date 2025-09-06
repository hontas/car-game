# Car Game Project

## Overview
A 2D side-scrolling car game built with React 19, TypeScript, CSS Modules, and Vite. The player controls a car that can extend wheels to jump over obstacles or shrink to go under obstacles.

## Project Structure
```
src/
├── components/
│   ├── Car/
│   │   ├── Car.tsx - Main car component with transform modes
│   │   └── Car.module.css - Car styling with extensions and miniature mode
│   ├── Game/
│   │   ├── Game.tsx - Main game loop and state management
│   │   └── Game.module.css - Game world styling
│   └── BackgroundObjects/
│       ├── BackgroundObjects.tsx - Scrolling trees and street lights
│       └── BackgroundObjects.module.css - Background object styling
├── App.tsx - Main app component
└── main.tsx - Entry point
```

## Current Features

### Car Mechanics
- **Stationary car** at position (150, 300) - only background scrolls
- **Arrow Up**: Extends antenna-like struts to lift car body 80px above ground (2+ car heights)
  - Wheels stay grounded, body lifts via extendable gray struts
  - Struts extend from 8px to 88px height
  - No animation - instant extension/retraction
- **Arrow Down**: Shrinks entire car to 50% size with reduced speed
  - Transform origin: center bottom (anchored to ground)
  - Speed reduces from 3 to 1.5 pixels/frame
  - Car color changes to lighter shade

### Background System
- **Infinite scrolling** background objects (trees and street lights)
- **Looping pattern** every 7500px for seamless repetition
- **Performance optimized** - only renders visible objects
- **Layering**: Struts (z:0) < Wheels (z:2) < Body (z:3) < Street lights (z:3)

### Game Loop
- **60fps animation** using requestAnimationFrame
- **Speed-based scrolling** with different speeds for different car modes
- **Keyboard controls** with proper key press/release handling

## Technical Implementation

### Car Component Structure
```tsx
<div className="car" style={{ transform: "translate(x, y) scale(?)" }}>
  <div className="body"></div>
  <div className="struts">
    <div className="strutFront"></div>
    <div className="strutRear"></div>
  </div>
  <div className="wheels">
    <div className="wheelFront"></div>
    <div className="wheelRear"></div>
  </div>
</div>
```

### Game State
```typescript
interface GameState {
  isExtended: number // 0=normal, 1=extended, -1=miniature
  speed: number // 3=normal, 1.5=miniature
  scrollOffset: number // Current scroll position
}
```

### Background Objects
- **Trees**: Green rectangles with brown trunks, varied positioning using sine waves
- **Street Lights**: Yellow glowing rectangles on gray poles
- **Positioning**: Uses `baseX + (loopIndex * loopWidth) - (scrollOffset % loopWidth)`

## Development Setup
- **React 19** with TypeScript
- **Vite** for build/dev server
- **ESLint** configured for code quality
- **CSS Modules** for component-scoped styling

## Controls
- **↑ Arrow**: Extend wheels (lift car body high above ground)
- **↓ Arrow**: Miniature mode (shrink car + reduce speed)
- **Release**: Return to normal mode

## Next Steps / TODOs
- Add obstacles that require using extended/miniature modes
- Add collectibles and scoring system
- Add collision detection
- Add sound effects
- Add particle effects
- Add more background variety (buildings, clouds, etc.)
- Add game over/restart mechanics

## Development Commands
- `npm run dev` - Start development server
- `npm run build` - Build for production  
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build