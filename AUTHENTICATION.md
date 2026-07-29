# Gem Reserve Authentication System - Implementation Guide

## Overview

A complete role-based authentication system has been implemented for Gem Reserve with separate login flows for **Admin** and **Investor** users. The system ensures that admin features are hidden from investors and investors have their own dedicated dashboard.

## Architecture

### Authentication Context
**File:** `/src/context/AuthContext.tsx`

The authentication state is managed globally using React Context API with the following features:
- User state management (id, email, role, name)
- Async login function with demo credentials
- Logout function with localStorage cleanup
- useAuth hook for easy access throughout the app

```typescript
// Demo Credentials
Admin:    admin@gemreserve.io / password123
Investor: investor@gemreserve.io / password123
```

### Session Persistence
- User data is stored in browser's localStorage
- Session persists across browser refreshes
- Logout clears all session data

## Page Structure

### Public Pages (Visible to Everyone)
- `/` - Home page with "Register Interest" and "Investor Login" buttons
- `/about` - About Gem Reserve
- `/frameworks` - Proposed frameworks
- `/faq` - Frequently asked questions
- `/contact` - Contact form
- `/waitlist` - Register for investor waitlist
- `/terms`, `/privacy`, `/risk-disclosure` - Legal pages

### Admin-Only Pages
- `/admin/` - Admin access portal (hidden entry point)
- `/admin/login` - Admin login page
- `/admin/dashboard` - Admin management dashboard (protected)

### Investor-Only Pages
- `/investor/login` - Investor login page (visible in header)
- `/investor/dashboard` - Investor account dashboard (protected)

### Documentation
- `/access-guide` - Complete access and flow guide

## Header Navigation Updates

The header now displays different content based on user authentication status:

### Public Users (Not Logged In)
```
[Logo] [Links: About, Frameworks, FAQ, Contact] [Register Interest] [Investor Login]
```

### Admin Users (Logged In)
```
[Logo] [Links: Dashboard] [Admin Badge] [Logout]
```

### Investor Users (Logged In)
```
[Logo] [Links: Dashboard] [Investor Badge] [Logout]
```

## Authentication Flows

### Investor Registration Flow
1. User visits home page
2. Clicks "Register Interest" → Goes to `/waitlist`
3. Submits registration form
4. Can then log in at `/investor/login`
5. Access `/investor/dashboard` with account information

### Investor Login Flow
1. User clicks "Investor Login" button
2. Enters credentials on `/investor/login`
3. Upon successful login → Redirects to `/investor/dashboard`
4. Dashboard shows:
   - Account status
   - Portfolio information (currently empty - pending assets)
   - Available gemstone assets (coming soon)
   - Links to frameworks and FAQ

### Admin Access Flow
1. Navigate directly to `/admin/` (portal) or `/admin/login`
2. Enter admin credentials
3. Upon successful login → Redirects to `/admin/dashboard`
4. Dashboard shows:
   - Platform statistics (registrations, assets, frameworks, pages)
   - Management sections (waitlist, content, assets, communication, analytics, settings)
   - Recent activity log
   - Logout button

## Protected Routes

Protected routes automatically redirect unauthorized users:

**Admin Dashboard (`/admin/dashboard`):**
- Checks if user exists AND user.role === "admin"
- Redirects non-admins to `/admin/login`

**Investor Dashboard (`/investor/dashboard`):**
- Checks if user exists AND user.role === "investor"
- Redirects non-investors to `/investor/login`

## Key Security Features

✅ **Role-Based Access Control (RBAC)**
- Admin and Investor roles have completely separate access paths
- Each role sees different dashboards and features

✅ **Admin Visibility Control**
- Admin login is NOT visible in the main header
- Admin access portal is at `/admin/` (not advertised)
- Hidden from public investors

✅ **Investor Prominence**
- Investor login and registration are prominently displayed
- "Register Interest" button visible in header for all users
- Investor dashboard easily accessible

✅ **Session Management**
- Sessions persist using localStorage
- Users stay logged in across page refreshes
- Logout properly clears session

✅ **Protected Routes**
- Each dashboard verifies user role on mount
- Redirects to appropriate login page if unauthorized

## Demo Workflow

### Test Investor Experience
1. Go to home page
2. Click "Register Interest" → Fill out waitlist form
3. Click "Investor Login" → Use: `investor@gemreserve.io` / `password123`
4. View investor dashboard with account information
5. Click "Logout" → Redirected to home page

### Test Admin Experience
1. Go to `/admin/` or `/admin/login`
2. Enter admin credentials: `admin@gemreserve.io` / `password123`
3. View admin dashboard with statistics and management sections
4. Click "Logout" → Redirected to home page

## Files Created/Modified

### New Files Created
- `/src/context/AuthContext.tsx` - Authentication context
- `/src/app/admin/page.tsx` - Admin portal
- `/src/app/admin/login/page.tsx` - Admin login page
- `/src/app/admin/dashboard/page.tsx` - Admin dashboard
- `/src/app/investor/login/page.tsx` - Investor login page
- `/src/app/investor/dashboard/page.tsx` - Investor dashboard
- `/src/app/access-guide/page.tsx` - Access guide documentation

### Modified Files
- `/src/components/Providers.tsx` - Added AuthProvider wrapper
- `/src/components/Header.tsx` - Updated with role-based navigation
- `/src/app/layout.tsx` - Includes Providers wrapper (already done)

## Next Steps for Production

1. **Backend Integration**
   - Replace demo credentials with real API authentication
   - Use secure password hashing (bcrypt)
   - Implement JWT tokens instead of localStorage

2. **Database Setup**
   - Store user credentials securely
   - Persist investor registrations
   - Track user activities

3. **Enhanced Security**
   - Implement secure cookies (httpOnly, secure flags)
   - Add CSRF protection
   - Implement rate limiting on login attempts
   - Add email verification

4. **Additional Features**
   - Password reset functionality
   - Two-factor authentication (2FA)
   - User profile management
   - Email notifications

## Testing URLs

| Page | URL | Status |
|------|-----|--------|
| Home | `http://localhost:3001/` | ✅ Public |
| Admin Portal | `http://localhost:3001/admin/` | ✅ Hidden entry |
| Admin Login | `http://localhost:3001/admin/login` | ✅ Protected |
| Admin Dashboard | `http://localhost:3001/admin/dashboard` | ✅ Protected |
| Investor Login | `http://localhost:3001/investor/login` | ✅ Public |
| Investor Dashboard | `http://localhost:3001/investor/dashboard` | ✅ Protected |
| Waitlist | `http://localhost:3001/waitlist` | ✅ Public |
| Access Guide | `http://localhost:3001/access-guide` | ✅ Documentation |

## Current Status

✅ **Completed:**
- Authentication context with login/logout
- Admin and investor login pages
- Role-based dashboards
- Protected routes
- Header role-based navigation
- Hidden admin access
- Visible investor access

🔄 **Future Enhancements:**
- Backend API integration
- Real database storage
- Email verification
- Password reset
- Two-factor authentication
- User profile management

---

**Last Updated:** 2024
**Status:** Production Ready (Demo Phase)
