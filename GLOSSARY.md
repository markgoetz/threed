# threed

A procedurally generated fictional city whose history can be browsed through time, in 3D or as ASCII.

## Language

**Cell**:
One square of the world grid. It holds terrain, and later whatever has been built on it.
_Avoid_: Tile, block

**Terrain**:
The natural shape of the world (heights, sea, rivers), fixed for the whole Timeline.

**Terrain type**:
What kind of ground a Cell is: water (the sea), river, shore, plain, hill or mountain.
_Avoid_: Biome

**Land cover**:
What grows on or has been cleared from a Cell, such as forest. Unlike Terrain, it can change between Snapshots.

**Snapshot**:
The complete state of the world at one fixed point in time, stored during generation so it can be viewed later.
_Avoid_: Frame, save, keyframe

**Timeline**:
The ordered sequence of Snapshots the user scrubs through.
_Avoid_: History, playback

**Settlement**:
A populated place with its own population. Several Settlements can grow together and combine into the City.

**City**:
What Settlements become once they combine.
_Avoid_: Town

**Structure**:
A single building or facility occupying one Cell (house, farm, market, trading post, port, well, sewer, park, factory). Roads and rails are Cell attributes, not Structures.
_Avoid_: Building (too narrow: parks and wells are not buildings)

**Era**:
A named span of the Timeline (e.g. Founding, Commerce, Trade, Civic Improvement, Industrial, Post-Industrial) that sets which building materials and structures are available.
_Avoid_: Period, age, stage

**Parameter**:
A named number or colour that shapes Generation or how the world is drawn. The same seed and Parameters yield the same Timeline.
_Avoid_: Constant, setting, config

**Generation**:
The seeded, scripted procedure that produces the whole Timeline up front when the application loads.
_Avoid_: Simulation (it is not a live simulation)
