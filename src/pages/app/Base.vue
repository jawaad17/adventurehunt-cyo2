<template>
  <div>
    <header v-if="DEBUG">
      <h4>Base App</h4>
      <router-link to="/">home</router-link> |
      <router-link to="/about">about</router-link> |
      
      <router-link to="/app">dash</router-link> ||
      <router-link to="/app/view/853/2/a">step 2 map</router-link> ||
      
      <router-link to="/app/pars/1">App page</router-link> ||
      <a href="/mocks">mocks</a> |
      <router-link to="/logout">logout</router-link> |
      
    </header>
    <section>
      <router-view v-slot="{ Component }">
      
        <component :is="Component" />
      
    </router-view>
    </section>
  </div>
</template>
<script>
export default {
  setup() {
    const DEBUG = import.meta.env.VITE_DEBUG || false;
    //console.log('debug', DEBUG)
    return {
      DEBUG
    }
  }
}
</script>