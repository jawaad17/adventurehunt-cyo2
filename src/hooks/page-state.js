import { useContext } from 'vite-ssr'
import { useRoute } from 'vue-router'
import { ref } from 'vue'

export { usePageState }

async function usePageState (load) {
    var ctx = useContext();
    if (!ctx) {
      ctx = {initialState: {}}
    }

    const { initialState } = ctx;
    const { name } = useRoute() // this is just a unique key
    const state = ref(initialState[name] || null)
  
    if (!state.value) {
      state.value = await load()
  
      if (import.meta.env.SSR) {
        initialState[name] = state.value
      }
    }
  
    return state
  }