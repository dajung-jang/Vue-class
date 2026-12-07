<template>
  
  <h1>오늘의 할일</h1>

  <h2>완료된 할일의 수 {{ store.doneTodoCount }}</h2>
  
  <!-- 할일 목록 -->
  <TodoList />
  <!-- 할일 생성 -->
  <TodoForm />

</template>

<script setup>
import TodoForm from '@/components/TodoForm.vue';
import TodoList from '@/components/TodoList.vue';

// 중앙 저장소 (stroes 의 counter.js)
import { useCounterStore } from '@/stores/counter';

const store = useCounterStore()


</script>

<style scoped>

</style>
