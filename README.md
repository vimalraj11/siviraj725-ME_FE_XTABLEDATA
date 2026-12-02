# XTableData

React + Vite app that adds people (place, name, age) to a table.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## How it works

- Inputs in order: `input[name="place"]`, `input[name="name"]`, `input[name="age"]`.
- Add puts the row in the table (Place | Name | Age | Action) and clears the inputs; Clear resets them without adding.
- Each row has a Remove button. An empty table shows "No entries yet. Add your first row!"

## Deploy (Vercel)

```bash
npx vercel --prod
```
