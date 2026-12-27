# react-typescript-showcase
Showcasing modern frontend development skills using React.js, TypeScript, Tanstack-Query and industry-standard best practices.

# Product Management App

A small interview project for managing products with React, TypeScript, MUI, Redux Toolkit, and TanStack Query.

## Requirements

- Node.js 22.22 or later
- npm

The installed React Router version declares Node.js 22.22 or later as its supported engine.

## Run locally

Install dependencies and start the Vite development server:

```sh
npm install
npm run dev
```

The `.env` file sets `VITE_API_BASE_URL` to `https://fakestoreapi.com`. Set that variable in the project root to use another compatible API.

## Checks

```sh
npm run lint
npm run build
```

## App behavior

- Sign-up and sign-in are local demo flows. Redux Persist stores registered users and the current user in browser localStorage.
- Passwords are stored in localStorage for demonstration only. Do not use this authentication or password storage in production.
- Product and category reads use Fake Store API and validate their responses with Zod.
- Fake Store API does not persist product writes. Successful add, update, and delete requests are reflected in the app's persisted Redux product state instead.
- Search, category, page, and rows-per-page preferences persist across refreshes.

## Project layout

- `src/app`: Redux store, typed hooks, providers, notifications, and theme
- `src/api`: Axios setup, interceptors, and TanStack Query client
- `src/routes`: route paths and authentication guards
- `src/components/common`: shared form, table, filter, pagination, dialog, and feedback components
- `src/features/auth`: local authentication schemas, hooks, pages, and state
- `src/features/product`: product API, forms, hooks, pages, and state