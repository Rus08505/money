import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { FinanceState, Operation } from './types';

// Простой генератор id
const generateId = () => Math.random().toString(36).slice(2, 11);

export const useFinanceStore = create<FinanceState>()(
  persist(
    (set, get) => ({
      balance: 0,
      operations: [],
      savings: [],

      addOperation: (opData) => {
        const op: Operation = {
          ...opData,
          id: generateId(),
          date: opData.date ?? new Date().toISOString(),
        };

        set((state) => {
          let balance = state.balance;
          const savings = [...state.savings];

          switch (op.type) {
            case 'INCOME':
              balance += op.amount;
              break;
            case 'EXPENSE':
              balance -= op.amount;
              break;
            case 'TO_SAVING':
              balance -= op.amount;
              if (op.savingId) {
                const idx = savings.findIndex((s) => s.id === op.savingId);
                if (idx !== -1) {
                  savings[idx] = {
                    ...savings[idx],
                    balance: savings[idx].balance + op.amount,
                  };
                }
              }
              break;
            case 'FROM_SAVING':
              balance += op.amount;
              if (op.savingId) {
                const idx = savings.findIndex((s) => s.id === op.savingId);
                if (idx !== -1) {
                  const current = savings[idx].balance;
                  savings[idx] = {
                    ...savings[idx],
                    balance: Math.max(0, current - op.amount),
                  };
                }
              }
              break;
          }

          return {
            ...state,
            balance,
            operations: [op, ...state.operations],
            savings,
          };
        });
      },

      addSaving: (savingData) => {
        const newSaving = {
          id: generateId(),
          name: savingData.name,
          target: savingData.target,
          balance: 0,
        };
        set((state) => ({
          ...state,
          savings: [...state.savings, newSaving],
        }));
      },

      updateSavingBalance: (id, amount) => {
        set((state) => ({
          ...state,
          savings: state.savings.map((s) =>
            s.id === id ? { ...s, balance: s.balance + amount } : s
          ),
        }));
      },

      deleteSaving: (id) => {
        set((state) => {
          const savings = state.savings.filter((s) => s.id !== id);
          const operations = state.operations.filter(
            (op) => op.savingId !== id
          );
          return {
            ...state,
            savings,
            operations,
          };
        });
      },

      clearOperations: () => {
        set((state) => ({
          ...state,
          operations: [],
        }));
      },
    }),
    {
      name: 'finance-storage-v2',
    }
  )
);
