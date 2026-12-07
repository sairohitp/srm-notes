## SRM Notes

Notes app for SRM courses: write notes per subject, search them and keep them saved in your browser.

- Live app: https://sairohitp.github.io/srm-notes/
- Project page: https://sairohitp.github.io/srm-notes/project/
- All projects: https://sairohitp.github.io/portfolio/

### Features

- Notes grouped by subject
- Search across all notes
- Saved in the browser with localStorage

### Tech stack

React (Create React App).

### Run locally

| Task | Command |
|---|---|
| Install | `npm install` |
| Run the dev server | `npm start` |
| Build | `npm run build` |
| Build the project page | `make site` |
| Preview the project page | `make serve`, then visit http://localhost:8000 |
| Run the tests | `make test` |
| Run in Docker | `make docker`, then visit http://localhost:8080 |

### Project structure

| Path | Contents |
|---|---|
| `README.md` | This file |
| `package-lock.json` | File |
| `package.json` | npm scripts and dependencies |
| `public` | Static assets |
| `src` | Application source |
