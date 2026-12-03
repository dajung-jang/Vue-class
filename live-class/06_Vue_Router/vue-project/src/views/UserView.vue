<template>
  <div>
    <RouterLink :to="{name: 'userProfile'}">Profile</RouterLink>
    <RouterLink :to="{ name: 'userPosts' }">Posts</RouterLink>
    <h1>UserView</h1>
    <!-- template 에서 바로 사용하는 방식 -->
    <h2>{{ $route. params }}</h2>
    <h2>{{ $route. params.id }}</h2>

    <!-- 스크립트에서 변수 정의 해서 사용하는 방식 -->
    <h2>{{ userId }}번 User 페이지 </h2>

    <button @click="goHome">홈으로</button>
    <button @click="routeUpdate">100번 유저</button>
    <hr>

    <RouterView />
  </div>
</template>

<script setup>
import {ref} from 'vue'
import { useRoute, useRouter, onBeforeRouteLeave, onBeforeRouteUpdate } from 'vue-router'; 

// Route : 현재 url 상태를 보여주는 역할(경로 정보 읽기용), 읽기 전용
const route = useRoute()
const userId = ref(route.params.id)

// Router : 페이지를 이동시키고 싶을 때 
const router = useRouter()
const goHome = function () {
  // push 는 직전 페이지에 왔던걸 기억하고 뒤로가기 하면 직전 페이지로 감(user 페이지)
  router.push({ name: 'home' })
  // replace 는 about -> user (home 버튼 클릭 ) -> heme 으로 이동 ==> 이렇게 하고 뒤로가기 하면 (user 페이지가 아닌) about 으로 가짐
  // router.replace({ name: 'home' })
}

const routeUpdate = function () {
  router.push({name: 'user', params: {id: 100}})
}

onBeforeRouteLeave((to, from) => {
  const answer = window.confirm('갈꺼야?')
  if (answer === false) {
    return false
  }
})

onBeforeRouteUpdate((to, from) => {
  userId.value = to.params.id
})

</script>

<style lang="scss" scoped>

</style>