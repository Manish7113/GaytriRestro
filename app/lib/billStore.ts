import { create } from "zustand";

export interface BillItem {
  category: string;
  item: string;
  price: number;
  quantity: number | string;
  amount: number;
}

export interface Bill {
  id: string;
  to: string;
  mobileNumber: string;
  time: string;
  items: BillItem[];
  parsalCharges: number;
  total: number;
}

interface BillStore {
  bills: Bill[];
  addBill: (bill: Bill) => void;
  addMultipleBills: (bills: Bill[]) => void;
}

export const useBillStore = create<BillStore>((set) => ({
  bills: [
    // {
    //   id: "1",
    //   to: "Manish",
    //   mobileNumber: "9617826422",
    //   time: "03/12/2025, 15:48:48",
    //   items: [
    //     {
    //       item: "Paneer Butter Masala",
    //       price: 160,
    //       quantity: "Full",
    //       parcel: false,
    //       amount: 160,
    //     },
    //     {
    //       item: "Veg Biryani",
    //       price: 120,
    //       quantity: "2",
    //       parcel: false,
    //       amount: 240,
    //     },
    //     {
    //       item: "Jeera Rice",
    //       price: 80,
    //       quantity: "Full",
    //       parcel: true,
    //       amount: 100,
    //     },
    //   ],
    //   total: 500,
    // },
  ],
  addBill: (bill) => set((state) => ({ bills: [...state.bills, bill] })),
  addMultipleBills: (bills) => set(() => ({ bills: [...bills] })),
}));
