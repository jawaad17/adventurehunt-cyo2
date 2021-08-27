import { useAxios, useCookies } from '@vueuse/integrations';
import { useAuth } from '@/stores/auth';
import { useRouter } from 'vue-router';

import axios from 'axios';
const apiuri = import.meta.env.VITE_API_BASEURI;
const a = useAuth();
var conf = {
  baseURL: apiuri
};
const t = a.getToken() || null;
if (t !== null) {
  conf.headers = {'x-access-token': t}
  //console.log(conf, t)
}


const $ax = axios.create(conf);

$ax.interceptors.response.use(function (response) {
  // Any status code that lie within the range of 2xx cause this function to trigger
  // Do something with response data
  
  if(response.data && response.data.status === 'error') {
    if (response.data?.token_issue === true) {
      
      //re login is required
      a.doLogout();
      if (!import.meta.env.SSR) {
      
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
  console.log('ax error', error)
  return Promise.reject(error);
});

function doFetch(url, configs) {
  if (!configs) configs = {method: 'GET'};
  return useAxios(url, configs, $ax)
}

function useAssets () {
  //const svgs = import.meta.globEager('/src/assets/*.svg');
}

export { doFetch, $ax }
