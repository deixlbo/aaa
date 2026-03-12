<<<<<<< HEAD
# Barangay Santiago Resident Portal

A comprehensive React-based Barangay Management System with a modern, responsive UI for managing residents, documents, programs, projects, officials, businesses, and community activities.

## 🎯 Features

- **Dashboard**: Overview of residents, documents, programs, and projects with key statistics
- **Residents Management**: Add, edit, delete residents with detailed information (age, gender, civil status, purok, contact)
- **Document Requests**: Track barangay clearance, certificates of residency, and other document requests
- **Blotter Reports**: File and manage incident reports with detailed information
- **Community Programs**: Manage health, education, livelihood, and other community programs
- **Development Projects**: Track infrastructure projects with budget, timeline, and progress
- **Officials Directory**: Manage barangay officials with contact information
- **Business Registry**: Register and manage local businesses with permits
- **News & Announcements**: Post featured and regular news updates
- **User Profile**: View user information and system access

## 🏗️ Architecture

### Technology Stack
- **Framework**: Next.js 16+ with App Router
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Fonts**: Poppins
- **State Management**: React Hooks + localStorage
- **Animations**: CSS transitions and keyframe animations

### Project Structure
```
app/
├── page.tsx                    # Login page
├── layout.tsx                  # Root layout with Poppins font
├── globals.css                 # Global styles
├── components/
│   └── DashboardLayout.tsx    # Main layout component with sidebar
├── hooks/
│   └── useData.ts             # Custom hook for data management
└── dashboard/
    ├── page.tsx               # Dashboard overview
    ├── residents/page.tsx     # Residents management
    ├── documents/page.tsx     # Document requests
    ├── blotter/page.tsx       # Blotter reports
    ├── programs/page.tsx      # Community programs
    ├── projects/page.tsx      # Development projects
    ├── officials/page.tsx     # Officials directory
    ├── businesses/page.tsx    # Business registry
    ├── news/page.tsx          # News & announcements
    └── profile/page.tsx       # User profile
```

## 🎨 Design Features

- **Minimalist UI**: Clean, professional design with emerald/teal color scheme
- **Responsive**: Mobile-first design that works on all devices
- **Smooth Animations**: Page transitions and modal animations (fade-in, zoom-in)
- **Dark-Friendly Navigation**: Gradient sidebar with light text
- **Modern Cards**: Rounded corners, shadows, and hover effects
- **Status Indicators**: Color-coded status badges (green for active, red for pending, etc.)

## 📱 Mobile Responsiveness

- Collapsible sidebar on mobile devices
- Responsive grids and tables
- Touch-friendly buttons and controls
- Optimized form layouts for small screens

## 🔐 Authentication

**Demo Credentials**:
- Email: `admin@barangay.gov`
- Password: `admin123`

The system uses localStorage for simple authentication. For production, integrate with a proper authentication system.

## 💾 Data Storage

All data is stored in browser localStorage with the following keys:
- `residents` - Resident records
- `documents` - Document requests
- `blotters` - Blotter reports
- `programs` - Community programs
- `projects` - Development projects
- `officials` - Barangay officials
- `businesses` - Business registry
- `auth` - User authentication

## 🚀 Getting Started

1. Install dependencies:
```bash
npm install
# or
pnpm install
```

2. Run the development server:
```bash
npm run dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

4. Login with demo credentials

## 🎮 Key Features by Module

### Residents
- Add/edit/delete residents
- Filter by purok
- Search by name
- Mark as indigent
- Track age, gender, civil status

### Documents
- Request barangay clearance, certificates
- Track request status (pending, approved, processing, completed)
- Manage document types and pricing
- Sort by status and type

### Blotter Reports
- File incident reports
- Select incident type and recipient
- Track report status
- View detailed report information

### Programs
- Create community programs
- Track budget and beneficiaries
- Set program status
- Manage program head and timeline

### Projects
- Track development projects
- Monitor progress with visual indicators
- Manage budget and timeline
- Store contractor and location info

### Officials
- Maintain contact directory
- Track positions and terms
- Manage committee assignments
- Quick contact access

### Businesses
- Register local businesses
- Track business permits and expiry
- Monitor permit status
- Filter by business type

### News
- Post announcements and news
- Feature important posts
- Categorize by topic
- Full-text reading modal

## ⚙️ Customization

### Colors
Change the emerald/teal theme in components by modifying the Tailwind classes:
- Primary: `emerald-600` / `emerald-700`
- Secondary: `teal-600` / `teal-700`

### Data Validation
Add validation rules in each page's `handleSave()` function.

### Backend Integration
Replace localStorage operations with API calls to connect to a backend database.

## 📝 License

This project is part of the Barangay Santiago Management System.

## 🤝 Support

For issues or feature requests, contact the Barangay IT Office.
=======
# santiagosaz
>>>>>>> 7ea0790f3cfc176bbf760dfcc1058df6ff814009
