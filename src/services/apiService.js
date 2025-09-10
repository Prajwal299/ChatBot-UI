// src/services/apiService.js

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  // Generic fetch method
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || `HTTP error! status: ${response.status}`);
      }
      
      return data;
    } catch (error) {
      console.error(`API Error (${endpoint}):`, error);
      throw error;
    }
  }

  // Chat API methods
  async sendChatMessage(sessionId, message, action = null) {
    return this.request('/api/chat', {
      method: 'POST',
      body: JSON.stringify({
        session_id: sessionId,
        message: message,
        action: action,
      }),
    });
  }

  async getChatHistory(sessionId) {
    return this.request(`/api/chat/history/${sessionId}`);
  }

  async saveChatMessage(sessionId, message, isUser = true) {
    return this.request('/api/chat/message', {
      method: 'POST',
      body: JSON.stringify({
        session_id: sessionId,
        message: message,
        is_user: isUser,
      }),
    });
  }

  // FAQ API methods
  async createFAQ(faqData) {
    return this.request('/api/faqs', {
      method: 'POST',
      body: JSON.stringify(faqData),
    });
  }

  async updateFAQ(faqId, faqData) {
    return this.request(`/api/faqs/${faqId}`, {
      method: 'PUT',
      body: JSON.stringify(faqData),
    });
  }

  async deleteFAQ(faqId) {
    return this.request(`/api/faqs/${faqId}`, {
      method: 'DELETE',
    });
  }

  async getFAQCategories() {
    return this.request('/api/faqs/categories');
  }

  // Menu API methods
  async getMenu() {
    return this.request('/api/menu');
  }

  async createMenuItem(menuData) {
    return this.request('/api/menu', {
      method: 'POST',
      body: JSON.stringify(menuData),
    });
  }

  async getMenuItem(menuId) {
    return this.request(`/api/menu/${menuId}`);
  }

  async updateMenuItem(menuId, menuData) {
    return this.request(`/api/menu/${menuId}`, {
      method: 'PUT',
      body: JSON.stringify(menuData),
    });
  }

  async deleteMenuItem(menuId) {
    return this.request(`/api/menu/${menuId}`, {
      method: 'DELETE',
    });
  }

  // Service Solution API methods
  async getServices() {
    return this.request('/api/services');
  }

  async createService(serviceData) {
    return this.request('/api/services', {
      method: 'POST',
      body: JSON.stringify(serviceData),
    });
  }

  // Reorder Menu API
  async reorderMenu(items) {
    return this.request('/api/menu/reorder', {
      method: 'POST',
      body: JSON.stringify({ items }),
    });
  }

  // Test API connection
  async testConnection() {
    try {
      const response = await fetch(`${this.baseURL}/api/menu`);
      return response.ok;
    } catch (error) {
      console.error('Connection test failed:', error);
      return false;
    }
  }
}

// Create and export a singleton instance
const apiService = new ApiService();
export default apiService;

// Also export the class for testing purposes
export { ApiService };

// Helper functions for common operations
export const chatHelpers = {
  startNewChat: () => apiService.sendChatMessage(null, null, 'start'),
  
  sendUserMessage: (sessionId, message) => 
    apiService.sendChatMessage(sessionId, message),
  
  selectMenuOption: (sessionId, optionId) => 
    apiService.sendChatMessage(sessionId, null, `menu_${optionId}`),
  
  markResolved: (sessionId) => 
    apiService.sendChatMessage(sessionId, null, 'resolved'),
  
  markNotResolved: (sessionId) => 
    apiService.sendChatMessage(sessionId, null, 'not_resolved'),
  
  continueChat: (sessionId) => 
    apiService.sendChatMessage(sessionId, null, 'continue'),
  
  endConversation: (sessionId) => 
    apiService.sendChatMessage(sessionId, null, 'end_conversation'),
};

// Error handling helpers
export const handleApiError = (error, context = '') => {
  console.error(`API Error ${context}:`, error);
  
  if (error.message.includes('Failed to fetch')) {
    return 'Unable to connect to the server. Please check your internet connection.';
  }
  
  if (error.message.includes('500')) {
    return 'Server error occurred. Please try again later.';
  }
  
  if (error.message.includes('404')) {
    return 'The requested resource was not found.';
  }
  
  return error.message || 'An unexpected error occurred. Please try again.';
};

// Configuration helper
export const updateApiBaseUrl = (newBaseUrl) => {
  apiService.baseURL = newBaseUrl;
};