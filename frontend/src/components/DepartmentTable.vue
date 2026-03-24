<template>
  <table class="table table-striped table-bordered">
    <thead>
      <tr>
        <th>Название</th>
        <th>Код</th>
        <th>Руководитель</th>
        <th>Действия</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="department in departments" :key="department._id">
        <td>{{ department.title }}</td>
        <td>{{ department.code }}</td>
        <td>{{ department.head }}</td>
        <td>
          <button class="btn btn-sm btn-warning me-2" @click="$emit('edit', department)">Редактировать</button>
          <button class="btn btn-sm btn-danger" @click="$emit('delete', department._id)">Удалить</button>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script>
export default {
  props: { departments: { type: Array, required: true } }
}
</script>
