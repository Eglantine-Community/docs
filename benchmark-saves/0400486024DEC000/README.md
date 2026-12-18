# The Legend of Zelda: Ocarina of Time (`0400486024DEC000`)

This suite contains 15 title-save exports, including each export's `account.sav`,
`option.sav`, and six slots. Open `suite.json` in the benchmark launcher and set
the games directory to the directory containing the NUP named in the suite.
The runner uses the default 660-present right-stick sweep in each case.

The `-01` through `-06` case suffixes select positions in the game's load menu,
which may sort saves differently from the on-disk `slot_00` through `slot_05`
names. Scene labels come from the source archives. They do not prove that
every slot in an export opens in the same scene. Game versions and actual live
starting views have not been verified. Check `start.png` and the video for the
selected case before using its performance results.

The default variants are Emulated GPU and VTX-HLE, so selecting every case
schedules 180 trials. To check one scene first, select `oot-hyrule-field-01`.
The runner restores each archive into an isolated copy of the user's title
save directory, using the destination found by `save.target: "auto"`.
