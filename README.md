# ATM React App

This project is a boilerplate for a React application using TypeScript and Tailwind CSS. It serves as a starting point for building modern web applications with a focus on component-based architecture and utility-first styling.

## Project Structure

```
atm-react-app
├── public
│   └── index.html          # Main HTML file
├── src
│   ├── App.tsx            # Main application component
│   ├── index.tsx          # Entry point for the React application
│   ├── assets              # Directory for static assets
│   ├── components          # Directory for React components
│   │   └── ExampleComponent.tsx # Example component
│   └── styles
│       └── index.css      # Global styles and Tailwind CSS imports
├── tailwind.config.js      # Tailwind CSS configuration
├── postcss.config.js       # PostCSS configuration
├── tsconfig.json           # TypeScript configuration
├── package.json            # npm configuration
└── README.md               # Project documentation
```

## Getting Started

To get started with this project, follow these steps:

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd atm-react-app
   ```

2. **Install dependencies:**
   # React TS Tailwind ATM Demo

   This is a small demo ATM web application built with React + TypeScript and Tailwind CSS. It demonstrates a simple banking-like UI with local persistence and an API abstraction layer that can be swapped for a real backend later.

   Key features
   - PIN-based login (4-digit PIN per card)
   - Selectable demo cards with types (Visa, Mastercard, Amex, etc.)
   - Add Funds, Withdraw, Check Balance
   - State management with Redux Toolkit and persistence via redux-persist
   - RTK Query API layer with local fetchers that read/write localStorage (simulated backend)
   - Lightweight toast notifications for errors (uses `react-hot-toast`)

   Repository layout (important files)
   - `src/page/ATM.tsx` — main ATM page and view routing
   - `src/components/` — UI components (`Login`, `MainMenu`, `AddFunds`, `Withdraw`, `CheckBalance`)
   - `src/store/` — Redux slice and store setup (`atmSlice.ts`, `index.ts`) with redux-persist and RTK Query wiring
   - `src/api/` — RTK Query API (`localApi.ts`) and local fetchers (`api/fetchers/localFetchers.ts`) that operate on localStorage
   - `src/model/` — `Card` type and seed data

   Development — quick start
   1. Open a terminal and install dependencies:

   ```bash
   cd react-ts-tailwind-app
   npm install
   # or
   # yarn
   ```

   2. Install the notification package used by the fetchers (required to display toasts):

   ```bash
   npm install react-hot-toast
   # or
   # yarn add react-hot-toast
   ```

   3. Start the dev server:

   ```bash
   npm start
   # or
   # yarn start
   ```

   4. Open your browser at `http://localhost:3000`.

   Seeding & persistence
   - On first load the app seeds demo cards into the store/localStorage. The RTK Query fetchers prefer reading the `redux-persist` root key (`persist:root`) and fall back to a legacy `atm_card` key.
   - Mutations update both the legacy key and the persisted `atm` slice so UI and persistence remain consistent for this demo.

   Troubleshooting
   - Blank screen / "Invalid hook call": make sure there's only one `react` installed and `react`/`react-dom` versions match. Run `npm ls react` to verify.
   - Toasts not appearing: ensure `react-hot-toast` is installed and `src/App.tsx` contains `<Toaster />`.
   - Corrupted persisted state: the fetchers log a warning and fall back to the legacy storage key. Clearing localStorage in DevTools resets the demo state.

   Notes & next steps
   - For a cleaner architecture, consider making fetchers dispatch Redux actions (e.g., `setCards`) instead of directly mutating `persist:root` — this keeps actions → reducers → state as the single source of truth.
   - To convert to a real backend, replace the local fetcher implementations with HTTP calls and keep the RTK Query API shape; components will continue to work with the same hooks.

   License
   - This project is provided for learning/demo purposes.

   If you want, I can also add a short section with the demo card PINs and card numbers to make manual testing easier.

   Demo cards (for manual testing)
   - John Doe — Card: 1234 5678 9012 3456 — PIN: `1111`
   - Jane Smith — Card: 9876 5432 1098 7654 — PIN: `2222`
   - Alice Johnson — Card: 1111 2222 3333 4444 — PIN: `3333`

   These mocked users and their PINs are defined in `src/model/seed.ts` if you want to inspect or modify the test data.
