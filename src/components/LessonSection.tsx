import { useState, useMemo, useEffect } from 'react';
import { BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';
import { anatomySlides } from '../data/anatomySlides';
import {
  type QuizQuestion,
  sectionQuestions,
  getPracticeQuestions,
  getSectionPool,
  shuffle,
  pickRandom,
  SECTION_TITLES,
  buildLessonSteps,
} from '../data/quizContent';
import { ClickableImg } from './ImageLightbox';
import { smallCopy } from '../data/smallPhotos';
import { clearLessonProgress, loadLessonProgress, saveLessonProgress } from '../data/lessonProgress';
import { goBackToPage, goToPage, type LessonPage } from '../pages';

const LESSON_STEPS = buildLessonSteps(anatomySlides.length);
const FINAL_QUIZ_START = LESSON_STEPS.findIndex((step) => step.type === 'finalQuizIntro');

/** The address of a lesson step. The final quiz has one address for its title, questions and score. */
function pageForStep(stepIndex: number): LessonPage {
  const step = LESSON_STEPS[stepIndex];
  if (stepIndex === 0) return 'ferns/lesson';
  if (step.type === 'content') return `ferns/lesson/${anatomySlides[step.slideIndex].topic}`;
  if (step.type === 'practice') return `ferns/lesson/${anatomySlides[step.sectionIndex].topic}/practice`;
  return 'ferns/lesson/final-quiz';
}

/** The first lesson step at an address. */
const stepForPage = (page: LessonPage) =>
  Math.max(0, LESSON_STEPS.findIndex((_, stepIndex) => pageForStep(stepIndex) === page));

/** Where the learner left off on an earlier visit, or null if there is nothing to continue. */
function savedLessonStep(): number | null {
  const saved = loadLessonProgress();
  const stepIndex = LESSON_STEPS.findIndex((_, i) => pageForStep(i) === saved);
  return stepIndex > 0 ? stepIndex : null;
}

function describeStep(stepIndex: number): string {
  const step = LESSON_STEPS[stepIndex];
  if (step.type === 'content') return anatomySlides[step.slideIndex].title;
  if (step.type === 'practice') return `${SECTION_TITLES[step.sectionIndex]} practice quiz`;
  return 'Final Quiz';
}

type LessonSectionProps = {
  page: LessonPage;
  /** Called when the learner completes the lesson. */
  onFinish: () => void;
};

/**
 * Fern lesson: slides, practice quizzes and the final quiz.
 * The address decides which slide or quiz is shown; quiz answers are kept here.
 * Extracted from src/FernIdentifier.tsx.
 */
export function LessonSection({ page, onFinish }: LessonSectionProps) {
  /** Part of the final quiz being shown: 0 = title, 1 = questions, 2 = score. */
  const [finalQuizPart, setFinalQuizPart] = useState(0);
  const lessonStepIndex = stepForPage(page) + (page === 'ferns/lesson/final-quiz' ? finalQuizPart : 0);
  const [practiceSelected, setPracticeSelected] = useState<number | null>(null);
  const [practiceChecked, setPracticeChecked] = useState(false);
  const [practiceQuestionIndex, setPracticeQuestionIndex] = useState(0);
  /** Final quiz: whether the latest answer to each question was correct, so redoing one never counts twice. */
  const [finalQuizResults, setFinalQuizResults] = useState<Record<number, boolean>>({});
  const finalQuizScore = Object.values(finalQuizResults).filter(Boolean).length;

  /** Offered on the first slide only, until the learner moves on. */
  const [resumeStep, setResumeStep] = useState(savedLessonStep);

  useEffect(() => {
    if (lessonStepIndex === 0) return;
    setResumeStep(null);
    if (lessonStepIndex === LESSON_STEPS.length - 1) clearLessonProgress();
    else saveLessonProgress(page);
  }, [lessonStepIndex, page]);

  const currentLessonStep = LESSON_STEPS[lessonStepIndex];
  const isContentStep = currentLessonStep?.type === 'content';
  const isPracticeStep = currentLessonStep?.type === 'practice';
  const isFinalQuizStep = currentLessonStep?.type === 'finalQuiz';
  const isQuizStep = isPracticeStep || isFinalQuizStep;
  const isFirstStep = lessonStepIndex === 0;
  const isLastStep = lessonStepIndex === LESSON_STEPS.length - 1;
  const isLastContentSlide =
    isContentStep &&
    (currentLessonStep as { type: 'content'; slideIndex: number }).slideIndex === anatomySlides.length - 1;

  const practiceQuestions = useMemo((): QuizQuestion[] => {
    const step = LESSON_STEPS[lessonStepIndex];
    if (step?.type === 'practice') {
      return getPracticeQuestions(step.sectionIndex);
    }
    if (step?.type === 'finalQuiz') {
      const all: QuizQuestion[] = [];
      const perSection = [4, 4, 4, 4, 3, 3, 2, 1]; // 25 total (8 sections before "You're Ready")
      for (let s = 0; s < sectionQuestions.length; s++) {
        all.push(...pickRandom(getSectionPool(s), perSection[s]));
      }
      return shuffle(all);
    }
    return [];
  }, [lessonStepIndex]);

  // Start each quiz afresh, however it was reached, including by the browser's Back button.
  useEffect(() => {
    setPracticeQuestionIndex(0);
    setPracticeSelected(null);
    setPracticeChecked(false);
  }, [lessonStepIndex]);

  useEffect(() => {
    if (isFinalQuizStep) setFinalQuizResults({});
  }, [lessonStepIndex]);

  const currentQuestion = practiceQuestions[practiceQuestionIndex];
  const isLastQuestionInBlock = practiceQuestionIndex >= practiceQuestions.length - 1;

  const handleCheck = () => {
    if (practiceSelected === null) return;
    const correct = currentQuestion?.options[practiceSelected]?.correct ?? false;
    if (isFinalQuizStep) setFinalQuizResults((results) => ({ ...results, [practiceQuestionIndex]: correct }));
    setPracticeChecked(true);
  };

  const handlePracticeContinue = () => {
    if (!isLastQuestionInBlock) {
      setPracticeQuestionIndex((i) => i + 1);
      setPracticeSelected(null);
      setPracticeChecked(false);
      return;
    }
    goToNextStep();
  };

  const goToNextStep = () => {
    if (lessonStepIndex + 1 >= LESSON_STEPS.length) {
      onFinish();
      return;
    }
    const nextPage = pageForStep(lessonStepIndex + 1);
    if (nextPage === 'ferns/lesson/final-quiz') setFinalQuizPart(lessonStepIndex + 1 - FINAL_QUIZ_START);
    goToPage(nextPage);
  };

  const goToPrevStep = () => {
    if (isQuizStep && practiceQuestionIndex > 0) {
      setPracticeQuestionIndex((i) => i - 1);
      setPracticeSelected(null);
      setPracticeChecked(false);
      return;
    }
    if (lessonStepIndex > 0) {
      const previousPage = pageForStep(lessonStepIndex - 1);
      if (previousPage === page) setFinalQuizPart(finalQuizPart - 1);
      else goBackToPage(previousPage);
    }
  };

  // —— Final Quiz Title Page ——
  if (currentLessonStep?.type === 'finalQuizIntro') {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-2 mb-4">
          <BookOpen className="text-green-600" size={28} />
          <h2 className="text-2xl font-bold text-gray-800">Fern Morphology</h2>
        </div>
        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-500 mb-1">
            <span>Step {lessonStepIndex + 1} of {LESSON_STEPS.length}</span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-green-500 rounded-full transition-all duration-300"
              style={{ width: `${((lessonStepIndex + 1) / LESSON_STEPS.length) * 100}%` }}
            />
          </div>
        </div>
        <div className="py-12 px-6 text-center">
          <h3 className="text-3xl font-bold text-gray-800 mb-4">Final Quiz</h3>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            25 questions from all sections. Test your fern anatomy knowledge.
          </p>
          <div className="flex justify-between items-center pt-4">
            <button
              onClick={goToPrevStep}
              className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-gray-700 hover:bg-gray-100 transition"
            >
              <ChevronLeft size={20} />
              Back
            </button>
            <button
              onClick={goToNextStep}
              className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold"
            >
              Start Quiz
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // —— Final Quiz Results (Score) ——
  if (currentLessonStep?.type === 'finalQuizResults') {
    const total = 25;
    const percentage = total > 0 ? Math.round((finalQuizScore / total) * 100) : 0;
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-2 mb-4">
          <BookOpen className="text-green-600" size={28} />
          <h2 className="text-2xl font-bold text-gray-800">Fern Morphology</h2>
        </div>
        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-500 mb-1">
            <span>Step {lessonStepIndex + 1} of {LESSON_STEPS.length}</span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-green-500 rounded-full transition-all duration-300"
              style={{ width: `${((lessonStepIndex + 1) / LESSON_STEPS.length) * 100}%` }}
            />
          </div>
        </div>
        <div className="py-12 px-6 text-center">
          <h3 className="text-3xl font-bold text-gray-800 mb-6">Quiz Complete</h3>
          <div className="text-4xl font-bold text-green-600 mb-2">{finalQuizScore} out of {total} correct</div>
          <div className="text-2xl font-semibold text-gray-700 mb-8">{percentage}%</div>
          <button
            onClick={goToNextStep}
            className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold mx-auto"
          >
            Continue
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    );
  }

  // —— Practice step or Final Quiz (Duolingo-style) ——
  const displayQuestion = currentQuestion ?? practiceQuestions[0];
  if (isQuizStep && displayQuestion && practiceQuestions.length > 0) {
    const ex = displayQuestion;
    const practiceSectionIndex = isPracticeStep ? (currentLessonStep as { type: 'practice'; sectionIndex: number }).sectionIndex : undefined;
    const quizTitle = isFinalQuizStep ? 'Final Quiz' : (practiceSectionIndex != null && SECTION_TITLES[practiceSectionIndex] ? `${SECTION_TITLES[practiceSectionIndex]} — Practice` : 'Practice');
    const questionProgress = `${practiceQuestionIndex + 1} of ${practiceQuestions.length}`;

    return (
      <div className="space-y-6">
        <div className="flex items-center gap-2 mb-4">
          <BookOpen className="text-green-600" size={28} />
          <h2 className="text-2xl font-bold text-gray-800">Fern Morphology</h2>
        </div>
        {/* Progress bar */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-500 mb-1">
            <span>Step {lessonStepIndex + 1} of {LESSON_STEPS.length}</span>
            <span className="text-green-600 font-medium">{quizTitle} — Question {questionProgress}</span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-green-500 rounded-full transition-all duration-300"
              style={{ width: `${((lessonStepIndex + 1) / LESSON_STEPS.length) * 100}%` }}
            />
          </div>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-4">
          <p className="text-amber-900 font-medium">Tap the correct answer</p>
        </div>
        {ex.image && (
          <div className="mb-4 flex justify-center">
            {ex.imageAlt ? (
              <ClickableImg src={ex.image} alt={ex.imageAlt} className="w-full max-w-lg rounded-lg shadow-sm" />
            ) : (
              <img src={smallCopy(ex.image)} alt="" className="max-h-48 rounded-lg object-contain shadow-sm" />
            )}
          </div>
        )}
        <p className="text-lg text-gray-800 font-medium mb-6">{ex.question}</p>
        <div className="grid gap-3">
          {ex.options.map((opt, idx) => {
            const selected = practiceSelected === idx;
            const showCorrect = practiceChecked && opt.correct;
            const showWrong = practiceChecked && selected && !opt.correct;
            const disabled = practiceChecked;
            return (
              <button
                key={idx}
                disabled={disabled}
                onClick={() => !practiceChecked && setPracticeSelected(idx)}
                className={`p-4 rounded-xl border-2 text-left font-medium transition ${
                  disabled
                    ? showCorrect
                      ? 'border-green-500 bg-green-50 text-green-800'
                      : showWrong
                        ? 'border-red-400 bg-red-50 text-red-800'
                        : 'border-gray-200 bg-gray-50 text-gray-600'
                    : selected
                      ? 'border-green-500 bg-green-50 text-gray-800'
                      : 'border-gray-200 hover:border-green-300 hover:bg-green-50/50 text-gray-800'
                }`}
              >
                {opt.text}
                {showCorrect && ' ✓'}
                {showWrong && ' ✗'}
              </button>
            );
          })}
        </div>
        <div className="flex justify-between items-center pt-4 border-t border-gray-200">
          <div className="flex items-center gap-3">
            <button
              onClick={goToPrevStep}
              disabled={isFirstStep}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition ${
                isFirstStep ? 'text-gray-400 cursor-not-allowed' : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <ChevronLeft size={20} />
              Back
            </button>
            <button
              onClick={goToNextStep}
              className="px-4 py-2 text-sm text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition"
            >
              Skip quiz
            </button>
          </div>
          {!practiceChecked ? (
            <button
              onClick={handleCheck}
              disabled={practiceSelected === null}
              className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Check
            </button>
          ) : (
            <button
              onClick={handlePracticeContinue}
              className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold"
            >
              Continue
              <ChevronRight size={20} />
            </button>
          )}
        </div>
      </div>
    );
  }

  // —— Content step (slide) ——
  if (currentLessonStep?.type !== 'content') return null;
  const slideIndex = (currentLessonStep as { type: 'content'; slideIndex: number }).slideIndex;
  const slide = anatomySlides[slideIndex];
  if (!slide) return null;
  const SlideIcon = slide.icon;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-4">
        <BookOpen className="text-green-600" size={28} />
        <h2 className="text-2xl font-bold text-gray-800">Fern Morphology</h2>
      </div>
      {/* Progress bar */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-gray-500 mb-1">
          <span>Step {lessonStepIndex + 1} of {LESSON_STEPS.length}</span>
          <span className="text-green-600 font-medium">Learn</span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-green-500 rounded-full transition-all duration-300"
            style={{ width: `${((lessonStepIndex + 1) / LESSON_STEPS.length) * 100}%` }}
          />
        </div>
      </div>
      {isFirstStep && resumeStep !== null && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-gray-700">
            Last time you got to <strong>{describeStep(resumeStep)}</strong>.
          </p>
          <button
            type="button"
            onClick={() => goToPage(pageForStep(resumeStep))}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium"
          >
            Continue where you left off
          </button>
        </div>
      )}
      <div className="min-h-[280px]">
        <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <SlideIcon size={22} className="text-green-600" />
          {slide.title}
        </h3>
        <div className="text-gray-700">{slide.content}</div>
      </div>
      <div className="flex justify-between items-center pt-4 border-t border-gray-200">
        <button
          onClick={goToPrevStep}
          disabled={isFirstStep}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition ${
            isFirstStep ? 'text-gray-400 cursor-not-allowed' : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          <ChevronLeft size={20} />
          Back
        </button>
        {isLastStep && isLastContentSlide ? (
          <button
            onClick={onFinish}
            className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold"
          >
            Start Identifying
            <ChevronRight size={20} />
          </button>
        ) : (
          <button
            onClick={goToNextStep}
            className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold"
          >
            Next
            <ChevronRight size={20} />
          </button>
        )}
      </div>
    </div>
  );
}
