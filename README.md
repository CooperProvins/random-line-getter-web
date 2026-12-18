# Random Line Getter

A small browser-based tool that chooses a random line from text you paste into the text area.

**Live demo:** https://cooperprovins.github.io/random-line-getter-web/

## Features

- Paste text with one entry per line
- Select a random non-empty line
- Expand the text area while editing
- Responsive layout for desktop and mobile
- Visual feedback for valid selections and invalid input

## How to use

1. Open the [live demo](https://cooperprovins.github.io/random-line-getter-web/) or run the project locally.
2. Paste or type text into the text area, with one line per entry.
3. Select **pick random line**.
4. The selected line appears below the button.

At least two non-empty lines are required. If the input is missing or contains fewer than two lines, the button shakes to indicate invalid input.

## Run locally

This project uses plain HTML, CSS, and JavaScript and has no build step or dependencies.

```bash
git clone https://github.com/CooperProvins/random-line-getter-web.git
cd random-line-getter-web
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project structure

- `index.html` — page markup and main UI
- `index.js` — random-line selection logic
- `style.css` — layout, animations, and responsive styles

## License

This project is licensed under the [MIT License](LICENSE).
