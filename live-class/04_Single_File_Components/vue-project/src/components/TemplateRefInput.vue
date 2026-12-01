<template>
  <input ref="my-input" placeholder="새로고침하면 자동으로 포커스">
</template>

<script setup>
import { useTemplateRef, onMounted } from 'vue';

// 템플릿의 ref 이름(문자열)과 연결
const input = useTemplateRef('my-input')

onMounted(() => {
  console.log(input.value)  // <input>
})
</script>

<style scoped>

</style>