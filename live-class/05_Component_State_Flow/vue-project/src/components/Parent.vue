<template>
  <div>
    <h1>Parent</h1>
    <!--
      [Props] 아래로: my-msg(정적), dynamic-props(동적)
      [Emit]  위로: some-event, emit-args, update-name 이벤트를 수신
    -->

    <!-- parent 가 자식한테 메시지를 던져준 거임 / 자식은 그 메시지 받아서 사용 -->
    <ParentChild 
    my-msg="did you get my message?" 
    :dynamic-props="name"
    @some-event="someCallback"
    @emit-args="getNumbers" 
    @update-name="updateName"
    />

    <!-- [Props] v-for와 함께 객체 데이터를 하나씩 내려 주기 -->
    <ParentItem 
      v-for="item in items"
      :key="item.id"
      :my-prop="item"
    />

  </div>
</template>

<script setup>
import { ref } from 'vue';
import ParentChild from '@/components/ParentChild.vue';
import ParentItem from '@/components/ParentItem.vue';

const name = ref('Alice')

const items = ref([
  { id: 1, name: '사과'},
  { id: 2, name: '딸기'},
  { id: 3, name: '바나나'},
])

const someCallback = function () {
  console.log('some event 발생')
}

const getNumbers = function (...args) {
  console.log(args)
  console.log('emit args 발생!!')
}

// GrandChild => ParentChild => Parent 로 올라온 이벤트를 받아 실제 데이터를 변경
// name이 바뀌면 name을 props로 받는 모든 자식이 자동으로 갱신됨
const updateName = function () {
  name.value = 'Bella'
}

</script>

<style scoped>

</style>