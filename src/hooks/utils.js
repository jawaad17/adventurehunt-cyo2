import { useAxios, useCookies } from '@vueuse/integrations';
import { useAuth } from '@/stores/auth';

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

function doFetch(url, configs) {
  if (!configs) configs = {method: 'GET'};
  return useAxios(url, configs, $ax)
}

export { doFetch, $ax }
