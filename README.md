# Pit Wall: F1 Manager 2024 Setup Calculator

A car setup calculator for **F1 Manager 2024**. Enter the setup you ran and what the driver said about it, and it works out the next setup to try.

It is one static page (`index.html`). There is no server and no account. Once it has been opened, it works without signal, and when you are online it always loads the newest version.

## How to use it

1. Tap the big track name to pick the track, and pick the driver under it. Each driver has their own track, since every driver ends up with their own setup. **Next track** moves the drivers at that track to the next round, with no warnings: each driver's runs are saved per track within a season. Going past Abu Dhabi starts a new season: every track starts fresh, and **Use last season's setup** puts back where that driver finished at that track last year. Drivers are the 2024 grid, grouped by team. To add your own, choose **New driver…** and type a name. The **Team** picker next to it sets the team for any driver: one of the 2024 teams, or **New team…** to make your own with a name and colour. Your drivers and teams are remembered for every slot, and **Edit** renames them or changes the colour.
2. The sliders start on the base setup for that track (the small notch on each slider marks it). Put the same values on the car in the game.
3. Run a practice stint. For each of Oversteer, Braking, Cornering, Traction and Straights, tap what the driver said: **Optimal**, **Great**, **Good** or **Bad**. Leave an area blank if the driver hasn't rated it yet.
4. Press **Find next setup** (under the feedback). The run is saved and the sliders move to the next setup to try. A **Changes for run N** checklist at the top of the Setup panel lists each setting to change, how many clicks and which way; tick them off as you set them in the game.
5. Repeat until all five areas are Optimal. Each setting that changed since the last run is highlighted with how many clicks and which way, plus a dashed ring on the slider where it was. **Clear all** (next to Driver feedback) wipes this driver's feedback and runs at the current track and goes back to the base setup. The bar at the bottom shows how many of the 1,012,095 possible setups are still left.
6. If one of your answers can't be true alongside the others (a mis-tap, or the car in the game not matching the sliders), a red card under **Driver feedback** points to the answer or run that doesn't fit, says what the driver most likely said, and fixes it in one tap.

Each driver has its own tab with its own track, setup and runs. The page takes on the selected driver's team colour, and feedback uses timing-screen colours: purple Optimal, green Great, yellow Good, red Bad. Everything is saved on your device; **Your data** at the bottom of the page saves a backup file and restores it, for safekeeping or to move to another device. On iPhone, add the page to your Home Screen so Safari never clears its data. The page has no ads and no tracking. It is built for phones first, has light and dark modes (it follows your phone's setting until you tap the sun/moon button), and can be added to your home screen with its own icon.

## How it works

The game scales each of the five setup values to 0–1. Each feedback area is a fixed linear mix of those five numbers, and the driver has a hidden ideal value for each area. The feedback word tells you how far the run was from that ideal:

| Feedback | Distance from ideal |
|---|---|
| Optimal | under 0.007 |
| Great | 0.007 – 0.04 |
| Good | 0.04 – 0.10 |
| Bad | 0.10 or more |

Every run narrows the range the ideal can be in (the blue band on each feedback bar). The calculator then checks all 1,012,095 legal setups and suggests the one that sits inside every remaining range and closest to the middle of each.

The search always starts from all 1,012,095 setups: nothing is ruled out until the driver gives feedback. The track only decides the base setup you run first.

### Finding a mis-tapped answer

The driver's ideal is always one of the legal setups, so correct answers always leave at least one setup possible. When none is left, the calculator checks every setup against every answer. A setup that breaks exactly one answer is evidence that answer was mis-tapped, and its distance from that run shows what the driver most likely said. The answer with the most evidence is the one it points to. Setups that only break answers from a single run point to that run instead, which usually means the car in the game didn't have exactly the recorded settings. In simulated sessions with one mis-tapped answer, the answer it points to first is the wrong one 87% of the time, and the wrong answer is among the ones it names 98% of the time.

The feedback weights, setting ranges and thresholds match [f1setup.it](https://f1setup.it)'s F1 Manager 2024 model.

### Setup ranges

| Setting | Range | Step |
|---|---|---|
| Front Wing Angle | 0.0 – 10.0 | 0.5 |
| Rear Wing Angle | 9.0 – 16.0 | 0.5 |
| Anti-Roll Distribution | 9:1 – 1:9 | 1 |
| Tyre Camber | −2.70° – −3.50° | 0.05° |
| Toe-Out | 0.00° – 1.00° | 0.05° |

## Hosting

`.github/workflows/pages.yml` publishes the page to GitHub Pages on every push to `main`. `sw.js` is the service worker that keeps a copy for offline use: pages are always checked with the server first, so a new version shows up on the next load.

Inspired by [f1setup.it](https://f1setup.it). Unofficial fan tool, not associated with Formula 1 or Frontier Developments.
