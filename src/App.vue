<template>
  <div>
    <main>
      <router-view v-slot="{ Component }">
      <Suspense>
        <component :is="Component" />
      </Suspense>
    </router-view>
    </main>
  </div>
</template>
