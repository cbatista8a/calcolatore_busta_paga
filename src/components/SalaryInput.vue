<script setup lang="ts">
import { ref } from 'vue';

const emit = defineEmits<{
  calculate: [salary: number]
}>();

const salaryInput = ref<string>('');
const rawValue = ref<number>(0);

const handleSubmit = () => {
  if (rawValue.value > 0) {
    emit('calculate', rawValue.value);
  }
};

const formatInput = () => {
  // Remove all non-digit characters to get the raw number
  const value = salaryInput.value.replace(/[^\d]/g, '');
  if (value) {
    const numericValue = parseFloat(value);
    rawValue.value = numericValue;
    // Format with Italian locale
    salaryInput.value = numericValue.toLocaleString('it-IT', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    });
  }
};

const handleInput = (event: Event) => {
  const input = event.target as HTMLInputElement;
  // Keep only digits while typing
  const cleaned = input.value.replace(/[^\d]/g, '');
  if (cleaned) {
    rawValue.value = parseFloat(cleaned);
  }
};
</script>

<template>
  <div class="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
    <h2 class="text-2xl font-bold text-gray-800 mb-6">Retribuzione Annua Lorda (RAL)</h2>
    <form @submit.prevent="handleSubmit" class="space-y-4">
      <div>
        <label for="salary" class="block text-sm font-medium text-gray-700 mb-2">
          Inserisci la tua retribuzione annua lorda in euro
        </label>
        <input
          id="salary"
          v-model="salaryInput"
          type="text"
          @input="handleInput"
          @blur="formatInput"
          placeholder="e.g., 50000"
          class="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
        />
      </div>
      <button
        type="submit"
        class="w-full bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 ease-in-out transform hover:scale-[1.02] active:scale-[0.98]"
      >
        Calcola Stipendio Netto
      </button>
    </form>
  </div>
</template>
