export enum UserRole {
  Regular = "Regular",
  Admin = "Admin",
  SuperAdmin = "SuperAdmin",
}

export interface AuthUser {
  _id: string;
  id: string;
  role: UserRole;
  fullName?: string;
  email?: string;
  createdAt: Date;
  bio?: string;
  website?: string;
}

export interface Provider {
  _id: string;
  providerName: string;
  address1: string;
  address2?: string;
  city: string;
  province: string;
  postal: string;
  user: AuthUser;
  amenities: [];
  conditions: [];
  services: [];
  keywords?: string;
  about?: string;
  licenseInfo?: string;
  backgroundCheck?: boolean;
  active?: boolean;
  approved: boolean;
  website?: string;
  image?: string;
  imagePublicId?: string;
  coverImage?: string;
  coverImagePublicId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Option {
  readonly value: string;
  readonly label: string;
}
