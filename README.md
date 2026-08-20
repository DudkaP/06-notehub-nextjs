# NoteHub - Personal Notes Management Application

A modern React application for managing personal notes with features like
search, pagination, and CRUD operations.

## Features

- **Create Notes**: Add new notes with title, content, and tags
- **View Notes**: Browse all your notes with pagination
- **Search Notes**: Find notes by entering keywords (with debounce)
- **Delete Notes**: Remove notes you no longer need
- **Tag Organization**: Organize notes with tags (Todo, Work, Personal, Meeting,
  Shopping)
- **Form Validation**: Robust form validation using Formik and Yup

## Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **State Management**: TanStack Query (React Query)
- **Form Management**: Formik
- **Form Validation**: Yup
- **HTTP Client**: Axios
- **Styling**: CSS Modules
- **Normalization**: modern-normalize
- **Debounce**: use-debounce
- **Pagination**: react-paginate

## Project Structure

```
src/
├── components/
│   ├── App/                  # Main application component
│   ├── SearchBox/           # Search input component
│   ├── Pagination/          # Pagination control component
│   ├── NoteList/            # Notes list display component
│   ├── NoteForm/            # Note creation form component
│   ├── Modal/               # Modal dialog component
│   ├── Loader/              # Loading indicator component
│   └── ErrorMessage/        # Request error message component
├── services/
│   └── noteService.ts       # API service for notes
├── types/
│   └── note.ts              # TypeScript types and interfaces
├── main.tsx                 # Application entry point
└── index.css                # Global styles
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd 05-notehub
```

2. Install dependencies:

```bash
npm install
```

3. Create an `.env` file in the root directory and add your NoteHub API token:

```bash
VITE_NOTEHUB_TOKEN=your_token_here
```

To get your token:

1. Visit [NoteHub API Documentation](https://notehub-public.goit.study/api/docs)
2. Follow the authentication instructions to get your personal token
3. Replace `your_token_here` with your actual token

### Running the Application

#### Development Mode

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

#### Build for Production

```bash
npm run build
```

Output will be in the `dist/` directory.

#### Preview Production Build

```bash
npm run preview
```

## API Integration

The application uses the NoteHub API to manage notes. The API endpoints are:

- `GET /api/notes` - Fetch notes with pagination and search
- `POST /api/notes` - Create a new note
- `DELETE /api/notes/:id` - Delete a note

Authentication is handled via the `Authorization` header with the format:
`Bearer <token>`

## Form Validation Rules

- **Title**:
  - Minimum: 3 characters
  - Maximum: 50 characters
  - Required

- **Content**:
  - Maximum: 500 characters
  - Optional

- **Tag**:
  - Must be one of: Todo, Work, Personal, Meeting, Shopping
  - Required

## Features Implemented

✅ Vite project setup ✅ React Query for data fetching and caching ✅ Form
management with Formik ✅ Form validation with Yup ✅ CSS Modules for styling ✅
Debounced search functionality ✅ Pagination support ✅ Modal dialog for note
creation ✅ Fetching, creating and deleting notes ✅ TypeScript for type safety
✅ Prettier code formatting ✅ modern-normalize for consistent styles

## Development

### Code Formatting

Format all code files using Prettier:

```bash
npx prettier --write src/
```

### Type Checking

Run TypeScript compiler to check for type errors:

```bash
npm run build
```

## Browser Support

The application works in all modern browsers that support ES2020 and React 18.

## License

This project is part of the GoIT React course curriculum.

## Support

For issues or questions, please refer to the
[NoteHub API Documentation](https://notehub-public.goit.study/api/docs).
