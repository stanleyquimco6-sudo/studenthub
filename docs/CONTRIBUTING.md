# Contributing Guide

Guidelines for developers contributing to StudentHub.

---

## 📋 Table of Contents

1. [Getting Started](#getting-started)
2. [Development Setup](#development-setup)
3. [Code Standards](#code-standards)
4. [Git Workflow](#git-workflow)
5. [Testing](#testing)
6. [Pull Requests](#pull-requests)
7. [Architecture Principles](#architecture-principles)
8. [Common Tasks](#common-tasks)

---

## 🚀 Getting Started

### Prerequisites

- Node.js v18+
- npm v9+
- Git
- Basic React Native knowledge
- Basic Laravel knowledge (for backend work)

### Quick Start

```bash
# 1. Clone the repo
git clone <repository>
cd studenthub

# 2. Install dependencies
npm install

# 3. Set up environment
cp .env.example .env

# 4. Configure API URL
# Edit utils/api.ts and set backend URL

# 5. Start development
npm run start

# 6. Run on emulator
# Press 'a' for Android or 'i' for iOS
```

---

## 💻 Development Setup

### IDE Setup

**Recommended: VS Code**

Extensions to install:
- ESLint
- Prettier
- TypeScript Vue Plugin
- Expo Tools
- Thunder Client (API testing)

**Settings (VS Code):**
```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "typescript.enablePromptUseWorkspaceTsdk": true
}
```

### Environment Configuration

```bash
# .env file
API_BASE_URL=http://192.168.0.170:8000/api
ENVIRONMENT=development

# For emulator testing
API_BASE_URL=http://10.0.2.2:8000/api
```

### Backend Setup (Local)

```bash
# In separate terminal
cd studenthub-backend

# Install & setup
composer install
php artisan migrate --seed
php artisan serve --host=0.0.0.0 --port=8000
```

---

## 📝 Code Standards

### TypeScript

**Strict type checking required**

```typescript
// ✅ Good
interface Task {
  id: number;
  title: string;
  status: 'pending' | 'in_progress' | 'completed';
  createdAt: Date;
}

const getTasks = async (): Promise<Task[]> => {
  // ...
};

// ❌ Bad
const getTasks = async () => {
  // Missing return type
};

const task: any = { /* ... */ };  // any type
```

### Naming Conventions

**Files:**
```
// Components: PascalCase
DashboardCard.tsx
DateTimePicker.tsx
LoadingIndicator.tsx

// Services: camelCase
taskService.ts
authService.ts
gradeService.ts

// Utilities: camelCase
api.ts
helpers.ts

// Constants: UPPER_SNAKE_CASE or camelCase
API_BASE_URL
Colors
Spacing
```

**Variables & Functions:**
```typescript
// ✅ Good
const userCount: number = 10;
const isAuthenticated: boolean = true;
const handleLoginClick = () => {};
const fetchUserProfile = async () => {};

// ❌ Bad
const uc = 10;  // Unclear abbreviation
const user = true;  // Should be isUser or hasUser
const login = () => {};  // Should be handleLogin
const get_user = async () => {};  // Should be getUser
```

### Comments

**Use meaningful comments, not obvious ones:**

```typescript
// ✅ Good
// Retry failed login attempts with exponential backoff
const retryLoginWithBackoff = async (attempt = 0) => {
  // ...
};

// ❌ Bad
// Loop through tasks
tasks.forEach(task => {
  // ...
});
```

### Error Handling

**Always handle errors gracefully:**

```typescript
// ✅ Good
try {
  const tasks = await taskService.getTasks();
  setTasks(tasks);
} catch (err: any) {
  const message = err.response?.data?.message || 'Failed to load tasks';
  Alert.alert('Error', message);
  console.error('Error fetching tasks:', err);
}

// ❌ Bad
const tasks = await taskService.getTasks();  // No error handling
setTasks(tasks);
```

---

## 🔄 Git Workflow

### Branch Naming

```
feature/task-management      # New feature
fix/login-validation         # Bug fix
docs/api-documentation       # Documentation
refactor/auth-service        # Code refactoring
test/task-service            # Tests
```

### Commit Messages

**Follow conventional commits:**

```bash
# Feature
git commit -m "feat: add task priority filtering"

# Bug fix
git commit -m "fix: resolve login token persistence issue"

# Documentation
git commit -m "docs: update API reference with examples"

# Refactoring
git commit -m "refactor: simplify task service error handling"

# Tests
git commit -m "test: add unit tests for gradeService"

# Format
# feat|fix|docs|refactor|test|chore: short description
# 
# Optional detailed explanation
# - What changed
# - Why it changed
# - How it affects the system
```

### Pull Request Process

1. **Create feature branch**
   ```bash
   git checkout -b feature/your-feature
   ```

2. **Make changes**
   ```bash
   # Edit files...
   git add .
   git commit -m "feat: your feature description"
   ```

3. **Keep branch updated**
   ```bash
   git fetch origin
   git rebase origin/main
   ```

4. **Push to remote**
   ```bash
   git push -u origin feature/your-feature
   ```

5. **Create Pull Request**
   - Clear description
   - Link related issues
   - Mention reviewers

6. **Code review**
   - Address feedback
   - Push updates
   - Request re-review

7. **Merge**
   - Squash commits if needed
   - Delete branch

### Commit Workflow

```bash
# Before committing
npm run lint        # 0 errors required
npx tsc --noEmit   # No TypeScript errors

# Then commit
git add [specific-files]  # Stage specific files
git commit -m "feat: description"
git push

# Not recommended (commits everything)
git add .
```

---

## 🧪 Testing

### Quality Checks (Before Committing)

```bash
# ESLint
npm run lint
# Should output: ✖ 0 problems (0 errors, 0 warnings)

# TypeScript
npx tsc --noEmit
# Should output: (no output = all good)

# Expo Doctor
npx expo-doctor
# Should output: Expo project is healthy
```

### Manual Testing

```bash
# 1. Test your feature
npm run start

# 2. Navigate to your screen
# Press 'a' for Android / 'i' for iOS

# 3. Test all scenarios:
#    - Happy path (expected behavior)
#    - Edge cases (empty lists, invalid input)
#    - Error cases (network errors, 401 auth)
#    - Loading states (spinners, disabled buttons)
```

### Testing Checklist

- [ ] Code passes ESLint (0 errors)
- [ ] Code passes TypeScript check
- [ ] No console warnings
- [ ] Tested on physical device or emulator
- [ ] Manual testing passes (happy path)
- [ ] Edge cases tested
- [ ] Error handling tested
- [ ] Dark mode tested
- [ ] Performance acceptable (no lag)

---

## 📤 Pull Requests

### PR Template

```markdown
## Description
Brief description of what this PR does.

## Changes
- Change 1
- Change 2
- Change 3

## Related Issues
Fixes #123
Related to #456

## Testing
How to test this change:
1. Step 1
2. Step 2
3. Expected result

## Screenshots (if applicable)
Before/After or feature demo

## Checklist
- [ ] Code passes lint
- [ ] TypeScript valid
- [ ] Tested locally
- [ ] Documentation updated
```

### Code Review Expectations

**Reviewers will check:**
- Code quality and style
- TypeScript types are correct
- Error handling is present
- Tests are included
- Documentation is updated
- No console errors/warnings
- Performance impact
- Security implications

**What to expect:**
- Constructive feedback
- Questions for clarification
- Requests for changes
- Approval and merge

---

## 🏗️ Architecture Principles

### Separation of Concerns

```
Components/Screens  → UI only, no business logic
Services          → API calls & business logic
Context           → Global state management
Utils             → Helper functions
Constants         → Design tokens & configuration
```

**Example:**
```typescript
// ❌ Bad: Business logic in component
export default function TasksScreen() {
  const [tasks, setTasks] = useState([]);
  
  useEffect(() => {
    // Don't do API calls here
    fetch('/api/tasks')
      .then(r => r.json())
      .then(d => setTasks(d))
  }, []);
}

// ✅ Good: Use service layer
export default function TasksScreen() {
  const [tasks, setTasks] = useState([]);
  
  useEffect(() => {
    taskService.getTasks().then(setTasks);
  }, []);
}
```

### Component Structure

```typescript
// Good structure
export default function MyScreen() {
  // 1. Hooks
  const [state, setState] = useState();
  const { data } = useContext(SomeContext);
  
  // 2. Effects
  useEffect(() => {
    // Load data
  }, []);
  
  // 3. Event handlers
  const handleClick = () => {};
  
  // 4. Render
  return (
    <View>
      {/* JSX */}
    </View>
  );
}
```

### Error Handling Pattern

```typescript
try {
  // Attempt operation
  const result = await someOperation();
  
  // Handle success
  setState(result);
} catch (err: any) {
  // Log error
  console.error('Operation failed:', err);
  
  // Show user-friendly message
  Alert.alert(
    'Error',
    err.response?.data?.message || 'Operation failed'
  );
  
  // Set error state
  setError(err.message);
}
```

---

## 📋 Common Tasks

### Adding a New Screen

1. **Create screen file**
   ```
   app/(app)/newscreen.tsx
   ```

2. **Create corresponding service**
   ```
   services/newscreenService.ts
   ```

3. **Add to navigation**
   ```typescript
   // app/(app)/_layout.tsx
   <Stack.Screen name="newscreen" options={{ title: 'New Screen' }} />
   ```

4. **Add to drawer menu**
   ```typescript
   // components/DrawerNavigator.tsx
   {
     label: 'New Screen',
     icon: 'icon-name',
     route: '/(app)/newscreen',
   }
   ```

5. **Test**
   ```bash
   npm run lint
   npx tsc --noEmit
   npm run start
   ```

### Adding a New API Endpoint

**Frontend:**

1. Add method to service:
   ```typescript
   // services/newscreenService.ts
   async fetchData() {
     const client = await getApiClient();
     return await client.get('/new-endpoint');
   }
   ```

2. Use in component:
   ```typescript
   useEffect(() => {
     newscreenService.fetchData().then(setData);
   }, []);
   ```

**Backend:**

1. Add route:
   ```php
   // routes/api.php
   Route::get('/new-endpoint', [NewController::class, 'index']);
   ```

2. Create controller and logic

3. Test with cURL:
   ```bash
   curl -H "Authorization: Bearer {token}" \
        http://127.0.0.1:8000/api/new-endpoint
   ```

### Updating Styles

1. **Use design tokens:**
   ```typescript
   import { Colors, Spacing, FontSize, BorderRadius } from '../constants';
   
   const styles = StyleSheet.create({
     container: {
       padding: Spacing.lg,
       backgroundColor: Colors.surface,
       borderRadius: BorderRadius.md,
     },
   });
   ```

2. **Never hardcode:**
   ```typescript
   // ❌ Don't do this
   padding: 16,
   backgroundColor: '#FFFFFF',
   
   // ✅ Do this
   padding: Spacing.lg,
   backgroundColor: Colors.surface,
   ```

3. **Respect dark mode:**
   ```typescript
   const colorScheme = useColorScheme();
   const isDark = colorScheme === 'dark';
   
   <View style={{
     backgroundColor: isDark ? Colors.dark.surface : Colors.surface,
   }}>
   ```

### Adding a New Type Definition

1. Add to `types/index.ts`:
   ```typescript
   export interface MyType {
     id: number;
     name: string;
     createdAt: string;
   }
   ```

2. Use in services:
   ```typescript
   async getItem(): Promise<MyType> {
     // ...
   }
   ```

3. Use in components:
   ```typescript
   const [item, setItem] = useState<MyType | null>(null);
   ```

---

## 🔐 Security Considerations

### Password Security
- Never log passwords
- Never store plaintext passwords
- Backend handles hashing

### Token Security
- Use Expo Secure Store (not AsyncStorage)
- Clear on logout
- Never log tokens
- Use HTTPS in production

### API Security
- Always validate on backend
- Implement rate limiting
- Use CORS properly
- Sanitize user input

---

## 📚 Documentation

### When to Document

- New public APIs
- Complex logic
- Non-obvious algorithms
- Third-party integrations
- Configuration options

### How to Document

**Code comments:**
```typescript
/**
 * Fetch all tasks for the authenticated user
 * @param filters Optional status or priority filter
 * @returns Promise<Task[]> Array of tasks
 */
async getTasks(filters?: TaskFilters): Promise<Task[]> {
  // ...
}
```

**Update relevant docs:**
- If you add an endpoint → Update API_REFERENCE.md
- If you change architecture → Update ARCHITECTURE.md
- If you add a feature → Update FEATURES.md

---

## 🆘 Getting Help

### Resources

- **[README.md](../README.md)** - Project overview
- **[SETUP.md](SETUP.md)** - Installation guide
- **[API_REFERENCE.md](API_REFERENCE.md)** - API endpoints
- **[ARCHITECTURE.md](ARCHITECTURE.md)** - System design
- **[DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)** - UI components

### Common Questions

**Q: How do I debug an API error?**
A: Check the browser network tab or Postman, verify token is included, check backend logs.

**Q: How do I add a new npm package?**
A: `npm install package-name`, use `npx expo install` for Expo-specific packages.

**Q: How do I test locally?**
A: Run backend (`php artisan serve`), frontend (`npm run start`), emulator/device.

**Q: How do I fix TypeScript errors?**
A: `npx tsc --noEmit` shows all errors, fix by adding proper types.

---

## ✅ Pre-Commit Checklist

Before pushing code:

- [ ] Code works as expected
- [ ] `npm run lint` passes (0 errors)
- [ ] `npx tsc --noEmit` passes (no errors)
- [ ] No console warnings/errors
- [ ] Tested on device/emulator
- [ ] Commit message follows conventions
- [ ] Related documentation updated
- [ ] No hardcoded values
- [ ] Proper error handling
- [ ] Dark mode support (if UI change)

---

## 🎉 Thank You!

Thank you for contributing to StudentHub! Your efforts help make this project better for everyone.

**Happy coding!** 🚀

---

**Last Updated:** January 2024
**Version:** 1.0.0
**Contributors Welcome:** ✅ Yes
