<template>
  <div>
    <h2>Подразделения</h2>
    <button class="btn btn-primary mb-3" @click="showForm = true">Добавить подразделение</button>
    <DepartmentForm :visible="showForm" :initial-data="editingDepartment" @submit="handleSubmit" @cancel="resetForm" />
    <DepartmentTable :departments="departments" @edit="startEditing" @delete="handleDelete" />
  </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex'
import DepartmentForm from '@/components/DepartmentForm.vue'
import DepartmentTable from '@/components/DepartmentTable.vue'

export default {
  components: { DepartmentForm, DepartmentTable },
  data() { return { showForm: false, editingDepartment: null } },
  computed: { ...mapGetters(['departments']) },
  methods: {
    ...mapActions(['fetchDepartments', 'addDepartment', 'updateDepartment', 'deleteDepartment']),
    async handleSubmit(data) {
      if (this.editingDepartment) await this.updateDepartment({ _id: this.editingDepartment._id, ...data })
      else await this.addDepartment(data)
      this.resetForm()
    },
    startEditing(department) { this.editingDepartment = { ...department }; this.showForm = true },
    async handleDelete(id) { if (confirm('Удалить подразделение?')) await this.deleteDepartment(id) },
    resetForm() { this.showForm = false; this.editingDepartment = null }
  },
  created() { this.fetchDepartments() }
}
</script>
