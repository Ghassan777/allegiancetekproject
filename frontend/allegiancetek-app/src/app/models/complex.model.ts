import { Admin } from './admin.model';
import { Building } from './building.model';

export interface ResidentialComplex {
  id?: number;
  identity: string;
  address?: string;
  campaign_info?: string;
  admin_id?: number;
  admin?: Admin;
  buildings?: Building[];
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

export interface ComplexesResponse {
  complexes: ResidentialComplex[];
  total: number;
  pages: number;
  current_page: number;
  per_page: number;
}
