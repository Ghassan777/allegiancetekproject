export interface Admin {
  id?: number;
  civility?: string;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  role: 'super_admin' | 'complex_admin' | 'building_admin';
  status: 'active' | 'inactive';
  password?: string;
  created_at?: string;
}

export interface LoginResponse {
  message: string;
  token: string;
  user: Admin;
}

export interface AdminsResponse {
  admins: Admin[];
  total: number;
  pages: number;
  current_page: number;
  per_page: number;
}
