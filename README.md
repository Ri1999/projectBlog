# Charukavya

Interactive story-publishing and creative writing platform built with React, Redux Toolkit, and Appwrite.

**Live Demo:** https://charukavya.vercel.app/

---

## Overview

Charukavya is a full-stack web application designed for writers and readers to publish, discover, and manage stories with a clean reading and editing experience. Built iteratively with a focus on real-world edge cases—such as session state handling, rate-limit feedback, and mobile responsiveness.

## Key Features

- **Authentication & Account Flows:** Sign up, login, email verification, and password recovery powered by Appwrite.
- **Story Creation & Management:** Rich-text editing with TinyMCE, post creation/editing, feed browsing, and personal dashboard (`/inkStation`).
- **Author & Reading Experience:** Dedicated story reading view (`/ink-creations/:slug`) and author profile view (`/author/:userId`).
- **Moderation & Feedback:** Content reporting flows, and support/feedback pages.
- **Mobile-First Polish:** Responsive layouts and toast notification scaling tuned for smaller viewports (including `< 480px`).

## Tech Stack

- **Frontend:** React, Vite, React Router, Redux Toolkit.
- **Backend-as-a-Service:** Appwrite (Auth, Database, Storage).
- **Rich Text & UI:** TinyMCE, React Toastify, CSS.
- **Deployment:** Vercel.

## Project Structure

src/
├── appwrite/        # Appwrite service wrappers (auth, database/post services)
├── components/      # All components with their css, including modals(header, footer, home, login... etc)
├── pages/           # Route-level pages (AddPost, EditPost, Dashboard)
├── store/           # Redux store and slices (authSlice, etc.)
├── App.jsx          # Root layout and initial user session check
└── main.jsx         # Router setup, modal providers, and toast container
