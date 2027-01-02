# prodesk-capstone-EduCore
# EduCore: Learning Management System

A role-based learning platform where students discover courses, watch lessons and track progress, and instructors publish course content.

| | |
|---|---|
| **Track** | Frontend |
| **Type** | Individual capstone |
| **Current phase** | Planning and architecture |
| **Figma** | https://www.figma.com/design/ikRkb1gnn4jgpEfbn82BrH/EduCore-LMS-Design-System?node-id=0-1&t=eyImWYuBTGC9C5qc-1 |

## 1. Problem
Online learners can easily lose their place when courses lack clear structure and progress feedback. Instructors need one simple place to organise and publish lessons. EduCore addresses both.

## 2. Users
| Role | Goal | Main actions |
|---|---|---|
| Student | Finish courses | Search, enroll, watch, track progress |
| Instructor | Publish courses | Create course, add lessons, upload assets |

## 3. Core Features
| Priority | Feature | Done when |
|---|---|---|
| P0 | Login and signup | User lands on the page for their role; protected routes block others |
| P0 | Course catalog | Search and category filter update the list |
| P0 | Student dashboard | Enrolled courses show with progress percentage |
| P0 | Course player | User can play a video and switch lessons |
| P0 | Progress tracking | Completed lessons stay marked after refresh |
| P1 | Instructor portal | Instructor can create a course and see simulated upload progress |
| P2 | Bookmarks | Student can save and remove a course |
| P2 | Dark mode | Theme choice is remembered |

**Out of scope:** payments, live classes, certificates and a real backend.

## 4. Tech Stack
| Tool | Why |
|---|---|
| React + Vite | Reusable components and fast development |
| React Router | Page navigation and protected routes |
| Redux Toolkit | Predictable shared state with async thunks |
| Tailwind CSS | Consistent, responsive styling |
| Mock Service Worker | Realistic API calls without a backend |

## 5. Screens and Routes
| Screen | Route | Access |
|---|---|---|
| Login / Signup | `/login` | Public |
| Course Catalog | `/courses` | Public |
| Student Dashboard | `/dashboard` | Student |
| Course Player | `/learn/:courseId` | Enrolled student |
| Instructor Portal | `/instructor` | Instructor |

## 6. State Architecture
![EduCore state tree](state-tree.png)

- **Global (Redux):** data used across several pages.
- **Local (component):** form inputs, open menus and modals.
- **Derived (selectors):** filtered courses and progress percentage, so they are never stored twice.
- **Persistence:** mock session, enrollments and progress are saved in `localStorage`.

**Example flow:** Mark lesson complete → `updateProgress` thunk → `PATCH /api/progress/:courseId` → `progress` slice updates → player and dashboard show the new value.

## 7. Mock API Endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/signup` | Create account |
| POST | `/api/auth/login` | Log in |
| GET | `/api/courses` | List and search courses |
| GET | `/api/courses/:id` | Course details and lessons |
| POST | `/api/enrollments` | Enroll in a course |
| GET | `/api/enrollments` | My courses |
| GET | `/api/progress/:courseId` | Get progress |
| PATCH | `/api/progress/:courseId` | Mark lesson complete |
| GET | `/api/instructor/courses` | Instructor's courses |
| POST | `/api/instructor/courses` | Create a course |
| POST | `/api/instructor/courses/:id/assets` | Upload lesson asset |

## 8. Planned Folder Structure
```
src/
├── app/          store and routes
├── features/     auth, courses, enrollment, player, progress, instructor
├── components/   shared UI
├── mocks/        API handlers and sample data
└── utils/
```

## 9. Quality Goals
- Responsive on mobile, tablet and desktop
- Keyboard accessible with readable colour contrast
- Loading, empty and error states on every data screen

## 10. Roadmap
| Week | Milestone |
|---|---|
| 1 | PRD, wireframes, state diagram |
| 2 | Setup, routing, authentication, mock API |
| 3 | Catalog, enrollment, dashboard |
| 4 | Course player, progress, instructor portal |
| 5 | Testing, polish, deployment |
