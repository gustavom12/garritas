// Animal Types
export enum AnimalType {
  DOG = 'dog',
  CAT = 'cat',
  OTHER = 'other',
}

export enum AnimalStatus {
  AVAILABLE = 'available',
  IN_TRANSIT = 'in_transit',
  ADOPTED = 'adopted',
  MEDICAL_CARE = 'medical_care',
  LOST = 'lost',
}

export enum AnimalSize {
  SMALL = 'small',
  MEDIUM = 'medium',
  LARGE = 'large',
  EXTRA_LARGE = 'extra_large',
}

export interface Animal {
  id: string;
  name: string;
  type: AnimalType;
  breed?: string;
  age?: number;
  size: AnimalSize;
  color?: string;
  description?: string;
  photo_url?: string;
  additional_photos?: string[];
  status: AnimalStatus;
  location?: string;
  contact_info?: string;
  is_sterilized: boolean;
  is_vaccinated: boolean;
  good_with_kids: boolean;
  good_with_animals: boolean;
  special_needs?: string;
  needs_donations: boolean;
  donation_goal?: number;
  donation_raised: number;
  donations?: Donation[];
  applications?: Application[];
  medical_records?: MedicalRecord[];
  created_at: string;
  updated_at: string;
}

// Application Types
export enum ApplicationType {
  ADOPTION = 'adoption',
  TRANSIT = 'transit',
}

export enum ApplicationStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  IN_PROCESS = 'in_process',
}

export interface Application {
  id: string;
  type: ApplicationType;
  status: ApplicationStatus;
  applicant_name: string;
  applicant_email: string;
  applicant_phone: string;
  address: string;
  age: number;
  previous_experience?: string;
  reason: string;
  housing_type: string;
  has_yard: boolean;
  other_pets?: string;
  family_members?: string;
  time_availability?: string;
  additional_comments?: string;
  animal_id: string;
  animal?: Animal;
  created_at: string;
  updated_at: string;
}

// Donation Types
export enum DonationStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  FAILED = 'failed',
}

export interface Donation {
  id: string;
  amount: number;
  donor_name: string;
  donor_email?: string;
  donor_phone?: string;
  message?: string;
  status: DonationStatus;
  transaction_id?: string;
  payment_method?: string;
  animal_id: string;
  animal?: Animal;
  created_at: string;
}

// Medical Record Types
export enum RecordType {
  VACCINATION = 'vaccination',
  SURGERY = 'surgery',
  CHECKUP = 'checkup',
  TREATMENT = 'treatment',
  EMERGENCY = 'emergency',
}

export interface MedicalRecord {
  id: string;
  type: RecordType;
  date: string;
  veterinarian: string;
  clinic?: string;
  description: string;
  diagnosis?: string;
  treatment?: string;
  medications?: string;
  cost?: number;
  notes?: string;
  next_appointment?: string;
  documents?: string[];
  animal_id: string;
  animal?: Animal;
  created_at: string;
}

// Form Types
export interface CreateAnimalForm {
  name: string;
  type: AnimalType;
  breed?: string;
  age?: number;
  size: AnimalSize;
  color?: string;
  description?: string;
  photo_url?: string;
  additional_photos?: string[];
  status?: AnimalStatus;
  location?: string;
  contact_info?: string;
  is_sterilized?: boolean;
  is_vaccinated?: boolean;
  good_with_kids?: boolean;
  good_with_animals?: boolean;
  special_needs?: string;
  needs_donations?: boolean;
  donation_goal?: number;
}

export interface CreateApplicationForm {
  type: ApplicationType;
  applicant_name: string;
  applicant_email: string;
  applicant_phone: string;
  address: string;
  age: number;
  previous_experience?: string;
  reason: string;
  housing_type: string;
  has_yard?: boolean;
  other_pets?: string;
  family_members?: string;
  time_availability?: string;
  additional_comments?: string;
  animal_id: string;
}

export interface CreateDonationForm {
  amount: number;
  donor_name: string;
  donor_email?: string;
  donor_phone?: string;
  message?: string;
  payment_method?: string;
  animal_id: string;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
} 