/**
 * Every in-app URL, declared once.
 *
 * Hard-coded path strings are the usual cause of dead links after a rename:
 * the compiler cannot see them, so nothing breaks until a user clicks. Routing
 * through this object makes a rename a single edit with type-checked call sites.
 */
export const ROUTES = {
  home: '/',

  auth: {
    login: '/login',
    register: '/register',
    forgotPassword: '/forgot-password',
    resetPassword: '/reset-password',
    verifyEmail: '/verify-email',
  },

  dashboard: {
    root: '/dashboard',
    patients: '/dashboard/patients',
    doctors: '/dashboard/doctors',
    hospitals: '/dashboard/hospitals',
    appointments: '/dashboard/appointments',
    records: '/dashboard/records',
    notifications: '/dashboard/notifications',
  },
} as const;

export type Routes = typeof ROUTES;
