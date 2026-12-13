# 24-101 · MechE Systems + Methods Lab

[Open the systems lab](https://cmccomb.com/24-101/) · [Open the methods lab](https://cmccomb.com/24-101/methods/) · [Course plan](https://cmccomb.com/24-101/course/) · [Shared course list](COURSE.md) · [Method-case review](METHODS_REVIEW.md) · [Physics model review](PHYSICS_REVIEW.md) · [Design reference](https://cmccomb.com/24-101/design/) · [Design specification](DESIGN.md) · [CMU 24-101](https://www.meche.engineering.cmu.edu/education/courses/24-101.html)

Thirteen Monday systems introduce the breadth of CMU MechE through demonstrations, calculation breakdowns and design considerations. Laser cutting is the Week 2 demo. FDM printing is taught in Week 5 alongside Project 2’s flight-recorder mount lab. Fourteen Wednesday product-development methods directly support three sequential projects lasting 3, 4 and 7 weeks. [The course plan](COURSE.md) records each system, method, project deliverable and core-area connection. Prior physics examples remain available under Further systems.

## Practice a product-development method

The methods lab turns the adopted seventh edition of *Product Design and Development* by Karl T. Ulrich, Steven Eppinger and Maria C. Yang into a project-facing sequence. It is a content spine, not a chapter-by-chapter march through the book.

Each method now uses a named, reusable tool tied to that week’s mechanical system. Students receive a situation, evidence packet, decision question and model boundary, then complete or perturb a visible calculation or assessment. The sequence includes opportunity sizing, affinity clustering, a House of Quality, CPM, design-by-analogy feedback, a morphological chart, a Pugh matrix, FMEA, a confidence-interval concept test, a DSM, Monte Carlo robustness, DFA, break-even analysis and a requirements verification matrix.

The 68 controls change the visible diagram, calculation or recommendation. Examples include approximate affinity-cluster fit, weighted QFD priorities, analogy fit and novelty feedback, evidence-derived Pugh ratings, residual FMEA RPN, DSM coupling density, fixed-seed Monte Carlo yield, DFA part-count efficiency and a Student-t thermal confidence bound. Shared links preserve non-default assumptions in the URL. All examples run in the browser; they are original course material, not copied textbook exhibits or real user, supplier or life-cycle data.

## Explore

- Orbit and zoom an orthographic 3D schematic, pause or restart motion, and inspect transparent geometry. Every course input changes visible geometry, a physical vector, temperature, or a response marker even with playback paused.
- Read force, heat, pressure and displacement labels on the model. Blue time markers compare robot and quadcopter responses at fixed times and show Buggy position at 20 seconds; enlarged bead, kerf and needle sections expose small dimensions.
- Distinguish geometry, design capacities, operating conditions, boundary conditions and model assumptions.
- Adjust inputs while watching the model, response plot and calculated quantities. On phones, switch between the model and plot while keeping the results in view.
- Account for energy inputs, outputs and accumulation, or driving force, resistance and momentum change.
- Read equations with numeric substitutions, units, assumptions, source links, and connections to CMU Physics I and subsequent MechE courses.
- Compare designs against reference inputs and sweep one parameter across its range.
- Change an exercise requirement and inspect its margin, shortfall and graph threshold.
- Distinguish model applicability from meeting a design requirement. Solar tank values at or above 100 °C are marked as extrapolations and cannot be labeled feasible.
- Download parameter-study data as CSV, including the applicability flag.
- Share a URL that preserves the system, inputs and exercise requirement.

## Simulate a fabrication file

The printer profile follows the course-rack Ender-3 setup. Its build envelope is 220 × 220 × 250 mm with a 0.4 mm nozzle and 1.75 mm PLA. The laser profile follows TechSpark's published Epilog Fusion Pro specification, with 120 W CO₂ power and a 48 × 36 inch cutting area.

- **Printer.** Export text G-code from Cura using the Ender-3 profile, then choose **Load G-code**. Replay and scrub the actual deposition and travel paths, inspect Z height, and compare feed, extrusion and temperature overrides with nominal motion time and peak hotend demand. **Machine view** animates the bed and X/Z head motion. **Fit job** shows paths in build-plate coordinates.
- **Laser.** Choose **Load SVG / DXF**. Replay vector outlines and travel in document order, center the drawing on the bed, and compare acrylic with plywood using editable power, cut feed, thickness and kerf.
- **Examples.** Use **Example part** to choose a glider recorder cradle (flat or on end), hollow frame or flanged spacer for the printer, and a linkage plate or kerf-fit coupon for the laser. The two cradle paths show the same open saddle in different layer orientations. They are browser teaching examples. The spacer includes a bore, a flange and alternating infill. The coupon has nominal 3.0, 3.2 and 3.4 mm slots. **Mechanism** restores the original teaching schematic.
- **Privacy.** File parsing and playback run inside the browser. Files remain in memory until the page is closed or refreshed. A shared file-mode URL contains settings. Reopen the same file to restore that job.

G-code supports millimeter/inch units, absolute/relative axes and extrusion, G92 resets, G0/G1 moves, I/J XY arcs, retraction recovery, G4 dwells and feed/flow overrides. Unsupported motion, coordinate systems, firmware retraction and multiple extruders produce an error.

SVG imports require explicit page dimensions, vector outlines and expanded text/clones. DXF imports support LINE, ARC, CIRCLE and straight 2D POLYLINE/LWPOLYLINE entities with millimeter, centimeter, meter, inch or foot units. Unitless DXF coordinates are interpreted as millimeters with a visible note. Curves are sampled at approximately 0.35 mm intervals. Jobs are limited to 300,000 preview segments and 20 MB, with a 2 MB limit for SVG.

Time estimates use constant commanded feed and include known dwells. Heating, homing, acceleration, controller limits, operator pauses and controller path optimization require additional modeling. The printer thermal estimate uses uniform nozzle temperature and sensible heating. The 40 W hotend budget, material-removal energies and optical absorption fractions are explicit classroom assumptions. TechSpark material qualification and machine settings remain part of the fabrication workflow. Raster engraving and PDF/AI files require conversion to supported vector outlines.

There are no student accounts, analytics or external runtime dependencies. Three.js 0.170.0, OrbitControls and SVGLoader are vendored under their [MIT license](site/vendor/THREE-LICENSE.txt). Their import paths use the local Three.js module. Open Sans is vendored under the [SIL Open Font License](site/vendor/fonts/OFL.txt).

## Run locally

Requires Python 3 for the development server; Node.js 24 is used for tests.

```sh
git clone https://github.com/cmccomb/24-101.git
cd 24-101
npm start
```

Open http://localhost:8765. No dependency installation or build is needed. Use a server rather than opening `index.html` with `file://`, because browsers restrict JavaScript modules on local files.

```sh
npm test
```

## Publish

GitHub Pages deploys the `site/` directory after every push to `main`, following successful calculation and syntax checks. Pull requests run validation without deploying. The workflow is in [`.github/workflows/pages.yml`](.github/workflows/pages.yml).

## Stable weekly links

Use `/24-101/week1/` through `/24-101/week14/` for the course-plan rows. The course plan links directly to each system and design method. Project 1 activities use `/24-101/week1/design/` through `/24-101/week3/design/` and share the tape-dispenser case in `site/project-1/`. Run `npm run routes` after changing the set of instructional weeks. The test suite checks that the generated pages are current.

## Source layout

| File | Purpose |
| --- | --- |
| `site/course.js` | Canonical 14-week schedule, 3/4/7 project blocks, teaching notes, coverage and Carnival swap |
| `site/course/` | Public course plan and core-area coverage map |
| `site/methods-data.js` | Canonical 14-method sequence, textbook mapping, controls and decision calculations |
| `site/methods/` | Responsive working examples for the Wednesday methods |
| `METHODS_REVIEW.md` | Adversarial review of every method case and the acceptance standard for future examples |
| `site/core-systems.js` | Brakes, elevator, robot, hydraulic press, pump, washer, quadcopter and autoinjector calculations; retained excavator model |
| `site/systems.js` | Parameters, SI conversions, calculation models, assumptions, prompts and sources |
| `site/engineering.js` | Lesson claims, boundaries, conservation accounts, requirements and model-applicability checks |
| `design/tokens.json` | Shared color, typography, spacing, layout and motion tokens |
| `site/tokens.css`, `site/theme.js` | Generated CSS and 3D material theme |
| `site/design/` | Living visual reference with a working specimen using the actual printer model |
| `site/physics-models.js` | Explanatory course models, physical vectors, magnified sections, fixed-time markers and per-control viewing cues |
| `site/models.js` | Procedural 3D geometry, animation, orbit controls and labels |
| `site/app.js` | Controls, results, accounts, charts, requirements, comparison, sharing and CSV export |
| `site/fabrication.js` | Machine profiles, G-code/DXF parsers, file-based physics and playback timing |
| `site/fabrication-svg.js`, `site/fabrication-worker.js` | Local SVG import and background G-code/DXF parsing |
| `site/examples/` | Synthetic fabrication files |
| `site/style.css`, `site/lab.css` | Shared components and responsive lab layout |
| `tests/physics.test.mjs` | Parameter bounds, conservation, scaling and numerical convergence checks |
| `tests/engineering.test.mjs` | Conservation accounts, requirement equality and feasibility, input roles and applicability |
| `tests/design.test.mjs` | Identity, contrast and asset-version checks |
| `tests/methods.test.mjs` | Fourteen-method mapping, Project 1 requirement checks and test coverage, and independent decision checks |
| `tests/visual-models.test.mjs` | 126 animated scene configurations, physical directions, liquid conservation, attached springs, fixed brew flow and common-clock Buggy dynamics |
| `tests/fabrication.test.mjs` | Parser modes, units, extrusion, curves, envelopes, material comparisons and timing |

Run `npm run tokens` after editing the design tokens. Tests reject CSS or 3D palettes that drift from the source tokens. Versioned stylesheet and module URLs keep an interface revision from mixing with cached assets from an older revision.

## Model scope

These are transparent teaching models, not validated equipment simulations or full CAD/CFD/FEA models. Animation uses illustrative speed and scale. Calculations use the stated SI conversions. Every system exposes its assumptions and sources. Numerical balance closure verifies accounting, not physical fidelity. Exercise requirements are editable instructional choices, not equipment ratings or safety limits.

The week 3 bicycle model uses a disc-brake torque and a tire-grip bound; a separate drivetrain example retains the lossless chain drive and prescribed cadence. The refrigerator uses a constant cabinet conductance and an assumed fraction of Carnot cooling COP. Laser cutting uses an assumed removal-energy budget. The EV and Buggy inputs are illustrative, not measurements of CMU team vehicles. The three-wheeled Buggy is shown on an exaggerated straight slope, not the actual course.

The Physics section connects to the published 33-141 topics and identifies extensions into Physics II or later engineering courses. Exact lesson timing should be reviewed against the section's syllabus. Buggy is scheduled for Monday, April 12, 2027, immediately before Spring Carnival, and swaps with autoinjector to week 12. The first Monday is the MLK closure. Laser cutting is the first Monday demo, on January 25. The robot arm is available under Further systems.

## Verification

The test suite checks calculation configurations and conservation accounts across the 14 course systems and retained examples. Independent checks cover pump/system intersection, brake work, rope forces, grip force, rotor scaling, spring flow and PD response against a fine-step ODE solver. Schedule checks enforce project lengths, distinct systems, all core areas and the Carnival swap. `node scripts/course-plan.mjs` regenerates the shared repository list; the test suite rejects drift.

WebGL is needed for the 3D view. The text controls, equations and results remain usable if WebGL is unavailable. Animation respects the reduced-motion preference.
