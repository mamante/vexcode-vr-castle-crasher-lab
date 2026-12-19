# VEXcode VR Castle Crasher Lab

**PLTW Gateway · Automation and Robotics — Independent classroom resource**  
Version 1.3.0 · Mike Amante · Technology Education · Perry Junior High School

A static instructional companion to VEXcode VR and the [VEXcode VR Drawing Lab](https://mamante.github.io/vexcode-vr-drawing-lab/). Students plan, program, test, and refine fixed routes and sensor-based autonomous algorithms. The lab supplements actual execution in VEXcode VR; it is not a physics simulator.

## Start here

| Workspace | Learning focus |
| --- | --- |
| [Castle Crasher](index.html) | Relative left/right turns, estimated distances, route planning and sequential programming |
| [Dynamic Castle Crasher](dynamic.html) | Sensor feedback, loops, conditional priority, autonomous decisions and randomized trials |
| [Resources](resources.html) | Worked examples, coordinate geometry, sensors, programming techniques, debugging and official resources |
| [Testing guide](TESTING.md) | Local acceptance, reference programs and exporter checks |

## Classroom workflow

1. **Plan It:** Choose a route or develop an ordered set of sensor rules; write pseudocode. Reveal optional distance and turn hints after estimating. The map and ordered route show suggested moves, rounded to whole numbers (initial calibrated orientation may require a decimal turn).
2. **Guide Me:** Review relative turns and distance estimates or explore sensor conditions and algorithm settings.
3. **Test & Refine:** Build and test the actual route in [VEXcode VR](https://vr.vex.com/), refine it and record results. The fixed route planner no longer requires duplicate movement entry. The Dynamic Challenge retains its Check My Work sensor-scenario evaluation.
4. **Document:** Download plans, reports and reflections; submit the required classroom work.

Student work is not automatically saved. Download it before refreshing or leaving the page.

## Teacher Mode

Use **Teacher Access** in the footer and enter the classroom teacher password (the same as Drawing Lab). The top banner provides **Show Solution** and **Return to Student Mode**. The mode is shared between pages during a browser session. The password is a classroom deterrent, not authentication: all static files, including teacher examples, are publicly accessible when hosted publicly. Do not publish confidential assessments or student information.

### Fixed Castle Crasher: tested reference programs

The teacher confirmed all four original programs clear the five buildings. These independently tuned reference files are preserved unchanged. Each uses 50% drive and turn velocity with blue pen tracing. Calculated route exports are separate and require their own runtime tests.

| Strategy | Turn representation | Programmed distance (mm) | Native project |
| --- | --- | ---: | --- |
| Center-Out Sweep | Absolute headings | 6,100 | [Center_Out_Sweep_Wider_heading_v2.vrblocks](reference-projects/Center_Out_Sweep_Wider_heading_v2.vrblocks) |
| Center-Out Sweep | Relative turns | 6,004 | [Center_Out_Sweep_Wider_relative_v2.vrblocks](reference-projects/Center_Out_Sweep_Wider_relative_v2.vrblocks) |
| Perimeter Loop | Absolute headings | 6,398.3 | [Perimeter_Loop_Wider_Deeper_heading_v2.vrblocks](reference-projects/Perimeter_Loop_Wider_Deeper_heading_v2.vrblocks) |
| Perimeter Loop | Relative turns | 6,369.5 | [Perimeter_Loop_Wider_Deeper_relative_v2.vrblocks](reference-projects/Perimeter_Loop_Wider_Deeper_relative_v2.vrblocks) |

### Dynamic Castle Crasher: tested reference programs

| Algorithm | Focus | Native project |
| --- | --- | --- |
| Basic Search | Boundary and distance sensing, 300 iterations | [Download](test-projects/Dynamic_Basic_Search_Candidate.vrblocks) |
| Boundary-First | Boundary, bumper and distance sensing, 500 iterations | [Download](test-projects/Dynamic_Boundary_First_Candidate.vrblocks) |

The teacher confirmed that both programs work in VEXcode VR. Both match all eight default instructional rubric scenarios. Teacher Mode loads Boundary-First and its scenario results automatically. Either tested reference may be loaded into the rule builder; the original downloads remain unchanged. Custom native Blocks and Python reference exports reflect the selected rules and movement parameters. They require separate testing. The iteration limit is not a completion detector, and reliability across all randomized layouts has not been established.

## Important limitations

- The fixed map uses estimated coordinates on a 2,000 × 2,000 mm field, with compass headings. Editable calibration is stored locally. Boundary warnings assess the robot center, not its footprint or collision dynamics.
- The dynamic sensor workspace models first-match decisions, not real-world sensor physics or castle movement. Green **Matches Rubric** means a scenario meets the teaching rubric, not that an entire run succeeds.
- Native Blocks use format 2.0.0 with CastleCrasher or DynamicCastleCrasher metadata verified against reference projects. The dynamic exporter uses finite Repeat loops and nested If/Else branches. Modified programs can stall, miss boundaries, or fail to clear castles. Test them in VEXcode VR. Python references target the VEXcode VR Python environment; Python access is not needed for the Blocks workflow.
- No student account, server-side database, build process or external runtime dependency is required for this website.

## Run locally (Mac)

Extract the release ZIP, then run:

```bash
cd "$HOME/Downloads/Castle_Crasher_Lab_v1.3.0" && python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://localhost:8000/. Stop the server with Control+C.

## Repository and hosting

Repository name: `vexcode-vr-castle-crasher-lab`. Publish the contents of this folder (not the outer folder) to the root of the `main` branch. Enable GitHub Pages from Settings → Pages → Deploy from a branch → `main` → `/ (root)`. No build configuration is required. Keep the classroom answer-key PDF and student work out of the public repository.

## Files

| File or folder | Purpose |
| --- | --- |
| `index.html`, `styles.css`, `app.js`, `engine.js` | Fixed playground and route engine |
| `dynamic.html`, `dynamic.css`, `dynamic.js`, `dynamic-engine.js`, `dynamic-export.js` | Dynamic workspace, decision engine and native exporter |
| `graphics/`, `castle-crasher-playground.webp` | Existing playground and robot artwork |
| `favicon.ico`, `favicon.png`, `icon-512.png` | Shared browser and bookmark icons using existing artwork |
| `reference-projects/` | Four teacher-tested fixed projects |
| `test-projects/` | Two teacher-tested dynamic projects, short import diagnostic and Python references |
| `teacher-access.js` | Shared classroom password dialog (not secure authentication) |
| `resources.html`, `resources.css`, `resources.js` | Programming reference page and shared Teacher Mode controls |
| `site-theme.css` | Shared Drawing Lab-inspired appearance |
| `test-*.js`, `TESTING.md` | Regression tests and classroom acceptance checklist |

## Tests

With Node.js installed, run `node test-engine.js`, `node test-dynamic.js`, and `node test-dynamic-export.js`. Run all three suites before publishing this release. Final local visual and Chromebook acceptance remain recommended before classroom publication.

## Resources

- [Programming Resources](resources.html)

- [VEXcode VR](https://vr.vex.com/)
- [Crash the Castle activity](https://education.vex.com/stemlabs/vr/vr-activity-labs/getting-started-with-vexcode-vr/crash-the-castle)
- [Dynamic Castle Crasher Challenge](https://education.vex.com/stemlabs/cs/cs-level-1-vexcode-vr-blocks/developing-algorithms/lesson-4-dynamic-castle-crasher-challenge)
- [VEXcode VR API](https://api.vex.com/vr/home/)

## Author and attribution

Mike Amante · Technology Teacher · Perry Junior High School · New Hartford Central School District. Independent classroom resource, not affiliated with VEX Robotics. VEX names, playground imagery and robot graphics belong to their respective owners. No license to redistribute third-party materials is asserted.
