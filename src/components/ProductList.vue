<template>
  <section>
    <h4>User Data</h4>

    <table v-if="users?.length > 0">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Username</th>
        </tr>
      </thead>
      <tbody>
        <tr 
        v-for="user in users" 
        :key="user.id">
        <Product :users="user" />
      </tr>
      </tbody>
    </table>
  </section>
  <section>

  <div class="add-user">
    <RouterLink to="/addUser" class="button">
      Add User
    </RouterLink>
  </div>
  </section>
</template>

<script async setup lang="ts">
import { ref, defineAsyncComponent } from 'vue';
import type { Users } from '../models/common';
import { RouterLink } from 'vue-router'
const Product = defineAsyncComponent(() =>
  import('./Product.vue')
)


const users = ref<Users>([])

const response = await fetch('https://jsonplaceholder.typicode.com/users')
const data = await response.json()

users.value = data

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