<template>
  <div>
    <h1>Sign Up Page</h1>

    <!-- submit 이벤트 발생하면 새로고침 막고, signup 함수 실행 -->
     <form @submit.prevent="signUp">
      <label for="username">아이다 : </label>
      <input type="text" id="username" v-model.trim="username">
      <br>
      <label for="password1">비밀번호</label>
      <input type="password" id="password1" v-model.trim="password1">
      <br>
      <label for="password2">비밀번호 확인</label>
      <input type="password" id="password2" v-model.trim="password2">
      <br>

      <input type="submit" value="회원가입">
     </form>

  </div>
</template>

<script setup>

import { useAccountStore } from '@/stores/accounts';
import { ref } from 'vue';

const username = ref(null)
const password1 = ref(null)
const password2 = ref(null)

const accountStore = useAccountStore()

const signUp = function () {
  const payload = {
    username: username.value,
    password1: password1.value,
    password2: password2.value,
  }
  accountStore.signUp(payload)
}
</script>

<style>

</style>
