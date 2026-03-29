<template>
  <section aria-labelledby="movie-heading">
    <h2 id="movie-heading">Popular Movies</h2>

    <div v-if="loading" role="status" aria-live="polite">
      Loading movies…
    </div>

    <ul class="movie-grid" v-else>
      <li v-for="movie in movies" :key="movie.id">
        <MovieCard :movie="movie" />
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
import { onBeforeMount, ref } from "vue";
import MovieCard from './MovieCard.vue'
import type { Movie } from "../models/common";
import { useFetch } from "../composables/useFetch";
const loading = ref(false);
const movies = ref<Movie[]>([]);

onBeforeMount(async() => {
  try {
    loading.value = true;
    const response = await useFetch("https://jsonfakery.com/movies/paginated");
    movies.value = response;
    loading.value = false;
  } catch (error) {
    console.warn(error);
    loading.value = false;
  }
  
})
</script>



<style scoped>
.movie-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 1rem;
  list-style: none;
  padding: 0;
}
</style>
