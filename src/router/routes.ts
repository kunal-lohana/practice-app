import { createRouter, createWebHashHistory } from "vue-router";
import type { RouteRecordRaw } from "vue-router";

const routes: RouteRecordRaw[] = [
  { path: '/', name: 'Cart', component: () => import('../components/Cart.vue') },
  { path: '/Products', name: 'Product', component: () => import("../components/Products.vue") },
  { path: '/cart', component: () => import('../components/Cart.vue') },
  { path: '/add-user', component: () => import('../components/AddUser.vue') },
  { path: '/storeUse', component: () => import('../components/StoreUse.vue') },
  { path: '/infinteScroll', component: () => import('../components/InfiniteScroll.vue') },
  { path: '/add-product', component: () => import('../components/AddProduct.vue') },
  { path: '/add-grid', component: () => import('../components/ArrangeGrid.vue') },
  { path: '/custom-directive', component: () => import('../components/CustomDirective.vue') },
  { path: '/nested-checkbox', component: () => import('../components/NestedCheckbox.vue') },
  { path: '/nested-radio', component: () => import('../components/NestedRadio.vue') },
  { path: '/select', component: () => import('../components/Select.vue') },
  { path: '/multi-select', component: () => import('../components/MultiSelect.vue') },
  { path: '/set-cookie', component: () => import('../components/SetCookie.vue') },
  { path: '/slots', component: () => import('../components/slots/parent.vue') },
  { path: '/crud', component: () => import('../components/CrudProduct.vue') },
  { path: '/movie-list', component: () => import('../components/MovieList.vue') },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('../components/NotFound.vue')
  }
]

export const router = createRouter({
  routes,
  history: createWebHashHistory()
})