import { useState } from 'react';
import { ChevronLeft, ChevronRight, Leaf, TrafficCone } from 'lucide-react';
import { ImageLightboxProvider } from './components/ImageLightbox';
import { ProjectDocs } from './components/ProjectDocs';
import type { FernSortOrder } from './components/FernDatabase';
import { FernSection } from './components/FernSection';
import { HorsetailSection } from './components/HorsetailSection';
import { ClubmossSection } from './components/ClubmossSection';
import { SpikeMossSection } from './components/SpikeMossSection';
import { QuillwortSection } from './components/QuillwortSection';

import clubmossHorsetailImg from '../pictures/anatomy/clubmoss-horsetail.png';

const INTRO_LINES = [
  'Welcome to this fern tutorial and identifier.',
  'This site is for newly minted botanists or those who struggle reading keys in a fern guide.',
  'I hope this site makes those keys more understandable.',
  '',
  'Enjoy.',
  '',
  '[This is an early, early development version]',
  'Version 0.8  28Dec26',
  '@fernleaf07.bsky.social',
];

const LYCOPHYTE_INTRO_PARAGRAPH = `Ferns, lycophytes, and horsetails all reproduce by spores, but they look very different. Ferns have fronds with pinnae and sori; lycophytes have tiny leaves and spore cones (strobili); horsetails have hollow jointed stems and no true fronds. If you've found a plant that doesn't match fern structure, it may be a lycophyte or horsetail—and those use different keys and terms. This section outlines their morphology so you know which kind of key to use.`;

const FernIdentifier = () => {
  /** Single onboarding step before the Fern vs Lycophytes choice (avoids conflicting flags). */
  const [preChoiceScreen, setPreChoiceScreen] = useState<'welcome' | 'docs' | 'quotes' | 'definition' | null>('welcome');
  const [showChoicePage, setShowChoicePage] = useState(false);
  const [showLycophyteIntro, setShowLycophyteIntro] = useState(false);
  const [showLycophyteChoice, setShowLycophyteChoice] = useState(false);
  const [showHorsetails, setShowHorsetails] = useState(false);
  const [horsetailSearchQuery, setHorsetailSearchQuery] = useState('');
  const [horsetailExpandedScientific, setHorsetailExpandedScientific] = useState<string | null>(null);
  const [showClubmosses, setShowClubmosses] = useState(false);
  const [clubmossSearchQuery, setClubmossSearchQuery] = useState('');
  const [clubmossExpandedScientific, setClubmossExpandedScientific] = useState<string | null>(null);
  const [showSpikeMosses, setShowSpikeMosses] = useState(false);
  const [showQuillworts, setShowQuillworts] = useState(false);
  const [databaseExpandedScientific, setDatabaseExpandedScientific] = useState<string | null>(null);
  const [databaseSearchQuery, setDatabaseSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<FernSortOrder>('common');

  if (preChoiceScreen === 'welcome') {
    return (
      <ImageLightboxProvider>
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4 flex items-center justify-center">
          <div className="max-w-2xl w-full">
            <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
              <div className="flex justify-center mb-6">
                <Leaf className="text-green-600" size={48} />
              </div>
              <h1 className="text-2xl font-bold text-gray-800 mb-8">Fern Identifier</h1>
              <div className="space-y-4 text-gray-700 text-lg leading-relaxed mb-10">
                {INTRO_LINES.map((line, i) =>
                  line === '' ? (
                    <div key={i} className="h-2" aria-hidden />
                  ) : (
                    <p key={i} className={i >= 6 ? 'text-sm text-gray-500' : undefined}>
                      {line.startsWith('Version ') ? (
                        <button
                          type="button"
                          onClick={() => setPreChoiceScreen('docs')}
                          className="text-green-700 hover:text-green-900 underline underline-offset-2"
                          title="Read me and change history"
                        >
                          {line}
                        </button>
                      ) : (
                        line
                      )}
                    </p>
                  )
                )}
              </div>
              <button
                type="button"
                onClick={() => setPreChoiceScreen('quotes')}
                className="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold text-lg"
              >
                Getting Started
              </button>
            </div>
          </div>
        </div>
      </ImageLightboxProvider>
    );
  }

  if (preChoiceScreen === 'docs') {
    return <ProjectDocs onBack={() => setPreChoiceScreen('welcome')} />;
  }

  if (preChoiceScreen === 'quotes') {
    return (
      <ImageLightboxProvider>
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4 flex items-center justify-center">
          <div className="max-w-2xl w-full">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-xl font-bold text-gray-800 mb-8 text-center">Quotes</h2>
              <div className="space-y-8 text-gray-700">
                <figure>
                  <blockquote className="border-l-4 border-green-500 pl-5 py-1 text-lg leading-relaxed italic">
                    Nature made ferns for pure leaves to show what she could in that line
                  </blockquote>
                  <figcaption className="mt-3 pl-5 text-sm text-gray-600 not-italic">
                    — Henry David Thoreau
                  </figcaption>
                </figure>
                <figure>
                  <blockquote className="border-l-4 border-green-500 pl-5 py-1 text-lg leading-relaxed italic">
                    Love of ferns and form often go hand in hand
                  </blockquote>
                  <figcaption className="mt-3 pl-5 text-sm text-gray-600 not-italic">
                    — Translation, from the book{' '}
                    <cite className="not-italic font-medium">Farne: Ein Portrait von Solvejg Nitzke</cite>
                  </figcaption>
                </figure>
                <figure>
                  <blockquote className="border-l-4 border-green-500 pl-5 py-1 text-lg leading-relaxed italic">
                    Read the directions and directly you will be directed in the right direction.
                  </blockquote>
                  <figcaption className="mt-3 pl-5 text-sm text-gray-600 not-italic">
                    — Lewis Carroll
                  </figcaption>
                </figure>
              </div>
              <div className="flex justify-center mt-10 pt-6 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setPreChoiceScreen('definition')}
                  className="flex items-center gap-2 px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold text-lg"
                >
                  Next
                  <ChevronRight size={22} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </ImageLightboxProvider>
    );
  }

  if (preChoiceScreen === 'definition') {
    return (
      <ImageLightboxProvider>
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4 flex items-center justify-center">
          <div className="max-w-2xl w-full">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Definition</h2>
              <div className="text-gray-700 text-lg leading-relaxed mb-8 space-y-4">
                <p>
                  A fern is a plant, with xylem and phloem, that reproduces via spores.
                </p>
                <p>
                  Liverworts and moss have spores, but have no xylem and phloem. Always low to the ground.
                </p>
                <p>
                  Flowering plants have xylem and phloem, but reproduce via seeds.
                </p>
                <p>
                  Xylem and phloem developed because of lignin, the substance that makes trees &apos;woody&apos;. It provides structure for xylem and phloem to transport nutrients.
                </p>
                <p>
                  Ferns, actually lycophytes, were the first plants to develop lignin.
                </p>
              </div>
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={() => {
                    setPreChoiceScreen(null);
                    setShowChoicePage(true);
                  }}
                  className="flex items-center gap-2 px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold text-lg"
                >
                  Next
                  <ChevronRight size={22} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </ImageLightboxProvider>
    );
  }

  if (showChoicePage) {
    return (
      <ImageLightboxProvider>
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4">
          <div className="max-w-2xl mx-auto h-full">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col min-h-[calc(100vh-2rem)]">
              <div className="p-6 border-b border-gray-200">
                <p className="text-gray-700 text-lg leading-relaxed">
                  Ferns are not just the frilly frond plants. What follows is split into{' '}
                  <strong>two separate tutorials</strong>, each with its own path: one for ferns (morphology lesson
                  and identifier), and one for lycophytes and horsetails. The plants differ enough that they need
                  different keys and terms—there is not a single linear “next” through both.{' '}
                  <strong>Tap the section you want</strong> to start that tutorial.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowChoicePage(false);
                }}
                className="p-6 text-left border-b border-gray-200 hover:bg-green-50 transition cursor-pointer flex-1 flex flex-col justify-center"
                aria-label="Start the fern tutorial and identifier"
              >
                <div className="flex items-center gap-3">
                  <Leaf className="text-green-600 flex-shrink-0" size={36} />
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">Fern Tutorial and Identifier</h2>
                    <p className="text-sm text-gray-600 mt-1">Opens the fern morphology lesson and identification key.</p>
                  </div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowChoicePage(false);
                  setShowLycophyteIntro(true);
                }}
                className="p-6 text-left hover:bg-green-50 transition cursor-pointer flex-1 flex flex-col justify-center"
                aria-label="Start the lycophytes and horsetails tutorial"
              >
                <div className="flex items-center gap-3">
                  <img src={clubmossHorsetailImg} alt="Clubmoss and horsetail" className="w-9 h-9 object-contain flex-shrink-0" />
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">Lycophytes and Horsetails</h2>
                    <p className="text-sm text-gray-600 mt-1">Opens the separate lycophyte and horsetail material.</p>
                  </div>
                </div>
              </button>
              <div className="p-4 border-t border-gray-200 bg-gray-50/80">
                <p className="text-center text-sm text-gray-600 leading-relaxed px-2">
                  No shared “Next” here—each row is its own entry point. Use the back control inside a tutorial if
                  you want to return and switch paths.
                </p>
              </div>
            </div>
          </div>
        </div>
      </ImageLightboxProvider>
    );
  }

  if (showLycophyteIntro) {
    return (
      <ImageLightboxProvider>
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <button
                onClick={() => {
                  setShowChoicePage(true);
                  setShowLycophyteIntro(false);
                }}
                className="flex items-center gap-2 mb-6 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg px-3 py-2 -ml-2 transition w-fit"
              >
                <ChevronLeft size={20} />
                Back
              </button>
              <div className="prose prose-gray max-w-none">
                <img src={clubmossHorsetailImg} alt="Clubmoss and horsetail" className="w-1/4 mx-auto mb-4 block" />
                <h1 className="text-2xl font-bold text-gray-800 mb-4 text-center">Spore plants beyond ferns</h1>
                <blockquote className="border-l-4 border-green-500 pl-6 py-2 my-4 text-gray-700 text-lg leading-relaxed italic">
                  {LYCOPHYTE_INTRO_PARAGRAPH}
                </blockquote>
              </div>
              <div className="flex justify-center mt-8 pt-6 border-t border-gray-200">
                <button
                    onClick={() => {
                      setShowLycophyteIntro(false);
                      setShowLycophyteChoice(true);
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

  if (showLycophyteChoice) {
    return (
      <ImageLightboxProvider>
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-6 overflow-y-auto">
              <button
                onClick={() => {
                  setShowLycophyteChoice(false);
                  setShowLycophyteIntro(true);
                }}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg px-3 py-2 mb-4 w-fit transition"
              >
                <ChevronLeft size={20} />
                Back
              </button>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                This group of plants are usually short, &lt;1 foot (25cm). Horsetails can be much taller. These plants will be down at your feet. Look down.
              </p>
              <p className="text-gray-600 mb-4">Choose a group to view its morphology:</p>
              <div className="grid grid-cols-1 gap-3">
                <button
                  onClick={() => {
                    setShowLycophyteChoice(false);
                    setShowHorsetails(true);
                  }}
                  className="p-5 text-left rounded-xl border-2 border-gray-200 hover:border-green-400 hover:bg-green-50 transition cursor-pointer"
                  aria-label="Horsetails"
                >
                  <h2 className="text-xl font-bold text-gray-800">1. Horsetails</h2>
                </button>
                <button
                  onClick={() => {
                    setShowLycophyteChoice(false);
                    setShowClubmosses(true);
                  }}
                  className="p-5 text-left rounded-xl border-2 border-gray-200 hover:border-green-400 hover:bg-green-50 transition cursor-pointer"
                  aria-label="Clubmosses"
                >
                  <h2 className="text-xl font-bold text-gray-800">2. Clubmosses</h2>
                </button>
                <button
                  onClick={() => {
                    setShowLycophyteChoice(false);
                    setShowSpikeMosses(true);
                  }}
                  className="p-5 text-left rounded-xl border-2 border-gray-200 hover:border-green-400 hover:bg-green-50 transition cursor-pointer"
                  aria-label="Spike Mosses"
                >
                  <h2 className="text-xl font-bold text-gray-800">3. Spike Mosses</h2>
                </button>
                <button
                  onClick={() => {
                    setShowLycophyteChoice(false);
                    setShowQuillworts(true);
                  }}
                  className="p-5 text-left rounded-xl border-2 border-gray-200 hover:border-green-400 hover:bg-green-50 transition cursor-pointer"
                  aria-label="Quillworts"
                >
                  <h2 className="text-xl font-bold text-gray-800">4. Quillworts</h2>
                </button>
              </div>
            </div>
          </div>
        </div>
      </ImageLightboxProvider>
    );
  }

  const renderUnderConstructionPage = (onBack: () => void) => (
    <ImageLightboxProvider>
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <button
              onClick={onBack}
              className="flex items-center gap-2 mb-6 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg px-3 py-2 -ml-2 transition w-fit"
            >
              <ChevronLeft size={20} />
              Back
            </button>
            <div className="text-center">
              <TrafficCone className="mx-auto mb-4 text-orange-500" size={64} />
              <h1 className="text-2xl font-bold text-gray-800">Under construction</h1>
            </div>
          </div>
        </div>
      </div>
    </ImageLightboxProvider>
  );

  if (showHorsetails) {
    return (
      <HorsetailSection
        searchQuery={horsetailSearchQuery}
        onSearchQueryChange={setHorsetailSearchQuery}
        expandedScientific={horsetailExpandedScientific}
        onExpandedChange={setHorsetailExpandedScientific}
        onExit={() => {
          setShowHorsetails(false);
          setShowLycophyteChoice(true);
        }}
      />
    );
  }

  if (showClubmosses) {
    return (
      <ClubmossSection
        searchQuery={clubmossSearchQuery}
        onSearchQueryChange={setClubmossSearchQuery}
        expandedScientific={clubmossExpandedScientific}
        onExpandedChange={setClubmossExpandedScientific}
        onExit={() => {
          setShowClubmosses(false);
          setShowLycophyteChoice(true);
        }}
      />
    );
  }

  if (showSpikeMosses) {
    return (
      <SpikeMossSection
        onExit={() => {
          setShowSpikeMosses(false);
          setShowLycophyteChoice(true);
        }}
      />
    );
  }

  if (showQuillworts) {
    return (
      <QuillwortSection
        onExit={() => {
          setShowQuillworts(false);
          setShowLycophyteChoice(true);
        }}
      />
    );
  }

  return (
    <FernSection
      databaseProps={{
        searchQuery: databaseSearchQuery,
        onSearchQueryChange: setDatabaseSearchQuery,
        sortBy,
        onSortByChange: setSortBy,
        expandedScientific: databaseExpandedScientific,
        onExpandedChange: setDatabaseExpandedScientific,
      }}
      onExit={() => setShowChoicePage(true)}
    />
  );
};

export default FernIdentifier;
