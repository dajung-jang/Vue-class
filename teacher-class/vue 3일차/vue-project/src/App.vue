<!-- html -->
<template>
  <h1>App.vue</h1>
  <!-- 자식 컴포넌트 가져오기 -->
  <!-- self-closing 태그 -->
  <MyComponent />
</template>

<!-- createApp 함수의 setup 함수와 같은 기능 (JavaScript) 
차이점 : return 이 없다 -->
<script setup>
  // 컴포넌트 불러오는 2가지 방법
  // 1. 상대경로 (잘 안씀) 2. 절대경로 (src 폴더의 축약 : @)
  import MyComponent from '@/components/MyComponent.vue';


</script>

<!-- scoped : App.vue 안에서만 style(css)가 적용된다 -->
<style scoped>
  h1 {
    color: red;
  }
</style>