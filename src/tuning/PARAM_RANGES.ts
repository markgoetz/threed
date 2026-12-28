import type { ParamRanges } from './ParamRanges';

export const PARAM_RANGES: ParamRanges = {
  generation: {
    relief: {
      seaShare: [0.05, 0.7, 0.01],
      heightScale: [4, 80, 1],
      inlandRise: [0, 2, 0.05],
      hillWidth: [10, 200, 5],
      hillHeight: [0, 1.5, 0.05],
      rangeWidth: [20, 300, 5],
      ridgeWidth: [10, 150, 5],
      ridgeHeight: [0, 5, 0.1],
      ridgeSharpness: [1, 8, 0.25],
    },
    terrainTypes: {
      hillFrom: [0.3, 1, 0.01],
      mountainFrom: [0.5, 1, 0.01],
      steep: [0.2, 5, 0.1],
    },
    rivers: { catchment: [50, 3000, 10] },
    forest: { woodedAbove: [-0.6, 0.6, 0.01], woodWidth: [5, 120, 1] },
    sites: {
      count: [1, 12, 1],
      apart: [10, 120, 1],
      reach: [2, 14, 1],
      riverBonus: [0, 400, 10],
      whim: [0, 300, 5],
    },
    growth: {
      stepsBetweenArrivals: [0, 20, 1],
      settlers: [1, 100, 1],
      rate: [0.01, 0.5, 0.01],
      fullSize: [50, 6000, 50],
      peoplePerHouse: [1, 20, 1],
      peoplePerFarm: [1, 60, 1],
    },
    commerce: {
      startYear: [5, 500, 5],
      secondMarketAt: [20, 6000, 10],
      terrainFollowing: [0, 1, 0.05],
    },
    layout: {
      houseReach: [5, 80, 1],
      farmReach: [5, 80, 1],
      farmsOffset: [0, 40, 1],
      jitter: [0, 30, 0.5],
      crossingPenalty: [0, 60, 1],
    },
  },
  appearance: {
    light: {
      ambientStrength: [0, 5, 0.05],
      sunStrength: [0, 6, 0.05],
      sunHeight: [0, 90, 0.1],
      sunBearing: [0, 360, 0.1],
    },
    ground: {},
    house: {
      width: [0.2, 1, 0.01],
      wallHeight: [0.1, 2, 0.01],
      roofHeight: [0.05, 2, 0.01],
      roofRadius: [0.2, 1, 0.01],
    },
    farm: {
      rows: [1, 8, 1],
      rowSpacing: [0.05, 0.5, 0.01],
      rowWidth: [0.02, 0.5, 0.01],
      cropHeight: [0.02, 1, 0.01],
    },
    market: {
      stripes: [1, 12, 1],
      width: [0.3, 1, 0.01],
      awningHeight: [0.3, 2, 0.01],
    },
  },
};
