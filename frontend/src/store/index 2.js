import { createStore } from 'vuex'
import axios from 'axios'

const isDevelopment = process.env.NODE_ENV === 'development'

// Создание экземпляра axios для API запросов
const api = axios.create({
  baseURL: process.env.VUE_APP_API_BASE_URL || "http://localhost:5000/api/",
  timeout: 5001
})

export default createStore({
  state: {
    organizations: [],    // Список организаций
    proxies: [],         // Список доверенностей
    items: [],           // Список товаров
    positions: [],       // Список должностей
    individuals: [],     // Список физических лиц
    isLoading: false,    // Флаг загрузки
    currentProxy: null   // Текущая доверенность для просмотра
  },
  mutations: {
    // Мутации для обновления состояния
    SET_ORGANIZATIONS(state, organizations) {
      state.organizations = organizations
    },
    SET_ITEMS(state, items) {
      state.items = items
    },
    SET_POSITIONS(state, positions) {
      state.positions = positions
    },
    SET_INDIVIDUALS(state, individuals) {
      state.individuals = individuals
    },
    SET_PROXIES(state, proxies) {
      state.proxies = proxies
    },
    SET_CURRENT_PROXY(state, proxy) {
      state.currentProxy = proxy
    },
    SET_LOADING(state, isLoading) {
      state.isLoading = isLoading
    }
  },
  actions: {
    // ========== Действия для работы с товарами ==========
    async fetchItems({ commit }) {
      commit('SET_LOADING', true)
      try {
        const response = await api.get('/items')
        commit('SET_ITEMS', response.data)
      } catch (error) {
        console.error('Error fetching items:', error)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },

    async addItem({ commit, dispatch }, item) {
      commit('SET_LOADING', true)
      try {
        await api.post('/items', { title: item.title })
        await dispatch('fetchItems')
      } catch (error) {
        console.error('Error adding item:', error)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },

    async updateItem({ commit, dispatch }, { _id, ...item }) {
      commit('SET_LOADING', true)
      try {
        await api.put('/items', { _id, title: item.title })
        await dispatch('fetchItems')
      } catch (error) {
        console.error('Error updating item:', error)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },

    async deleteItem({ commit, dispatch }, id) {
      commit('SET_LOADING', true)
      try {
        await api.delete(`/items/${id}`)
        await dispatch('fetchItems')
      } catch (error) {
        console.error('Error deleting item:', error)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },

    // ========== Действия для работы с должностями ==========
    async fetchPositions({ commit }) {
      commit('SET_LOADING', true)
      try {
        const response = await api.get('/positions')
        commit('SET_POSITIONS', response.data)
      } catch (error) {
        console.error('Error fetching positions:', error)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },

    async addPosition({ commit, dispatch }, position) {
      commit('SET_LOADING', true)
      try {
        await api.post('/positions', { title: position.title })
        await dispatch('fetchPositions')
      } catch (error) {
        console.error('Error adding position:', error)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },

    async updatePosition({ commit, dispatch }, { _id, ...position }) {
      commit('SET_LOADING', true)
      try {
        await api.put('/positions', { _id, title: position.title })
        await dispatch('fetchPositions')
      } catch (error) {
        console.error('Error updating position:', error)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },

    async deletePosition({ commit, dispatch }, id) {
      commit('SET_LOADING', true)
      try {
        await api.delete(`/positions/${id}`)
        await dispatch('fetchPositions')
      } catch (error) {
        console.error('Error deleting position:', error)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },

    // ========== Действия для работы с организациями ==========
    async fetchOrganizations({ commit }) {
      commit('SET_LOADING', true)
      try {
        const response = await api.get('/organizations')
        commit('SET_ORGANIZATIONS', response.data)
      } catch (error) {
        console.error('Error fetching organizations:', error)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },

    async addOrganization({ commit, dispatch }, organization) {
      commit('SET_LOADING', true)
      try {
        await api.post('/organizations', {
          title: organization.title,
          address: organization.address,
          OKPO: organization.OKPO
        })
        await dispatch('fetchOrganizations')
      } catch (error) {
        console.error('Error adding organization:', error)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },

    async updateOrganization({ commit, dispatch }, { _id, ...organization }) {
      commit('SET_LOADING', true)
      try {
        await api.put('/organizations', {
          _id,
          title: organization.title,
          address: organization.address,
          OKPO: organization.OKPO
        })
        await dispatch('fetchOrganizations')
      } catch (error) {
        console.error('Error updating organization:', error)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },

    async deleteOrganization({ commit, dispatch }, id) {
      commit('SET_LOADING', true)
      try {
        await api.delete(`/organizations/${id}`)
        await dispatch('fetchOrganizations')
      } catch (error) {
        console.error('Error deleting organization:', error)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },

    // ========== Действия для работы с физическими лицами ==========
    async fetchIndividuals({ commit }) {
      commit('SET_LOADING', true)
      try {
        const response = await api.get('/individuals')
        commit('SET_INDIVIDUALS', response.data)
      } catch (error) {
        console.error('Error fetching individuals:', error)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },

    async addIndividual({ commit, dispatch }, individual) {
      commit('SET_LOADING', true)
      try {
        const response = await api.post('/individuals', {
          lastname: individual.lastname,
          firstname: individual.firstname,
          patronymic: individual.patronymic,
          position: individual.position
        })
        await dispatch('fetchIndividuals')
        return response.data
      } catch (error) {
        console.error('Error details:', {
          request: error.config?.data,
          response: error.response?.data
        })
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },

    async updateIndividual({ commit, dispatch }, { _id, ...individual }) {
      commit('SET_LOADING', true)
      try {
        await api.put('/individuals', {
          _id,
          lastname: individual.lastname,
          firstname: individual.firstname,
          patronymic: individual.patronymic,
          position: individual.position
        })
        await dispatch('fetchIndividuals')
      } catch (error) {
        console.error('Error updating individual:', error)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },

    async deleteIndividual({ commit, dispatch }, id) {
      commit('SET_LOADING', true)
      try {
        await api.delete(`/individuals/${id}`)
        await dispatch('fetchIndividuals')
      } catch (error) {
        console.error('Error deleting individual:', error)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },

    // ========== Действия для работы с доверенностями ==========
    async fetchProxies({ commit }) {
      commit('SET_LOADING', true)
      try {
        const response = await api.get('/proxies')
        commit('SET_PROXIES', response.data)
      } catch (error) {
        console.error('Error fetching proxies:', error)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },

    async fetchProxyById({ commit }, id) {
      commit('SET_LOADING', true)
      try {
        const response = await api.get(`/proxies/${id}`)
        const proxy = {
          _id: response.data._id,
          number: response.data.number,
          date: response.data.date,
          organization: response.data.organization?._id || response.data.organization,
          supplier_organization: response.data.supplier_organization?._id || response.data.supplier_organization,
          individual: response.data.individual?._id || response.data.individual,
          period: response.data.period || { from: '', until: '' },
          items: response.data.items || []
        }
        commit('SET_CURRENT_PROXY', proxy)
        return proxy
      } catch (error) {
        console.error('Error fetching proxy by id:', error)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },

    async addProxy({ commit, dispatch }, proxy) {
      commit('SET_LOADING', true)
      try {
        const proxyData = {
          number: proxy.number,
          date: proxy.date,
          organization: proxy.organization,
          supplier_organization: proxy.supplier_organization,
          individual: proxy.individual,
          period: {
            from: proxy.period.from,
            until: proxy.period.until
          },
          items: proxy.items.map(item => ({
            item: item.item,
            count: parseInt(item.count)
          }))
        }

        const response = await api.post('/proxies', proxyData)
        await dispatch('fetchProxies')
        return response.data
      } catch (error) {
        console.error('Error adding proxy:', error)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },

    async updateProxy({ commit, dispatch }, proxy) {
      commit('SET_LOADING', true)
      try {
        const proxyData = {
          _id: proxy._id,
          number: proxy.number,
          date: proxy.date,
          organization: proxy.organization,
          supplier_organization: proxy.supplier_organization,
          individual: proxy.individual,
          period: {
            from: proxy.period.from,
            until: proxy.period.until
          },
          items: proxy.items.map(item => ({
            item: item.item,
            count: parseInt(item.count)
          }))
        }

        await api.put('/proxies', proxyData)
        await dispatch('fetchProxies')
      } catch (error) {
        console.error('Error updating proxy:', error)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },

    async deleteProxy({ commit, dispatch }, id) {
      commit('SET_LOADING', true)
      try {
        await api.delete(`/proxies/${id}`)
        await dispatch('fetchProxies')
      } catch (error) {
        console.error('Error deleting proxy:', error)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    }
  },
  getters: {
    // Геттеры для доступа к данным состояния
    organizations: state => state.organizations,
    individuals: state => state.individuals,
    proxies: state => state.proxies,
    items: state => state.items,
    positions: state => state.positions,
    isLoading: state => state.isLoading,
    currentProxy: state => state.currentProxy,

    // Геттеры для поиска по ID
    getItemById: state => id => state.items.find(item => item._id === id),
    getPositionById: state => id => state.positions.find(pos => pos._id === id),
    getOrganizationById: state => id => state.organizations.find(org => org._id === id),
    getIndividualById: state => id => state.individuals.find(ind => ind._id === id),
    getProxyById: state => id => state.proxies.find(proxy => proxy._id === id)
  }
})