<script setup lang="ts">
useSiteSeo({ type: 'profile' })
</script>

<template>
  <div class="min-h-screen">
    <AppSplash />
    <ScrollProgress />
    <AppHeader />
    <NuxtPage />
    <AppFooter />
    <ScrollToTop />
    <CookieConsent />

  </div>
</template>
