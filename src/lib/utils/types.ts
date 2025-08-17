// User types
export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  avatar: string;
  phone?: string;
}

// Random User API types
export interface RandomUserApiResponse {
  results: RandomUserResult[];
  info: {
    seed: string;
    results: number;
    page: number;
    version: string;
  };
}

export interface RandomUserResult {
  gender: string;
  name: {
    title: string;
    first: string;
    last: string;
  };
  location: {
    street: {
      number: number;
      name: string;
    };
    city: string;
    state: string;
    country: string;
    postcode: string | number;
    coordinates: {
      latitude: string;
      longitude: string;
    };
    timezone: {
      offset: string;
      description: string;
    };
  };
  email: string;
  login: {
    uuid: string;
    username: string;
    password: string;
    salt: string;
    md5: string;
    sha1: string;
    sha256: string;
  };
  dob: {
    date: string;
    age: number;
  };
  registered: {
    date: string;
    age: number;
  };
  phone: string;
  cell: string;
  id: {
    name: string;
    value: string;
  };
  picture: {
    large: string;
    medium: string;
    thumbnail: string;
  };
  nat: string;
}

// Auth types
export interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (user: User) => Promise<void>;
  logout: () => void;
}

// Form types
export interface LoginFormData {
  phone: string;
}

// Theme types
export type Theme = "light" | "dark";

export interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

// Storage types
export interface StorageOptions {
  key: string;
  defaultValue?: unknown;
}

// API types
export interface ApiError {
  message: string;
  status?: number;
}

export class ApiException extends Error {
  status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "ApiException";
    this.status = status;
  }
}

// Utility types
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

// Component prop types
export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
}

export interface LoadingState {
  loading: boolean;
  error?: string | null;
}

// Environment types
export interface Environment {
  NODE_ENV: "development" | "production" | "test";
  NEXT_PUBLIC_API_URL?: string;
}

// Route types
export const ROUTES = {
  AUTH: "/auth",
  DASHBOARD: "/dashboard",
  HOME: "/",
} as const;

export type RouteKey = keyof typeof ROUTES;
export type RoutePath = (typeof ROUTES)[RouteKey];
