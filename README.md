# Authentication & Authorization Demo Application

A full-stack learning project demonstrating core concepts of **Authentication**, **Authorization**, **JWT**, **Role-Based Access Control (RBAC)**, and **Protected Routes**.

This application is designed to be **beginner-friendly**, with clean, modular, and well-commented code. It prioritizes clarity and understanding over advanced features.

## Project Overview

The application showcases:
- User Registration with form validation
- User Login with password verification
- Password hashing using bcrypt
- JWT-based authentication
- Role-Based Access Control (RBAC)
- Protected routes with authorization checks
- Logout functionality
- Access Denied (403) handling

## Key Learning Concepts

- **Authentication**: Identifies who the user is (login/registration)
- **Authorization**: Determines what the user is allowed to access (RBAC)
- **Password Hashing**: Passwords are securely hashed with bcrypt
- **JWT (JSON Web Tokens)**: Used to authenticate API requests
- **Protected Routes**: Frontend and backend validation of user access
- **RBAC Hierarchy**: Admin > Manager > Employee with cascading permissions

## Technology Stack

### Frontend
- **Framework**: Next.js 16 (React)
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **HTTP Client**: Fetch API
- **Routing**: Next.js App Router

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcrypt
- **Data Storage**: JSON file (`users.json`)

### No External Databases
- Uses `users.json` for data persistence
- Simple and beginner-friendly
- No complex ORM setup required

## Folder Structure

```
project/
├── app/                          # Next.js frontend
│   ├── context/
│   │   └── AuthContext.tsx       # Auth state management
│   ├── components/
│   │   └── ProtectedRoute.tsx    # Route protection wrapper
│   ├── admin/
│   │   └── page.tsx              # Admin dashboard
│   ├── manager/
│   │   └── page.tsx              # Manager dashboard
│   ├── employee/
│   │   └── page.tsx              # Employee dashboard
│   ├── login/
│   │   └── page.tsx              # Login page
│   ├── register/
│   │   └── page.tsx              # Registration page
│   ├── unauthorized/
│   │   └── page.tsx              # 403 Access Denied
│   ├── page.tsx                  # Home (redirects based on auth)
│   ├── layout.tsx                # Root layout with AuthProvider
│   └── globals.css               # Global styles
│
├── backend/                      # Express.js backend
│   ├── data/
│   │   └── users.json            # User data storage (initially [])
│   ├── middleware/
│   │   └── auth.js               # JWT and role authorization
│   ├── routes/
│   │   ├── auth.js               # Registration, Login, Logout, Me
│   │   └── api.js                # Protected endpoints (Admin, Manager, Employee)
│   ├── utils/
│   │   └── users.js              # User file operations
│   ├── server.js                 # Express server entry point
│   ├── package.json              # Backend dependencies
│   ├── .env                       # Environment variables
│   └── README.md                 # Backend setup guide
```

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create `.env` file** (already created, contains)
   ```
   PORT=5000
   JWT_SECRET=your-secret-key-change-in-production
   ```

4. **Start the backend server**
   ```bash
   npm run dev
   # or
   npm start
   ```
   
   Backend runs on `http://localhost:5000`

### Frontend Setup

1. **In the root directory, install dependencies** (if not already done)
   ```bash
   npm install
   # or
   pnpm install
   ```

2. **Start the frontend development server**
   ```bash
   npm run dev
   # or
   pnpm dev
   ```
   
   Frontend runs on `http://localhost:3000`

## How It Works

### 1. Registration Flow

1. User navigates to `/register`
2. User enters: Name, Email, Password (min 6 chars), Role
3. Frontend sends POST request to `/auth/register`
4. Backend:
   - Validates input (email format, password strength)
   - Checks if email already exists
   - Hashes password using bcrypt
   - Saves user to `users.json`
   - Returns success message
5. User is redirected to login page

### 2. Login Flow

1. User navigates to `/login`
2. User enters: Email, Password
3. Frontend sends POST request to `/auth/login`
4. Backend:
   - Finds user by email
   - Verifies password using bcrypt
   - Generates JWT token (expires in 24h)
   - Returns token and user data
5. Frontend:
   - Stores token in localStorage
   - Stores user data in context
   - Redirects to appropriate dashboard (based on role)

### 3. Protected Routes

**Frontend Protection**
- `ProtectedRoute` component checks authentication
- If not authenticated → redirect to `/login`
- If authenticated but unauthorized → redirect to `/unauthorized`

**Backend Protection**
- `authenticateToken` middleware verifies JWT
- `authorize` middleware checks user role
- Protected endpoints validate both authentication and authorization

### 4. Role-Based Access Control (RBAC)

**Hierarchy:**
```
Admin     → Access: Admin, Manager, Employee dashboards
Manager   → Access: Manager, Employee dashboards
Employee  → Access: Employee dashboard only
```

**API Endpoints:**
- `GET /api/admin` → Only Admin
- `GET /api/manager` → Admin & Manager
- `GET /api/employee` → Admin & Manager & Employee

### 5. Logout

1. User clicks "Logout" button
2. Frontend removes token and user data from localStorage and context
3. User is redirected to `/login`

Note: Token invalidation is typically handled on the frontend by removing the token. In production, you might implement token blacklisting on the backend.

## users.json Structure

**Initial state:** `[]` (empty array)

**After registration:**
```json
[
  {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "password": "$2b$10$...", // bcrypt hash
    "role": "Employee"
  },
  {
    "id": 2,
    "name": "Jane Smith",
    "email": "jane@example.com",
    "password": "$2b$10$...", // bcrypt hash
    "role": "Manager"
  }
]
```

## API Endpoints

### Authentication Routes (`/auth`)

- **POST `/auth/register`**
  - Body: `{ name, email, password, role }`
  - Response: `{ message, user }`
  - Errors: Duplicate email, invalid email, weak password

- **POST `/auth/login`**
  - Body: `{ email, password }`
  - Response: `{ token, user }`
  - Errors: User not found, wrong password

- **POST `/auth/logout`**
  - Headers: `Authorization: Bearer <token>`
  - Response: `{ message }`

- **GET `/auth/me`**
  - Headers: `Authorization: Bearer <token>`
  - Response: `{ user }`
  - Returns current authenticated user

### Protected Routes (`/api`)

- **GET `/api/admin`**
  - Access: Admin only
  - Response: Admin dashboard data

- **GET `/api/manager`**
  - Access: Admin, Manager
  - Response: Manager dashboard data

- **GET `/api/employee`**
  - Access: Admin, Manager, Employee
  - Response: Employee dashboard data

## Error Handling

The application handles:
- Duplicate email registration
- Invalid email format
- Weak passwords (less than 6 characters)
- User not found
- Wrong password
- Missing or invalid JWT token
- Expired JWT token
- Unauthorized role access

All errors return appropriate HTTP status codes:
- `400`: Bad Request (validation errors)
- `401`: Unauthorized (invalid credentials, missing token)
- `403`: Forbidden (valid token but insufficient permissions)
- `500`: Server Error

## Middleware

### Authentication Middleware (`authenticateToken`)
- Extracts JWT from Authorization header
- Verifies token signature and expiration
- Attaches user data to request
- Returns 401 if token is missing or invalid

### Authorization Middleware (`authorize`)
- Checks if user's role is in allowed roles list
- Returns 403 if user doesn't have required role
- Used with authentication middleware for complete protection

## Security Notes

### Current Implementation (Demo)
- JWT stored in localStorage
- Passwords hashed with bcrypt (10 salt rounds)
- JWT expires after 24 hours

### Production Recommendations
- Use **HttpOnly Cookies** instead of localStorage for JWT storage
  - Prevents XSS attacks from accessing tokens
  - Still vulnerable to CSRF (use CSRF tokens)
- Implement **token refresh** mechanism
- Add **HTTPS only** requirement
- Implement **CORS** restrictions
- Add **rate limiting** on auth endpoints
- Use **environment variables** for secrets
- Implement **token blacklisting** for logout

## Testing the Application

### Test Registration
1. Go to `/register`
2. Fill in form with test data
3. Choose a role (Employee, Manager, or Admin)
4. Click Register
5. You'll see success message and be redirected to login

### Test Login
1. Go to `/login`
2. Enter credentials from registration
3. Click Login
4. You'll be redirected to your role's dashboard

### Test Authorization
1. Login as Employee
2. Try to access `/admin` or `/manager`
3. You'll be redirected to `/unauthorized`
4. Login as Admin
5. You can access all dashboards

### Test Protected API
1. On any dashboard, click "Fetch Protected Data"
2. The frontend sends authenticated request to backend
3. Backend validates JWT and role, returns data
4. Data is displayed in JSON format

## Code Quality Features

- **Clean Code**: Readable, modular, well-organized
- **Comments**: Explanations of key concepts (bcrypt, JWT, RBAC, etc.)
- **Error Handling**: Comprehensive error messages and validation
- **Separation of Concerns**: Backend routes, middleware, utils separated
- **Type Safety**: TypeScript used in frontend
- **Best Practices**: Following industry standards for auth

## Learning Outcomes

After completing this project, you'll understand:

1. How authentication works (verifying user identity)
2. How authorization works (checking user permissions)
3. Why passwords must be hashed (bcrypt)
4. How JWT tokens work for stateless authentication
5. How protected routes prevent unauthorized access
6. How to implement role-based access control (RBAC)
7. The difference between frontend and backend security
8. Best practices for authentication in web applications

## Troubleshooting

### Backend won't start
- Ensure Node.js is installed: `node --version`
- Check if port 5000 is available
- Install dependencies: `npm install`

### Frontend can't connect to backend
- Ensure backend is running on `http://localhost:5000`
- Check CORS is enabled in Express server
- Verify `.env` variables if needed

### Registration fails with "Email already registered"
- You've already registered with that email
- Use a different email for new registrations
- Or delete `users.json` to reset (will lose all users)

### Login shows "Invalid credentials"
- Double-check email and password
- Password is case-sensitive
- Ensure you registered before attempting login

### Getting "Access Denied" on dashboard
- Your role doesn't have access to that dashboard
- Login with a different role to test access levels

## Further Improvements

Potential enhancements (beyond scope of this demo):

- Email verification for registrations
- Password reset functionality
- User profile management
- Change password feature
- Two-factor authentication (2FA)
- OAuth integration (Google, GitHub)
- Database migration (SQLite, MongoDB, PostgreSQL)
- Token refresh mechanism
- Rate limiting on auth endpoints
- Account lockout after failed attempts
- User activity logging
- Admin user management panel

## License

MIT - Free to use for learning and educational purposes

## Resources

- [JWT Introduction](https://jwt.io/)
- [bcrypt Documentation](https://github.com/kelektiv/node.bcrypt.js)
- [Express.js Guide](https://expressjs.com/)
- [Next.js Documentation](https://nextjs.org/docs)
- [OWASP Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)

---

**Note**: This is an educational project for learning purposes. For production applications, always follow security best practices and consider using established authentication libraries like Passport.js, Auth.js, or cloud solutions like Firebase, Supabase, or Auth0.
