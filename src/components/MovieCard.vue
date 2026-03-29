<script setup lang="ts">
import type { Movie } from '../models/common';

const props = defineProps<{
  movie: Movie
}>()
</script>

<template>
  <article class="card" :id="props.movie.id" tabindex="0">
    <img
      class="card-picture"
      :src="props.movie.poster_path"
      :alt="`Poster of ${props.movie.original_title}`"
      loading="lazy"
    />

    <section class="content">
      <h3 class="title">{{ props.movie.original_title }}</h3>

      <p class="sub-content">
        <span aria-label="Rating">⭐ {{ props.movie.vote_average }}</span>
        ·
        <span aria-label="Release year">{{ props.movie.release_date }}</span>
      </p>

      <button
        class="btn"
        tabindex="0"
        aria-label="View movie details"
      >
        View Details
      </button>
    </section>
  </article>
</template>
``
<style scoped>
.card {
  background: #decece;
  border-radius: 8px;
  overflow: hidden;
}
.card:focus {
  border: 1px solid rgb(73, 73, 214)
}
.card-picture {
  max-height: 18rem;
}

.content {
  padding: 0.75rem;
}

.btn {
  padding: 0.7rem 3rem;
  background: #1e1ec4;
  color: white;
  border: none;
  font-weight: bold;
}
.btn:focus {
  border: 1px solid black;  
}

.title {
  white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}
.sub-content {
  white-space: nowrap;
}
</style>
