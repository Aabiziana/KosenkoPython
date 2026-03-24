<template>
  <div v-if="order">
    <div class="d-flex justify-content-between mb-3">
      <h2>Приказ № {{ order.number }}</h2>
      <div>
        <button class="btn btn-success me-2" @click="saveOrder">Сохранить</button>
        <button class="btn btn-warning me-2" @click="printOrder">Печать</button>
        <router-link to="/orders" class="btn btn-secondary">Назад</router-link>
      </div>
    </div>

    <OrderForm :visible="true" :initial-data="editableOrder" :organizations="organizations" :employees="employees"
      :positions="positions" :departments="departments" @submit="setEditedOrder" @cancel="noop" />

    <iframe ref="printFrame" style="display:none;"></iframe>
  </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex'
import OrderForm from '@/components/OrderForm.vue'

export default {
  components: { OrderForm },
  props: { id: { type: String, required: true } },
  data() { return { editableOrder: null } },
  computed: {
    ...mapGetters(['currentOrder', 'organizations', 'employees', 'positions', 'departments']),
    order() { return this.currentOrder }
  },
  methods: {
    ...mapActions(['fetchOrderById', 'updateOrder', 'fetchOrganizations', 'fetchEmployees', 'fetchPositions', 'fetchDepartments']),
    noop() {},
    setEditedOrder(order) { this.editableOrder = { ...order, _id: this.id } },
    async saveOrder() { if (this.editableOrder) await this.updateOrder(this.editableOrder) },
    printOrder() {
      const employee = this.order.employee || {}
      const html = `
      <html><head><title>Печать приказа</title></head><body style="font-family:Arial;padding:24px;">
      <div style="text-align:center;">
        <h2>ПРИКАЗ № ${this.order.number}</h2>
        <h3>о перемещении работника</h3>
      </div>
      <p>Дата: ${this.order.date}</p>
      <p>1. Переместить:</p>
      <p>- Сотрудника: ${employee.lastname || ''} ${employee.firstname || ''} ${employee.patronymic || ''}</p>
      <p>- С должности: ${this.order.old_position?.title || ''}</p>
      <p>- На должность: ${this.order.new_position?.title || ''}</p>
      <p>- Из подразделения: ${this.order.old_department?.title || ''}</p>
      <p>- В подразделение: ${this.order.new_department?.title || ''}</p>
      <p>2. Основание: ${this.order.reason || ''}</p>
      <p style="margin-top:40px;">Руководитель: _________________</p>
      </body></html>`
      const frame = this.$refs.printFrame
      frame.contentDocument.open()
      frame.contentDocument.write(html)
      frame.contentDocument.close()
      setTimeout(() => frame.contentWindow.print(), 250)
    }
  },
  async created() {
    await Promise.all([
      this.fetchOrganizations(),
      this.fetchEmployees(),
      this.fetchPositions(),
      this.fetchDepartments(),
      this.fetchOrderById(this.id)
    ])
    this.editableOrder = { ...this.order, _id: this.id }
  }
}
</script>
