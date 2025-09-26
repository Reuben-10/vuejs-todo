# 🚀 Quick Start Guide

## Development Server
```bash
pnpm dev
```
Visit: http://localhost:5173 (or next available port)

## Test the App
1. **Add a todo**: Click the "add" button in the header
2. **Search todos**: Use the search input 
3. **Filter todos**: Click "all", "pending", or "completed" buttons
4. **View details**: Click the eye icon on any todo
5. **Edit todo**: In detail view, click "Edit Todo"
6. **Toggle status**: Click "Completed" or "Pending" buttons
7. **Delete todo**: Click trash icon or "Delete" in detail view
8. **Test error boundary**: Click "Open Error Boundary Page" button

## Theme Toggle
Click the theme toggle button in the top-right corner to switch between:
- Light mode
- Dark mode  
- System (auto)

## Build for Production
```bash
pnpm build      # Creates dist/ folder
pnpm preview    # Preview production build
```

## Data Persistence
- First visit: Fetches ~30 todos from DummyJSON API
- All changes: Saved to localStorage
- Refresh: Loads from localStorage (offline-first)

## Technology Stack
- **Vue 3** + **TypeScript** + **Vite**
- **Pinia** (state) + **Vue Query** (data fetching)
- **Vue Router 4** (routing) + **Tailwind CSS 4** (styling)
- **Headless UI Vue** (components) + **Iconify** (icons)