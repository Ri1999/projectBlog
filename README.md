# Charukavya

> A creator-first story-writing and story reading platform where writers publish rich-text stories, connect with readers, and receive direct UPI appreciation—actively maintained with built-in moderation and user support.

**Live App:** https://charukavya.vercel.app/

---

## Overview

**Charukavya** is built as a live publishing space rather than a static read-only blog. Writers can draft, edit, and publish formatted stories, while readers get a distraction-free reading experience with theme/font controls, reactions(like/dislike), and direct UPI tipping, session security, abuse safeguards, and ongoing product support.

## Key Features

- **Direct Creator Monetization (UPI):** Readers can support writers directly by scanning their UPI QR code—enabling instant creator tipping without middleman gateway friction.
- **Rich-Text Publishing & Creator Workspace:** Write and edit formatted stories with TinyMCE (`/spill-ink`), browse the public feed (`/library`), manage published works and drafts (`/ink-creations`), and track activity from a personal creator dashboard (`/inkStation`).
- **Customizable Reading Experience:** Dedicated story views with dynamic font-size scaling, light/dark reading modes, and public author profiles.
- **Reader Engagement:** Interactive like/dislike reactions on stories so readers can engage directly with writers.
- **Account Security & OAuth2:** Supports Email/Password sign-up (with disposable/temporary email blocking, email verification, and password recovery) alongside OAuth2 login and active session validation.
- **Mobile-First Experience:** Responsive layouts, tap-friendly action bars, and scaled toast notifications tuned for small viewports (`< 480px`).

## Support, Moderation & Feedback

Charukavya is an actively maintained indie product with real operational workflows for writers and readers:

- **Fair Moderation & Report Appeals:** Community reporting includes self-report prevention guards, and flagged stories go through manual review rather than blind auto-deletion—writers affected by unfair or false reports can appeal for review and restoration.
- **Direct Support (`Contact Us`):** Dedicated channel for account queries, content/moderation appeals, general questions, or collaboration inquiries.
- **Product Feedback Loop (`Share Feedback`):** Built-in feedback flow for reporting bugs, requesting features, and sharing product suggestions to guide future iterations.
  
## Tech Stack

- **Frontend:** React, Vite, React Router, Redux Toolkit.
- **Backend-as-a-Service:** Appwrite (Auth, Database, Storage).
- **Rich Text & UI:** TinyMCE, React Toastify, CSS.
- **Deployment:** Vercel.

## Project Structure

src/
- **appwrite/** Appwrite service wrappers (auth, database/post services)
- **components/** All components with their css, including modals(header, footer, home, login... etc)
- **pages/** Route-level pages (AddPost, EditPost, Dashboard)
- **store/** Redux store and slices (authSlice, etc.)
- **App.jsx** Root layout and initial user session check
- **main.jsx** Router setup, modal providers, and toast container
