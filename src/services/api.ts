const API_URL = 'http://localhost:3001';

export const api = {
  // Businesses
  async getBusinesses() {
    const response = await fetch(`${API_URL}/businesses`);
    return response.json();
  },

  async getBusiness(id: string) {
    const response = await fetch(`${API_URL}/businesses/${id}`);
    return response.json();
  },

  // Reviews
  async getReviews() {
    const response = await fetch(`${API_URL}/reviews`);
    return response.json();
  },

  async getRecentReviews() {
    const response = await fetch(`${API_URL}/reviews/recent`);
    return response.json();
  },

  // Categories
  async getCategories() {
    const response = await fetch(`${API_URL}/categories`);
    return response.json();
  },

  // Auth
  async register(email: string, password: string, name: string) {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, name }),
    });
    return response.json();
  },

  async login(email: string, password: string) {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    return response.json();
  },
};