<template>
  <div class="modal-mask" v-if="visible">
    <div class="modal-wrapper">
      <div class="modal-container">
        <div class="modal-header">
          <h3>{{ editing ? 'Редактирование приказа (Т-5а)' : 'Добавление приказа (Т-5а)' }}</h3>
          <button class="modal-close" @click="$emit('cancel')">&times;</button>
        </div>
        <div class="modal-body">
          <form @submit.prevent="handleSubmit">
            <!-- Шапка -->
            <input class="form-control mb-2" v-model="form.number" placeholder="Номер приказа" required />
            <input type="date" class="form-control mb-2" v-model="form.date" required />
            <select class="form-select mb-2" v-model="form.organization" required>
              <option value="" disabled>Организация</option>
              <option v-for="org in organizations" :key="org._id" :value="org._id">
                {{ org.title }}
              </option>
            </select>

            <!-- Основная информация -->
            <select class="form-select mb-2" v-model="form.employee" required @change="handleEmployeeChange">
              <option value="" disabled>Сотрудник</option>
              <option v-for="employee in employees" :key="employee._id" :value="employee._id">
                {{ employee.lastname }} {{ employee.firstname }} {{ employee.patronymic }}
              </option>
            </select>

            <input class="form-control mb-2" v-model="form.personnel_number" placeholder="Табельный номер" disabled />
            <input class="form-control mb-2" v-model="form.old_position_title" placeholder="Старая должность" disabled />

            <!-- Данные о перемещении -->
            <select class="form-select mb-2" v-model="form.new_position" required>
              <option value="" disabled>Новая должность</option>
              <option v-for="position in positions" :key="position._id" :value="position._id">
                {{ position.title }}
              </option>
            </select>

            <input class="form-control mb-2" v-model="form.old_department_title" placeholder="Старое подразделение" disabled />

            <select class="form-select mb-2" v-model="form.new_department" required>
              <option value="" disabled>Новое подразделение</option>
              <option v-for="department in departments" :key="department._id" :value="department._id">
                {{ department.title }}
              </option>
            </select>

            <!-- Дата перемещения -->
            <input type="date" class="form-control mb-2" v-model="form.transfer_date" required />

            <!-- Основание -->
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
  props: {
    visible: Boolean,
    initialData: Object,
    organizations: Array,
    employees: Array,
    positions: Array,
    departments: Array
  },
  emits: ['submit', 'cancel'],
  data() {
    return {
      form: {
        number: '',
        date: '',
        organization: '',
        employee: '',

        personnel_number: '',
        old_position: '',
        old_position_title: '',
        new_position: '',
        old_department: '',
        old_department_title: '',
        new_department: '',

        transfer_date: '',
        reason: ''
      }
    }
  },
  computed: {
    editing() {
      return !!this.initialData
    }
  },
  watch: {
    initialData: {
      immediate: true,
      handler(v) {
        const idOr = (val) => (val?._id ? val._id : val || '')
        if (!v) {
          this.form = {
            number: '',
            date: '',
            organization: '',
            employee: '',
            personnel_number: '',
            old_position: '',
            old_position_title: '',
            new_position: '',
            old_department: '',
            old_department_title: '',
            new_department: '',
            transfer_date: '',
            reason: ''
          }
          return
        }

        this.form = {
          ...this.form,
          number: v.number || '',
          date: v.date || '',
          organization: idOr(v.organization),
          employee: idOr(v.employee),
          personnel_number: v.employee?.personnel_number || '',
          old_position: idOr(v.old_position),
          old_position_title: v.old_position?.title || '',
          new_position: idOr(v.new_position),
          old_department: idOr(v.old_department),
          old_department_title: v.old_department?.title || '',
          new_department: idOr(v.new_department),
          transfer_date: v.transfer_date || v.effective_date || '',
          reason: v.reason || ''
        }
      }
    }
  },
  methods: {
    handleEmployeeChange() {
      const emp = this.employees.find(e => e._id === this.form.employee) || null
      if (!emp) return

      this.form.personnel_number = emp.personnel_number || ''

      const oldPosId = emp.position?._id || emp.position || ''
      const oldDeptId = emp.department?._id || emp.department || ''
      this.form.old_position = oldPosId
      this.form.old_position_title = emp.position?.title || ''
      this.form.old_department = oldDeptId
      this.form.old_department_title = emp.department?.title || ''

      // По умолчанию "новые" = "старые", чтобы пользователь мог сразу редактировать только при необходимости.
      if (!this.form.new_position) this.form.new_position = oldPosId
      if (!this.form.new_department) this.form.new_department = oldDeptId
    },
    handleSubmit() {
      const payload = {
        ...(this.editing ? { _id: this.initialData._id } : {}),
        number: this.form.number,
        date: this.form.date,
        organization: this.form.organization,
        employee: this.form.employee,
        old_position: this.form.old_position,
        new_position: this.form.new_position,
        old_department: this.form.old_department,
        new_department: this.form.new_department,
        transfer_date: this.form.transfer_date,
        reason: this.form.reason
      }
      this.$emit('submit', payload)
    }
  }
}
</script>
