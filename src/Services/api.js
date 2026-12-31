const API_URL = process.env.REACT_APP_API_URL;

export const API = {
  doctors: `${API_URL}/doctor`,
  appointments: `${API_URL}/appointment`,
  messages: `${API_URL}/message`,
  services: `${API_URL}/service`,
  admin: `${API_URL}/admin`,
};

export default API;