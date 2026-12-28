import { BookOpen, ChevronLeft, Database, Home, Leaf } from 'lucide-react';
import { FernDatabase, type FernDatabaseProps } from './FernDatabase';
import { IdentifierSteps } from './IdentifierSteps';
import { ImageLightboxProvider } from './ImageLightbox';
import { LessonSection } from './LessonSection';
import type { FernIdentifierState } from './useFernIdentifier';
import { frondTypes } from '../data/frondTypes';
import { regions, identifierSoriBuckets } from '../data/identifierOptions';
import { FROND_OUTLINE_DEFINITIONS } from '../fernFrondOutline';
import {
  goBackToPage,
  goToPage,
  replacePage,
  type DatabasePage,
  type IdentifierPage,
  type LessonPage,
} from '../pages';

type FernSectionProps = {
  page: LessonPage | IdentifierPage | DatabasePage;
  /** Identifier step and answers; kept by the parent so they survive leaving this section. */
  identifier: FernIdentifierState;
  /** Database search and sort order; kept by the parent so they survive leaving this section. */
  databaseProps: Omit<FernDatabaseProps, 'openFern' | 'onOpenFernChange'>;
};

const DATABASE = 'ferns/database';
const isLessonPage = (page: FernSectionProps['page']): page is LessonPage => page.startsWith('ferns/lesson');

/**
 * Fern tutorial: the lesson, then the identifier, with the fern database available alongside it.
 * Extracted from src/FernIdentifier.tsx.
 */
export function FernSection({ page, identifier, databaseProps }: FernSectionProps) {
  const lessonPage = isLessonPage(page) ? page : null;
  const showLesson = lessonPage !== null;
  const showDatabase = page.startsWith(DATABASE);
  const openFern = page.startsWith(`${DATABASE}/`) ? page.slice(DATABASE.length + 1) : null;

  /** Closing a fern returns to the list. Switching ferns takes the first one's place, so Back closes it. */
  const handleOpenFernChange = (slug: string | null) => {
    if (!slug) goBackToPage(DATABASE);
    else if (openFern) replacePage(`${DATABASE}/${slug}`);
    else goToPage(`${DATABASE}/${slug}`);
  };

  const { step, selections, handleBack, handleReset } = identifier;

  return (
    <ImageLightboxProvider>
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* On narrow screens the buttons go below the title; side by side they are wider than a phone. */}
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-0 mb-8">
            <div className="flex items-center gap-3">
              <Leaf className="text-green-600" size={36} />
              <h1 className="text-3xl font-bold text-gray-800">Fern Identifier</h1>
            </div>
            <div className="flex flex-wrap gap-2 -ml-2 sm:flex-nowrap sm:ml-0">
              {!showLesson && (
                <button
                  onClick={() => goToPage('ferns/lesson')}
                  className="flex items-center gap-2 px-2 sm:px-4 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition"
                >
                  <BookOpen size={18} />
                  Review Lesson
                </button>
              )}
              {!showLesson && (
                <button
                  onClick={() => (showDatabase ? identifier.open() : goToPage(DATABASE))}
                  className="flex items-center gap-2 px-2 sm:px-4 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition"
                >
                  <Database size={18} />
                  {showDatabase ? 'Hide' : 'View'} Database
                </button>
              )}
              <button
                onClick={() => {
                  if (showLesson) {
                    identifier.open();
                  } else if (step > 0) {
                    handleReset();
                  } else {
                    goToPage('start');
                  }
                }}
                className="flex items-center gap-2 px-2 sm:px-4 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition"
              >
                <Home size={18} />
                {showLesson ? 'Skip to Identifier' : step > 0 ? 'Reset' : 'Sections'}
              </button>
            </div>
          </div>

          {!showLesson && (
            <div className="mb-8">
              <div className="flex justify-between text-xs text-gray-500 mb-2">
                <span>Progress</span>
                <span>Step {step} of 7</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-500 transition-all duration-300"
                  style={{ width: `${(step / 7) * 100}%` }}
                />
              </div>
            </div>
          )}

          {!showLesson && step > 0 && (
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <p className="text-sm font-semibold text-gray-700 mb-2">Your selections:</p>
              <div className="flex flex-wrap gap-2">
                {selections.region && (
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                    {regions.find(r => r.id === selections.region)?.name}
                  </span>
                )}
                {selections.frondType && (
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                    {frondTypes.find(f => f.id === selections.frondType)?.name}
                  </span>
                )}
                {selections.soriPresent && (
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                    Sori: {selections.soriPresent === 'yes' ? 'visible' : 'not on blade / skipped'}
                  </span>
                )}
                {selections.soriPresent === 'yes' && selections.soriBucket && (
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                    {identifierSoriBuckets.find(sb => sb.id === selections.soriBucket)?.name ?? selections.soriBucket}
                  </span>
                )}
                {selections.frondOutline && (
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                    Outline: {FROND_OUTLINE_DEFINITIONS[selections.frondOutline]?.name ?? selections.frondOutline}
                  </span>
                )}
                {selections.stipeSurface && (
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                    Stipe/rachis:{' '}
                    {selections.stipeSurface === 'plain'
                      ? 'Plain'
                      : selections.stipeSurface === 'scales'
                        ? 'Scales'
                        : 'Hairs'}
                  </span>
                )}
                {selections.stipeGroovedUser && selections.stipeGroovedUser !== 'skip' && (
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                    Rachis:{' '}
                    {selections.stipeGroovedUser === 'channelled' ? 'Grooved' : 'Smooth / not obvious'}
                  </span>
                )}
                {selections.stipeColorBucket && selections.stipeColorBucket !== 'skip' && (
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                    Stalk color:{' '}
                    {selections.stipeColorBucket === 'green-straw'
                      ? 'Green / light'
                      : selections.stipeColorBucket === 'golden-brown'
                        ? 'Straw / golden / brown'
                        : 'Dark'}
                  </span>
                )}
              </div>
            </div>
          )}

          <div className="mb-8">
            {lessonPage ? (
              <LessonSection page={lessonPage} onFinish={identifier.open} />
            ) : showDatabase ? (
              <FernDatabase {...databaseProps} openFern={openFern} onOpenFernChange={handleOpenFernChange} />
            ) : (
              <IdentifierSteps identifier={identifier} />
            )}
          </div>

          {!showLesson && step > 0 && (
            <div className="flex gap-3">
              <button
                onClick={showDatabase ? identifier.open : handleBack}
                className="flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition font-medium"
              >
                <ChevronLeft size={20} />
                Back
              </button>
            </div>
          )}
        </div>

        {!showLesson && (
          <p className="text-center text-sm text-gray-600 mt-4">
            Database includes 103 fern species across North America (including Canada), UK, Europe, Japan, Australia, Tasmania, and New Zealand
          </p>
        )}

        <footer className="text-center text-xs text-gray-500 mt-6 pb-4">
          All drawings are open source. All photographs © Keith M Smith.
        </footer>
      </div>
    </div>
    </ImageLightboxProvider>
  );
}
