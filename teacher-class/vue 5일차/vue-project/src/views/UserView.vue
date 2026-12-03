<template>
  <nav>
    <RouterLink :to="{ name: 'user-posts' }">Posts</RouterLink>
    <RouterLink :to="{ name: 'user-profile' }">Profile</RouterLink>
  </nav>
  <div>
    <h1>UserView</h1>
    <h2>{{ userId }}번의 User 페이지</h2>

    <button @click="goHome">Home</button>

    <button @click="routeUpdate">99번</button>
  </div>

  <RouterView />
</template>

<script setup>
  import { ref } from 'vue';
  import { RouterLink, RouterView } from 'vue-router';

  // useRoute : read-only, useRouter : 라우트 전환을 위한 API
  import { useRoute, useRouter } from 'vue-router';

  // 가드 (Leave : 페이지 나갈 때, Update : 페이지 URL 변경할 때)
  import { onBeforeRouteLeave, onBeforeRouteUpdate } from 'vue-router';

  const route = useRoute()
  const router = useRouter()

  const userId = ref(route.params.id)

  // 홈페이지 이동 함수
  const goHome = function () {
    // 메서드 push or replace
    // push : 히스토리에 추가 (뒤로가기 기능 - 이전 페이지 돌아가기)
    // replace : 히스토리 추가 X (뒤로가기 X - 이전 페이지 돌아가기 X)
    router.replace({ name: 'home' })  // 프로필 페이지에 있다가 홈페이지로 갔다 (다시 프로필 페이지로 못가게)
  }

  // user 가 1번 -> 99 번, 99 -> 1 번 바뀌는 함수
  const routeUpdate = function () {
    router.push({name: 'user', params: {id: 99}})
  }

  // 가드 2개
  // from (1번 유저) -> to(99번 유저)
  onBeforeRouteUpdate((to, from) => {
    userId.value = to.params.id
  })

  onBeforeRouteLeave((to, from) => {
    // alert(알림)
    // comfirm (yes or no)
    const answer = window.confirm('이 페이지를 정말 나가시겠습니까?')
    if (answer === false) {
      return false
    }
  })


</script>

<style scoped>
nav {
  width: 100%;
  font-size: 12px;
  text-align: center;
  margin-top: 2rem;
}

nav a.router-link-exact-active {
  color: var(--color-text);
}

nav a.router-link-exact-active:hover {
  background-color: transparent;
}

nav a {
  display: inline-block;
  padding: 0 1rem;
  border-left: 1px solid var(--color-border);
}

nav a:first-of-type {
  border: 0;
}

</style>