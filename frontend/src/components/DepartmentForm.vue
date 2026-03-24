<template>
  <transition name="modal">
    <div class="modal-mask" v-if="visible">
      <div class="modal-wrapper">
        <div class="modal-container">
          <div class="modal-header">
            <h3>{{ editing ? 'Редактирование подразделения' : 'Добавление подразделения' }}</h3>
            <button class="modal-close" @click="$emit('cancel')">&times;</button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="$emit('submit', form)">
              <div class="mb-3">
                <label class="form-label">Название</label>
                <input class="form-control" v-model="form.title" required />
              </div>
              <div class="mb-3">
                <label class="form-label">Код</label>
                <input class="form-control" v-model="form.code" required />
              </div>
              <div class="mb-3">
                <label class="form-label">Руководитель</label>
                <input class="form-control" v-model="form.head" required />
              </div>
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
  props: { visible: Boolean, initialData: Object },
  emits: ['submit', 'cancel'],
  data() { return { form: { title: '', code: '', head: '' } } },
  computed: { editing() { return !!this.initialData } },
  watch: {
    initialData: {
      immediate: true,
      handler(v) { this.form = v ? { ...v } : { title: '', code: '', head: '' } }
    }
  }
}
</script>
