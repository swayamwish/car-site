"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface CompareCar {
  id: string;
  slug: string;
  make: string;
  model: string;
  year: number;
  price: number;
  photo?: string;
}

interface CompareStore {
  cars: CompareCar[];
  addCar: (car: CompareCar) => void;
  removeCar: (carId: string) => void;
  clearAll: () => void;
  isInCompare: (carId: string) => boolean;
}

export const useCompareStore = create<CompareStore>()(
  persist(
    (set, get) => ({
      cars: [],
      addCar: (car) => {
        const current = get().cars;
        if (current.length >= 3) {
          return; // Max 3 cars
        }
        if (current.find((c) => c.id === car.id)) {
          return; // Already added
        }
        set({ cars: [...current, car] });
      },
      removeCar: (carId) => {
        set({ cars: get().cars.filter((c) => c.id !== carId) });
      },
      clearAll: () => {
        set({ cars: [] });
      },
      isInCompare: (carId) => {
        return get().cars.some((c) => c.id === carId);
      },
    }),
    {
      name: "compare-storage",
      storage: createJSONStorage(() => localStorage),
      skipHydration: false,
    }
  )
);
