<template>
  <p>ParentGrandChild 가 받은 myMsg -- {{ myMsg }}</p>
</template>

<script setup>

  defineProps({
    myMsg: String
  })

</script>

<style scoped>

</style>