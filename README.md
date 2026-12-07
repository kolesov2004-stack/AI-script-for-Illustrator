# Organic Random Deform for Adobe Illustrator

Organic Random Deform is an ExtendScript (JSX) tool that transforms rigid geometric vector shapes into natural, organic forms through controlled random deformation.

Unlike standard Illustrator Warp effects, the script directly modifies anchor points and Bézier handles using a continuous mathematical displacement field. All resulting paths remain fully editable.



https://github.com/user-attachments/assets/5c730d89-10e8-49b4-9615-c77d0571d7c1



## Features

- Smooth, randomized deformation of vector paths.
- Adjustable deformation strength and smoothness.
- Independent horizontal and vertical deformation controls.
- Adjustable Bézier handle deformation.
- Individual object and whole-group deformation modes.
- Support for nested groups and compound paths.
- Optional preservation of corner points.
- Interactive preview.
- Random generation of alternative shapes.
- Preservation of the original anchor point count.
- Restoration of original geometry when cancelled.
- No cumulative distortion when generating new variations.

## Parameters

| Parameter | Range | Default |
|---|---|---|
| Strength | 0–50% | 12% |
| Smoothness | 0–100% | 80% |
| X deformation | 0–100% | 100% |
| Y deformation | 0–100% | 100% |
| Handle deformation | 0–100% | 100% |

### Deform group as a whole

When enabled, all vector paths within a selected group share a common deformation field, producing coordinated distortion across multiple shapes without ungrouping them.

When disabled, each path is deformed independently.

### Preserve corner points

Keeps the original position and Bézier handles of corner points while deforming the remaining points.

### Randomize

Generates a new deformation pattern using the current settings. Each variation is calculated from the original geometry.

## Use cases

- Organic and abstract vector shapes.
- Botanical illustrations and natural silhouettes.
- Handcrafted geometric graphics.
- Decorative elements and patterns.
- Character design.
- Creating multiple variations of existing artwork.

## Installation and usage

1. Download the JSX script.
2. Open Adobe Illustrator.
3. Select one or more vector objects or groups.
4. Go to **File → Scripts → Other Script**.
5. Select the downloaded JSX file.
6. Adjust the deformation parameters.
7. Click **Randomize** to explore different variations.
8. Click **Apply** to confirm the result.

## Recommended settings

| Effect | Strength | Smoothness |
|---|---:|---:|
| Subtle organic variation | 3–8% | 90–100% |
| Natural irregularity | 8–15% | 70–90% |
| Playful geometric distortion | 15–25% | 50–80% |
| Experimental abstract shapes | 25–50% | 20–60% |

## Compatibility

- Adobe Illustrator CC 2015 (19.2.1) — target version.
- ExtendScript / JavaScript ES3.
- English-language interface.
- No external libraries or dependencies required.

## Limitations

- Raster images and live text are not deformed.
- Guides, clipping paths, hidden and locked objects are skipped.
- High deformation values may produce self-intersecting paths.
- The script does not add or remove anchor points.

## Version

**2.0** — Added coordinated whole-group deformation and support for shared deformation fields across nested vector objects.
