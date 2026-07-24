# Development Guide for AI Agents

## Overview

### General

- Use uv for managing Python virtual environments
- Use Bun for managing Node.js dependencies

### Server

- Built with Python
- Handle API requests with FastAPI
- Interact with database using SQLModel

### Web

- Built with Vite + React + React Router
- Use Hero UI for user interface
- Use StyleX for styling

## Project Structure

- `server`: Backend code
  - `src`: Source code for the backend
  - `pyproject.toml`: Python project configuration
- `web`: Web Frontend code
  - `src`: Source code for the frontend
  - `package.json`: Node.js project configuration
  - `tsconfig.json`: TypeScript configuration file
  - `vite.config.ts`: Vite configuration file
- `package.json`: Node.js project configuration for the entire project
- `pyproject.toml`: Python project configuration for the entire project
