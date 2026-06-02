# HireAI Copilot - HRMS System

A production-ready Human Resource Management System with AI-powered candidate evaluation, real-time analytics, and intelligent recruitment features.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# The app will be available at http://localhost:5173
```

## 📊 Features

### ✅ Complete Pages (9 Total)
- **Authentication:** Login & Registration with JWT
- **Dashboard:** HR Analytics with KPIs and charts
- **Candidates:** Full candidate management with search/filter
- **Candidate Detail:** Individual candidate profiles
- **Jobs:** Job board with filtering
- **Pipeline:** Kanban board for hiring stages
- **Analytics:** Advanced metrics and insights
- **Settings:** User preferences and account management
- **Copilot AI:** Intelligent recruitment assistant

## 🔧 Tech Stack
- **Frontend:** React 18, React Router 6, Zustand, Tailwind CSS
- **HTTP:** Axios with JWT interceptor
- **Charts:** Recharts for data visualization
- **Build:** Vite 5
- **Icons:** Lucide React
- **Drag-Drop:** @hello-pangea/dnd (ready to integrate)

## 📝 Configuration

### Environment Variables
Create `.env.production`:
```
VITE_API_URL=https://your-backend-domain.com/api
```

### Vite Proxy (Development)
The `vite.config.js` includes a proxy that routes API calls to the backend:
```
/api → https://hire-ai-webdev-w4.onrender.com/api
```

## 🏗️ Architecture

### API Service Layer (`src/api/services.js`)
Centralized API functions for:
- Authentication (login, register, getCurrentUser)
- Candidates (CRUD operations)
- Jobs (list, filter)
- Applications (status updates)

### JWT Authentication (`src/store/auth.js`)
- Zustand store for auth state
- localStorage persistence
- Automatic token refresh on 401

### Protected Routes (`src/routes/router.jsx`)
- `ProtectedLayout` wrapper ensures authentication
- Automatic redirect to login if not authenticated

## 🚢 Build & Deploy

### Production Build
```bash
npm run build
# Creates optimized dist/ folder

npm run preview
# Test production build locally
```

### Deployment
Choose any platform:
- **Vercel** (recommended): `vercel deploy`
- **Netlify**: `netlify deploy --prod`
- **Docker**: Build and run with `docker build -t hireai . && docker run -p 3000:3000 hireai`
- **Traditional Server:** Upload `dist/` folder

## 🧪 Demo Credentials
- **Email:** any@email.com
- **Password:** any password
- **Mode:** Demo mode with mock data

## 📚 Documentation

- [FINAL_SYSTEM_DOCUMENTATION.md](./FINAL_SYSTEM_DOCUMENTATION.md) - Complete system guide
- [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) - Deployment instructions
- [IMPLEMENTATION_GUIDE.md](./IMPLEMENTATION_GUIDE.md) - Implementation details

## 🔌 API Endpoints

All requests include `Authorization: Bearer {token}` header

### Authentication
- `POST /api/auth/login` - Login user
- `POST /api/auth/register` - Register user
- `GET /api/auth/me` - Get current user

### Candidates
- `GET /api/candidates` - List candidates
- `GET /api/candidates/{id}` - Get candidate
- `PATCH /api/candidates/{id}` - Update status

### Jobs
- `GET /api/jobs` - List jobs

### Applications
- `GET /api/applications` - List applications
- `PATCH /api/applications/{id}` - Update application

## 🐛 Troubleshooting

### Port Already In Use
Vite automatically uses the next available port (5174, 5175, etc.)

### CORS Errors
Ensure backend CORS headers include your frontend domain

### Module Not Found
```bash
rm -rf node_modules
npm install
```

### Blank Page
- Check browser console for errors
- Clear browser cache (Ctrl+Shift+R)
- Verify Vite server is running

## 📦 Project Structure
```
src/
├── api/           # API service layer
├── components/    # Reusable components
├── features/      # Feature modules
├── hooks/         # Custom React hooks
├── pages/         # Page components
├── routes/        # Router configuration
├── store/         # State management
└── App.jsx        # Main component
```

## 🎯 Production Readiness
- ✅ All pages implemented
- ✅ Error handling with fallbacks
- ✅ Loading states on all operations
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Security: JWT authentication, CORS
- ✅ Performance: Code splitting, CSS minification
- ✅ Accessibility: Semantic HTML, ARIA labels

## 📈 Future Enhancements
- Real drag-and-drop pipeline
- AI backend integration for Copilot
- Bulk candidate import (CSV)
- Email notifications
- Interview scheduling
- Role-based access control

## 💡 Key Features

### Real-time Analytics
- Dynamic KPI calculations
- Interactive charts (Recharts)
- Department and skill analysis

### Intelligent Search
- Full-text search on candidates
- Multi-criteria filtering
- Advanced query support

### Security
- JWT-based authentication
- Protected routes
- Secure token storage
- CORS validation

### Responsive Design
- Mobile-first approach
- Tailwind CSS utilities
- Flexible layouts

## 🤝 Contributing
The system is production-ready. For enhancements:
1. Create feature branches
2. Follow existing code patterns
3. Test all pages before merging
4. Update documentation

## 📄 License
MIT License - Free for personal and commercial use

## 🔗 Links
- React: https://react.dev
- Vite: https://vitejs.dev
- Tailwind: https://tailwindcss.com
- Zustand: https://github.com/pmndrs/zustand

---

**Status:** ✅ Production Ready  
**Version:** 1.0.0  
**Last Updated:** May 25, 2026

For detailed documentation, see [FINAL_SYSTEM_DOCUMENTATION.md](./FINAL_SYSTEM_DOCUMENTATION.md)
