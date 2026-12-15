# StudentHub 📱

<<<<<<< Updated upstream
A feature-rich React Native + Expo mobile app for college students to manage study sessions, tasks, notes, and more with a beautiful, responsive UI.

## 🎯 Features

### 📚 Study Planner
- **Timer System** - Track study sessions with real-time countdown
- **Audio Notifications** - Get alerted when study time is complete (beeps on web, haptic + audio on mobile)
- **Calendar Date Picker** - Easy date selection with month/year navigation
- **Session Management** - Add, edit, delete study sessions
- **Priority Levels** - Categorize by Low, Medium, High priority
- **Statistics Dashboard** - View total, completed, and pending sessions
- **Auto-complete at Top** - Newly added sessions appear at the top of the list

### ✅ Tasks
- **Quick Task Management** - Create and track assignments
- **Mark Complete** - Check off completed tasks
- **Edit & Delete** - Full CRUD operations
- **Persistent State** - Tasks appear at top when added
- **Header Image** - Visual task management header

### 📝 Notes
- **Organize by Subject** - Group notes by course
- **Rich Note Creation** - Add subject, title, and content
- **Search Capability** - Find notes easily
- **New at Top** - Newly created notes appear first
- **Header Image** - Beautiful notes header

### 👤 Profile
- **User Information** - Display profile details
- **Quick Stats** - See study progress at a glance
- **Modern Card Layout** - Clean, modern design
- **Info Badges** - Quick reference information

### ℹ️ About
- **Group Information** - Meet the team
- **Member Names** - List of Group 4 members
- **App Features Overview** - Learn what StudentHub offers

### 🎨 Dashboard
- **Real-time Overview** - See all your academic data
- **Animated Cards** - Smooth fade, slide, and scale animations
- **Bouncy Pulse Animation** - Continuous eye-catching course card animation
- **Student Profile Image** - Personalized dashboard header
- **Quick Stats** - Total sessions, completed, and pending count

## 🚀 Technical Highlights

### Animations
- **Initial Load** - Fade in + slide up + scale (600ms)
- **Continuous** - Bouncy pulse on course card (5-second cycle)
- **Native Driver** - Smooth 60fps animations with no performance impact

### Audio & Notifications
- **Cross-Platform** - Works on iOS, Android, and web
- **Multiple Methods**:
  - Haptic feedback (vibration on mobile)
  - Web Audio API beeps (on browsers)
  - Data URI sound playback (in Expo Go)
- **Auto-trigger** - Sound plays when timer reaches 0
- **Manual Trigger** - Also plays when pressing "Complete" button

### UI/UX
- **Dark Mode Support** - Automatically adapts to system theme
- **Responsive Design** - Works on phones, tablets, and web
- **Header Images** - Beautiful cover images on each screen
- **Color-coded Priority** - Visual priority indicators
- **Modern Components** - Cards, badges, and modals with smooth transitions

### Calendar Picker
- **Touch-friendly** - Easy date selection
- **Month Navigation** - Prev/next month buttons
- **Visual Feedback** - Selected date highlighted in blue
- **Modal Design** - Doesn't interfere with form flow

### Timer System
- **Real-time Countdown** - Seconds counted down live
- **Play/Pause Control** - Start and stop as needed
- **Complete & Mark** - Finish timer and mark session done automatically
- **Stop Button** - Cancel without marking complete
- **Progress Bar** - Visual timer progress indicator

## 📁 Project Structure

```
app/
├── _layout.tsx          # Navigation tabs
├── index.tsx            # Dashboard with animations
├── grades.tsx           # Study Planner (timer + calendar)
├── tasks.tsx            # Task management
├── notes.tsx            # Notes organizer
├── profile.tsx          # Profile screen (redesigned)
└── about.tsx            # About with Group 4 info

components/
├── Button.tsx
├── Card.tsx
├── DashboardCard.tsx
├── IconButton.tsx
├── InputField.tsx
├── StatCard.tsx
├── StudentAvatar.tsx
└── ThemedText.tsx

constants/
├── colors.ts
├── spacing.ts
├── typography.ts
└── mockData.ts

hooks/
├── useGrades.ts
├── useNotes.ts
├── useProfile.ts
├── useTasks.ts
└── index.ts

assets/
├── images/
│   ├── student.jpg
│   ├── forstudyplanner.jpg
│   ├── fortask.jpg
│   └── fornotes.png
└── sounds/
    └── notification.wav
```

## 🛠️ Setup & Installation

### Prerequisites
- Node.js (v18+)
- npm or yarn
- Expo CLI: `npm install -g expo-cli`

### Quick Start
=======
A modern React Native + Expo mobile application for college students to manage tasks, grades, notes, and study plans. Connected to a Laravel REST API backend for persistent data storage and authentication.

**Status:** ✅ Production-ready | **Version:** 1.0.0 | **Last Updated:** 2024

---

## 🎯 Quick Overview

StudentHub is a **fully functional academic management system** with:
- 🔐 Secure authentication with token-based login
- 📊 Real-time dashboard with task statistics
- ✅ Complete CRUD operations for tasks, notes, grades, and study plans
- 🎨 Modern design system with dark/light mode support
- 📱 Cross-platform (iOS, Android, Expo Go)
- 🔄 Live data synchronization with backend
>>>>>>> Stashed changes

---

## ✨ Core Features

| Feature | Description |
|---------|-------------|
| 🔐 **Authentication** | Email/password login & registration with secure token storage |
| 📊 **Dashboard** | Real-time overview of tasks, grades, notes, and study plans with daily study tip |
| ✅ **Tasks** | Create, update, complete, and delete tasks with priority levels |
| 📈 **Grades** | Track course grades with subject information and remarks |
| 📝 **Notes** | Create and organize notes by title and content |
| 📅 **Study Planner** | Schedule study sessions with native date/time pickers |
| ⏱️ **Study Timer** | Full-screen countdown timer for active study sessions with play/pause controls |
| 📊 **Study Statistics** | Track study sessions, weekly/monthly hours, current streak, and top subjects |
| 👤 **Profile** | View and update user profile information |
| 🌙 **Dark Mode** | Automatic light/dark theme based on system settings |

---

## 🛠️ Technology Stack

### Frontend
- **React Native 0.81.5** - Cross-platform mobile framework
- **Expo 54.0.36** - Development platform & toolkit
- **Expo Router 6.0.24** - File-based routing
- **TypeScript 5.9.2** - Type-safe code
- **Axios 1.6.5** - HTTP client
- **Expo Secure Store** - Token storage

### Backend
- **Laravel** - PHP REST API framework
- **Laravel Sanctum** - API token authentication
- **MySQL** - Relational database
- **REST API** - 25+ endpoints

---

## 📋 System Requirements

### Minimum Requirements
- **Node.js:** v18+
- **npm:** v9+
- **Expo CLI:** Latest
- **Android/iOS:** Emulator or physical device with Expo Go

### Backend Requirements
- **Laravel 10+** (or compatible version)
- **PHP 8+**
- **MySQL 5.7+**
- **Composer**
- **Backend URL:** http://192.168.0.170:8000/api (adjustable in `utils/api.ts`)

---

## 🚀 Quick Start (5 minutes)

### 1. Install Dependencies
```bash
<<<<<<< Updated upstream
# 1. Navigate to project
=======
>>>>>>> Stashed changes
cd studenthub
npm install
```

<<<<<<< Updated upstream
# 3. Start development
=======
### 2. Configure Backend URL
Edit `utils/api.ts` and set your backend URL:
```typescript
export const API_BASE_URL = 'http://192.168.0.170:8000/api';
```

### 3. Start Development Server
```bash
>>>>>>> Stashed changes
npm run start

# 4. Run on device
# Press 'i' for iOS, 'a' for Android, or 'w' for web
```

<<<<<<< Updated upstream
## 🎮 Testing on Expo Go

1. Download **Expo Go** on your phone
2. Scan the QR code from `npm run start`
3. App loads instantly - no build needed!

## ✅ Quality Checks

```bash
npm run lint              # ESLint code style
npx tsc --noEmit          # TypeScript type checking
npm run start             # Visual testing
```
## 🎨 Color Scheme

### Light Mode
- Background: `#f9f9f9`
- Cards: `#ffffff`
- Text: `#000000`
- Primary: `#007AFF`

### Dark Mode
- Background: `#1a1a1a`
- Cards: `#2a2a2a`
- Text: `#ffffff`
- Primary: `#007AFF`

## 📦 Dependencies

### Core
- `react-native` - Mobile framework
- `expo` - Development platform
- `expo-router` - File-based routing

### Features
- `@expo/vector-icons` - Icon library (MaterialIcons, MaterialCommunityIcons)
- `expo-haptics` - Vibration feedback
- `expo-av` - Audio playback for notifications

### UI/State
- `react-native-reanimated` - Advanced animations
- `react-native-gesture-handler` - Gesture support


```
app/
├── _layout.tsx          # Navigation tabs
├── index.tsx            # Dashboard with animations
├── grades.tsx           # Study Planner (timer + calendar)
├── tasks.tsx            # Task management
├── notes.tsx            # Notes organizer
├── profile.tsx          # Profile screen (redesigned)
└── about.tsx            # About with Group 4 info

components/
├── Button.tsx
├── Card.tsx
├── DashboardCard.tsx
├── IconButton.tsx
├── InputField.tsx
├── StatCard.tsx
├── StudentAvatar.tsx
└── ThemedText.tsx

constants/
├── colors.ts
├── spacing.ts
├── typography.ts
└── mockData.ts

hooks/
├── useGrades.ts
├── useNotes.ts
├── useProfile.ts
├── useTasks.ts
└── index.ts

assets/
├── images/
│   ├── student.jpg
│   ├── forstudyplanner.jpg
│   ├── fortask.jpg
│   └── fornotes.png
└── sounds/
    └── notification.wav
```

## 🛠️ Setup & Installation

### Prerequisites
- Node.js (v18+)
- npm or yarn
- Expo CLI: `npm install -g expo-cli`

### Quick Start

```bash
# 1. Navigate to project
cd studenthub
=======
### 4. Run on Device/Emulator
- Press `a` for Android emulator
- Press `i` for iOS simulator  
- Press `w` for web browser
- Scan QR code with Expo Go app on physical device

---

## 📖 Documentation

Complete documentation is available in the `docs/` folder:

| Document | Purpose |
|----------|---------|
| **[docs/SETUP.md](docs/SETUP.md)** | Detailed installation & configuration |
| **[docs/API_REFERENCE.md](docs/API_REFERENCE.md)** | Complete API endpoint documentation |
| **[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)** | System design & data flow |
| **[docs/AUTHENTICATION.md](docs/AUTHENTICATION.md)** | Auth flow & token management |
| **[docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md)** | UI design tokens & components |
| **[docs/FEATURES.md](docs/FEATURES.md)** | Feature breakdown & usage |

---
>>>>>>> Stashed changes

# 2. Install dependencies
npm install

<<<<<<< Updated upstream
# 3. Start development
npm run start

# 4. Run on device
# Press 'i' for iOS, 'a' for Android, or 'w' for web
```

## 🎮 Testing on Expo Go

1. Download **Expo Go** on your phone
2. Scan the QR code from `npm run start`
3. App loads instantly - no build needed!

## ✅ Quality Checks

```bash
npm run lint              # ESLint code style
npx tsc --noEmit          # TypeScript type checking
npm run start             # Visual testing
```

## 🎨 Color Scheme

### Light Mode
- Background: `#f9f9f9`
- Cards: `#ffffff`
- Text: `#000000`
- Primary: `#007AFF`

### Dark Mode
- Background: `#1a1a1a`
- Cards: `#2a2a2a`
- Text: `#ffffff`
- Primary: `#007AFF`

## 📦 Dependencies

### Core
- `react-native` - Mobile framework
- `expo` - Development platform
- `expo-router` - File-based routing

### Features
- `@expo/vector-icons` - Icon library (MaterialIcons, MaterialCommunityIcons)
- `expo-haptics` - Vibration feedback
- `expo-av` - Audio playback for notifications

### UI/State
- `react-native-reanimated` - Advanced animations
- `react-native-gesture-handler` - Gesture support

## 🔄 Recent Changes

### Study Planner Enhancements
✅ Replaced Grade Calculator with Study Planner  
✅ Added working timer system (start, pause, complete, stop)  
✅ Implemented audio notifications for completion  
✅ Added calendar date picker modal  
✅ Fixed button layout to fit all screen sizes  
✅ Made newly added sessions appear at top  

### Dashboard Improvements
✅ Added student profile image header  
✅ Implemented smooth animations (fade, slide, scale)  
✅ Added continuous bouncy pulse on course card  
✅ Responsive design for mobile and web  

### Profile & About
✅ Redesigned Profile with modern card layout  
✅ Updated About screen with Group 4 members  
✅ Removed Learning Concepts section  
✅ Added member names (roles removed)  

### Tasks & Notes
✅ Updated to show new items at top  
✅ Added header images to both screens  
✅ Responsive layout for all devices  

### General
✅ Fixed all TypeScript errors  
✅ Resolved git merge conflicts  
✅ Cleaned up unused imports  
✅ Ensured linting passes  

## 📱 Supported Platforms

- ✅ iOS (via Expo Go or native build)
- ✅ Android (via Expo Go or native build)
- ✅ Web (via Expo Web)

## 🎓 Learning Outcomes

Through building StudentHub, you'll learn:
- ✅ React Native fundamentals
- ✅ Expo Router for navigation
- ✅ React Hooks (useState, useEffect, useCallback, useRef)
- ✅ Custom hooks creation
- ✅ TypeScript in React Native
- ✅ Dark/light mode implementation
- ✅ Animations with React Native Animated API
- ✅ Cross-platform audio/haptic feedback
- ✅ Responsive mobile UI design
- ✅ State management patterns

## 📊 App Stats

- **7 Screens** - Dashboard, Study Planner, Tasks, Notes, Profile, About, etc.
- **4 Components** - Card, Button, IconButton, InputField
- **3 Custom Hooks** - useGrades, useNotes, useTasks
- **100+ Styled Elements** - Buttons, cards, modals, badges
- **Dark Mode Support** - Full theme switching
- **Animations** - Multiple smooth transitions
- **Audio Notifications** - Cross-platform support

## 🚀 Future Enhancements

- Push notifications
- Data persistence (AsyncStorage)
- Cloud sync
- Social features
- Advanced analytics
- Study goal tracking
- Calendar integration

## 📝 Code Quality

- **TypeScript** - Full type safety
- **ESLint** - Code style consistency
- **React Best Practices** - Following hooks and components best practices
- **Responsive Design** - Works on all screen sizes

## 🤝 Development Notes

- All state is local (no backend required)
- Suitable for learning React Native
- Easy to extend and customize
- Well-organized component structure
- Clear naming conventions

## 📄 License

MIT License - Feel free to use and modify

## 👥 Contributors

## 🔄 Recent Changes

### Study Planner Enhancements
✅ Replaced Grade Calculator with Study Planner  
✅ Added working timer system (start, pause, complete, stop)  
✅ Implemented audio notifications for completion  
✅ Added calendar date picker modal  
✅ Fixed button layout to fit all screen sizes  
✅ Made newly added sessions appear at top  

### Dashboard Improvements
✅ Added student profile image header  
✅ Implemented smooth animations (fade, slide, scale)  
✅ Added continuous bouncy pulse on course card  
✅ Responsive design for mobile and web  

### Profile & About
✅ Redesigned Profile with modern card layout  
✅ Updated About screen with Group 4 members  
✅ Removed Learning Concepts section  
✅ Added member names (roles removed)  

### Tasks & Notes
✅ Updated to show new items at top  
✅ Added header images to both screens  
✅ Responsive layout for all devices  

### General
✅ Fixed all TypeScript errors  
✅ Resolved git merge conflicts  
✅ Cleaned up unused imports  
✅ Ensured linting passes  

## 📱 Supported Platforms

- ✅ iOS (via Expo Go or native build)
- ✅ Android (via Expo Go or native build)
- ✅ Web (via Expo Web)

## 🎓 Learning Outcomes

Through building StudentHub, you'll learn:
- ✅ React Native fundamentals
- ✅ Expo Router for navigation
- ✅ React Hooks (useState, useEffect, useCallback, useRef)
- ✅ Custom hooks creation
- ✅ TypeScript in React Native
- ✅ Dark/light mode implementation
- ✅ Animations with React Native Animated API
- ✅ Cross-platform audio/haptic feedback
- ✅ Responsive mobile UI design
- ✅ State management patterns

## 📊 App Stats

- **7 Screens** - Dashboard, Study Planner, Tasks, Notes, Profile, About, etc.
- **4 Components** - Card, Button, IconButton, InputField
- **3 Custom Hooks** - useGrades, useNotes, useTasks
- **100+ Styled Elements** - Buttons, cards, modals, badges
- **Dark Mode Support** - Full theme switching
- **Animations** - Multiple smooth transitions
- **Audio Notifications** - Cross-platform support

## 🚀 Future Enhancements

- Push notifications
- Data persistence (AsyncStorage)
- Cloud sync
- Social features
- Advanced analytics
- Study goal tracking
- Calendar integration

## 📝 Code Quality

- **TypeScript** - Full type safety
- **ESLint** - Code style consistency
- **React Best Practices** - Following hooks and components best practices
- **Responsive Design** - Works on all screen sizes

## 🤝 Development Notes

- All state is local (no backend required)
- Suitable for learning React Native
- Easy to extend and customize
- Well-organized component structure
- Clear naming conventions

## 📄 License

MIT License - Feel free to use and modify

## 👥 Contributors

**Group 4** - College Project  
Built with React Native & Expo
=======
```
studenthub/
├── app/                          # Expo Router screens
│   ├── _layout.tsx               # Root navigation & auth check
│   ├── auth/                     # Authentication screens
│   │   ├── login.tsx
│   │   ├── register.tsx
│   │   └── _layout.tsx
│   ├── (app)/                    # App screens (protected)
│   │   ├── dashboard.tsx
│   │   ├── tasks.tsx
│   │   ├── grades.tsx            # Study Planner
│   │   ├── notes.tsx
│   │   ├── profile.tsx
│   │   ├── about.tsx
│   │   └── _layout.tsx
│   └── _layout.tsx               # App initialization
│
├── components/                   # Reusable UI components
│   ├── DashboardCard.tsx
│   ├── DrawerNavigator.tsx
│   ├── DateTimePicker.tsx
│   ├── LoadingIndicator.tsx
│   ├── StudyTimer.tsx            # Full-screen timer for study sessions
│   ├── StudyStatsCard.tsx        # Statistics card showing study progress
│   └── [other components]
│
├── services/                     # API service layer
│   ├── authService.ts            # Authentication
│   ├── taskService.ts            # Tasks
│   ├── noteService.ts            # Notes
│   ├── gradeService.ts           # Grades
│   ├── studyPlanService.ts       # Study Plans
│   ├── studySessionService.ts    # Study sessions & statistics
│   ├── dashboardService.ts       # Dashboard stats
│   └── index.ts
│
├── context/                      # React Context
│   └── AuthContext.tsx           # Global auth state
│
├── utils/                        # Utility functions
│   └── api.ts                    # Axios client & token management
│
├── constants/                    # Shared constants
│   ├── index.ts                  # Colors, spacing, fonts
│   ├── studyTips.ts              # Study tips collection
│   └── mockData.ts               # (Legacy - not used)
│
├── types/                        # TypeScript definitions
│   └── index.ts
│
├── hooks/                        # Custom React hooks
│   ├── useGrades.ts
│   ├── useNotes.ts
│   ├── useTasks.ts
│   └── [other hooks]
│
├── assets/                       # Images, icons, fonts
│   └── images/
│
├── docs/                         # Documentation
│   ├── README.md
│   ├── SETUP.md
│   ├── API_REFERENCE.md
│   ├── ARCHITECTURE.md
│   ├── AUTHENTICATION.md
│   ├── DESIGN_SYSTEM.md
│   ├── FEATURES.md
│   └── [other docs]
│
├── package.json
├── app.json
├── tsconfig.json
└── README.md                     # This file
```

---

## 🔄 Core Workflows

### Authentication Flow
1. User enters email/password on login screen
2. App sends POST request to `/api/login`
3. Backend validates credentials and returns API token
4. App securely stores token using Expo Secure Store
5. Token automatically included in all subsequent API requests
6. Protected routes accessible after authentication

### Data Fetching Flow
1. Component mounts or screen comes into focus
2. Service layer calls `getApiClient()` to get configured Axios instance
3. Axios request includes Bearer token from Secure Store
4. Backend validates token and processes request
5. Data returned to component and displayed
6. `useFocusEffect` enables auto-refresh when navigating back to screen

### CRUD Operations Example (Tasks)
```typescript
// Create
await taskService.createTask({ title: "...", priority: "high" })

// Read
const tasks = await taskService.getTasks()

// Update
await taskService.updateTask(id, { status: "completed" })

// Delete
await taskService.deleteTask(id)
```

---

## 🧪 Quality Assurance

### Code Quality Checks
```bash
# ESLint - Code style
npm run lint

# TypeScript - Type checking
npx tsc --noEmit

# Full diagnostic
npx expo-doctor
```

### Testing
- Lint checks: 0 errors, 0 warnings
- TypeScript: Valid type definitions
- Manual testing: All screens tested on Android emulator

---

## 📱 Running the App

### On Android Emulator
```bash
npm run start
# Press 'a' in terminal
# App opens in emulator
```

### On iOS Simulator
```bash
npm run start
# Press 'i' in terminal
# App opens in simulator
```

### On Physical Device
```bash
npm run start
# Scan QR code with Expo Go app
# App opens on device
```

### Web Browser
```bash
npm run start
# Press 'w' in terminal
# App opens in browser (limited functionality)
```

---

## 🔐 Security Features

✅ **Token-based authentication** using Laravel Sanctum
✅ **Secure token storage** using Expo Secure Store
✅ **HTTPS recommended** for production
✅ **Input validation** on all forms
✅ **Protected routes** that require authentication
✅ **Automatic token refresh** on API requests
✅ **Logout clears token** from secure storage

---

## 📊 API Endpoints (25 total)

All endpoints require authentication (Bearer token) and return JSON.

### Authentication (3)
- `POST /api/register` - Register new user
- `POST /api/login` - Login user
- `POST /api/logout` - Logout user

### Users (2)
- `GET /api/user` - Get current user
- `POST /api/user/update` - Update user profile

### Tasks (5)
- `GET /api/tasks` - List all tasks
- `GET /api/tasks/{id}` - Get single task
- `POST /api/tasks` - Create task
- `PUT /api/tasks/{id}` - Update task
- `DELETE /api/tasks/{id}` - Delete task

### Notes (5)
- `GET /api/notes` - List all notes
- `GET /api/notes/{id}` - Get single note
- `POST /api/notes` - Create note
- `PUT /api/notes/{id}` - Update note
- `DELETE /api/notes/{id}` - Delete note

### Grades (5)
- `GET /api/grades` - List all grades
- `GET /api/grades/{id}` - Get single grade
- `POST /api/grades` - Create grade
- `PUT /api/grades/{id}` - Update grade
- `DELETE /api/grades/{id}` - Delete grade

### Study Plans (5)
- `GET /api/study-plans` - List all study plans
- `GET /api/study-plans/{id}` - Get single study plan
- `POST /api/study-plans` - Create study plan
- `PUT /api/study-plans/{id}` - Update study plan
- `DELETE /api/study-plans/{id}` - Delete study plan

### Study Sessions & Statistics (4)
- `GET /api/study-sessions` - List all study sessions
- `POST /api/study-sessions` - Create study session (log completed session)
- `GET /api/study-stats` - Get comprehensive study statistics
- `DELETE /api/study-sessions/{id}` - Delete study session

**→ See [docs/API_REFERENCE.md](docs/API_REFERENCE.md) for detailed endpoint documentation with examples.**

---

## 🎓 Project Assessment Checklist

✅ Laravel REST API with 29 endpoints (25 original + 4 study sessions)
✅ Token-based authentication (Laravel Sanctum)
✅ Protected API routes requiring authentication
✅ React Native mobile application
✅ Connected to live backend
✅ Secure token storage & persistence
✅ Live data fetching & display
✅ CRUD operations (Tasks, Notes, Grades, Study Plans, Study Sessions)
✅ Loading indicators & pull-to-refresh
✅ Navigation & error handling
✅ Both frontend & backend source code included
✅ Complete setup instructions
✅ Study timer with countdown & progress tracking
✅ Study statistics & analytics
✅ Session logging & persistence

---

## ❓ Troubleshooting

**Q: App can't connect to backend**
A: Check API_BASE_URL in `utils/api.ts` matches your backend URL

**Q: "Network error" on login**
A: Ensure backend server is running and accessible at configured URL

**Q: Token not persisting**
A: Check Expo Secure Store is properly configured (works on physical devices better than emulator)

**Q: Lint errors**
A: Run `npm run lint` to identify issues

**See [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md) for more solutions.**

---

## 📞 Development

For detailed development information, see:
- **[docs/SETUP.md](docs/SETUP.md)** - Setup & environment configuration
- **[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)** - System architecture
- **[docs/CONTRIBUTING.md](docs/CONTRIBUTING.md)** - Contribution guidelines

---

## 📄 Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2024 | Initial release - All core features complete |

---

## 🎓 Learning Outcomes

This project demonstrates:
- Cross-platform mobile development with React Native
- Expo framework and development workflow
- RESTful API design and consumption
- Authentication & token management
- State management with React Context
- TypeScript for type safety
- Component-based architecture
- Navigation & routing patterns
- Error handling & user feedback
- Professional code organization

---

## 📝 License

Academic project for ITM 112

---

## 👥 Support

For issues or questions:
1. Check the [docs/](docs/) folder for detailed guides
2. Review [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md)
3. Check [docs/FAQ.md](docs/FAQ.md) for common questions
4. Contact the development team

---

**Ready to get started? See [docs/SETUP.md](docs/SETUP.md) for installation instructions.**
>>>>>>> Stashed changes
