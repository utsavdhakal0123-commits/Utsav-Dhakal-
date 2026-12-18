# Beginner's Guide to Your ePortfolio

Read this before you submit. It explains everything in plain English so you can answer your lecturer's questions.

---

## 1. What is this project?

It is a small website (a "portfolio") with 12 pages. It shows five topics from your module: Full Stack Development, HTML, CSS, Bootstrap and JavaScript. Each topic has:

- an **explanation page** (what it is, with code examples explained simply), and
- a **demo page** (something you can click and try).

## 2. How to open it

1. Find the ZIP file and **extract** it (Windows: right-click the file, choose *Extract All*. Mac: double-click the ZIP).
2. Open the new folder `CET138-ePortfolio`.
3. Double-click **`index.html`**. Your browser opens the website. You do not need to install anything or use a terminal.

If it opens in a text editor instead, right-click `index.html` and choose *Open with* and then Chrome, Edge or Firefox.

## 3. What each folder and file does

| Item | What it is |
|---|---|
| `index.html` | The home page, with cards linking to each section. |
| `full-stack.html`, `html.html`, `css.html`, `bootstrap.html`, `javascript.html` | One explanation page for each of the five required sections. |
| `demos/` folder | The five practical example pages. |
| `css/style.css` | My own CSS: the colours, spacing, hero banner, cards. |
| `js/main.js` | JavaScript shared by all pages (footer year, highlights the menu link). |
| `js/*-demo.js` | The JavaScript that powers each demo (one file per demo). |
| `vendor/` folder | Bootstrap, a free library made by other people. It is included so the site works without internet. |
| `README.md` | Short instructions. |
| `BEGINNER-GUIDE.md` | This guide. |

**How the files connect:** each `.html` page has lines near the top and bottom such as `<link rel="stylesheet" href="css/style.css">` and `<script src="js/main.js"></script>`. These lines tell the browser to load the CSS and JavaScript files. Links like `<a href="html.html">` take you to other pages.

## 4. The simplest explanation of the three languages

- **HTML** = the skeleton (what is on the page: headings, text, buttons, forms).
- **CSS** = the clothes (colours, fonts, spacing, layout).
- **JavaScript** = the muscles (what happens when you click, type or wait).
- **Bootstrap** = a ready-made wardrobe of CSS and JavaScript so you do not start from nothing.
- **Full stack** = knowing the front end (browser), back end (server) and database.

## 5. How to find and test every demo

Open the site, then use the buttons on each section page (or open the files inside `demos/`).

### Demo 1: Full Stack Flow (`demos/fullstack-demo.html`)
- Type a note, press **Send request**. Watch Browser, Server and Database boxes light up one by one and read the log on the right.
- Press **Send request** with the box empty: the server rejects it (status 400).
- Refresh the page: your notes are still there (saved in your browser).
- **Say to your lecturer:** "This simulates how a browser sends a request to a server, which validates it and stores it in a database. The server and database are simulated in JavaScript, because a real server would need separate hosting."

### Demo 2: HTML (`demos/html-demo.html`)
- Scroll through the headings, lists, table, image and semantic layout.
- In the registration form press **Register** with the boxes empty. The browser shows error messages. Then fill it in correctly and press **Register**: a green success message appears.
- **Say:** "The validation is done by HTML attributes such as `required`, `minlength` and `type="email"`."

### Demo 3: CSS (`demos/css-demo.html`)
- Move the sliders under *Box model* and watch the box and the CSS code change.
- Change the three Flexbox drop-downs.
- Move the Grid slider to change the number of columns.
- Hover over the *Hover me* card, and press **Start animation**.
- **Say:** "The sliders change CSS properties live to show how padding, margin, flexbox and grid work."

### Demo 4: Bootstrap (`demos/bootstrap-demo.html`)
- Make the browser window narrower and wider: the four coloured boxes change from 4 columns to 2 to 1.
- Click **Open modal**, **Show toast**, hover the tooltip button, move through the carousel, open the accordion, dismiss alerts, submit the form.
- **Say:** "These components are Bootstrap classes and `data-bs-*` attributes. I did not have to write the CSS for them."

### Demo 5: JavaScript (`demos/javascript-demo.html`)
- **Counter:** press +1, -1, Reset.
- **To-do list:** add tasks, click a task to cross it out, delete it, refresh (tasks stay).
- **Calculator:** try 12 / 4, then 5 / 0 (shows an error message).
- **Guessing game:** guess a number 1-20 and follow the hints.
- **Text tools:** try the buttons; test "Madam" for the palindrome check.
- **Clock:** watch it tick; press the theme button.
- **Say:** "Each mini app uses variables, functions, events and the DOM. The to-do list also uses arrays, loops and localStorage."

## 6. If your lecturer asks questions

| Question | Simple answer |
|---|---|
| What is full stack development? | Building all parts of a web app: front end the user sees, back end server logic, and the database. |
| What is the difference between HTML, CSS and JavaScript? | Structure, style, behaviour. |
| Why did you use Bootstrap? | It saves time with a tested responsive grid and ready components; it works on all screen sizes. |
| What is a responsive website? | One that adapts its layout to the screen size (phone, tablet, desktop). |
| What is the DOM? | The page as a tree of objects that JavaScript can read and change. |
| What is an event listener? | Code that waits for something (like a click) and then runs a function. |
| What is localStorage? | Small storage in the browser that survives closing the page. |
| What is a media query? | A CSS rule that applies only at certain screen sizes. |
| What is semantic HTML? | Using tags like `header`, `nav`, `main`, `footer` that describe the meaning of content. |
| Is the server in your full stack demo real? | No. It is a simulation in JavaScript, to show the concept without needing hosting. |

## 7. Before you submit (checklist)

- [ ] Extract the ZIP on your own computer and open `index.html` to confirm it works.
- [ ] Click through all five demos once.
- [ ] Read each explanation page so you can talk about it.
- [ ] Check your university's rules on using AI tools and referencing, and follow them. If AI assistance must be declared, declare it.
- [ ] Add your name and student number if your university requires it (see below).
- [ ] Submit the ZIP file on Canvas before the deadline.

### Adding your name (optional, easy)
1. Right-click `index.html`, choose *Open with* then Notepad (Windows) or TextEdit (Mac).
2. Find the line starting with `<p class="lead mb-4">`.
3. Type your name and student number on a new line just above it, wrapped like this: `<p>Student: Your Name, ID 12345</p>`
4. Save the file and refresh the page in your browser.

## 8. Troubleshooting

- **Page looks plain / unstyled:** you opened a page after moving it out of the folder. Keep all folders together.
- **Buttons do nothing:** make sure you extracted the ZIP and did not open files from inside the ZIP preview.
- **Notes or tasks disappear:** private/incognito windows clear browser storage when closed; this is normal.
