import { useEffect, useState } from 'react';
import { EMPTY_SELECTIONS, getMatchesFor, type Selections } from '../data/fernMatching';
import { currentPage, goBackToPage, goToPage, onPageChange, pageData, replacePage, type IdentifierPage } from '../pages';

/** Identifier step that shows the results. */
export const RESULTS_STEP = 7;
const STIPE_STEP = 6;

/** Where someone is in the identifier. Saved with each history entry, so Back restores the earlier answers. */
type Position = {
  step: number;
  /** Sub-step within step 6 (stipe/rachis): 0 = surface, 1 = grooved, 2 = color. Otherwise 0. */
  indumentSubStep: number;
  selections: Selections;
};

const START: Position = { step: 0, indumentSubStep: 0, selections: EMPTY_SELECTIONS };

const STEP_PAGES: IdentifierPage[] = [
  'ferns/identify',
  'ferns/identify/species',
  'ferns/identify/frond-division',
  'ferns/identify/sori',
  'ferns/identify/sori-type',
  'ferns/identify/outline',
  'ferns/identify/stipe-surface',
  'ferns/identify/results',
];
const STIPE_PAGES: IdentifierPage[] = [
  'ferns/identify/stipe-surface',
  'ferns/identify/stipe-groove',
  'ferns/identify/stipe-color',
];

const pageFor = ({ step, indumentSubStep }: Position) =>
  step === STIPE_STEP ? STIPE_PAGES[indumentSubStep] : STEP_PAGES[step];

const isIdentifierPage = () => currentPage().startsWith('ferns/identify');
const savedPosition = () => (isIdentifierPage() ? (pageData().identifier as Position | undefined) : undefined);

/** The question before this one, with its answer cleared so it can be answered again. */
function previousPosition({ step, indumentSubStep, selections }: Position): Position {
  const at = (previousStep: number, cleared: Partial<Selections>, subStep = 0): Position => ({
    step: previousStep,
    indumentSubStep: subStep,
    selections: { ...selections, ...cleared },
  });
  const region = () => at(0, { region: null });
  const species = () => at(1, {});
  const frondDivision = () => at(2, { frondType: null });
  const sori = () =>
    selections.soriPresent === 'yes' && selections.soriBucket != null
      ? at(4, { soriBucket: null })
      : at(3, { soriPresent: null, soriBucket: null });
  const outline = () => at(5, { frondOutline: null });
  const surface = () => at(STIPE_STEP, { stipeSurface: null }, 0);
  const groove = () => at(STIPE_STEP, { stipeGroovedUser: null }, 1);

  if (step === RESULTS_STEP) {
    // Results can follow any question, so go back to the last one answered.
    if (selections.stipeColorBucket != null) return at(STIPE_STEP, { stipeColorBucket: null }, 2);
    if (selections.stipeGroovedUser != null) return groove();
    if (selections.stipeSurface != null) return surface();
    if (selections.frondOutline != null) return outline();
    if (selections.soriPresent != null) return sori();
    if (selections.frondType != null) return frondDivision();
    return species();
  }
  if (step === STIPE_STEP) return [outline, surface, groove][indumentSubStep]();
  if (step === 5) return sori();
  if (step === 4) return at(3, { soriPresent: null, soriBucket: null });
  if (step === 3) return frondDivision();
  if (step === 2) return species();
  return region();
}

/**
 * State of the fern identifier: the current step, the answers so far, and how to move between steps.
 * Extracted from src/FernIdentifier.tsx.
 */
export function useFernIdentifier() {
  const [position, setPosition] = useState<Position>(() => savedPosition() ?? START);
  const { step, indumentSubStep, selections } = position;

  useEffect(() => {
    const followPage = () => {
      if (!isIdentifierPage()) return;
      const saved = savedPosition();
      if (saved) setPosition(saved);
      // A link to a step has no answers with it, so start from the first question.
      else replacePage(pageFor(START), { identifier: START });
    };
    followPage();
    return onPageChange(followPage);
  }, []);

  const goTo = (next: Position) => goToPage(pageFor(next), { identifier: next });

  /** Record answers and go to the next step, or straight to the results when only one fern is left. */
  const applySelectionAndAdvance = (nextSelections: Selections, defaultNextStep: number, subStep = 0) => {
    const found = getMatchesFor(nextSelections).length === 1;
    goTo({
      step: found ? RESULTS_STEP : defaultNextStep,
      indumentSubStep: found ? 0 : subStep,
      selections: nextSelections,
    });
  };

  const applySelectionAndAdvanceIndument = (nextSelections: Selections, nextSubStep: number) =>
    applySelectionAndAdvance(nextSelections, STIPE_STEP, nextSubStep);

  /** Always show the region's species list first, even when it holds only one species. */
  const handleRegionSelect = (regionId: string) =>
    goTo({ step: 1, indumentSubStep: 0, selections: { ...selections, region: regionId } });

  const handleSelect = <K extends keyof Selections>(category: K, value: Selections[K]) => {
    applySelectionAndAdvance({ ...selections, [category]: value }, step + 1);
  };

  const handleBack = () => {
    if (step === 0) return;
    const previous = previousPosition(position);
    goBackToPage(pageFor(previous), { identifier: previous });
  };

  const handleReset = () => goTo(START);

  /** Show the identifier from another page, at the step where it was left. */
  const open = () => goBackToPage(pageFor(position), { identifier: position });

  return {
    step,
    indumentSubStep,
    selections,
    applySelectionAndAdvance,
    applySelectionAndAdvanceIndument,
    handleRegionSelect,
    handleSelect,
    handleBack,
    handleReset,
    open,
  };
}

export type FernIdentifierState = ReturnType<typeof useFernIdentifier>;
