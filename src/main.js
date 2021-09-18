//import './tailwind.css'
import "./assets/sass/style.scss";
import "./assets/tailwind.css";
import App from './App.vue'
import { createPinia } from 'pinia'
import viteSSR, { ClientOnly } from 'vite-ssr'
import { createHead } from '@vueuse/head'

import {routes} from './router/routes';
import { createMiddleware } from './router/middleware';
import { createRouter } from './router';
import { createApp } from 'vue';
import { useSsrSync } from '@/hooks/ssr-sync';

let init;

if (import.meta.env.VITE_STACK_MODE === 'spa') {

  const app = createApp(App)
  const pinia = createPinia()
  const router = createRouter(pinia)
  
  app.use(pinia)
  app.use(router)
  const head = createHead()
  app.use(head)
  app.mount('#app')
  app.component(ClientOnly.name, ClientOnly)
} else {
init = viteSSR(
  App,
  { routes },
  async (ctx) => {
    const { app, router, isClient, url, initialState, initialRoute, request } = ctx;
    const ssrSync = useSsrSync();
    ssrSync.set('_boo', 1)
    ssrSync.set('_ctx', ctx);
    //console.log('where ', typeof createPinia)
    const head = createHead()
    app.use(head)
    const pinia = createPinia()
    if (import.meta.env.SSR) {
      initialState._ssr = true;
      initialState.pinia = pinia.state.value
      console.log('> ssr-vue ', request.url)
    } else {
      pinia.state.value = initialState.pinia
    }
    ssrSync.set('pinia', pinia);
    app.use(pinia)
    app.component(ClientOnly.name, ClientOnly)

    // The 'initialState' is hydrated in the browser and can be used to
    // pass it to Vuex, for example, if you prefer to rely on stores rather than page props.
    // In the server, 'initialState' is an empty object that can be mutated. It can be
    // passed to Vuex, or provide it to child components (see Homepage for an example).
    app.provide('initialState', initialState)

    //add middleware
    ctx.pinia = pinia;
    createMiddleware(ctx);

    // Before each route navigation we request the data needed for showing the page.
    router.beforeEach(async (to, from, next) => {
      if (!!to.meta.state) {
        // This route has state already (from server) so it can be reused.
        // State is always empty in SPA development, but present in SSR development.
        return next()
      }

      // `isClient` here is a handy way to determine if it's SSR or not.
      // However, it is a runtime variable so it won't be tree-shaked.
      // Use Vite's `import.meta.env.SSR` instead for tree-shaking.
      const baseUrl = isClient ? '' : url.origin

      // Explanation:
      // The first rendering happens in the server. Therefore, when this code runs,
      // the server makes a request to itself (running the code below) in order to
      // get the current page props and use that response to render the HTML.
      // The browser shows this HTML and rehydrates the application, turning it into
      // a normal SPA. After that, subsequent route navigation runs this code below
      // from the browser and get the new page props, which is this time rendered
      // directly in the browser, as opposed to the first page rendering.

      /*try {
        // Get our page props from our custom API:
        const res = await fetch(
          `${baseUrl}/api/getProps?path=${encodeURIComponent(to.path)}&name=${
            to.name
          }&client=${isClient}`,
          {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
            },
          }
        )

        to.meta.state = await res.json()
      } catch (error) {
        console.error(error)
        // redirect to error route
      }
      */

      next()
    })

    return { head }
  }
)

}

export default init;
