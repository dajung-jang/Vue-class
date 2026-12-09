import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

export const useAccountStore = defineStore('account', () => {
 
  // ------------ state 영역 ---------------
  const API_URL = 'http://127.0.0.1:8000'
  const token = ref(null)
  const router = useRouter()

  // ------------ action 영역 ---------------
  
  // 회원가입 함수
  const signUp = function (payload) {
    const username = payload.username
    const password1 = payload.password1
    const password2 = payload.password2

    axios({
      method: 'post',
      url: `${API_URL}/accounts/signup/`,
      data: {
        username : username,
        password1: password1,
        password2: password2,
      }
    })
      .then((res) => {
        console.log('회원가입 완료')
        // 회원가입하고 바로 로그인 될 수 있게
        const password = password1
        logIn({ username, password })
      })
      .catch(err => console.log(err))
  }

  // 로그인 함수
  const logIn = function (payload) {
    const { username, password } = payload

    axios({
      method: 'post',
      url: `${API_URL}/accounts/login/`,
      data: {
        username, password
      },
    })
      .then(res => {
        console.log('로그인 되었습니다.')
        console.log(res)
        token.value = res.data.key
        router.push({ name: 'ArticleView' })
      })
      .catch(err => console.log(err))
  }


  // 로그아웃 함수


  // ------------ getter 영역 ---------------
  // isLogin -> 라우터에서 로그인 여부 확인
  const isLogin = computed(() => {
    // 로그인 되어있으면 ture, 안되어있으면 false
    return token.value ? true : false
  })


  return { token, signUp, logIn, isLogin, }
}, { persist: true })