import { Leaf, MapPin } from 'lucide-react';
import { ClickableImg } from './ImageLightbox';
import { InaturalistSpeciesLink } from './InaturalistSpeciesLink';
import { RESULTS_STEP, type FernIdentifierState } from './useFernIdentifier';
import { countRegionSpecies, getMatchesFor, type Selections } from '../data/fernMatching';
import {
  formatFrondOutline,
  formatGrowthPattern,
  formatHabitat,
  formatSoriType,
  formatStipeRachisIndument,
} from '../data/ferns';
import { frondTypes } from '../data/frondTypes';
import { getFernIdImages } from '../data/idImages';
import { regions, identifierSoriBuckets, getIdentifierSoriBucket } from '../data/identifierOptions';
import { FROND_OUTLINE_DEFINITIONS, FROND_OUTLINE_ORDER } from '../fernFrondOutline';
import type { StipeRachisIndument } from '../fernStipeRachisIndument';

/** Below this many species, narrowing to one fern says more about our list than about the plant. */
const SPARSE_REGION_LIMIT = 10;

/** One answer button in the stipe/rachis steps. */
type WizardOption<Id> = { id: Id; name: string; description: string };

/**
 * The screen for the current identifier step, from choosing a region to the results.
 * Extracted from src/FernIdentifier.tsx.
 */
export function IdentifierSteps({ identifier }: { identifier: FernIdentifierState }) {
  const {
    step,
    indumentSubStep,
    selections,
    setSelections,
    setIndumentSubStep,
    advanceOrResults,
    applySelectionAndAdvance,
    applySelectionAndAdvanceIndument,
    handleRegionSelect,
    handleSelect,
    handleBack,
  } = identifier;

  const matches = getMatchesFor(selections);
  const matchCount = matches.length;
  const regionName = regions.find((r) => r.id === selections.region)?.name;
  const regionSpeciesCount = selections.region ? countRegionSpecies(selections.region) : 0;
  const sparseRegionNote = selections.region && regionSpeciesCount < SPARSE_REGION_LIMIT && (
    <p className="mb-4 bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm text-amber-900">
      The list for {regionName} is far from complete. Your fern may be one that is not included, so compare it
      closely with the description before accepting a match.
    </p>
  );

  if (step === 0) {
    return (
      <div>
        <div className="flex items-center gap-2 mb-6">
          <MapPin className="text-green-600" size={28} />
          <h2 className="text-2xl font-bold text-gray-800">Select Your Region</h2>
        </div>
        <p className="text-gray-600 mb-6">Where are you observing this fern?</p>
        <div className="grid gap-3">
          {regions.map(region => (
            <button
              key={region.id}
              onClick={() => handleRegionSelect(region.id)}
              className="p-4 border-2 border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition text-left"
            >
              <div className="font-semibold text-gray-800">{region.name}</div>
              <div className="text-sm text-gray-500 mt-1">{region.description}</div>
              {countRegionSpecies(region.id) === 0 && (
                <div className="text-sm text-amber-700 mt-1">No species added yet</div>
              )}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (step === 1) {
    const regionalMatches = getMatchesFor(selections);
    if (regionalMatches.length === 0) {
      return (
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">No species for this region yet</h2>
          <p className="text-gray-600 mb-6">
            The ferns of {regionName} have not been added to this guide, so it cannot identify a fern from there.
          </p>
          <button
            type="button"
            onClick={handleBack}
            className="w-full sm:w-auto px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium"
          >
            Choose another region
          </button>
        </div>
      );
    }
    const onlyOne = regionalMatches.length === 1;
    return (
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Species in your region</h2>
        <p className="text-gray-600 mb-4">
          {onlyOne
            ? 'This guide lists 1 species for this region, so there is nothing to narrow down.'
            : `This guide lists ${regionalMatches.length} species for this region. Continue to narrow by frond division.`}
        </p>
        {sparseRegionNote}
        <ul className="space-y-0 max-h-[28rem] overflow-y-auto pr-2 mb-6 border border-gray-200 rounded-lg divide-y divide-gray-200">
          {regionalMatches.map((fern, idx) => (
            <li key={idx} className="px-4 py-3">
              <span className="font-semibold text-gray-800">{fern.name}</span>
              <span className="text-gray-600 italic"> — {fern.scientific}</span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => advanceOrResults(selections, 2)}
          className="w-full sm:w-auto px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium"
        >
          {onlyOne ? 'View this species' : 'Continue to frond division'}
        </button>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Frond Division</h2>
        <p className="text-gray-600 mb-2">How many times are the fronds divided?</p>
        <p className="text-sm text-green-600 mb-6">{matchCount} possible matches</p>
        <div className="grid gap-3">
          {frondTypes.map(type => (
            <button
              key={type.id}
              onClick={() => handleSelect('frondType', type.id)}
              className="p-4 border-2 border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition text-left flex items-center gap-4"
            >
              <div className="flex-shrink-0 w-20 h-24 bg-green-50 rounded-lg p-2 flex items-center justify-center overflow-hidden">
                <img src={type.image} alt={type.name} className="w-full h-full object-contain" />
              </div>
              <div className="flex-1">
                <div className="font-semibold text-gray-800">{type.name}</div>
                <div className="text-sm text-gray-500 mt-1">{type.description}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (step === 3) {
    const beforeSori = getMatchesFor({
      ...selections,
      soriPresent: null,
      soriBucket: null,
      frondOutline: null,
      stipeSurface: null,
      stipeGroovedUser: null,
      stipeColorBucket: null,
    });
    const n = beforeSori.length;
    return (
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Sori</h2>
        <p className="text-gray-600 mb-2">
          On the fronds you are keying (often the underside of pinnae or pinnules), do you see sori—clusters of
          sporangia?
        </p>
        <p className="text-gray-600 mb-4">
          {n} species match region and frond division:
        </p>
        <ul className="space-y-0 max-h-[28rem] overflow-y-auto pr-2 mb-6 border border-gray-200 rounded-lg divide-y divide-gray-200">
          {beforeSori.map((fern, idx) => (
            <li key={idx} className="px-4 py-3">
              <span className="font-semibold text-gray-800">{fern.name}</span>
              <span className="text-gray-600 italic"> — {fern.scientific}</span>
            </li>
          ))}
        </ul>
        <div className="grid gap-3">
          <button
            type="button"
            onClick={() => {
              applySelectionAndAdvance({ ...selections, soriPresent: 'yes', soriBucket: null }, 4);
            }}
            className="p-4 border-2 border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition text-left"
          >
            <div className="font-semibold text-gray-800">Yes — sori visible on the blade</div>
            <div className="text-sm text-gray-500 mt-1">Next you will choose which sori type best matches.</div>
          </button>
          <button
            type="button"
            onClick={() => {
              const next: Selections = { ...selections, soriPresent: 'no', soriBucket: null };
              setSelections(next);
              setIndumentSubStep(0);
              advanceOrResults(next, 5);
            }}
            className="p-4 border-2 border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition text-left"
          >
            <div className="font-semibold text-gray-800">No / not on ordinary green pinnae</div>
            <div className="text-sm text-gray-500 mt-1">
              e.g. sporangia only on fertile spikes, separate fertile fronds, or not visible yet — skip sori type
              and go to frond outline.
            </div>
          </button>
        </div>
      </div>
    );
  }

  if (step === 4) {
    const partial = getMatchesFor({
      ...selections,
      soriBucket: null,
      frondOutline: null,
      stipeSurface: null,
      stipeGroovedUser: null,
      stipeColorBucket: null,
    });
    const availableBuckets = new Set(partial.map(getIdentifierSoriBucket));
    const bucketOptions = identifierSoriBuckets.filter(b => b.id === 'other' || availableBuckets.has(b.id));
    return (
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Sori type</h2>
        <p className="text-gray-600 mb-2">
          Which description fits best? This matches the database sori pattern for each species.
        </p>
        <p className="text-sm text-green-600 mb-6">{partial.length} possible matches</p>
        <div className="grid gap-3">
          {bucketOptions.map(b => (
            <button
              key={b.id}
              type="button"
              onClick={() => {
                applySelectionAndAdvance({ ...selections, soriPresent: 'yes', soriBucket: b.id }, 5);
              }}
              className="p-4 border-2 border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition text-left"
            >
              <div className="font-semibold text-gray-800">{b.name}</div>
              <div className="text-sm text-gray-500 mt-1">{b.description}</div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (step === 5) {
    const partial = getMatchesFor({
      ...selections,
      frondOutline: null,
      stipeSurface: null,
      stipeGroovedUser: null,
      stipeColorBucket: null,
    });
    const availableOutlines = new Set(
      partial.map((fern) => fern.frondOutline).filter(Boolean)
    );
    const outlineOptions = FROND_OUTLINE_ORDER.filter((id) => availableOutlines.has(id));
    return (
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Frond outline</h2>
        <p className="text-gray-600 mb-2">
          Looking at the whole frond silhouette, how do the pinnae change in size along the rachis?
        </p>
        <p className="text-gray-600 mb-4">
          {partial.length} species match at this point:
        </p>
        <ul className="space-y-0 max-h-[28rem] overflow-y-auto pr-2 mb-6 border border-gray-200 rounded-lg divide-y divide-gray-200">
          {partial.map((fern, idx) => (
            <li key={idx} className="px-4 py-3">
              <span className="font-semibold text-gray-800">{fern.name}</span>
              <span className="text-gray-600 italic"> — {fern.scientific}</span>
            </li>
          ))}
        </ul>
        <div className="grid gap-3">
          {outlineOptions.map((id) => {
            const def = FROND_OUTLINE_DEFINITIONS[id];
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  const next = { ...selections, frondOutline: id };
                  setSelections(next);
                  setIndumentSubStep(0);
                  advanceOrResults(next, 6);
                }}
                className="p-4 border-2 border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition text-left"
              >
                <div className="font-semibold text-gray-800">{def.name}</div>
                <div className="text-sm text-gray-500 mt-1">{def.description}</div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (step === 6) {
    const indumentMatches = getMatchesFor(selections);
    const indumentMatchCount = indumentMatches.length;
    const indumentSpeciesList = (
      <>
        <p className="text-gray-600 mb-4">
          {indumentMatchCount} species match at this point:
        </p>
        <ul className="space-y-0 max-h-[28rem] overflow-y-auto pr-2 mb-6 border border-gray-200 rounded-lg divide-y divide-gray-200">
          {indumentMatches.map((fern, idx) => (
            <li key={idx} className="px-4 py-3">
              <span className="font-semibold text-gray-800">{fern.name}</span>
              <span className="text-gray-600 italic"> — {fern.scientific}</span>
            </li>
          ))}
        </ul>
      </>
    );
    const surfaceOptions: WizardOption<StipeRachisIndument['surface']>[] = [
      {
        id: 'plain',
        name: 'Plain (glabrous)',
        description: 'No obvious scales or hairs on the stipe or rachis — smooth or shiny.',
      },
      {
        id: 'scales',
        name: 'Scales',
        description: 'Flat scales (like tiny shingles) that you can see or feel along the stalk.',
      },
      {
        id: 'hairs',
        name: 'Hairs or wool',
        description: 'Hairs, fuzz, or woolly coat on the stipe or rachis (not just on fiddleheads).',
      },
    ];
    const groovedOptions: WizardOption<NonNullable<Selections['stipeGroovedUser']>>[] = [
      {
        id: 'channelled',
        name: 'Grooved or channelled',
        description: 'The rachis (central “midrib” of the blade) has a noticeable groove or channel on the upper side.',
      },
      {
        id: 'smooth',
        name: 'Smooth or not obviously grooved',
        description: 'No clear channel on the rachis, or hard to tell in the field.',
      },
      {
        id: 'skip',
        name: 'Not sure — skip this',
        description: 'Do not use rachis grooving to narrow results.',
      },
    ];
    const colorOptions: WizardOption<NonNullable<Selections['stipeColorBucket']>>[] = [
      {
        id: 'green-straw',
        name: 'Mostly green or light',
        description: 'Axes mostly green, or green with only light/straw tones — not strongly brown or black.',
      },
      {
        id: 'golden-brown',
        name: 'Straw, golden, tan, or rusty brown',
        description: 'Clearly straw-colored, golden, tan, cinnamon, or medium brown scales or hairs.',
      },
      {
        id: 'dark',
        name: 'Dark (black, purple-black, deep brown)',
        description: 'Dark brown to black stalks, or glossy purple-black like many maidenhair stipes.',
      },
      {
        id: 'skip',
        name: 'Not sure — skip this',
        description: 'Do not use stalk color to narrow results.',
      },
    ];

    if (indumentSubStep === 0) {
      return (
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Stipe and rachis — surface</h2>
          <p className="text-gray-600 mb-2">
            Look at the stipe (stalk below the blade) and the rachis (stalk within the blade). What best describes
            the surface?
          </p>
          <p className="text-sm text-gray-500 mb-2">Step 1 of 3 — indument</p>
          {indumentSpeciesList}
          <div className="grid gap-3">
            {surfaceOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  applySelectionAndAdvanceIndument({ ...selections, stipeSurface: opt.id }, 1);
                }}
                className="p-4 border-2 border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition text-left"
              >
                <div className="font-semibold text-gray-800">{opt.name}</div>
                <div className="text-sm text-gray-500 mt-1">{opt.description}</div>
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (indumentSubStep === 1) {
      return (
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Stipe and rachis — groove</h2>
          <p className="text-gray-600 mb-2">
            On the upper side of the rachis, is there a narrow groove running along its length (common in many
            temperate ferns)?
          </p>
          <p className="text-sm text-gray-500 mb-2">Step 2 of 3 — indument</p>
          {indumentSpeciesList}
          <div className="grid gap-3">
            {groovedOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  applySelectionAndAdvanceIndument({ ...selections, stipeGroovedUser: opt.id }, 2);
                }}
                className="p-4 border-2 border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition text-left"
              >
                <div className="font-semibold text-gray-800">{opt.name}</div>
                <div className="text-sm text-gray-500 mt-1">{opt.description}</div>
              </button>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Stipe and rachis — color</h2>
        <p className="text-gray-600 mb-2">Overall color of the stipe and rachis (ignore the green blade).</p>
        <p className="text-sm text-gray-500 mb-2">Step 3 of 3 — indument</p>
        {indumentSpeciesList}
        <div className="grid gap-3">
          {colorOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                applySelectionAndAdvance({ ...selections, stipeColorBucket: opt.id }, RESULTS_STEP);
              }}
              className="p-4 border-2 border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition text-left"
            >
              <div className="font-semibold text-gray-800">{opt.name}</div>
              <div className="text-sm text-gray-500 mt-1">{opt.description}</div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (step === 7) {
    return (
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Identification Results</h2>
        {matches.length > 0 && sparseRegionNote}
        {matches.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-600 mb-4">No matches found with these characteristics.</p>
            <p className="text-sm text-gray-500">Try going back and adjusting your selections.</p>
          </div>
        ) : matches.length === 1 ? (
          <div className="bg-green-50 border-2 border-green-500 rounded-lg p-6">
            {matches[0].uniqueCharacters && matches[0].uniqueCharacters.length > 0 && (
              <div className="mb-4 pb-4 border-b border-green-200">
                <p className="text-sm font-semibold text-green-800 mb-2">Distinguishing characters</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1 text-sm">
                  {matches[0].uniqueCharacters.map((char, i) => (
                    <li key={i}>{char}</li>
                  ))}
                </ul>
              </div>
            )}
            <div className="flex items-start gap-3 mb-4">
              <Leaf className="text-green-600 mt-1" size={24} />
              <div>
                <h3 className="text-xl font-bold text-gray-800">{matches[0].name}</h3>
                <p className="text-gray-600 italic">{matches[0].scientific}</p>
                <p className="text-sm text-gray-600 mt-1">Habitat: {formatHabitat(matches[0])}</p>
                <p className="text-sm text-gray-600 mt-1">Growth: {formatGrowthPattern(matches[0])}</p>
                <p className="text-sm text-gray-600 mt-1">Sori: {formatSoriType(matches[0])}</p>
                <p className="text-sm text-gray-600 mt-1">Stipe/rachis: {formatStipeRachisIndument(matches[0])}</p>
                <p className="text-sm text-gray-600 mt-1">Frond outline: {formatFrondOutline(matches[0])}</p>
              </div>
            </div>
            <p className="text-gray-700 leading-relaxed">{matches[0].features}</p>
            {getFernIdImages(matches[0]).length > 0 && (
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {getFernIdImages(matches[0]).map((img, i) => (
                  <ClickableImg key={i} src={img.src} alt={img.alt} className="rounded-lg w-full object-cover max-h-64 shadow-sm" />
                ))}
              </div>
            )}
            <InaturalistSpeciesLink scientificName={matches[0].scientific} className="mt-4 text-sm" />
          </div>
        ) : (
          <div>
            <p className="text-gray-600 mb-4">Found {matches.length} possible matches:</p>
            <div className="space-y-3 max-h-[32rem] overflow-y-auto pr-2">
              {matches.map((fern, idx) => (
                <div key={idx} className="border-2 border-gray-200 rounded-lg p-4 hover:border-green-400 transition">
                  <div className="flex items-start gap-3">
                    <Leaf className="text-green-600 mt-1 flex-shrink-0" size={20} />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-gray-800">{fern.name}</h3>
                      <p className="text-sm text-gray-600 italic mb-1">{fern.scientific}</p>
                      <p className="text-xs text-gray-500 mb-2">Habitat: {formatHabitat(fern)}</p>
                      <p className="text-xs text-gray-500 mb-2">Growth: {formatGrowthPattern(fern)}</p>
                      <p className="text-xs text-gray-500 mb-2">Sori: {formatSoriType(fern)}</p>
                      <p className="text-xs text-gray-500 mb-2">Stipe/rachis: {formatStipeRachisIndument(fern)}</p>
                      <p className="text-xs text-gray-500 mb-2">Frond outline: {formatFrondOutline(fern)}</p>
                      <p className="text-sm text-gray-700 mb-2">{fern.features}</p>
                      {getFernIdImages(fern).length > 0 && (
                        <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-2">
                          {getFernIdImages(fern).map((img, i) => (
                            <ClickableImg key={i} src={img.src} alt={img.alt} className="rounded-lg w-full object-cover max-h-40 shadow-sm" />
                          ))}
                        </div>
                      )}
                      <InaturalistSpeciesLink scientificName={fern.scientific} className="mt-3 text-sm" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return null;
}
