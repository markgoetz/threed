/** Every number that shapes Generation, grouped by the area it tunes. Distances are in Cells. */
export const GENERATION_PARAMS = {
  relief: {
    /** A percentile, not a fixed level, so every seed gets a sea. */
    seaShare: 0.25,
    heightScale: 24,
    /** How strongly the land climbs away from the coast. */
    inlandRise: 0.7,
    hillWidth: 70,
    hillHeight: 0.45,
    /** Size of the regions that hold mountain ranges. */
    rangeWidth: 110,
    ridgeWidth: 45,
    ridgeHeight: 1.8,
    /** Higher narrows ridges to crests. */
    ridgeSharpness: 3,
  },
  terrainTypes: {
    /** Percentiles of height. */
    hillFrom: 0.71,
    mountainFrom: 0.9,
    /** Height difference across one Cell that makes it too steep to count as plain. */
    steep: 1.2,
  },
  rivers: {
    /** How many Cells must drain through a Cell before it is a river. */
    catchment: 400,
  },
  forest: {
    /** Noise above this is wooded; raise it for sparser forest. */
    woodedAbove: 0.08,
    woodWidth: 30,
  },
  sites: {
    count: 10,
    /** Distance between sites, so each Settlement has room to grow before it meets another. */
    apart: 48,
    /** How far settlers look around a Cell to judge it. */
    reach: 8,
    /** Worth this many Cells of flat ground: people settle by fresh water when they can. */
    riverBonus: 100,
    /** The most that chance adds to a site's score. */
    whim: 30,
  },
  growth: {
    /** Snapshot steps between one Settlement's arrival and the next. */
    stepsBetweenArrivals: 2,
    settlers: 21,
    /** Growth per step while a Settlement is small; it slows to nothing at `fullSize`. */
    rate: 0.15,
    fullSize: 3650,
    peoplePerHouse: 5,
    peoplePerFarm: 16,
  },
  commerce: {
    /** The year the Commerce Era begins. Later Settlements get their market as they are founded. */
    startYear: 50,
    /** A Settlement this big has outgrown one market. */
    secondMarketAt: 400,
    /** 0 lays roads in straight runs and right angles; 1 winds them over the gentlest ground. */
    terrainFollowing: 0.5,
  },
  layout: {
    houseReach: 30,
    farmReach: 40,
    /** Farms cluster around a point this far from the site, so the middle stays free for houses. */
    farmsOffset: 8,
    /** How far jitter can reorder two Cells. It ragged-edges what would be a neat disc. */
    jitter: 14.5,
    /** Extra distance for land across a river: bridges are not built yet, so it is a detour. */
    crossingPenalty: 12,
  },
};
