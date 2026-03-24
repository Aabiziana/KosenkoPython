<template>
  <table class="table table-striped table-bordered">
    <thead>
      <tr>
        <th>ФИО</th>
        <th>Должность</th>
        <th>Подразделение</th>
        <th>Дата приема</th>
        <th>Таб. номер</th>
        <th>Действия</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="employee in employees" :key="employee._id">
        <td>{{ employee.lastname }} {{ employee.firstname }} {{ employee.patronymic }}</td>
        <td>{{ employee.position?.title || '-' }}</td>
        <td>{{ employee.department?.title || '-' }}</td>
        <td>{{ fmt(employee.hire_date) }}</td>
        <td>{{ employee.personnel_number }}</td>
        <td>
          <button class="btn btn-sm btn-warning me-2" @click="$emit('edit', employee)">Редактировать</button>
          <button class="btn btn-sm btn-danger" @click="$emit('delete', employee._id)">Удалить</button>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script>
export default {
  props: { employees: { type: Array, required: true } },
  methods: { fmt(v) { return v ? new Date(v).toLocaleDateString() : '' } }
}
</script>
