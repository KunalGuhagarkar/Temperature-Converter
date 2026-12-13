# Temperature Converter

A simple web app that converts temperatures between Celsius, Fahrenheit and Kelvin. Built with plain HTML, CSS and JavaScript, with no frameworks or dependencies.

## Features

- Converts between Celsius (C), Fahrenheit (F) and Kelvin (K)
- Convert button stays disabled until a number and both units are chosen
- Results rounded to 3 decimal places
- Shows a message if the same unit is picked for both "From" and "To"
- Responsive card layout that works on phones and desktops

## Project Structure

```
.
├── src/
│   ├── index.html    # Page markup
│   ├── styles.css    # Styling
│   └── script.js     # Conversion logic
└── README.md
```

## How to Run

No build step is needed.

1. Download or clone the project.
2. Open `src/index.html` in any modern browser.

## How to Use

1. Enter a temperature in the number field.
2. Select the unit to convert **from**.
3. Select the unit to convert **to**.
4. Click **Convert** to see the result.

## Conversion Formulas

| From       | To         | Formula              |
| ---------- | ---------- | -------------------- |
| Celsius    | Fahrenheit | `F = C × 1.8 + 32`   |
| Celsius    | Kelvin     | `K = C + 273.15`     |
| Fahrenheit | Celsius    | `C = (F − 32) × 5/9` |
| Fahrenheit | Kelvin     | `K = (F + 459.67) / 1.8` |
| Kelvin     | Celsius    | `C = K − 273.15`     |
| Kelvin     | Fahrenheit | `F = (K − 273.15) × 1.8 + 32` |

## How It Works

- `updateButtonState()` checks that the input and both selects have values, and enables or disables the Convert button accordingly. It runs on every `input` and `change` event, and once on page load.
- The click handler reads the selected units and applies the matching formula, then writes the result into `#answer-container`.

## Possible Improvements

- Reject values below absolute zero (for example, Kelvin below 0)
- Clear the previous result when the inputs change
- Refactor the nine conversion branches into one function that converts through Celsius

## Credits

Project idea from [roadmap.sh](https://roadmap.sh/projects/temperature-converter).

## Author

Built by [Kunal Guhagarkar](https://github.com/KunalGuhagarkar).

## License

Free to use and modify.