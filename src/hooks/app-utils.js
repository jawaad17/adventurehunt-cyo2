import axios from 'axios';
import Cookies from 'universal-cookie';
import { useSsrSync } from '@/hooks/ssr-sync';
import { useAuth } from '@/stores/auth';

const apiuri = (import.meta.env.VITE_API_BASEURI || '').replace(/\/+$/, '');

var conf = {
  baseURL: apiuri,
};

const axiosInstance = axios.create(conf);
axiosInstance.interceptors.response.use(function (response) {
  // Any status code that lie within the range of 2xx cause this function to trigger
  // Do something with response data
  
  if(response.data && response.data.status === 'error') {
    if (response.data?.token_issue === true) {
      
      //re login is required
      if (!import.meta.env.SSR) {
        const auth = useAuth();
        auth.doLogout();
      }
      if (location) {
        location.href = '/';
      }
    }
  }

  return response;
}, function (error) {
  // Any status codes that falls outside the range of 2xx cause this function to trigger
  // Do something with response error
  console.log('ax error', error.message || 'error')
  return Promise.reject(error);
});

function getAuthToken () {
  const ssrSync = useSsrSync().$data;
  if (ssrSync['$ctx']) {
    var ctx = ssrSync['$ctx'];
    var request = {};
    if (ctx.request) request = ctx.request;
    const t = 'authToken'
    const cookie = new Cookies(request?.headers?.cookie)
    return cookie.get(t)
  }
  return null;
}

export const useAppUtils = () => {
  //console.log('~~~getToken ' + new Date(), getAuthToken())
  const token = getAuthToken();
  if (token) {
    axiosInstance.defaults.headers.common['x-access-token'] = token;
  }

  return {
    $ax: axiosInstance
  }
}