import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageLightboxProvider, ClickableImg } from './ImageLightbox';
import { InaturalistSpeciesLink } from './InaturalistSpeciesLink';
import { getHorsetailIdImages } from '../data/idImages';
import { HORSETAIL_DATABASE, type Horsetail } from '../data/lycophyteDatabase';
import { goBackToPage, goToPage } from '../pages';
import horsetailBranchedImg from '../../pictures/anatomy/horsetail-branched.jpg';
import horsetailUnbranchedImg from '../../pictures/anatomy/horsetail-unbranched.jpg';
import horsetailSegmentsImg from '../../pictures/anatomy/horsetail-segments.jpg';
import horsetailStrobiliImg from '../../pictures/anatomy/horsetail-stroboli.jpg';
import branchedUnbranchedImg from '../../pictures/anatomy/branched-unbranched.png';
import equisetumTeethImg from '../../pictures/anatomy/equisetum-teeth.png';

/**
 * Horsetail pages: morphology, then details, then the searchable species list.
 * Extracted from src/FernIdentifier.tsx.
 */
type HorsetailSectionProps = {
  page: 'horsetails' | 'horsetails/details' | 'horsetails/species';
  /** Search text and open entry are kept by the parent so they survive leaving this section. */
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
  expandedScientific: string | null;
  onExpandedChange: (scientificName: string | null) => void;
};

export function HorsetailSection({
  page,
  searchQuery,
  onSearchQueryChange,
  expandedScientific,
  onExpandedChange,
}: HorsetailSectionProps) {
  const [branchingChoice, setBranchingChoice] = useState<Horsetail['branching'] | null>(null);

  if (page === 'horsetails/species') {
    const searchLower = searchQuery.trim().toLowerCase();
    const filtered = searchLower
      ? HORSETAIL_DATABASE.filter(h => {
          const text = `${h.commonName} ${h.scientificName} ${h.primaryRange} ${h.subgenusLabel} ${h.branching}`.toLowerCase();
          return text.includes(searchLower);
        })
      : HORSETAIL_DATABASE;
    const bySubgenus = filtered.reduce<Record<string, Horsetail[]>>((acc, h) => {
      if (!acc[h.subgenusLabel]) acc[h.subgenusLabel] = [];
      acc[h.subgenusLabel].push(h);
      return acc;
    }, {});
    const subgenusOrder = ['Subgenus Equisetum (True Horsetails)', 'Subgenus Hippochaete (Scouring Rushes)'];
    return (
      <ImageLightboxProvider>
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <button
                onClick={() => goBackToPage('horsetails/details')}
                className="flex items-center gap-2 mb-6 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg px-3 py-2 -ml-2 transition w-fit"
              >
                <ChevronLeft size={20} />
                Back
              </button>
              <h1 className="text-2xl font-bold text-gray-800 mb-2">Horsetail Identifier</h1>
              <p className="text-gray-600 mb-4">
                {HORSETAIL_DATABASE.length} species in the genus <em>Equisetum</em>. Data from equisetum-table.
              </p>
              <div className="mb-4">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => onSearchQueryChange(e.target.value)}
                  placeholder="Search by name, range, branched, unbranched..."
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-green-500 focus:ring-2 focus:ring-green-200 focus:outline-none text-gray-800 placeholder-gray-400"
                  aria-label="Search horsetail database"
                />
              </div>
              {searchLower && (
                <p className="text-gray-600 mb-4">
                  Showing {filtered.length} of {HORSETAIL_DATABASE.length} species.
                </p>
              )}
              <div className="space-y-6 max-h-[32rem] overflow-y-auto pr-2">
                {subgenusOrder.map(label => {
                  const list = bySubgenus[label];
                  if (!list || list.length === 0) return null;
                  return (
                    <div key={label}>
                      <h2 className="text-lg font-bold text-gray-800 mb-3 sticky top-0 bg-white py-1">{label}</h2>
                      <div className="space-y-2">
                        {list.map((h, idx) => {
                          const idImages = getHorsetailIdImages(h.scientificName);
                          const hasPhotos = idImages.length > 0;
                          const isExpanded = expandedScientific === h.scientificName;
                          return (
                            <div
                              key={idx}
                              className={`border-2 rounded-lg p-4 transition ${hasPhotos ? 'cursor-pointer hover:border-green-400 hover:bg-green-50/50' : ''} ${isExpanded ? 'border-green-500 bg-green-50/70' : 'border-gray-200'}`}
                              onClick={() => hasPhotos && onExpandedChange(isExpanded ? null : h.scientificName)}
                              role={hasPhotos ? 'button' : undefined}
                              tabIndex={hasPhotos ? 0 : undefined}
                              onKeyDown={e => hasPhotos && (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onExpandedChange(isExpanded ? null : h.scientificName))}
                            >
                              <h3 className="font-bold text-gray-800">{h.commonName}</h3>
                              <p className="text-sm text-gray-600 italic">{h.scientificName}</p>
                              <p className="text-sm text-gray-700 mt-1">Range: {h.primaryRange}</p>
                              <p className="text-sm text-gray-700 mt-1">
                                <span className="font-semibold text-gray-800">Key:</span>{' '}
                                {h.branching === 'branched' ? 'Branched (whorled side branches)' : 'Unbranched (scouring-rush type)'}
                              </p>
                              {h.description && (
                                <p className="text-sm text-gray-700 mt-2 leading-relaxed">{h.description}</p>
                              )}
                              <InaturalistSpeciesLink scientificName={h.scientificName} className="mt-2 text-sm" />
                              {isExpanded && hasPhotos && (
                                <div className="mt-4 pt-4 border-t border-green-200">
                                  <p className="text-xs font-medium text-green-800 mb-2">Photos</p>
                                  <div className="grid grid-cols-3 gap-2">
                                    {idImages.map((img, i) => (
                                      <ClickableImg key={i} src={img.src} alt={img.alt} className="rounded-lg w-full object-cover max-h-40 shadow-sm" />
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
                {filtered.length === 0 && (
                  <p className="text-gray-500 py-6 text-center">No species match your search.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </ImageLightboxProvider>
    );
  }

  if (page === 'horsetails/details') {
    return (
      <ImageLightboxProvider>
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <button
                onClick={() => {
                  setBranchingChoice(null);
                  goBackToPage('horsetails');
                }}
                className="flex items-center gap-2 mb-6 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg px-3 py-2 -ml-2 transition w-fit"
              >
                <ChevronLeft size={20} />
                Back
              </button>
              <h1 className="text-2xl font-bold text-gray-800 mb-4">Horsetail Morphology, Details</h1>
              <p className="text-gray-600 mb-4">Characters used to tell horsetail species apart:</p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
                <li>
                  <strong>Branched vs unbranched</strong> — Subgenus <em>Equisetum</em> (true horsetails) have whorled, green branches from the nodes; subgenus <em>Hippochaete</em> (scouring rushes) are usually unbranched or sparsely branched.
                  <img src={branchedUnbranchedImg} alt="Branched vs unbranched horsetail" className="mt-3 w-full max-w-md rounded-lg border border-gray-200" />
                </li>
                <li><strong>Separate fertile stems</strong> — Some species (e.g. Field Horsetail) have ephemeral, non-green fertile stems in spring and later green sterile stems; others have fertile cones on green stems.</li>
                <li>
                  <strong>Stem ridges and texture</strong> — Number of ridges (often matches number of sheath teeth); smooth vs rough (silica bands); stem diameter and height.
                  <img src={equisetumTeethImg} alt="Equisetum stem ridges and teeth" className="mt-3 w-full max-w-md rounded-lg border border-gray-200" />
                </li>
                <li><strong>Sheath (nodal collar)</strong> — Shape and length of the sheath at each node; number and color of teeth (e.g. black-tipped, white-margined); whether it is loose or tight.</li>
                <li><strong>Central canal</strong> — Relative size of the hollow center (e.g. large central canal vs smaller or multiple canals) seen in a cross-section.</li>
                <li><strong>Strobilus</strong> — Position (terminal on fertile stem vs on green stem); shape (pointed vs blunt); persistence.</li>
                <li><strong>Habitat</strong> — Wet (aquatic, marsh, streamside), moist woodland, or drier ground; sun vs shade.</li>
                <li><strong>Size and habit</strong> — Dwarf vs tall; single stems vs dense clumps; evergreen vs dying back.</li>
              </ul>
              <div className="mt-8 pt-6 border-t border-gray-200">
                <p className="font-semibold text-gray-800 mb-3">Is your plant branched or unbranched?</p>
                <p className="text-sm text-gray-600 mb-4">Choose what best matches the stems you see. This helps narrow the species list on the next screen.</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => setBranchingChoice('branched')}
                    className={`flex-1 px-4 py-3 rounded-lg border-2 text-left transition font-medium ${
                      branchingChoice === 'branched'
                        ? 'border-green-600 bg-green-50 text-green-900'
                        : 'border-gray-200 hover:border-green-400 hover:bg-green-50/50 text-gray-800'
                    }`}
                  >
                    <span className="block font-semibold">Branched</span>
                    <span className="text-sm font-normal text-gray-600">Whorls of green side branches from the nodes (true horsetails, subgenus <em>Equisetum</em>)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setBranchingChoice('unbranched')}
                    className={`flex-1 px-4 py-3 rounded-lg border-2 text-left transition font-medium ${
                      branchingChoice === 'unbranched'
                        ? 'border-green-600 bg-green-50 text-green-900'
                        : 'border-gray-200 hover:border-green-400 hover:bg-green-50/50 text-gray-800'
                    }`}
                  >
                    <span className="block font-semibold">Unbranched</span>
                    <span className="text-sm font-normal text-gray-600">Mostly a single stem, no whorls of branches (scouring rushes, subgenus <em>Hippochaete</em>)</span>
                  </button>
                </div>
                {branchingChoice === 'branched' && (
                  <p className="text-sm text-gray-600 mt-3">Next will open the list filtered to <strong>branched</strong> species. Clear the search box to see all species again.</p>
                )}
                {branchingChoice === 'unbranched' && (
                  <p className="text-sm text-gray-600 mt-3">Next will open the list filtered to <strong>unbranched</strong> species. (<em>E. ramosissimum</em> is branched and won’t appear in this filter.) Clear the search box to see all species again.</p>
                )}
              </div>
              <div className="flex justify-center mt-8 pt-6 border-t border-gray-200">
                <button
                  onClick={() => {
                    goToPage('horsetails/species');
                    if (branchingChoice) {
                      onSearchQueryChange(branchingChoice);
                    }
                  }}
                  className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium"
                >
                  Next
                  <ChevronRight size={20} />
                </button>
              </div>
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
              onClick={() => goBackToPage('lycophytes/groups')}
              className="flex items-center gap-2 mb-6 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg px-3 py-2 -ml-2 transition w-fit"
            >
              <ChevronLeft size={20} />
              Back
            </button>
            <h1 className="text-2xl font-bold text-gray-800 mb-4">Horsetail Morphology</h1>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              There are about 15–20 horsetail species worldwide. There is one genus, <em>Equisetum</em>. The genus can be divided into two subgenera, <em>Equisetum</em> (yes, confusing) and <em>Hippochaete</em>. The subgenus <em>Equisetum</em> have branched (whorled) soft stems. The subgenus <em>Hippochaete</em> is unbranched and tougher. Both are segmented and have strobili that hold the sori and spores.
            </p>
            <div className="flex justify-center mb-8">
              <button
                onClick={() => {
                  setBranchingChoice(null);
                  goToPage('horsetails/details');
                }}
                className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium"
              >
                Next
                <ChevronRight size={20} />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <ClickableImg src={horsetailBranchedImg} alt="Branched horsetail" className="w-full rounded-lg border border-gray-200" />
                <p className="text-sm font-medium text-gray-700 mt-2 text-center">Branched</p>
              </div>
              <div>
                <ClickableImg src={horsetailUnbranchedImg} alt="Unbranched horsetail" className="w-full rounded-lg border border-gray-200" />
                <p className="text-sm font-medium text-gray-700 mt-2 text-center">Unbranched</p>
              </div>
              <div>
                <ClickableImg src={horsetailSegmentsImg} alt="Horsetail segments" className="w-full rounded-lg border border-gray-200" />
                <p className="text-sm font-medium text-gray-700 mt-2 text-center">Segments</p>
              </div>
              <div>
                <ClickableImg src={horsetailStrobiliImg} alt="Horsetail strobili" className="w-full rounded-lg border border-gray-200" />
                <p className="text-sm font-medium text-gray-700 mt-2 text-center">Strobili</p>
              </div>
            </div>
            <div className="flex justify-center mt-8 pt-6 border-t border-gray-200">
              <button
                onClick={() => {
                  setBranchingChoice(null);
                  goToPage('horsetails/details');
                }}
                className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium"
              >
                Next
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </ImageLightboxProvider>
  );
}
