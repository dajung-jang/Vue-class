<template>
  <header>
    <img alt="Vue logo" class="logo" src="@/assets/logo.svg" width="125" height="125" />

    <div class="wrapper">
      <HelloWorld msg="You did it!" />

      <nav>
        <!-- index.js 에서 name 값을 home 으로 설정한 것을 불러온다는 의미 (: 을 붙인건 바인딩을 하겠다는 의미고 그럼 javascrip 문법을 쓰겠다는 의미 ==> 자바스크립트 문법을 사용해 name이 home 인 router 땡겨온것) -->
        <RouterLink :to="{ name: 'home'}">Home</RouterLink>

        <!-- <RouterLink to="/about">About</RouterLink> -->
         <!-- 위 코드를 바인딩을 사용해 바꾼 코드가 아래 코드 -->
        <RouterLink :to="{ name: 'about' }">About</RouterLink>

        <RouterLink to="/myview">MyView</RouterLink>
        <RouterLink :to="{name:'user', params: { id: userId }}">User</RouterLink>
        <RouterLink :to="{name:'user', params: { id: 2 }}">User</RouterLink>
        <RouterLink :to="{name:'user', params: { id: 3 }}">User</RouterLink>
        <RouterLink to="/login">Login</RouterLink>
      </nav>
    </div>
  </header>

  <RouterView />
</template>

<script setup>
import { RouterLink, RouterView } from 'vue-router'
import HelloWorld from './components/HelloWorld.vue'
import {ref} from 'vue'
const userId = ref(1)
</script>

<style scoped>
header {
  line-height: 1.5;
  max-height: 100vh;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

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

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }

  nav {
    text-align: left;
    margin-left: -1rem;
    font-size: 1rem;

    padding: 1rem 0;
    margin-top: 1rem;
  }
}
</style>
