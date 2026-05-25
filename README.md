# 🧮 Calculator

A simple browser-based calculator built with vanilla HTML, CSS, and JavaScript.

## What It Does

A fully functional calculator that supports basic arithmetic operations — addition, subtraction, multiplication, and division. Users can click buttons to build expressions and see the result instantly.

## What I Learned

- **DOM Manipulation** — Using `document.getElementById()` to access and update the display input field.
- **Event Handling via `onclick`** — Wiring up button clicks directly in HTML to call JavaScript functions.
- **`eval()` for Expression Parsing** — Used `eval()` to evaluate the string expression typed into the display. (I know it's not the safest approach, but it works great for a learning project!)
- **Error Handling with `try/catch`** — Wrapped `eval()` in a try/catch block so invalid expressions show "Error" instead of crashing.
- **CSS Grid Layout** — Used `grid-template-columns: repeat(4, 1fr)` to create a clean 4-column button grid.

## What I Did Differently

- **Operator buttons are visually distinct** — The `+`, `-`, `*`, `/`, and `C` buttons use a bright orange (`hsl(17, 100%, 50%)`) while number buttons stay dark grey. Most tutorials keep all buttons the same color.
- **Circular buttons** — Used `border-radius: 50px` to make all buttons round, giving it an iOS/macOS calculator aesthetic instead of the typical boxy look.
- **Hover & active states** — Added interactive feedback with `:hover` and `:active` pseudo-classes on both number and operator buttons.

## Tech Stack

- HTML
- CSS (Grid, HSL colors)
- JavaScript (DOM, `eval()`, `try/catch`)

## How to Run

Just open `index.html` in any browser.
