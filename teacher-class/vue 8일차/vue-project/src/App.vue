<template>
  <header>
    <nav>
      <RouterLink :to="{ name: 'ArticleView' }">Articles</RouterLink> | 
      <RouterLink :to="{ name: 'SignUpView' }">SignUp</RouterLink> | 
      <RouterLink :to="{ name: 'LogInView' }">LogIn</RouterLink> | 

    </nav>
  </header>
  <RouterView />
</template>

<script setup>
  import { RouterView, RouterLink } from 'vue-router'

  import { useAccountStore } from '@/stores/accounts';

  const accountStore = useAccountStore()


</script>

<style scoped>
</style>
