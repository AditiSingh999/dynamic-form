# Dynamic Form Builder

A dynamic form builder built with Next.js and TypeScript. Forms are generated from a JSON schema with real-time validation and conditional field visibility.

## Features

- Dynamic form generation from JSON schema
- Real-time field validation
- Conditional field visibility
- Multiple field types (text, number, date, select, checkbox, radio)
- Form preview before submission
- TypeScript for type safety

## Setup

1. Install dependencies:

```bash
npm install
```

2. Run development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## Deployment

### Vercel

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com) and import your repository
3. Vercel will auto-detect Next.js settings
4. Click Deploy

Your app will be live at `https://your-project.vercel.app`

## Project Structure

```
src/
├── app/              # Next.js pages
├── components/       # React components
│   └── fields/      # Field type components
├── context/         # Form state management
├── lib/             # Validation utilities
└── types/           # TypeScript types
```

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS

## How It Works

1. Form schema is fetched from API on page load
2. `FormContext` manages all form state (data, errors, visibility)
3. Field components render based on schema type
4. Validation runs in real-time as user types
5. Fields can show/hide based on other field values
6. On submit, form data is validated and preview modal opens

## API Schema

The form expects a JSON array with field objects:

```json
[
  {
    "field": "email",
    "label": "Email Address",
    "type": "text",
    "required": true,
    "validation": { "pattern": "email" }
  }
]
```

See `src/types/schema.ts` for full schema definition.

## License

MIT
