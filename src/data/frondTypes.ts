/**
 * Frond division/type options (with thumbnail and full-size drawings)
 * used by the identifier wizard's frond-type step.
 * Extracted from src/FernIdentifier.tsx.
 */
import bipinnate1x1BwImg from '../../pictures/Cut/bipinnate_1x1_bw.png';
import bipinnateBwImg from '../../pictures/Cut/bipinnate_bw.png';
import bipinnatePinnatifid1x1BwImg from '../../pictures/Cut/bipinnate_pinnatifid_1x1_bw.png';
import bipinnatePinnatifidBwImg from '../../pictures/Cut/bipinnate_pinnatifid_bw.png';
import entire1x1BwImg from '../../pictures/Cut/entire_1x1_bw.png';
import entireBwImg from '../../pictures/Cut/entire_bw.png';
import pedate1x1BwImg from '../../pictures/Cut/pedate_1x1_bw.png';
import pedateBwImg from '../../pictures/Cut/pedate_bw.png';
import pinnate1x1BwImg from '../../pictures/Cut/pinnate_1x1_bw.png';
import pinnateBwImg from '../../pictures/Cut/pinnate_bw.png';
import pinnatePinnatifid1x1BwImg from '../../pictures/Cut/pinnate_pinnatifid_1x1_bw.png';
import pinnatePinnatifidBwImg from '../../pictures/Cut/pinnate_pinnatifid_bw.png';
import pinnatifid1x1BwImg from '../../pictures/Cut/pinnatifid_1x1_bw.png';
import pinnatifidBwImg from '../../pictures/Cut/pinnatifid_bw.png';
import tripinnate1x1BwImg from '../../pictures/Cut/tripinnate_1x1_bw.png';
import tripinnateBwImg from '../../pictures/Cut/tripinnate_bw.png';

export type FrondTypeId =
  | 'simple'
  | 'pinnatifid'
  | 'once'
  | 'pinnatePinnatifid'
  | 'twice'
  | 'bipinnatePinnatifid'
  | 'thrice'
  | 'pedate';

export type FrondType = {
  id: FrondTypeId;
  name: string;
  description: string;
  image: string;
  fullSize: string;
};

export const frondTypes: FrondType[] = [
    {
      id: 'simple',
      name: 'Undivided (Entire)',
      description: 'Simple blade, not divided into leaflets',
      image: entire1x1BwImg,
      fullSize: entireBwImg
    },
    {
      id: 'pinnatifid',
      name: 'Pinnatifid',
      description: 'Deeply lobed blade, lobes connected at base — between entire and pinnate',
      image: pinnatifid1x1BwImg,
      fullSize: pinnatifidBwImg
    },
    {
      id: 'once',
      name: 'Once Divided (Pinnate)',
      description: 'Pinnae along the rachis — simple pinnate',
      image: pinnate1x1BwImg,
      fullSize: pinnateBwImg
    },
    {
      id: 'pinnatePinnatifid',
      name: 'Pinnate Pinnatifid',
      description: 'Pinnae deeply lobed but not cut into separate pinnules — between pinnate and bipinnate',
      image: pinnatePinnatifid1x1BwImg,
      fullSize: pinnatePinnatifidBwImg
    },
    {
      id: 'twice',
      name: 'Twice Divided (Bipinnate)',
      description: 'Bipinnate - pinnae have pinnules',
      image: bipinnate1x1BwImg,
      fullSize: bipinnateBwImg
    },
    {
      id: 'bipinnatePinnatifid',
      name: 'Bipinnate Pinnatifid',
      description: 'Pinnules deeply lobed but not fully divided — between bipinnate and tripinnate',
      image: bipinnatePinnatifid1x1BwImg,
      fullSize: bipinnatePinnatifidBwImg
    },
    {
      id: 'thrice',
      name: 'Thrice+ Divided',
      description: 'Tripinnate or more - very lacy/feathery',
      image: tripinnate1x1BwImg,
      fullSize: tripinnateBwImg
    },
    {
      id: 'pedate',
      name: 'Pedate',
      description: 'Fan-shaped - pinnae radiate from central point',
      image: pedate1x1BwImg,
      fullSize: pedateBwImg
    }
  ];
