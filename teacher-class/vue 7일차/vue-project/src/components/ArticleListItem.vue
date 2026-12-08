<template>
  <div>
    <h5>{{ article.id }}</h5>
    <p>{{ article.title }}</p>
    <p>{{ article.content }}</p>
    <!-- 상세페이지로 페이지 전환 버튼 -->
    <RouterLink :to="{ name: 'DetailView', params: {id: article.id} }">
      [DETAIL]
    </RouterLink>
    <hr>
  </div>
</template>

<script setup>

import { RouterLink } from 'vue-router';

defineProps({
  article: Object
})



</script>
