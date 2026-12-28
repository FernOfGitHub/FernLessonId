import type { FrondTypeId } from './frondTypes';

/**
 * Fern species database used by the identifier wizard and species database view.
 * Extracted from src/FernIdentifier.tsx (was the fernDatabaseBase constant).
 */
export type FernSpecies = {
  name: string;
  scientific: string;
  /** Region ids from identifierOptions.ts */
  regions: string[];
  /** Habitat ids from identifierOptions.ts */
  habitat: string[];
  frondType: FrondTypeId;
  /** Other divisions the identifier should also accept for this fern. */
  frondTypeAlternates?: FrondTypeId[];
  size: 'small' | 'medium' | 'large';
  texture: 'delicate' | 'leathery' | 'hairy';
  growthPattern: string;
  soriType: string;
  uniqueCharacters?: string[];
  features: string;
};

export const fernDatabaseBase: FernSpecies[] = [
  {
    name: 'Christmas Fern',
    scientific: 'Polystichum acrostichoides',
    regions: ['northeast', 'atlantic', 'canada'],
    habitat: ['forest', 'rock'],
    frondType: 'once',
    size: 'medium',
    texture: 'leathery',
    growthPattern: 'Clump-forming crown — short erect rhizome, fronds in a vase-like cluster',
    soriType: 'Round with peltate indusium — crowded on the smaller upper pinnae, merging to cover the whole underside',
    uniqueCharacters: [
      'Boot-shaped (auriculate) pinnae at the base of each pinna',
      'Sori only on the smaller pinnae toward the frond tip, merging to cover the whole underside; indusium present',
      'Evergreen; fronds stay green through winter'
    ],
    features: 'Evergreen, dark green fronds with boot-shaped pinnae. Fronds stay green through winter. The sori are on the smaller pinnae toward the frond tip. Each has an indusium, but they crowd together and cover the whole underside when mature.'
  },
  {
    name: 'Lady Fern',
    scientific: 'Athyrium filix-femina',
    regions: ['northeast', 'atlantic', 'pacific-northwest', 'canada', 'uk', 'europe', 'japan'],
    habitat: ['forest', 'stream'],
    frondType: 'twice',
    size: 'medium',
    texture: 'delicate',
    growthPattern: 'Clump-forming to short-creeping — upright crown, may spread slowly into patches',
    soriType: 'Curved linear (J- or horseshoe-shaped) — along vein endings, indusiate',
    features: 'Light green, delicate fronds in vase-like clusters. Very variable species with curved sori.'
  },
  {
    name: 'Cinnamon Fern',
    scientific: 'Osmundastrum cinnamomeum',
    regions: ['northeast', 'atlantic', 'canada'],
    habitat: ['wetland', 'stream'],
    frondType: 'pinnatePinnatifid',
    frondTypeAlternates: ['twice'],
    size: 'large',
    texture: 'delicate',
    growthPattern: 'Clump-forming crown — erect crown from stout short rhizome in wet soil',
    soriType: 'Separate fertile fronds — sporangia on dedicated brown fertile stems, not on green sterile blade',
    features: 'Pinnate pinnatifid at the base of the frond, changing to pinnatifid toward the tip. Separate fertile fronds turn cinnamon brown in spring. Woolly cinnamon-colored fiddleheads. A unique character is the white fuzzy dot at the intersection of the rachis and costa.'
  },
  {
    name: 'Maidenhair Fern',
    scientific: 'Adiantum pedatum',
    regions: ['northeast', 'atlantic', 'pacific-northwest', 'canada', 'japan'],
    habitat: ['forest'],
    frondType: 'pedate',
    size: 'small',
    texture: 'delicate',
    growthPattern: 'Short-creeping patches — wiry rhizomes form loose colonies in humus',
    soriType: 'Marginal, false indusium — sori under rolled leaf margin segments along lobe tips',
    features: 'Distinctive horseshoe-shaped frond with black wiry stems. Very delicate appearance.'
  },
  {
    name: 'Bracken Fern',
    scientific: 'Pteridium aquilinum',
    regions: ['northeast', 'atlantic', 'pacific-northwest', 'canada', 'uk', 'europe', 'japan'],
    habitat: ['open', 'forest'],
    frondType: 'thrice',
    size: 'large',
    texture: 'leathery',
    growthPattern: 'Long-creeping, colonial — extensive horizontal rhizomes, widely spaced fronds',
    soriType: 'Marginal, continuous — naked sori along pinna edges, often hard to see',
    uniqueCharacters: [
      'Triangular fronds held more or less horizontally (one main frond per stem)',
      'Thrice-divided (tripinnate or more), very lacy; forms extensive colonies',
      'Naked sori along the pinna margin; indusium absent; sori often hard to see'
    ],
    features: 'Aggressive spreader, triangular fronds held horizontally. Forms extensive colonies. The sori are found along the margin of pinna. They are naked without indusium. It is not common to find sori.'
  },
  {
    name: 'Hay-scented Fern',
    scientific: 'Dennstaedtia punctilobula',
    regions: ['northeast', 'atlantic', 'canada'],
    habitat: ['forest', 'open'],
    frondType: 'bipinnatePinnatifid',
    frondTypeAlternates: ['thrice'],
    size: 'medium',
    texture: 'hairy',
    growthPattern: 'Long-creeping, colonial — aggressive mats from slender rhizomes',
    soriType: 'Marginal cup — small cup-like indusia on recurved segment margins',
    features: 'Forms dense colonies, smells like hay when crushed. Yellow-green color, fine hairs.'
  },
  {
    name: 'Ostrich Fern',
    scientific: 'Matteuccia struthiopteris',
    regions: ['northeast', 'atlantic', 'pacific-northwest', 'canada', 'japan'],
    habitat: ['stream', 'wetland'],
    frondType: 'twice',
    frondTypeAlternates: ['pinnatePinnatifid'],
    size: 'large',
    texture: 'delicate',
    growthPattern: 'Clump-forming (vase) — upright shuttlecock crown; may spread by rhizome in ideal sites',
    soriType: 'Separate fertile fronds — dense sporangia on persistent dark fertile fronds, sterile fronds lack blade sori',
    features: 'Tall vase-like clusters up to 6 feet. Separate brown fertile fronds in center persist through winter.'
  },
  {
    name: 'Walking Fern',
    scientific: 'Asplenium rhizophyllum',
    regions: ['northeast', 'atlantic', 'canada'],
    habitat: ['rock'],
    frondType: 'simple',
    size: 'small',
    texture: 'leathery',
    growthPattern: 'Creeping on rock — frond tips root; chain of rosettes along substrate',
    soriType: 'Linear along veins — oblong sori following veins on frond underside',
    uniqueCharacters: [
      'Fronds undivided (simple), long and tapering to a narrow tip',
      'Tip often roots where it touches rock or soil, forming new plants ("walking")',
      'Grows on rocks, especially limestone; small, leathery, dark green'
    ],
    features: 'Long tapering fronds that root at tips forming new plants. Grows on limestone rocks.'
  },
  {
    name: 'Sword Fern',
    scientific: 'Polystichum munitum',
    regions: ['pacific-northwest', 'canada'],
    habitat: ['forest'],
    frondType: 'once',
    size: 'large',
    texture: 'leathery',
    growthPattern: 'Clump-forming crown — short erect or ascending rhizome, shuttlecock silhouette',
    soriType: 'Round with peltate indusium — scattered on pinnule undersides',
    features: 'Evergreen, stiff upright fronds. Pinnae have pointed tips with small tooth. Most common fern in PNW forests.'
  },
  {
    name: 'Braun\'s Holly Fern',
    scientific: 'Polystichum braunii',
    regions: ['northeast', 'atlantic', 'pacific-northwest', 'canada', 'japan'],
    habitat: ['forest', 'rock'],
    frondType: 'twice',
    size: 'medium',
    texture: 'leathery',
    growthPattern: 'Clump-forming crown — evergreen rosette from short rhizome',
    soriType: 'Round with peltate indusium — on pinnules like other Polystichum',
    features: 'Evergreen with glossy fronds covered in golden-brown scales. Pinnules have bristle-tipped teeth.'
  },
  {
    name: 'Anderson\'s Sword Fern',
    scientific: 'Polystichum andersonii',
    regions: ['pacific-northwest', 'canada'],
    habitat: ['forest'],
    frondType: 'twice',
    size: 'large',
    texture: 'leathery',
    growthPattern: 'Short-creeping clump — slowly spreading crown in moist forest',
    soriType: 'Round with peltate indusium — on pinnules; bulblets sometimes present',
    features: 'Similar to Western Sword Fern but bipinnate. Produces bulblets on fronds. Found in moist forests.'
  },
  {
    name: 'Kruckeberg\'s Sword Fern',
    scientific: 'Polystichum kruckebergii',
    regions: ['pacific-northwest', 'canada'],
    habitat: ['rock'],
    frondType: 'once',
    size: 'small',
    texture: 'leathery',
    growthPattern: 'Tufted — small tight crowns on rock from short rhizome',
    soriType: 'Round with peltate indusium — small round sori on pinnules',
    features: 'Small evergreen fern of rocky habitats. Narrow fronds with spiny-toothed pinnae. Endemic to PNW.'
  },
  {
    name: 'Imbricate Sword Fern',
    scientific: 'Polystichum imbricans',
    regions: ['pacific-northwest', 'canada'],
    habitat: ['rock', 'forest'],
    frondType: 'once',
    size: 'small',
    texture: 'leathery',
    growthPattern: 'Tufted to short-creep — compact crowns, often on rocky slopes',
    soriType: 'Round with peltate indusium — on undersides of overlapping pinnae',
    features: 'Compact evergreen fern with overlapping pinnae. Drought tolerant, often on rocky slopes.'
  },
  {
    name: 'Sensitive Fern',
    scientific: 'Onoclea sensibilis',
    regions: ['northeast', 'atlantic', 'canada'],
    habitat: ['wetland', 'stream', 'forest'],
    frondType: 'pinnatifid',
    size: 'medium',
    texture: 'delicate',
    growthPattern: 'Long-creeping, colonial — loose patches in moist soil',
    soriType: 'Bead-like on fertile fronds — separate fertile fronds with globose sporangial segments',
    uniqueCharacters: [
      'Sterile fronds broad, triangular, pinnatifid (deeply lobed); die at first frost',
      'Separate fertile fronds with bead-like segments; persist through winter',
      'Often in wet or moist sites; lobes of sterile frond with wavy margins'
    ],
    features: 'Broad triangular fronds, dies at first frost. Separate bead-like fertile fronds persist through winter.'
  },
  {
    name: 'Royal Fern',
    scientific: 'Osmunda regalis',
    regions: ['northeast', 'atlantic', 'canada', 'uk', 'europe'],
    habitat: ['wetland', 'stream'],
    frondType: 'twice',
    size: 'large',
    texture: 'delicate',
    growthPattern: 'Clump-forming crown — large vase-shaped crown from short rhizome',
    soriType: 'Clustered at fertile pinna tips — naked sporangia on modified upper pinnae (tassel-like)',
    uniqueCharacters: [
      'Fertile pinnae at the tip of the frond only, tassel-like and brown when mature',
      'Tall, twice-divided (bipinnate) sterile foliage; can tolerate sun',
      'Typically in wet soil, stream edges, or swamps'
    ],
    features: 'Tall stately fern with distinctive tassel-like fertile pinnae at frond tips. Tolerates sun.'
  },
  {
    name: 'Interrupted Fern',
    scientific: 'Osmunda claytoniana',
    regions: ['northeast', 'atlantic', 'canada'],
    habitat: ['forest', 'wetland'],
    frondType: 'twice',
    frondTypeAlternates: ['pinnatePinnatifid'],
    size: 'large',
    texture: 'delicate',
    growthPattern: 'Clump-forming crown — large circular clumps, short rhizome',
    soriType: 'Naked clusters on fertile pinnae — fertile segments mid-blade, wither and leave gaps',
    uniqueCharacters: [
      'Fertile pinnae in the middle of the frond; wither and drop off, leaving a visible gap',
      'Twice-divided (bipinnate), large; sterile pinnae similar to cinnamon fern but no wool',
      'Often forms large circular clumps in moist woods'
    ],
    features: 'Fertile pinnae interrupt middle of frond, wither and fall off. Forms large circular clumps.'
  },
  {
    name: 'New York Fern',
    scientific: 'Thelypteris noveboracensis',
    regions: ['northeast', 'atlantic', 'canada'],
    habitat: ['forest', 'wetland'],
    frondType: 'twice',
    frondTypeAlternates: ['pinnatePinnatifid'],
    size: 'medium',
    texture: 'delicate',
    growthPattern: 'Long-creeping, colonial — slender rhizomes, scattered fronds',
    soriType: 'Round with kidney-shaped indusium — small round sori on pinnules',
    features: 'Distinctive tapering at both top and bottom of frond. Forms colonies, yellow-green color.'
  },
  {
    name: 'Netted Chain Fern',
    scientific: 'Woodwardia areolata',
    regions: ['northeast', 'canada'],
    habitat: ['wetland'],
    frondType: 'once',
    size: 'medium',
    texture: 'delicate',
    growthPattern: 'Short- to long-creeping, colonial — spreading patches in wet woods',
    soriType: 'Chain-like (catenulate) — elongated sori joined in rows between veins',
    features: 'Once-divided fronds in wet places. Net-like vein pattern. Often in swamps and wet woods.'
  },
  {
    name: 'Marginal Wood Fern',
    scientific: 'Dryopteris marginalis',
    regions: ['northeast', 'atlantic', 'canada'],
    habitat: ['forest', 'rock'],
    frondType: 'twice',
    size: 'medium',
    texture: 'leathery',
    growthPattern: 'Clump-forming crown — short erect rhizome, evergreen rosette',
    soriType: 'Round with kidney-shaped indusium — near margins of pinnules',
    features: 'Semi-evergreen with blue-green fronds. Sori at margins of pinnules. Common in rocky woods.'
  },
  {
    name: 'Marsh Fern',
    scientific: 'Thelypteris palustris',
    regions: ['northeast', 'atlantic', 'pacific-northwest', 'canada', 'uk', 'europe'],
    habitat: ['wetland', 'stream'],
    frondType: 'once',
    frondTypeAlternates: ['pinnatePinnatifid'],
    size: 'medium',
    texture: 'delicate',
    growthPattern: 'Long-creeping, colonial — forms patches in wet ground',
    soriType: 'Round with kidney-shaped indusium — on pinnules, marsh fern pattern',
    features: 'Narrow fronds with pinnae nearly perpendicular to rachis. Grows in very wet areas. The sori cover the underside of a pinna and cause the pinna to be cupped. Thelypteris palustris can be mistaken for Thelypteris noveboracensis and Coryphopteris simulata.'
  },
  {
    name: 'Ebony Spleenwort',
    scientific: 'Asplenium platyneuron',
    regions: ['northeast', 'atlantic', 'canada'],
    habitat: ['rock', 'forest'],
    frondType: 'once',
    size: 'small',
    texture: 'leathery',
    growthPattern: 'Short-creeping tufts — small crowns along cracks and walls',
    soriType: 'Linear along lateral veins — oblong, often angled, indusiate',
    features: 'Small evergreen fern with dark brown to black stems. Pinnae alternate along stem.'
  },
  {
    name: 'Maidenhair Spleenwort',
    scientific: 'Asplenium trichomanes',
    regions: ['northeast', 'atlantic', 'pacific-northwest', 'canada', 'uk', 'europe', 'iceland', 'japan'],
    habitat: ['rock'],
    frondType: 'once',
    size: 'small',
    texture: 'leathery',
    growthPattern: 'Tufted — dense cushions in rock crevices from short branched rhizome',
    soriType: 'Linear oblong — along veins on pinnules, one-sided indusium',
    features: 'Delicate evergreen with shiny black stems. Tiny round pinnae. Grows in rock crevices.'
  },
  {
    name: 'Common Polypody',
    scientific: 'Polypodium virginianum',
    regions: ['northeast', 'atlantic', 'canada'],
    habitat: ['rock', 'forest'],
    frondType: 'once',
    size: 'small',
    texture: 'leathery',
    growthPattern: 'Rock-creeping — long creeping rhizome on bark or stone',
    soriType: 'Round, naked — no indusium, sunken or flat round sori',
    uniqueCharacters: [
      'Once-pinnate, evergreen; small leathery fronds on rocks, logs, or stumps',
      'Pinnae deeply lobed; round sori in two rows on underside, no indusium',
      'Often on neutral to calcareous rock; drought tolerant'
    ],
    features: 'Evergreen, grows on rocks and stumps. Deeply lobed pinnae, leathery texture. Drought tolerant.'
  },
  {
    name: 'Spinulose Wood Fern',
    scientific: 'Dryopteris carthusiana',
    regions: ['northeast', 'atlantic', 'pacific-northwest', 'canada', 'uk', 'europe'],
    habitat: ['forest', 'wetland'],
    frondType: 'thrice',
    size: 'medium',
    texture: 'delicate',
    growthPattern: 'Clump-forming crown — short-creeping erect crown',
    soriType: 'Round with kidney-shaped indusium — on pinnule undersides',
    features: 'Lacy appearance with finely divided fronds. Semi-evergreen. Very common in moist woods.'
  },
  {
    name: 'Intermediate Wood Fern',
    scientific: 'Dryopteris intermedia',
    regions: ['northeast', 'atlantic', 'canada'],
    habitat: ['forest', 'rock'],
    frondType: 'thrice',
    size: 'medium',
    texture: 'delicate',
    growthPattern: 'Clump-forming to short-creep — upright crown, may clump widely',
    soriType: 'Round with kidney-shaped indusium — wood fern pattern',
    features: 'Similar to Spinulose but more evergreen. Lowest pinnule on bottom pinnae longest.'
  },
  {
    name: 'Long Beech Fern',
    scientific: 'Phegopteris connectilis',
    regions: ['northeast', 'atlantic', 'pacific-northwest', 'canada', 'uk', 'europe', 'iceland', 'japan'],
    habitat: ['forest', 'rock'],
    frondType: 'pinnatifid',
    size: 'small',
    texture: 'delicate',
    growthPattern: 'Long-creeping, colonial — slender rhizomes, beech-fern mats',
    soriType: 'Round — small round sori near vein endings, indusiate',
    features: 'Triangular fronds with bottom pinnae pointing downward. Grows in cool, moist woods.'
  },
  {
    name: 'Broad Beech Fern',
    scientific: 'Phegopteris hexagonoptera',
    regions: ['northeast', 'atlantic', 'canada'],
    habitat: ['forest'],
    frondType: 'pinnatifid',
    size: 'medium',
    texture: 'delicate',
    growthPattern: 'Long-creeping, colonial — broad-triangle fronds from creeping rhizome',
    soriType: 'Round — on pinnules, broad beech-fern',
    features: 'Broadly triangular fronds held horizontally. Bottom pinnae very large. Forms colonies.'
  },
  {
    name: 'Oak Fern',
    scientific: 'Gymnocarpium dryopteris',
    regions: ['northeast', 'atlantic', 'pacific-northwest', 'canada', 'uk', 'europe', 'iceland', 'japan'],
    habitat: ['forest', 'rock'],
    frondType: 'twice',
    size: 'small',
    texture: 'delicate',
    growthPattern: 'Long-creeping, colonial — triangular fronds from widely creeping rhizome',
    soriType: 'Round — small round sori at vein tips, thin indusium',
    features: 'Delicate triangular fronds in three sections. Forms extensive colonies in cool woods.'
  },
  {
    name: 'Bulblet Fern',
    scientific: 'Cystopteris bulbifera',
    regions: ['northeast', 'atlantic', 'canada'],
    habitat: ['rock', 'stream'],
    frondType: 'twice',
    size: 'medium',
    texture: 'delicate',
    growthPattern: 'Short-creeping clusters — bulblets aid spread along moist rock',
    soriType: 'Round — small sori with hood-like indusium',
    features: 'Long narrow fronds with tiny bulblets underneath. Grows on moist limestone cliffs.'
  },
  {
    name: 'Fragile Fern',
    scientific: 'Cystopteris fragilis',
    regions: ['northeast', 'atlantic', 'pacific-northwest', 'canada', 'uk', 'europe', 'iceland', 'japan'],
    habitat: ['rock'],
    frondType: 'twice',
    size: 'small',
    texture: 'delicate',
    growthPattern: 'Tufted to short-creep — small crowns, cracks and talus',
    soriType: 'Round — bladder-fern round sori with hood indusium',
    features: 'Very delicate, brittle fronds. Grows in rock crevices, especially limestone.'
  },
  {
    name: 'Silvery Glade Fern',
    scientific: 'Deparia acrostichoides',
    regions: ['northeast', 'atlantic', 'canada'],
    habitat: ['forest', 'stream'],
    frondType: 'once',
    frondTypeAlternates: ['pinnatePinnatifid'],
    size: 'medium',
    texture: 'delicate',
    growthPattern: 'Long-creeping, colonial — silvery fiddleheads from creeping rhizome',
    soriType: 'Linear along veins — silvery sori, indusiate along costae or veins',
    features: 'Silvery appearance from indusial covering on sori. Prefers rich, moist soil.'
  },
  {
    name: 'Goldie\'s Fern',
    scientific: 'Dryopteris goldiana',
    regions: ['northeast', 'atlantic', 'canada'],
    habitat: ['forest'],
    frondType: 'twice',
    frondTypeAlternates: ['pinnatePinnatifid'],
    size: 'large',
    texture: 'leathery',
    growthPattern: 'Clump-forming crown — large rosette from short rhizome',
    soriType: 'Round with kidney-shaped indusium — large wood fern sori',
    features: 'Large impressive fern up to 4 feet. Broadest near middle. Rich moist woods.'
  },
  {
    name: 'Crested Wood Fern',
    scientific: 'Dryopteris cristata',
    regions: ['northeast', 'atlantic', 'canada', 'uk', 'europe'],
    habitat: ['wetland', 'forest'],
    frondType: 'twice',
    frondTypeAlternates: ['pinnatePinnatifid'],
    size: 'medium',
    texture: 'leathery',
    growthPattern: 'Clump-forming to short-creep — wetland crowns, may form patches',
    soriType: 'Round with kidney-shaped indusium — fertile tip often with crested sporangia',
    features: 'Fertile fronds narrow and upright, sterile fronds shorter and spreading. Wet woods and swamps.'
  },
  {
    name: 'Clinton\'s Wood Fern',
    scientific: 'Dryopteris clintoniana',
    regions: ['northeast', 'atlantic', 'canada'],
    habitat: ['wetland', 'forest'],
    frondType: 'twice',
    frondTypeAlternates: ['pinnatePinnatifid'],
    size: 'large',
    texture: 'leathery',
    growthPattern: 'Clump-forming crown — hybrid complex habit like wood ferns',
    soriType: 'Round with kidney-shaped indusium — hybrid-type wood fern',
    features: 'Hybrid between Crested and Goldie\'s fern. Larger than Crested, grows in wet areas.'
  },
  {
    name: 'Purple-stemmed Cliff Brake',
    scientific: 'Pellaea atropurpurea',
    regions: ['northeast', 'atlantic', 'canada'],
    habitat: ['rock'],
    frondType: 'once',
    size: 'small',
    texture: 'leathery',
    growthPattern: 'Short-creeping tufts — rock and cliff clusters',
    soriType: 'Linear along veins — sori along segment midribs, false indusium from reflexed margin',
    features: 'Blue-green fronds with dark purple stems. Grows on dry limestone cliffs and rocks.'
  },
  {
    name: 'Rock Cap Fern',
    scientific: 'Polypodium appalachianum',
    regions: ['northeast', 'atlantic', 'canada'],
    habitat: ['rock'],
    frondType: 'once',
    size: 'small',
    texture: 'leathery',
    growthPattern: 'Rock-creeping — mat-forming rhizome on rock',
    soriType: 'Round, naked — like polypodies, no indusium',
    uniqueCharacters: [
      'Once-pinnate, evergreen; small leathery fronds on rock, especially acidic (e.g. sandstone)',
      'Very similar to Common Polypody; best told by substrate and range (e.g. Appalachian region)',
      'Round sori in two rows on underside, no indusium; pinnae often with pointed tips'
    ],
    features: 'Evergreen, grows on acidic rocks. Similar to Common Polypody but prefers acidic substrates.'
  },
  {
    name: 'Rattlesnake Fern',
    scientific: 'Botrypus virginianus',
    regions: ['northeast', 'atlantic', 'pacific-northwest', 'canada', 'japan'],
    habitat: ['forest', 'open'],
    frondType: 'thrice',
    size: 'small',
    texture: 'delicate',
    growthPattern: 'Subterranean tuber-like stem — solitary or few fronds from buried stem',
    soriType: 'Sporangia on fertile spike — grape-fern fertile branch bears sporangia, not blade sori',
    features: 'Single broadly triangular sterile frond with separate fertile spike. Related to grape ferns.'
  },
  {
    name: 'Cut-leaved Grape Fern',
    scientific: 'Sceptridium dissectum',
    regions: ['northeast', 'atlantic', 'canada'],
    habitat: ['forest', 'open'],
    frondType: 'thrice',
    size: 'small',
    texture: 'leathery',
    growthPattern: 'Short rhizome, scattered — grape-fern habit, fronds from underground stem',
    soriType: 'Sporangia on fertile spike — dissected sterile blade; fertile spike with sporangia',
    features: 'Bronze-green fronds appear in autumn, persist through winter. Separate fertile spike.'
  },
  {
    name: 'Northern Lady Fern',
    scientific: 'Athyrium angustum',
    regions: ['northeast', 'atlantic', 'pacific-northwest', 'canada', 'japan'],
    habitat: ['forest', 'wetland'],
    frondType: 'twice',
    size: 'medium',
    texture: 'delicate',
    growthPattern: 'Clump-forming crown — similar to lady fern, upright cluster',
    soriType: 'Curved linear — like lady fern along vein endings',
    features: 'Similar to Lady Fern but more northern. Lighter green, more upright growth.'
  },
  {
    name: 'Hart\'s-tongue Fern',
    scientific: 'Asplenium scolopendrium',
    regions: ['uk', 'europe'],
    habitat: ['rock', 'forest'],
    frondType: 'simple',
    size: 'medium',
    texture: 'leathery',
    growthPattern: 'Short-creeping rosettes — tongue fronds in tufts along basic rock',
    soriType: 'Linear oblong — on one side of veins, indusiate',
    features: 'Distinctive undivided strap-like fronds with wavy edges. Evergreen, glossy bright green. Prefers limestone.'
  },
  {
    name: 'Male Fern',
    scientific: 'Dryopteris filix-mas',
    regions: ['northeast', 'pacific-northwest', 'canada', 'uk', 'europe', 'iceland', 'japan'],
    habitat: ['forest', 'rock'],
    frondType: 'twice',
    size: 'large',
    texture: 'leathery',
    growthPattern: 'Clump-forming crown — classic male-fern shuttlecock from short rhizome',
    soriType: 'Round with kidney-shaped indusium — classic male-fern sori',
    features: 'Robust semi-evergreen fern with golden-brown scales on stems. Very common in woodlands. Fronds arch gracefully.'
  },
  {
    name: 'Adder\'s Tongue',
    scientific: 'Ophioglossum vulgatum',
    regions: ['uk', 'europe'],
    habitat: ['open', 'wetland'],
    frondType: 'simple',
    size: 'small',
    texture: 'delicate',
    growthPattern: 'Small rosette — short underground stem, few fronds per year',
    soriType: 'Sporangia on separate fertile spike — simple blade; spike bears sporangia',
    features: 'Small fern with a single simple sterile blade and separate fertile spike bearing sporangia. Grassland, meadows, and damp places in the British Isles.'
  },
  {
    name: 'Small Adder\'s Tongue',
    scientific: 'Ophioglossum azoricum',
    regions: ['uk', 'europe'],
    habitat: ['wetland', 'open'],
    frondType: 'simple',
    size: 'small',
    texture: 'delicate',
    growthPattern: 'Small rosette — tiny plants in short turf',
    soriType: 'Sporangia on fertile spike — tiny adders-tongue spike',
    features: 'Tiny; very rare in the British Isles (e.g. western Ireland, Scilly). Damp short turf and mossy ground.'
  },
  {
    name: 'Least Adder\'s Tongue',
    scientific: 'Ophioglossum lusitanicum',
    regions: ['uk', 'europe'],
    habitat: ['wetland', 'open'],
    frondType: 'simple',
    size: 'small',
    texture: 'delicate',
    growthPattern: 'Small rosette — minute seasonal shoots from short stem',
    soriType: 'Sporangia on fertile spike — minute fertile segment',
    features: 'Minute; rare in southwest England and Wales. Seasonally wet, often bare ground on heaths.'
  },
  {
    name: 'Rustyback',
    scientific: 'Asplenium ceterach',
    regions: ['uk', 'europe'],
    habitat: ['rock'],
    frondType: 'pinnatifid',
    size: 'small',
    texture: 'leathery',
    growthPattern: 'Tufted mats — short-creeping on mortar and limestone',
    soriType: 'Linear along veins — rusty-backed sori, indusiate',
    features: 'Gray-green pinnatifid fronds; underside turns rusty brown. Walls, mortar, and limestone rocks.'
  },
  {
    name: 'Holly Fern',
    scientific: 'Polystichum lonchitis',
    regions: ['uk', 'europe', 'iceland', 'japan'],
    habitat: ['rock', 'forest'],
    frondType: 'once',
    size: 'medium',
    texture: 'leathery',
    growthPattern: 'Clump-forming crown — stiff rosette, short erect rhizome',
    soriType: 'Round with peltate indusium — holly fern pattern',
    features: 'Evergreen; stiff dark fronds with spine-tipped pinnae. Montane rocks and ledges in Scotland and north.'
  },
  {
    name: 'Green Spleenwort',
    scientific: 'Asplenium viride',
    regions: ['uk', 'europe', 'iceland'],
    habitat: ['rock'],
    frondType: 'once',
    size: 'small',
    texture: 'leathery',
    growthPattern: 'Tufted — bright green rosettes in basic rock crevices',
    soriType: 'Linear oblong — along veins on pinnae',
    features: 'Bright green pinnae on dark stems. Basic rocks, montane; Scottish Highlands and north Wales.'
  },
  {
    name: 'Sea Spleenwort',
    scientific: 'Asplenium marinum',
    regions: ['uk', 'europe'],
    habitat: ['rock'],
    frondType: 'once',
    size: 'small',
    texture: 'leathery',
    growthPattern: 'Tufted to short-creep — coastal rock and wall clusters',
    soriType: 'Linear — along veins, sea spleenwort',
    features: 'Thick leathery fronds; tolerates sea spray. Coastal rocks, crevices, and walls.'
  },
  {
    name: 'Moonwort',
    scientific: 'Botrychium lunaria',
    regions: ['uk', 'europe', 'iceland'],
    habitat: ['open', 'forest'],
    frondType: 'simple',
    size: 'small',
    texture: 'delicate',
    growthPattern: 'Small rosette — single frond pair from subterranean gametophyte-linked stem',
    soriType: 'Sporangia on fertile segment — moonwort sporangia on branched fertile part',
    features: 'Small sterile fan-shaped blade and erect fertile segment with grape-like sporangia. Unimproved grassland, uplands; widespread but local.'
  },
  {
    name: 'Hard Fern',
    scientific: 'Struthiopteris spicant',
    regions: ['uk', 'europe', 'iceland'],
    habitat: ['forest'],
    frondType: 'once',
    size: 'medium',
    texture: 'leathery',
    growthPattern: 'Dimorphic rosettes — short-creeping, sterile mats with erect fertile shoots',
    soriType: 'Linear on fertile fronds — separate erect fertile fronds with continuous sori; sterile pinnae lack typical round sori',
    features: 'Dimorphic: flat dark sterile fronds and erect fertile fronds with narrow segments. Acid woodland and moorland; also known as Blechnum spicant.'
  },
  {
    name: 'Southern Polypody',
    scientific: 'Polypodium cambricum',
    regions: ['uk', 'europe'],
    habitat: ['rock', 'forest'],
    frondType: 'once',
    size: 'small',
    texture: 'leathery',
    growthPattern: 'Creeping on rock and bark — long rhizome, spaced fronds',
    soriType: 'Round, naked — polypody sori without indusium',
    features: 'Evergreen polypody; often on rocks and trees. Mainly western and southern Britain and Ireland.'
  },
  {
    name: 'Intermediate Polypody',
    scientific: 'Polypodium interjectum',
    regions: ['uk', 'europe'],
    habitat: ['rock', 'forest'],
    frondType: 'once',
    size: 'small',
    texture: 'leathery',
    growthPattern: 'Creeping — mat-forming rhizome on walls and trees',
    soriType: 'Round, naked — sunken round sori',
    features: 'Hybrid-derived aggregate member; evergreen on rocks, walls, and bark. Widespread in the British Isles.'
  },
  {
    name: 'Polypody',
    scientific: 'Polypodium vulgare',
    regions: ['uk', 'europe'],
    habitat: ['rock', 'forest'],
    frondType: 'once',
    size: 'small',
    texture: 'leathery',
    growthPattern: 'Creeping — long-creeping evergreen rhizome, colonial on substrate',
    soriType: 'Round, naked — common polypody pattern',
    features: 'Common evergreen polypody on rocks, walls, and tree trunks. The typical Polypodium of the British Isles (distinct from North American P. virginianum).'
  },
  {
    name: 'Killarney Fern',
    scientific: 'Vandenboschia speciosa',
    regions: ['uk', 'europe'],
    habitat: ['wetland', 'rock'],
    frondType: 'twice',
    size: 'medium',
    texture: 'delicate',
    growthPattern: 'Creeping mat — thin rhizome in deep shade on wet rock',
    soriType: 'Tubular involucre — filmy fern sporangia often in fused cup or tube',
    features: 'Rare filmy fern; translucent fronds. Deeply shaded humid rock crevices and gorges, mainly western Ireland and Britain.'
  },
  {
    name: 'Tunbridge Filmy-fern',
    scientific: 'Hymenophyllum tunbridgense',
    regions: ['uk', 'europe'],
    habitat: ['rock', 'forest'],
    frondType: 'twice',
    size: 'small',
    texture: 'delicate',
    growthPattern: 'Creeping mat — filmy fronds from thread-like rhizome on wet rock',
    soriType: 'Marginal or immersed — filmy fern; sporangia in marginal or enclosed structures',
    features: 'One cell thick; requires constant moisture. Shaded wet rocks and banks, mainly western Britain and Ireland. Epithet often spelled tunbridgense (from Tunbridge Wells); synonym H. tunbrigense in some checklists.'
  },
  {
    name: 'Wilson\'s Filmy-fern',
    scientific: 'Hymenophyllum wilsonii',
    regions: ['uk', 'europe'],
    habitat: ['rock', 'forest'],
    frondType: 'twice',
    size: 'small',
    texture: 'delicate',
    growthPattern: 'Creeping mat — similar filmy habit on damp rock',
    soriType: 'Marginal or immersed — similar filmy-fern habit',
    features: 'Similar to Tunbridge; on damp shaded rocks, especially in the west.'
  },
  {
    name: 'Forked Spleenwort',
    scientific: 'Asplenium septentrionale',
    regions: ['uk', 'europe'],
    habitat: ['rock'],
    frondType: 'once',
    size: 'small',
    texture: 'leathery',
    growthPattern: 'Tufted — forked fronds in basic rock crevices',
    soriType: 'Linear along veins — forked spleenwort',
    features: 'Forked pinnae; basic rock crevices. Local in Scotland, north Wales, and northern England.'
  },
  {
    name: 'Wall-rue',
    scientific: 'Asplenium ruta-muraria',
    regions: ['uk', 'europe'],
    habitat: ['rock'],
    frondType: 'pinnatifid',
    size: 'small',
    texture: 'leathery',
    growthPattern: 'Tufted cushions — wall and mortar mats from short rhizome',
    soriType: 'Linear oblong — along veins, wall-rue',
    features: 'Small blue-green pinnatifid fronds. Mortar, old walls, and limestone.'
  },
  {
    name: 'Maidenhair Fern (Southern)',
    scientific: 'Adiantum capillus-veneris',
    regions: ['uk', 'europe'],
    habitat: ['rock', 'stream'],
    frondType: 'twice',
    size: 'medium',
    texture: 'delicate',
    growthPattern: 'Short-creeping patches — black stems, loose colonies in lime',
    soriType: 'Marginal, false indusium — maidenhair sori under reflexed margins',
    features: 'Fan-shaped leaflets on black stalks; needs humid lime-rich or coastal sites. Southwest England, Ireland, Wales; not the North American A. pedatum.'
  },
  {
    name: 'Jersey Fern',
    scientific: 'Anogramma leptophylla',
    regions: ['uk'],
    habitat: ['rock'],
    frondType: 'twice',
    size: 'small',
    texture: 'delicate',
    growthPattern: 'Tiny tufts — short rhizome, scattered delicate plants',
    soriType: 'Linear along veins — tiny sori following veins',
    features: 'Very rare; tiny delicate fern. Sheltered rocky places; mainly Channel Islands and a few mainland sites.'
  },
  {
    name: 'Alpine Woodsia',
    scientific: 'Woodsia alpina',
    regions: ['uk', 'europe', 'japan'],
    habitat: ['rock'],
    frondType: 'twice',
    size: 'small',
    texture: 'delicate',
    growthPattern: 'Tufted — dense small crowns in montane crevices',
    soriType: 'Round with hood-like indusium — Woodsia cup under indusium',
    features: 'Small tufted fern of montane basic rock crevices. Scottish Highlands.'
  },
  {
    name: 'Oblong Woodsia',
    scientific: 'Woodsia ilvensis',
    regions: ['uk', 'europe'],
    habitat: ['rock'],
    frondType: 'twice',
    size: 'small',
    texture: 'delicate',
    growthPattern: 'Tufted — rusty-scaly crowns, short rhizome on rock',
    soriType: 'Round with hood-like indusium — hairy woodsia',
    features: 'Rusty-hairy stipes; rocks and cliffs. Northern and western Britain, local.'
  },
  {
    name: 'Lanceolate Spleenwort',
    scientific: 'Asplenium obovatum subsp. lanceolatum',
    regions: ['uk', 'europe'],
    habitat: ['rock'],
    frondType: 'once',
    size: 'small',
    texture: 'leathery',
    growthPattern: 'Tufted — coastal rock clusters',
    soriType: 'Linear along veins — coastal spleenwort',
    features: 'Coastal rocks and walls; southwest England, Wales, Ireland, Isles of Scilly.'
  },
  {
    name: 'Black Spleenwort',
    scientific: 'Asplenium adiantum-nigrum',
    regions: ['uk', 'europe'],
    habitat: ['rock', 'forest'],
    frondType: 'twice',
    size: 'medium',
    texture: 'leathery',
    growthPattern: 'Short-creeping clumps — rosettes spreading on basic ground',
    soriType: 'Linear along veins — black spleenwort pattern',
    features: 'Dark stalks, triangular blade; basic rocks, walls, and woodland. Widespread in the British Isles.'
  },
  {
    name: 'Rigid Buckler-fern',
    scientific: 'Dryopteris submontana',
    regions: ['uk', 'europe'],
    habitat: ['rock', 'forest'],
    frondType: 'twice',
    size: 'medium',
    texture: 'leathery',
    growthPattern: 'Clump-forming crown — limestone male-fern complex habit',
    soriType: 'Round with kidney-shaped indusium — rigid buckler',
    features: 'Compact evergreen; limestone rocks and scree. North Wales, northern England, Scotland.'
  },
  {
    name: 'Mountain Male-fern',
    scientific: 'Dryopteris oreades',
    regions: ['uk', 'europe'],
    habitat: ['rock', 'forest'],
    frondType: 'twice',
    size: 'medium',
    texture: 'leathery',
    growthPattern: 'Clump-forming crown — montane rosettes, short rhizome',
    soriType: 'Round with kidney-shaped indusium — mountain male-fern',
    features: 'Montane rocky habitats; similar to other male-ferns. Scottish Highlands and north.'
  },
  {
    name: 'Golden Scaly Male-fern',
    scientific: 'Dryopteris affinis',
    regions: ['uk', 'europe'],
    habitat: ['forest', 'stream'],
    frondType: 'twice',
    frondTypeAlternates: ['pinnatePinnatifid'],
    size: 'large',
    texture: 'leathery',
    growthPattern: 'Clump-forming crown — large scaly shuttlecock clumps',
    soriType: 'Round with kidney-shaped indusium — golden-scaled male-fern',
    features: 'Large evergreen with golden scales on stipe; wet woods and stream sides. Widespread in the British Isles.'
  },
  {
    name: 'Borrer\'s Scaly Male-fern',
    scientific: 'Dryopteris borreri',
    regions: ['uk', 'europe'],
    habitat: ['forest'],
    frondType: 'twice',
    size: 'large',
    texture: 'leathery',
    growthPattern: 'Clump-forming crown — woodland rosette, short rhizome',
    soriType: 'Round with kidney-shaped indusium — scaly male-fern complex',
    features: 'Part of the Dryopteris affinis complex; woodland and shady places.'
  },
  {
    name: 'Narrow Scaly Male-fern',
    scientific: 'Dryopteris cambrensis',
    regions: ['uk'],
    habitat: ['forest', 'rock'],
    frondType: 'twice',
    size: 'medium',
    texture: 'leathery',
    growthPattern: 'Clump-forming crown — Scottish aggregate, tight crowns',
    soriType: 'Round with kidney-shaped indusium — narrow scaly male-fern',
    features: 'Scottish endemic aggregate taxon; rocky woods and montane areas.'
  },
  {
    name: 'Alpine Lady-fern',
    scientific: 'Athyrium distentifolium',
    regions: ['uk', 'europe', 'iceland'],
    habitat: ['rock', 'forest'],
    frondType: 'twice',
    size: 'medium',
    texture: 'delicate',
    growthPattern: 'Clump-forming crown — alpine lady-fern tufts',
    soriType: 'Curved linear — alpine lady-fern like Athyrium',
    features: 'Montane lady-fern of cool rocky places and high ground. Scottish Highlands (also recorded as Pseudathyrium distentifolium).'
  },
  {
    name: 'Flexile Lady-fern',
    scientific: 'Athyrium distentifolium var. flexile',
    regions: ['uk'],
    habitat: ['rock', 'forest'],
    frondType: 'twice',
    size: 'medium',
    texture: 'delicate',
    growthPattern: 'Clump-forming crown — arching-frond variety, montane',
    soriType: 'Curved linear — same genus pattern',
    features: 'Variety of alpine lady-fern with more arching fronds; montane rocks and ledges, mainly Scotland.'
  },
  {
    name: 'Lemon-scented Fern',
    scientific: 'Oreopteris limbosperma',
    regions: ['uk', 'europe'],
    habitat: ['forest', 'wetland'],
    frondType: 'twice',
    frondTypeAlternates: ['pinnatePinnatifid'],
    size: 'medium',
    texture: 'delicate',
    growthPattern: 'Clump-forming to tussock — lemon-scented upright crowns',
    soriType: 'Round with kidney-shaped indusium — lemon-scented fern',
    features: 'Smells of lemon when crushed; upland moors, woods, and acidic soils. Widespread in Britain and Ireland.'
  },
  {
    name: 'Soft Shield-fern',
    scientific: 'Polystichum setiferum',
    regions: ['uk', 'europe'],
    habitat: ['forest', 'rock'],
    frondType: 'twice',
    size: 'medium',
    texture: 'leathery',
    growthPattern: 'Clump-forming crown — soft shield rosette, short rhizome',
    soriType: 'Round with peltate indusium — soft shield-fern',
    features: 'Common evergreen with finely divided soft pinnae. Hedges, woods, and rocky banks.'
  },
  {
    name: 'Hard Shield-fern',
    scientific: 'Polystichum aculeatum',
    regions: ['uk', 'europe'],
    habitat: ['forest', 'rock'],
    frondType: 'twice',
    size: 'medium',
    texture: 'leathery',
    growthPattern: 'Clump-forming crown — stiff rosette from short erect rhizome',
    soriType: 'Round with peltate indusium — hard shield-fern',
    features: 'Stiffer than soft shield-fern; spine-tipped pinnae. Woods, rocks, and walls.'
  },
  {
    name: 'Diaphanous Bladder-fern',
    scientific: 'Cystopteris diaphana',
    regions: ['uk', 'europe'],
    habitat: ['rock'],
    frondType: 'twice',
    size: 'small',
    texture: 'delicate',
    growthPattern: 'Tufted — small fragile crowns, montane/western',
    soriType: 'Round — bladder-fern hood indusium',
    features: 'Similar to brittle bladder-fern; montane and western oceanic sites.'
  },
  {
    name: 'Dickie\'s Bladder-fern',
    scientific: 'Cystopteris dickieana',
    regions: ['uk'],
    habitat: ['rock'],
    frondType: 'twice',
    size: 'small',
    texture: 'delicate',
    growthPattern: 'Tufted — local coastal and basic-rock clusters',
    soriType: 'Round — bladder-fern',
    features: 'Coastal and basic rocks; northeast Scotland and Orkney, local elsewhere.'
  },
  {
    name: 'Pinewood Bracken',
    scientific: 'Pteridium pinetorum',
    regions: ['uk', 'europe'],
    habitat: ['forest'],
    frondType: 'thrice',
    size: 'large',
    texture: 'leathery',
    growthPattern: 'Long-creeping, colonial — like bracken, wide rhizome systems',
    soriType: 'Marginal, naked — like bracken along pinna margins',
    features: 'Often treated as part of or closely related to P. aquilinum (e.g. subsp. pinetorum or regional segregate); typical in pinewoods and open woodland in Britain, Ireland, and parts of Europe.'
  },
  {
    name: 'Limestone Fern',
    scientific: 'Gymnocarpium robertianum',
    regions: ['uk', 'europe'],
    habitat: ['rock'],
    frondType: 'twice',
    size: 'small',
    texture: 'delicate',
    growthPattern: 'Short-creep to tufted — limestone pavements, small crowns',
    soriType: 'Round — small at vein endings',
    features: 'Delicate triangular fronds; limestone pavements and basic rocks. North and west Britain, local.'
  },
  {
    name: 'Parsley Fern',
    scientific: 'Cryptogramma crispa',
    regions: ['uk', 'europe'],
    habitat: ['rock'],
    frondType: 'twice',
    size: 'small',
    texture: 'delicate',
    growthPattern: 'Tufted rosettes — parsley sterile fronds in dense mats',
    soriType: 'Round on sterile fronds — fertile fronds narrow with linear sporangia along segments',
    features: 'Sterile fronds parsley-like, fertile taller and narrow. Montane rocks and scree.'
  },
  {
    name: 'Mountain Bladder-fern',
    scientific: 'Cystopteris montana',
    regions: ['uk', 'europe'],
    habitat: ['rock'],
    frondType: 'twice',
    size: 'small',
    texture: 'delicate',
    growthPattern: 'Tufted — alpine bladder-fern clusters',
    soriType: 'Round — alpine bladder-fern',
    features: 'Montane rock crevices; Scottish Highlands and rare elsewhere.'
  },
  {
    name: 'Irish Spleenwort',
    scientific: 'Asplenium onopteris',
    regions: ['uk', 'europe'],
    habitat: ['rock'],
    frondType: 'once',
    size: 'small',
    texture: 'leathery',
    growthPattern: 'Tufted — Irish spleenwort habit in rock',
    soriType: 'Linear along veins — Irish spleenwort',
    features: 'Similar to maidenhair spleenwort; basic rocks. Ireland, western Britain, local.'
  },
  {
    name: 'Hay-scented Buckler-fern',
    scientific: 'Dryopteris aemula',
    regions: ['uk', 'europe'],
    habitat: ['forest', 'wetland'],
    frondType: 'twice',
    size: 'medium',
    texture: 'delicate',
    growthPattern: 'Clump-forming crown — hay-scented relative habit, woodland clump',
    soriType: 'Round with kidney-shaped indusium — hay-scented relative',
    features: 'Hay scent when crushed; moist Atlantic woodland. West Britain and Ireland.'
  },
  {
    name: 'Northern Buckler-fern',
    scientific: 'Dryopteris expansa',
    regions: ['uk', 'europe', 'iceland', 'japan'],
    habitat: ['forest', 'wetland'],
    frondType: 'twice',
    size: 'medium',
    texture: 'delicate',
    growthPattern: 'Short-creeping clump — spreading wood fern rosettes',
    soriType: 'Round with kidney-shaped indusium — spreading wood fern',
    features: 'Moist woods, stream sides, and uplands; northern and western British Isles.'
  },
  {
    name: 'Broad Buckler-fern',
    scientific: 'Dryopteris dilatata',
    regions: ['uk', 'europe'],
    habitat: ['forest', 'wetland'],
    frondType: 'twice',
    size: 'medium',
    texture: 'delicate',
    growthPattern: 'Clump-forming crown — broad buckler shuttlecock',
    soriType: 'Round with kidney-shaped indusium — broad buckler',
    features: 'Common in damp acid woodland and moorland edges; very widespread in the British Isles.'
  },
  {
    name: 'Soft Tree Fern (Kātote)',
    scientific: 'Cyathea smithii',
    regions: ['new-zealand'],
    habitat: ['forest'],
    frondType: 'twice',
    size: 'large',
    texture: 'leathery',
    growthPattern: 'Arborescent — trunk-like stem, crown of large fronds aloft',
    soriType: 'Round on pinnules with indusium — tree fern sori, often cup- or scale-covered',
    features: 'New Zealand tree fern. Also known as Kātote. Large fern with trunk; soft fronds.'
  },
  {
    name: 'Kidney Fern',
    scientific: 'Trichomanes reniforme',
    regions: ['new-zealand'],
    habitat: ['wetland', 'rock', 'forest'],
    frondType: 'simple',
    size: 'small',
    texture: 'delicate',
    growthPattern: 'Creeping mat — thread-like rhizome, kidney fronds on wet banks',
    soriType: 'Tubular involucre — sporangia in urn-shaped indusium on frond',
    uniqueCharacters: [
      'Sterile fronds undivided—rounded to kidney-shaped blades with entire margins',
      'Thin, translucent filmy texture (Hymenophyllaceae); needs constant moisture',
      'Creeping rhizome; often on wet rock faces, stream banks, and dripping banks'
    ],
    features: 'Endemic to New Zealand. Entire, undivided sterile fronds; grows in deeply shaded, constantly moist sites. Sometimes placed in Cardiomanes in modern classifications.'
  },
  {
    name: 'Soft Tree Fern (Tasmanian)',
    scientific: 'Dicksonia antarctica',
    regions: ['australia', 'tasmania'],
    habitat: ['forest', 'wetland'],
    frondType: 'twice',
    size: 'large',
    texture: 'leathery',
    growthPattern: 'Arborescent — thick trunk of rhizome/root mantle, crown aloft',
    soriType: 'Marginal or near-marginal — often in cup-like structures on pinnule edges (Dicksonia-type)',
    uniqueCharacters: [
      'Trunk often thick and covered in persistent roots and old stipe bases (fibrous “skirt”)',
      'Crown of very large arching fronds; stipes densely hairy or woolly when young',
      'Sori in marginal cups on reduced fertile pinnules (no indusia like many Cyathea)'
    ],
    features: 'Common tree fern of cool-temperate rainforest, gullies, and wet sclerophyll in Tasmania, Victoria, and New South Wales. Often the default “tree fern” of parks and gardens in southern Australia.'
  },
  {
    name: 'Rough Tree Fern',
    scientific: 'Cyathea australis',
    regions: ['australia'],
    habitat: ['forest'],
    frondType: 'twice',
    size: 'large',
    texture: 'leathery',
    growthPattern: 'Arborescent — rough tree fern trunk with canopy crown',
    soriType: 'Round on pinnules with indusium — typical Cyathea soral cover',
    uniqueCharacters: [
      'Trunk usually tall, slender, with rough persistent stipe bases (rougher than many Dicksonia trunks)',
      'Fronds large; sori on pinnules, typically with cup- or hood-like indusia',
      'Often grows with Dicksonia antarctica; rougher trunk and different soral detail help separate them'
    ],
    features: 'Widespread in eastern Australian forests from Queensland through New South Wales and Victoria. Frequently planted; sometimes placed in Alsophila in modern classifications.'
  },
  {
    name: 'Lacy Tree Fern',
    scientific: 'Cyathea cooperi',
    regions: ['australia'],
    habitat: ['forest'],
    frondType: 'twice',
    size: 'large',
    texture: 'delicate',
    growthPattern: 'Arborescent — slender trunk, lacy crown (often cultivated)',
    soriType: 'Round on pinnules with indusium — lacy tree fern',
    uniqueCharacters: [
      'Very finely divided, “lacy” fronds compared to rough tree fern',
      'Trunk often relatively smooth with neat circular leaf scars; fronds may be crown-forming',
      'Popular ornamental; naturalized in some regions outside native range'
    ],
    features: 'Subtropical to warm-temperate eastern Australia (e.g. Queensland, New South Wales). Often sold as Australian tree fern. Also treated as Sphaeropteris cooperi in some modern systems.'
  },
  {
    name: 'Prickly Tree Fern',
    scientific: 'Cyathea leichhardtiana',
    regions: ['australia'],
    habitat: ['forest'],
    frondType: 'twice',
    size: 'large',
    texture: 'leathery',
    growthPattern: 'Arborescent — prickly tree fern trunk and crown',
    soriType: 'Round on pinnules with indusium — prickly tree fern',
    uniqueCharacters: [
      'Stipes and rachises with noticeable prickles or spines',
      'Large crown fronds; prefers moist gullies and rainforest margins in eastern Australia'
    ],
    features: 'Eastern Australian rainforest tree fern, overlapping in range with other Cyathea and Dicksonia; armature on the stipe is a good field clue.'
  },
  {
    name: 'Bristly Tree Fern',
    scientific: 'Dicksonia youngiae',
    regions: ['australia'],
    habitat: ['forest', 'rock'],
    frondType: 'twice',
    size: 'large',
    texture: 'leathery',
    growthPattern: 'Arborescent (short trunk) — bristly stipes, subcanopy tree fern habit',
    soriType: 'Marginal cups — Dicksonia-type fertile segments',
    uniqueCharacters: [
      'Stipes very bristly or hairy; trunk often shorter than Dicksonia antarctica in many sites',
      'Restricted to wet escarpment and rainforest habitats in northern New South Wales and nearby'
    ],
    features: 'Specialist of cool, very humid forests on the Great Dividing Range; less widespread than D. antarctica.'
  },
  {
    name: 'Japanese Tassel Fern',
    scientific: 'Polystichum polyblepharum',
    regions: ['japan'],
    habitat: ['forest'],
    frondType: 'twice',
    size: 'medium',
    texture: 'leathery',
    growthPattern: 'Clump-forming crown — evergreen rosette from short erect rhizome',
    soriType: 'Round with peltate indusium — on pinnules; young pinnae with drooping tassel tips',
    uniqueCharacters: [
      'Evergreen; young unfolding pinnae hang down like tassels before spreading',
      'Stiff dark green fronds with spiny-toothed pinnae; very common in Japanese gardens and woods'
    ],
    features: 'Iconic Japanese woodland fern. Evergreen clumps; the “tassels” are the tips of newly emerging pinnae. Widely planted outside Japan.'
  },
  {
    name: 'Japanese Painted Fern',
    scientific: 'Athyrium niponicum',
    regions: ['japan'],
    habitat: ['forest', 'stream'],
    frondType: 'twice',
    size: 'medium',
    texture: 'delicate',
    growthPattern: 'Short-creeping clump — slowly spreading crown in moist shade',
    soriType: 'Curved linear (J- or horseshoe-shaped) — along vein endings, indusiate',
    uniqueCharacters: [
      'Silvery-gray fronds with contrasting dark maroon rachis (cultivars especially vivid)',
      'Deciduous; moist woodland and stream banks; extremely popular in horticulture'
    ],
    features: 'Native to Japan, Korea, and adjacent Asia. The wild form is subtle; garden cultivars (e.g. ‘Pictum’) show strong silver and burgundy tones.'
  },
  {
    name: 'Japanese Holly Fern',
    scientific: 'Cyrtomium falcatum',
    regions: ['japan'],
    habitat: ['forest', 'rock'],
    frondType: 'once',
    size: 'medium',
    texture: 'leathery',
    growthPattern: 'Short-creeping clump — erect fronds from thick rhizome',
    soriType: 'Round with peltate indusium — large round sori on pinna undersides',
    uniqueCharacters: [
      'Thick, glossy, holly-like pinnae with spiny margins; evergreen',
      'Distinctive once-pinnate blade unlike typical lacy woodland ferns'
    ],
    features: 'Common on wooded slopes and rocky banks in Japan; also widely naturalized in mild coastal regions elsewhere.'
  },
  {
    name: "Fortune's Holly Fern",
    scientific: 'Cyrtomium fortunei',
    regions: ['japan'],
    habitat: ['forest', 'rock'],
    frondType: 'once',
    size: 'medium',
    texture: 'leathery',
    growthPattern: 'Clump-forming — erect crown from ascending rhizome',
    soriType: 'Round with peltate indusium — on pinnae like C. falcatum',
    features: 'Similar holly-fern habit to C. falcatum but often taller and with narrower pinnae. Japan, China, and Korea; common in cultivation.'
  },
  {
    name: 'Japanese Chain Fern',
    scientific: 'Woodwardia japonica',
    regions: ['japan'],
    habitat: ['stream', 'wetland', 'forest'],
    frondType: 'once',
    size: 'large',
    texture: 'leathery',
    growthPattern: 'Short-creeping clump — vase-like crown in wet soil',
    soriType: 'Chain-like (catenulate) — elongated sori joined in rows between veins',
    uniqueCharacters: [
      'Long once-pinnate fronds; sori form conspicuous chain-like lines on pinnae',
      'Moist valleys and stream banks; one of Japan’s largest native ferns'
    ],
    features: 'Distinct from North American netted chain fern (W. areolata). Thrives in humid lowland and montane woods with constant moisture.'
  },
  {
    name: 'Autumn Fern',
    scientific: 'Dryopteris erythrosora',
    regions: ['japan'],
    habitat: ['forest', 'rock'],
    frondType: 'twice',
    size: 'medium',
    texture: 'leathery',
    growthPattern: 'Clump-forming crown — short rhizome, evergreen in mild climates',
    soriType: 'Round with kidney-shaped indusium — on pinnule undersides',
    uniqueCharacters: [
      'New fronds emerge coppery pink to bronze before maturing green',
      'Evergreen shield-fern habit; very common in Japanese woodland and gardens'
    ],
    features: 'Also native to China and Taiwan. The seasonal bronze fiddleheads are a reliable field clue in spring and after rain.'
  },
  {
    name: 'Japanese Wood Fern',
    scientific: 'Dryopteris crassirhizoma',
    regions: ['japan'],
    habitat: ['forest'],
    frondType: 'twice',
    size: 'large',
    texture: 'leathery',
    growthPattern: 'Clump-forming crown — stout erect rhizome with thick roots',
    soriType: 'Round with kidney-shaped indusium — large wood-fern sori on pinnules',
    uniqueCharacters: [
      'Very stout, densely scaly stipe base; large triangular fronds',
      'Common understory fern in cool temperate forests of Japan and northeast Asia'
    ],
    features: 'Sometimes called the “thick-rooted wood fern.” A major component of Japanese forest floors, often growing with Polystichum polyblepharum.'
  },
  {
    name: 'Japanese Flowering Fern',
    scientific: 'Osmunda japonica',
    regions: ['japan'],
    habitat: ['forest', 'stream', 'wetland'],
    frondType: 'twice',
    size: 'large',
    texture: 'delicate',
    growthPattern: 'Clump-forming crown — erect rhizome in moist soil',
    soriType: 'Separate fertile fronds — sporangia on dedicated fertile pinnae at frond tips (zenmai)',
    uniqueCharacters: [
      'Fertile pinnae at tips of some fronds bear dense sporangia (edible “zenmai” shoots in spring)',
      'Sterile fronds broadly triangular and pinnate-pinnatifid; moist woods and stream sides'
    ],
    features: 'Japan’s common “flowering fern,” distinct from Osmunda regalis of Europe and Osmundastrum cinnamomeum of eastern North America.'
  },
  {
    name: 'Japanese Lady Fern',
    scientific: 'Deparia petersenii',
    regions: ['japan'],
    habitat: ['forest', 'stream'],
    frondType: 'twice',
    frondTypeAlternates: ['pinnatePinnatifid'],
    size: 'medium',
    texture: 'delicate',
    growthPattern: 'Long-creeping, colonial — patches from slender rhizomes',
    soriType: 'Curved linear — along vein endings, indusiate',
    features: 'Moist woodland and roadsides; also naturalized in parts of Europe and North America. Fronds lighter green and more spreading than Athyrium filix-femina.'
  },
  {
    name: 'Asian Ostrich Fern',
    scientific: 'Matteuccia orientalis',
    regions: ['japan'],
    habitat: ['stream', 'forest'],
    frondType: 'twice',
    size: 'large',
    texture: 'delicate',
    growthPattern: 'Clump-forming (vase) — upright shuttlecock from stout rhizome',
    soriType: 'Separate fertile fronds — narrow brown fertile fronds among green sterile ones',
    features: 'Japan, Korea, and China. Similar vase-shaped habit to ostrich fern (M. struthiopteris) but fertile fronds differ in timing and shape.'
  },
  {
    name: 'Japanese Climbing Fern',
    scientific: 'Lygodium japonicum',
    regions: ['japan'],
    habitat: ['open', 'forest'],
    frondType: 'twice',
    size: 'medium',
    texture: 'delicate',
    growthPattern: 'Long-creeping, colonial — twining rachis climbs shrubs and low trees',
    soriType: 'Marginal, false indusium — sori along lobed segment margins',
    uniqueCharacters: [
      'Climbing or twining habit — rachis extends and coils on supports unlike typical crown ferns',
      'Delicate bipinnate lobes; can form dense mats in open woods and edges in warm parts of Japan'
    ],
    features: 'Invasive in parts of the southeastern US but native to Japan, Korea, and China. Recognize by the vine-like growth, not a ground-rosette habit.'
  },
  {
    name: 'Japanese Plagiogyria',
    scientific: 'Plagiogyria japonica',
    regions: ['japan'],
    habitat: ['forest', 'rock'],
    frondType: 'once',
    size: 'medium',
    texture: 'leathery',
    growthPattern: 'Clump-forming crown — short erect rhizome on slopes',
    soriType: 'Round — small round sori on lower pinnae (fertile fronds may differ)',
    features: 'Montane and lowland forest on acidic soils. Once-pinnate fronds with pinnae often angled forward; a distinctive genus common in East Asian woods.'
  }
];
