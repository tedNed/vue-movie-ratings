<template>
  <div class="container mx-auto p-6">
    <div class="flex justify-between items-center mb-4">
      <h2 class="text-xl font-semibold">All Movies</h2>
      <button @click="openForm" class="px-4 py-2 bg-yellow-500 rounded">
        Add Movie
      </button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <MovieItem
        v-for="movie in movies"
        :key="movie.id"
        :movie="movie"
        @edit="editMovie"
        @remove="removeMovie"
        @update:rating="updateRating"
      />
    </div>

    <AppModal
      :show="showMovieForm"
      :title="currentMovie?.id ? 'Edit Movie' : 'Add Movie'"
      @close="hideForm"
    >
      <MovieForm
        v-if="showMovieForm"
        :modelValue="currentMovie"
        @update:modelValue="saveMovie"
        @cancel="hideForm"
      />
    </AppModal>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import MovieItem from "../components/MovieItem.vue";
import AppModal from "../components/AppModal.vue";
import { defineAsyncComponent } from "vue";
import { items } from "../movies.json";

const MovieForm = defineAsyncComponent(
  () => import("../components/MovieForm.vue"),
);

const movies = ref(items);
const currentMovie = ref(null);
const showMovieForm = ref(false);

function openForm() {
  currentMovie.value = null;
  showMovieForm.value = true;
}
function hideForm() {
  showMovieForm.value = false;
  currentMovie.value = null;
}

function editMovie(id) {
  const movie = movies.value.find((m) => m.id === id);
  if (movie) currentMovie.value = { ...movie };
  showMovieForm.value = true;
}
function removeMovie(id) {
  movies.value = movies.value.filter((m) => m.id !== id);
}
function updateRating({ id, rating }) {
  const movie = movies.value.find((m) => m.id === id);
  if (movie) movie.rating = rating;
}
function saveMovie(data) {
  const idx = movies.value.findIndex((m) => m.id === data.id);
  if (idx !== -1) {
    data.rating = movies.value[idx].rating;
    movies.value[idx] = { ...data };
  } else {
    movies.value.push({ ...data, id: Date.now() });
  }
  hideForm();
}
</script>
