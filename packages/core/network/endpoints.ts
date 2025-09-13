export const API_ENDPOINTS = {
  auth: {
    register: "/auth/register",
    login: "/auth/login",
    verifyOtp: "/auth/verify",
    resendOtp: "/auth/resend-otp",
    forgotPassword: "/auth/forgot-password",
    resetPassword: "/auth/reset-password", // may be implemented later
    me: "/auth/me",
  },
  profile: {
    completeTalent: "/profile/complete/talent",
    completeClient: "/profile/complete/client",
    updateTalent: "/profile/update/talent",
    updateClient: "/profile/update/client",
  },
  users: {
    list: "/users",
    detail: (id: string) => `/users/${id}`,
  },
  jobs: {
    list: "/jobs",
    detail: (id: string) => `/jobs/${id}`,
    create: "/jobs",
  },
};
