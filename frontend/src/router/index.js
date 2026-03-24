import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import OrdersView from '../views/OrdersView.vue'
import OrderDetailView from '../views/OrderDetailView.vue'
import OrganizationsView from '../views/OrganizationsView.vue'
import DepartmentsView from '../views/DepartmentsView.vue'
import PositionsView from '../views/PositionsView.vue'
import EmployeesView from '../views/EmployeesView.vue'

// Определение маршрутов приложения
const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/orders',
    name: 'orders',
    component: OrdersView
  },
  {
    path: '/orders/:id',
    name: 'order-detail',
    component: OrderDetailView,
    props: true
  },
  {
    path: '/organizations',
    name: 'organizations',
    component: OrganizationsView
  },
  {
    path: '/departments',
    name: 'departments',
    component: DepartmentsView
  },
  {
    path: '/positions',
    name: 'positions',
    component: PositionsView
  },
  {
    path: '/employees',
    name: 'employees',
    component: EmployeesView
  },
  // Редирект для несуществующих путей
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

// Создание роутера с историей браузера
const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router