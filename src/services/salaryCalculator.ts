import type { SalaryItem, SalaryCalculation, SalaryResult} from '../types/salary';

/**
 * Service for calculating salary based on configured items
 */
export class SalaryCalculatorService {

  /**
   * Calculate net salary from gross annual salary and configured items
   */
  calculate(grossAnnualSalary: number, items: SalaryItem[]): SalaryResult {
    if (grossAnnualSalary < 0) {
      throw new Error('Gross annual salary must be a positive number');
    }

    const additions: SalaryCalculation[] = [];
    const deductions: SalaryCalculation[] = [];

    // Process enabled items in order
    const enabledItems = items.filter(item => item.enabled).sort((a, b) => a.order - b.order);

    for (const item of enabledItems) {
      const amount = this.calculateItemAmount(grossAnnualSalary, item);
      debugger;

      const calculation: SalaryCalculation = {
        itemId: item.id,
        itemName: item.name,
        itemDescription: item.description,
        type: item.type,
        amount: amount
      };

      if (item.type === 'addition') {
        additions.push(calculation);
      } else {
        deductions.push(calculation);
      }
    }

    const totalAdditions = additions.reduce((sum, calc) => sum + calc.amount, 0);
    const totalDeductions = deductions.reduce((sum, calc) => sum + calc.amount, 0);
    const netAnnualSalary = grossAnnualSalary + totalAdditions - totalDeductions;
    const netMonthlySalary = netAnnualSalary / 12;

    return {
      grossAnnualSalary,
      additions,
      deductions,
      totalAdditions: totalAdditions,
      totalDeductions: totalDeductions,
      netAnnualSalary: netAnnualSalary,
      netMonthlySalary: netMonthlySalary
    };
  }

  /**
   * Calculate the amount for a specific salary item
   */
  private calculateItemAmount(baseSalary: number, item: SalaryItem): number {
    switch (item.calculationType) {
      case 'percentage':
        return (baseSalary * item.value) / 100;

      case 'fixed':
        // If perDay is true, multiply by working days (assume 220 days/year)
        return item.perDay ? item.value * 220 : item.value;

      case 'progressive':
        return this.calculateProgressiveTax(baseSalary, item.brackets || []);

      default:
        return item.value;
    }
  }

  /**
   * Calculate progressive tax using tax brackets
   * Example: For 30,000€ salary with brackets [15k@23%, 28k@25%, 50k@35%, ∞@43%]
   * - First 15,000€ taxed at 23%
   * - Next 13,000€ (28k-15k) taxed at 25%
   * - Next 2,000€ (30k-28k) taxed at 35%
   */
  private calculateProgressiveTax(salary: number, brackets: Array<{limit: number | null, rate: number}>): number {
    if (!brackets || brackets.length === 0) {
      return 0;
    }

    let totalTax = 0;
    let previousLimit = 0;

    for (const bracket of brackets) {
      const currentLimit = bracket.limit ?? salary; // null means no upper limit
      const taxableInBracket = Math.min(salary, currentLimit) - previousLimit;

      if (taxableInBracket > 0) {
        totalTax += (taxableInBracket * bracket.rate) / 100;
      }

      // If we've reached the salary amount, stop
      if (bracket.limit === null || salary <= bracket.limit) {
        break;
      }

      previousLimit = currentLimit;
    }

    return totalTax;
  }
}

// Singleton instance
export const salaryCalculator = new SalaryCalculatorService();
