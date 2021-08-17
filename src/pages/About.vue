<template>
  <h4>About</h4>
  <hr>
  <p><router-link to="/">home or app</router-link></p>
  <p v-if="auth.isLoggedIn()"><router-link to="/app/pars/33">app page</router-link></p>
  <p v-if="auth.isLoggedIn()"><router-link to="/logout">Logout</router-link></p>
  <p><router-link to="/mocks/Welcome">mock Welcome</router-link></p>
</template>
<script>
import { useAuth } from "@/stores/auth";
export default {
  setup () {
    const auth = useAuth();
    return {
      auth
    }
  }
}
</script>