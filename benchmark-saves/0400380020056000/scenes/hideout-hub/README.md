# Hideout hub (late-game save)

- **Game version, update and required DLC:** Not verified. The save was
  provided for Splatoon Raiders discoloration testing.
- **Language:** English UI prompts (`X Menu`, `+ Gear`).
- **In-game save slot / checkpoint:** Single `save.dat` at the Hideout hub
  (player level 21 in the source capture). The Treasure Map has Alphreydo
  (Aphreydo) Buried Ruins on Spata Island and Bowtlode Temple available.
- **Initial position and camera orientation:** At the dock in the Hideout hub,
  default camera.
- **Expected view at the start of measurement:** Hub gameplay with the X Menu
  and + Gear prompts visible; verify `start.png`.
- **Input:** Boot waits for the title prompt, presses `ZL + ZR`, waits for the
  hub `Menu` text checkpoint, then holds neutral for 600 presents. No camera
  sweep is used.
- **Eglantine build and graphics paths verified:** Loaded in the Splatoon
  Raiders temple discoloration investigation (emulated GPU); the benchmark
  suite route itself has not been validated end-to-end.

## Discoloration reproduction notes

The save was attached with these steps for the temple discoloration:

- **Variation A:** Visit Aphreydo Buried Ruins, then exit. Visiting Bowtlode
  Temple and exiting cures the discoloration.
- **Variation B:** Visit Aphreydo Buried Ruins and beat it, then visit Bowtlode
  Temple and exit twice to cure the discoloration.

`save.dat` contains only the title save data. It contains no profile, NAND,
firmware, keys, or game dump.
