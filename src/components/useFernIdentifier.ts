import { useState } from 'react';
import { EMPTY_SELECTIONS, getMatchesFor, type Selections } from '../data/fernMatching';

/** Identifier step that shows the results. */
export const RESULTS_STEP = 7;

/**
 * State of the fern identifier: the current step, the answers so far, and how to move between steps.
 * Extracted from src/FernIdentifier.tsx.
 */
export function useFernIdentifier() {
  const [step, setStep] = useState(0);
  /** Sub-step within wizard step 6 (stipe/rachis): 0 = surface, 1 = grooved, 2 = color. */
  const [indumentSubStep, setIndumentSubStep] = useState(0);
  const [selections, setSelections] = useState<Selections>(EMPTY_SELECTIONS);

  const advanceOrResults = (nextSelections: Selections, defaultNextStep: number) => {
    if (getMatchesFor(nextSelections).length === 1) {
      setStep(RESULTS_STEP);
    } else {
      setStep(defaultNextStep);
    }
  };

  const applySelectionAndAdvance = (nextSelections: Selections, defaultNextStep: number) => {
    setSelections(nextSelections);
    advanceOrResults(nextSelections, defaultNextStep);
  };

  const applySelectionAndAdvanceIndument = (nextSelections: Selections, nextSubStep: number) => {
    setSelections(nextSelections);
    if (getMatchesFor(nextSelections).length === 1) {
      setStep(RESULTS_STEP);
    } else {
      setIndumentSubStep(nextSubStep);
    }
  };

  /** Always show the region's species list first, even when it holds only one species. */
  const handleRegionSelect = (regionId: string) => {
    setSelections({ ...selections, region: regionId });
    setStep(1);
  };

  const handleSelect = <K extends keyof Selections>(category: K, value: Selections[K]) => {
    applySelectionAndAdvance({ ...selections, [category]: value }, step + 1);
  };

  const handleBack = () => {
    if (step === 0) return;
    if (step === 7) {
      if (selections.stipeColorBucket != null) {
        setSelections(prev => ({ ...prev, stipeColorBucket: null }));
        setIndumentSubStep(2);
        setStep(6);
        return;
      }
      if (selections.stipeGroovedUser != null) {
        setSelections(prev => ({ ...prev, stipeGroovedUser: null }));
        setIndumentSubStep(1);
        setStep(6);
        return;
      }
      if (selections.stipeSurface != null) {
        setSelections(prev => ({
          ...prev,
          stipeSurface: null,
          stipeGroovedUser: null,
          stipeColorBucket: null,
        }));
        setIndumentSubStep(0);
        setStep(6);
        return;
      }
      if (selections.frondOutline != null) {
        setSelections(prev => ({ ...prev, frondOutline: null }));
        setIndumentSubStep(0);
        setStep(5);
        return;
      }
      if (selections.soriPresent === 'yes' && selections.soriBucket != null) {
        setSelections(prev => ({ ...prev, soriBucket: null }));
        setStep(4);
        return;
      }
      if (selections.soriPresent != null) {
        setSelections(prev => ({ ...prev, soriPresent: null, soriBucket: null }));
        setStep(3);
        return;
      }
      if (selections.frondType != null) {
        setStep(2);
        return;
      }
      if (selections.region != null) {
        setStep(1);
        return;
      }
      return;
    }
    if (step === 6) {
      if (indumentSubStep === 2) {
        setSelections(prev => ({ ...prev, stipeColorBucket: null }));
        setIndumentSubStep(1);
        return;
      }
      if (indumentSubStep === 1) {
        setSelections(prev => ({ ...prev, stipeGroovedUser: null }));
        setIndumentSubStep(0);
        return;
      }
      setSelections(prev => ({
        ...prev,
        stipeSurface: null,
        stipeGroovedUser: null,
        stipeColorBucket: null,
      }));
      setIndumentSubStep(0);
      setStep(5);
      return;
    }
    if (step === 5) {
      setSelections(prev => ({ ...prev, frondOutline: null }));
      if (selections.soriPresent === 'yes') {
        setStep(4);
      } else {
        setSelections(prev => ({ ...prev, soriPresent: null, soriBucket: null }));
        setStep(3);
      }
      return;
    }
    if (step === 4) {
      setSelections(prev => ({ ...prev, soriBucket: null, soriPresent: null }));
      setStep(3);
      return;
    }
    if (step === 3) {
      setSelections(prev => ({ ...prev, soriPresent: null, soriBucket: null }));
      setStep(2);
      return;
    }
    if (step === 2) {
      setSelections(prev => ({ ...prev, frondType: null }));
      setStep(1);
      return;
    }
    if (step === 1) {
      setSelections(prev => ({ ...prev, region: null }));
      setStep(0);
      return;
    }
  };

  const handleReset = () => {
    setSelections(EMPTY_SELECTIONS);
    setIndumentSubStep(0);
    setStep(0);
  };

  return {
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
    handleReset,
  };
}

export type FernIdentifierState = ReturnType<typeof useFernIdentifier>;
