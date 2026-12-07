<template>
  <div>
    {{ stroe.count }}
  </div>
</template>

<script setup>
import { useCounterStore } from '@/stores/counter';
const stroe = useCounterStore()
</script>

<style lang="scss" scoped>

</style>