<template>
  <div>
    <header>
      
      <router-link to="/">home</router-link> | mocks >>
      
      <span  v-for="page in Pages" :key="page">
        <router-link :to="`/mocks/${page}`">{{page}}</router-link> |
      </span>
      
      
    </header>
    <section>

      <router-view v-slot="{ Component }">

        <component :is="Component" />

    </router-view>

    </section>
  </div>
</template>
<script>
  import { useRoute } from 'vue-router';
  const Pages = [
    'Login',
    'Welcome'
  ];

  export default {
    async setup() {
      const route = useRoute();
      return { Pages }

      
    }
  }
</script>
