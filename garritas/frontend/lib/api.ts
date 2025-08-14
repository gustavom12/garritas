import axios from 'axios';
import {
  Animal,
  AnimalType,
  AnimalStatus,
  Application,
  Donation,
  CreateAnimalForm,
  CreateApplicationForm,
  CreateDonationForm,
} from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Animals API
export const animalsApi = {
  // Get all animals with optional filters
  getAll: async (filters?: {
    type?: AnimalType;
    status?: AnimalStatus;
    needs_donations?: boolean;
  }): Promise<Animal[]> => {
    const params = new URLSearchParams();
    if (filters?.type) params.append('type', filters.type);
    if (filters?.status) params.append('status', filters.status);
    if (filters?.needs_donations !== undefined) {
      params.append('needs_donations', filters.needs_donations.toString());
    }
    
    const response = await api.get(`/animals?${params.toString()}`);
    return response.data;
  },

  // Get animal by ID
  getById: async (id: string): Promise<Animal> => {
    const response = await api.get(`/animals/${id}`);
    return response.data;
  },

  // Get available animals for adoption
  getAvailable: async (): Promise<Animal[]> => {
    const response = await api.get('/animals/available');
    return response.data;
  },

  // Get animals needing donations
  getNeedingDonations: async (): Promise<Animal[]> => {
    const response = await api.get('/animals/donations');
    return response.data;
  },

  // Search animals
  search: async (query: string): Promise<Animal[]> => {
    const response = await api.get(`/animals/search?q=${encodeURIComponent(query)}`);
    return response.data;
  },

  // Create new animal (admin only)
  create: async (data: CreateAnimalForm): Promise<Animal> => {
    const response = await api.post('/animals', data);
    return response.data;
  },

  // Update animal (admin only)
  update: async (id: string, data: Partial<CreateAnimalForm>): Promise<Animal> => {
    const response = await api.patch(`/animals/${id}`, data);
    return response.data;
  },

  // Delete animal (admin only)
  delete: async (id: string): Promise<void> => {
    await api.delete(`/animals/${id}`);
  },
};

// Applications API
export const applicationsApi = {
  // Create new application
  create: async (data: CreateApplicationForm): Promise<Application> => {
    const response = await api.post('/applications', data);
    return response.data;
  },

  // Get applications by animal ID
  getByAnimalId: async (animalId: string): Promise<Application[]> => {
    const response = await api.get(`/applications/animal/${animalId}`);
    return response.data;
  },

  // Get all applications (admin only)
  getAll: async (): Promise<Application[]> => {
    const response = await api.get('/applications');
    return response.data;
  },

  // Update application status (admin only)
  updateStatus: async (id: string, status: string): Promise<Application> => {
    const response = await api.patch(`/applications/${id}/status`, { status });
    return response.data;
  },
};

// Donations API
export const donationsApi = {
  // Create new donation
  create: async (data: CreateDonationForm): Promise<Donation> => {
    const response = await api.post('/donations', data);
    return response.data;
  },

  // Get donations by animal ID
  getByAnimalId: async (animalId: string): Promise<Donation[]> => {
    const response = await api.get(`/donations/animal/${animalId}`);
    return response.data;
  },

  // Get all donations (admin only)
  getAll: async (): Promise<Donation[]> => {
    const response = await api.get('/donations');
    return response.data;
  },

  // Update donation status (admin only)
  updateStatus: async (id: string, status: string): Promise<Donation> => {
    const response = await api.patch(`/donations/${id}/status`, { status });
    return response.data;
  },
};

// Stats API (for dashboard)
export const statsApi = {
  getDashboard: async () => {
    const response = await api.get('/stats/dashboard');
    return response.data;
  },
};

export default api; 