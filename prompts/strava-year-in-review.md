This prompt turns a year of Strava data into three things to post: a 13-slide Instagram carousel, the same slides for an X thread, and a video of every route drawn on a dark map of your town.

Claude does all of it. It pulls the activities through the Strava connector, does the maths in Python, lays the slides out on a design canvas and renders both videos.

## Before you start

- **Connect Strava** in Claude, under Settings → Connectors. Every number comes from your account.
- **Allow `server.arcgisonline.com`** under Settings → Capabilities. It serves the dark street map under the video. On a Team or Enterprise plan, your admin does this.
- **Pick one black-and-white portrait** for the cover. A black background and a centred face work best.

## How to use it

1. Open a new chat in Claude and attach the portrait.
2. Paste the prompt and fill in the five lines at the top: your name, the language for each platform, the year, your website or handle, and anything Strava can't know, like race placings.
3. Leave the rest as it is. Claude tells you which statistics it will show, then starts.
4. Give it 30 to 60 minutes. Most of that is pulling data and rendering the two videos. If the map host is blocked, it renders the video without a map and tells you.

## The prompt

```prompt
# Strava Year in Review: Instagram carousel, X post and route animation

## 0. My details (fill in)
- NAME: [your first and last name]
- INSTAGRAM LANGUAGE: [e.g. Croatian]. X LANGUAGE: [e.g. English]. Use each language's number format (Croatian: 5.251 km, 3,4 W/kg; English: 5,251 km, 3.4 W/kg).
- YEAR: [e.g. 2026] (from 1 January to today)
- HANDLE or website: [e.g. yoursite.com]
- FACTS Strava cannot know (optional): [race placings, goals]. Never invent placings, wins or plans I did not give.
- I attached one black-and-white portrait for the cover.

Build four things from my Strava data: (1) a 4:5 Instagram carousel (1080x1350), (2) a 16:9 X post set (1600x900, posted 4 images per post as a thread), (3) a year-long route animation on a real dark street map in 4:5 for the carousel's last slide, (4) the same animation in 16:9 (1920x1080) for X. No stories. Before building, tell me in one short message which statistics you will show, then go.

## 1. Data (Strava connector)
- Pull every activity of YEAR with list_activities: range_start/range_end for the year, ordering StartDateLocalAsc, first=100, include_tags=true, use_preferred_units=true; follow end_cursor until has_next_page is false. Large results are saved to files: copy each page to a working folder and do all maths in Python, never by hand.
- Pull the same date range again with include_polyline=true for route shapes (split the range if a page gets too big).
- Also call get_athlete_profile, get_athlete_zones, get_active_streak, get_gear, and get_athlete_best_efforts for YEAR (max 16 lookups per call: query Run, TrailRun and Ride/VirtualRide separately).
- De-duplicate: a trainer Ride (is_trainer) that starts within 3 minutes of a VirtualRide is the same session; keep the VirtualRide.
- Sports: run = Run + TrailRun; bike = Ride + VirtualRide; gym = everything else (WeightTraining, Workout).
- Races: activities tagged Race, or whose name is clearly a race (event name, year in the name, DNF). Use only Strava data plus what I wrote in section 0.
- Heart-rate zones: get_activity_streams with streams=[heart_rate] and resolution=12 for every run and ride (batches of at most 16 parallel calls; on a rate-limit error wait and continue; if there are more than 150, take every second one). Drop the first sample, weight each sample by moving_time / samples, bin with my zones from get_athlete_zones. Average HR x moving time gives the heartbeat estimate.
- Home = the most common start location; home routes = outdoor GPS activities starting within ~15 km of it.

## 2. Statistics to compute
- Totals: activities, km, moving hours, active days out of days so far, real-ground climbing (exclude VirtualRide), kcal.
- Per sport: count, km, hours; road vs trail runs; outdoor vs indoor rides (km each).
- Consistency: longest daily streak with dates, longest rest gap ("never more than N rest days in a row"), weekly streak from get_active_streak, most and least common weekday.
- Hardest day (sum of relative effort), longest day (elapsed time), hardest week (relative effort), biggest week (hours), most-climbing week (all ISO weeks, with date ranges), hardest month and biggest month, hours per month.
- Best efforts for YEAR (1 km to marathon, trail distances), cycling power 5 s / 1 min / 5 min / 20 min / FTP and W/kg, longest ride, max speed.
- Best run, best ride, total segment PRs, kudos, the activity with most kudos and most PRs.
- Odd numbers: steps (run cadence x moving time), pedal strokes (ride cadence x time), heartbeats, climbing in Everests (8,849 m) and in climbs of my local highest peak, earliest start time, share of sessions before 7:00, coldest and hottest run (weather), sessions in rain, km on my most-used shoe this year, Zwift km.
- One distance comparison: the great-circle distance (haversine, city-centre coordinates) from my home city to a well-known city that is just under my run total.

## 3. Editorial rules
- No fluff, slogans or motivational lines. A subtitle is a fact or nothing ("1,410 km outside · 1,834 km on the trainer").
- No calculation footnotes on slides; explain methods only if I ask in chat.
- No workout titles, no race placings unless given, no future plans, no headline like "stats nobody else has".
- Approximate figures carry "~".

## 4. Design system (Design artifact canvas)
One canvas, two pages: "Instagram post 4:5" (1080x1350 artboards, INSTAGRAM LANGUAGE) and "X post 16:9" (1600x900 artboards, X LANGUAGE). Look: black and white, editorial, like a code editor on grid paper.
- Light slide: background #FFFFFF with 2 px #ECECEC grid lines every 60 px. Dark slide: #0A0A0A with #1B1B1B grid lines. Text #000 / #FFF; muted #555 and #6B6B6B (light), #8A8A8A and #9A9A9A (dark).
- Fonts (Google Fonts): Inter Tight 800/900 for headlines (letter-spacing -0.045em, line-height 0.94); JetBrains Mono for labels and data.
- Kicker at top-left: a 56x4 px bar, then mono 22-26 px, letter-spacing 0.3em, "NN / SECTION".
- File box: 3 px border, radius 16, a filename tab sitting on the top border (mono 24-26 px bold, 3 px border, radius 9, e.g. "run.md"); rows with a 54 px line-number gutter (#ABABAB, 2 px dotted right border); content mono 26 px / 38 px line height. Section headers are black pills "## Title". Key-value rows: label left, bold value right.
- Instagram: page disc at the bottom (full-width 5 px rule with an 88 px circle holding a two-digit number, alternating filled and outlined) at y=1236; keep text 80 px from the edges (the profile grid crops 4:5 to 3:4, ~34 px per side).
- X: two columns: left (x 80-720) kicker, headline, subtitle and a small box; right (x 820-1520) the main exhibit. A slide counter "NN / 13" in mono at the top right instead of a disc. Keep everything between y 60 and 840: a 4-image post crops each 16:9 image towards 2:1 in the timeline.
- Charts are monochrome: the maximum in solid black, a second highlight in a diagonal hatch, the rest white with a black border.
- Fit-check every artboard: rows x line height + padding must fit; labels that must stay on one line get white-space:nowrap.

## 5. Slides (same 13, same order, on both pages)
1. Cover (dark): my portrait; behind my head the elevation profile of my hardest climb as one thin white line (masked so it passes behind me, fading out before the shoulders). Instagram: portrait full-bleed, "YEAR." 280 px at x=84, a strip of 4 stats under a white rule. X: portrait on the right half fading into black on its left edge, "YEAR." 250 px on the left, one factual line, the 4-stat strip.
2. Totals: headline = total km; subtitle = sports and date range; a 3-part bar of hours share (run solid, bike hatched, gym white); box with totals, per sport and one comparison.
3. Day by day: headline "Never more than N rest days in a row."; a 12 x 31 calendar heatmap (Instagram 22 px cells / 4 px gap, X 18 px / 3 px; 5 shades by minutes: 0, under 45, 45-90, 90-150, over 150; race days with a white dot; future days dashed); legend; consistency box.
4. Running: headline = run km; subtitle = the great-circle comparison with its km; box with volume, road/trail, time, climbing (= N x local peak), steps, best efforts.
5. Cycling: headline = bike km; subtitle = outdoor km · indoor km; box with outdoor/indoor, power bars scaled to the 5 s value, W/kg, longest ride, max speed.
6. Gym: headline = number of strength sessions; subtitle = total time · average per session; small box; sessions-per-month bar chart.
7. Heart rate: headline "X% in Z1-Z2." (en dash in a span with letter-spacing 0); 5 zone rows (label column 150-185 px, bpm range on one line, bar 58-72 px, % and hours on the right); box with run %, bike %, average HR, ~heartbeats.
8. Races: headline "N start lines."; subtitle = race km · climbing · time; a list box with each race's mini route drawn as SVG from its polyline (70-112 px), date · km · climbing, name, finish time on the right; a DNF gets a black tag and no time.
9. Story of the year (dark): if a DNF is followed by a finish, show date and place, race name, an outlined "DNF." (text stroke), a log box (stopped at km, climbing, time, kcal), "N days later →", then the next finish in three lines ending with its time. Otherwise the biggest breakthrough in the data.
10. Hardest: headline "Hardest."; box with day, longest day, three weeks, two months; hours-per-month chart.
11. Best: headline "Best."; best run and best ride with a 160-200 px route drawing, kicker line, name, key numbers; records box.
12. Small numbers: kicker only, no headline; one box of about 12 odd facts, centred.
13. Every line (dark): headline "All routes around [home town]."; every home route, runs solid white 3.5 px at 32%, rides dashed 2.5 px at 45%, bounding box clipped to the 1-99.5 percentile; legend with counts.
14. Instagram only: the 4:5 animation uploaded as an asset and placed full-bleed in a video element (autoplay, muted, loop, playsinline, controls). It is the last slide. On X the 16:9 video is its own post at the end of the thread.

## 6. Route animation
- Allow-list needed: server.arcgisonline.com. Basemap = Esri Canvas/World_Dark_Gray_Base (no labels, zoom = ceil) plus Canvas/World_Dark_Gray_Reference (labels, zoom = floor, 80% alpha), from /ArcGIS/rest/services/LAYER/MapServer/tile/{z}/{y}/{x}. Prefetch every tile the camera path needs (12 threads). Darken the base: out = (v - 12) x 0.74. Do not use CARTO tiles; they now need a key. If no map host works, render without a basemap and say so.
- Project routes in Web Mercator so they sit exactly on the streets. Use only outdoor GPS activities in my region; break a polyline where consecutive points are more than ~3 km apart (GPS jumps, ferries).
- Render with Python (pycairo for lines, Pillow for text), pipe raw frames to ffmpeg: H.264, CRF 18, preset veryfast, yuv420p, faststart, 30 fps. Two files: 1080x1350 (INSTAGRAM LANGUAGE) and 1920x1080 (X LANGUAGE), same timeline.
- Timeline: 1.6 s intro (fade from black), the year mapped linearly to 30 s, 4.4 s outro. Each route draws in 0.42 s (ease-out cubic) with a white glowing head (circles r 34/18/9/4.5 at alpha .06/.16/.45/1), flashes, then settles to 48% (runs, 3.4 px) or 34% (rides, 2.4 px, dashed 6/6).
- Featured moments: every race plus the single biggest ride outside the home view. The date pauses, the camera flies in over 1.0 s, the route draws in 1.25 s at 5 px solid, the moment lasts 1.6 s, and a white chip shows "RACE · Name" or "LONGEST RIDE · Place · N km" (mono 28 px bold).
- Camera: a fixed home view (3-97 percentile of home routes); never zoom for ordinary rides. Fly-ins use smoothstep with a zoom-out bump; if two moments are under ~1.2 s apart, fly straight between them through a wider view that includes home. The end settles on home with a glow pulse.
- Overlay: a black top gradient behind the text; kicker = just YEAR; the date large (Inter Tight 800, 100 px for 4:5, 92 px for 16:9; month in that video's language, Croatian genitive); a year progress bar across the width with month ticks; a solid black bottom panel with a 4 px white rule and three counters (run km, bike km, activities, counting every activity); outro shows "YEAR." and "N routes". Map credit "Esri, HERE, Garmin, © OpenStreetMap" in mono 14 px #4E4E4E, bottom right. No other labels (no "Strava", no region name).
- Before the full render, render about 5 stills at the busiest moments and look at them; fix, then one full render per size.

## 7. Workflow
- Save data to files and compute in code. Publish the canvas index and the first artboard first, then the rest in small batches.
- Hand over: the canvas link, both MP4 files, the cover as a JPG, the X thread order (posts 1-3 with 4 images each, post 4 with slide 13 and the video), and two lines on what is estimated.
```

## Why it's written this way

**The numbers are computed in code.** Every page of activities goes to a file and the maths runs in Python. Added up by hand across a few hundred activities, the totals drift.

**It says what not to write.** No slogans, no invented placings, no plans. Every subtitle is a fact or there is no subtitle.

**The design is spelled out.** Colours, fonts, sizes and safe areas for each platform are all in the prompt, so the slides look the same every year and nothing gets cropped in the feed.

**It checks before it renders.** Claude renders five stills at the busiest moments of the video and looks at them before the full render.
