# Task Manager Project

A browser-based task manager built with HTML, CSS, and JavaScript that demonstrates modern web concepts.

## Features

- Add tasks with title and category
- Mark tasks as complete/incomplete
- Update or delete tasks
- Dark mode support
- Task persistence with localStorage
- Educational sections on web concepts

## Core Concepts Explained

### Browser Rendering Pipeline

#### Parsing
The browser reads the HTML file and breaks it down into tokens, identifying tags, attributes, and content.

#### Tokenization
Converts the raw HTML text into structured tokens that the parser can understand and process sequentially.

#### DOM Tree
The HTML tokens are organized into a hierarchical Document Object Model tree structure representing the page elements.

#### CSSOM Tree
CSS stylesheets are parsed and converted into a CSS Object Model tree, creating the style hierarchy for the document.

#### Render Tree
The browser combines the DOM Tree and CSSOM Tree to create a Render Tree, which includes only visible elements and their computed styles.

### Event Handling

#### Event Bubbling
Events start at the target element and bubble up through parent elements. Clicking a child button triggers handlers on the child, then parent, then grandparent.

#### Event Capturing
Events start at the root and capture down to the target element. Handlers with `{ capture: true }` intercept events before they reach their target.

#### Event Delegation
Attaching a single event listener to a parent element to handle events from multiple child elements, improving performance and reducing code complexity.

## Project Structure

```
task7/
├── index.html       # Page structure
├── style.css        # Styling and layout
├── script.js        # Task logic and interactivity
└── README.md        # This file
```

## Usage

1. Open `index.html` in a browser
2. Click **New Task** to open the form
3. Enter task title, description, and category
4. Click **Add Task** to save
5. Use **Complete**, **Update**, or **Delete** to manage tasks
6. Toggle dark mode with the sun icon

## Technical Details

- **Storage**: Tasks persist using `localStorage`
- **Event Handling**: Demonstrates event delegation with task buttons
- **UI**: Responsive layout with dark mode support
- **Browser Concepts**: Includes visual demonstrations of rendering pipeline and event propagation

## Files

- `index.html` — HTML structure with informational sections
- `style.css` — Styling, dark mode, and responsive design
- `script.js` — Task management, localStorage handling, and event listeners
- `README.md` — Documentation

