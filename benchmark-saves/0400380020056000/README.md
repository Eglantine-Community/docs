# Splatoon Raiders (`0400380020056000`)

This suite contains a late-game `save.dat` export from the Hideout hub. The
save has access to the Treasure Map, including Alphreydo (Aphreydo) Buried Ruins
on Spata Island and Bowtlode Temple. It is the save submitted for the Splatoon
Raiders temple discoloration investigation.

Open `suite.json` in the benchmark launcher and set **Games directory** to the
directory containing `SplatoonRaiders/SR.nup`, or adjust `game` in a local copy
of the suite. The case injects `scenes/hideout-hub/save/` into an isolated NAND
copy, presses `ZL + ZR` at the title screen, waits for the hub menu prompt, and
holds the controller neutral for 600 presents.

The game version, update/DLC requirements, and exact load timings have not been
verified. Check `start.png` before comparing performance results. To reproduce
the colour bug, enter Alphreydo Buried Ruins and exit (Variation A), or visit
Bowtlode Temple (Variation B); see `scenes/hideout-hub/README.md`.
