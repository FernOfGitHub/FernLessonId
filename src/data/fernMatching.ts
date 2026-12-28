import type { FrondTypeId } from './frondTypes';
import { fernDatabase, type Fern } from './ferns';
import { getIdentifierSoriBucket } from './identifierOptions';
import { inferStipeColorBucket, type StipeColorBucketId, type StipeRachisIndument } from '../fernStipeRachisIndument';
import type { FrondOutlineId } from '../fernFrondOutline';

/**
 * Rules for which ferns match the answers given in the identifier.
 * Extracted from src/FernIdentifier.tsx.
 */

/** Answers chosen so far in the identifier; null means not answered. */
export type Selections = {
  region: string | null;
  frondType: FrondTypeId | null;
  soriPresent: 'yes' | 'no' | null;
  soriBucket: string | null;
  frondOutline: FrondOutlineId | null;
  stipeSurface: StipeRachisIndument['surface'] | null;
  stipeGroovedUser: 'channelled' | 'smooth' | 'skip' | null;
  stipeColorBucket: StipeColorBucketId | 'skip' | null;
};

export const EMPTY_SELECTIONS: Selections = {
  region: null,
  frondType: null,
  soriPresent: null,
  soriBucket: null,
  frondOutline: null,
  stipeSurface: null,
  stipeGroovedUser: null,
  stipeColorBucket: null,
};

const fernMatchesFrondType = (fern: Fern, typeId: FrondTypeId | null) => {
  if (!typeId) return true;
  if (fern.frondType === typeId) return true;
  return (fern.frondTypeAlternates || []).includes(typeId);
};

export const getMatchesFor = (sel: Selections) => {
  return fernDatabase.filter(fern => {
    if (sel.region && !fern.regions.includes(sel.region)) return false;
    if (sel.frondType && !fernMatchesFrondType(fern, sel.frondType)) return false;
    if (sel.soriPresent === 'yes' && sel.soriBucket) {
      if (getIdentifierSoriBucket(fern) !== sel.soriBucket) return false;
    }
    if (sel.frondOutline && fern.frondOutline !== sel.frondOutline) return false;
    if (sel.stipeSurface && fern.stipeRachisIndument?.surface !== sel.stipeSurface) return false;
    if (sel.stipeGroovedUser && sel.stipeGroovedUser !== 'skip') {
      const g = fern.stipeRachisIndument?.grooved;
      if (sel.stipeGroovedUser === 'channelled') {
        if (g !== 'yes' && g !== 'variable') return false;
      }
      if (sel.stipeGroovedUser === 'smooth') {
        if (g !== 'no' && g !== 'variable') return false;
      }
    }
    if (sel.stipeColorBucket != null && sel.stipeColorBucket !== 'skip' && fern.stipeRachisIndument) {
      const b = inferStipeColorBucket(fern.stipeRachisIndument);
      if (b !== 'other' && b !== sel.stipeColorBucket) return false;
    }
    return true;
  });
};

export const countRegionSpecies = (regionId: string) =>
  fernDatabase.filter((fern) => fern.regions.includes(regionId)).length;
