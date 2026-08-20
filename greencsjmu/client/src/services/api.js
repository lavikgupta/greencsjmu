const API_BASE_URL = '/api';

const getHeaders = () => {
  const token = localStorage.getItem('greencsjmu_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
};

export const api = {
  // Auth
  register: async (userData) => {
    const res = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    return res.json();
  },

  login: async (credentials) => {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    return res.json();
  },

  // Dashboard
  getDashboard: async () => {
    const res = await fetch(`${API_BASE_URL}/dashboard`, {
      headers: getHeaders()
    });
    return res.json();
  },

  // AI Assistant
  getAIRecommendation: async (payload) => {
    const res = await fetch(`${API_BASE_URL}/ai/recommendation`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(payload)
    });
    return res.json();
  },

  // Issues
  createIssue: async (issueData) => {
    const res = await fetch(`${API_BASE_URL}/issues`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(issueData)
    });
    return res.json();
  },

  getIssues: async () => {
    const res = await fetch(`${API_BASE_URL}/issues`, {
      headers: getHeaders()
    });
    return res.json();
  },

  getIssueById: async (id) => {
    const res = await fetch(`${API_BASE_URL}/issues/${id}`, {
      headers: getHeaders()
    });
    return res.json();
  },

  updateIssueStatus: async (id, status) => {
    const res = await fetch(`${API_BASE_URL}/issues/${id}/status`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ status })
    });
    return res.json();
  },

  // Activities
  getActivities: async () => {
    const res = await fetch(`${API_BASE_URL}/activities`, {
      headers: getHeaders()
    });
    return res.json();
  },

  createActivity: async (activityData) => {
    const res = await fetch(`${API_BASE_URL}/activities`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(activityData)
    });
    return res.json();
  },

  joinActivity: async (id) => {
    const res = await fetch(`${API_BASE_URL}/activities/${id}/join`, {
      method: 'POST',
      headers: getHeaders()
    });
    return res.json();
  },

  // User Profile & Leaderboard
  getProfile: async () => {
    const res = await fetch(`${API_BASE_URL}/users/profile`, {
      headers: getHeaders()
    });
    return res.json();
  },

  updateProfile: async (data) => {
    const res = await fetch(`${API_BASE_URL}/users/profile`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
    return res.json();
  },

  getLeaderboard: async (category = 'students') => {
    const res = await fetch(`${API_BASE_URL}/leaderboard?category=${category}`, {
      headers: getHeaders()
    });
    return res.json();
  },

  // Admin Statistics
  getAdminStats: async () => {
    const res = await fetch(`${API_BASE_URL}/admin/statistics`, {
      headers: getHeaders()
    });
    return res.json();
  }
};
