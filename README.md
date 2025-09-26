# 📝 Vue.js 3 ToDo App — Converted from React

This is a modern, full-featured Todo List web application built with Vue.js 3, converted from the original React version. It demonstrates modern Vue development practices with TypeScript, state management, routing, and API integration.

---

## 🎯 Project Overview

This Vue 3 Todo app is a complete conversion of the React Todo application, maintaining identical functionality while leveraging Vue's composition API and ecosystem.

**Key Features:**
- ✅ Full CRUD operations (Create, Read, Update, Delete todos)
- 🔍 Search and filter todos (All, Completed, Pending)
- 📄 Paginated todo list (10 items per page)
- ⚙️ Individual todo detail pages with editing capabilities
- 💾 Offline-first design with localStorage persistence
- 📱 Fully responsive design with dark/light theme
- 🧠 Modern state management with reactive patterns
- 🐞 Comprehensive error handling
- 🎭 Skeleton loaders for smooth UX
- 🌙 Dark and light theme toggle

---

## 🧱 Tech Stack

| Category | Technology | Purpose |
|----------|------------|----------|
| **Framework** | Vue.js 3 | Progressive JavaScript framework |
| **Build Tool** | Vite | Fast build tool and dev server |
| **Language** | TypeScript | Type-safe development |
| **State Management** | Pinia | Vue's official state management |
| **Data Fetching** | TanStack Query for Vue | Server state management & caching |
| **Routing** | Vue Router 4 | Client-side routing |
| **Styling** | Tailwind CSS 4 | Utility-first CSS framework |
| **UI Components** | Headless UI Vue | Accessible, unstyled components |
| **Icons** | Iconify Vue + Lucide Vue Next | Icon libraries |
| **HTTP Client** | Axios | API requests |
| **Package Manager** | pnpm | Fast, disk space efficient |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm

### Installation & Setup

1. **Start Development Server**
   ```bash
   pnpm dev
   ```
   Visit [http://localhost:5173](http://localhost:5173) (or next available port)

2. **Build for Production**
   ```bash
   pnpm build
   pnpm preview  # Preview production build
   ```

---

## 📁 Key Features

### State Management (Pinia)
- Reactive state with composition API
- Type-safe store definitions
- Automatic persistence handling

### Data Fetching (Vue Query)
- Reactive queries with automatic caching
- Optimistic updates for better UX
- Background refetching and stale data handling

### Theme Management (Composable)
- System theme detection
- Persistent theme preferences
- Smooth dark/light mode transitions

---

## 🎨 Design System

### Color Palette
- **Primary**: `#5B6097` (text)
- **Accent**: `#FDBF46` (borders, focus states)
- **Background**: `#FEFEFB` (light) / `#1E1E1E` (dark)
- **Status Colors**: Green (completed), Yellow (pending), Red (error)

---

## 🔄 Data Flow

1. **Initial Load**: Fetch from DummyJSON API → Store in localStorage
2. **Subsequent Loads**: Read from localStorage (offline-first)
3. **CRUD Operations**: Update localStorage → Invalidate Vue Query cache
4. **UI Updates**: Pinia manages UI state, Vue Query manages data state

---

## 🚀 Available Scripts

```bash
pnpm dev        # Start development server
pnpm build      # Build for production
pnpm preview    # Preview production build
pnpm lint       # Run ESLint
```

---

## 🌟 Vue-Specific Advantages

1. **Composition API**: Better logic reuse and organization
2. **Reactive System**: Automatic dependency tracking
3. **Single File Components**: Encapsulated component structure
4. **Template Syntax**: Declarative and intuitive templates
5. **Built-in Directives**: Simplified common tasks
6. **Computed Properties**: Cached derived state

---

## 👤 Author

**Agbor Reuben Gift**
- Converted from React to Vue.js 3
- Demonstrates modern Vue development practices
- Built with TypeScript and comprehensive tooling

## Project Setup

```sh
pnpm install
```

### Compile and Hot-Reload for Development

```sh
pnpm dev
```

### Type-Check, Compile and Minify for Production

```sh
pnpm build
```

### Lint with [ESLint](https://eslint.org/)

```sh
pnpm lint
```
