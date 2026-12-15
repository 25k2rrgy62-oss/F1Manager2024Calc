# Pit Wall: F1 Manager Setup Calculator

A car setup calculator for **F1 Manager 2024**, which also works with 2023 and 2022, and with two season mods for F1 Manager 24: wiechuz's **2025 Season DLC** and Sector 33's **2026 season mod**. Enter the setup you ran and what the driver said about it, and it works out the next setup to try.

It is one static page (`index.html`). There is no server, no account, no ads and no tracking, and it loads nothing from other websites. Once it has been opened, it works with no signal, and when you are online it always loads the newest version.

## How to use it

1. Tap the big track name to pick the track, and pick the driver under it. Each driver has their own track, since every driver ends up with their own setup. Drivers are the 2024 grid, grouped by team; choose **New driver…** to type your own. The **Team** picker sets the team for any driver: one of the 2024 teams, or **New team…** to make your own with a name and colour. Your drivers and teams are remembered, and **Edit** renames them or changes the colour. **Remove**, next to the Team picker (or *Remove this driver…* at the bottom of the Driver list), removes a driver and their runs after asking.
2. The sliders start on the base setup for that track (the small notch on each slider marks it). Put the same values on the car in the game.
3. Run a practice stint. For each of Oversteer, Braking, Cornering, Traction and Straights, tap what the driver said: **Optimal**, **Great**, **Good** or **Bad**. Leave an area blank if the driver hasn't rated it yet.
4. Press **Find next setup**. The run is saved and the sliders move to the next setup to try. **Changes for run N** at the top of the Setup panel lists each setting to change, how many clicks and which way; tick them off as you set them in the game.
5. Repeat until all five areas are Optimal. The bar under the feedback shows how many of the 1,012,095 possible setups are still left.
6. If one of your answers can't be true alongside the others (a mis-tap, or the car in the game not matching the sliders), a red card under **Driver feedback** points to the answer or run that doesn't fit, says what the driver most likely said, and fixes it in one tap.

**Next track** moves the drivers at that track to the next round of the calendar. Each driver's runs are saved per track within a season; going past the last round starts a new season, where every track starts fresh and **Use last season's setup** puts back where that driver finished there last year. **Clear all** wipes this driver's feedback and runs at the current track. Deleting a single practice run doesn't ask first; tap **Undo** in the message that appears to bring it back.

### Settings

The settings button (three sliders, top right) has:

- **Game:** F1 Manager 2024 (24 rounds), 2023 (23), 2022 (22, with Paul Ricard), the 2025 season from wiechuz's mod (24), the 2026 season from Sector 33's mod (23), or your own calendar: name it, pick the 2024, 2025 or 2026 grid, and tap the tracks in race order. Your pick sets the driver and team lists and the round order for Next track. Your drivers and runs are kept, and a driver who isn't on the chosen grid keeps the team they had in the nearest season.
- **Appearance:** Auto (follows your phone), Light or Dark. The sun/moon button switches quickly.
- **Style:**
  - **Livery:** the weekend card in a calm, deep version of your team's colour.
  - **Carbon:** neutral, with the team colour only as an accent.
  - **Midnight:** black and dim, for playing in the dark.

### The 2025 season mod

The 2025 option follows the real 2025 season as it opened in Melbourne: 10 teams, with Lawson at Red Bull, Tsunoda and Hadjar at Racing Bulls, Doohan at Alpine and Sauber still Kick Sauber, and the 24-round 2025 calendar. Every 2025 track is in F1 Manager 24, Imola included. Paul Ricard isn't in F1 Manager 24, so it isn't offered. The mod runs on F1 Manager 24 and keeps its setup system, so the setup maths and base setups are the same as for 2024. Pit Wall isn't connected to wiechuz.

### The 2026 season mod

The 2026 option follows the real 2026 season: 11 teams with Audi and Cadillac, the 2026 driver line-ups, and the 2026 calendar. Madrid's new circuit isn't a track in F1 Manager 24, so that round is left out (23 rounds), and Imola is gone. With the 2026 game chosen, the track picker and the calendar editor offer only the tracks in F1 Manager 24. Imola is still there (under Other tracks, or in your own calendar), and Paul Ricard, which isn't in F1 Manager 24, doesn't appear. A driver who is already at Paul Ricard keeps it until they move on. If your copy of the mod runs a different calendar, make your own under Game with the 2026 grid. The mod runs on F1 Manager 24 and keeps its setup system, so the setup maths and base setups are the same as for 2024. Pit Wall isn't connected to Sector 33.

Team colours are never painted raw across big areas. The page keeps the team's hue but sets a comfortable brightness and caps how vivid it gets, so even neon colours stay easy on the eyes and text stays readable.

**Your data** at the bottom of the page saves a backup file and restores it. On iPhone, add the page to your Home Screen so Safari never clears its data.

### Offline

After the first visit, the whole app (page, icons and font) is saved on the device. **Your data** shows "Ready to use offline on this device" once that copy is complete. With no signal the app opens and works as normal, and everything you enter is saved on the device as always. When you're back online, the next load picks up any new version.

## How it works

The game scales each of the five setup values to 0–1. Each feedback area is a fixed linear mix of those five numbers, and the driver has a hidden ideal value for each area. The feedback word tells you how far the run was from that ideal:

| Feedback | Distance from ideal |
|---|---|
| Optimal | under 0.007 |
| Great | 0.007 – 0.04 |
| Good | 0.04 – 0.10 |
| Bad | 0.10 or more |

Every run narrows the range the ideal can be in (the shaded band on each feedback bar), and the calculator counts which of the 1,012,095 legal setups are still possible.

### Choosing the next setup

Pit Wall's own method, **smart pick**, works like this:

1. Of the setups still possible, it takes a fair random sample.
2. For each candidate, it works out the five answers the driver would give for every sampled setup.
3. It picks the candidate whose answers split the sample most evenly, so the next run rules out as much as possible. An answer of all Optimal counts as finished.
4. The best few candidates are then polished by trying each setting a click or two either way.

In simulated sessions this takes 5–9% fewer runs than aiming at the middle of what's left. The typical session is four runs, including the base setup.

### Finding a mis-tapped answer

The driver's ideal is always one of the legal setups, so correct answers always leave at least one setup possible. When none is left, the calculator checks every setup against every answer:

- A setup that breaks exactly one answer is evidence that answer was mis-tapped.
- Its distance from that run shows what the driver most likely said.
- The answer with the most evidence is the one it points to.
- Setups that only break answers from a single run point to that run instead. That usually means the car in the game didn't have exactly the recorded settings.

In simulated sessions with one mis-tapped answer, the answer it points to first is the wrong one 87% of the time, and the wrong answer is among the ones it names 98% of the time.

### Setup ranges

| Setting | Range | Step |
|---|---|---|
| Front Wing Angle | 0.0 – 10.0 | 0.5 |
| Rear Wing Angle | 9.0 – 16.0 | 0.5 |
| Anti-Roll Distribution | 9:1 – 1:9 | 1 |
| Tyre Camber | −2.70° – −3.50° | 0.05° |
| Toe-Out | 0.00° – 1.00° | 0.05° |

## Data

The setup rules above (weights, ranges and feedback thresholds) are the game's own mechanics. The usual per-track ranges used to build each track's base setup come from the F1 Manager community's research into the game files, as published at f1setup.it. All of the app's code, including smart pick and the mis-tap finder, is Pit Wall's own.

## Hosting

`.github/workflows/pages.yml` publishes the page to GitHub Pages on every push to `main`, retrying if GitHub can't see the upload yet. `sw.js` is the service worker that keeps a copy for offline use: pages are always checked with the server first, so a new version shows up on the next load, and the font files are served from the saved copy.

The font is [Archivo](https://github.com/Omnibus-Type/Archivo) by the Archivo Project Authors, used under the SIL Open Font License 1.1 (`fonts/OFL.txt`). The two files in `fonts/` are the Latin and Latin Extended parts of the variable font; the second one only downloads when a name needs it.

Pit Wall is an unofficial fan tool. It isn't associated with Formula 1, F1 Manager or Frontier Developments.
