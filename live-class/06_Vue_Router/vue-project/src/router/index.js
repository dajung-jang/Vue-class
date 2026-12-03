import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import MyView from '@/views/MyView.vue'
import UserView from '@/views/UserView.vue'
import UserProfile from '@/components/UserProfile.vue'
import UserPosts from '@/components/UserPosts.vue'
import LoginView from '@/views/Login.vue'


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
      path: '/myview',
      name: 'myview',
      component: MyView,
    },
    {
      path: '/user/:id',
      // 아래 children를 사용하면 name을 지정할 수 없어서 주석 처리함
      // children 에서 name 을 지정 했음
      // name: 'user',
      component: UserView,
      children: [
        {path: '', name:'user', component: UserProfile},
        {path: 'profile', name:'userProfile', component: UserProfile},
        {path: 'posts', name:'userPosts', component: UserPosts},
      ]
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView,
      // 로그인된 상태로 로그인 페이지로 가면 홈 으로 자동 이동
      beforeEnter: (to, from) => {
        const isAuthenticated = true
        if (isAuthenticated) {
          console.log('이미 로그인 상태')
          return { name: 'home' }
        }
      }
    },
  ],
})

// 아직 로그인 안한 상태일 때 다른 페이지 가면 로그인 페이지로 자동 이동
// router.beforeEach((to, from) => {
//   // console.log(to, from)
//   // 현재 사용자가 로그인을 했는지 안했는지 확인
//   const isAuthenticated = false

//   if (!isAuthenticated && to.name !== 'login') {
//     console.log('로그인이 필요합니다.')
//     return { name: 'login' }
//   }
// })


export default router
