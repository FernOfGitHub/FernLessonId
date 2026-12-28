import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageLightboxProvider } from './ImageLightbox';

type QuillwortSectionProps = {
  /** Back from the first page, to the list of plant groups. */
  onExit: () => void;
};

/**
 * Quillwort pages: morphology, then details.
 * Extracted from src/FernIdentifier.tsx.
 */
export function QuillwortSection({ onExit }: QuillwortSectionProps) {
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
              <h1 className="text-2xl font-bold text-gray-800 mb-4">Quillwort Morphology, Details</h1>
              <p className="text-gray-600 mb-4">Characters of a quillwort (<em>Isoetes</em>):</p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
                <li><strong>Leaves</strong> — Quill-like, narrow, in a basal rosette; microphylls with a single vein; often hollow or with internal air channels; base expanded and wrapping the stem (where sporangium sits).</li>
                <li><strong>Stem (corm)</strong> — Short, tuberous, corm-like; mostly below ground; bears the leaves above and roots below.</li>
                <li><strong>Sporangia</strong> — Sunken in the expanded, spoon-shaped base of each leaf; heterosporous (megaspores and microspores in different sporangia).</li>
                <li><strong>Ligule</strong> — Small flap on the upper side of the leaf base, near the sporangium; present in all <em>Isoetes</em>.</li>
                <li><strong>Roots</strong> — Emerge from the lower part of the corm; often simple and unbranched.</li>
                <li><strong>Size and habit</strong> — Small; leaves usually a few inches to about a foot; rosette often submerged or at the water edge.</li>
                <li><strong>Habitat</strong> — Aquatic or semi-aquatic; shallow water, wet mud, seasonally flooded pools, lake margins; a few in wet terrestrial sites.</li>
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
            <h1 className="text-2xl font-bold text-gray-800 mb-4">Quillwort Morphology</h1>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Quillworts (<em>Isoetes</em>) are aquatic or semi-aquatic lycophytes with a short, corm-like stem and quill-like leaves in a basal rosette. Spores are produced in sunken sporangia at the leaf bases. They grow in shallow water or wet soils.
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
