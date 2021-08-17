<template>
  <h1>pars</h1>
  <p>{{auth.expires}}</p>
  <p>{{preData.b}}</p>
  <p>params is {{JSON.stringify(pars)}}</p>
</template>
<script>
import { useAuth } from '@/stores/auth';
import { usePageState } from '@/hooks/page-state';
import { useRoute } from 'vue-router';
export default {

  async setup() {
    const auth = useAuth();
    const route = useRoute();
    const preData = await usePageState(() => {
      return {b: new Date()}
    })
    const pars = route.params;
    console.log(pars)
    return {
      auth, preData, pars
    }
  }
}
</script>