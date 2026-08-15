<script setup>
useHead({
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' }
  ],
  link: [
    { rel: 'icon', href: '/favicon.ico' }
  ],
  htmlAttrs: {
    lang: 'en'
  }
})
</script>

<template>
  <UApp>
    <UMain>
      <NuxtPage />
    </UMain>

    <UFooter>
      <template #default>
        <p class="text-muted text-sm">Copyright Bonanza Berkah Gemilang 🇮🇩 © {{ new Date().getFullYear() }}</p>
      </template>
    </UFooter>
  </UApp>
</template>
