# Map & Territory Control Doc

## Map Representation
*   **2D topographic map** with:
    *   Bases / airbases / FARPs / ports
    *   Strategic sites (depots, power plants, comm nodes, factories, radar sites)
    *   Road network (ground travel uses roads by default)
    *   Sea lanes (carrier groups + resupply ships)

## Territory Model (Frontline)
Pick one of these (both work):
*   **Hex/Tile Control (recommended for clarity):**
    *   Map is divided into hexes (ex: 5 km).
    *   Each hex has “control” value from -100 (Opfor) to +100 (Blue).
    *   Ground units occupying + supply presence pushes control over time.
    *   Frontline = contour line at 0 control.
*   **Influence Field (more organic):**
    *   Units project influence; control is a blended field.
    *   Frontline shifts smoothly, looks great, slightly harder to debug.

## Capturing Bases
A base flips when:
1.  Enemy defenders are cleared (or suppressed)
2.  Your ground unit remains in capture radius for N minutes
3.  *Optional:* supply must reach it to “hold” it (prevents cheesy flips)

## Income from Territory
*   Every controlled base provides **passive income per minute**.
*   Strategic sites provide income boosts or enemy income reduction when destroyed/captured.
