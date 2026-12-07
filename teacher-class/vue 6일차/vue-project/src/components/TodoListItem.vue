<template>
  <div>
    <!-- :class -> true 일 경우 class 선택자 적용 -->
    <span @click="store.updateTodo(todo.id)" :class="{'is-done':todo.isDone}">
      {{ todo.text }}
    </span>

    <!-- button 요소(태그)를 클릭하면(이벤트가 발생하면) deleteTodo 함수를 실행하겠다 -->
    <button @click="store.deleteTodo(todo.id)">Delete</button>
    
  </div>
</template>

<script setup>

defineProps({
  todo: Object
})

import { useCounterStore } from '@/stores/counter';

const store = useCounterStore()


</script>

<style scoped>
/* 취소선 */
/* 클래스 선택자 */
.is-done {
  text-decoration: line-through;
}
</style>
