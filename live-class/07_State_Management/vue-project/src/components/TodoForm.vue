<template>
  <div>
    <form @submit.prevent="createTodo">
      <input type="text" v-model="todoText">&nbsp;
      <input type="submit">
    </form>
  </div>
</template>

<script setup>
import { useTodoStore } from '@/stores/Todo';
import { ref } from 'vue';

const store = useTodoStore()
const todoText = ref('')

const createTodo = function () {
  // console.log(todoText.value)
  
  // 빈 문자열이면 추가 안되게
  if (todoText.value.trim() === '') return

  store.addTodo(todoText.value)
  todoText.value = ''
}

</script>

<style scoped>

</style>