<template>
  <h1>Dashboard</h1>
  <div v-if="data.data">
    <p v-for="hunt in data.data" :key="hunt.id">
      {{hunt.id}} {{hunt.title}} 
      <router-link :to="`/app/view/${hunt.id}`">view</router-link>

    </p>
  </div>
</template>
<script>
  import { doFetch } from '@/hooks/utils';

  export default {
    setup() {
      const {data} = doFetch('my_hunt/all', {method: 'GET'});

      return {
        data
      }
    }
  }
  

</script>