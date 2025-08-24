<!-- components/AppModal.vue -->
<script setup>
const props = defineProps({
  title: {
    type: String,
    default: null,
  },
});

const emit = defineEmits(["close"]);

const close = () => emit("close");
</script>

<template>
  <!-- Overlay -->
  <div
    class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
  >
    <div
      class="bg-white rounded-xl shadow-lg w-full max-w-lg relative overflow-hidden"
    >
      <!-- Header -->
      <div class="flex justify-between items-center p-4 border-b">
        <h2 v-if="title" class="text-lg font-bold">{{ title }}</h2>
        <button
          @click="close"
          class="text-gray-500 hover:text-gray-700 text-xl font-bold"
        >
          ×
        </button>
      </div>

      <!-- Body slot -->
      <div class="p-6">
        <slot />
      </div>
    </div>
  </div>
</template>
