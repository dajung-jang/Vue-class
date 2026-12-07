import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useTodoStore = defineStore('todo', () => {
  // 마치 setup() 처럼
  const todos = ref([
    { id: 1, text: '할 일 1', isDone: false },
    { id: 2, text: '할 일 2', isDone: false },
    { id: 3, text: '할 일 3', isDone: false },
  ])

  const addTodo = function (todoText) {
    todos.value.push({
      id: Date.now(),
      text: todoText,
      isDone: false,
    })
  }

  const deleteTodo = function (selectedId) {
    // console.log('delete', selectedId)

    // const index = todos.value.findIndex((todo) => todo.id === selectedId)
    // // 선택된 index 로 부터 1개를 자르겠다 (1개를 삭제하겠다)
    // todos.value.splice(index, 1)

    // 다른 방법
    todos.value = todos.value.filter((todo) => todo.id !== selectedId)
  }

  const updateTodo = function (selectedId) {
    // 방법 1
    todos.value.forEach((todo) => {
      if (todo.id === selectedId) {
        todo.isDone = !todo.isDone
      }
    })
  }

  const doneTodosCount = computed(() => {
    const doneTodos = todos.value.filter((todo) => todo.isDone)
    return doneTodos.length
  })

  return { todos, addTodo, deleteTodo, updateTodo, doneTodosCount }
})