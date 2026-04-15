# Profile Card

A single responsive profile card built with vanilla HTML, CSS, and JavaScript.

## Project Structure

- `index.html` - main page and semantic card markup
- `src/styles.css` - card styling and responsive layout
- `src/script.js` - renders the current epoch time with `Date.now()`
- `profile.jpg` - avatar image used in the card

## Features

- Semantic HTML with accessible structure
- Responsive layout for mobile, tablet, and desktop
- Dark theme styling
- Social links that open in a new tab
- Hobbies and dislikes sections
- Live epoch time display

## How to Run

Open `index.html` in a browser.

If you want to preview it with a local server, you can use any simple static server, for example:

```bash
python3 -m http.server
```

Then open the local address shown in the terminal.

## Notes

- The card uses exact `data-testid` attributes for testing.
- No framework or build step is required.
