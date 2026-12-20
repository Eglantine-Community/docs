# Hyrule Warriors: Age of Imprisonment (`04003F40232DE000`)

This suite contains a 100% completion `DATA.BIN` export. Open `suite.json` in
the benchmark launcher and set **Games directory** to the directory containing
the game file named in the case, or adjust `game` in a local copy of the suite.

The case injects `scenes/full-game-save/save/` into an isolated NAND copy. The
live starting scene, title/menu boot route, and game version have not been
verified; the suite currently waits at boot before the default camera sweep.
Check `start.png` and update the boot route before comparing performance
results.
