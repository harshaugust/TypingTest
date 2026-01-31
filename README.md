# Spelling Check

A simple website where you **hear a word** and type its correct spelling. Great for practicing spelling and listening.

## Features

- **Play word** — Click to hear the word spoken (uses your browser’s text-to-speech).
- **Type your spelling** — Enter the word you heard in the text field.
- **Check spelling** — See if you spelled it correctly.
- **Result** — Correct/incorrect feedback; if wrong, the correct spelling is shown.
- **Next word** — Get a new word and try again.
- **Score** — Count of correct answers in the current session.

## How to run

Open `index.html` in a modern browser (Chrome, Firefox, Safari, Edge). No server required.

From the project folder:

```bash
# Optional: serve with a simple HTTP server (e.g. Python)
python3 -m http.server 8000
# Then open http://localhost:8000
```

Or double-click `index.html` to open it in your default browser.

## Requirements

- A browser that supports the **Web Speech API** (Speech Synthesis) for “Play word”. Most current browsers do.
- Microphone is **not** required; words are spoken by the browser.

## Tech

- Plain HTML, CSS, and JavaScript.
- No build step or frameworks.
- Word list and logic in `app.js`; styling in `styles.css`.
