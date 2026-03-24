<template>
  <table class="table table-striped table-bordered">
    <thead>
      <tr>
        <th>Номер</th>
        <th>Дата</th>
        <th>Организация</th>
        <th>Тип</th>
        <th>Действия</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="order in orders" :key="order._id" @dblclick="$router.push(`/orders/${order._id}`)" style="cursor: pointer;">
        <td>{{ order.number }}</td>
        <td>{{ fmt(order.date) }}</td>
        <td>{{ order.organization?.title || '-' }}</td>
        <td>{{ order.order_type }}</td>
        <td>
          <button class="btn btn-sm btn-warning me-2" @click.stop="$router.push(`/orders/${order._id}`)">Открыть</button>
          <button class="btn btn-sm btn-danger" @click.stop="$emit('delete', order._id)">Удалить</button>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script>
export default {
  props: { orders: { type: Array, required: true } },
  methods: { fmt(v) { return v ? new Date(v).toLocaleDateString() : '' } }
}
</script>
