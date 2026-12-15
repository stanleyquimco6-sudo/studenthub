# Features Guide

Complete feature breakdown with usage instructions and screenshots reference.

---

## 📋 Table of Contents

1. [Authentication](#authentication)
2. [Dashboard](#dashboard)
3. [Task Management](#task-management)
4. [Notes](#notes)
5. [Grades & Study Planner](#grades--study-planner)
6. [Profile](#profile)
7. [UI/UX Features](#uiux-features)
8. [Advanced Features](#advanced-features)

---

## 🔐 Authentication

### Registration

**What it does:**
Create a new user account for StudentHub.

**How to use:**
1. Launch the app
2. Tap "Register" on login screen
3. Enter full name, email, password
4. Confirm password
5. Tap "Sign Up"
6. Account created → Automatically logged in
7. Redirected to dashboard

**Requirements:**
- Name: 2+ characters
- Email: Valid email format, must be unique
- Password: 8+ characters, must match confirmation
- No special requirements beyond these

**What happens behind the scenes:**
- Password is hashed with bcrypt (never stored plaintext)
- API token generated and stored securely
- User data synced to backend

---

### Login

**What it does:**
Access existing account with email and password.

**How to use:**
1. Launch app → Login screen appears
2. Enter email
3. Enter password
4. Tap "Login"
5. Credentials validated with backend
6. API token stored securely
7. Dashboard loads automatically

**Features:**
- Remember me (via secure token storage)
- Session persists across app restarts
- Automatic logout after logout action
- Clear error messages for failed login

**Error handling:**
- "Invalid email or password" → Check credentials
- "Network error" → Check internet connection
- "Server error" → Backend may be down

---

### Logout

**What it does:**
End current session and return to login screen.

**How to use:**
1. Tap your profile (bottom-left drawer icon)
2. Scroll to bottom
3. Tap "Logout"
4. Confirm logout
5. Session ended, returned to login screen

**What happens:**
- API token deleted from backend
- Token removed from device (Secure Store)
- All data cleared from memory
- Must login again to access account

---

## 📊 Dashboard

**What it does:**
Central hub showing all academic data at a glance.

### Dashboard Components

#### Study Tip of the Day
**Feature:**
- Randomly selected daily study advice
- Changes on each app launch
- 20 curated study tips

**Example tips:**
- "Break your study sessions into 25-minute focused intervals (Pomodoro Technique)"
- "Take handwritten notes — they help you retain information better"
- "Get enough sleep — it's crucial for memory consolidation"

---

#### Task Overview

**What it shows:**
- Total tasks count
- Completed tasks count
- In-progress tasks count
- Pending tasks count
- Progress bar showing completion percentage

**Example:**
```
Task Overview
████░░░░░░  60% (3 of 5 completed)

Total: 5
Completed: 3
In Progress: 1
Pending: 1
```

**How it updates:**
- Automatically fetches from backend on dashboard load
- Auto-refreshes when you navigate back
- Pull down to manually refresh

---

#### Quick Access Cards

**What it shows:**
Four cards with quick links to main features:

1. **Grades Card** (Green)
   - Shows: Total grades count
   - Tap to: Navigate to Grades screen

2. **Tasks Card** (Blue)
   - Shows: Pending tasks count
   - Tap to: Navigate to Tasks screen

3. **Notes Card** (Purple)
   - Shows: Total notes count
   - Tap to: Navigate to Notes screen

4. **Study Plans Card** (Orange)
   - Shows: Total scheduled study sessions
   - Tap to: Navigate to Study Planner

**Example:**
```
┌─────────────────────────────────┐
│  📈 Grades          │  ✅ Tasks  │
│  3 grades          │  5 pending │
├─────────────────────────────────┤
│  📝 Notes           │ 📅 Study   │
│  8 notes           │  2 planned │
└─────────────────────────────────┘
```

---

## ✅ Task Management

### Create Task

**How to use:**
1. Tap "Tasks" from dashboard or drawer
2. Tap "+ New Task" button
3. Fill in details:
   - **Title** (required) - Task name
   - **Description** (optional) - Details
   - **Priority** (default: Medium) - low/medium/high
   - **Due Date** (optional) - Calendar picker
4. Tap "Save Task"

**Example:**
```
Title: Complete Math Assignment
Description: Chapters 5-6, problems 1-20
Priority: High
Due Date: Jan 25, 2024
```

---

### View Tasks

**Screen layout:**
- List of all your tasks
- Color-coded by priority (Red=High, Orange=Medium, Blue=Low)
- Shows status badge (Pending/In Progress/Completed)
- Shows due date

**Task card shows:**
- Task title
- Due date (if set)
- Priority level
- Current status
- Delete button

---

### Update Task Status

**How to use:**
1. Tap on a task card
2. See three status options:
   - Pending (gray)
   - In Progress (orange)
   - Completed (green)
3. Tap status to change
4. Changes saved immediately
5. Progress bar on dashboard updates

**Example flow:**
```
Task: Complete Project Report
Pending → In Progress → Completed
```

---

### Delete Task

**How to use:**
1. Tap task card to open
2. Look for delete icon (🗑️) on right side
3. Tap delete
4. Confirm deletion
5. Task removed from list

**Warning:** Deletion is permanent

---

## 📝 Notes

### Create Note

**How to use:**
1. Navigate to "Notes" from menu or dashboard
2. Tap "+ New Note" button
3. Enter:
   - **Title** (required) - Note name
   - **Content** (required) - Your notes
4. Tap "Save Note"

**Example:**
```
Title: Database Design Principles
Content: Normalization, ACID properties, indexing strategies...
```

---

### View Notes

**Features:**
- List of all notes
- Sorted by most recent
- Tap to view full content
- Pull down to refresh

**Display:**
```
┌──────────────────────────────┐
│ Database Design Principles   │
│ Just updated 2 hours ago     │
└──────────────────────────────┘
```

---

### Edit Note

**How to use:**
1. Tap a note to open
2. Tap edit icon
3. Modify title or content
4. Tap "Save"

---

### Delete Note

**How to use:**
1. Open note
2. Tap delete icon
3. Confirm deletion
4. Note removed

---

## 📈 Grades & Study Planner

This screen has two tabs: **Study Plans** and **Grades**.

### Create Study Plan

**What it does:**
Schedule focused study sessions with specific timing.

**How to use:**
1. Navigate to "Study Planner" (called "Grades" in menu)
2. Click "Study Plans" tab
3. Tap "+ New Study Plan"
4. Fill in:
   - **Subject** (required) - What you're studying
   - **Description** (optional) - Topics to cover
   - **Study Date** (required) - Date picker
   - **Start Time** (required) - Time picker
   - **End Time** (required) - Time picker (must be after start)
5. Tap "Save Study Plan"

**Features:**
- Native date picker (platform-native UI)
- Native time picker (platform-native UI)
- Duration automatically calculated
- Validation ensures end time > start time

**Example:**
```
Subject: Advanced JavaScript
Description: Cover async/await, promises, closures
Study Date: Jan 20, 2024
Start Time: 14:00
End Time: 16:00
Duration: 2h 00m
```

---

### View Study Plans

**Display:**
```
┌────────────────────────────────┐
│ 📅 Jan 20, 2024               │
│ Advanced JavaScript            │
│ 🕐 14:00 - 16:00 (2h 00m)     │
│ Topics: async/await, closures │
└────────────────────────────────┘
```

**Features:**
- Shows date prominently
- Shows time range and duration
- Shows description if entered
- Sorted by date (upcoming first)

---

### Create Grade

**How to use:**
1. Navigate to "Study Planner"
2. Click "Grades" tab
3. Tap "+ New Grade"
4. Fill in:
   - **Subject** (required) - Course/subject name
   - **Grade** (required) - A, A+, 90, 4.0, etc.
   - **Remarks** (optional) - Notes or feedback
5. Tap "Save Grade"

**Example:**
```
Subject: Database Management
Grade: A
Remarks: Excellent understanding of SQL and normalization
```

---

### View Grades

**Display:**
```
┌────────────────────────────────┐
│ Database Management            │
│ Grade: A                        │
│ "Excellent understanding..."   │
└────────────────────────────────┘
```

**Features:**
- Large grade display
- Subject name
- Optional remarks
- Recently added first

---

## 👤 Profile

### View Profile

**What it shows:**
- User avatar (initials in circle)
- Full name
- Email address
- Member since date (how long you've been using StudentHub)
- Account stats

**Example:**
```
      JD
   John Doe
john@example.com
Member for 15 days

Unlimited Access ✓
Account Active ✓
```

---

### Edit Profile

**What you can edit:**
- **Name** (required) - Full name
- **Email** (view-only) - Cannot be changed

**How to use:**
1. Tap "Edit" button on profile
2. Modify name in text field
3. Email field is disabled (not editable)
4. Tap "Save Changes"
5. Changes saved to backend
6. Display updates immediately

**Example:**
```
Name: John Doe → John Updated Doe
Saved → ✓ Success!
```

---

### Logout

**Location:** Bottom of profile screen

**How to use:**
1. Scroll to bottom of profile screen
2. Tap "Logout" button (red)
3. Confirm logout
4. Session ended → Redirected to login

---

## 🎨 UI/UX Features

### Dark Mode

**What it does:**
Automatically switches colors based on system settings.

**Features:**
- Light mode (default) - White background, dark text
- Dark mode - Dark background, light text
- Automatic detection based on OS settings
- Changes applied to all screens

**Manual control:**
On iOS/Android settings:
- Settings → Display → Dark Mode
- StudentHub automatically adapts

**Visual changes:**
```
Light Mode          Dark Mode
─────────────────────────────
White bg    →    Dark gray bg
Dark text   →    Light text
Visible icons →  Visible icons
```

---

### Pull-to-Refresh

**What it does:**
Update data by pulling down on any list.

**How to use:**
1. Navigate to any list screen (Tasks, Notes, Grades, Study Plans)
2. Pull down from top
3. Spinner appears (loading indicator)
4. Release to trigger refresh
5. Data updates from backend
6. Spinner disappears

**Screens with refresh:**
- Tasks list
- Notes list
- Grades list
- Study Plans list
- Dashboard

---

### Loading Indicators

**Where they appear:**
- Dashboard loading on first load
- Data fetching on list screens
- Modal operations
- Form submissions

**What they show:**
```
⟳ Loading dashboard...
⟳ Loading tasks...
⟳ Fetching data...
```

**Benefits:**
- Clear feedback during operations
- Users know something is happening
- Prevents double-tapping

---

### Error Messages

**When they appear:**
- Login failures
- Network errors
- Validation errors
- Server errors

**Example messages:**
```
"Invalid email or password"
"Network error. Please check your connection."
"The name must be at least 2 characters"
"Server error. Please try again later."
```

---

### Navigation

**Drawer Menu (Sidebar):**
Swipe from left or tap menu icon to open

```
StudentHub Menu
─────────────
📊 Dashboard
✅ Tasks
📈 Study Planner
📝 Notes
👤 Profile
ℹ️ About
─────────────
Logout
```

**Benefits:**
- One-tap access to any screen
- Always available
- Drawer shows active screen
- Professional appearance

---

### Responsive Layout

**Features:**
- Adapts to different screen sizes
- Touch targets are always 44x44 minimum (accessibility)
- Safe area handling (notches, home indicators)
- Proper spacing on all devices

**What this means:**
- Works on phones, tablets
- Buttons easy to tap
- Content doesn't overlap notches
- Text always readable

---

## 🚀 Advanced Features

### Auto-Refresh

**What it does:**
Automatically refreshes data when you navigate back to a screen.

**Example:**
```
1. On Tasks screen
2. Navigate to Profile
3. Create a new task on backend
4. Navigate back to Tasks
5. New task automatically loaded
```

**Benefits:**
- Always see latest data
- No manual refresh needed
- Seamless experience

---

### Session Persistence

**What it does:**
Remembers you're logged in across app restarts.

**How it works:**
1. Login → Token saved to secure storage
2. Close app
3. Reopen app
4. Token retrieved from storage
5. Automatic login (no manual login needed)
6. Dashboard loads

**Security:**
- Token encrypted by OS
- Clears on logout
- Cannot be accessed by other apps

---

### Real-time Validation

**Where it happens:**
- Login form checks required fields
- Registration checks password match
- Task form checks required fields
- Forms show errors before sending to backend

**Benefits:**
- Immediate feedback
- Prevents invalid submissions
- Better user experience

---

### Data Sync

**What it does:**
Keeps mobile app in sync with backend server.

**Examples:**
- Create task on mobile → Stored on backend
- Login on device A → Can login on device B with same account
- Delete note on mobile → Deleted on backend
- Edit grade → Updates on backend

**Benefits:**
- Cross-device consistency
- Persistent data storage
- Backup on server

---

## 📊 Feature Summary

| Feature | Status | Priority | Complexity |
|---------|--------|----------|------------|
| **Authentication** | ✅ Complete | 🔴 Critical | Medium |
| **Dashboard** | ✅ Complete | 🔴 Critical | Medium |
| **Tasks** | ✅ Complete | 🔴 Critical | Medium |
| **Notes** | ✅ Complete | 🟡 High | Low |
| **Grades** | ✅ Complete | 🟡 High | Low |
| **Study Plans** | ✅ Complete | 🟡 High | Medium |
| **Profile** | ✅ Complete | 🟡 High | Low |
| **Dark Mode** | ✅ Complete | 🟢 Nice | Low |
| **Pull Refresh** | ✅ Complete | 🟢 Nice | Low |
| **Session Persistence** | ✅ Complete | 🟡 High | Medium |

---

## 🎓 Learning Path

### For New Users
1. Register or login
2. View dashboard
3. Create first task
4. Mark task complete
5. Add a note
6. Schedule study session

### For Developers
1. Read API_REFERENCE.md
2. Review ARCHITECTURE.md
3. Explore source code
4. Run locally
5. Create new features

---

## 🔗 Related Documentation

- **[API Reference](API_REFERENCE.md)** - All endpoints
- **[Architecture](ARCHITECTURE.md)** - System design
- **[Design System](DESIGN_SYSTEM.md)** - UI components
- **[Setup Guide](SETUP.md)** - Installation

---

**Last Updated:** January 2024
**Version:** 1.0.0
**All Features:** ✅ Complete & Documented
