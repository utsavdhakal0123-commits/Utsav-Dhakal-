// data.js - the list of concepts explained in each section.
// The home page and dashboard read this list, so their numbers always match the content.
window.PORTFOLIO = {
  sections: [
    { key: "full-stack", page: "full-stack.html", title: "Full Stack", color: "#e3a72f",
      what: "How the front end, back end and database work together",
      concepts: ["Front end (client side)", "Back end (server side)", "Databases (SQL and NoSQL)", "HTTP request and response", "APIs and JSON", "CRUD operations", "Static vs dynamic websites", "Version control and deployment"] },
    { key: "html", page: "html.html", title: "HTML", color: "#e44d26",
      what: "Page structure, semantics, forms and accessibility",
      concepts: ["Document structure", "Headings and text", "Links", "Images and alt text", "Lists", "Tables", "Forms and input types", "Built-in form validation", "Semantic elements", "Accessibility (labels and ARIA)"] },
    { key: "css", page: "css.html", title: "CSS", color: "#2d8fdd",
      what: "Styling, layout, motion and responsive design",
      concepts: ["Selectors", "Cascade and specificity", "Box model", "Colour and typography", "Flexbox", "CSS Grid", "Transitions", "Keyframe animation", "Media queries", "CSS variables"] },
    { key: "bootstrap", page: "bootstrap.html", title: "Bootstrap", color: "#7952b3",
      what: "Responsive grid and ready-made components",
      concepts: ["Installing Bootstrap", "12-column grid", "Responsive breakpoints", "Utility classes", "Cards", "Alerts", "Forms and validation", "Accordion and carousel", "Modal, toast and tooltip"] },
    { key: "javascript", page: "javascript.html", title: "JavaScript", color: "#f0b429",
      what: "Interactivity, logic and data in the browser",
      concepts: ["Variables and data types", "Operators", "Functions", "Conditions", "Loops", "Arrays", "Objects", "DOM manipulation", "Events", "Local storage", "Timers"] }
  ]
};
