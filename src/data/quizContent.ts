/**
 * Quiz question bank and lesson-step logic for the anatomy lesson.
 * Extracted from src/FernIdentifier.tsx.
 *
 * About half the questions in every quiz are about a picture with lettered parts. The rest are in words, and
 * cover facts the pictures do not, so a quiz never asks the same thing twice.
 *
 * buildLessonSteps takes the number of content slides as a parameter
 * (rather than importing anatomySlides directly) to avoid a circular
 * dependency, since anatomySlides itself lives in FernIdentifier.tsx.
 */
import divisionsAdvancedImg from '../../pictures/quiz/divisions-advanced-labeled.png';
import divisionsImg from '../../pictures/quiz/divisions-labeled.png';
import frondImg from '../../pictures/quiz/frond-labeled.png';
import growthImg from '../../pictures/quiz/growth-labeled.png';
import pinnaImg from '../../pictures/quiz/pinna-labeled.png';
import reproductionImg from '../../pictures/quiz/reproduction-labeled.png';
import rhizomeImg from '../../pictures/quiz/rhizome-labeled.png';
import rhizomeTypesImg from '../../pictures/quiz/rhizome-types-labeled.png';
import soriPhotosImg from '../../pictures/quiz/sori-photos-labeled.jpg';
import sorusImg from '../../pictures/quiz/sorus-labeled.png';

/** alt describes where each letter is, without naming the part. */
type QuizPicture = { src: string; alt: string };
export type QuizQuestion = {
  question: string;
  options: { text: string; correct: boolean }[];
  picture?: QuizPicture;
};

/** A question in words. */
const ask = (question: string, answer: string, ...wrong: string[]): QuizQuestion => ({
  question,
  options: [{ text: answer, correct: true }, ...wrong.map((text) => ({ text, correct: false }))],
});

/**
 * One question for each letter in a picture. In the question, _ stands for the letter.
 * The other letters' answers, and any extra wrong answers, are the wrong choices.
 */
function askLetters(
  question: string,
  picture: QuizPicture,
  answers: Record<string, string>,
  extraWrong: string[] = [],
): QuizQuestion[] {
  const texts = [...Object.values(answers), ...extraWrong];
  return Object.entries(answers).map(([letter, answer]) => ({
    ...ask(question.replace('_', letter), answer, ...texts.filter((text) => text !== answer)),
    picture,
  }));
}

/** Keep at least 4 pictures and 3 words questions in each section, and no fact in both. */
const sections: { pictures: QuizQuestion[]; words: QuizQuestion[] }[] = [
  // Section 0: Frond & Stipe
  {
    pictures: askLetters(
      'What is _?',
      { src: frondImg, alt: 'Drawing of a fern with four lettered parts. A points to the bare stalk. B is a bracket along the leafy part only. C is a bracket from the ground to the tip. D points to the thick part under the ground.' },
      { A: 'Stipe', B: 'Blade', C: 'Frond', D: 'Rhizome' },
    ),
    words: [
      ask('Ferns have true leaves like flowering plants.', 'False', 'True'),
      ask('The stipe connects the frond blade to the ___.', 'Rhizome', 'Roots', 'Pinnae', 'Sori'),
      ask('Botanists often examine the stipe for scales, color, or ___.', 'Texture', 'Shape', 'Size', 'Fertility'),
    ],
  },
  // Section 1: Pinnae & Pinnules
  {
    pictures: askLetters(
      'What is _?',
      { src: pinnaImg, alt: 'Close drawing of part of a divided frond. A points to the central stem. B points to one small leaflet. C is a bracket along one whole side branch with all its leaflets. D points to the rib in the middle of that side branch.' },
      { A: 'Rachis', B: 'Pinnule', C: 'Pinna', D: 'Costa' },
    ),
    words: [
      ask('The pinnules are attached to the ___.', 'Costa', 'Stipe', 'Rhizome', 'Sori'),
      ask('When a pinnule is divided further, the smaller segments are called ___.', 'Lobes', 'Pinnae', 'Stipes', 'Fronds'),
      ask('Counting how many times the frond is divided helps you ___.', 'Narrow down the species', 'Tell how old the fern is', 'Find the roots', 'Count the spores'),
    ],
  },
  // Section 2: Frond Division (the pinnatifid types come in the next section)
  {
    pictures: askLetters(
      'How is frond _ divided?',
      { src: divisionsImg, alt: 'Drawings of five fronds. A is lacy, with leaflets cut into smaller leaflets that are cut again. B is one undivided blade. C has side branches that fan out from a fork. D has one row of simple leaflets on each side. E has leaflets that are each cut into smaller leaflets.' },
      {
        A: 'Thrice divided (tripinnate)',
        B: 'Entire (undivided)',
        C: 'Pedate (fan-shaped)',
        D: 'Once divided (pinnate)',
        E: 'Twice divided (bipinnate)',
      },
    ),
    words: [
      ask('Pedate fronds have pinnae that ___.', 'Radiate from a central point', 'Alternate along the rachis', 'Overlap each other', 'Form a spiral'),
      ask('An entire frond has no ___.', 'Leaflets', 'Stipe', 'Rhizome', 'Blade'),
      ask('In a bipinnate frond, which parts are divided again?', 'The pinnae', 'The stipe', 'The rhizome', 'The roots'),
    ],
  },
  // Section 3: Frond Division (Advanced)
  {
    pictures: askLetters(
      'How is frond _ divided?',
      { src: divisionsAdvancedImg, alt: 'Drawings of four fronds. A has separate leaflets with lobed edges. B has separate leaflets cut into separate smaller leaflets. C is one blade with deep lobes joined along the middle. D has separate smaller leaflets with lobed edges.' },
      { A: 'Pinnate pinnatifid', B: 'Bipinnate', C: 'Pinnatifid', D: 'Bipinnate pinnatifid' },
    ),
    words: [
      ask('Pinnatifid fronds have deep lobes that ___.', "Don't reach the rachis; tissue connects them", 'Are fully separate', 'Form pinnules', 'Are kidney-shaped'),
      ask('The division spectrum goes: Entire → Pinnatifid → ___ → Pinnate pinnatifid → Bipinnate.', 'Pinnate', 'Tripinnate', 'Pedate', 'Bipinnate pinnatifid'),
      ask('Bipinnate pinnatifid sits between bipinnate and ___.', 'Tripinnate', 'Pinnate', 'Entire', 'Pinnatifid'),
    ],
  },
  // Section 4: Sori
  {
    pictures: [
      ...askLetters(
        'What shape are the sori in photo _?',
        { src: soriPhotosImg, alt: 'Three photos of the undersides of fronds. A has long brown stripes. B has narrow leaflets covered all over in orange-brown. C has round yellow dots.' },
        { A: 'Linear (elongated)', B: 'Full coverage (acrostichoid)', C: 'Circular (globose)' },
        ['Kidney-shaped (reniform)'],
      ),
      ...askLetters(
        'This is a spore dot, cut through and enlarged. What is _?',
        { src: sorusImg, alt: 'Enlarged drawing of a spore dot hanging under a frond. A is a bracket around the whole cluster. B points to one of the small round cases on a stalk. C points to the thin cover over the cases.' },
        { A: 'Sorus', B: 'Sporangium', C: 'Indusium' },
        ['Rachis'],
      ),
    ],
    words: [
      ask('Ferns reproduce by ___.', 'Spores', 'Seeds', 'Flowers', 'Cones'),
      ask('All sori are covered by an indusium.', 'False', 'True'),
      ask('Sori are often visible with a ___.', 'Hand lens', 'Microscope only', 'Naked eye at 10 ft', 'Telescope'),
      ask('On which part of the frond do you look for sori?', 'The underside of the blade', 'The base of the stipe', 'The rhizome', 'The roots'),
    ],
  },
  // Section 5: Growth Patterns
  {
    pictures: askLetters(
      'Which growth pattern is _?',
      { src: growthImg, alt: 'Six drawings of ferns. A has fronds spaced along a stem under the ground. B has fronds at the top of a tall trunk. C has one ring of large fronds rising from a single point. D is a small dense cushion of fronds in a rock. E has fronds hanging down from a branch. F has a long frond winding up a post.' },
      {
        A: 'Creeping or spreading',
        B: 'Arborescent (tree-like)',
        C: 'Clump-forming (vase-shaped)',
        D: 'Tufted (caespitose)',
        E: 'Pendulous (hanging)',
        F: 'Scrambling (climbing)',
      },
    ),
    words: [
      ask('What mostly determines the growth habit of a fern?', 'Its rhizome', 'Its sori', 'Its spores', 'Its indusium'),
      ask('The "trunk" of a tree fern is built from ___.', 'Rhizome tissue and roots', 'Wood and bark, like an oak', 'Fused pinnae', 'Old sori'),
      ask('Which fern spreads by a long, creeping rhizome?', 'Bracken', 'Ostrich fern', 'Tasmanian tree fern', 'Maidenhair spleenwort'),
    ],
  },
  // Section 6: Rhizome & Roots
  {
    pictures: [
      ...askLetters(
        'What is _?',
        { src: rhizomeImg, alt: 'Drawing of the base of a fern. A points to thin branching strands under the ground. B points to the thick scaly part they grow from. C points to the stalk above the ground.' },
        { A: 'Roots', B: 'Rhizome', C: 'Stipe' },
        ['Blade'],
      ),
      ...askLetters(
        'How does rhizome _ grow?',
        { src: rhizomeTypesImg, alt: 'Three drawings of ferns with the ground cut away. A has a short rhizome with the fronds close together. B has a long horizontal rhizome with the fronds spaced apart. C has an upright rhizome with the fronds at its top.' },
        { A: 'Clump-forming (short-creeping)', B: 'Creeping (long-creeping)', C: 'Erect (ascending)' },
      ),
    ],
    words: [
      ask('A waxy rhizome surface is called ___.', 'Glaucous', 'Glabrous', 'Pubescent', 'Scaly'),
      ask('Scales on the stipe usually match those on the ___.', 'Rhizome', 'Blade', 'Sori', 'Pinnae'),
      ask('A rhizome that splits in two is ___.', 'Dichotomous', 'Unbranched', 'Fibrous', 'Pinnate'),
      ask('Creeping stems that root at nodes are called ___.', 'Stolons', 'Sori', 'Pinnae', 'Sporangia'),
    ],
  },
  // Section 7: Fern Reproduction
  {
    pictures: askLetters(
      'What is _?',
      { src: reproductionImg, alt: 'Enlarged drawings. A points to the row of thick cells around a spore case. B points to one of the tiny round grains that came out of the case. C points to a small heart-shaped plant. D points to the fine hairs under it.' },
      { A: 'Annulus', B: 'Spore', C: 'Gametophyte (prothallus)', D: 'Rhizoids' },
    ),
    words: [
      ask('The familiar fern plant (diploid) is the ___.', 'Sporophyte', 'Gametophyte', 'Prothallus', 'Rhizoid'),
      ask('The gametophyte is ___.', 'Haploid', 'Diploid', 'Triploid', 'Tetraploid'),
      ask('What does the annulus do?', 'Helps eject the spores', 'Stores water', 'Anchors the plant', 'Covers the sori'),
      ask('Vegetative reproduction can occur via bulblets or ___.', 'Proliferous buds on fronds', 'Seeds', 'Sori', 'Pinnae'),
    ],
  },
];

/** Picks questions from one section. Each is shown with at most 4 choices, in random order. */
function pickQuestions(sectionIndex: number, pictureCount: number, wordCount: number): QuizQuestion[] {
  const { pictures, words } = sections[sectionIndex];
  return [...pickRandom(pictures, pictureCount), ...pickRandom(words, wordCount)].map((q) => ({
    ...q,
    options: shuffle([
      ...q.options.filter((option) => option.correct),
      ...pickRandom(q.options.filter((option) => !option.correct), 3),
    ]),
  }));
}

export const getPracticeQuestions = (sectionIndex: number): QuizQuestion[] =>
  shuffle(pickQuestions(sectionIndex, 4, 3));

/** Final quiz: how many [picture, word] questions come from each section. */
const FINAL_QUIZ_COUNTS = [[2, 2], [2, 2], [2, 2], [2, 2], [2, 1], [1, 2], [1, 1], [1, 0]]; // 25 total

export const getFinalQuizQuestions = (): QuizQuestion[] =>
  shuffle(FINAL_QUIZ_COUNTS.flatMap(([pictures, words], sectionIndex) => pickQuestions(sectionIndex, pictures, words)));

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function pickRandom<T>(arr: T[], n: number): T[] {
  return shuffle(arr).slice(0, n);
}

export type LessonStep = { type: 'content'; slideIndex: number } | { type: 'practice'; sectionIndex: number } | { type: 'finalQuizIntro' } | { type: 'finalQuiz' } | { type: 'finalQuizResults' };

export const SECTION_TITLES = [
  'Frond & Stipe',
  'Pinnae & Pinnules',
  'Frond Division',
  'Frond Division (Advanced)',
  'Sori',
  'Growth Patterns',
  'Rhizome & Roots',
  'Fern Reproduction',
];

export function buildLessonSteps(numContentSlides: number): LessonStep[] {
  const steps: LessonStep[] = [];
  for (let i = 0; i < numContentSlides; i++) {
    steps.push({ type: 'content', slideIndex: i });
    // Add a practice quiz after every content slide except the last ("You're Ready")
    if (i < numContentSlides - 1) {
      steps.push({ type: 'practice', sectionIndex: i });
    }
    if (i === 7) {
      steps.push({ type: 'finalQuizIntro' });
      steps.push({ type: 'finalQuiz' });
      steps.push({ type: 'finalQuizResults' });
    }
  }
  return steps;
}
