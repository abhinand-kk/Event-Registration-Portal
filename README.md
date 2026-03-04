# TechFest 2026 - Event Registration Portal

![TechFest 2026](https://via.placeholder.com/1200x600/050505/f59e0b?text=TechFest+2026)

A modern, responsive, and highly interactive Event Registration Portal built for TechFest 2026. This project features a stunning 3D glassmorphism aesthetic, dynamic event loaded from JSON data, advanced sorting and filtering, and a seamless registration workflow.

## 🌟 Features

*   **Premium Glassmorphism UI**: High-end visual design with deep blurs, floating geometry, gradient glows, and neon 3D elements.
*   **Fully Responsive**: The application provides an optimal user experience across desktops, tablets, and mobile devices.
*   **Dynamic Event Loading**: Automatically loads and renders upcoming events and their respective statuses using fetch API.
*   **Advanced search & filters**: Sort upcoming events and filter them interactively.
*   **Smooth Animations & Micro-interactions**: Hover effects on cards, magnetic dropdowns, and fluid modal transitions to deliver an extraordinary feel.
*   **Real-time Form Validation**: Ensures complete data accuracy before user registration.
*   **Participant Dashboard**: See real-time successful registrations updated asynchronously upon form submission.

## 🛠️ Tech Stack

*   **HTML5**
*   **CSS3** (Custom Properties, Flexbox, Grid, Animations, Backdrop Filter)
*   **JavaScript (ES6+)** (DOM Manipulation, Fetch API, Event Listeners)
*   **jQuery 3.7.1** (For streamlined logic implementation)

## 📂 Project Structure

```text
├── data/
│   ├── event_1.json      # Individual event JSON responses
│   ├── event_2.json
│   └── ...
├── events.json           # Catalog of all events
├── index.html            # Main markup file
├── registrations.json    # Initial registrations data mockup
├── script.js             # Core logic for searching, filtering, UI interactions
├── style.css             # Main stylesheet & glassmorphism theme logic
```

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

You only need a modern web browser to view the application. Optionally, use a local web server (like VS Code Live Server) to handle the `fetch` API requests to local JSON files smoothly.

### Installation & Run

1.  Clone the repository or download the source files.
2.  Open the project directory in your terminal or navigate to it directly.
3.  Serve the files using a local development server (e.g., Python `http.server`, or an extension like "Live Server" for Visual Studio Code) to avoid CORS issues when fetching the JSON files:
    ```bash
    npx serve .
    ```
4.  Navigate to `http://localhost:3000` (or your respective port) in your web browser.

## 🎨 Modifying The Theme

The overarching color scheme is controlled via CSS variables situated at the top of `style.css`.
You can easily adjust them to completely customize the aesthetic:

```css
:root {
  --primary: #f59e0b;      /* Primary accent color */
  --secondary: #0ea5e9;    /* Secondary accent color */
  --bg-dark: #050505;      /* Main background */
}
```

## 📲 Responsive Design

The application utilizes relative CSS units (`rem`, `vh`, `vw`, percentages) and dynamic CSS Grid/Flexbox layouts. Media queries ensure full readability, usability, and consistent visual styling on devices starting from 320px screen widths.

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.
