# NX2 benchmark save bank

The [source directory](https://github.com/Eglantine-Community/docs/tree/master/benchmark-saves)
holds shareable title-save exports, their launch suites, and optional recorded
input. The [benchmark save-bank page](https://docs.eglantine-emu.org/nx2/save-bank/)
documents them; the Emulator repository contains the runner and that page's
source.

Copy `_template/` into a directory named by the game's uppercase, 16-digit
program ID. Adapt `suite.json` and the scene folder for the game. Add only the
contents of the title save directory, under `scenes/<scene>/save/`:

```text
benchmark-saves/<PROGRAM_ID>/
├── suite.json
└── scenes/<scene>/
    ├── README.md
    ├── save/
    └── input.txt or input.json (optional)
```

In the scene's README, record the game version, required update/DLC, language,
slot or checkpoint, expected starting view, and which graphics variants you
verified. Use `save.target: "auto"` for published suites so they don't contain
your local profile ID. The downloader creates a local save first; the runner
uses the local save directory only to locate the destination in a private NAND
copy.

Keep the camera sweep by omitting `input_file` and `measure`. For a recorded
route, put the player-one TAS export next to `save/` and set `input_file` to its
path relative to `suite.json`. A frame-timed JSON input file works too.

Share only title-save data you have permission to redistribute and have checked
for profile names, other personal data, and third-party content. Keep game dumps,
firmware, keys, and full NAND copies out of the bank.

When a game folder is ready to publish, package it from the tagged revision and
link the versioned download from the benchmark save-bank page. The template is
starter material; it contains no playable save.
