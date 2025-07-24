export enum UserRole {
  Regular = "Regular",
  Admin = "Admin",
  SuperAdmin = "SuperAdmin",
}

export interface AuthUser {
  _id: string;
  role: UserRole;
  fullName?: string;
  email?: string;
  postal: string;
  bio?: string;
  image: string;
  website?: string;
  lat?: number;
  lon?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Provider {
  _id: string;
  providerName: string;
  address1: string;
  address2?: string;
  city: string;
  province: string;
  postal: string;
  lat?: number;
  lon?: number;
  user: AuthUser;
  amenities: [];
  conditions: [];
  services: [];
  insurance: [];
  keywords?: string;
  about?: string;
  licenseState?: string;
  licenseInfo?: string;
  licenseVerified?: boolean;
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

export interface FAQ {
  readonly slug: string;
  readonly question: string;
  readonly answer: string;
}
