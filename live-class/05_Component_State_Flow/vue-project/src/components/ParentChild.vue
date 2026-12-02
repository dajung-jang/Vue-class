<template>
  <div>
    <h2>ParentChild</h2>
    <!-- 템플릿에서 활용해야하는 경우 -->
    <p>{{ myMsg }}</p>
    <p>{{ dynamicProps }}</p>
    <button @click="$emit('someEvent')">
      someEvent
    </button>
    <!-- script 에서 정의한 함수 사용 -->
    <button @click="buttonClick">
      buttonClick
    </button>

    <button @click="emitArgs">
      emitArgs
    </button>

    <!-- 받은 myMsg를 손자에게 다시 props로 전달, 손자의 이벤트는 위로 다시 발신 (릴레이) -->
    <ParentGrandChild 
      @update-name="updateName"
      :my-msg="myMsg" 
    />
  </div>
</template>

<script setup>
import ParentGrandChild from '@/components/ParentGrandChild.vue';

// 내려받은 props를 선언 (defineProps는 import 없이 쓰는 컴파일러 매크로)
// 자식은 카멜 케이스로 부모는 케밥 케이스로 전달
// 1. 배열 선언 방식 (이렇게도 가능은한데 아래 방식을 권장 함)
// defineProps(['myMsg'])

// defineProps({
//   myMsg: String,
// })

// 2. 객체 선언 방식
// 이렇게 작성하면 코드 상에서도 사용 할 수 있음 (위랑 같은 의미)
const props = defineProps({
  myMsg: String,
  dynamicProps: String,
})

// js에서 props 데이터를 활용해야하는 경우
console.log(props)

// 또는 구조분해 할당으로 꺼내 쓰기 (반응형 유지, 기본값도 지정 가능)
// const { myMsg = '기본 메시지', dynamicProps } = defineProps({
//   myMsg: String,
//   dynamicProps: String
// })
// console.log(myMsg)

// emit 이벤트 선언 (배열 방식)
const emit = defineEmits(['someEvent', 'emitArgs', 'updateName'])

const buttonClick = function () {
  emit('someEvent')
}

const emitArgs = function () {
  emit('emitArgs', 1, 2, 3)
}

// 손자에게 받은 이벤트를 직접 쓰지 않고 부모에게 그대로 전달만 함 (릴레이)
// => 단계가 깊어질수록 이런 코드가 늘어남 (State Management(Pinia)에서 해결)
const updateName = function () {
  console.log('ParentChild got: updateName')
  emit('updateName')
}

</script>

<style scoped>

</style>