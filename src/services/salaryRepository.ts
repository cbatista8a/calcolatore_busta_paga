import type { SalaryItem } from '../types/salary';

/**
 * Repository interface for salary items
 * This abstraction allows easy replacement with a database implementation
 */
export interface ISalaryRepository {
  getAll(): Promise<SalaryItem[]>;
  getById(id: string): Promise<SalaryItem | undefined>;
  getEnabled(): Promise<SalaryItem[]>;
}

/**
 * JSON-based repository implementation
 * Can be easily replaced with a database repository without changing the interface
 */
export class JsonSalaryRepository implements ISalaryRepository {
  private items: SalaryItem[] = [];
  private loaded = false;

  async getAll(): Promise<SalaryItem[]> {
    await this.ensureLoaded();
    return [...this.items];
  }

  async getById(id: string): Promise<SalaryItem | undefined> {
    await this.ensureLoaded();
    return this.items.find(item => item.id === id);
  }

  async getEnabled(): Promise<SalaryItem[]> {
    await this.ensureLoaded();
    return this.items.filter(item => item.enabled).sort((a, b) => a.order - b.order);
  }

  private async ensureLoaded(): Promise<void> {
    if (this.loaded) return;

    try {
      const response = await fetch('/salary-config.json');
      if (!response.ok) {
        throw new Error(`Failed to load configuration: ${response.statusText}`);
      }
      const data = await response.json();
      this.items = data.items || [];
      this.loaded = true;
    } catch (error) {
      console.error('Error loading salary configuration:', error);
      throw error;
    }
  }
}

// Singleton instance
export const salaryRepository = new JsonSalaryRepository();
