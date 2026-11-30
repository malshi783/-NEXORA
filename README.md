# NEXORA – Next Generation Developer Learning Platform

<p align="center">
  <strong>Explore. Learn. Evolve.</strong>
</p>

<p align="center">
  A modern learning platform concept designed to help university students and aspiring developers explore technology, improve programming skills, and prepare for their software engineering careers.
</p>

---

## About NEXORA

NEXORA is a developer learning platform designed to bring programming education, coding practice, technical interview preparation, and learning progress tracking into one environment.

The goal is to create an interactive learning experience where students and IT beginners can explore different technology areas, follow structured learning paths, practise programming concepts, and track their development.

The platform aims to make technical learning more accessible through English learning content supported by Sinhala explanations.

## Project Goals

- Provide structured technology learning paths.
- Help beginners explore programming languages and development technologies.
- Encourage practical programming exercises.
- Support technical interview preparation.
- Track individual learning progress and achievements.
- Create an engaging and modern learning environment.

## Planned Features

| Feature | Description | Status |
|---|---|---|
| Home Page | Introduces the NEXORA platform | Completed – Initial version |
| Explore / Learning Universe | Discover technologies and learning paths | Planned |
| Dashboard | View learning activity and progress | Planned |
| Learning Space | Access lessons and learning materials | Planned |
| Code Arena | Practise programming challenges | Planned |
| Interview Studio | Prepare for technical interviews | Planned |
| My Evolution | Track achievements and development | Planned |
| User Profile | Manage personal account information | Planned |

## Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3

### UI & Animation
- Framer Motion
- Lucide React
- React Three Fiber
- Three.js
- React Three Drei

### Backend – Planned
- Java
- Spring Boot
- Spring Security
- REST APIs

### Database – Planned
- MySQL

## Current Development Progress

The project is currently in its initial frontend development stage.

Completed work:

- Created the React application using Vite.
- Configured the frontend development environment.
- Installed the required frontend dependencies.
- Organised the project into pages and reusable components.
- Developed the initial NEXORA landing page.
- Created the NEXORA CORE 3D visual using React Three Fiber and Drei.
- Added the initial dark futuristic interface design.
- Configured the local development server.

Further development will focus on completing the remaining frontend pages, implementing backend functionality, and integrating the database.

## NEXORA CORE

NEXORA CORE is the signature 3D visual element of the platform.

It was developed using React Three Fiber and Drei, with Three.js providing the underlying 3D rendering.

The visual includes:

- Geometric crystal structures.
- Orbital rings created using torus geometry.
- Floating animation.
- Lighting effects.
- A star-field background.

It represents the platform's central idea of continuous learning and technological evolution.

## Project Structure

```text
NEXORA/
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── NexoraCore.jsx
    │   │   └── Sidebar.jsx
    │   │
    │   ├── pages/
    │   │   ├── HomePage.jsx
    │   │   ├── ExplorePage.jsx
    │   │   ├── DashboardPage.jsx
    │   │   ├── CodeArenaPage.jsx
    │   │   ├── EvolutionPage.jsx
    │   │   ├── InterviewPage.jsx
    │   │   ├── LearningPage.jsx
    │   │   └── ProfilePage.jsx
    │   │
    │   ├── App.jsx
    │   ├── App.css
    │   ├── index.css
    │   └── main.jsx
    │
    ├── index.html
    └── package.json
```

*Note: Some page components are currently starting points and are not yet fully implemented.*

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Visual Studio Code (recommended)

### 1. Clone the repository

```bash
git clone https://github.com/malshi783/-NEXORA.git
```

### 2. Navigate to the frontend directory

```bash
cd -NEXORA/frontend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open in your browser

```text
http://localhost:5173/
```

## Learning & Development

NEXORA is also a personal learning and development project. Through building this platform, I am improving my knowledge of:

- React component-based development.
- Frontend project architecture.
- JavaScript and modern web development.
- Responsive UI design.
- 3D visualisation in React.
- Git and GitHub version control.
- Full-stack application development.

## Future Improvements

- Complete all planned frontend pages.
- Implement responsive layouts for mobile and desktop.
- Develop REST APIs using Spring Boot.
- Implement user registration and authentication.
- Integrate MySQL database.
- Add structured learning paths and coding challenges.
- Implement learning progress tracking.
- Test and deploy the complete application.

## Project Status

**Currently in active development.**

NEXORA is an evolving project. Features and architecture may change as development progresses.

---

<p align="center">
  <strong>NEXORA</strong><br>
  Explore. Learn. Evolve.
</p>