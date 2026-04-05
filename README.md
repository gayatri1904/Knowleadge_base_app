# Knowledge Base App — Aventisia Frontend Assignment

A pixel-accurate React implementation of the Worcspace Knowledge Base UI, built with React functional components, hooks, and Tailwind CSS.

---

## Tech Stack

- **React 18** — functional components + hooks
- **Tailwind CSS** — utility-first styling
- **Lucide React** — icon library

---

## Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Header.jsx          # Top nav bar with logo, search, workspace selector
│   │   └── Sidebar.jsx         # Left sidebar with all navigation sections
│   ├── knowledge-base/
│   │   ├── KnowledgeBasePage.jsx       # Main page with grid, search, pagination
│   │   ├── KnowledgeBaseCard.jsx       # Individual KB card with menu
│   │   ├── CreateKnowledgeBaseModal.jsx # Slide-in drawer with form
│   │   └── Pagination.jsx              # Full pagination controls
│   └── ui/
│       ├── Button.jsx          # Reusable button (primary/secondary/ghost)
│       ├── Modal.jsx           # Slide-in drawer base component
│       ├── SearchInput.jsx     # Search input with icon
│       └── Select.jsx          # Styled select/dropdown
├── data/
│   └── mockData.js             # Mock KB entries, dropdown options
├── App.jsx                     # Root layout
├── index.js                    # Entry point
└── index.css                   # Tailwind directives + global styles
```

---

## Features Implemented

### Screen 1 — Knowledge Base Home
- ✅ Dark navy top navbar with logo, workspace selector, global search, notification bell, user avatar
- ✅ Left sidebar with MY PROJECTS, ORCHESTRATOR, ADMIN sections
- ✅ Active state highlighting on "Knowledge Base" nav item
- ✅ Page header with title + inline search + "Create New" button
- ✅ 3-column responsive card grid
- ✅ Each card shows title, description, created date, and 3-dot menu
- ✅ Bottom pagination with rows per page selector and page navigation

### Screen 2 — Create New Modal
- ✅ Slide-in drawer from right side (matches design)
- ✅ Backdrop overlay with click-to-close
- ✅ Form fields: Name (required), Description, Vector Store dropdown, LLM Embedding Model dropdown
- ✅ Form validation with error messages
- ✅ "Create" button adds new card to the grid
- ✅ ESC key closes modal

### Interactions
- ✅ "Create New" button opens modal
- ✅ Submitting form creates a new KB card
- ✅ Search filters cards in real-time
- ✅ Pagination works across filtered results
- ✅ Card 3-dot menu shows View/Edit/Delete options

---

## Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm start
```

App runs at **http://localhost:3000**

### Build for Production

```bash
npm run build
```

---

## Colors Used

| Name | Hex |
|------|-----|
| Primary | `#4F46E5` |
| Secondary / Navy | `#1E1B4B` |
| Primary Dark | `#4338CA` |
| Navy Dark | `#13103A` |

---

## Submitted By

**Gayatri Jadhav**  
gayatrijadhav1519@gmail.com | github.com/GayatriJadhav
