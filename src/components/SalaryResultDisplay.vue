<script setup lang="ts">
import type { SalaryResult } from '../types/salary';

defineProps<{
  result: SalaryResult;
}>();

const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('it-IT', {
    style: 'currency',
    currency: 'EUR'
  }).format(amount);
};
</script>

<template>
  <div class="bg-linear-to-br from-blue-600 via-blue-700 to-indigo-700 rounded-xl shadow-xl p-8 text-white border border-blue-500">
    <h2 class="text-2xl font-bold mb-6">Salary Results</h2>

    <div class="space-y-4">
      <!-- Gross Salary -->
      <div class="flex justify-between items-center pb-3 border-b border-blue-400">
        <span class="text-blue-100">Gross Annual Salary</span>
        <span class="text-xl font-semibold">{{ formatCurrency(result.grossAnnualSalary) }}</span>
      </div>

      <!-- Total Additions -->
      <div v-if="result.totalAdditions > 0" class="flex justify-between items-center">
        <span class="text-blue-100">Total Additions</span>
        <span class="text-lg font-semibold text-green-300">+{{ formatCurrency(result.totalAdditions) }}</span>
      </div>

      <!-- Total Deductions -->
      <div v-if="result.totalDeductions > 0" class="flex justify-between items-center pb-3 border-b border-blue-400">
        <span class="text-blue-100">Total Deductions</span>
        <span class="text-lg font-semibold text-red-300">-{{ formatCurrency(result.totalDeductions) }}</span>
      </div>

      <!-- Net Annual Salary -->
      <div class="flex justify-between items-center pt-2">
        <span class="text-xl font-bold">Net Annual Salary</span>
        <span class="text-2xl font-bold">{{ formatCurrency(result.netAnnualSalary) }}</span>
      </div>

      <!-- Net Monthly Salary -->
      <div class="bg-white text-black bg-opacity-10 backdrop-blur-sm rounded-lg p-5 mt-4 border border-white border-opacity-20 shadow-lg">
        <div class="flex justify-between items-center">
          <span class="text-lg font-semibold">Net Monthly Salary</span>
          <span class="text-3xl font-bold">{{ formatCurrency(result.netMonthlySalary) }}</span>
        </div>
        <p class="text-sm text-blue-400 mt-2 opacity-90">💰 This is your estimated monthly take-home pay</p>
      </div>
    </div>
  </div>
</template>
