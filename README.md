# Typed ToDo App
A simple, clean, and fully **type-safe** Todo application built with **React + TypeScript**.  
It includes  adding, completing, and deleting tasks with a modern UI.
## Features
- Add new todos
- Mark todos as completed with a checkbox
- Delete todos
- Fully typed with TypeScript (`interface` used for all props and state)
- Empty state handling

## Tech Stack

- React
- TypeScript
- Create React App
- Pure CSS (no external libraries)

## Project Structure
src/
├── App.tsx              # Main component + state logic
├── components/
│   ├── AddTodoForm.tsx  # Input form to add new todos
│   ├── TodoList.tsx     # Renders the list of todos
│   └── TodoItem.tsx     # Single todo item with checkbox & delete
└── App.css              # Styling

## Getting Started

### Prerequisites

- Node.js 
- npm

### Installation

1. Clone or download the project
2. Install dependencies

```bash
npm install
