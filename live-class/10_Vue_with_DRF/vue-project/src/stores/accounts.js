// stores/accounts.js

import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { useRouter } from 'vue-router'
import axios from 'axios'
import router from '@/router'

export const useAccountStore = defineStore('account', () => {

  const API_URL = 'http://127.0.0.1:8000'
  const token = ref(null)
  const router = useRouter()

  const isLogin = computed(() =>{
    return token.value ? true : false
  })

  const signup = function (payload) {
    // 방법 1
    const username = payload.username
    const password1 = payload.password1
    const password2 = payload.password2
    const age = payload.age
    // 방법 2
    // const { username, password1, password2, age } = payload

    axios({
      method: 'post',
      url: `${API_URL}/accounts/signup/`,
      data: { username, password1, password2, age },
    })
      .then(res => {
        console.log('회원가입 완료!!!')
        // 회원가입 완료된 후 바로 로그인 되게
        const password = password1
        login({ username, password })
      })
      .catch(err => console.log(err))
  }


  const login = function (payload) {
    const username = payload.username
    const password = payload.password
    // console.log(username, password)
    axios ({
      method: 'post',
      url: `${API_URL}/accounts/login/`,
      data: { username, password },
    })
      .then(res => {
        // console.log('로그인을 완료했습니다')
        // console.log(res.data)
        token.value = res.data.key
        router.push({ name: 'ArticleView' })
      })
      .catch(err => console.log(err.response.data))
  }

  const logout =function () {
    axios({
      method:'post',
      url: `${API_URL}/accounts/logout`,
      headers: {
        Authorization: `Token ${token.value}`,
      },
    })
      .then(res => {
        console.log('로그아웃 성공')
        token.value = null
        router.push({ name: 'LogInView' })
      })
      .catch(err =>{
        console.log(err)
        token.value = null
        router.push({ name: 'LogInView'})
      })
  }

  return { signup, login, token, isLogin, logout }
}, { persist: true })
