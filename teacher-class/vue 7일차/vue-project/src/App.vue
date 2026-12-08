<template>
  <header>
    <nav>
      <!-- html 의 a 태그와 비슷한 역할하지만 SPA 방식 -->
      <!-- name 은 index.js 에서 설정한 name -->
      <RouterLink :to="{ name: 'ArticleView' }">전체 게시글</RouterLink>
    </nav>
  </header>
  
  <!-- 페이지 렌더링 되는 위치 -->
  <RouterView />

</template>

<script setup>
import { RouterView, RouterLink } from 'vue-router'
</script>

<style scoped>
</style>
