<!-- components/MovieForm.vue -->
<script setup>
import { reactive, watch } from "vue";

const props = defineProps({
  modelValue: {
    type: Object,
    default: () => ({
      name: "",
      description: "",
      image: "",
      genres: [],
      inTheaters: false,
      rating: 0,
    }),
  },
  availableGenres: {
    type: Array,
    required: true,
  },
});

const emit = defineEmits(["update:modelValue", "cancel"]);

const form = reactive({ ...props.modelValue });

watch(
  () => props.modelValue,
  (newVal) => {
    Object.assign(form, newVal);
  },
  { deep: true }
);

// erreurs du formulaire
const errors = reactive({
  name: "",
  genres: "",
});

const validateForm = () => {
  let valid = true;
  errors.name = form.name ? "" : "Name is required.";
  errors.genres = form.genres.length ? "" : "Select at least one genre.";
  if (errors.name || errors.genres) valid = false;
  return valid;
};

const save = () => {
  if (!validateForm()) return;
  emit("update:modelValue", { ...form });
};

const cancel = () => {
  emit("cancel");
};
</script>

<template>
  <div class="bg-white rounded-xl shadow-md p-6 mb-6 max-w-lg mx-auto">
    <h2 class="text-lg font-bold mb-4">
      {{ form.id ? "Edit Movie" : "Add a New Movie" }}
    </h2>

    <form @submit.prevent="save" class="space-y-4">
      <!-- Name -->
      <div>
        <label class="block font-semibold">Name *</label>
        <input
          v-model="form.name"
          type="text"
          class="w-full border rounded p-2"
        />
        <p v-if="errors.name" class="text-red-500 text-sm">
          {{ errors.name }}
        </p>
      </div>

      <!-- Description -->
      <div>
        <label class="block font-semibold">Description</label>
        <textarea
          v-model="form.description"
          rows="3"
          class="w-full border rounded p-2"
        ></textarea>
      </div>

      <!-- Image -->
      <div>
        <label class="block font-semibold">Image URL</label>
        <input
          v-model="form.image"
          type="text"
          class="w-full border rounded p-2"
        />
      </div>

      <!-- Genres -->
      <div>
        <label class="block font-semibold">Genres *</label>
        <select
          v-model="form.genres"
          multiple
          class="w-full border rounded p-2"
        >
          <option
            v-for="genre in availableGenres"
            :key="genre"
            :value="genre"
          >
            {{ genre }}
          </option>
        </select>
        <p v-if="errors.genres" class="text-red-500 text-sm">
          {{ errors.genres }}
        </p>
      </div>

      <!-- In Theaters -->
      <div class="flex items-center gap-2">
        <input v-model="form.inTheaters" type="checkbox" id="inTheaters" />
        <label for="inTheaters">In theaters</label>
      </div>

      <!-- Boutons -->
      <div class="flex justify-end gap-2">
        <button
          type="button"
          @click="cancel"
          class="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded"
        >
          Cancel
        </button>
        <button
          type="submit"
          class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
        >
          {{ form.id ? "Update" : "Save" }}
        </button>
      </div>
    </form>
  </div>
</template>
