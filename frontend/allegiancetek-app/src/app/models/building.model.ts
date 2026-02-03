import { Admin } from './admin.model';

export interface Building {
  id?: number;
  name: string;
  complex_id: number;
  complex?: string;
  admin_id?: number;
  admin?: Admin;
  created_at?: string;
  
  // For creating with admin
  create_admin?: boolean;
  admin_civility?: string;
  admin_first_name?: string;
  admin_last_name?: string;
  admin_email?: string;
  admin_phone?: string;
  admin_password?: string;
}

export interface BuildingsResponse {
  buildings: Building[];
  total: number;
  pages: number;
  current_page: number;
  per_page: number;
}
