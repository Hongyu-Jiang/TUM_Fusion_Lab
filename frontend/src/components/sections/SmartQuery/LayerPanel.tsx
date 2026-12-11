import type { LayerVisibility, LayerKey } from './types';

interface LayerPanelProps {
  visibility: LayerVisibility;
  onToggle: (layer: LayerKey) => void;
}

const LAYERS: { key: LayerKey; label: string }[] = [
  { key: 'rooms', label: 'ROOMS L1-2-3' },
  { key: 'tumBlock', label: 'TUM BLOCK' },
  { key: 'asBuilt', label: 'AS-BUILT MODEL' },
];

export default function LayerPanel({ visibility, onToggle }: LayerPanelProps) {
  return (
    <div className="mb-4 space-y-1">
      {LAYERS.map(({ key, label }) => (
        <button
          key={key}
          type="button"
          onClick={() => onToggle(key)}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <span
            className={`w-3 h-3 border-2 transition-colors ${
              visibility[key]
                ? 'bg-[#01adef] border-[#01adef]'
                : 'border-black/40'
            }`}
          />
          <span className="text-sm font-medium tracking-wider font-mono text-black/80 group-hover:text-black transition-colors">
            {label}
          </span>
        </button>
      ))}
    </div>
  );
}
