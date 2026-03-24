<template>
  <div>
    <h2>Сотрудники</h2>
    <button class="btn btn-primary mb-3" @click="showForm = true">Добавить сотрудника</button>
    <EmployeeForm :visible="showForm" :initial-data="editingEmployee" :positions="positions" :departments="departments"
      @submit="handleSubmit" @cancel="resetForm" />
    <EmployeeTable :employees="employees" @edit="startEditing" @delete="handleDelete" />
  </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex'
import EmployeeForm from '@/components/EmployeeForm.vue'
import EmployeeTable from '@/components/EmployeeTable.vue'

export default {
  components: { EmployeeForm, EmployeeTable },
  data() { return { showForm: false, editingEmployee: null } },
  computed: { ...mapGetters(['employees', 'positions', 'departments']) },
  methods: {
    ...mapActions(['fetchEmployees', 'addEmployee', 'updateEmployee', 'deleteEmployee', 'fetchPositions', 'fetchDepartments']),
    async handleSubmit(data) {
      if (this.editingEmployee) await this.updateEmployee({ _id: this.editingEmployee._id, ...data })
      else await this.addEmployee(data)
      this.resetForm()
    },
    startEditing(employee) { this.editingEmployee = { ...employee }; this.showForm = true },
    async handleDelete(id) { if (confirm('Удалить сотрудника?')) await this.deleteEmployee(id) },
    resetForm() { this.showForm = false; this.editingEmployee = null }
  },
  async created() {
    await Promise.all([this.fetchEmployees(), this.fetchPositions(), this.fetchDepartments()])
  }
}
</script>
