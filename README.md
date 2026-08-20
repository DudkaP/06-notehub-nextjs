# NoteHub — Next.js

Multi-page personal notes application built with Next.js App Router. Combines
server-side rendering (SSR) with prefetch and cache hydration through TanStack
Query and client-side rendering (CSR) for interactive parts.

## Features

- **Home page** (`/`) — general information about the application
- **Notes list** (`/notes`) — SSR page with prefetched data, keyword search with
  debounce, pagination and note creation
- **Note details** (`/notes/[id]`) — dynamic SSR route with full information
  about a single note
- **Create notes** — modal form with Formik and Yup validation
- **Delete notes** — removal directly from the list
- **Tag organization** — Todo, Work, Personal, Meeting, Shopping
- **Loading and error handling** — `loading.tsx` and route-level `error.tsx`

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **UI**: React 19
- **Language**: TypeScript
- **Server state**: TanStack Query (React Query) with SSR prefetch and hydration
- **Forms**: Formik + Yup
- **HTTP client**: Axios
- **Styling**: CSS Modules
- **Normalization**: modern-normalize
- **Debounce**: use-debounce
- **Pagination**: react-paginate

## Project Structure

```
app/
├── layout.tsx                  # Global layout with Header, Footer, TanStackProvider
├── globals.css                 # Global styles
├── loading.tsx                 # Shared loading state for all routes
├── page.tsx                    # Home page (/)
├── Home.module.css
└── notes/
    ├── page.tsx                # Notes list page (SSR + prefetch + hydration)
    ├── Notes.client.tsx        # Client logic of the notes list
    ├── NotesPage.module.css
    ├── error.tsx               # Error boundary for /notes
    ├── NoteDetails.client.tsx  # Client logic of the note details
    ├── NoteDetails.module.css
    └── [id]/
        ├── page.tsx            # Note details page (SSR + prefetch + hydration)
        └── error.tsx           # Error boundary for /notes/[id]

components/
├── TanStackProvider/           # QueryClientProvider wrapper
├── Header/                     # Site header with navigation
├── Footer/                     # Site footer with developer contacts
├── SearchBox/                  # Search input
├── Pagination/                 # Pagination control
├── NoteList/                   # Notes list with View details and Delete
├── NoteForm/                   # Note creation form
├── Modal/                      # Modal dialog
├── Loader/                     # Loading indicator
└── ErrorMessage/               # Error message

lib/
├── api.ts                      # API functions (fetchNotes, fetchNoteById, createNote, deleteNote)
└── constants.ts                # Shared constants

types/
└── note.ts                     # Shared types and interfaces
```

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Create a `.env.local` file in the project root:

```bash
NEXT_PUBLIC_NOTEHUB_TOKEN=your_token_here
```

3. Start the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

- `npm run dev` — start the development server
- `npm run build` — build the production bundle
- `npm run start` — start the production server
- `npm run format` — format the code with Prettier

## API

The application uses the NoteHub public API:
`https://notehub-public.goit.study/api`

| Function                | Method | Endpoint     |
| ----------------------- | ------ | ------------ |
| `fetchNotes(params)`    | GET    | `/notes`     |
| `fetchNoteById(noteId)` | GET    | `/notes/:id` |
| `createNote(newNote)`   | POST   | `/notes`     |
| `deleteNote(noteId)`    | DELETE | `/notes/:id` |

## Deployment

The project is deployed on Vercel. Add the `NEXT_PUBLIC_NOTEHUB_TOKEN`
environment variable in the Vercel project settings before deploying.
