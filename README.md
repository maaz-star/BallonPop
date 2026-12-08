# Balloon Pop!

## 1. Project Title

**Balloon Pop! — Pop to the Top**

## 2. Project Description

Balloon Pop is a small browser game made with HTML, CSS, and plain JavaScript. Colorful balloons rise through the play area. The player taps or clicks them to earn points before the 30-second round ends. It works as a static website and does not need a server or installed packages.

## 3. Objective of the Game

Pop as many balloons as you can in 30 seconds. Each balloon is worth one point. Try to beat your best score.

## 4. Technologies Used

- **HTML5** gives the page its headings, game area, buttons, and score display.
- **CSS3** styles the page and animates the rising balloons and pop effects.
- **Vanilla JavaScript** creates balloons, handles input, updates the score and timer, and saves the best score.
- **Web Audio API** makes a short pop sound without an audio file.
- **localStorage** keeps the best score in this browser.

## 5. Features

- Responsive layout for desktop, tablets, and phones.
- Mouse, touch, and pen input through pointer events.
- Random balloon colors, positions, and floating speeds.
- 30-second timer, live score, and game-over screen.
- Restart button, mute button, visual +1 effect, and generated pop sound.
- Best score saved between visits in the same browser.
- No external game libraries or backend.

## 6. Project Folder Structure

```text
balloon-pop-game/
├── index.html
├── style.css
├── script.js
└── README.md
```

## 7. How to Run the Project Locally

1. Keep all four files together in one folder.
2. Open `index.html` in a modern browser such as Chrome, Edge, Firefox, or Safari.
3. Press **Start Game**. No installation or local server is required.

## 8. How to Play

Press **Start Game**, then tap or click balloons as they float upward. Press the sound button to mute or unmute the pop sound. When time runs out, choose **Play Again** to start a fresh round.

## 9. Game Rules

1. Click or tap a balloon to pop it.
2. Every popped balloon gives 1 point.
3. You have 30 seconds to score as many points as possible.
4. Try to beat your best score!

## 10. Explanation of How the Game Works

When a round starts, JavaScript resets the score and timer, creates the first balloon, and starts two repeating timers. One timer creates new balloons. The other subtracts one second from the clock. Each balloon is a button placed at a random horizontal position and given a random color and CSS animation duration. Its animation moves it from below the play area up and out of view.

When a balloon receives a pointer press, JavaScript adds one point, shows a small +1 effect, plays a sound if sound is enabled, and removes the balloon. A balloon is only scored once. When the clock reaches zero, both repeating timers stop, remaining balloons are removed, and the game-over screen appears.

## 11. Explanation of HTML, CSS, and JavaScript Roles

- **HTML (`index.html`)** provides the game structure and the controls that the player sees.
- **CSS (`style.css`)** controls colors, spacing, responsive layout, and balloon/pop animations.
- **JavaScript (`script.js`)** makes the controls interactive and manages the round state, score, timer, audio, and saved best score.

## 12. Important JavaScript Functions

- `startGame()` resets the round, clears leftovers, and starts the balloon and clock timers.
- `spawnBalloon()` creates and positions a balloon with a random color and speed.
- `popBalloon()` scores a balloon, displays the +1 effect, and plays the sound.
- `tick()` updates the remaining time once each second.
- `endGame()` stops the round, saves a new best score, and displays the final result.
- `stopTimers()` clears both repeating timers so restarting does not duplicate them.
- `toggleSound()` changes the mute setting.

## 13. Score and Timer Logic

The score begins at zero. A balloon's pointer event increases it by one immediately. The round begins at 30 seconds; a one-second interval subtracts from the remaining time and updates the display. At zero, `endGame()` stops the interval and balloon generator.

## 14. How the Best Score Is Stored Using localStorage

At page load, `readBestScore()` looks up the `balloonPopBestScore` value in the browser's local storage. At the end of a round, the game compares the current score with that value and saves the score if it is higher. This is stored only in the current browser on the current device, so clearing browser data or using another device may reset or change the best score. The game still works if storage is unavailable.

## 15. Deployment Instructions Using GitHub Pages

1. Sign in to GitHub and create a new repository, for example `balloon-pop-game`.
2. Upload `index.html`, `style.css`, `script.js`, and `README.md` to the repository's main branch. Alternatively, use Git to add, commit, and push those files.
3. Open the repository's **Settings** tab.
4. In the left menu, select **Pages**.
5. Under the build/deployment source, choose **Deploy from a branch**. Select the `main` branch and the `/ (root)` folder, then save.
6. Wait for GitHub Pages to publish the site. The Pages section will show the public website URL, usually `https://YOUR-USERNAME.github.io/balloon-pop-game/`.
7. Open that URL to check the published game. The URL becomes public to anyone who has the link.

This project has not been deployed from this folder, so no live public URL is claimed here.

## 16. Future Improvements

- Add difficulty choices with different round lengths or balloon speeds.
- Add keyboard controls and optional accessibility settings.
- Add more visual themes and sound choices.
- Add a score history or a separate leaderboard.
