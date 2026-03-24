<template>
  <transition name="modal">
    <div class="modal-mask" v-if="visible">
      <div class="modal-wrapper">
        <div class="modal-container">
          <div class="modal-header">
            <h3>{{ editing ? 'Редактирование сотрудника' : 'Добавление сотрудника' }}</h3>
            <button class="modal-close" @click="$emit('cancel')">&times;</button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="$emit('submit', form)">
              <div class="mb-2"><input class="form-control" v-model="form.lastname" placeholder="Фамилия" required /></div>
              <div class="mb-2"><input class="form-control" v-model="form.firstname" placeholder="Имя" required /></div>
              <div class="mb-2"><input class="form-control" v-model="form.patronymic" placeholder="Отчество" required /></div>
              <div class="mb-2">
                <select class="form-select" v-model="form.position" required>
                  <option value="" disabled>Должность</option>
                  <option v-for="position in positions" :key="position._id" :value="position._id">{{ position.title }}</option>
                </select>
              </div>
              <div class="mb-2">
                <select class="form-select" v-model="form.department" required>
                  <option value="" disabled>Подразделение</option>
                  <option v-for="department in departments" :key="department._id" :value="department._id">{{ department.title }}</option>
                </select>
              </div>
              <div class="mb-2"><input type="date" class="form-control" v-model="form.hire_date" required /></div>
              <div class="mb-2"><input class="form-control" v-model="form.personnel_number" placeholder="Табельный номер" required /></div>
              <div class="modal-footer">
                <button type="button" class="btn btn-secondary" @click="$emit('cancel')">Отмена</button>
                <button type="submit" class="btn btn-primary">{{ editing ? 'Обновить' : 'Сохранить' }}</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
export default {
  props: { visible: Boolean, initialData: Object, positions: Array, departments: Array },
  emits: ['submit', 'cancel'],
  data() {
    return { form: { lastname: '', firstname: '', patronymic: '', position: '', department: '', hire_date: '', personnel_number: '' } }
  },
  computed: { editing() { return !!this.initialData } },
  watch: {
    initialData: {
      immediate: true,
      handler(v) {
        this.form = v
          ? {
              ...v,
              position: v.position?._id || v.position || '',
              department: v.department?._id || v.department || ''
            }
          : { lastname: '', firstname: '', patronymic: '', position: '', department: '', hire_date: '', personnel_number: '' }
      }
    }
  }
}
</script>
