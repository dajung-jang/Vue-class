<template>

<!-- props 내릴 때 케밥 케이스로 내림
:으로 시작하는건 동적 props
: 뒤에 물려줄 때 사용할 이름 씀, = 뒤에는 script 에서 정의한 변수 이름 

emit 받는거는 @ 로 작성 (자식한테서 emit 받은 것 / @ 뒤에는 자식 컴포넌트에서 emit 보낼 때 정한 이름)
-->
  <ParentChild 
    @emit-args="getNumbers"
    @some-event="someCallback"
    @update-name = "updateName"
    my-msg = "message"
    :dynamic-props = "name" 
  />


  <ParentItem 
    v-for="item in items"
    :key="item.id"
    :my-prop="item"
  />

</template>

<script setup>

  import { ref } from 'vue';
  import ParentChild from '@/components/ParentChild.vue';
  import ParentItem from '@/components/ParentItem.vue';

  const name = ref('Dajung')

  const items = ref([
    {id: 1, name: '블루베리'},
    {id: 2, name: '망고'},
    {id: 3, name: '바나나'},
  ])

  // 추가 인자로 1, 2, 3 받았었음
  const getNumbers = function (...args) {
    alert(`ParentChild 가 발신한 추가 인자 ${args} 를 수신했다.`)
  }

  const someCallback = function() {
   alert(`ParentChild가 발신한 이벤트를 수신했다.`)
  }

  const updateName = function () {
    name.value = 'JANG'
  }

</script>

<style scoped>

</style>