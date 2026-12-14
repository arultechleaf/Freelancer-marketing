# Freelancer Marketing Site (Next.js + MVC)

```
npm install
npm run dev
```

## MVC layout
| Layer | Folder | Role |
|---|---|---|
| **Model** | `src/types`, `src/data` | Shapes + raw content |
| **Controller** | `src/controllers`, `src/app/api` | Business logic: query, filter, validate |
| **View** | `src/components`, `src/app/**/page.tsx` | UI only - pages call controllers, pass data to components |

Reusable UI lives in `src/components/ui` (Button, Badge, Container, SectionTitle).
Styles: `src/app/globals.css` (design tokens in `:root`).
