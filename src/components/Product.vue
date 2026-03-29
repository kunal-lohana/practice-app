<template>
  <td>{{ props.users.name }}</td>
  <td>{{ props.users.email }}</td>
  <td>{{ props.users.phone }}</td>
  <td>{{ props.users.username }}</td>

</template>

<script setup lang="ts">
// import { RouterLink } from 'vue-router'
import type { User } from '../models/common'

interface Props {
  users: User
}

const props = defineProps<Props>()
</script>


<style lang="css" scoped>
table,
th,
td {
  border: 1px solid black;
  text-align: center;
  margin-left: auto;
  margin-right: auto;
}

th {
  background-color: aqua;
}

th,
td {
  padding: 8px;
}

table {
  border-collapse: collapse;
}

tr:nth-child(even) {
  background-color: #f2f2f2;
}

.add-user {
  display: flex;
  justify-content: center;
  place-items: center;
  margin-top: 20px;

  .button {
    font-size: bold;
    border: 1px solid black;
    padding: 8px 4px;
  }
}
</style>