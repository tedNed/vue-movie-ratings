<template>
  <div class="flex items-center gap-1">
    <button
      v-for="n in 5"
      :key="n"
      type="button"
      @click="updateRating(n)"
      :disabled="readOnly"
      class="focus:outline-none"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        :class="n <= rating ? 'text-yellow-400' : 'text-gray-300'"
        class="w-6 h-6"
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.286 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.176 0l-3.37 2.448c-.784.57-1.838-.197-1.539-1.118l1.285-3.957a1 1 0 00-.364-1.118L2.034 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z"/>
      </svg>
    </button>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from "vue";

const props = defineProps({
  rating: { type: Number, default: 0 }, // note actuelle
  readOnly: { type: Boolean, default: false } // si true, les étoiles ne sont pas cliquables
});

const emit = defineEmits(["update:rating"]);

function updateRating(value) {
  emit("update:rating", value);
}
</script>

<style scoped>
button {
  background: none;
  border: none;
  cursor: pointer;
}
button:disabled {
  cursor: default;
}
</style>
