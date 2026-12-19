# Castle Crasher Lab v1.3.0 — acceptance checks

1. Extract the ZIP, open the folder containing `index.html` and start `python3 -m http.server 8000 --bind 127.0.0.1`. Open http://localhost:8000/.
2. Verify Student Mode does not show the teacher-reference section.
3. Verify the Questions section, teacher contact information and Teacher Access button at the bottom. Use Teacher Access in the footer; check the top banner, Show Solution link and Return to Student Mode button. Enter Teacher Mode and download all four Tested reference programs. Open each in VEXcode VR and reset before each run. The teacher previously confirmed that all four clear all five castles.
4. Select a planning route and change the speed, precision or turn representation. Confirm the calculated preview and export update while the four fixed downloads remain unchanged.
5. Click the castle target markers, switch between both strategies, and clear/reorder the route. Confirm custom waypoints still work and student movement-entry controls no longer appear. Exit Teacher Mode and confirm the reference panel is hidden.
6. In Student Mode select both strategies; toggle Show distances and Show turns separately and together. Check map labels, route list, estimated total, Guide Me table, and downloaded plan. Reorder, remove, repeat and insert waypoints; verify hints recalculate. Use the Test & Refine checklist to test suggested turns and distances in VEXcode VR. Confirm plan and reflection downloads include route, enabled hints, pseudocode, and test results without a duplicate command-entry section. Verify all hints start hidden on reload.
7. Run `node test-engine.js` from the website folder for geometry and exporter regression checks.

The exact reference files have been copied without modification. JSON, XML, metadata and programmed travel totals have been checked. Version 0.3.2 passed in-memory Chromium UI interaction tests. Local HTTP acceptance remains pending. Field coordinates remain estimates; the geometric preview does not simulate collisions.

## Dynamic Challenge

- Navigate between both pages; confirm the Teacher Mode session and footer/top-banner controls carry across pages.
- Change sensor conditions, including red plus object and bumper contact. Create rules, reorder them, predict and evaluate. Check that a first-matching rule wins.
- Confirm the teacher example, pseudocode and scenario results appear automatically; return to Student Mode and verify the previous student draft is restored. Reenter Teacher Mode, then move the near-object condition ahead of red to demonstrate priority failure.
- Enter five real trial records and check success counts and time summaries; download plan and report.
- Verify native dynamic export is clearly labeled experimental. Run `node test-dynamic.js` for pure decision tests.

- Check the Dynamic Challenge uses the same field, castle and robot artwork as the fixed planner, and the sensor overlays respond to changes.

## Native dynamic export

1. Open test-projects/Dynamic_Short_Import_Test.vrblocks in VEXcode VR. Check Dynamic Castle Crasher selection, Repeat 8, the Down Eye red condition, both bumper reporters joined by OR, the distance found reporter joined to the <= comparison by AND, and both nested branches. Run the short test.
2. If imported blocks are missing or disconnected, save a screenshot and the reopened native project for troubleshooting.
3. Open the two longer candidates and test several randomized layouts. Reset before each run. Record time, whether all castles were cleared, and whether the robot stayed on the field. Stop manually if it falls or gets stuck.
4. In Teacher Mode edit the rules, settings and fallback, export and compare the native program with the pseudocode and Python reference. Return to Student Mode. Confirm the prior student draft is restored.
5. Run node test-dynamic-export.js. Structural checks do not establish runtime compatibility.

## Tested dynamic reference cards

- In Student Mode verify the tested program cards are hidden. Enter Teacher Mode and verify both downloads are prominently displayed above Explore Sensors.
- Download both original projects and verify they still run. Load Basic Search: two rules, 300 iterations. Load Boundary-First: three rules, 500 iterations. Both use 50% velocity. Edit rules and confirm original downloads remain unchanged.
- The teacher reported both longer programs work in VEXcode VR; continue randomized trials to measure reliability.

## Rubric regression

- Load Basic Search and Boundary-First in Teacher Mode: all eight default scenarios should show green **Matches Rubric**.
- Move the near-object rule above red; red edge plus nearby object should still require review.
- Change an explicit bumper rule to search; the contact-without-distance case should require review.

- Enter Teacher Mode from an intentionally failing student draft; verify eight green cells and no review messages without clicking Run scenario checks. Repeat with Teacher Mode already active on page load. Exit and reenter after editing the reference; the default should pass again.

## Release check

- Verify all three pages display the shared Castle Crasher favicon and version 1.3.0.
- Before publishing, confirm the local and Chromebook experience and check all relative asset links.

## Teacher Access password

- In a new tab, try an incorrect password, then Cancel; teacher solutions must remain hidden.
- Enter the correct classroom password and confirm the banner and solutions appear. Navigate between the two labs; Teacher Mode should remain active in the same tab.
- Return to Student Mode; navigate back and forth, including browser history. The teacher sections must remain hidden until unlocked again.
- Verify both default dynamic teacher examples still show eight green Matches Rubric results.

## Programming Resources page

- Check all three navigation links and active-page indicators on every page.
- Verify browser titles use `Page Name | VEXcode VR Castle Crasher Lab`.
- Check the shared theme, icon, version, internal section links, official links, and mobile layout.
- Unlock Teacher Mode on any page, navigate to Resources and back in the same tab, and confirm the mode persists. Exit Teacher Mode on Resources and confirm the activity solutions are hidden.
- Confirm Resources contains practice examples only, not complete tested challenge solutions.
- Confirm fixed and dynamic exports, six tested reference projects, and three regression suites are unchanged.
