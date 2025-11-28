<script setup lang="ts">
import type { SalaryCalculation } from '../types/salary';

defineProps<{
  additions: SalaryCalculation[];
  deductions: SalaryCalculation[];
}>();

const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('it-IT', {
    style: 'currency',
    currency: 'EUR'
  }).format(amount);
};
</script>

<template>
  <div class="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
    <h2 class="text-2xl font-bold text-gray-800 mb-6">Dettaglio Busta Paga</h2>

    <!-- Additions Section -->
    <div v-if="additions.length > 0" class="mb-6">
      <h3 class="text-lg font-semibold text-green-700 mb-3 flex items-center">
        <span class="mr-2">+</span> Competenze
      </h3>
      <div class="space-y-2">
        <div
          v-for="item in additions"
          :key="item.itemId"
          class="flex justify-between items-center py-3 px-4 bg-green-50 rounded-lg border border-green-100 hover:bg-green-100 transition-colors"
        >
          <span class="text-gray-700 font-medium" :title="item.itemDescription">{{ item.itemName }}</span>
          <span class="font-bold text-green-700 text-lg">+{{ formatCurrency(item.amount) }}</span>
        </div>
      </div>
    </div>

    <!-- Deductions Section -->
    <div v-if="deductions.length > 0">
      <h3 class="text-lg font-semibold text-red-700 mb-3 flex items-center">
        <span class="mr-2">-</span> Trattenute
      </h3>
      <div class="space-y-2">
        <div
          v-for="item in deductions"
          :key="item.itemId"
          class="flex justify-between items-center py-3 px-4 bg-red-50 rounded-lg border border-red-100 hover:bg-red-100 transition-colors"
        >
          <span class="text-gray-700 font-medium" :title="item.itemDescription">{{ item.itemName }}</span>
          <span class="font-bold text-red-700 text-lg">-{{ formatCurrency(item.amount) }}</span>
        </div>
      </div>
    </div>

    <div v-if="additions.length === 0 && deductions.length === 0" class="text-center text-gray-500 py-4">
      Nessuna voce configurata
    </div>
  </div>
</template>
