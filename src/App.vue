<script setup lang="ts">
import { ref, onMounted } from 'vue';
import SalaryInput from './components/SalaryInput.vue';
import SalaryBreakdown from './components/SalaryBreakdown.vue';
import SalaryResultDisplay from './components/SalaryResultDisplay.vue';
import { salaryRepository } from './services/salaryRepository';
import { salaryCalculator } from './services/salaryCalculator';
import type { SalaryItem, SalaryResult } from './types/salary';

const salaryItems = ref<SalaryItem[]>([]);
const calculationResult = ref<SalaryResult | null>(null);
const isLoading = ref(true);
const error = ref<string | null>(null);

onMounted(async () => {
  try {
    salaryItems.value = await salaryRepository.getEnabled();
    isLoading.value = false;
  } catch (err) {
    error.value = 'Failed to load salary configuration';
    isLoading.value = false;
    console.error(err);
  }
});

const handleCalculate = (grossSalary: number) => {
  try {
    calculationResult.value = salaryCalculator.calculate(grossSalary, salaryItems.value);
    error.value = null;
  } catch (err) {
    error.value = 'Error calculating salary';
    console.error(err);
  }
};
</script>

<template>
  <div class="min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-indigo-50 p-5 flex content-center">
    <div class="mx-auto">
      <!-- Header -->
      <header class="text-center mb-12">
        <div class="inline-block mb-4">
          <div class="text-5xl mb-2">💰</div>
        </div>
        <h1 class="text-5xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-indigo-600 mb-3">Calcolatore Busta Paga</h1>
        <p class="text-gray-600 text-lg">Calcola il tuo stipendio netto annuale e mensile</p>
      </header>

      <!-- Loading State -->
      <div v-if="isLoading" class="text-center py-16">
        <div class="inline-block animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-600"></div>
        <p class="mt-6 text-gray-600 text-lg font-medium">Caricamento configurazione...</p>
      </div>

      <!-- Error State -->
      <div v-else-if="error" class="bg-red-50 border-2 border-red-400 text-red-800 px-6 py-4 rounded-xl mb-6 shadow-md">
        <div class="flex items-center">
          <svg class="w-6 h-6 mr-3" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/>
          </svg>
          <span class="font-semibold">{{ error }}</span>
        </div>
      </div>

      <!-- Main Content -->
      <div v-else class="space-y-6">
        <!-- Salary Input Component -->
        <SalaryInput @calculate="handleCalculate" />

        <!-- Results Section -->
        <div v-if="calculationResult" class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <!-- Salary Breakdown Component -->
          <SalaryBreakdown
            :additions="calculationResult.additions"
            :deductions="calculationResult.deductions"
          />

          <!-- Salary Result Display Component -->
          <SalaryResultDisplay :result="calculationResult" />
        </div>

        <!-- Placeholder when no calculation -->
        <div v-else class="bg-white rounded-xl shadow-lg p-16 text-center text-gray-500 border border-gray-100">
          <svg
            class="mx-auto h-20 w-20 text-gray-300 mb-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="1.5"
              d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
            />
          </svg>
          <p class="text-xl font-medium text-gray-600">Inserisci la tua retribuzione annua lorda per vedere il calcolo</p>
          <p class="text-sm text-gray-400 mt-2">I risultati appariranno qui dopo aver inviato il modulo</p>
        </div>
      </div>

      <!-- Footer -->
      <footer class="mt-16 text-center">
        <p class="text-gray-400 text-sm">ℹ️ Tutti i calcoli sono stime basate su aliquote fiscali e detrazioni configurate</p>
      </footer>
    </div>
  </div>
</template>
