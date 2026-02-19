import Home from '@/pages/Home.vue'
import About from '@/pages/About.vue'
import NotFound from '@/pages/NotFound.vue'
import mockRoutes from '@/router/mock-routes'

/** @type {import('vue-router').RouterOptions['routes']} */
export const routes = [
  { path: '/', 
    meta: {auth: true},
    component: () => import('@/pages/app/Base.vue'),
    redirect: '/app' 
    //component: Home, meta: { title: 'Home' } 
  },
  {
    path: '/about',
    meta: { title: 'About' },
    component: About,
    // example of route level code-splitting
    // this generates a separate chunk (About.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    // component: () => import('./views/About.vue')
  },
  {
    path: '/races/view/:id/:step?/:sub?',
    meta: {auth: true},
    redirect: (to) => {
      // Check if hash contains #tid-{team}-{stop}, redirect to checklist page
      if (to.hash && to.hash.indexOf('#tid-') > -1) {
        const ids = to.hash.substring(1).split('-');
        if (ids.length >= 3 && ids[2] !== undefined) {
          const teamId = ids[1];
          const stopId = ids[2];
          return `/app/checklist/${to.params.id}/${stopId}/${teamId}`;
        }
      }
      // Otherwise redirect to /app/view with same params and preserve hash
      const path = `/app/view/${to.params.id}${to.params.step ? '/' + to.params.step : ''}${to.params.sub ? '/' + to.params.sub : ''}`;
      return { path, hash: to.hash };
    }
  },
  {
    path: '/app/checklist/:raceId/:stopId/:teamId',
    meta: {auth: true},
    component: () => import('@/pages/app/StopTeamChecklist.vue'),
  },
  {
    path: '/app',
    meta: {auth: true},
    component: () => import('@/pages/app/Base.vue'),
    children: [
      {path: '', component: () => import('@/pages/app/Dashboard.vue')},
      {path: 'view/:id/:step?/:sub?', component: () => import('@/pages/app/View.vue')},
      {path: 'pars/:id?', component: () => import('@/pages/app/Pars.vue')},
      {path: 'verify/:id/:tid/:sid', component: () => import('@/pages/vapp/Verify.vue')}
      
    ]
  },
  {
    path: '/vapp',
    component: () => import('@/pages/app/Base.vue'),
    children: [
      {path: 'verify/:id/:tid/:sid', component: () => import('@/pages/vapp/Verify.vue')}
      
    ]
  },
  {path: '/mocks',
    component: () => import('@/pages/mocks/Base.vue'),
    children: mockRoutes
  },
  {path: '/login', component: () => import('@/pages/Login.vue')},
  {path: '/logout', component: () => import('@/pages/Logout.vue')},
  { path: '/:path(.*)', component: NotFound },
];

