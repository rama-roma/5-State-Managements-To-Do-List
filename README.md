# State Management Playground (Sync & Async)

A clean educational project that demonstrates multiple state management approaches in React — both synchronous and asynchronous.

This repository is built for learning, comparison, and clarity.
Each state manager is implemented separately but follows the same Todo logic, making differences easy to understand.

🚀 Tech Stack

React + TypeScript

Vite

Tailwind CSS

Ant Design

JSON Server (for async examples)

🧠 State Management Libraries Covered

✅ Context API

✅ Jotai

✅ Redux Toolkit

✅ MobX

✅ Zustand

Each library has:

Sync version

Async version

List page

Details (Info) page


📂 Project Structure
src/
├─ components/
│  └─ linkButton.tsx
│
├─ pages/
│  ├─ context/
│  │  └─ infoSyncContext.tsx
│  │
│  ├─ jotai/
│  │  ├─ asyncJotai.tsx
│  │  ├─ infoAsyncJotai.tsx
│  │  └─ infoSyncJotai.tsx
│  │
│  ├─ mobX/
│  │  ├─ asyncMobX.tsx
│  │  ├─ infoAsyncMobX.tsx
│  │  └─ infoSyncMobX.tsx
│  │
│  ├─ redux/
│  │  ├─ asyncRedux.tsx
│  │  ├─ infoAsyncRedux.tsx
│  │  └─ infoSyncRedux.tsx
│  │
│  ├─ zustand/
│  │  ├─ asyncZustand.tsx
│  │  ├─ infoAsyncZustand.tsx
│  │  └─ infoSyncZustand.tsx
│  │
│  ├─ home.tsx
│  ├─ context.tsx
│  ├─ jotai.tsx
│  ├─ mobX.tsx
│  ├─ redux.tsx
│
├─ store/
│  ├─ context/
│  ├─ jotai/
│  │  ├─ todo.ts
│  │  └─ todos.ts
│  ├─ mobX/
│  │  ├─ todo.ts
│  │  └─ todos.ts
│  ├─ redux/
│  │  ├─ reducers/
│  │  └─ store.ts
│  └─ zustand/
│     ├─ todo.ts
│     └─ todos.ts
│
├─ App.tsx
├─ layout.tsx
├─ main.tsx
├─ index.css
│
├─ db.json
└─ package.json

⚙️ Features

🔍 Search todos

🎯 Filter by status (All / Active / Inactive)

➕ Add new todo

✏️ Edit todo

🗑️ Delete todo

🔄 Toggle status

📄 Separate Info page for each item

🌸 Consistent pink-themed UI