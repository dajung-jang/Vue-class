<template>

  <p>{{ myProp.id }}</p>
  <p>{{ myProp.name }}</p>

</template>

<script setup>

  // 부모 -> 자식 : defineProps
  // my-prop(케밥 케이스) -> myProp(카멜케이스)
  defineProps({
    myProp: Object
  })

</script>

<style scoped>

</style>