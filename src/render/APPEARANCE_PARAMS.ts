/** The colours and shapes of the 3D view, grouped by what they tune. Lengths are in world units, one per Cell. */
export const APPEARANCE_PARAMS = {
  light: {
    sky: '#9fc4e0',
    ambientSky: '#ffffff',
    ambientGround: '#334455',
    ambientStrength: 1.5,
    sun: '#fff2dd',
    sunStrength: 1.5,
    /** Degrees above the horizon. */
    sunHeight: 41.8,
    /** Degrees clockwise from north. */
    sunBearing: 116.6,
  },
  ground: {
    water: '#2f6690',
    river: '#4a92c4',
    shore: '#d8c690',
    plain: '#92ad6c',
    hill: '#84812a',
    mountain: '#6e4833',
    forest: '#3f6b3a',
    road: '#b08d62',
    rail: '#4a4a52',
  },
  house: {
    wall: '#c9a77a',
    roof: '#a8432a',
    width: 0.7,
    wallHeight: 0.5,
    roofHeight: 0.45,
    /** From the centre of the roof to its corners. */
    roofRadius: 0.62,
  },
  farm: {
    soil: '#8a6a3c',
    crop: '#e0cc58',
    rows: 3,
    rowSpacing: 0.3,
    rowWidth: 0.16,
    cropHeight: 0.12,
  },
  market: {
    post: '#6b4a2b',
    counter: '#c9a77a',
    awning: '#d8402f',
    stripe: '#f2ead0',
    stripes: 4,
    /** Of the awning. */
    width: 0.9,
    awningHeight: 0.68,
  },
};
