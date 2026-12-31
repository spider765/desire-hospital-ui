const API_URL = process.env.REACT_APP_API_URL;

export const API = {
  doctors: `${API_URL}/doctors`,
  appointments: `${API_URL}/appointments`,
  messages: `${API_URL}/messages`,
  services: `${API_URL}/services`,
  admin: `${API_URL}/admins`,
};

export default API;