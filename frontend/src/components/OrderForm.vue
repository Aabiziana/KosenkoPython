<template>
  <div class="modal-mask" v-if="visible">
    <div class="modal-wrapper">
      <div class="modal-container">
        <div class="modal-header">
          <h3>{{ editing ? 'Редактирование приказа' : 'Добавление приказа' }}</h3>
          <button class="modal-close" @click="$emit('cancel')">&times;</button>
        </div>
        <div class="modal-body">
          <form @submit.prevent="$emit('submit', form)">
            <input class="form-control mb-2" v-model="form.number" placeholder="Номер приказа" required />
            <input type="date" class="form-control mb-2" v-model="form.date" required />
            <select class="form-select mb-2" v-model="form.organization" required>
              <option value="" disabled>Организация</option>
              <option v-for="org in organizations" :key="org._id" :value="org._id">{{ org.title }}</option>
            </select>
            <select class="form-select mb-2" v-model="form.order_type" required>
              <option value="transfer">transfer</option>
              <option value="relocation">relocation</option>
            </select>
            <select class="form-select mb-2" v-model="form.employee" required>
              <option value="" disabled>Сотрудник</option>
              <option v-for="employee in employees" :key="employee._id" :value="employee._id">
                {{ employee.lastname }} {{ employee.firstname }} {{ employee.patronymic }}
              </option>
            </select>
            <select class="form-select mb-2" v-model="form.old_position" required>
              <option value="" disabled>Старая должность</option>
              <option v-for="position in positions" :key="position._id" :value="position._id">{{ position.title }}</option>
            </select>
            <select class="form-select mb-2" v-model="form.new_position" required>
              <option value="" disabled>Новая должность</option>
              <option v-for="position in positions" :key="position._id" :value="position._id">{{ position.title }}</option>
            </select>
            <select class="form-select mb-2" v-model="form.old_department" required>
              <option value="" disabled>Старое подразделение</option>
              <option v-for="department in departments" :key="department._id" :value="department._id">{{ department.title }}</option>
            </select>
            <select class="form-select mb-2" v-model="form.new_department" required>
              <option value="" disabled>Новое подразделение</option>
              <option v-for="department in departments" :key="department._id" :value="department._id">{{ department.title }}</option>
            </select>
            <input type="date" class="form-control mb-2" v-model="form.effective_date" required />
            <textarea class="form-control mb-2" v-model="form.reason" placeholder="Основание" required />
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" @click="$emit('cancel')">Отмена</button>
              <button type="submit" class="btn btn-primary">{{ editing ? 'Обновить' : 'Сохранить' }}</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: { visible: Boolean, initialData: Object, organizations: Array, employees: Array, positions: Array, departments: Array },
  emits: ['submit', 'cancel'],
  data() {
    return {
      form: {
        number: '', date: '', organization: '', order_type: 'transfer', employee: '', old_position: '', new_position: '',
        old_department: '', new_department: '', effective_date: '', reason: ''
      }
    }
  },
  computed: { editing() { return !!this.initialData } },
  watch: {
    initialData: {
      immediate: true,
      handler(v) {
        this.form = v
          ? {
              ...v,
              organization: v.organization?._id || v.organization || '',
              employee: v.employee?._id || v.employee || '',
              old_position: v.old_position?._id || v.old_position || '',
              new_position: v.new_position?._id || v.new_position || '',
              old_department: v.old_department?._id || v.old_department || '',
              new_department: v.new_department?._id || v.new_department || ''
            }
          : {
              number: '', date: '', organization: '', order_type: 'transfer', employee: '', old_position: '', new_position: '',
              old_department: '', new_department: '', effective_date: '', reason: ''
            }
      }
    }
  }
}
</script>
