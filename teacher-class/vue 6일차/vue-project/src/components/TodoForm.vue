<template>
  <div>
    <!-- .prevent : 할일 추가할 때마다 새로고침 막기 -->
    <form @submit.prevent="createTodo(todoText)" ref="formElem">
      <!-- 양방향 바인딩 -->
       <input type="text" v-model="todoText">
       <input type="submit" value="할일 생성">
    </form>

  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useCounterStore } from '@/stores/counter';

const store = useCounterStore()

// 할일
const todoText = ref('')
const formElem = ref(null)

const createTodo = function (todoText) {
  // 중앙 저장소(pinia) 의 addTodo 함수 가져오기
  store.addTodo(todoText)
  // 할일 추가될때마다 폼 초기화
  formElem.value.reset()

} 


</script>

<style scoped>

</style>
