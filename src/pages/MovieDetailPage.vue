<template>
  <div class="container mx-auto p-6">
    <div v-if="movie" class="flex flex-col md:flex-row gap-6">
      <img :src="movie.image" :alt="movie.name" class="w-96 rounded-lg shadow" />
      <div>
        <h2 class="text-4xl font-bold mb-4">{{ movie.name }}</h2>
        <MovieStarRating :rating="movie.rating" read-only class="mb-4" />
        <div class="flex gap-2 mb-2">
          <span
            v-for="genre in movie.genres"
            :key="`${movie.id}-${genre}`"
            class="px-2 py-1 bg-purple-600 text-white rounded"
          >
            {{ genre }}
          </span>
        </div>
        <p class="text-lg">{{ movie.description }}</p>
        <router-link to="/" class="mt-4 inline-block text-blue-600 hover:underline">← Back to Home</router-link>
      </div>
    </div>
    <div v-else class="text-center text-xl mt-20">
      Movie not found. <router-link to="/">Go Home</router-link>
    </div>
  </div>
</template>

<script setup>
import { computed, watch } from "vue";
import { useRoute } from "vue-router";
import { items } from "../movies.json";

const route = useRoute();
const movieId = ref(Number(route.params.id));

watch(
  () => route.params.id,
  (newId) => {
    movieId.value = Number(newId);
  }
);

const movie = computed(() => {
  return items.find(m => m.id === movieId.value) || null;
});
</script>
