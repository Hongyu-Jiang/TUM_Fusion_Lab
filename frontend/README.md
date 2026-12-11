# Frontend - Next.js Application

## Tech Stack

| Category   | Technology                       |
| ---------- | -------------------------------- |
| Framework  | Next.js 16.1 (App Router)        |
| Language   | TypeScript 5.7                   |
| React      | React 19.2                       |
| Styling    | Tailwind CSS 4.1                 |
| Animation  | GSAP 3.14                        |
| 3D Viewers | Cesium, Speckle, Three.js, VCMap |
| Icons      | Lucide React                     |

## Project Structure

```
src/
├── app/                           # Next.js App Router
│   ├── api/health/route.ts        # Health check API endpoint
│   ├── globals.css                # Tailwind directives & CSS variables
│   ├── layout.tsx                 # Root layout with AppWrapper
│   ├── page.tsx                   # Smart Query page (AI chat + Cesium)
│   ├── context/page.tsx           # Context page (GIS, timeline, features)
│   └── vision/page.tsx            # Vision page (BIM, design concepts)
│
├── components/
│   ├── common/                    # Shared UI Components
│   │   ├── AppWrapper.tsx         # Root wrapper (LoadingScreen, IntroPanel, Navbar)
│   │   ├── Navbar.tsx             # Global navigation
│   │   ├── LoadingScreen.tsx      # Animated splash screen
│   │   ├── IntroPanel.tsx         # Welcome modal with project info
│   │   ├── LoadingDots.tsx        # Loading animation
│   │   ├── HochvoltNexusLogo.tsx  # ASCII art logo component
│   │   ├── CesiumViewer.tsx       # 3D globe viewer (Cesium)
│   │   ├── IFCViewer.tsx          # BIM viewer (Speckle)
│   │   ├── VCMapViewer.tsx        # Virtual City map viewer
│   │   └── SpeckleViewerPointCloud.tsx  # Point cloud viewer (Speckle)
│   │
│   └── sections/                  # Page Sections
│       ├── SmartQuery/            # AI chat interface module (for / route)
│       │   ├── index.tsx          # Module entry point
│       │   ├── SmartQuery.tsx     # Main component
│       │   ├── ChatPanel.tsx      # Chat UI component
│       │   ├── LayerPanel.tsx     # Layer control panel
│       │   ├── constants.ts       # Prompt templates & constants
│       │   ├── types.ts           # TypeScript interfaces
│       │   ├── useCesiumScene.ts  # Cesium scene management hook
│       │   └── useSmartQuery.ts   # Chat logic hook
│       ├── Context.tsx            # GIS, timeline, features (for /context)
│       └── Vision.tsx             # BIM, concepts, facades (for /vision)
│
├── lib/
│   └── env.ts                     # Environment variable management
│
├── types/
│   └── index.ts                   # Shared TypeScript interfaces
```

## Viewer Architecture

Each page uses a dedicated viewer component:

| Page        | Route      | Viewer Component   | Purpose                     |
| ----------- | ---------- | ------------------ | --------------------------- |
| Smart Query | `/`        | `CesiumViewer.tsx` | 3D globe with feature query |
| Context     | `/context` | `VCMapViewer.tsx`  | City context visualization  |
| Vision      | `/vision`  | `IFCViewer.tsx`    | BIM model exploration       |

## Image Assets Guidelines

All images in `public/assets/image/` must be in **WebP format** for optimal performance.

| Image Type       | Naming Convention  | Example                              |
| ---------------- | ------------------ | ------------------------------------ |
| Place photos     | `place_{n}.webp`   | `place_1.webp` to `place_10.webp`    |
| Concept diagrams | `diagram_{n}.webp` | `diagram_1.webp` to `diagram_4.webp` |
| Facade systems   | `facade_{n}.webp`  | `facade_1.webp` to `facade_4.webp`   |
| Floor plans      | `plan_{n}.webp`    | `plan_0.webp` to `plan_4.webp`       |
| Team photos      | `team_{n}.webp`    | `team_1.webp` to `team_5.webp`       |
| Renders          | `render.webp`      | Single render image                  |

**Note:** Floor plan index starts at 0 (Floor 1 = `plan_0.webp`).

## Environment Variables

Required in `.env.local`:

```bash
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_SPECKLE_MODEL_URL=https://app.speckle.systems/projects/{id}/models/{id}
```

## Development

See root [README.md](../README.md) for setup and run instructions.
