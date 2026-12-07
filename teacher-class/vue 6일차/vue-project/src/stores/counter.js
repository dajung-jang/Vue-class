import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', () => {

  // ========= state 영역 =========
  let id = 0  // todo 의 pk 값
  const todos = ref([]) // 할일 목록 todo (배열)


  // ========= action 영역 =========
  // create 함수
  const addTodo = function (todoText) {
    // push : 추가 == python 의 append 메서드
    todos.value.push({
      id: id++,  // 0, 1, 2, 3, ... 이렇게 증가(먼저 할당하고 증가시키므로)
      text: todoText, // parameter 로 받는 이유 : 사용자로부터 입력받는 값이니까
      isDone: false,  // 할일 완료 여부
    })
  }

  // update 함수
  const updateTodo = function (todoId) {
    // map : map 과 forEach 의 차이 => map 은 배열을 순회하면서 새로운 배열을 반환
    todos.value = todos.value.map((todo) =>  {
      if (todo.id === todoId) {
        // false-> ture, true -> false
        todo.isDone = !todo.isDone
      }
      return todo
    })
  }

  // delete 함수
  const deleteTodo = function (todoId) {
    // 마우스로 클릭한 항목의 인덱스
    const index = todos.value.findIndex((todo) => todo.id === todoId)
    // index 번째의 항목을 제거 -> splice 사용
    todos.value.splice(index, 1) // index 번째 부터 1개
  }


  // ========= getter 영역 =========
  const doneTodoCount = computed(() => {
    // javascript 메서드 3대장 : map, filter, forEach / 1황 : reduce
    // isDone 이 true 인 것만 모아서 새 배열 만들기 (filter)
    const doneTodos = todos.value.filter((todo) => todo.isDone)
    // 배열 길이 반환
    return doneTodos.length
  })

  return { todos, addTodo, doneTodoCount, updateTodo, deleteTodo }
}, {persist: true}) // 새로고침해도 데이터를 유지
