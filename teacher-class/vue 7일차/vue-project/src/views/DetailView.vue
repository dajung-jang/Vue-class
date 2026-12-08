<template>
  <div>
    <h1>상세 페이지</h1>
    <div v-if="article">
      <p>글 번호 : {{ article.id }}</p>
      <p>제목 : {{ article.title }}</p>
      <p>내용 : {{ article.content }}</p>
      <p>작성 시각 : {{ article.created_at }}</p>
      <p>수정 시각 : {{ article.updated_at }}</p>
    </div>
  </div>
</template>

<script setup>

import axios from 'axios';
import { ref } from 'vue';
import { onMounted } from 'vue';
// url 에 보면 단일 게시글의 pk 값 가져와야 함 -> route.params.id
import { useRoute } from 'vue-router';
import { useArticleStore } from '@/stores/articles';

const store = useArticleStore()
const route = useRoute()
// 단일 게시글 초기화 (null 값으로 초기화)
const article = ref(null)

// 디테일 페이지 전환되자마다 or 새로고침
onMounted(() => {
  axios({
    method: 'GET',
    url: `${store.API_URL}/api/v1/articles/${route.params.id}/`,
  })
    .then((res) => {
      article.value = res.data
    })
    .catch(err => console.log(err))
})

</script>

<style>

</style>
