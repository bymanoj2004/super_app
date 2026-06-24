# Frontend Challenge: The Super App

## 1. Objective

### Project Goal

Build a multi-feature React application called "The Super App" that combines user registration, category selection, weather updates, news, notes, timers, and entertainment recommendations into a single cohesive dashboard.

### Problem Statement

Users typically use multiple applications for different purposes such as checking weather, reading news, taking notes, setting timers, and discovering entertainment content. This project aims to consolidate these utilities into a single, personalized, and visually unified web dashboard.

### Expected Outcome

By the end of the project, users must be able to:

- Register using a validated multi-field form.
- Select their favorite entertainment categories (with a minimum selection threshold).
- View a personalized dashboard populated with modular widgets.
- Check live weather updates based on real-time location or default cities.
- Read a self-rotating layout of real-time news headlines.
- Use a functional countdown timer widget (start, pause, reset, custom limits).
- Save, edit, and delete notes that persist across page reloads.
- Discover movies matching selected categories dynamically.
- Open high-fidelity modal popups to view individual movie details.

## 2. Design Reference

### Figma Design URL

`https://www.figma.com/design/8meikbND92bsdBPJQlE1XS/Super-App?node-id=0-1&t=bzsV1KGW4oet62uF-1`

### Purpose of the Design

The Figma template dictates the layout, structural hierarchy, grid parameters, typography system, and interface guidelines across four core views:

1. **Registration Screen**: Split-pane layout or centered form container with error diagnostics and side-art panel.
2. **Category Selection Screen**: Interactive card grid displaying a selection indicator, custom background styles, and standard category tags.
3. **Dashboard Page**: Modular dashboard grid consisting of User Profile, Weather, News (scrollable or layout-locked), Timer (circular or horizontal), and Notes widget.
4. **Entertainment/Movie Screen**: Horizontal-scroll categories or neat grids hosting curated media elements and detailed overlays.

## 3. Technical Requirements

### Frontend Stack

- **Core Library**: React.js (Bootstrapped with Vite)
- **Language Standard**: JavaScript (ES6+)
- **Routing Module**: React Router DOM (v6+)
- **State Management**: Zustand (Recommended for lightweight, performant store subscriptions) or Redux Toolkit

### CSS & Styling Paradigms

- Standard CSS or CSS Modules for component scoping.
- Tailwind CSS is recommended for rapid responsive development and design consistency.

### API Integration Specifications

| API Name | Provider | Integration Purpose |
| --- | --- | --- |
| **Weather API** | OpenWeatherMap API | Fetch current temperature, wind speed, pressure, relative humidity, and structural conditions. |
| **News API** | NewsAPI or World News API | Fetch latest headlines, images, descriptions, and publisher credentials. |
| **Movie API** | OMDB API / TMDB API | Search and display high-resolution movie list arrays mapped to chosen genres. |

### Development Tools

- Node.js v18.0.0 or higher
- npm or yarn package managers
- VS Code IDE
- Git version control and GitHub repositories

## 4. Project Features

### Feature 1: Authentication & Registration

Implement a multi-field form storing local state until validation conditions are satisfied.

- **Fields & Validation Schema**:
    - **Name**: Required field, alphabetic checks, non-empty.
    - **Username**: Required field, alphanumeric format, no whitespace characters.
    - **Email**: Required field, validated against typical RFC regex formats: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`.
    - **Mobile Number**: Required field, strictly 10 numeric digits.
- **Operational Flow**:
    - Error messages must appear inline below any invalid field.
    - Submission block: The navigation to the selection phase must remain restricted until the registration transaction validates successfully.

### Feature 2: Category Selection Screen

Presents a grid of custom-styled interest categories to tail-craft the dashboard recommendation database.

- **Available Genres**:
    - Action
    - Comedy
    - Drama
    - Music
    - Sports
    - Thriller
    - Fantasy
    - Romance
- **Validation Mechanism**:
    - The user must select **at least 3 categories** to qualify.
    - The selection status of a card must toggle interactively upon click.
    - The "Continue" button remains locked or conditionally disabled if the array length of selected categories is less than 3.

### Feature 3: Super Dashboard

A grid-based view providing real-time data blocks and productivity panels.

### User Profile Widget

- Renders the basic registrant profile collected from the initial step (Name, Username, Email, and Mobile).
- Displays a visual breakdown of the user's selected category chips.

### Weather Widget

- Queries OpenWeatherMap using native coordinates or designated fallbacks.
- Renders temperature metrics, atmospheric pressure, relative humidity, wind speed indices, and corresponding condition icons.

### News Widget

- Fetches top-tier articles from the designated news endpoint.
- **Auto-rotation Loop**: Uses an active timer event (`setInterval`) to advance the highlighted article index every 2 seconds.
- Handles layout clipping elegantly using standard ellipsis truncation.

### Timer Widget

- Offers custom duration controls representing hours, minutes, and seconds.
- Implements precise pause, play, restart, and state-change routines.
- Includes countdown triggers to alert the DOM when time expires.

### Notes Widget

- Includes a self-contained input field or content-editable area for quick memos.
- Updates state on change and persists entries immediately using `localStorage`.
- Implements clear and update events for real-time document saving.

### Feature 4: Entertainment Discovery

- Calls the OMDB API using query strings generated from the user's selected category preferences.
- Dynamically compiles a horizontal layout or grid cards for each matching category.
- **Interactive Layer**: Transitions include scaling ($1.05\times$), ambient drop-shadow enhancement, and smooth hardware-accelerated transitions.
- **Detail Modal overlay**: Clicking a movie card loads an API details panel mapping properties like rating, run duration, genre strings, plot elements, and cast members into an overlay container.

## 5. Step-by-Step Implementation Guide

### Step 1: Initialize Project

Utilize Vite to construct a fast, configured React scaffolding.

```
npm create vite@latest super-app -- --template react
cd super-app
npm install
npm run dev
```

### Step 2: Install Base Infrastructure

```
npm install react-router-dom zustand axios
```

### Step 3: Project Structure Matrix

Verify directory layouts match the modular workspace plan:

```
super-app/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── RegistrationForm.jsx
│   │   ├── CategoryCard.jsx
│   │   ├── WeatherWidget.jsx
│   │   ├── NewsWidget.jsx
│   │   ├── TimerWidget.jsx
│   │   ├── NotesWidget.jsx
│   │   ├── MovieCard.jsx
│   │   └── MovieModal.jsx
│   ├── pages/
│   │   ├── Register.jsx
│   │   ├── Categories.jsx
│   │   ├── Dashboard.jsx
│   │   └── Movies.jsx
│   ├── services/
│   │   ├── weatherApi.js
│   │   ├── newsApi.js
│   │   └── movieApi.js
│   ├── store/
│   │   └── useStore.js
│   ├── routes/
│   │   └── AppRoutes.jsx
│   ├── App.jsx
│   └── main.jsx
└── package.json
```

### Step 4: Routing Setup

- Configure routing for:
    - Registration (`/`)
    - Categories (`/categories`)
    - Dashboard (`/dashboard`)
    - Movies (`/movies`)
- Enable navigation without page refresh.
- Protect routes so users cannot access Dashboard or Movies without completing previous steps.

---

### Step 5: Registration Form

- Create a form with:
    - Name
    - Username
    - Email
    - Mobile Number
- Validate all fields.
- Show inline error messages.
- Save valid user data in the global store.
- Navigate to Categories page after successful submission.

---

### Step 6: Zustand Global Store

- Create a centralized state management store.
- Store:
    - User details
    - Selected categories
    - Notes data
- Allow all pages to access shared data without prop drilling.

---

### Step 7: Category Selection

- Display 8 entertainment categories as cards.
- Allow users to select/deselect categories.
- Require a minimum of 3 selections.
- Enable Continue button only when validation passes.
- Save selected categories in the store.

---

### Step 8: Dashboard Layout

- Build the main dashboard screen.
- Add widgets:
    - User Profile
    - Weather
    - News
    - Timer
    - Notes
- Follow the Figma grid layout and spacing.

---

### Step 9: Weather Integration

- Connect to OpenWeatherMap API.
- Fetch:
    - Temperature
    - Humidity
    - Pressure
    - Wind Speed
    - Weather Condition
- Display data in the Weather widget.
- Handle API failures gracefully.

---

### Step 10: News Widget

- Fetch latest news articles using News API.
- Display headline, image, and description.
- Automatically switch news every 2 seconds.
- Clean up intervals to avoid memory leaks.

---

### Step 11: Countdown Timer

- Allow users to set Hours, Minutes, and Seconds.
- Implement:
    - Start
    - Pause
    - Resume
    - Reset
- Notify the user when the timer reaches zero.

---

### Step 12: Notes Widget

- Create a notes section for quick memos.
- Save notes to Local Storage.
- Load saved notes on page refresh.
- Allow editing and clearing notes.

---

### Step 13: Movie Recommendations

- Use OMDB/TMDB API.
- Fetch movies based on selected categories.
- Display movie cards with:
    - Poster
    - Title
    - Year
- Organize movies category-wise.

---

### Step 14: Animations & Interactions

- Add hover effects to:
    - Category cards
    - Movie cards
    - Buttons
- Add smooth transitions and scaling effects.
- Improve overall UI experience.

---

### Step 15: Movie Details Modal

- Open a modal when a movie card is clicked.
- Show:
    - Poster
    - Title
    - Genre
    - Rating
    - Runtime
    - Plot
    - Cast
- Allow closing via button or backdrop click.

---

### Step 16: Error Handling

- Handle:
    - Invalid form inputs
    - API failures
    - Empty responses
    - Network issues
- Display user-friendly error messages instead of technical errors.

---

### Step 17: Responsive Design

- Make the application work on:
    - Mobile
    - Tablet
    - Desktop
- Use responsive grids and breakpoints.
- Ensure all widgets and pages adapt properly to different screen sizes.

## 6. Recommended Project Structure Directory Map

Maintain clean modular layouts across files:

- `/components/` holds atomic blocks (e.g., specific cards or dashboard panels).
- `/pages/` acts as view coordinators (handling high-level structures).
- `/services/` holds external query configurations, abstracting API endpoints from UI files.
- `/store/` maintains global store definitions.

## 7. Technical Code Implementations

### Global State: `src/store/useStore.js`

```
import { create } from "zustand";

export const useStore = create((set) => ({
  user: {
    name: "",
    username: "",
    email: "",
    mobile: "",
  },
  categories: [],
  notes: localStorage.getItem("super_app_notes") || "",

  setUser: (userData) => set({ user: userData }),
  setCategories: (categoryArray) => set({ categories: categoryArray }),
  setNotes: (noteText) => {
    localStorage.setItem("super_app_notes", noteText);
    set({ notes: noteText });
  },
  resetStore: () => set({
    user: { name: "", username: "", email: "", mobile: "" },
    categories: [],
    notes: ""
  })
}));
```

### API Integration Services: `src/services/apiServices.js`

```
import axios from "axios";

// Standard HTTP Configurations
const weatherClient = axios.create({
  baseURL: "https://api.openweathermap.org/data/2.5",
});

const newsClient = axios.create({
  baseURL: "https://newsapi.org/v2",
});

const movieClient = axios.create({
  baseURL: "https://www.omdbapi.com/",
});

// Weather Fetcher Method
export const fetchCurrentWeather = async (city, apiKey) => {
  try {
    const response = await weatherClient.get(`/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`);
    return response.data;
  } catch (error) {
    console.error("Weather service failure:", error);
    throw error;
  }
};

// News Fetcher Method
export const fetchTopHeadlines = async (category = "general", apiKey) => {
  try {
    const response = await newsClient.get(`/top-headlines?category=${category}&language=en&apiKey=${apiKey}`);
    return response.data.articles || [];
  } catch (error) {
    console.error("News service failure:", error);
    throw error;
  }
};

// Movie Fetcher Method
export const searchMovieByGenre = async (query, apiKey) => {
  try {
    const response = await movieClient.get(`/?s=${encodeURIComponent(query)}&type=movie&apikey=${apiKey}`);
    return response.data.Search || [];
  } catch (error) {
    console.error("Movie query service failure:", error);
    throw error;
  }
};

// Detailed Movie Fetcher Method
export const fetchMovieDetails = async (imdbID, apiKey) => {
  try {
    const response = await movieClient.get(`/?i=${imdbID}&plot=full&apikey=${apiKey}`);
    return response.data;
  } catch (error) {
    console.error("Movie detail payload query error:", error);
    throw error;
  }
};
```

### Form Field Validation Logic: `src/pages/Register.jsx` Snippet

```
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";

const Register = () => {
  const setUser = useStore((state) => state.setUser);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    mobile: "",
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const tempErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^\d{10}$/;

    if (!formData.name.trim()) {
      tempErrors.name = "Name field cannot be left blank.";
    }
    if (!formData.username.trim()) {
      tempErrors.username = "Username field cannot be left blank.";
    }
    if (!emailPattern.test(formData.email)) {
      tempErrors.email = "Please input a valid email formatting schema.";
    }
    if (!phonePattern.test(formData.mobile)) {
      tempErrors.mobile = "Mobile field must encompass exactly 10 digital characters.";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleFormSubmission = (event) => {
    event.preventDefault();
    if (validateForm()) {
      setUser(formData);
      navigate("/categories");
    }
  };

  return (
    <form onSubmit={handleFormSubmission} className="form-container">
      <div>
        <label>Name</label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
        {errors.name && <span className="error-text">{errors.name}</span>}
      </div>
      <div>
        <label>Username</label>
        <input
          type="text"
          value={formData.username}
          onChange={(e) => setFormData({ ...formData, username: e.target.value })}
        />
        {errors.username && <span className="error-text">{errors.username}</span>}
      </div>
      <div>
        <label>Email Address</label>
        <input
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
        {errors.email && <span className="error-text">{errors.email}</span>}
      </div>
      <div>
        <label>Mobile Number</label>
        <input
          type="text"
          value={formData.mobile}
          onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
        />
        {errors.mobile && <span className="error-text">{errors.mobile}</span>}
      </div>
      <button type="submit">Submit Registration Details</button>
    </form>
  );
};

export default Register;
```