<template>
  <h1>Dashboard</h1>
  <div v-if="data.data">
    <p v-for="hunt in data.data" :key="hunt.id">
      {{hunt.id}} {{hunt.title}} 
      <router-link :to="`/app/view/${hunt.id}`">view</router-link>

    </p>
  </div>
</template>
<script setup>
  import { doFetch } from '@/hooks/utils';

  const {data} = doFetch('my_hunt/all', {method: 'GET'});

</script>