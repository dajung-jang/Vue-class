<template>
  <div>
    <h1>게시글 생성</h1>
    <!-- submit 이벤트 발생했을 때 prevent(새로고침 막고), createArticle 함수 실행 -->
    <form @submit.prevent="createArticle">
      <label for="title">제목 : </label>
      <!-- .trim : 양쪽 공백 제거 -->
      <input type="text" id="title" v-model.trim="title">
      <br>
      <label for="content">내용 : </label>
      <textarea id="content" v-model.trim="content"></textarea>
      <br>
      <input type="submit" value="생성">  
    </form>
  </div>
</template>

<script setup>
import { useArticleStore } from '@/stores/articles';
import axios from 'axios';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const store = useArticleStore()
const router = useRouter()
const title = ref(null)
const content = ref(null)

const createArticle = function () {
  axios({
    method: 'POST',
    url: `${store.API_URL}/api/v1/articles/`,
    data: {
      title: title.value,
      content: content.value,
    }
  })
    .then(() => {
      router.push({name: 'ArticleView'})
    })
    .catch(err => console.log(err))
}

</script>

<style>

</style>
