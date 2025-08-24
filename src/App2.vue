<script setup>
import { reactive, ref, computed, defineAsyncComponent } from "vue";
import { items as moviesData } from "./movies.json";
import MovieItem from "./components/MovieItem.vue";

// Import asynchrone
const AppModal = defineAsyncComponent(() => import("./components/AppModal.vue"));
const MovieForm = defineAsyncComponent(() => import("./components/MovieForm.vue"));

const movies = reactive(moviesData);

const availableGenres = [
  "Action",
  "Drama",
  "Comedy",
  "Horror",
  "Sci-Fi",
  "Romance",
];

const showForm = ref(false);
const isEditing = ref(false);
const editingMovieId = ref(null);

const formMovie = reactive({
  name: "",
  description: "",
  image: "",
  genres: [],
  inTheaters: false,
  rating: 0,
});

// ouvrir ajout
const openForm = () => {
  Object.assign(formMovie, {
    name: "",
    description: "",
    image: "",
    genres: [],
    inTheaters: false,
    rating: 0,
  });
  isEditing.value = false;
  editingMovieId.value = null;
  showForm.value = true;
};

// ouvrir édition
const editMovie = (id) => {
  const movie = movies.find((m) => m.id === id);
  if (!movie) return;
  Object.assign(formMovie, movie);
  editingMovieId.value = id;
  isEditing.value = true;
  showForm.value = true;
};

// fermer form
const cancelForm = () => {
  showForm.value = false;
};

// sauvegarder
const saveMovie = (movieData) => {
  if (isEditing.value && editingMovieId.value !== null) {
    const index = movies.findIndex((m) => m.id === editingMovieId.value);
    if (index !== -1) {
      movies[index] = { ...movies[index], ...movieData };
    }
  } else {
    movies.push({
      ...movieData,
      id: movies.length + 1,
      image: movieData.image || "https://via.placeholder.com/300x200",
    });
  }
  showForm.value = false;
};

// supprimer
const deleteMovie = (id) => {
  const index = movies.findIndex((m) => m.id === id);
  if (index !== -1) movies.splice(index, 1);
};

// mise à jour rating
const updateRating = ({ id, rating }) => {
  const movie = movies.find((m) => m.id === id);
  if (movie) movie.rating = rating;
};

// reset notes
const resetRatings = () => {
  movies.forEach((m) => (m.rating = 0));
};

// stats
const totalMovies = computed(() => movies.length);
const averageRating = computed(() => {
  if (!movies.length) return 0;
  const sum = movies.reduce((acc, m) => acc + (m.rating || 0), 0);
  return sum / movies.length;
});
</script>

<template>
  <div class="min-h-screen bg-gray-950 p-6">
    <h1 class="text-2xl font-bold mb-6 text-center text-yellow-200">
      Movie Rating App
    </h1>

    <!-- Stats -->
    <div
      class="flex justify-between items-center mb-6 p-4 rounded-lg text-yellow-300 font-semibold"
    >
      <div class="flex gap-6">
        <p>Total Movies: {{ totalMovies }}</p>
        <p>Average Rating: {{ averageRating.toFixed(1) }}</p>
      </div>

      <div class="flex gap-4">
        <button
          @click="resetRatings"
          class="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
        >
          Reset Ratings
        </button>
        <button
          @click="openForm"
          class="bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded"
        >
          Add Movie
        </button>
      </div>
    </div>

    <!-- Modal avec formulaire -->
    <AppModal
      v-if="showForm"
      :title="isEditing ? 'Edit Movie' : 'Add a New Movie'"
      @close="cancelForm"
    >
      <MovieForm
        v-model="formMovie"
        :availableGenres="availableGenres"
        @update:modelValue="saveMovie"
        @cancel="cancelForm"
      />
    </AppModal>

    <!-- Liste des films -->
    <div class="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-5 gap-5">
      <MovieItem
        v-for="movie in movies"
        :key="movie.id"
        :movie="movie"
        @edit="editMovie"
        @remove="deleteMovie"
        @update:rating="updateRating"
      />
    </div>
  </div>
</template>
