This one is for a single run or ride. You name the activity, and Claude sends back an 8-second Instagram story and a still of its last frame.

The route draws itself on a dark street map. Then the distance, the splits, the heart-rate zones and a few smaller numbers fade in. The style is the same black-and-white terminal look as the [year in review](/prompts/strava-year-in-review).

## Before you start

- **Connect Strava** in Claude, under Settings → Connectors.
- **Allow `server.arcgisonline.com`** under Settings → Capabilities, for the map. If it's blocked, the story renders on a plain dark card instead.
- **Download [story.py](/prompts/strava-story/story.py).** It's the renderer: Python with pycairo, numpy, Pillow and ffmpeg. The prompt doesn't redraw the story from scratch each time. It runs this script, so every story comes out the same.

## How to use it

1. Open a new chat in Claude and attach `story.py`.
2. Paste the prompt and say which activity: "my last run", or "my Split half marathon".
3. Claude pulls the data, runs the script and sends back the MP4 and the PNG.
4. Post the MP4 to your Instagram story.

## The prompt

```prompt
Make my Strava share story for [my last run / activity name or date] with the attached story.py. Language: English (or Croatian: lang "hr").

1. Find the activity with list_activities (newest first, use_preferred_units=true, include_tags=true) or search_activities if I named it. Note its id, sport_type, start_local, distance, moving_time, elevation_gain and gear_id.
2. Call get_activity_streams for that id with streams [time, location, heart_rate, distance, altitude, velocity_smooth, cadence] and NO resolution (full detail). The result is large and gets saved to a file: copy that file to streams.json. If it is shown inline instead, save it to streams.json yourself.
3. Call get_athlete_zones and take the heart-rate zone upper limits for Z1-Z4 (the max of zones 1-4) as hr_zones.
4. Year context: list this year's activities up to and including this one (list_activities with range_start = 1 January, paginate) and count those of the same sport (Run + TrailRun, or Ride + VirtualRide) = nth; sum their distance = ytd_km.
5. Gear: get_gear, find gear_id, use "brand model" (or the gear name) only, no mileage.
6. Write meta.json with these fields:
   - name: "Story-<sport>-<yyyy-mm-dd>", the file name for the MP4 and PNG
   - sport: "run" or "ride" (decides pace vs speed and split length)
   - lang: "en" or "hr"
   - date: like "9 Dec 2026", shown as written
   - year: e.g. 2026
   - distance_km, moving_time_s, elevation_m: from the activity summary
   - hr_zones: upper limits of Z1-Z4 in bpm, e.g. [131, 152, 162, 169]
   - nth, ytd_km: from step 4
   - gear: brand and model only
   Optional overrides: zones (five whole percents) and splits (seconds per split) replace the values computed from the streams.
7. Install what is missing (pip install pycairo numpy pillow --break-system-packages; ffmpeg must exist), then run:
   python3 story.py --streams streams.json --meta meta.json --out ./out
8. Look at the PNG before sending. Send me the MP4 and the PNG, with one line on anything that could not be computed (for example no heart rate).
```

## Why it's written this way

**A script, not a description.** Asked to design a story from a description, Claude makes a slightly different one every time. With the renderer fixed in `story.py`, the prompt only has to fetch the numbers, so every story looks like it belongs to the same feed.

**Full-detail streams.** The splits, the heart-rate zones and the route all come from the raw streams, not Strava's summary. Without a resolution, Strava sends every point, so the line follows the streets and the splits are exact.

**It looks before it sends.** Claude checks the PNG first. A missing heart rate or a wrong year count shows up there, and it tells you in one line.
