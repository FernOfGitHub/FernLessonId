import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageLightboxProvider } from './ImageLightbox';

type SpikeMossSectionProps = {
  /** Back from the first page, to the list of plant groups. */
  onExit: () => void;
};

/**
 * Spike moss pages: morphology, then details.
 * Extracted from src/FernIdentifier.tsx.
 */
export function SpikeMossSection({ onExit }: SpikeMossSectionProps) {
  const [page, setPage] = useState<'morphology' | 'details'>('morphology');

  if (page === 'details') {
    return (
      <ImageLightboxProvider>
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <button
                onClick={() => setPage('morphology')}
                className="flex items-center gap-2 mb-6 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg px-3 py-2 -ml-2 transition w-fit"
              >
                <ChevronLeft size={20} />
                Back
              </button>
              <h1 className="text-2xl font-bold text-gray-800 mb-4">Spike Moss Morphology, Details</h1>
              <p className="text-gray-600 mb-4">Characters of a spike moss (Selaginellaceae):</p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
                <li><strong>Microphylls</strong> — Tiny, scale-like leaves with a single vein; arranged in four ranks or flattened (frond-like); often dimorphic (lateral vs median leaves).</li>
                <li><strong>Ligule</strong> — Small tongue-like flap near the base of each leaf on the upper side; present in all <em>Selaginella</em> and useful for identification.</li>
                <li><strong>Stems</strong> — Branching (often dichotomous); creeping, ascending, or erect; may bear rhizophores (root-like structures that grow down from the stem).</li>
                <li><strong>Rhizophores</strong> — Leafless, root-like branches that produce roots; position (along stem) can help tell species apart.</li>
                <li><strong>Strobili (spore cones)</strong> — Terminal, often four-sided or flattened; heterosporous (produce both megaspores and microspores), unlike most clubmosses.</li>
                <li><strong>Size and habit</strong> — Small, low; mat-forming or trailing; some species can curl when dry and revive when wet (resurrection plants).</li>
                <li><strong>Habitat</strong> — Moist, shady, or rocky; forest floor, cliffs, stream banks; a few in seasonally dry or xeric sites.</li>
              </ul>
            </div>
          </div>
        </div>
      </ImageLightboxProvider>
    );
  }

  return (
    <ImageLightboxProvider>
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <button
              onClick={onExit}
              className="flex items-center gap-2 mb-6 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg px-3 py-2 -ml-2 transition w-fit"
            >
              <ChevronLeft size={20} />
              Back
            </button>
            <h1 className="text-2xl font-bold text-gray-800 mb-4">Spike Moss Morphology</h1>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Spike mosses (Selaginellaceae) are small, often mat-forming lycophytes with branching stems and tiny scale-like leaves. They bear strobili and many have a ligule. They occur in moist, shady, or rocky habitats.
            </p>
            <div className="flex justify-center">
              <button
                onClick={() => setPage('details')}
                className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium"
              >
                Details
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </ImageLightboxProvider>
  );
}
