# Multi-Page React TypeScript Application (Role-Based Access Control)

## Role-Based Access Control (RBAC) Dashboard

A React + TypeScript application that demonstrates authentication, protected routes, role-based authorization, dynamic dashboards, and conditional UI rendering.

## Overview

This project implements a simple Role-Based Access Control (RBAC) system with three user roles:

- **Admin**
- **Editor**
- **Viewer**

Users can log in with a selected role and gain access to different dashboard features based on their permissions.

---

## Features

### Authentication System

- Login functionality using React Context API
- Global authentication state management
- User session handling
- Logout functionality

### Role-Based Authorization

- Three user roles:
  - Admin
  - Editor
  - Viewer
- Route protection based on authentication status
- Admin-only route access
- Dynamic dashboard content based on user role

### Protected Routing

- Public routes
- Protected routes requiring authentication
- Admin-only routes
- Automatic redirects for unauthorized access

### Dynamic Navigation

- Displays logged-in user's name
- Displays current user role
- Conditional navigation links
- Logout button

### Dashboard Panels

Each role receives a unique dashboard experience:

#### Viewer Panel

- Read-only statistics dashboard
- Monthly performance metrics
- Site visit analytics

#### Editor Panel

- Content management tools
- Create new posts
- Edit pending drafts

#### Admin Panel

- Critical system controls
- Administrative actions
- Database management functionality

---

## Technologies Used

- React
- TypeScript
- React Router DOM
- React Context API
- Functional Components
- React Hooks

---

## Project Structure

src/

- components/
  - Navbar.tsx
  - ProtectedRoutes.tsx
  - AdminPanel.tsx
  - EditorPanel.tsx
  - ViewerPanel.tsx

- context/
  - AuthContext.tsx

- pages/
  - Login.tsx
  - Dashboard.tsx
  - Profile.tsx
  - Settings.tsx

- App.tsx
- main.tsx
- index.css

---

## Authentication Flow

### Login Process

1. User enters a username.
2. User selects a role.
3. User clicks **Log In**.
4. User data is stored in Context API.
5. User is redirected to the dashboard.
