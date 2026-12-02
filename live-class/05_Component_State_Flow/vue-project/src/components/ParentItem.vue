<template>
  <div>
    <h2>this is ParentItem</h2>
    <p>{{ myProp.id }}</p>
    <p>{{ myProp.name }}</p>

  </div>
</template>

<script setup>
defineProps({
  myProp: Object,
})
</script>

<style scoped>

</style>