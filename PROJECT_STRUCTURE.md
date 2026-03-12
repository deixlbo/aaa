# Barangay Santiago - React Portal System

## Project Structure

```
/src
├── /pages
│   └── HomePage.jsx (Main landing page with portal selection)
├── /residents (Resident Portal)
│   ├── ResidentPortal.jsx (Layout wrapper)
│   ├── /components
│   │   └── Sidebar.jsx
│   └── /pages
│       ├── IndexPage.jsx (Home)
│       ├── LoginPage.jsx (Login)
│       ├── DashboardPage.jsx (Dashboard)
│       ├── DocumentsPage.jsx (Request Documents)
│       ├── BlotterPage.jsx (File Reports)
│       ├── NewsPage.jsx (News & Updates)
│       ├── ProgramsPage.jsx (Community Programs)
│       ├── AboutPage.jsx (About/Officials)
│       └── ProfilePage.jsx (User Profile)
├── /officials (Officials Portal)
│   ├── OfficialsPortal.jsx (Layout wrapper)
│   ├── /components
│   │   └── Sidebar.jsx
│   └── /pages
│       ├── IndexPage.jsx (Home)
│       ├── LoginPage.jsx (Login)
│       ├── DashboardPage.jsx (Dashboard)
│       ├── ResidentsPage.jsx (Manage Residents)
│       ├── DocumentsPage.jsx (Process Documents)
│       ├── BlotterPage.jsx (Manage Cases)
│       ├── ProgramsPage.jsx (Manage Programs)
│       ├── BusinessesPage.jsx (Business Registry)
│       ├── NewsPage.jsx (Post News)
│       └── ProfilePage.jsx (Official Profile)
├── App.jsx (Router setup)
├── main.jsx (Entry point)
└── index.css (Global styles)
```

## Features

### Residents Portal (Emerald/Teal Theme)
- Dashboard with activity overview
- Request documents (Barangay Clearance, Indigent Certificate, etc.)
- File blotter reports with categories
- View community news and updates
- Browse community programs
- View officials directory
- Manage personal profile

### Officials Portal (Blue/Indigo Theme)
- Administrative dashboard with statistics
- Residents management (Add/Edit/Delete)
- Document processing (Approve/Reject)
- Blotter case management
- Program administration with budgets
- Business registry management
- Post and manage news announcements
- Official profile management

## Technology Stack
- React 18.2.0
- React Router DOM 6.20.0
- Tailwind CSS 3.4.0
- Vite 5.0.8
- Lucide React Icons

## Authentication
- Simple localStorage-based authentication
- Separate credentials for residents and officials
- Demo credentials available on login pages

**Residents Demo:**
- Email: resident@example.com
- Password: password123

**Officials Demo:**
- Email: official@barangay.gov
- Password: admin123

## Running the Project

```bash
npm install
npm run dev
```

The app will open on http://localhost:3000

## Key Features Implemented
✓ Fully responsive mobile/tablet/desktop design
✓ Smooth page transitions with fade animations
✓ Collapsible mobile sidebar navigation
✓ Complete CRUD operations for all data
✓ Data persistence using localStorage
✓ Minimalist, clean UI design
✓ Professional color schemes per portal
✓ Form validations and error handling
✓ Status indicators and badges
✓ Hover effects and interactive elements
