# Momentum

> **An offline-first productivity platform engineered to help users build long-term consistency through structured skill development, habit tracking, and gamified progression.**

Momentum is a production-ready Progressive Web App (PWA) designed to demonstrate modern frontend engineering principles while solving a real-world problem: helping people stay consistent as they learn new skills and build better habits.

Unlike traditional productivity applications that rely heavily on constant internet connectivity, Momentum follows an **offline-first architecture**, ensuring users can continue working seamlessly even without an internet connection. The application combines local-first data storage, optional cloud synchronization, interactive analytics, and gamification into a fast, responsive experience.

Originally built to support my own learning journey, Momentum has evolved into a comprehensive productivity platform suitable for developers, students, creators, freelancers, entrepreneurs, and professionals committed to continuous growth.

---

# The Problem

Many productivity and habit-tracking applications struggle with several common challenges:

* They become unusable without internet access.
* They focus on task completion instead of long-term skill development.
* They provide little motivation for maintaining consistency.
* They lack meaningful visual feedback to encourage progress.
* They store valuable personal data without giving users ownership or portability.

Momentum was built to solve these problems through an offline-first architecture, gamified progression, visual analytics, and optional cloud synchronization.

---

# Engineering Objectives

Momentum was designed around several core engineering goals:

* Build an offline-first web application with full functionality without internet access.
* Deliver an installable Progressive Web App experience.
* Maintain fast local performance using browser storage.
* Provide optional cloud synchronization without sacrificing offline capability.
* Encourage long-term user engagement through gamification.
* Offer meaningful progress visualization using interactive analytics.
* Enable users to export and own their data.

---

# System Architecture

```
                 User
                   │
                   ▼
            Presentation Layer
          (HTML + Tailwind CSS)
                   │
                   ▼
          Application Logic
            (JavaScript)
                   │
        ┌──────────┴──────────┐
        ▼                     ▼
 IndexedDB             Firebase Sync
(Local Storage)      (Cloud Backup)
        │                     │
        └──────────┬──────────┘
                   ▼
            User Dashboard
```

The application follows a **local-first architecture**, ensuring users experience immediate responsiveness while optionally synchronizing data across devices through Firebase Authentication and Cloud Firestore.

## Account and sync status

Momentum is configured for Firebase project `momentum-elorapeter-progress`. Email/Password sign-in is enabled, Cloud Firestore is provisioned in `africa-south1`, and `elorapeter.github.io` is an authorized Firebase Authentication domain. The Firebase web settings in [`config.js`](config.js) are public client identifiers; access to cloud progress is controlled by [`firestore.rules`](firestore.rules), which limits each account to its own progress document and allows feedback creation without feedback reads.

The app remains usable without an account and stores progress locally first. After a user signs in, the app can sync progress across devices; it compares timestamps when reconciling a local and cloud snapshot. A network connection is needed for account access and cloud sync, while existing device progress remains available offline.

To deploy Firestore rules after changing them, run `firebase deploy --only firestore:rules` from this directory with the Firebase CLI authenticated to the configured project. Firebase Authentication accepts the shared GitHub Pages hostname, so the domain authorization applies to all repositories hosted under `elorapeter.github.io`.

---

# Core Features

## Skill Management

* Create unlimited skills
* Organize skills with categories and tags
* Track learning progress
* Monitor long-term development

## Milestone Tracking

* Weighted milestones
* Completion progress
* XP rewards
* Deadline management

## Daily Practice Logging

* Daily activity tracking
* Streak management
* Practice history
* Long-term consistency monitoring

## Progress Analytics

* Interactive progress charts
* GitHub-style contribution heatmaps
* XP tracking
* Level progression
* Statistics dashboard

## Gamification

* XP system
* User levels
* Achievement badges
* Consistency rewards
* Streak tracking

## Reflections

* Personal learning journal
* Skill-specific reflections
* Growth documentation

## Styled to Sell Mode

Premium productivity mode unlocked through the **Styled to Sell Kit**, providing structured content creation workflows and predefined milestones for entrepreneurs and content creators.

## Data Export

Users can export their progress as:

* JSON
* CSV
* PNG Skill Cards
* PDF Reports

## Progressive Web App

* Installable application
* Offline support
* Service Worker caching
* Native app-like experience

## Cloud Synchronization

Optional Firebase authentication enables:

* Secure login
* Cross-device synchronization
* Cloud backup
* Data recovery

---

# Engineering Decisions

## Offline-First Architecture

Momentum prioritizes local data storage to ensure the application remains fully functional without network connectivity. Users can continue working regardless of internet availability.

## Progressive Web App

The application was developed as a PWA to provide:

* Installation on desktop and mobile
* Offline caching
* Faster repeat visits
* Native-like user experience

## Optional Cloud Sync

Rather than requiring authentication, Momentum allows users to begin immediately while offering optional cloud synchronization through Firebase.

This reduces onboarding friction while preserving cross-device functionality.

## Data Visualization

Interactive charts and heatmaps provide meaningful insights into long-term progress instead of simple task completion.

## Gamification

Rather than relying solely on reminders, Momentum encourages consistency using intrinsic motivation through XP, achievements, levels, and streaks.

---

# Performance Strategy

Momentum was optimized for responsiveness through:

* Offline-first architecture
* Service Worker asset caching
* Local-first rendering
* Lightweight JavaScript
* Minimal network dependency
* Progressive enhancement
* Fast repeat loads

The phone layout keeps navigation and actions within thumb reach, gives dialogs their own scroll area when the on-screen keyboard is open, respects safe areas on notched devices, and honors reduced-motion preferences. Cloud accounts remain optional; without Firebase setup, local progress continues to work on the current browser.

## Checks

Run `npm ci` and `npm test` to verify progress snapshot merging and the local-first account fallback. `node tests/static-app.test.cjs` checks the published page wiring, account rules, and mobile layout styles. GitHub Actions runs these checks and JavaScript syntax validation for pull requests.

---

# Tech Stack

## Frontend

* HTML5
* Tailwind CSS
* JavaScript (ES6)

## Libraries

* Chart.js
* Day.js
* html2canvas
* jsPDF
* Font Awesome

## Backend Services

* Firebase Authentication
* Cloud Firestore

## PWA

* Service Worker
* Web App Manifest
* Offline Caching

## Deployment

* GitHub Pages

---

# Installation

Clone the repository:

```bash
git clone https://github.com/EloraPeter/Momentum.git
```

Navigate into the project:

```bash
cd Momentum
```

Run a local server:

```bash
npx serve
```

Open the application in your browser.

---

# Optional Cloud Setup

To enable cross-device synchronization:

1. Create a Firebase project and enable Email/Password sign-in.
2. Create a Cloud Firestore database.
3. Add the Firebase web app settings to `config.js`.
4. Publish `firestore.rules` and authorize the deployed and local hostnames in Firebase Authentication.

Without this setup, progress remains available in the current browser only. Firebase's web configuration is public; never rely on hiding it for security. Configure Authentication and Firestore rules before accepting real user data.

---

# Project Structure

```
Momentum
│
├── index.html
├── style.css
├── script.js
├── service-worker.js
├── manifest.json
├── assets/
└── README.md
```

---

# Future Roadmap

* AI-powered skill planning
* Calendar integration
* Push notifications
* Enhanced analytics dashboard
* Goal recommendation engine
* Improved synchronization conflict resolution
* Team collaboration
* Plugin architecture
* Native mobile packaging

---

# Lessons Learned

Building Momentum strengthened practical experience in:

* Offline-first application architecture
* Progressive Web App development
* Browser storage management
* State management
* Data visualization
* Authentication workflows
* Cloud synchronization
* User experience engineering
* Performance optimization

---

# About the Developer

Momentum was designed and developed by **Florence Ofuokwu (EloraPeter)** as part of a broader mission to build production-ready software systems that solve real-world problems while showcasing modern software engineering practices.

GitHub: https://github.com/EloraPeter

Portfolio: https://elorapeter.github.io/My-Portfolio/

---

# Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push your branch.
5. Open a Pull Request.

---

# License

© 2026 Florence Ofuokwu (EloraPeter). All rights reserved.

Licensed for educational and portfolio purposes unless otherwise stated.
