# Divine CRM Frontend

Modern CRM (Customer Relationship Management) system built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- **Dashboard** - Overview of all CRM modules
- **Leads & Contacts** - Manage customer leads and contact information
- **Products** - Product catalog and inventory management
- **Proposals** - Create and manage customer proposals
- **Messages** - System messages and AI agent notifications
- **Problems** - Issue tracking and resolution management
- **AI Pages** - AI agent configuration and management
- **Settings** - System configuration and preferences

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Custom components built from scratch (no UI library)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd divine-crm-fe
```

2. Install dependencies
```bash
npm install
```

3. Run the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
divine-crm-fe/
├── src/
│   ├── app/                  # Next.js app router pages
│   │   ├── leads/           # Leads & Contacts page
│   │   ├── products/        # Products page
│   │   ├── proposals/       # Proposals page
│   │   ├── messages/        # Messages page
│   │   ├── problems/        # Problems page
│   │   ├── ai-pages/        # AI Pages management
│   │   ├── settings/        # Settings page
│   │   ├── layout.tsx       # Root layout
│   │   ├── page.tsx         # Home/Dashboard page
│   │   └── globals.css      # Global styles
│   └── components/
│       ├── ui/              # Reusable UI components
│       │   ├── Button.tsx
│       │   ├── Input.tsx
│       │   ├── Select.tsx
│       │   ├── Table.tsx
│       │   ├── Modal.tsx
│       │   ├── Card.tsx
│       │   └── Badge.tsx
│       └── layout/          # Layout components
│           ├── Sidebar.tsx
│           └── Header.tsx
├── public/                  # Static files
├── next.config.mjs         # Next.js configuration
├── tailwind.config.ts      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Design Features

- Dark theme with elegant gray color scheme
- Responsive design for all screen sizes
- Custom scrollbars
- Smooth transitions and hover effects
- Intuitive navigation with sidebar
- Modal dialogs for forms
- Table views with sorting and filtering
- Status badges and indicators

## Backend Integration

This frontend is designed to work with the divine-crm-be backend API. Authentication has been intentionally left empty for future implementation.

To integrate with the backend:
1. Update the API endpoint in the settings
2. Implement authentication middleware
3. Add API calls to fetch and mutate data

## Future Enhancements

- [ ] User authentication and authorization
- [ ] Real-time notifications
- [ ] Advanced data filtering and sorting
- [ ] Export functionality (CSV, PDF)
- [ ] Charts and analytics dashboard
- [ ] Mobile app version
- [ ] Dark/Light theme toggle
- [ ] Internationalization (i18n)

## License

MIT License
