# Assignment 008B · Environment refinement

Base commit is `ac5d129630cbf9a62078869154f0790554922860`. Assignment 009 measured about 1.8–2.7 FPS through sustained Low play in a software-rendered browser. This pass prioritizes building and street improvements that can share existing batches. Hardware browser performance remains unverified.

## Changes

- Four treatments share one locally generated window atlas. Sash, paired and simple glazing follow the age and scale available in the approved building records. Brighter reflections, sill and frame tones, and narrower early-building openings reduce the appearance of repeated dark grids. Each spatial window tile now uses one draw and drops the entire glass detail tile beyond its LOD range.
- Street-facing openings use the existing surveyed footprint and require a wall behind them. The West Montgomery and South Washington focus uses backing and road-facing checks to place historic-style entrances. Commercial sections use restrained neutral labels. Thin hoods and cornice profiles provide depth in the existing frontage batches.
- The four existing mapped gable records now receive triangles split on the ridge. Their approved height caps the peak, and the existing nominal roof allowance determines the slope. Named custom landmarks and unclassified roofs retain their existing models or representations.
- Asphalt uses a smaller repeat and subtle low-frequency tone changes. Concrete sidewalks have antialiased expansion joints. More precise terrain draping around East Montgomery and Helen Heneghan Way resolves cross-surface overlap. The overlapping supplemental junction stripes were removed. The surveyed carriageways, pedestrian elevations and road collision sources are retained.
- Existing downtown streetlight geometry is instanced into three batches. Daylight uses a stronger directional and softer ambient balance to give façades more depth. All three presets retain their original shadow schedules and resolution.
- The change is isolated to scene assembly and environmental assets. Runtime files touched by PR #18 are separate. New visual elements use the existing collider and navigation clearance.

## Reference and asset inventory

| Reference | Use |
| --- | --- |
| [Montgomery County building footprints](https://geohub.montgomerycountymd.gov/mapping1/rest/services/Structures/Building_Footprints/MapServer) and [Montgomery Planning 3D buildings](https://montgomeryplans.org/server/rest/services/Overlays/Buildings_3D/MapServer) | Reference for plan outlines and supported roof categories. Surveyed footprint data and approved heights remain as published. |
| [Montgomery Planning impervious mapping](https://montgomeryplanning.org/tools/gis-and-mapping/impervious-data/) and [OpenStreetMap area map](https://www.openstreetmap.org/#map=16/39.0856/-77.1517) | Road, sidewalk and plaza context. No new geographic data was embedded. |
| [Rockville Town Center plan](https://www.rockvillemd.gov/projects/rockville-town-center-master-plan/) and [Rockville Reports Gibbs Street photography](https://rockvillereports.com/city-and-community-to-meet-on-future-use-of-town-center-streets/) | Commercial frontage hierarchy and pedestrian-scale reference. |
| [Maryland Historical Trust building record](https://apps.mht.maryland.gov/nr/NRDetail.aspx?COUNTY=Montgomery&FROM=NRCountyList.aspx&NRID=136) and [Rockville Historic Resources plan](https://www.rockvillemd.gov/wp-content/uploads/2025/08/1986-Historic-Resources-Management-Plan.pdf) | West Montgomery and South Washington historical context, including sash proportions and trim. The Beall–Dawson House was used as a style reference, without assigning its identity to an unverified footprint. |
| [Assignment 008 material manifest](../environmental-realism/README.md#licensed-local-materials) | Existing local Poly Haven CC0 asphalt, concrete, paving, masonry, roof, landscaping and sky textures. |

The window and entrance atlases are generated from original gradients, rectangles and neutral type in the browser. No reference photos, external fonts, new textures or network requests are required at runtime.

## Remaining limits

The environment still contains surveyed shells and generic façades. Exact commercial tenant assignments, storefront dimensions, conditional hipped roofs, mechanical equipment, and individual accessibility features need confirmed building-level evidence. The eight landmark models retain their authored blank wall sections where present. The Metro area remains schematic in places. The pass retains the existing species, planters and street furniture inventory. Match evidence and browser results are delivered separately.
