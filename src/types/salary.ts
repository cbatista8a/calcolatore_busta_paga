/**
 * Salary Types and Interfaces
 */

export type ItemType = 'addition' | 'deduction';

export type CalculationType = 'percentage' | 'fixed' | 'progressive';

export interface TaxBracket {
  limit: number | null; // null means no upper limit
  rate: number; // percentage rate for this bracket
}

export interface SalaryItem {
  id: string;
  name: string;
  description: string;
  type: ItemType;
  calculationType: CalculationType;
  value: number; // percentage (0-100) or fixed amount
  brackets?: TaxBracket[]; // for progressive calculation
  perDay?: boolean; // for daily calculations
  enabled: boolean;
  order: number;
}

export interface SalaryCalculation {
  itemId: string;
  itemName: string;
  itemDescription: string;
  type: ItemType;
  amount: number;
}

export interface SalaryResult {
  grossAnnualSalary: number;
  additions: SalaryCalculation[];
  deductions: SalaryCalculation[];
  totalAdditions: number;
  totalDeductions: number;
  netAnnualSalary: number;
  netMonthlySalary: number;
}
