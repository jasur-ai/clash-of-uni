# KAMPUS photo-reference audit — v0.32.4

## Scope and method

Audited the **17 individually modeled university/academic-lyceum POIs** and the **7 separately modeled city landmarks**. These are custom, identifiable meshes. The remaining **253,328 OSM building footprints** are procedural city geometry; there is no defensible way to claim an individual facade/photo audit for every untagged house, shed, and apartment block. They remain OSM-footprint based, with generic facade styles. Search thumbnails and source pages were used as visual evidence; no copyrighted photo pixels are embedded in the build.

## University POIs (poi-0…poi-10)

| POI | Reference / finding | Model action | Confidence |
|---|---|---|---|
| 0 NUU | [NUU official gallery](https://new.nuu.uz/en/gallery/) and [Tashkent city campus history](https://olmazor.tashkent.uz/en/city/interesting-places/107): campus has low connected academic blocks and a conspicuous 11-storey administrative tower. | Added the tall pale tower next to the lower academic wing; retained the portico/wing massing. | High on silhouette, medium on exact tower placement |
| 1 TDTU | [Wikimedia Commons category](https://commons.wikimedia.org/wiki/Category:Tashkent_State_Technical_University): long academic facade, central stair volumes. | Existing long beige block and three projecting stair volumes retained; no unsupported redesign. | Medium |
| 2 TMA | [TMA photo search result / Yandex Maps](https://yandex.com/maps/org/84614251105/): white horizontal campus block with strong blue vertical glazing and a central glazed entrance/tower. | Raised the main block; recast central vertical glass and signage. | Medium (specific building photos, not a complete campus survey) |
| 3 TDPU | [Wikimedia Commons facade photo](https://commons.wikimedia.org/wiki/File:Facade_of_Tashkent_State_Pedagogical_University_-_Tashkent_-_Uzbekistan_(7466979848).jpg): monumental cream facade, broad portico, columns, wide forecourt steps. | Replaced incorrect grey/yellow strip-box composition with a full portico, cream mass, window bays, and broad steps. | High |
| 4 INHA | [Official Buildings gallery](https://inha.uz/about/buildings/): wide white multi-storey mass, extensive blue curtain glazing and projecting central entrance canopy. | Expanded the too-small box into a wide four-storey glazed campus front with central canopy/lobby. | High |
| 5 IT Park University | [Official university page](https://itpu.uz/en/about): hybrid-format institution and campus address; available page did not provide a reliable facade image for the mapped building. | Kept clearly provisional massing rather than inventing photo-specific details. | Low; needs a geolocated campus facade photo |
| 6 UWED | Prior audit found conflicting building photos (signed rusticated block vs modern tower). Existing selected signed/rusticated facade remains explicitly provisional; no silent swap. | No change in this audit. | Low/ambiguous |
| 7 TSUOS | [Official site](https://tsuos.uz/en/) and Wikimedia Commons imagery show the current light facade, dark red entrance structure and blue signage. | Existing entrance/sign color concept retained. | Medium |
| 8 WIUT | [Wikimedia Commons courtyard photo](https://commons.wikimedia.org/wiki/File:Westminster_International_University_in_Tashkent.jpg) and [Tashkent city history](https://olmazor.tashkent.uz/en/city/interesting-places/26): 1912 historic three-storey brick/stone school around a courtyard, repeated windows and ground-floor arches; no dome. | Replaced the incorrect single slab + dome with a U-shaped three-wing courtyard and regular historic window/arch bays. | High |
| 9 AKFA / current CAU | [AKFA University campus-design gallery](https://akfauniversity.org/gallery/akfa-university-campus-design-images/) and [campus design overview](https://www.ecolaud.com.tr/e-bulten/09-construction-of-modern-campus-of-akfa-university-started-in-tashkent): pale modern campus volumes with warm terracotta screening/courtyard; the former institution now uses Central Asian University branding. | Removed unsupported giant red U and continuous glass slab; built pale wings, punched glazing, and terracotta screens. | Medium-high (design image; built-phase details may differ) |
| 10 TTPU | [Official academic-building page](https://turin.uz/academic-buildings/) documents a four-storey academic building; official page photo/search result shows the charcoal entrance frame and glazed lobby. | Replaced unsupported white-fin-only facade with four-storey mass and dark portal/glazed entrance. | Medium; exterior of older main academic block still needs a clear daylight photo |

## Academic lyceums (poi-11…poi-16)

Individual district-specific facade photos could not be reliably identified. They remain **archetype-based**, not falsely presented as six photo-verified buildings. Evidence for shared traits: [TADI academic lyceum images](https://tdiual.uz/) and [UWED academic lyceum](https://www.uwed.uz/en/pages/lyceum-6). The common light academic block / terracotta plinth archetype stays; district-specific height, wing, sign and band values are presentation variants, not verified facts. This limitation is unchanged and visible in the code comments.

## City landmarks (7)

| Landmark | Audit finding |
|---|---|
| Humo Arena | [Haslinger / project photos](https://www.haslinger.co.at/en/projects/sports-complexes/project/details/projekt/humo-arena-tashkent/311/) and [Wikimedia photo](https://en.wikipedia.org/wiki/Ice_dome_Tashkent) show the long low oval silver ribbed shell, continuous glazed public level and broad front steps. Replaced the exposed ring of chunky white columns with glazed concourse and fine mullions; kept oval shell/roof profile. |
| Chorsu | Existing mesh is based on the recognizable turquoise multi-ribbed dome; retained. |
| Tashkent TV Tower | Existing 375 m lattice/podium silhouette retained. |
| Hotel Uzbekistan | Existing modernist slab and facade rhythm retained; no stronger contrary facade reference found in this pass. |
| Tashkent City | Existing grouped high-rise cluster retained; aerial massing rather than single-building facade. |
| Magic City | Existing themed gate/castle and lake arrangement retained; not represented as a single real historic building. |
| Ice City | Existing ice-themed complex retained; individual exterior-photo match remains unverified. |

## Important limitations

This is an evidence-led **custom-model audit**, not a claim that 253,328 procedural OSM buildings were individually photo-checked. Keep unresolved photo/identity conflicts explicit. A geolocated official photo is needed before claiming exact facade fidelity for IT Park University, UWED's alternate tower, the six district lyceums, and Turin's older academic block.
