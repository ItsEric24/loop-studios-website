# Frontend Mentor - Loopstudios Landing Page Solution

This is my solution to the [Loopstudios landing page challenge on Frontend Mentor](https://www.frontendmentor.io). Frontend Mentor challenges help improve front-end development skills by building realistic, production-style projects.

## Table of Contents

- [Overview](#overview)
  - [The Challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My Process](#my-process)
  - [Built With](#built-with)
  - [Layout Architecture](#layout-architecture)
  - [What I Learned](#what-i-learned)
  - [Hover and Animation Techniques](#hover-and-animation-techniques)
  - [Continued Development](#continued-development)
- [AI Collaboration](#ai-collaboration)
- [Author](#author)

---

## Overview

### The Challenge

Users should be able to:

- View the optimal layout depending on their device's screen size
- See hover states for all interactive elements
- Experience smooth interactive transitions
- View image hover overlays in the creations grid

This project includes:

- A hero section with overlay and bordered heading
- An interactive VR feature section with layered layout
- A responsive creations grid with hover overlay effects
- Navigation hover underline animation
- Smooth transitions for interactive UI elements

### Screenshot

![Loopstudios Screenshot](./screenshot.jpg)

### Links

- Solution URL: [Add solution URL here](https://www.frontendmentor.io/solutions/your-solution-link)
- Live Site URL: [Add live site URL here](https://your-live-site-url.com)

---

## My Process

### Built With

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- CSS pseudo-elements (`::before`, `::after`)
- Smooth CSS transitions

### Layout Architecture

To maintain consistent alignment across sections, I implemented a reusable container system:
```css
.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 80px;
}
```

Each section follows a structured layout:
```
section (vertical spacing)
  └── container (horizontal alignment)
        └── content (flex/grid layout)
```

This approach ensures consistent left/right alignment, balanced spacing across large screens, controlled responsiveness, and a clean structural hierarchy.

### What I Learned

#### 1. Width vs Max-Width

Understanding the difference between `width`, `max-width`, and percentage-based widths was essential for building a responsive layout that adapts properly without stretching too far on large monitors.
```css
width: 100%;
max-width: 1200px;
```

#### 2. Proper Use of Positioning

I used `position: relative` on grid items and `position: absolute` for layered text and overlays, which allowed precise control without breaking layout flow.
```css
.grid-item {
  position: relative;
}

.grid-item h3 {
  position: absolute;
  bottom: 20px;
  left: 20px;
}
```

#### 3. Hover Overlay Implementation

Instead of adding extra HTML elements, I used pseudo-elements to create hover overlays, keeping the markup clean and improving maintainability.
```css
.grid-item::before {
  content: "";
  position: absolute;
  inset: 0;
  background: rgba(255, 255, 255, 0.6);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.grid-item:hover::before {
  opacity: 1;
}
```

#### 4. Transition Best Practices

I learned that the first value in the `transition` property should be the CSS property being animated.
```css
transition: opacity 0.3s ease, transform 0.4s ease;
```

### Hover and Animation Techniques

The project includes:

- Navigation underline animation using `::after`
- Light overlay fade-in using `opacity` transitions
- Smooth hover state transitions across interactive elements

These small details significantly improved the perceived polish of the project.

### Continued Development

In future projects, I want to:

- Refine responsive breakpoint strategy
- Improve animation timing and easing curves
- Build a reusable layout system for faster project setup
---

## AI Collaboration

I used AI assistance primarily for:

- Clarifying CSS layout behavior
- Debugging alignment issues
- Understanding positioning strategies
- Improving overlay and transition implementations

AI was used as a learning and debugging tool rather than for generating full solutions.

---

## Author

- Frontend Mentor – [@yourusername](https://www.frontendmentor.io/profile/yourusername)
- GitHub – [@yourusername](https://github.com/yourusername)
- Portfolio – [yourportfolio.com](https://yourportfolio.com)