# TaskManager

A desktop-style task manager built with React and Vite. It shows how to use reusable UI components, `useReducer`, object factories, filters, and custom projects.

> **Development status:** TaskManager is still in development. App state is managed with `useReducer` through the custom `useTaskManagerState` hook. Saving data in the browser is planned for a later update.

TaskManager organizes tasks into useful views and custom projects. The interface has three main parts: navigation, a task list, and task details. This is also a learning project that keeps state logic, data work, object creation, and UI code separate.

## Features

- Create, edit, complete, and delete tasks
- Organize tasks into custom projects
- Edit task titles, descriptions, priorities, deadlines, and project assignments
- Browse views for all, today's, important, and completed tasks
- Sort tasks by creation date, title, priority, or deadline
- Show completed and active tasks in sections that users can open or close
- Create, rename, describe, and delete projects
- Display task counters for views and projects
- Give every task and project the same structure through factory functions

## Tech Stack

- **React 19** for the user interface
- **Vite 7** for development and production builds
- **JavaScript (ES modules)** for application logic
- **CSS** for the layout and component styling
- **React Icons** for interface icons
- **ESLint** for code checks

## Architecture

The code is split into clear areas:

- **Components** show navigation, task lists, controls, and task details.
- **`useTaskManagerState`** connects components to state actions without passing `dispatch` into the UI.
- **Reducer state** keeps task, project, and selection changes in one place.
- **Factory functions** create tasks and projects with the same structure and default values.
- **Utility functions** filter and sort tasks, and format deadlines. They do not depend on the UI.
- **Constants** store views, input limits, calendar data, priorities, and sort options.

Task and project actions are created inside the custom hook. Components receive simple functions for adding, updating, deleting, selecting, and completing items.

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm

## Available Scripts

| Command           | Description                                                   |
| ----------------- | ------------------------------------------------------------- |
| `npm run dev`     | Start the Vite development server with automatic page updates |
| `npm run build`   | Create a production build                                     |
| `npm run preview` | Preview the production build locally                          |
| `npm run lint`    | Run ESLint across the project                                 |

## Roadmap

- Save and check browser data with local storage
- Add task search and tag filtering
- Add repeating tasks
- Improve date support for leap years
- Add automatic tests for reducers, factories, filters, and user actions
- Improve keyboard controls and make the app easier to use for everyone
- Add a responsive mobile layout

## What I Learned

- Splitting a React interface into reusable components
- Updating state without changing old objects
- Creating tasks and projects with factory functions
- Keeping data work separate from UI code
- Improving an existing application step by step
