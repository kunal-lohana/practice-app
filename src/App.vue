<template>
  <header>
    <h3>Welcome to Kforever world</h3>
  </header>
  <main class="wrapper">
    <aside>
      <div class="router-link">
        <div v-for="list in routerList" :key="list.name">
          <RouterLink :to="list.link">
            {{ list.name }}
          </RouterLink>
        </div>
      </div>
    </aside>
    <main>
      <section>
        <div class="container1">
          <router-view/>
        </div>
      </section>
    </main>
  </main>
  <footer></footer>
</template>

<script setup lang="ts">
import { ref } from "vue";
// import { RouterLink, RouterView } from "vue-router";
const routerList = ref([
  {
    name: 'Cart', link: "/"
  }, {
    name: 'Product List', link: "/Products"
  }, {
    name: 'Store Use', link: "/store-use"
  }, {
    name: 'Infinite Scroll', link: "/infinteScroll"
  }, {
    name: 'Arrange Grid', link: "/add-grid"
  }, {
    name: 'Add Product', link: "/add-product"
  }, {
    name: 'Custom Directive', link: "/custom-directive"
  }, {
    name: 'Select Question', link: "/select"
  }, {
    name: 'Nested Radio', link: "/nested-radio"
  }, {
    name: 'Nested Checkbox', link: "/nested-checkbox"
  }, {
    name: 'Set Cookie', link: "/set-cookie"
  }, {
    name: 'MultiSelect', link: "/multi-select"
  },
  {
    name: 'Slots Usage', link: "/slots"
  },
  {
    name: 'CRUD Usage', link: "/crud"
  },
  {
    name: 'Movie List', link: '/movie-list'
  },
  // {
  //   name: 'NotFound', link: '/:pathMatch(.*)*'
  // }
]);
</script>


<style scoped>
.wrapper {
  display: grid;
  grid-template-columns: 1fr 4fr;
  padding: 8px;
}

.router-link {
  display: flex;
  flex-wrap: wrap;
  column-gap: 20px;
  flex-direction: column;
}

.container {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  margin: 24px;
  padding: 24px;
  width: -webkit-fill-available;
  background-color: rgb(180, 176, 176);
}
.router-link-active, .router-link-exact-active {
  color:  red;

}
</style>
