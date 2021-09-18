let ssrSync = {}

export const useSsrSync = () => {

  return {
    get(t) {
      return ssrSync[t] || null
    },
    set (t, d) {
      ssrSync[t] = d
    },
    $data: ssrSync
  }
}