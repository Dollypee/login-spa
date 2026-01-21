# Login SPA

A modern, accessible login form built with React, TypeScript, and Vite. This project demonstrates clean architecture, proper form validation, and thoughtful UX design without relying on component libraries.

## 🚀 Live Demo

[View Live Demo](https://dollypee.github.io/login-spa) | [Source Code](https://github.com/Dollypee/login-spa)

**Demo Credentials:**
- Email: `demo@example.com`
- Password: `password123`

## ✨ Features

- **Real-time Validation** - Field-level validation with helpful error messages
- **Accessibility First** - WCAG 2.1 AA compliant with proper ARIA attributes
- **TypeScript** - Fully typed for better development experience
- **Clean Architecture** - Separated concerns with utils, types, and components
- **Responsive Design** - Works seamlessly on mobile and desktop
- **Loading States** - Clear feedback during async operations
- **Error Handling** - Graceful error states with user-friendly messages

## 🛠️ Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **CSS** - Scoped component styling
- **No UI Libraries** - Built from scratch to demonstrate frontend fundamentals

## 📁 Project Structure

```
src/
├── components/
│   ├── LoginForm.tsx       # Main login component
│   └── LoginForm.css       # Component styles
├── utils/
│   └── auth.ts             # Authentication logic and validation
├── types/
│   └── auth.types.ts       # TypeScript interfaces
├── App.tsx                 # Root component
└── App.css                 # Global styles
```

## 🏃‍♂️ Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone https://github.com/Dollypee/login-spa.git
cd login-spa

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 🚢 Deployment

### GitHub Pages

```bash
# Install gh-pages
npm install gh-pages --save-dev

# Add to package.json:
{
  "homepage": "https://yourusername.github.io/login-spa",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}

# Update vite.config.ts base path to match your repo name:
base: '/login-spa/'

# Deploy
npm run deploy
```

### Vercel

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# Drag and drop the dist/ folder to Netlify
# Or connect your GitHub repo for automatic deployments
```

## 🧪 Testing the Form

The mock API simulates different scenarios:

### Successful Login
- Email: `demo@example.com`
- Password: `password123`
- Result: Success message and simulated redirect

### Invalid Credentials
- Any other email/password combination
- Result: "Invalid email or password" error

### Server Error
- Email: `server-error@test.com`
- Any password
- Result: "Service temporarily unavailable" error

## 🎨 Design Decisions

### Why No Component Library?

This project intentionally avoids UI libraries (Material-UI, Chakra, etc.) to showcase:
- Deep understanding of HTML/CSS fundamentals
- Custom form validation implementation
- Accessibility built from the ground up
- State management without abstractions
- Clean, maintainable vanilla CSS

### Validation Strategy

**Progressive Enhancement Approach:**
1. Client-side validation for immediate user feedback
2. Field-level validation triggered on blur (not on every keystroke)
3. Form-level validation on submit attempt
4. Server-side error handling with user-friendly messages
5. Proper error recovery flows

### Accessibility Features

- Semantic HTML with proper form structure
- ARIA labels and descriptions for screen readers
- `aria-invalid` and `aria-describedby` for form errors
- Keyboard navigation support (Tab, Enter, Escape)
- Focus management and visible focus indicators
- Error announcements with `role="alert"` and `aria-live`
- Sufficient color contrast (4.5:1 ratio minimum)
- Password visibility toggle with accessible label

## 🔧 Configuration

### Replacing Mock API

For production, replace the mock API in `src/utils/auth.ts`:

```typescript
export const loginAPI = async (credentials: LoginCredentials): Promise<LoginResponse> => {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json' 
    },
    body: JSON.stringify(credentials),
    credentials: 'include' // If using cookies
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Login failed');
  }
  
  return response.json();
};
```

### Environment Variables

Create a `.env` file:

```env
VITE_API_URL=https://api.yourapp.com
```

Access in code:
```typescript
const apiUrl = import.meta.env.VITE_API_URL;
```

### Vite Configuration

Update `vite.config.ts` based on deployment:

```typescript
// For GitHub Pages
export default defineConfig({
  plugins: [react()],
  base: '/login-spa/', // Your repo name
})

// For other platforms (Vercel, Netlify, etc.)
export default defineConfig({
  plugins: [react()],
  base: '/',
})
```

## 📝 Code Quality

### Linting

```bash
# Run ESLint
npm run lint

# Fix auto-fixable issues
npm run lint -- --fix
```

### Type Checking

```bash
# Run TypeScript compiler check
npx tsc --noEmit
```

### Expanding ESLint Configuration

For stricter TypeScript rules in production:

```javascript
// eslint.config.js
import tseslint from 'typescript-eslint'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      tseslint.configs.recommendedTypeChecked,
      // Or for stricter rules:
      // tseslint.configs.strictTypeChecked,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
])
```

## 🏗️ Development

### Project Commands

```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Adding Features

**Example: Adding "Remember Me" functionality:**

1. Update state in `LoginForm.tsx`:
```typescript
const [rememberMe, setRememberMe] = useState(false);
```

2. Store preference:
```typescript
if (rememberMe) {
  localStorage.setItem('rememberMe', email);
}
```

3. Load on mount:
```typescript
useEffect(() => {
  const savedEmail = localStorage.getItem('rememberMe');
  if (savedEmail) setEmail(savedEmail);
}, []);
```

## 🐛 Known Issues / Future Improvements

- [ ] Add password strength indicator
- [ ] Implement "Forgot Password" flow
- [ ] Add OAuth social login options
- [ ] Add rate limiting on login attempts
- [ ] Add animation library for smoother transitions
- [ ] Add unit tests with Vitest
- [ ] Add E2E tests with Playwright

## 🤝 Contributing

While this is primarily a portfolio project, suggestions and improvements are welcome!

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

MIT License - feel free to use this project for learning or your own portfolio.

## 👤 Author

**Adedolapo Olaiya**
- GitHub: [@Dollypee](https://github.com/Dollypee)
- LinkedIn: [Adedolapo Olaiya](https://linkedin.com/in/adedolapo-olaiya)
- Email: olaiyadolapo@gmail.com

## 🙏 Acknowledgments

- Built as part of a frontend engineering application
- Demonstrates modern React patterns and TypeScript best practices
- Focus on accessibility, user experience, and clean architecture
- No external UI libraries to showcase fundamental skills

---

**Note:** This is a demo project with mocked authentication. In production, always:
- Use HTTPS for all API calls
- Implement proper CSRF protection
- Use secure, httpOnly cookies for session management
- Follow OWASP security best practices
- Never store sensitive data in localStorage

---

Made with ❤️ using React, TypeScript, and Vite