# Beginner's Guide to Your ePortfolio

Read this before you submit. It explains the project in plain English so you can answer your lecturer's questions with confidence.

---

## 1. What is this project?

A website (an "ePortfolio") with 7 pages. It shows the five topics your assignment asks for. Each topic page has:

- a **simple explanation** of the topic,
- **code examples** with a plain-English explanation of what each line does,
- a **Working example** you can click and test, with a box called "How the working example works" (your assignment asks for exactly this),
- **Key takeaways** that summarise what you learned.

Extra pages: a **Home** page (with a splash screen when it first opens) and a **Dashboard** that summarises the whole portfolio.

## 2. How to open it

1. Find the ZIP file and **extract** it (Windows: right-click, *Extract All*. Mac: double-click).
2. Open the folder and double-click **`index.html`**.
3. Your browser opens the site. You do not need to install anything or use a terminal.

If it opens in a text editor instead, right-click `index.html`, choose *Open with*, then Chrome, Edge, Safari or Firefox.

**Live version:** once it is on GitHub Pages, the same site opens from a web address (see section 8).

## 3. What each file does

| File / folder | What it is |
|---|---|
| `index.html` | Home page: splash screen, your photo, about me, section cards. |
| `dashboard.html` | Dashboard: numbers, bar chart, progress checklist, concept search. |
| `full-stack.html`, `html.html`, `css.html`, `bootstrap.html`, `javascript.html` | The five required sections. |
| `css/style.css` | **Your own CSS**: colours, sidebar, splash screen, dark mode, animations. |
| `css/examples.css` | CSS used only inside the working examples. |
| `js/main.js` | JavaScript for the whole site: theme switch, splash screen, typing effect, scroll animations, copy buttons. |
| `js/data.js` | A list of the concepts in each section. The Home and Dashboard pages read it. |
| `js/dashboard.js`, `js/home.js` | Scripts for those two pages. |
| `js/fullstack-example.js`, `html-example.js`, `css-example.js`, `bootstrap-example.js`, `javascript-example.js` | One script for each working example. |
| `images/` | Your photos (stored as .svg files so they work everywhere). |
| `vendor/` | Bootstrap, a free library made by other people, included so the site works offline. |
| `README.md` | Short project description. |
| `BEGINNER-GUIDE.md` | This guide. |

**How the files connect:** each page has lines like `<link rel="stylesheet" href="css/style.css">` and `<script src="js/main.js"></script>`. These tell the browser to load the CSS and JavaScript files. Links like `<a href="html.html">` go to other pages.

## 4. The simple version of each technology

- **HTML** = the skeleton (what is on the page).
- **CSS** = the clothes (colours, spacing, layout).
- **JavaScript** = the muscles (what happens when you click or type).
- **Bootstrap** = a ready-made wardrobe of CSS and JavaScript so you do not start from nothing.
- **Full stack** = knowing the front end (browser), the back end (server) and the database.

## 5. What is special about the website

- **Splash screen:** a short animated welcome when the home page first opens. Press *Skip* or Escape to close it. It shows once per browser tab session. To see it again, open `index.html?splash` or open the site in a new tab.
- **Dark / light mode:** the moon button at the top right. It remembers your choice.
- **Responsive:** on a phone the sidebar becomes a menu button. Resize the window to see it adapt.
- **Dashboard:** counts concepts, shows a bar chart, has a progress checklist that saves your ticks, and a search box for all concepts.
- **Accessibility:** skip link, keyboard focus outlines, labelled form fields, text alternatives for images, and reduced motion for people who prefer it.

## 6. How to test every working example

Open each section page and scroll to **Working example** (or press the gold button at the top of the page).

### Section 1: Full Stack (`full-stack.html`)
- Press **Send request** with the box empty: the server rejects it (status 400).
- Type a note and press **Send request**: watch the Browser, Server and Database boxes light up in order (status 201).
- Refresh the page: your note is still there. Press **Clear database** to remove notes.
- **Say:** "This simulates how a browser sends a request to a server, which validates it and saves it in a database. The server and database are simulated in JavaScript, because a real server needs separate hosting."

### Section 2: HTML (`html.html`)
- Press **Register** with empty boxes: the browser shows validation messages.
- Fill the form correctly and press **Register**: a green success message appears.
- **Say:** "The checking is done by HTML attributes such as `required`, `minlength` and `type="email"`, with no JavaScript."

### Section 3: CSS (`css.html`)
- Move the sliders to change padding, border, margin and radius; change the Flexbox drop-downs; change the Grid columns; hover over the card; start the animation; move the hue slider (CSS variables); make the window narrower than 700 px (media query).
- **Say:** "Each control changes a CSS property live and the code beneath it updates to show exactly what CSS is applied."

### Section 4: Bootstrap (`bootstrap.html`)
- Make the window narrower and wider: the four coloured boxes go from 4 columns to 2 to 1.
- Open the modal, show the toast, hover the tooltip, use the carousel and accordion, dismiss alerts, submit the form.
- **Say:** "These are Bootstrap classes and `data-bs-*` attributes. I did not write the CSS for them."

### Section 5: JavaScript (`javascript.html`)
- **Counter:** +1, -1, Reset.
- **To-do list:** add tasks, click one to cross it out, delete one, refresh (tasks stay).
- **Calculator:** try 12 / 4 and then 5 / 0 (shows an error message).
- **Guessing game:** guess 1-20 and follow the hints.
- **Text tools:** try the buttons, and test "Madam" with *Palindrome?*.
- **Clock:** watch it tick; toggle the card colour.

## 7. If your lecturer asks questions

| Question | Simple answer |
|---|---|
| What is full stack development? | Building all parts of a web app: the front end the user sees, the back end server logic, and the database. |
| HTML vs CSS vs JavaScript? | Structure, style, behaviour. |
| Why did you use Bootstrap? | It gives a tested responsive grid and ready components, so I could build faster and the site works on all screen sizes. I added my own CSS on top for the custom look. |
| What is a responsive website? | One that adapts its layout to the screen size (phone, tablet, desktop). |
| What is the DOM? | The page as a tree of objects that JavaScript can read and change. |
| What is an event listener? | Code that waits for something, such as a click, and then runs a function. |
| What is localStorage? | Small storage inside the browser that survives closing the page. This site uses it for dark mode, the to-do list and the dashboard checklist. |
| What is a media query? | A CSS rule that applies only at certain screen sizes. |
| What are CSS variables? | Values defined once (like a colour) and reused everywhere; changing one changes the whole site, which is how dark mode works. |
| What is semantic HTML? | Using tags like `header`, `nav`, `main`, `footer` that describe the meaning of content. |
| Is the server in your full stack example real? | No. It is a simulation in JavaScript to show the concept; a real one would run on a separate server. |
| What external code did you use? | Bootstrap 5.3.3 (free, MIT licence). The rest was written for this assignment. |

## 8. Putting the site online with GitHub Pages

Your GitHub repository is `Utsav-Dhakal-` (github.com/utsavdhakal0123-commits/Utsav-Dhakal-).

**Step A: upload the files**

1. Extract the ZIP. Open the extracted folder so you can see `index.html`, `css`, `js`, `images` and `vendor` inside it.
2. Open your repository on github.com, click **Add file**, then **Upload files**.
3. Select **everything inside the folder** (Ctrl+A on Windows, Cmd+A on Mac) and drag it into the GitHub page. Dragging the folders keeps `css`, `js`, `images` and `vendor` together. Do not upload the ZIP itself, and do not upload the outer folder: `index.html` must sit at the top level of the repository.
4. Wait until every file has finished uploading, then click **Commit changes**.

**Step B: switch on the live site**

1. In the repository, click **Settings**, then **Pages**.
2. Under *Build and deployment*, choose **Deploy from a branch**, pick branch **main** and folder **/ (root)**, then **Save**.
3. Wait one to two minutes. The live address will be:
   `https://utsavdhakal0123-commits.github.io/Utsav-Dhakal-/`

The assignment says to submit a **ZIP file**, so submit the ZIP on Canvas as well. The GitHub link is a bonus.

## 9. Before you submit (checklist)

- [ ] Extract the ZIP on your own computer and open `index.html` to confirm it works.
- [ ] Click through all five working examples once.
- [ ] Read each section page so you can talk about it in your own words.
- [ ] Check your university's rules on AI tools and public repositories, and declare AI assistance if required.
- [ ] Check the Canvas page for the deadline and the late-submission rules.
- [ ] Submit the ZIP file on Canvas.

## 10. Troubleshooting

- **Page looks plain or unstyled:** the folders were separated. Keep every file and folder together.
- **Buttons do nothing:** extract the ZIP first. Do not open files from inside the ZIP preview.
- **Notes, tasks or ticks disappear:** private/incognito windows clear browser storage when closed. This is normal.
- **Splash screen does not show:** it only shows once per tab. Open `index.html?splash` to see it again.
