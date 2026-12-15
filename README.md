# threed

This is an experimental project to simulate the development of a fictional city over time.

## Features

When loading the application, it should first perform procedural generation to make the city.  This includes the following steps:

* Terrain generation, including nearby water, mountains, terrain types, forestation, and wildlife.
* The first arrival of people to the area and the establishment of permanent residences and agriculture
* The introduction of local commerce
* The expansion of trade to other cities - including trading posts and ports
* Development of quality of life, such as sanitation and parks
* The evolution of building materials, from wood to brick to stone to steel

Once generated, the simulation should present a timeline to scrub back and forth between different eras.

The application will allow you to switch between a third-person perspective and a first-person perspective.

Additionally, you will be able to view a 2-D version that's rendered with ASCII characters.
Q`
## Tech approach

This is a purely client-side application using procedural generation to make the terrain and city development, and ThreeJS for the rendering.

## Open questions

* Would a game engine on top of ThreeJS be beneficial?
* Would a JS framework like React be beneficial?
