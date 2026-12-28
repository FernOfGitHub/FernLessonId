/** Names used in lesson addresses, such as #/ferns/lesson/sori. Each slide in anatomySlides.tsx has one. */
export const LESSON_TOPICS = [
  'frond-and-stipe',
  'pinnae',
  'frond-division',
  'frond-division-advanced',
  'sori',
  'growth-patterns',
  'rhizome-and-roots',
  'reproduction',
  'ready',
] as const;

export type LessonTopic = (typeof LESSON_TOPICS)[number];
