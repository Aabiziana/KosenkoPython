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
    async saveOrder() {
      if (!this.editableOrder) return
      await this.updateOrder(this.editableOrder)
      await this.fetchOrderById(this.id)
      this.editableOrder = { ...this.order, _id: this.id }
    },
    printOrder() {
      const html = this.buildPrintOrderHtml()
      const frame = this.$refs.printFrame
      frame.contentDocument.open()
      frame.contentDocument.write(html)
      frame.contentDocument.close()
      setTimeout(() => {
        frame.contentWindow.focus()
        frame.contentWindow.print()
      }, 250)
    },
    buildPrintOrderHtml() {
      const org = this.order.organization || {}
      const employee = this.order.employee || {}

      const fio = this.escapeHtml(`${employee.lastname || ''} ${employee.firstname || ''} ${employee.patronymic || ''}`.trim())
      const orgTitle = this.escapeHtml(org.title || '')
      const orgOkpo = this.escapeHtml(org.OKPO || org.okpo || '')
      const orgHead = this.escapeHtml(org.head || org.director || '')
      const orderNumber = this.escapeHtml(this.order.number || '')
      const orderDate = this.escapeHtml(this.formatPrintDate(this.order.date))
      const personnelNumber = this.escapeHtml(employee.personnel_number || '')
      const oldDepartment = this.escapeHtml(this.order.old_department?.title || '')
      const newDepartment = this.escapeHtml(this.order.new_department?.title || '')
      const oldPosition = this.escapeHtml(this.order.old_position?.title || '')
      const newPosition = this.escapeHtml(this.order.new_position?.title || '')
      const transferDate = this.escapeHtml(this.formatPrintDate(this.order.transfer_date))
      const reason = this.escapeHtml(this.order.reason || '')
      const blankRows = Array.from({ length: 7 }, () => `
                <tr class="blank-row">
                  <td></td><td></td><td></td><td></td><td></td><td></td>
                  <td></td><td></td><td></td><td></td><td></td><td></td>
                </tr>
              `).join('')

      return `
      <html>
        <head>
          <title>Печать приказа (Т-5а)</title>
          <style>
            @page {
              size: A4 landscape;
              margin: 8mm 7mm;
            }

            * {
              box-sizing: border-box;
            }

            body {
              margin: 0;
              color: #000;
              background: #fff;
              font-family: "Times New Roman", Times, serif;
              font-size: 9px;
              line-height: 1.05;
            }

            table {
              width: 100%;
              border-collapse: collapse;
              table-layout: fixed;
            }

            td,
            th {
              border: 1px solid #777;
              padding: 2px 3px;
              text-align: center;
              vertical-align: middle;
              font-weight: normal;
              overflow-wrap: anywhere;
            }

            .form-page {
              width: 100%;
              min-height: 190mm;
              padding-top: 1mm;
            }

            .approval {
              width: 210px;
              margin-left: auto;
              margin-bottom: 5px;
              font-size: 8px;
              font-weight: bold;
              text-align: left;
              line-height: 1.1;
            }

            .code-table {
              margin-top: 1px;
            }

            .code-table td {
              height: 14px;
              padding: 1px 4px;
            }

            .code-table .left {
              text-align: center;
              font-weight: bold;
            }

            .code-table .code-head {
              width: 33%;
              font-weight: bold;
            }

            .code-table .org-name {
              font-size: 8px;
              font-weight: normal;
            }

            .code-table .org-caption {
              display: block;
              margin-top: 1px;
              font-size: 6px;
              font-weight: bold;
            }

            .doc-grid {
              margin-top: 13px;
            }

            .doc-grid td {
              height: 14px;
              padding: 1px 4px;
            }

            .doc-grid .doc-type {
              font-size: 14px;
              font-weight: bold;
              letter-spacing: 0;
            }

            .doc-grid .caption {
              font-size: 8px;
            }

            .main-title {
              margin-top: 4px;
              font-size: 12px;
              font-weight: bold;
              line-height: 1.05;
              text-align: center;
            }

            .section-label {
              margin: 14px 0 7px 34px;
              font-size: 10px;
              font-weight: bold;
            }

            .workers-table th {
              font-size: 8px;
              line-height: 1.08;
              padding: 2px 3px;
              font-weight: bold;
            }

            .workers-table .subhead th,
            .workers-table .numbers th {
              font-size: 7px;
              padding: 1px 2px;
            }

            .workers-table .numbers th {
              height: 12px;
              font-weight: normal;
            }

            .workers-table td {
              height: 14px;
              font-size: 8px;
              padding: 2px 3px;
            }

            .workers-table .data-row td {
              height: 24px;
            }

            .workers-table .blank-row td {
              height: 14px;
            }

            .signature-table {
              margin-top: 19px;
            }

            .signature-table td {
              height: 28px;
              font-size: 8px;
            }

            .signature-table .leader {
              width: 17%;
              text-align: left;
              vertical-align: top;
              font-size: 10px;
              font-weight: bold;
            }

            .signature-table .caption-row td {
              height: 10px;
              border-top: 0;
              font-size: 6px;
              font-weight: bold;
            }

            .no-border {
              border: 0;
            }
          </style>
        </head>
        <body>
          <div class="form-page">
            <div class="approval">
              Унифицированная форма № Т-5а<br>
              Утверждена Постановлением Госкомстата России<br>
              от 05.01.2004 № 1
            </div>

            <table class="code-table">
              <colgroup>
                <col style="width: 67%;">
                <col style="width: 33%;">
              </colgroup>
              <tr>
                <td></td>
                <td class="code-head">Код</td>
              </tr>
              <tr>
                <td class="left">Форма по ОКУД</td>
                <td>0301018</td>
              </tr>
              <tr>
                <td class="left">
                  <span class="org-name">${orgTitle}</span>
                  <span class="org-caption">(наименование организации)</span>
                </td>
                <td>${orgOkpo}</td>
              </tr>
            </table>

            <table class="doc-grid">
              <colgroup>
                <col style="width: 34%;">
                <col style="width: 32%;">
                <col style="width: 34%;">
              </colgroup>
              <tr>
                <td></td>
                <td class="caption">Номер документа</td>
                <td class="caption">Дата составления</td>
              </tr>
              <tr>
                <td class="doc-type">ПРИКАЗ</td>
                <td>${orderNumber}</td>
                <td>${orderDate}</td>
              </tr>
            </table>

            <div class="main-title">
              (распоряжение)<br>
              о переводе работников на другую работу
            </div>

            <div class="section-label">Перевести на другую работу:</div>

            <table class="workers-table">
              <colgroup>
                <col style="width: 8.5%;">
                <col style="width: 8%;">
                <col style="width: 8.5%;">
                <col style="width: 8.5%;">
                <col style="width: 8.5%;">
                <col style="width: 8.5%;">
                <col style="width: 8.5%;">
                <col style="width: 8.5%;">
                <col style="width: 8%;">
                <col style="width: 11%;">
                <col style="width: 8.5%;">
                <col style="width: 5%;">
              </colgroup>
              <thead>
                <tr>
                  <th rowspan="2">Фамилия, имя,<br>отчество</th>
                  <th rowspan="2">Табельный номер</th>
                  <th colspan="2">Структурное подразделение</th>
                  <th colspan="2">Должность (специальность, профессия), разряд, класс (категория) квалификации</th>
                  <th colspan="2">Тарифная ставка (оклад), надбавка, руб.</th>
                  <th rowspan="2">Вид перевода<br>(постоянно,<br>временно)</th>
                  <th rowspan="2">Основание: изменение к трудовому договору; или другой документ</th>
                  <th colspan="2">С приказом (распоряжением) работник ознакомлен. Личная подпись. Дата</th>
                </tr>
                <tr class="subhead">
                  <th>прежнее</th>
                  <th>новое</th>
                  <th>прежняя</th>
                  <th>новая</th>
                  <th>прежняя</th>
                  <th>новая</th>
                  <th>с</th>
                  <th>номер</th>
                </tr>
                <tr class="numbers">
                  <th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th>
                  <th>7</th><th>8</th><th>9</th><th>10</th><th>11</th><th>12</th>
                </tr>
              </thead>
              <tbody>
                <tr class="data-row">
                  <td>${fio}</td>
                  <td>${personnelNumber}</td>
                  <td>${oldDepartment}</td>
                  <td>${newDepartment}</td>
                  <td>${oldPosition}</td>
                  <td>${newPosition}</td>
                  <td></td>
                  <td></td>
                  <td>постоянно</td>
                  <td>${reason}${transferDate ? `<br>с ${transferDate}` : ''}</td>
                  <td></td>
                  <td></td>
                </tr>
                ${blankRows}
              </tbody>
            </table>

            <table class="signature-table">
              <colgroup>
                <col style="width: 17%;">
                <col style="width: 17%;">
                <col style="width: 17%;">
                <col style="width: 16%;">
                <col style="width: 16.5%;">
                <col style="width: 16.5%;">
              </colgroup>
              <tr>
                <td class="leader">Руководитель<br>организации</td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td>${orgHead}</td>
              </tr>
              <tr class="caption-row">
                <td class="no-border"></td>
                <td>(должность)</td>
                <td class="no-border"></td>
                <td>(личная подпись)</td>
                <td class="no-border"></td>
                <td>(расшифровка подписи)</td>
              </tr>
            </table>
          </div>
        </body>
      </html>`
    },
    escapeHtml(value) {
      return String(value ?? '').replace(/[&<>"']/g, (char) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[char]))
    },
    formatPrintDate(value) {
      if (!value) return ''
      const match = String(value).match(/^(\d{4})-(\d{2})-(\d{2})/)
      if (match) return `${match[3]}.${match[2]}.${match[1]}`
      return value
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
