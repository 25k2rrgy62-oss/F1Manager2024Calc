# Pit Wall: F1 Manager 2024 Setup Calculator

A car setup calculator for **F1 Manager 2024**. Enter the setup you ran and what the driver said about it, and it works out the next setup to try.

It is one static page (`index.html`). There is no server and no account, and it works offline if you open the file directly.

## How to use it

1. Tap the big track name to pick the track, and pick the driver under it. Each driver has their own track, since every driver ends up with their own setup. **Next track** moves the drivers at that track to the next round, with no warnings: each driver's runs are saved per track within a season. Going past Abu Dhabi starts a new season: every track starts fresh, and **Use last season's setup** puts back where that driver finished at that track last year. Drivers are the 2024 grid, grouped by team. To add your own, choose **New driver…** and type a name. The **Team** picker next to it sets the team for any driver: one of the 2024 teams, or **New team…** to make your own with a name and colour. Your drivers and teams are remembered for every slot, and **Edit** renames them or changes the colour.
2. The sliders start on the base setup for that track (the small notch on each slider marks it). Put the same values on the car in the game.
3. Run a practice stint. For each of Oversteer, Braking, Cornering, Traction and Straights, tap what the driver said: **Optimal**, **Great**, **Good** or **Bad**. Leave an area blank if the driver hasn't rated it yet.
4. Press **Find next setup** (under the feedback). The run is saved and the sliders move to the next setup to try. A **Changes for run N** checklist at the top of the Setup panel lists each setting to change, how many clicks and which way; tick them off as you set them in the game.
5. Repeat until all five areas are Optimal. Each setting that changed since the last run is highlighted with how many clicks and which way, plus a dashed ring on the slider where it was. **Clear all** (next to Driver feedback) wipes this driver's feedback and runs at the current track and goes back to the base setup. The bar at the bottom shows how many of the 1,012,095 possible setups are still left.

Each driver has its own tab with its own track, setup and runs. The page takes on the selected driver's team colour, and feedback uses timing-screen colours: purple Optimal, green Great, yellow Good, red Bad. Everything is saved in your browser. The page has no ads and no tracking. It is built for phones first, has light and dark modes (it follows your phone's setting until you tap the sun/moon button), and can be added to your home screen with its own icon.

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

### Setup ranges

| Setting | Range | Step |
|---|---|---|
| Front Wing Angle | 0.0 – 10.0 | 0.5 |
| Rear Wing Angle | 9.0 – 16.0 | 0.5 |
| Anti-Roll Distribution | 9:1 – 1:9 | 1 |
| Tyre Camber | −2.70° – −3.50° | 0.05° |
| Toe-Out | 0.00° – 1.00° | 0.05° |

## Hosting

`.github/workflows/pages.yml` publishes the page to GitHub Pages on every push to `main`.

Inspired by [f1setup.it](https://f1setup.it). Unofficial fan tool, not associated with Formula 1 or Frontier Developments.
