import type { CesiumViewerRef } from '../../common/CesiumViewer';
import { env } from '@/lib/env';
import { assetUrl } from '@/lib/basePath';
import type { Message } from '@/types';

export const INITIAL_MESSAGE: Message = {
  id: '1',
  role: 'assistant',
  content: 'Welcome! Ask me anything about the Hochvolthaus.\nYou can explore spaces, building systems, or specific properties.',
  timestamp: new Date(),
};

export const API_ENDPOINT = `${env.apiUrl}/api/v1/orchestrator-query`;

const DEMO_RESPONSES: Record<string, { keywords: string[]; response: string; highlight?: string }> = {
  room: {
    keywords: ['room', 'raum'],
    response: '**Room** is located on the 2nd floor (OG2) of the Hochvolthaus. It\'s a 45m² laboratory space used for high-voltage testing.\n\n*I\'ve highlighted this room in the 3D view above.*',
  },
  hall: {
    keywords: ['hall', 'halle'],
    response: '**Main Hall** is the central testing area on the ground floor. It spans 200m² with a 12m ceiling height for large-scale experiments.\n\n*Highlighted in the viewer above.*',
    highlight: 'MainHall',
  },
  office: {
    keywords: ['office', 'büro'],
    response: '**Office Block** is located on the 3rd floor (OG3). Contains 8 individual offices and 2 meeting rooms.\n\n*Highlighted in the viewer above.*',
    highlight: 'Office-Block',
  },
  floor: {
    keywords: ['floor', 'level', 'etage'],
    response: 'The Hochvolthaus has **4 levels**:\n\n• **EG** (Ground Floor) - Main testing hall\n• **OG1** (1st Floor) - Laboratory spaces\n• **OG2** (2nd Floor) - Research rooms\n• **OG3** (3rd Floor) - Offices & meeting rooms',
  },
  area: {
    keywords: ['area', 'size', 'square', 'fläche'],
    response: 'The total gross floor area of Hochvolthaus is approximately **2,450 m²**.\n\n• Building footprint: 612 m²\n• Height: 16 meters\n• 4 floors total',
  },
  material: {
    keywords: ['material', 'concrete', 'steel'],
    response: 'Primary structural materials:\n\n• **Reinforced concrete** - Main structure\n• **Steel framing** - Laboratory spaces\n• **EMC shielding** - Specialized materials for electromagnetic compatibility',
  },
  energy: {
    keywords: ['energy', 'power', 'strom'],
    response: 'The Hochvolthaus is designed for **high-voltage research**:\n\n• Testing capability: up to **1200kV**\n• Advanced power distribution systems\n• Specialized electrical infrastructure',
  },
};

const DEFAULT_DEMO_RESPONSE = `I am currently in **demo mode**.

When connected to the Neo4J backend, I can:
• Query specific rooms and spaces
• Highlight features in the 3D model
• Provide detailed BIM data
• Search by materials, systems, or properties

Try asking: *"Where is Room 5?"* or *"Show me the main hall"*`;

export function createDemoResponse(
  query: string,
  cesiumRef: React.RefObject<CesiumViewerRef | null>
): string {
  const q = query.toLowerCase();

  // Check for room number pattern
  const roomMatch = q.match(/room\s*(\d+)/i) || q.match(/raum\s*(\d+)/i);
  if (roomMatch) {
    const roomId = `Room-${roomMatch[1]}`;
    // Use requestAnimationFrame for safer timing
    requestAnimationFrame(() => {
      cesiumRef.current?.highlightFeature(roomId, '#01adef');
      cesiumRef.current?.zoomToFeature(roomId);
    });
    return `**Room ${roomMatch[1]}** is located on the 2nd floor (OG2) of the Hochvolthaus. It's a 45m² laboratory space used for high-voltage testing.\n\n*I've highlighted this room in the 3D view above.*`;
  }

  // Match against predefined responses
  for (const { keywords, response, highlight } of Object.values(DEMO_RESPONSES)) {
    if (keywords.some((kw) => q.includes(kw))) {
      if (highlight) {
        requestAnimationFrame(() => cesiumRef.current?.highlightFeature(highlight, '#01adef'));
      }
      return response;
    }
  }

  return DEFAULT_DEMO_RESPONSE;
}

export const HIDE_SCROLLBAR = '[&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]';

export const EXAMPLE_QUESTIONS = {
  bimGraph: {
    title: 'BIM Graph',
    questions: [
      'How do I get from room 104 to room 201?',
      'How many doors are in the proposed design?',
      'What rooms were added in the proposed version that did not exist in the as-built?',
      'List all laboratories in the proposed version',
      'What rooms are on the second floor?',
      'Which rooms can hold more than 10 people?',
      'Which rooms are directly connected to room F201?',
    ],
  },
  semanticSearch: {
    title: 'Semantic Search',
    questions: [
      'Which rooms face the south side of the building?',
      'What is room 301 used for?',
      'Find a room suitable for collaborative work',
      'What is the design concept of the Hochvolthaus?',
      'What is the history of the Hochvolthaus building?',
    ],
  },
  urbanEnvironment: {
    title: 'Urban & Environment',
    questions: [
      'What is the noise level around the building?',
      'Which facade has the highest solar radiation?',
      'How many surrounding buildings are nearby?',
      'How far is the nearest subway station?',
      'Analyze the greenery and vegetation around the building',
    ],
  },
  multiTool: {
    title: 'Multi-Tool & Navigation',
    questions: [
      'What changed between the as-built and proposed versions and what is the noise level?',
      'What is the design history of the building and how many rooms does it have?',
      'Show the walking route from the nearest subway station and the indoor path to room 202',
    ],
  },
};

/** Tileset identifier keys used for registry lookup */
export type TilesetId = 'design' | 'tumBlock' | 'asBuilt' | 'designSpace' | 'asBuiltSpace';

/** Tileset configuration with URL and display name */
export const TILESET_CONFIG: Record<TilesetId, { url: string; name: string }> = {
  design: { url: assetUrl('/3dtiles/HochvoltNexus/tileset.json'), name: 'DESIGN MODEL' },
  tumBlock: { url: assetUrl('/3dtiles/tum_block/tileset.json'), name: 'TUM Block' },
  asBuilt: { url: assetUrl('/3dtiles/Hochvolthaus-As-Built/tileset.json'), name: 'AS-BUILT MODEL' },
  designSpace: { url: assetUrl('/3dtiles/Nexus_Space/tileset.json'), name: 'DESIGN SPACE' },
  asBuiltSpace: { url: assetUrl('/3dtiles/As-Built_Space/tileset.json'), name: 'AS-BUILT SPACE' },
};

/** @deprecated Use TILESET_CONFIG instead */
export const TILESET_URLS = {
  design: TILESET_CONFIG.design.url,
  tumBlock: TILESET_CONFIG.tumBlock.url,
  asBuilt: TILESET_CONFIG.asBuilt.url,
  designSpace: TILESET_CONFIG.designSpace.url,
  asBuiltSpace: TILESET_CONFIG.asBuiltSpace.url,
} as const;

export const ANALYSIS_LAYERS: Record<string, {image: string; bounds: number[] }> = {
  'transport': {
    image: assetUrl('/layers/service_area.png'),
    bounds: [11.5576069, 48.142825, 11.5797015, 48.1569656]
  },

  'noise': {
    image: assetUrl('/layers/noise.png'),
    bounds: [11.5561252, 48.1465906, 11.5752923, 48.1545326]
  }
}