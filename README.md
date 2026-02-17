# Manufacturing ERP System - BevFlow

A comprehensive ERP system for beverage manufacturing operations.

## Project Structure

```
Manufacturing ERP/
├── frontend/
│   ├── src/
│   │   ├── Admin/          # Admin user interface
│   │   │   ├── components/ # Admin-specific components
│   │   │   └── ...
│   │   ├── Manager/        # Manager user interface (future)
│   │   ├── Employee/       # Employee user interface (future)
│   │   └── ...
│   └── ...
└── backend/
    └── ...
```

## Features

### Admin Panel
- **Production Planning**: Schedule and monitor production batches
  - Interactive production schedule grid (Gantt chart style)
  - Date navigation
  - Summary metrics cards
  - Filter and batch creation capabilities

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Copy the environment file:
```bash
cp .env.example .env
```

4. Start the development server:
```bash
npm run dev
```

The backend API will be available at `http://localhost:5000`

## Technology Stack

### Frontend
- React 18
- React Router DOM
- Vite
- Lucide React (Icons)
- CSS3

### Backend
- Node.js
- Express.js
- CORS

## User Roles

- **Admin**: Full access to all modules (currently implemented)
- **Manager**: Management-level access (coming soon)
- **Employee**: Employee-level access (coming soon)

## Development

The project follows a modular structure where each user role has its own folder within the frontend. This allows for:
- Role-specific components and layouts
- Independent routing per user type
- Easy scalability for additional user roles

## License

MIT
