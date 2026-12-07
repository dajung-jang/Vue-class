
<template>
  <div>
    <h1>TodoExample</h1>
    <h2>{{ store.doneTodosCount }}</h2>
    <TodoList />
    <TodoForm />

    <!-- counter 사용 예시 -->
    <!-- <Dummy />
    <CounterExample />
    <h3>{{ store.count }}</h3> -->
  </div>
</template>

<script setup>
import CounterExample from '@/components/CounterExample.vue';
import Dummy from '@/components/Dummy.vue';
import { useCounterStore } from '@/stores/counter';
import TodoList from '@/components/TodoList.vue';
import TodoForm from '@/components/TodoForm.vue';
import { useTodoStore } from './stores/Todo';

// const store = useCounterStore()
const store = useTodoStore()
</script>

<style scoped>
</style>
