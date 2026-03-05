import axios, { AxiosError } from "axios";

const pimApi = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}`,
});


//todo
// pimApi.interceptors.request.use((config) => {

//   const token = userStore.getState().user.token;
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }

//   return config;
// });

// pimApi.interceptors.response.use((val) => val, async (error : AxiosError) => {

//   if(error.response?.status !== 401) return Promise.reject(error);
  
//   const refresh = userStore.getState().user.token_refresh;
//   const logout = userStore.getState().logout;

  
//   const res = await pimApi.post("/auth/refresh/", {
//     refresh: refresh,
//   });

//   if(res.error) {
//     logout();
//     window.location.href = '/login'
//     return Promise.reject(error);
//   }

//   const setToken = userStore.getState().setToken;

//   setToken(res.data.access);

//   return pimApi(error.config!)
   
// })

export { pimApi };