/**
 * Brain Tumor Classification API Service
 * Handles communication with the FastAPI backend.
 */

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export const brainTumorApi = {
  /**
   * Uploads an MRI scan and gets classification results.
   * @param {File} file - The MRI scan image file.
   * @param {string} token - The Firebase ID token.
   * @returns {Promise<Object>} - The classification result.
   */
  predict: async (file, token) => {
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch(`${BASE_URL}/predict`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || 'Failed to analyze scan');
      }

      return await response.json();
    } catch (error) {
      console.error('API Error (predict):', error);
      throw error;
    }
  },

  /**
   * Fetches the scan history for the authenticated user.
   * @param {string} token - The Firebase ID token.
   * @returns {Promise<Object>} - The history data.
   */
  fetchHistory: async (token) => {
    try {
      const response = await fetch(`${BASE_URL}/history`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`
        },
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || 'Failed to fetch history');
      }

      return await response.json();
    } catch (error) {
      console.error('API Error (fetchHistory):', error);
      throw error;
    }
  },

  /**
   * Checks the health of the backend API.
   * @returns {Promise<Object>} - The health status.
   */
  checkHealth: async () => {
    try {
      const response = await fetch(`${BASE_URL}/health`);
      if (!response.ok) throw new Error('API is unhealthy');
      return await response.json();
    } catch (error) {
      console.error('API Error (checkHealth):', error);
      throw error;
    }
  },

  /**
   * Sends the Firebase ID token to the backend for verification and user syncing.
   * @param {string} idToken - The Firebase ID token.
   * @returns {Promise<Object>} - The user data.
   */
  googleLogin: async (idToken) => {
    try {
      const response = await fetch(`${BASE_URL}/auth/google`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id_token: idToken }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || 'Authentication failed on server');
      }

      return await response.json();
    } catch (error) {
      console.error('API Error (googleLogin):', error);
      throw error;
    }
  },
};
