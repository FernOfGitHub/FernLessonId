import { fernDatabaseBase, type FernSpecies } from './fernSpecies';
import { habitats } from './identifierOptions';
import { STIPE_RACHIS_BY_SCIENTIFIC, type StipeRachisIndument } from '../fernStipeRachisIndument';
import { FROND_OUTLINE_BY_SCIENTIFIC, FROND_OUTLINE_DEFINITIONS, type FrondOutlineId } from '../fernFrondOutline';

/**
 * The complete fern list, and the text used to describe a fern.
 * Shared by the identifier and the database page. Extracted from src/FernIdentifier.tsx.
 */

/** A species record with its stipe/rachis and outline data attached. */
export type Fern = FernSpecies & {
  stipeRachisIndument?: StipeRachisIndument;
  frondOutline?: FrondOutlineId;
};

export const fernDatabase: Fern[] = fernDatabaseBase.map((fern) => ({
  ...fern,
  stipeRachisIndument: STIPE_RACHIS_BY_SCIENTIFIC[fern.scientific],
  frondOutline: FROND_OUTLINE_BY_SCIENTIFIC[fern.scientific],
}));

export const formatHabitat = (fern: Fern) =>
  fern.habitat?.map(id => habitats.find(h => h.id === id)?.name).filter(Boolean).join(', ') || '—';

export const formatGrowthPattern = (fern: Fern) => fern.growthPattern || '—';

export const formatSoriType = (fern: Fern) => fern.soriType || '—';

export const formatStipeRachisIndument = (fern: Fern) => {
  const s = fern.stipeRachisIndument;
  if (!s) return '—';
  const surfaceLabel =
    s.surface === 'plain' ? 'Plain (glabrous)' : s.surface === 'scales' ? 'Scales' : 'Hairs';
  const groovedLabel =
    s.grooved === 'yes' ? 'Grooved' : s.grooved === 'no' ? 'Not grooved' : 'Grooving variable';
  const color = (s.color || '').trim() || '—';
  return `${surfaceLabel}; color: ${color}; ${groovedLabel}`;
};

export const formatFrondOutline = (fern: Fern) => {
  const id = fern.frondOutline;
  if (!id) return '—';
  const def = FROND_OUTLINE_DEFINITIONS[id];
  return def ? def.name : id;
};

/** Name used in a fern's address, such as osmunda-regalis in #/ferns/database/osmunda-regalis. */
export const fernSlug = (scientificName: string) => scientificName.toLowerCase().replace(/[^a-z]+/g, '-');
