# ShotLab: Browser Pose Basketball

ShotLab is a camera-controlled basketball shooting simulator hosted on GitHub Pages. It uses MediaPipe Pose Landmarker Lite to estimate a basketball shot from the shoulder, elbow, and wrist. Choose Classic for 2D play or 3D for a full court with three camera angles and rigid-body physics. No controller, API key, or backend is required.

## Play on GitHub Pages

1. Open https://aaron-ragsdale.github.io/shotmaker/ in Chrome or Safari.
2. Pick a **mode** (Classic or 3D), a **view** (Side or Behind in Classic; First person, Behind or Side in 3D) and a **look** (Arcade or Realistic) with the switches in the header. Your choices are remembered. Side view shows the shooter from the side. Behind view is first person: you look at the hoop over the ball. The court is drawn in true perspective, with the painted key, free-throw circle and 3-point line fanning out toward you and the hoop high above eye level. The arms stay big and close to you and get tall, like a real shot-cam. The ball is gathered to a set point in your shooting hand with your guide hand at its side. Both arms rise with the ball: your shooting hand ends up high with the ball resting above it, off to your shooting side, and your guide hand stays up beside it, open. At the top your wrist pushes forward (the hand tips away and the fingers hang over in a gooseneck) as the ball leaves your fingertips and arcs down to the hoop, which stays visible between your arms.
3. Press **Enable camera** and allow camera access. Stand 4 to 8 feet back so your shoulder, elbow, and wrist stay visible in the camera inset.
4. Face the camera with both shoulders visible. Bend your elbow and bring the ball up, at your chest or forehead; you don't need to hold still. Drive up, extend and snap your wrist to release, then hold the follow-through. Pull back down before the release for a pump fake: the ball stays in your hands. Lower your arm between shots. The camera inset shows the current phase, power and aim.
5. Open **Setup** to change shooting arm, release sensitivity, **shot strength**, difficulty (Arcade or Form challenge), tracking speed (Standard for Mac, Smooth for iPad), processor (GPU or CPU), the target arc, and sound. Tracking speed and processor apply the next time you enable the camera.
6. Track makes, accuracy, and streak on the scoreboard. Download session data as CSV from **Setup**. Use **Demo shot** to test the court without your camera.

In Behind view, point your arm slightly left or right of the hoop to steer the shot. The ring on the backboard shows where the ball will cross it, and turns green when it is lined up. The Aim meter under the camera shows the same thing.

Click the camera inset to enlarge it while you get into position. **Full screen** hides everything except the court and controls.

## Practice modes

Use the selector below the court in either Classic or 3D. General works immediately. Both personalized modes share the same calibration on this browser for the selected shooting arm.

1. Choose **Personalized** or **Replication challenge**. Enable the camera if needed. Keep your position and framing consistent.
2. Follow the prompt for three center shots, three near (softer), three far (faster), three left and three right. Use the same starting position each time. Finish toward the indicated side of the mirrored screen. These are calibration motions only. They do not launch a ball or change the scoreboard.
3. Each target uses the median of three releases. If a target is too close to center or goes in the wrong direction, repeat that group. Lower your wrist between attempts.
4. The completed profile is stored locally, separately for each arm. Recalibrate when switching players or changing camera position. Cancel keeps any previous completed profile. Reset session clears scores and restarts any unfinished calibration.

**Personalized** maps your center motion to 100% power, straight ahead and a 55° virtual launch. Near and far map to 80% and 120% using peak wrist speed. Left and right map to ±8° using wrist displacement relative to your shoulder. A small zone around center absorbs jitter. Forearm tilt adjusts the launch angle. Shot strength and finger adjustments are bypassed in calibrated play.

**Replication challenge** scores ten releases against the center reference independently of makes and misses. Each measure starts at 20 points and loses points linearly with absolute difference, down to zero. The initial tolerances for losing all 20 points are 2 shoulder widths/s for peak rise, 0.55 shoulder widths for lateral travel, 35° for forearm tilt, 45° for elbow angle and 0.65 shoulder widths for wrist height. These are game settings, not validated measures of technique. Use **New round** to repeat. CSV includes the five measurements, round attempt, match score and cue for challenge shots.

## 3D mode

The **3D** switch in the header turns the game into a Three.js court with Rapier physics. Both modes use the same camera input, shot trigger, power, aim and coaching. In 3D, the shooting elbow tucks under the ball as the wrist loads. The guide hand opens away from the ball before release. The ball rolls toward the fingertips and the wrist folds into a held follow-through. The animation mirrors for left-handed shooters.

Use **Demo shot** in First person to see the hand placement, then try Side to see the elbow and wrist timing. The game animates the fingers from the shot phase. It does not replay individual finger movements from the webcam.

- **Same shot, real physics.** 100% power at 55° is still a perfect shot from any distance (the game solves the launch speed for the distance you are shooting from). Angle and power move the range independently, and aim steers left and right, just as in Classic.
- **Rim and backboard.** The rim is a ring of collision spheres, the backboard is a solid slab, and the ball has backspin. Rim-outs, rattle-ins and bank shots come from the physics rather than a script. The result labels (Swish, Bucket, Bank shot, Rattles in, Rim out, So close, Short, Long, Wide left/right, Air ball) are read from what the ball actually did.
- **Hoop size follows Difficulty.** Arcade uses a hoop about 40% wider than regulation and Form challenge about 14% wider, which gives the same forgiveness as Classic (roughly ±3% power and ±3° aim in Arcade). Tick **Regulation-size hoop** in Setup for the real 45.7 cm rim. It is much harder.
- **Practice distances.** The Practice pill (top left) switches between Free throw (4.57 m / 15 ft), Mid-range (5.80 m) and Three-point (7.24 m). Farther shots are genuinely harder for the same arm jitter.
- **Cameras.** First person looks from just behind your shoulders so your forearms and hands rise into view and the head tilts up toward the ball as you load. Behind is an over-the-shoulder camera, and Side is a broadcast view of the whole arc. All three use the same physical release point, so they play identically.
- **Release card.** After each shot the Release card shows the angle, power (1.00 = a perfect-power shot) and aim that were used.
- **ShotLab 23.** Choose 3D and Behind to see the uniform, or Side to see the full shooting motion. The character is built with procedural Three.js geometry on the original shooting rig. The uniform lettering was extracted from an original Higgsfield character design sheet and embedded in the game. No external asset service is needed during play.
- **Same player.** Skin tone and hair style apply to the 3D player. The shooting arm setting decides which arm shoots, and the aim ring on the backboard works as in Classic's Behind view.
- **Graphics quality** (Setup): High, Balanced (default) or Performance (no shadows). Lower it if the frame rate drops, especially on an iPad.
- **Nothing to download.** Every texture and model is generated in code. Three.js 0.170.0 and Rapier 0.17.3 load from `cdn.jsdelivr.net` the first time you use 3D (hovering the 3D button starts the download), so Classic users never pay for them.
- **Requirements.** 3D needs WebGL 2. If it is missing, or the libraries cannot load, the game says why and stays in Classic. Classic is unchanged.

## Deploy updates

In GitHub, open the `aaron-ragsdale/shotmaker` repository, replace the **root** `index.html` and `README.md` with the two files in this archive, and commit to `main`. GitHub Pages serves the `index.html` at the repository root (assuming Pages is configured for that branch/root). Reload the published URL after deployment.

## How it works

- MediaPipe Pose Landmarker Lite supplies 33 body landmarks. The game tracks the shooting-side shoulder, elbow, and wrist.
- The shot detector follows four phases: **loaded** (elbow bent, wrist above it), **rising**, **release** and **recover**. Extending the elbow never launches by itself. Once the arm is up and extended, the ball leaves when the wrist snaps over, or after the arm stays up for about 0.13 s. If the arm comes back down first, it is a pump fake and you are still loaded. Sensitivity changes the required speed, height and extension. Elbow angle uses MediaPipe's 3D landmarks, because a flat image misreads an arm pointing at the camera.
- In General, peak wrist speed alone sets power. Your first five shots set the speed that counts as 100%; after that it is fixed until you reset the session, switch arms or reload. Shot strength scales the result. How high your arm finishes sets the arc. Arcade has a sweet spot of about ±10% around your usual speed and ±4° of arm lean; Form challenge shrinks it to ±4% and ±2°.
- The on-court player uses a basketball shooting form: when your arm loads, the player bends the knees and lifts the ball to a set point above the forehead; when you release, the legs and arm drive up, the ball leaves the fingertips at the top of a small jump, and the wrist snaps into a follow-through.
- Exponential smoothing reduces landmark jitter; the tracking selector adjusts the pose inference interval.
- A made shot occurs when the descending ball crosses the simulated rim scoring window. The ball bounces off the backboard, and a ball that banks back into the window counts.
- Behind view uses the same physics as Side view plus a left-right axis. In General, aim is the sideways lean of your whole arm, forearm and hand, averaged over the last 0.13 s before release. Difficulty sets the aim sensitivity and the size of the hoop window (Arcade 34, Form challenge 25). A small side-trajectory inset shows the arc plus a top-down aim map; hide it in **Setup**. **Demo left** and **Demo right** in **Setup** test the ball direction. Power comes from wrist speed in the camera image, since a camera facing you cannot measure forward push.
- The ball can hit the rim ring and bounce, so rim-outs and rattle-ins both happen in either view.
- The dotted target arc shows a medium-high shot that drops into the hoop at full power. Hide it in **Setup** once you have the feel.
- **Finger tracking (optional second model).** In General, the Hand Landmarker refines a shot during the short release animation; the pose model always decides when you shoot. It only runs while you are loaded, so it costs no frame rate the rest of the time. A flick is judged against *your own usual flick* (learned over the session), so a typical shot keeps its pose-based power whether or not the model sees your hand well; only a clearly stronger or weaker flick nudges distance (up to ±4%), and only a clear sideways finger drift nudges aim (about 1° at most). **Hand search** looks in a window around your wrist instead of the whole frame, which makes small, distant hands much easier to detect; switch to Full frame if your hand is lost when your arm is high.
- **Player look.** Pick a skin tone and hair style in Setup. They are remembered, and apply to the player in Side view and to your hands in Behind view. Dark and light tones get an edge (a light rim or a soft halo) so they stay visible against the court.
- CSV export includes shot results, movement metrics, and (when the hand model is on) the finger flick, your usual flick, the finger-adjusted power and the final aim in degrees.

## Tests

`node --test tests/*.mjs` plays simulated shots and pump fakes through the detector in `index.html`. No install needed.

## MediaPipe / CSP troubleshooting

- This version uses the same MediaPipe browser import as the working REACH! game: `@mediapipe/tasks-vision@0.10.21/vision_bundle.mjs`, and its matching `/wasm` directory.
- If you still see an `unsafe-eval` or `script-src` error, open Chrome DevTools > Console and identify the exact script URL and CSP directive in the error. An `unsafe-eval` violation is not automatically caused by ShotLab's own source; it can be generated inside a dependency or by a browser extension. Do not broadly enable `unsafe-eval` without identifying the source.
- If the camera fails, grant camera permission for the HTTPS GitHub Pages URL.
- If the model fails, check that `cdn.jsdelivr.net` and `storage.googleapis.com` are accessible.
- If 3D mode will not start, it needs WebGL 2 and access to `cdn.jsdelivr.net` (Three.js and Rapier). Rapier is WebAssembly: if a strict Content-Security-Policy blocks it you will see a `wasm-unsafe-eval` message in the console. GitHub Pages does not set one by default.
- Display fonts load from `fonts.googleapis.com`. If they are blocked the game still works and falls back to system fonts.
- Camera capture is requested at 640×480, which the trigger thresholds were tuned on.
- If your arm isn't visible, improve lighting or change position. If inference is slow, use Smooth mode or try CPU.

## Privacy and limitations

Camera frames are analyzed by MediaPipe locally in the browser. This application does not upload video. Model and runtime assets are fetched from public hosting. The game doesn't track a real ball, ball spin, or precise 3D release velocity.
