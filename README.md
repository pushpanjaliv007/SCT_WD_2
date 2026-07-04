# Calculator
A simple calculator app built with HTML, CSS, and JavaScript. This was Task 02, built to practice DOM manipulation, event handling, and basic arithmetic.
## What it does
- Handles addition, subtraction, multiplication, and division
- Supports percent calculations, both on their own and relative to a previous operation (e.g. `200 + 10%` adds 20, not 10)
- Works with mouse clicks or keyboard input
- Limits input to 15 digits per number and one decimal point per number
- Shows `error` instead of crashing on things like dividing by zero
- Shrinks the display font automatically for longer numbers/expressions
- Supports entering a leading negative number, like `-5 + 3`
## Files
- `index.html` – the screen and button layout
- `style.css` – styling
- `script.js` – all the calculator logic
- `README.md` – this file
## Running it
Just open `index.html` in a browser. No build step, no dependencies, nothing to install.
## Controls
| Key(s) | Does |
|---|---|
| `0`–`9` | enter a number |
| `.` | decimal point |
| `+` `-` `*` `/` | operator |
| `%` | percent |
| `Enter` or `=` | calculate |
| `Backspace` | delete last character |
| `Escape` or `Delete` | clear everything |
## Notes
- Uses `eval()` to calculate the final result. Fine here since input is limited to digits and operators, but not something I'd rely on if input handling ever gets looser.
- Negative numbers only work at the start of an expression right now, not in the middle (like `5 + -3`).
- No frameworks, just vanilla JS.
