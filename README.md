# Utsav Dhakal - CET138 Full Stack Development ePortfolio

University of Sunderland - Assignment 1.

A multi-page portfolio website with a splash screen, dashboard, light/dark theme and the five required sections. Every section has an explanation, annotated code, and a working example with a description of how it works.

| # | Section | Page |
|---|---|---|
| 1 | What is Full Stack Development? | `full-stack.html` |
| 2 | HTML | `html.html` |
| 3 | CSS | `css.html` |
| 4 | Bootstrap Framework | `bootstrap.html` |
| 5 | JavaScript | `javascript.html` |

Extra pages: `index.html` (home) and `dashboard.html` (overview, concept explorer, progress tracker).

## How to open it (no installation needed)

1. Unzip the ZIP file.
2. Open the folder and double-click `index.html`.
3. It opens in your browser. Use the left menu (or the menu button on a phone) to move around.

The site works offline: Bootstrap is stored in the `vendor` folder.

## Folder structure

```
index.html            Home page (splash screen + hero)
dashboard.html        Dashboard
full-stack.html       Section 1
html.html             Section 2
css.html              Section 3
bootstrap.html        Section 4
javascript.html       Section 5
css/style.css         Main design (colours, layout, dark mode, splash)
css/examples.css      Styles for the working examples only
js/main.js            Shared behaviour (theme, splash, scroll effects, copy buttons)
js/data.js            List of concepts used by home page and dashboard
js/home.js            Home page script
js/dashboard.js       Dashboard script
js/*-example.js       One script per working example
images/               Profile photos
vendor/               Bootstrap 5.3.3 (external library, MIT licence)
BEGINNER-GUIDE.md     Plain-English guide to the project
```

## Technologies

HTML5, CSS3 (variables, Grid, Flexbox, animation, media queries), Bootstrap 5.3.3, vanilla JavaScript (no other libraries).

## Browser support

Current Chrome, Edge, Firefox and Safari.
