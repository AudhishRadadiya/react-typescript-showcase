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


## Manual Prompt ::

* I want to make an project for the interview so, i have mentioned some Rules and Functionalities which I want to make.
* Tech-Stack : React.js, Typescript, Tanstack-Query, React-Router, Zod, React-Hook-Form, Redux-Toolkit, MUI.

Rules:
1. Make reusable/common components
  - Make a common form component and it will be used for add and update both components
  - MUI UI components : Text field, auto-complete, button and more...
  - Create a separate hooks for API calling.
  - create the separate Typescript file for common types. 
  - Make a common component for store the constant/enum values (please make this flow wise
    like, create separate for product flow, authentication flow and etc...)   
2. Please keep the folder and file structure properly (keep flow wise like, all
   components/files related to product so, keep their own folder and etc...).
3. Call the API using Tanstack-Query with axios.
4. Use the redux-toolkit for data store and persist-data.
5. Please, very little use of "useState" hook to every components (Open only if possible
   like, open the dialog).        
6. Use "zod" for validations.
7. Take a expose/manual methods from common form using ref by useImperativeHandle hook
   (create a expose/ manual methods for onSubmit or other and, get those all methods in add
   and update component using useImperativeHandle hook)
8. Please, make all code (Javascript and Typescript) very easy so, it will be easy to
   understand.
9. Do not use "any", "as", "satisfies" and, if possible use mostly "type" allies instead of
   "interface" in Typescript
10. Make the Form using React-Hook-Form
11. Please, install all packages according to requirements : React-Router, Redux-Toolkit,
    TanStack-Query, React-Hook-Form, axios, lodash, zod.  


Functionalities ::

- Make both public and private separate components.
- Please make the interceptors for axios and TanStack-Query (do not make both in main file please, use the separate file)
 

1. SignedUp and SignedIn :
  - User can not access the SignedIn and SignedUp page after once they are SignedIn.
  - apply validation in form fields (name, email and password) 
  - Store the user data simple only in localStorage while SignIn or SignUp and use that
    data in component when we needed.

2. Product :
  - apply Logout option on right corner with functionality (clear the user data from
    local-storage when click on the button that's why user automatic move on the public
    route means, Signed-Up/Signed-In page).
  - Make a Product listing page with apply product filter/searchable (filters should be
    persist means, filter does not remove when refresh the page and, apply debounce when
    search the product) and pagination (please make the common components for filter and
    pagination).
  - User can Add, Update and Delete the product.
  - Edit and Delete option should be show in specific row wise data inside table listing.
  - when click on "Add Product" option then, open the dialog with some fields with proper
    field validations (decide the fields according to post API from
    "https://fakestoreapi.com") as well click on the "Edit Product" option. 
  - click on the "Delete" option then, open the popup for take the confirmation from user
    and call the API when confirm by user.
  - call the API for add and update form when click on submit button (please, call the API
    in Add and Update both separate component and take the onSubmit reference using
    useImparativeHandle hook from form and that should be call as a child component in Add
    and Update separate components).

* So, please provide accurate and proper prompt because, i will paste direct in VS Code-Copilot that's why i can easily build my interview project.
* Note : I will paste the prompt after, I will have finished the project setup manually.


## Claude Prompt according to above "Manual Prompt" ::

You are a senior React + TypeScript developer. I am building an interview project. The project setup is already done. Build a Product Management app following every rule below. Keep the code simple, readable and easy to explain in an interview.

## Before coding
1. Read package.json and tsconfig, and write code that matches the installed versions (React, MUI, React Router, Zod, TanStack Query).
2. Install any missing packages:
   npm install react-router @reduxjs/toolkit react-redux redux-persist @tanstack/react-query axios lodash zod react-hook-form @hookform/resolvers @mui/material @mui/icons-material @emotion/react @emotion/styled
   npm install -D @types/lodash

## Strict code rules
- Never use "any", "as" (including "as const") or "satisfies". Do not use non-null assertions (!) in new code.
- Use "type" aliases, not "interface".
- Do not use TypeScript enums. For constants, use plain objects with explicit types.
- Use "import type" for type-only imports.
- Use useState only for dialog open/selected item state. Use React Hook Form, Redux or TanStack Query for everything else.
- No business logic or API calls directly inside UI components. Put them in custom hooks.
- Small components, clear names, no clever one-liners, no unnecessary abstraction.

## Folder structure (feature/flow wise)
src/
  app/            store, typed redux hooks, providers, App
  api/            axiosInstance.ts, axiosInterceptors.ts, queryClient.ts (QueryClient + its global handlers)
  routes/         AppRoutes, PublicRoute, PrivateRoute, routePaths
  components/common/   FormTextField, FormAutocomplete, CommonButton, CommonDialog, ConfirmDialog, CommonTable, CommonFilter, CommonPagination, Loader, Notification
  features/auth/     components, pages, hooks, authSlice.ts, auth.schema.ts, auth.types.ts, auth.constants.ts
  features/product/  components, pages, hooks, api, productSlice.ts, product.schema.ts, product.types.ts, product.constants.ts
  types/          common.types.ts
  constants/      common.constants.ts

## Routing
- PublicRoute: /sign-up and /sign-in. A signed-in user is redirected to /products.
- PrivateRoute: /products. A signed-out user is redirected to /sign-in.
- Unknown routes redirect based on auth state.

## Authentication (local only, no API)
- SignUp fields: name, email, password. SignIn fields: email, password.
- Validate with Zod + React Hook Form (zodResolver): name min 2 characters, valid email, password min 8 characters with at least one letter and one number. SignIn only needs a valid email and a non-empty password.
- Store data with Redux Toolkit + redux-persist (localStorage). Keep "registeredUsers" and "currentUser" separately.
- SignUp rejects a duplicate email, saves the user and signs them in. SignIn checks email and password and shows an error if they do not match.
- currentUser must not contain the password.
- Show the current user's name in the header, with a Logout button in the top right. Logout clears currentUser, and the route guard moves the user to /sign-in.
- Add a short comment that storing passwords in localStorage is for demo only.

## API layer
- Base URL: https://fakestoreapi.com (from an .env variable VITE_API_BASE_URL).
- Endpoints: GET /products, GET /products/categories, POST /products, PUT /products/:id, DELETE /products/:id.
- axiosInterceptors.ts: request interceptor adds headers (and a demo token if signed in); response interceptor turns errors into a readable message. Register it without creating circular imports with the store.
- queryClient.ts: set default options, and use QueryCache and MutationCache onError/onSuccess to show global notifications. Do not put this in main.tsx.
- Create separate hooks: useProducts, useCategories, useAddProduct, useUpdateProduct, useDeleteProduct.
- Validate GET responses with Zod.

## Important: the API does not persist writes
POST, PUT and DELETE return a fake success response and save nothing. So:
- Still call the real API on add, update and delete.
- Only after success, save the change in productSlice (persisted): addedProducts, updatedProducts (by id) and deletedIds. Build it from the form values, not from the API response.
- Give added products a unique local id with Date.now(), because the API's returned id repeats.
- The list shown = added + server products, minus deletedIds, with updates applied. Do this in one hook (useVisibleProducts).

## Product listing
- MUI table with image, title, category, price, description (truncated) and row-wise Edit and Delete icon buttons.
- Show loading, error (with retry) and empty states.
- Filters: search by title and category (MUI Autocomplete).
- The API has no search or page offset, so filter and paginate on the client.
- Debounce search with lodash debounce (400 ms), and cancel it on unmount.
- Persist search, category, page and rows per page in Redux, so they survive refresh.
- Reset to the first page when a filter changes, and never stay on an empty page after a delete.
- CommonFilter and CommonPagination must be reusable and not know about products.

## Add / Edit / Delete
- "Add Product" button opens a dialog. Fields: title, price (positive number), description, category (Autocomplete), image (valid URL).
- Do not use z.coerce. Convert the price input to a number in the field's onChange.
- ProductForm is ONE common form used by both AddProduct and UpdateProduct. It receives defaultValues and onSubmit as props and has no API calls and no submit button.
- ProductForm exposes manual methods with useImperativeHandle:
  type ProductFormHandle = { submit: () => void; reset: () => void };
  Use ref as a prop for React 19, or forwardRef for React 18.
- AddProduct and UpdateProduct are separate components. Each renders ProductForm as a child, holds a ref, calls ref.current?.submit() from its dialog button, and calls its own API hook.
- Disable buttons while saving. Close the dialog only on success.
- Edit opens with the selected product's values filled in.
- Delete opens ConfirmDialog. Call the API only after the user confirms.

## How to work
Build in these phases. After each phase, make sure TypeScript and lint pass, list the files changed, explain the key ideas in a few simple lines, then STOP and wait for me to type "next".
1. Folder structure, types, constants, store, providers, theme
2. Routing and authentication
3. Axios, interceptors, query client, product API and hooks
4. Common components, product table, filters, pagination
5. ProductForm, Add, Update, Delete
6. Final check against every rule above, and a README