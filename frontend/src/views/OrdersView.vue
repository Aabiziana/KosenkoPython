<template>
  <div>
    <h2>Приказы о перемещении</h2>
    <button class="btn btn-primary mb-3" @click="showForm = true">Добавить приказ</button>
    <OrderForm :visible="showForm" :initial-data="editingOrder" :organizations="organizations" :employees="employees"
      :positions="positions" :departments="departments" @submit="handleSubmit" @cancel="resetForm" />
    <OrderTable :orders="orders" @delete="handleDelete" />
  </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex'
import OrderForm from '@/components/OrderForm.vue'
import OrderTable from '@/components/OrderTable.vue'

export default {
  components: { OrderForm, OrderTable },
  data() { return { showForm: false, editingOrder: null } },
  computed: { ...mapGetters(['orders', 'organizations', 'employees', 'positions', 'departments']) },
  methods: {
    ...mapActions(['fetchOrders', 'addOrder', 'deleteOrder', 'fetchOrganizations', 'fetchEmployees', 'fetchPositions', 'fetchDepartments']),
    async handleSubmit(data) { await this.addOrder(data); this.resetForm() },
    async handleDelete(id) { if (confirm('Удалить приказ?')) await this.deleteOrder(id) },
    resetForm() { this.showForm = false; this.editingOrder = null }
  },
  async created() {
    await Promise.all([
      this.fetchOrganizations(),
      this.fetchEmployees(),
      this.fetchPositions(),
      this.fetchDepartments(),
      this.fetchOrders()
    ])
  }
}
</script>
