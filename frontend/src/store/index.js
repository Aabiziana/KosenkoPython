import { createStore } from 'vuex'
import axios from 'axios'

const api = axios.create({
  baseURL: process.env.VUE_APP_API_BASE_URL || 'http://localhost:5001/api/',
  timeout: 5000
})

export default createStore({
  state: {
    organizations: [],
    departments: [],
    positions: [],
    employees: [],
    orders: [],
    currentOrder: null,
    isLoading: false
  },
  mutations: {
    SET_ORGANIZATIONS(state, organizations) { state.organizations = organizations },
    SET_DEPARTMENTS(state, departments) { state.departments = departments },
    SET_POSITIONS(state, positions) { state.positions = positions },
    SET_EMPLOYEES(state, employees) { state.employees = employees },
    SET_ORDERS(state, orders) { state.orders = orders },
    SET_CURRENT_ORDER(state, order) { state.currentOrder = order },
    SET_LOADING(state, isLoading) { state.isLoading = isLoading }
  },
  actions: {
    async fetchOrganizations({ commit }) {
      commit('SET_LOADING', true)
      try {
        const response = await api.get('/organizations')
        commit('SET_ORGANIZATIONS', response.data)
      } finally { commit('SET_LOADING', false) }
    },
    async addOrganization({ dispatch }, organization) {
      await api.post('/organizations', organization)
      await dispatch('fetchOrganizations')
    },
    async updateOrganization({ dispatch }, organization) {
      await api.put('/organizations', organization)
      await dispatch('fetchOrganizations')
    },
    async deleteOrganization({ dispatch }, id) {
      await api.delete(`/organizations/${id}`)
      await dispatch('fetchOrganizations')
    },

    async fetchPositions({ commit }) {
      commit('SET_LOADING', true)
      try {
        const response = await api.get('/positions')
        commit('SET_POSITIONS', response.data)
      } finally { commit('SET_LOADING', false) }
    },
    async addPosition({ dispatch }, position) {
      await api.post('/positions', position)
      await dispatch('fetchPositions')
    },
    async updatePosition({ dispatch }, position) {
      await api.put('/positions', position)
      await dispatch('fetchPositions')
    },
    async deletePosition({ dispatch }, id) {
      await api.delete(`/positions/${id}`)
      await dispatch('fetchPositions')
    },

    async fetchDepartments({ commit }) {
      commit('SET_LOADING', true)
      try {
        const response = await api.get('/departments')
        commit('SET_DEPARTMENTS', response.data)
      } finally { commit('SET_LOADING', false) }
    },
    async addDepartment({ dispatch }, department) {
      await api.post('/departments', department)
      await dispatch('fetchDepartments')
    },
    async updateDepartment({ dispatch }, department) {
      await api.put('/departments', department)
      await dispatch('fetchDepartments')
    },
    async deleteDepartment({ dispatch }, id) {
      await api.delete(`/departments/${id}`)
      await dispatch('fetchDepartments')
    },

    async fetchEmployees({ commit }) {
      commit('SET_LOADING', true)
      try {
        const response = await api.get('/employees')
        commit('SET_EMPLOYEES', response.data)
      } finally { commit('SET_LOADING', false) }
    },
    async addEmployee({ dispatch }, employee) {
      await api.post('/employees', employee)
      await dispatch('fetchEmployees')
    },
    async updateEmployee({ dispatch }, employee) {
      await api.put('/employees', employee)
      await dispatch('fetchEmployees')
    },
    async deleteEmployee({ dispatch }, id) {
      await api.delete(`/employees/${id}`)
      await dispatch('fetchEmployees')
    },

    async fetchOrders({ commit }) {
      commit('SET_LOADING', true)
      try {
        const response = await api.get('/orders')
        commit('SET_ORDERS', response.data)
      } finally { commit('SET_LOADING', false) }
    },
    async fetchOrderById({ commit }, id) {
      commit('SET_LOADING', true)
      try {
        const response = await api.get(`/orders/${id}`)
        commit('SET_CURRENT_ORDER', response.data)
        return response.data
      } finally { commit('SET_LOADING', false) }
    },
    async addOrder({ dispatch }, order) {
      await api.post('/orders', order)
      await dispatch('fetchOrders')
    },
    async updateOrder({ dispatch }, order) {
      await api.put('/orders', order)
      await dispatch('fetchOrders')
    },
    async deleteOrder({ dispatch }, id) {
      await api.delete(`/orders/${id}`)
      await dispatch('fetchOrders')
    }
  },
  getters: {
    organizations: state => state.organizations,
    departments: state => state.departments,
    positions: state => state.positions,
    employees: state => state.employees,
    orders: state => state.orders,
    currentOrder: state => state.currentOrder,
    isLoading: state => state.isLoading,
    getOrganizationById: state => id => state.organizations.find(v => v._id === id),
    getDepartmentById: state => id => state.departments.find(v => v._id === id),
    getPositionById: state => id => state.positions.find(v => v._id === id),
    getEmployeeById: state => id => state.employees.find(v => v._id === id),
    getOrderById: state => id => state.orders.find(v => v._id === id)
  }
})
