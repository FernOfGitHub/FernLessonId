import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageLightboxProvider, ClickableImg } from './ImageLightbox';
import { InaturalistSpeciesLink } from './InaturalistSpeciesLink';
import { getClubmossIdImages } from '../data/idImages';
import { CLUBMOSS_DATABASE } from '../data/lycophyteDatabase';
import { goBackToPage, goToPage } from '../pages';
import clubmossPlantImg from '../../pictures/anatomy/clubmoss-plant.jpg';
import clubmossStroboliImg from '../../pictures/anatomy/clubmoss-stroboli.jpg';

/**
 * Clubmoss pages: morphology, then details, then the searchable species list.
 * Extracted from src/FernIdentifier.tsx.
 */
type ClubmossSectionProps = {
  page: 'clubmosses' | 'clubmosses/details' | 'clubmosses/species';
  /** Search text and open entry are kept by the parent so they survive leaving this section. */
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
  expandedScientific: string | null;
  onExpandedChange: (scientificName: string | null) => void;
};

export function ClubmossSection({
  page,
  searchQuery,
  onSearchQueryChange,
  expandedScientific,
  onExpandedChange,
}: ClubmossSectionProps) {
  if (page === 'clubmosses/species') {
    const searchLower = searchQuery.trim().toLowerCase();
    const filtered = searchLower
      ? CLUBMOSS_DATABASE.filter(c => {
          const text = `${c.commonName} ${c.scientificName} ${c.primaryRange}`.toLowerCase();
          return text.includes(searchLower);
        })
      : CLUBMOSS_DATABASE;
    return (
      <ImageLightboxProvider>
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <button
                onClick={() => goBackToPage('clubmosses/details')}
                className="flex items-center gap-2 mb-6 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg px-3 py-2 -ml-2 transition w-fit"
              >
                <ChevronLeft size={20} />
                Back
              </button>
              <h1 className="text-2xl font-bold text-gray-800 mb-2">Clubmoss Database</h1>
              <p className="text-gray-600 mb-4">
                {CLUBMOSS_DATABASE.length} species in the database.
              </p>
              <div className="mb-4">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => onSearchQueryChange(e.target.value)}
                  placeholder="Search by common name, scientific name, or range..."
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-green-500 focus:ring-2 focus:ring-green-200 focus:outline-none text-gray-800 placeholder-gray-400"
                  aria-label="Search clubmoss database"
                />
              </div>
              {searchLower && (
                <p className="text-gray-600 mb-4">
                  Showing {filtered.length} of {CLUBMOSS_DATABASE.length} species.
                </p>
              )}
              <div className="space-y-2 max-h-[32rem] overflow-y-auto pr-2">
                {filtered.length === 0 ? (
                  <p className="text-gray-500 py-6 text-center">No species match your search.</p>
                ) : (
                  filtered.map((c, idx) => {
                    const idImages = getClubmossIdImages(c.scientificName);
                    const hasPhotos = idImages.length > 0;
                    const isExpanded = expandedScientific === c.scientificName;
                    return (
                      <div
                        key={idx}
                        className={`border-2 rounded-lg p-4 transition ${hasPhotos ? 'cursor-pointer hover:border-green-400 hover:bg-green-50/50' : ''} ${isExpanded ? 'border-green-500 bg-green-50/70' : 'border-gray-200'}`}
                        onClick={() => hasPhotos && onExpandedChange(isExpanded ? null : c.scientificName)}
                        role={hasPhotos ? 'button' : undefined}
                        tabIndex={hasPhotos ? 0 : undefined}
                        onKeyDown={e => hasPhotos && (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onExpandedChange(isExpanded ? null : c.scientificName))}
                      >
                        <h3 className="font-bold text-gray-800">{c.commonName}</h3>
                        <p className="text-sm text-gray-600 italic">{c.scientificName}</p>
                        <p className="text-sm text-gray-700 mt-1">Range: {c.primaryRange}</p>
                        <InaturalistSpeciesLink scientificName={c.scientificName} className="mt-2 text-sm" />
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
                  })
                )}
              </div>
            </div>
          </div>
        </div>
      </ImageLightboxProvider>
    );
  }

  if (page === 'clubmosses/details') {
    return (
      <ImageLightboxProvider>
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <button
                onClick={() => goBackToPage('clubmosses')}
                className="flex items-center gap-2 mb-6 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg px-3 py-2 -ml-2 transition w-fit"
              >
                <ChevronLeft size={20} />
                Back
              </button>
              <h1 className="text-2xl font-bold text-gray-800 mb-4">Clubmoss Morphology, Details</h1>
              <p className="text-gray-600 mb-4">Characters of a clubmoss (Lycopodiaceae):</p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
                <li><strong>Microphylls</strong> — Small, simple leaves with a single unbranched vein; arranged in a spiral or whorled along the stem.</li>
                <li><strong>Stems</strong> — Creeping (along the ground), ascending, or upright; branching variable (dichotomous or lateral); no true roots like ferns—roots are adventitious.</li>
                <li><strong>Strobili (spore cones)</strong> — Terminal or lateral; sessile or on a stalk; shape (cylindrical, club-like) and number vary; bear sporangia that release spores.</li>
                <li><strong>Size and habit</strong> — Low, often under 1 foot; mat-forming, trailing, or with upright shoots; evergreen.</li>
                <li><strong>Leaves</strong> — Scale-like to needle-like; uniform or dimorphic (e.g. on strobilus vs on vegetative stem); persistent.</li>
                <li><strong>Habitat</strong> — Typically moist or wooded; forest floor, bogs, rock; often in shade.</li>
              </ul>
              <div className="flex justify-center mt-8 pt-6 border-t border-gray-200">
                <button
                  onClick={() => goToPage('clubmosses/species')}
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
            <h1 className="text-2xl font-bold text-gray-800 mb-4">Clubmoss Morphology</h1>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Clubmosses (Lycopodiaceae) are low, creeping or upright plants with small, simple leaves and strobili (spore cones). They lack true roots in the fern sense and are often found in moist or wooded habitats. Key features include microphylls and terminal or lateral strobili.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <ClickableImg src={clubmossPlantImg} alt="Clubmoss plant" className="w-full rounded-lg border border-gray-200" />
                <p className="text-sm font-medium text-gray-700 mt-2 text-center">Clubmoss plant</p>
              </div>
              <div>
                <ClickableImg src={clubmossStroboliImg} alt="Clubmoss strobili" className="w-full rounded-lg border border-gray-200" />
                <p className="text-sm font-medium text-gray-700 mt-2 text-center">Clubmoss strobili</p>
              </div>
            </div>
            <div className="flex justify-center mt-8 pt-6 border-t border-gray-200">
              <button
                onClick={() => goToPage('clubmosses/details')}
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
