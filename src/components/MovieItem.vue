<!-- components/MovieItem.vue -->
<script setup>
import { computed } from "vue";
import { StarIcon } from "@heroicons/vue/24/solid";

const props = defineProps({
  movie: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(["edit", "remove", "update:rating"]);

// true si la note n’est pas définie ou <= 0
const notRated = computed(() => !(props.movie.rating > 0));

const updateRating = (n) => {
  emit("update:rating", { id: props.movie.id, rating: n });
};
</script>

<template>
  <div
    class="relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
  >
    <!-- Note -->
    <div class="absolute top-2 right-2 flex items-center justify-center">
      <StarIcon
        class="h-12 w-12"
        :class="notRated ? 'text-gray-500' : 'text-yellow-500'"
      />
      <span class="absolute text-sm font-bold text-black">
        {{ notRated ? "-" : movie.rating }}
      </span>
    </div>

    <!-- Image + Link -->
    <router-link :to="`/${movie.id}`">
      <img
        :src="movie.image"
        :alt="movie.name"
        class="w-full h-90 object-cover cursor-pointer"
      />
    </router-link>

    <!-- Contenu -->
    <div class="p-4">
      <router-link :to="`/${movie.id}`" class="block text-lg font-semibold mb-1 hover:underline">
        {{ movie.name }}
      </router-link>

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
          @click="updateRating(n)"
          :disabled="movie.rating === n"
          class="focus:outline-none disabled:opacity-50"
        >
          <StarIcon
            :class="[
              'h-6 w-6',
              n <= movie.rating ? 'text-yellow-400' : 'text-gray-300',
            ]"
          />
        </button>
      </div>

      <!-- In theaters -->
      <p class="text-xs mb-2">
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

      <!-- Boutons Edit/Delete -->
      <div class="flex justify-end gap-3">
        <button
          @click="emit('edit', movie.id)"
          class="text-blue-600 font-semibold text-sm hover:underline"
        >
          Edit
        </button>
        <button
          @click="emit('remove', movie.id)"
          class="text-red-600 font-semibold text-sm hover:underline"
        >
          Delete
        </button>
      </div>
    </div>
  </div>
</template>
