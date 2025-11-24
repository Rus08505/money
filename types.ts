export type OperationType = 'INCOME' | 'EXPENSE' | 'TO_SAVING' | 'FROM_SAVING';

export interface Operation {
  id: string;
  date: string; // ISO string
  type: OperationType;
  amount: number;
  category?: string; // For expenses e.g., "Еда"
  source?: string; // For income e.g., "Зарплата"
  savingId?: string; // Linked saving goal ID
  comment?: string;
}

export interface Saving {
  id: string;
  name: string; // e.g., "Телефон"
  target: number; // Goal amount
  balance: number; // Current accumulated
}

export interface FinanceState {
  balance: number; // Free money
  operations: Operation[];
  savings: Saving[];
  
  // Actions
  addOperation: (op: Omit<Operation, 'id'>) => void;
  addSaving: (saving: Omit<Saving, 'id' | 'balance'>) => void;
  updateSavingBalance: (id: string, amount: number) => void;
  deleteSaving: (id: string) => void;
  clearOperations: () => void;
}
