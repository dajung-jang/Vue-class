<template>
  <p>ParentChild 가 받은 myMsg -- {{  myMsg }}</p>
  <p>{{ dynamicProps }}</p>

  <button @click="emitArgs">추가 인자 전달</button>

  <button @click="buttonClick">버튼 클릭</button>

  <button @click="updateName">이름 변경</button>



  <ParentGrandChild 
    :my-msg="myMsg"
    @update-name="updateName"
  />

</template>

<script setup>

  import ParentGrandChild from '@/components/ParentGrandChild.vue';

  // 내려받은 props : defineProps
  // Parent : my-msg(케밥) 물려줬음
  // ParentChile : myMsg (카멜)
  defineProps ({
    myMsg: String,
    dynamicProps: String
  })

  // emit 보내기 : defineEmits (이벤트 발신)
  const emit = defineEmits(['emitArgs', 'someEvent', 'updateName'])

  // 1, 2, 3 추가인자 전달
  const emitArgs = function () {
    emit('emitArgs', 1, 2, 3)
  }

  // v-on 버튼 클릭
  const buttonClick = function () {
    emit('someEvent')
  }
  
  const updateName = function () {
    emit('updateName')
  }
</script>

<style scoped>

</style>