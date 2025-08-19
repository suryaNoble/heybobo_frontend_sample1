import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:9090/v1/api", // ✅ common root for /user and /auth
  withCredentials: true, // ✅ send cookies (for refresh token)
});

// ✅ Automatically add access token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ✅ Handle expired token
api.interceptors.response.use(
  res => res,
  async (err) => {
    const originalRequest = err.config;

    if (
      err.response?.status === 401 &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      try {
        const res = await axios.post(
          "http://localhost:9090/v1/api/auth/refresh", // ✅ Full URL since baseURL could conflict
          null,
          { withCredentials: true }
        );

        console.log('refreshresponse', res);
        
        const newToken = res.data.accessToken;
        localStorage.setItem("accessToken", newToken);
        originalRequest.headers.Authorization = `Bearer ${newToken}`;

        return api(originalRequest);
      } catch (refreshErr) {
        console.error("Refresh failed", refreshErr);
        return Promise.reject(refreshErr);
      }
    }

    return Promise.reject(err);
  }
);

export default api;
