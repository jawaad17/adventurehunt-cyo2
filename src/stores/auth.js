import { defineStore } from 'pinia';
import { createCookies } from '@vueuse/integrations';
import { waitFor } from '@/hooks/helpers';

import axios from 'axios';

const apiuri = (import.meta.env.VITE_API_BASEURI || '').replace(/\/+$/, '');
const cookiename = 'authToken';
let ucookies, cookies;
export const useAuth = defineStore('auth', {
  state () {
    var a, user, token, expires;
    try {
      a = JSON.parse(localStorage.getItem('auth'));
      user = a.userinfo;
      token = a.token;
      expires = a.expires;
    } catch (e) {

    }
    
    return {
      user, token, expires,
      t: true,
      auth: a
    }
  },
  getters: {
    myFirstName (state) {
      return state.user?.firstname;
    }
  },
  actions: {
    initMe () {
      if (!this.user && this.isLoggedIn()) {
            var a;
        try {
          a = JSON.parse(localStorage.getItem('auth'));
          this.user = a.userinfo;
          this.token = a.token;
          this.expires = a.expires;
        } catch (e) {

        }
      }
    },
    getFirstName () {
      return this.user?.firstname || 'Hunter';
    },

    getToken() {
      if (!cookies) return null;
      return cookies.get(cookiename);
    },
    initCookie (request) {
      ucookies = createCookies(request);
      cookies = ucookies([cookiename]);
    },
    isLoggedIn () {
      
      const ok = cookies.get(cookiename);

      //console.log('isloggedin', !!ok)

      return !!ok;
    },
    tagAsAuth (token) {
      cookies.set(cookiename, token);
      this.token = token;
    },
    async removeAuthTag () {
      //console.log('logut', cookies.get(cookiename))
      cookies.remove(cookiename);
    },
    async doLogin (params) {
      
      try {
        const auth = await login(params);
        //console.log({params, auth});
        this.tagAsAuth(auth.token);
        this.user = auth.userinfo;
        this.expires = auth.expires;
        localStorage.setItem('auth', JSON.stringify(auth))
        waitFor(10);
        return true;
      } catch (e) {
        console.log(e);
        throw e;
      }
      return false;
    },
    async doLogout () {
      waitFor(10);
      localStorage.clear();
      await this.removeAuthTag();
      return true;
    }
  }
});

async function login (data) {
  try {
    data.identity = encodeURIComponent(data.email);
    var resp = await axios({
      method: 'post',
      url: `${apiuri}/auth/login`,
      data: `identity=${data.identity}&password=${data.password}&userinfo=true`,
      headers: { 
        'Content-Type': 'application/x-www-form-urlencoded',
        'Accept': 'application/json'
      },
      withCredentials: true,
      maxRedirects: 5,
      validateStatus: function (status) {
        // Accept status codes 200-399 (including redirects)
        return status >= 200 && status < 400;
      }
    })
    var reply = resp.data;
    if (reply.status === 'error') {
      throw Error(reply.message || 'Unable to login.')
    }
    
    return reply.data;
  } catch (e) {
    throw(e)
   
    return false;
  }
}