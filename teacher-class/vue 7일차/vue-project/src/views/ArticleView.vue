<template>
  <div>
    <h1>dajeong 의 게시판</h1>
    <RouterLink :to="{ name: 'CreateView' }">
      [CREATE]
    </RouterLink>
     <!-- 전체 게시글 렌더링, 부모와 식간의 관계 성립 -->
    <ArticleList />
  </div>
</template>

<script setup>

import ArticleList from '@/components/ArticleList.vue';
// 처음 브라우저가 켜졌을 때 바로 실행
import { onMounted } from 'vue';
// 중앙저장소 (store)
import { useArticleStore } from '@/stores/articles';
import { RouterLink } from 'vue-router';


const store = useArticleStore()

// 첫 화면에 들어가자마자 전체 게시글 조회
onMounted(() => {
  store.getArticles()
})

</script>

<style scoped>

</style>
