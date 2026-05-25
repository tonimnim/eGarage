export interface MechProfile {
  id: number;
  business_name: string | null;
  type: "individual" | "garage";
  is_verified: boolean;
  is_available: boolean;
  rating: number;
}

export interface OwnerProfile {
  id: number;
}

export interface User {
  id: number;
  name: string;
  email: string;
  avatar: string | null;
  phone: string | null;
  roles: { name: string }[];
  mech_profile?: MechProfile | null;
  owner_profile?: OwnerProfile | null;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
  role: 'owner' | 'mech';
  mech_type?: 'individual' | 'garage';
}

export interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<User>;
  register: (data: RegisterData) => Promise<User>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<User | null>;
}
