# AetherSaaS Portal Login Application

A professional, modern, and highly aesthetic SaaS Login Page built with **React.js (Vite)**, **Vanilla CSS**, and **React Icons**.

The project features a premium glassmorphic UI, responsive layouts, floating label input fields, dark/light mode toggle with state persistence, validation handling, and a mockup interactive dashboard to demonstrate successful login states.

---

## 🚀 Key Features

- **Responsive Split Layout**: Clean and professional marketing promo pane on large screens, with a elegant focused login card.
- **Glassmorphism Theme**: Uses advanced CSS blur filters (`backdrop-filter`) and harmonious gradients that shift smoothly.
- **Real-Time Input Validation**:
  - Email format validation using regular expressions.
  - Password length validation (minimum 6 characters).
  - Real-time inline sliding error warnings.
- **Interactive UI Elements**:
  - Show/hide password visibility toggle.
  - Checkbox with animated custom styles.
  - Smooth theme toggler (Light Mode ↔ Dark Mode) that detects system preference and preserves settings in `localStorage`.
- **Loading & State feedback**:
  - Clean CSS loading spinners inside buttons.
  - Responsive banner alerts (success and failure warnings) that animate at the top of the viewport.
- **Mock Authentication Flow**:
  - Hardcoded authentication credentials simulation (1.5-second artificial network latency).
  - Transition from login form card to a mock Welcome Dashboard console upon successful credentials entry.

---

## 🔑 Demo Credentials

To test the successful authentication and welcome screen flow, use the following credentials:
* **Email Address**: `admin@saas.com`
* **Password**: `password123`

---

## 🛠️ Project Structure

```text
src/
├── assets/         # Project assets (svg logos, icons, default assets)
├── components/     # Reusable UI React Components
│   ├── Button.jsx        # Button supporting states (loading, disabled, etc.)
│   ├── InputField.jsx    # Input wrapper with icons, password toggle & float label
│   ├── Loader.jsx        # Pure CSS loader spinner
│   └── ThemeToggle.jsx   # Toggle trigger between light/dark theme
├── pages/          # Page layouts
│   └── LoginPage.jsx     # Main portal split-page layout and app state manager
├── styles/         # Styling sheets
│   ├── variables.css     # CSS variable definitions for light and dark themes
│   ├── global.css        # Reset styles & floating orb background animations
│   └── components.css    # Layout, inputs, form, button, and mock dashboard styles
├── App.jsx         # App component routing
├── index.css       # Core entry stylesheet importing custom styles
└── main.jsx        # React entrypoint
```

---

## 💻 Setup and Installation

Follow these steps to run the application locally:

### 1. Install Dependencies
Run the command below in the project directory to install all packages:
```bash
npm install
```

### 2. Run the Development Server
Launch the local Vite server:
```bash
npm run dev
```
Open your browser and navigate to the port displayed in the console (usually `http://localhost:5173`).

### 3. Build for Production
To compile and bundle assets into a optimized `dist` folder:
```bash
npm run build
```
You can preview the production bundle locally with:
```bash
npm run preview
```
