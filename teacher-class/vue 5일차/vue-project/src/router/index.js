import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import UserView from '@/views/UserView.vue'
import LoginView from '@/views/LoginView.vue'
import UserHome from '@/components/UserHome.vue'
import UserProfile from '@/components/UserProfile.vue'
import UserPosts from '@/components/UserPosts.vue'

// 로그인 상태가 true
const isAuthenticated = true


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },
    {
      path: '/user/:id', // url
      component: UserView,  // components 디렉토리 X / views 디렉토리 O
      // beforeEnter : 라우트 가드
      // from 페이지에서 to 페이지로 이동
      beforeEnter: (to, from) => {
        // console.log(from)
        // console.log(to)
      },
      // components 디렉토리 (자식이 셋)
      children: [
        {path: '', name: 'user', component: UserHome},
        {path: 'post', name: 'user-posts', component: UserPosts},
        {path: 'profile', name: 'user-profile', component: UserProfile},
      ]
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView, // views 디렉토리
      // 로그인을 했는데 또 로그인을 시도
      // from -> to
      beforeEnter: (to, from) => {
        if (isAuthenticated === true) {
          alert('이미 로그인 되어있습니다.')
          // 이미 로그인 되어있으면 홈 페이지로 이동
          return { name: 'home' }
        }
      }
    },
  ],
})

export default router
