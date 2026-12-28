/**
 * Horsetail (Equisetum) and clubmoss reference databases.
 * Extracted from src/FernIdentifier.tsx.
 */
export type Horsetail = {
  subgenus: string;
  subgenusLabel: string;
  scientificName: string;
  commonName: string;
  primaryRange: string;
  branching: 'branched' | 'unbranched';
  description?: string;
};

export const HORSETAIL_DATABASE: Horsetail[] = [
  { subgenus: 'Equisetum', subgenusLabel: 'Subgenus Equisetum (True Horsetails)', scientificName: 'E. arvense', commonName: 'Field Horsetail', primaryRange: 'Circumboreal (Northern Hemisphere)', branching: 'branched', description: 'Field horsetail has a sterile and a fertile form. The sterile form is green with whorls. The fertile form is only seen in spring for a few weeks. It does not have any chlorophyll. The single strobilus is covered in hexagons that open to reveal and release the spores.' },
  { subgenus: 'Equisetum', subgenusLabel: 'Subgenus Equisetum (True Horsetails)', scientificName: 'E. bogotense', commonName: 'Andean Horsetail', primaryRange: 'Central & South America', branching: 'branched' },
  { subgenus: 'Equisetum', subgenusLabel: 'Subgenus Equisetum (True Horsetails)', scientificName: 'E. diffusum', commonName: 'Himalayan Horsetail', primaryRange: 'Himalayan region', branching: 'branched' },
  { subgenus: 'Equisetum', subgenusLabel: 'Subgenus Equisetum (True Horsetails)', scientificName: 'E. fluviatile', commonName: 'Water Horsetail', primaryRange: 'Northern Hemisphere', branching: 'branched' },
  { subgenus: 'Equisetum', subgenusLabel: 'Subgenus Equisetum (True Horsetails)', scientificName: 'E. palustre', commonName: 'Marsh Horsetail', primaryRange: 'Northern Hemisphere', branching: 'branched' },
  { subgenus: 'Equisetum', subgenusLabel: 'Subgenus Equisetum (True Horsetails)', scientificName: 'E. pratense', commonName: 'Meadow Horsetail', primaryRange: 'Northern Hemisphere', branching: 'branched' },
  { subgenus: 'Equisetum', subgenusLabel: 'Subgenus Equisetum (True Horsetails)', scientificName: 'E. sylvaticum', commonName: 'Wood Horsetail', primaryRange: 'Northern Hemisphere', branching: 'branched' },
  { subgenus: 'Equisetum', subgenusLabel: 'Subgenus Equisetum (True Horsetails)', scientificName: 'E. telmateia', commonName: 'Great Horsetail', primaryRange: 'Europe, W. Asia, N. Africa', branching: 'branched' },
  { subgenus: 'Equisetum', subgenusLabel: 'Subgenus Equisetum (True Horsetails)', scientificName: 'E. braunii', commonName: 'Giant Horsetail', primaryRange: 'Western North America', branching: 'branched' },
  { subgenus: 'Hippochaete', subgenusLabel: 'Subgenus Hippochaete (Scouring Rushes)', scientificName: 'E. giganteum', commonName: 'Southern Giant Horsetail', primaryRange: 'Central & South America', branching: 'unbranched' },
  { subgenus: 'Hippochaete', subgenusLabel: 'Subgenus Hippochaete (Scouring Rushes)', scientificName: 'E. hyemale', commonName: 'Rough Horsetail', primaryRange: 'Northern Hemisphere', branching: 'unbranched' },
  { subgenus: 'Hippochaete', subgenusLabel: 'Subgenus Hippochaete (Scouring Rushes)', scientificName: 'E. laevigatum', commonName: 'Smooth Horsetail', primaryRange: 'North America', branching: 'unbranched' },
  { subgenus: 'Hippochaete', subgenusLabel: 'Subgenus Hippochaete (Scouring Rushes)', scientificName: 'E. myriochaetum', commonName: 'Mexican Giant Horsetail', primaryRange: 'Mexico to Peru', branching: 'unbranched' },
  { subgenus: 'Hippochaete', subgenusLabel: 'Subgenus Hippochaete (Scouring Rushes)', scientificName: 'E. praealtum', commonName: 'Scouring Rush', primaryRange: 'North America', branching: 'unbranched' },
  { subgenus: 'Hippochaete', subgenusLabel: 'Subgenus Hippochaete (Scouring Rushes)', scientificName: 'E. ramosissimum', commonName: 'Branched Horsetail', primaryRange: 'Asia, Europe, Africa', branching: 'branched' },
  { subgenus: 'Hippochaete', subgenusLabel: 'Subgenus Hippochaete (Scouring Rushes)', scientificName: 'E. scirpoides', commonName: 'Dwarf Horsetail', primaryRange: 'Arctic/Subarctic regions', branching: 'unbranched' },
  { subgenus: 'Hippochaete', subgenusLabel: 'Subgenus Hippochaete (Scouring Rushes)', scientificName: 'E. variegatum', commonName: 'Variegated Horsetail', primaryRange: 'Northern Hemisphere', branching: 'unbranched' },
  { subgenus: 'Hippochaete', subgenusLabel: 'Subgenus Hippochaete (Scouring Rushes)', scientificName: 'E. xylochaetum', commonName: 'Atacama Giant Horsetail', primaryRange: 'Chile & Peru', branching: 'unbranched' },
];

export const CLUBMOSS_DATABASE = [
  { scientificName: 'Dendrolycopodium obscurum', commonName: 'Ground Pine', primaryRange: 'Eastern North America' },
  { scientificName: 'Diphasiastrum tristachyum', commonName: 'Blue Ground Cedar', primaryRange: 'Northern North America' },
  { scientificName: 'Diphasiastrum digitatum', commonName: 'Fan Clubmoss', primaryRange: 'Eastern North America' },
  { scientificName: 'Huperzia lucidula', commonName: 'Shining Clubmoss', primaryRange: 'Eastern North America' },
];
