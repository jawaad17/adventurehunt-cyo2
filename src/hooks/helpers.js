const waitFor = delay => new Promise(resolve => {
  if (!delay) delay = 20;
  setTimeout(resolve, delay)
});

const viewport = () => {
  const width = Math.max(document.documentElement.clientWidth, window.innerWidth || 0)
  const height = Math.max(document.documentElement.clientHeight, window.innerHeight || 0)
  return {width, height};
}

export { waitFor, viewport }
