<template>
  <div>
    <header class="absolute bottom-0 z-10 hidden lg:block">
      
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
    'Welcome',
    'Step-1',
    'Step-2-A',
    'Step-2-D',
    'Step-3',
    'Step-4',
    'Step-5',
    'Dashboard'
  ];

  export default {
    async setup() {
      const route = useRoute();
      return { Pages }

      
    }
  }
</script>
