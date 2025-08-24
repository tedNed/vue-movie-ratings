<script setup>
import { reactive, ref } from "vue";
import { items as moviesData } from "./movies.json";
import { StarIcon } from "@heroicons/vue/24/solid";

// Liste des films (réactive)
const movies = reactive(moviesData);

// Genres disponibles (à toi de choisir)
const availableGenres = ["Action", "Drama", "Comedy", "Horror", "Sci-Fi", "Romance"];

// Affichage formulaire
const showForm = ref(false);

// Nouveau film temporaire
const newMovie = reactive({
  name: "",
  description: "",
  image: "",
  genres: [],
  inTheaters: false,
  rating: 0,
});

// Erreurs du formulaire
const errors = reactive({
  name: "",
  genres: "",
});

// Ouvrir le formulaire
const openForm = () => {
  resetForm();
  showForm.value = true;
};

// Fermer le formulaire
const cancelForm = () => {
  resetForm();
  showForm.value = false;
};

// Réinitialiser formulaire
const resetForm = () => {
  newMovie.name = "";
  newMovie.description = "";
  newMovie.image = "";
  newMovie.genres = [];
  newMovie.inTheaters = false;
  newMovie.rating = 0;
  errors.name = "";
  errors.genres = "";
};

// Valider formulaire
const validateForm = () => {
  let valid = true;
  errors.name = newMovie.name ? "" : "Name is required.";
  errors.genres = newMovie.genres.length ? "" : "Select at least one genre.";
  if (errors.name || errors.genres) valid = false;
  return valid;
};

// Soumettre formulaire
const addMovie = () => {
  if (!validateForm()) return;

  movies.push({
    id: movies.length + 1,
    name: newMovie.name,
    description: newMovie.description,
    image: newMovie.image || "https://via.placeholder.com/300x200",
    genres: [...newMovie.genres],
    inTheaters: newMovie.inTheaters,
    rating: newMovie.rating,
  });

  cancelForm();
};
</script>

<template>
  <div class="min-h-screen bg-gray-950 p-6 ">
    <h1 class="text-2xl font-bold mb-6 text-center text-yellow-200">
      Movie Rating App
    </h1>

    <!-- Bouton Add Movie -->
    <div class="text-center mb-6">
      <button
        @click="openForm"
        class="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-2 px-4 rounded"
      >
        Add Movie
      </button>
    </div>

    <!-- Formulaire -->
    <div v-if="showForm" class="bg-white rounded-xl shadow-md p-6 mb-6 max-w-lg mx-auto">
      <h2 class="text-lg font-bold mb-4">Add a New Movie</h2>

      <form @submit.prevent="addMovie" class="space-y-4">
        <!-- Name -->
        <div>
          <label class="block font-semibold">Name *</label>
          <input
            v-model="newMovie.name"
            type="text"
            class="w-full border rounded p-2"
          />
          <p v-if="errors.name" class="text-red-500 text-sm">{{ errors.name }}</p>
        </div>

        <!-- Description -->
        <div>
          <label class="block font-semibold">Description</label>
          <textarea
            v-model="newMovie.description"
            rows="3"
            class="w-full border rounded p-2"
          ></textarea>
        </div>

        <!-- Image -->
        <div>
          <label class="block font-semibold">Image URL</label>
          <input
            v-model="newMovie.image"
            type="text"
            class="w-full border rounded p-2"
          />
        </div>

        <!-- Genres -->
        <div>
          <label class="block font-semibold">Genres *</label>
          <select
            v-model="newMovie.genres"
            multiple
            class="w-full border rounded p-2"
          >
            <option v-for="genre in availableGenres" :key="genre" :value="genre">
              {{ genre }}
            </option>
          </select>
          <p v-if="errors.genres" class="text-red-500 text-sm">{{ errors.genres }}</p>
        </div>

        <!-- In Theaters -->
        <div class="flex items-center gap-2">
          <input
            v-model="newMovie.inTheaters"
            type="checkbox"
            id="inTheaters"
          />
          <label for="inTheaters">In theaters</label>
        </div>

        <!-- Boutons -->
        <div class="flex justify-end gap-2">
          <button
            type="button"
            @click="cancelForm"
            class="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded"
          >
            Cancel
          </button>
          <button
            type="submit"
            class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
          >
            Save
          </button>
        </div>
      </form>
    </div>

    <!-- Liste des films -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
      <div
        v-for="movie in movies"
        :key="movie.id"
        class="relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
      >
        <!-- Note -->
        <div class="absolute top-2 right-2 flex items-center justify-center">
          <StarIcon
            class="h-12 w-12"
            :class="movie.rating ? 'text-yellow-500' : 'text-gray-500'"
          />
          <span class="absolute text-sm font-bold text-black">
            {{ movie.rating ? movie.rating : '-' }}
          </span>
        </div>

        <!-- Image -->
        <img
          :src="movie.image"
          :alt="movie.name"
          class="w-full h-90 object-cover"
        />

        <!-- Contenu -->
        <div class="p-4">
          <h2 class="text-lg font-semibold mb-1">{{ movie.name }}</h2>
          <p class="text-gray-600 text-xs mb-2 line-clamp-2">
            {{ movie.description }}
          </p>

          <!-- Genres -->
          <div class="flex gap-1 mb-2 flex-wrap">
            <span
              v-for="(genre, index) in movie.genres"
              :key="index"
              class="text-xs bg-purple-600 text-white rounded px-1"
            >
              {{ genre }}
            </span>
          </div>

          <!-- Étoiles interactives -->
          <div class="flex items-center mb-2 gap-1">
            <button
              v-for="n in 5"
              :key="n"
              @click="movie.rating = n"
              :disabled="movie.rating === n"
              class="focus:outline-none disabled:opacity-50"
            >
              <StarIcon
                :class="[
                  'h-6 w-6',
                  n <= movie.rating ? 'text-yellow-400' : 'text-gray-300'
                ]"
              />
            </button>
          </div>

          <!-- In theaters -->
          <p class="text-xs">
            In theaters:
            <span
              :class="
                movie.inTheaters
                  ? 'text-green-600 font-semibold'
                  : 'text-red-600'
              "
            >
              {{ movie.inTheaters ? "Yes" : "No" }}
            </span>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
