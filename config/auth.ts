// firebase/auth.ts
// 🔴 Firebase DISABLED
// UI-only / demo implementation

export type User = {
  uid: string;
  email: string;
  displayName?: string;
};

/* ------------------ Dummy helpers ------------------ */

// Simulate logged-in user
const demoUser: User = {
  uid: "demo_uid_123",
  email: "demo@gaming.com",
  displayName: "Demo User",
};

/* ------------------ Role helpers ------------------ */

// Always return "user" role (demo)
export const getUserRole = async (uid: string): Promise<string> => {
  return "user";
};

// Always false (no admin in demo)
export const isUserAdmin = async (uid: string): Promise<boolean> => {
  return false;
};

/* ------------------ Auth actions ------------------ */

// Dummy login
export const loginUser = async (email: string, password: string) => {
  // Simple validation for demo
  if (!email || !password) {
    return {
      user: null,
      error: { message: "Email and password required" },
    };
  }

  return {
    user: {
      ...demoUser,
      email,
    },
    error: null,
  };
};

// Dummy register
export const registerUser = async (
  email: string,
  password: string,
  name: string
) => {
  if (!email || !password || !name) {
    return {
      user: null,
      error: { message: "All fields are required" },
    };
  }

  return {
    user: {
      uid: "demo_uid_new",
      email,
      displayName: name,
    },
    error: null,
  };
};

// Dummy logout
export const logoutUser = async () => {
  return true;
};