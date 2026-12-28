import { useEffect, useRef } from 'react';
import { Leaf } from 'lucide-react';
import { ClickableImg } from './ImageLightbox';
import { InaturalistSpeciesLink } from './InaturalistSpeciesLink';
import {
  fernDatabase,
  fernSlug,
  formatFrondOutline,
  formatGrowthPattern,
  formatHabitat,
  formatSoriType,
  formatStipeRachisIndument,
} from '../data/ferns';
import type { FrondTypeId } from '../data/frondTypes';
import { getFernIdImages } from '../data/idImages';
import { regions } from '../data/identifierOptions';

export type FernSortOrder = 'common' | 'latin';

export type FernDatabaseProps = {
  /** Search text and sort order are kept by the parent so they survive hiding the database. */
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
  sortBy: FernSortOrder;
  onSortByChange: (sortBy: FernSortOrder) => void;
  /** The fern named in the address, as given by fernSlug. */
  openFern: string | null;
  onOpenFernChange: (slug: string | null) => void;
};

/**
 * Searchable list of every fern, with photos where available.
 * Extracted from src/FernIdentifier.tsx.
 */
export function FernDatabase({
  searchQuery,
  onSearchQueryChange,
  sortBy,
  onSortByChange,
  openFern,
  onOpenFernChange,
}: FernDatabaseProps) {
  const openFernRef = useRef<HTMLDivElement>(null);
  const clickedFern = useRef<string | null>(null);
  const toggleFern = (slug: string) => {
    clickedFern.current = slug;
    onOpenFernChange(openFern === slug ? null : slug);
  };

  // Bring the fern into view when it was opened by its address rather than by clicking it in the list.
  useEffect(() => {
    if (openFern && openFern !== clickedFern.current) openFernRef.current?.scrollIntoView({ block: 'center' });
    clickedFern.current = null;
  }, [openFern]);

  const getSortedDatabase = () => {
    const sorted = [...fernDatabase];
    if (sortBy === 'common') {
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      return sorted.sort((a, b) => a.scientific.localeCompare(b.scientific));
    }
  };

  const sortedFerns = getSortedDatabase();
  const searchLower = searchQuery.trim().toLowerCase();
  const filteredFerns = searchLower
    ? sortedFerns.filter(fern => {
        const name = (fern.name || '').toLowerCase();
        const scientific = (fern.scientific || '').toLowerCase();
        const features = (fern.features || '').toLowerCase();
        const regionNames = fern.regions.map(r => regions.find(reg => reg.id === r)?.name || '').join(' ').toLowerCase();
        const habitatNames = formatHabitat(fern).toLowerCase();
        const growthText = (fern.growthPattern || '').toLowerCase();
        const soriText = (fern.soriType || '').toLowerCase();
        const stipeText = formatStipeRachisIndument(fern).toLowerCase();
        const outlineText = formatFrondOutline(fern).toLowerCase();
        const searchText = `${name} ${scientific} ${features} ${regionNames} ${habitatNames} ${growthText} ${soriText} ${stipeText} ${outlineText}`;
        return searchText.includes(searchLower);
      })
    : sortedFerns;
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-800">Complete Fern Database</h2>
        <div className="flex gap-2">
          <button
            onClick={() => onSortByChange('common')}
            className={`px-3 py-1 text-sm rounded-lg transition ${
              sortBy === 'common' 
                ? 'bg-green-600 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Common Name
          </button>
          <button
            onClick={() => onSortByChange('latin')}
            className={`px-3 py-1 text-sm rounded-lg transition ${
              sortBy === 'latin' 
                ? 'bg-green-600 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Latin Name
          </button>
        </div>
      </div>
      <div className="mb-4">
        <input
          type="text"
          value={searchQuery}
          onChange={e => onSearchQueryChange(e.target.value)}
          placeholder="Search by name, Latin name, features, growth, sori, stipe/rachis, frond outline, region, or habitat..."
          className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-green-500 focus:ring-2 focus:ring-green-200 focus:outline-none text-gray-800 placeholder-gray-400"
          aria-label="Search database"
        />
      </div>
      <p className="text-gray-600 mb-4">
        {searchLower
          ? `Showing ${filteredFerns.length} of ${fernDatabase.length} species. Click a species to show photos.`
          : `All ${fernDatabase.length} species in the database. Click a species to show photos.`}
      </p>
      <div className="space-y-3 max-h-[32rem] overflow-y-auto pr-2">
        {filteredFerns.length === 0 ? (
          <p className="text-gray-500 py-6 text-center">No species match your search. Try different words.</p>
        ) : (
        filteredFerns.map((fern, idx) => {
          const slug = fernSlug(fern.scientific);
          const isExpanded = openFern === slug;
          const idImages = getFernIdImages(fern);
          const hasPhotos = idImages.length > 0;
          return (
            <div
              key={idx}
              ref={isExpanded ? openFernRef : undefined}
              className={`border-2 rounded-lg p-4 transition ${hasPhotos ? 'cursor-pointer hover:border-green-400 hover:bg-green-50/50' : ''} ${isExpanded ? 'border-green-500 bg-green-50/70' : 'border-gray-200'}`}
              onClick={() => hasPhotos && toggleFern(slug)}
              role={hasPhotos ? 'button' : undefined}
              tabIndex={hasPhotos ? 0 : undefined}
              onKeyDown={e => hasPhotos && (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), toggleFern(slug))}
            >
              <div className="flex items-start gap-3">
                <Leaf className="text-green-600 mt-1 flex-shrink-0" size={20} />
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-gray-800">{fern.name}</h3>
                  <p className="text-sm text-gray-600 italic mb-2">{fern.scientific}</p>
                  <p className="text-sm text-gray-700 mb-2">{fern.features}</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                      {(() => {
                        const labels: Record<FrondTypeId, string> = {
                          once: 'Once divided',
                          pinnatifid: 'Pinnatifid',
                          pinnatePinnatifid: 'Pinnate pinnatifid',
                          twice: 'Twice divided',
                          bipinnatePinnatifid: 'Bipinnate pinnatifid',
                          thrice: 'Thrice+ divided',
                          pedate: 'Pedate',
                          simple: 'Undivided',
                        };
                        const primary = labels[fern.frondType] || 'Other';
                        const altLabels = (fern.frondTypeAlternates || [])
                          .map((id) => labels[id])
                          .filter(Boolean);
                        return altLabels.length ? `${primary} or ${altLabels.join(' or ')}` : primary;
                      })()}
                    </span>
                    <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">
                      {fern.size === 'small' ? 'Small' : fern.size === 'medium' ? 'Medium' : 'Large'}
                    </span>
                    <span className="px-2 py-1 bg-amber-100 text-amber-700 rounded text-xs">
                      {fern.texture === 'delicate' ? 'Delicate' : 
                       fern.texture === 'leathery' ? 'Leathery' : 'Hairy'}
                    </span>
                  </div>
                  <div className="mt-2 text-xs text-gray-500">
                    Regions: {fern.regions.map(r => 
                      regions.find(reg => reg.id === r)?.name
                    ).join(', ')}
                  </div>
                  <div className="mt-1 text-xs text-gray-500">
                    Habitat: {formatHabitat(fern)}
                  </div>
                  <div className="mt-1 text-xs text-gray-500">
                    Growth: {formatGrowthPattern(fern)}
                  </div>
                  <div className="mt-1 text-xs text-gray-500">
                    Sori: {formatSoriType(fern)}
                  </div>
                  <div className="mt-1 text-xs text-gray-500">
                    Stipe/rachis: {formatStipeRachisIndument(fern)}
                  </div>
                  <div className="mt-1 text-xs text-gray-500">
                    Frond outline: {formatFrondOutline(fern)}
                  </div>
                  <InaturalistSpeciesLink scientificName={fern.scientific} className="mt-2 text-sm" />
                  {isExpanded && hasPhotos && (
                    <div
                      className="mt-4 pt-4 border-t border-green-200"
                      // Enlarging a photo should not also close the fern.
                      onClick={(e) => e.stopPropagation()}
                      onKeyDown={(e) => e.stopPropagation()}
                    >
                      <p className="text-xs font-medium text-green-800 mb-2">Photos</p>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {idImages.map((img, i) => (
                          <ClickableImg key={i} src={img.src} alt={img.alt} className="rounded-lg w-full object-cover max-h-40 shadow-sm" />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })
        )}
      </div>
    </div>
  );
}
