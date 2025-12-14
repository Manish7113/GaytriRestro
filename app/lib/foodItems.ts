export interface FoodItem {
  id: number;
  name: string;
  price: number;
  categoryId: string;
}

// Global constant list of food items
export const FOOD_ITEMS: FoodItem[] = [
  // -------- ROTI (300) --------
  { id: 1, name: "Tawa Roti", price: 10, categoryId: "300" },
  { id: 2, name: "Butter Roti", price: 12, categoryId: "300" },
  { id: 3, name: "Makki Roti", price: 60, categoryId: "300" },
  { id: 4, name: "Bajra Roti", price: 50, categoryId: "300" },

  // -------- PARATHA (400) --------
  { id: 5, name: "Plain Paratha", price: 50, categoryId: "400" },
  { id: 6, name: "Lachha Paratha", price: 60, categoryId: "400" },
  { id: 7, name: "Aloo Paratha", price: 60, categoryId: "400" },
  { id: 8, name: "Onion Paratha", price: 65, categoryId: "400" },
  { id: 9, name: "Gobi Paratha", price: 70, categoryId: "400" },
  { id: 10, name: "Mix Paratha", price: 75, categoryId: "400" },
  { id: 11, name: "Paneer Paratha", price: 110, categoryId: "400" },
  { id: 12, name: "Methi Paratha", price: 90, categoryId: "400" },
  { id: 13, name: "Sev Paratha", price: 60, categoryId: "400" },

  // -------- RICE (500) --------
  { id: 14, name: "Plain Rice", price: 100, categoryId: "500" },
  { id: 15, name: "Jeera Rice", price: 130, categoryId: "500" },
  { id: 16, name: "Masala Rice", price: 130, categoryId: "500" },
  { id: 17, name: "Pulao Rice", price: 140, categoryId: "500" },
  { id: 18, name: "Paneer Pulao", price: 180, categoryId: "500" },
  { id: 19, name: "Matar Pulao", price: 160, categoryId: "500" },

  // -------- CHINESE (600) --------
  { id: 20, name: "Chilli Paneer", price: 190, categoryId: "600" },
  { id: 21, name: "Manchurian", price: 110, categoryId: "600" },
  { id: 22, name: "Noodles", price: 140, categoryId: "600" },
  { id: 23, name: "Maggie Veg", price: 160, categoryId: "600" },
  { id: 24, name: "Maggie Plain", price: 80, categoryId: "600" },

  // -------- SOUTH INDIAN (700) --------
  { id: 25, name: "Masala Dosa", price: 100, categoryId: "700" },
  { id: 26, name: "Paneer Dosa", price: 120, categoryId: "700" },
  { id: 27, name: "Cheese Dosa", price: 130, categoryId: "700" },
  { id: 28, name: "Paper Dosa", price: 80, categoryId: "700" },
  { id: 29, name: "Idli Sambar", price: 100, categoryId: "700" },
  { id: 30, name: "Pongal", price: 140, categoryId: "700" },
  { id: 31, name: "Chole Bhature", price: 160, categoryId: "700" },
  { id: 32, name: "Uttapam", price: 120, categoryId: "700" },
  { id: 33, name: "Appe", price: 65, categoryId: "700" },
  { id: 34, name: "Aloo Bada", price: 20, categoryId: "700" },
  { id: 35, name: "Mirchi Bada", price: 35, categoryId: "700" },
  { id: 36, name: "Bread Pakoda", price: 20, categoryId: "700" },
  { id: 37, name: "Paneer Pakoda", price: 60, categoryId: "700" },
  { id: 38, name: "Aloo Sandwich", price: 30, categoryId: "700" },
  { id: 39, name: "Vegetable Sandwich", price: 80, categoryId: "700" },
  { id: 40, name: "Besan Chilla", price: 60, categoryId: "700" },
  { id: 41, name: "Dahi Vada", price: 60, categoryId: "700" },
  { id: 42, name: "Moong Bhajiya", price: 60, categoryId: "700" },
  { id: 43, name: "Palak Bhajiya", price: 60, categoryId: "700" },

  // -------- FARYALI (800) --------
  { id: 44, name: "Sabudana Khichdi", price: 60, categoryId: "800" },
  { id: 45, name: "Sabudana Tikki", price: 80, categoryId: "800" },
  { id: 46, name: "Mothan", price: 60, categoryId: "800" },
  { id: 47, name: "Aloo Finger", price: 60, categoryId: "800" },
  { id: 48, name: "Faryali Puri Sabzi", price: 160, categoryId: "800" },
  { id: 49, name: "Ginger Tea", price: 15, categoryId: "800" },
  { id: 50, name: "Masala Tea", price: 10, categoryId: "800" },
  { id: 51, name: "Coffee", price: 20, categoryId: "800" },
  { id: 52, name: "Milk", price: 15, categoryId: "800" },

  // -------- SABZI (100) --------
  { id: 53, name: "Paneer Masala", price: 210, categoryId: "100" },
  { id: 54, name: "Kadhai Paneer", price: 220, categoryId: "100" },
  { id: 55, name: "Matar Paneer", price: 190, categoryId: "100" },
  { id: 56, name: "Shahi Paneer", price: 200, categoryId: "100" },
  { id: 57, name: "Paneer Handi", price: 200, categoryId: "100" },
  { id: 58, name: "Paneer Chole", price: 180, categoryId: "100" },
  { id: 59, name: "Palak Paneer", price: 160, categoryId: "100" },
  { id: 60, name: "Paneer Bhurji", price: 250, categoryId: "100" },
  { id: 61, name: "Kajoo Curry", price: 250, categoryId: "100" },
  { id: 62, name: "Aloo Chole", price: 160, categoryId: "100" },
  { id: 63, name: "Aloo Gobi", price: 130, categoryId: "100" },
  { id: 64, name: "Aloo Matar", price: 120, categoryId: "100" },
  { id: 65, name: "Aloo Tomato", price: 150, categoryId: "100" },
  { id: 66, name: "Aloo Palak", price: 120, categoryId: "100" },
  { id: 67, name: "Aloo Methi", price: 180, categoryId: "100" },
  { id: 68, name: "Jeera Aloo", price: 140, categoryId: "100" },
  { id: 69, name: "Aloo Masala", price: 120, categoryId: "100" },
  { id: 70, name: "Chole Masala", price: 140, categoryId: "100" },
  { id: 71, name: "Chana Masala", price: 120, categoryId: "100" },
  { id: 72, name: "Mix Veg", price: 190, categoryId: "100" },
  { id: 73, name: "Besan Gatta", price: 160, categoryId: "100" },
  { id: 74, name: "Bhindi Masala", price: 180, categoryId: "100" },
  { id: 75, name: "Bhindi Fry", price: 190, categoryId: "100" },
  { id: 76, name: "Bhindi Gravy", price: 170, categoryId: "100" },
  { id: 77, name: "Sev Tomato", price: 140, categoryId: "100" },
  { id: 78, name: "Sev Bhaji", price: 140, categoryId: "100" },
  { id: 79, name: "Kadhi", price: 90, categoryId: "100" },
  { id: 80, name: "Kadhi Pakoda", price: 160, categoryId: "100" },
  { id: 81, name: "Matar Masala", price: 200, categoryId: "100" },
  { id: 82, name: "Baingan Bharta", price: 170, categoryId: "100" },
  { id: 83, name: "Papad Sabzi", price: 200, categoryId: "100" },
  { id: 84, name: "Tomato Sabzi", price: 150, categoryId: "100" },
  { id: 85, name: "Kofta", price: 180, categoryId: "100" },
  { id: 86, name: "Malai Kofta", price: 220, categoryId: "100" },
  { id: 87, name: "Bharwa Bhindi", price: 200, categoryId: "100" },
  { id: 88, name: "Onion Sabzi", price: 180, categoryId: "100" },
  { id: 89, name: "Dal Tadka", price: 150, categoryId: "100" },
  { id: 90, name: "Dal Fry", price: 140, categoryId: "100" },
  { id: 91, name: "Dal Jeera", price: 110, categoryId: "100" },
  { id: 92, name: "Sangri Sabzi", price: 250, categoryId: "100" },

  // -------- RAYTA (200) --------
  { id: 93, name: "Boondi Raita", price: 80, categoryId: "200" },
  { id: 94, name: "Veg Raita", price: 80, categoryId: "200" },
  { id: 95, name: "Kheera Raita", price: 60, categoryId: "200" },
  { id: 96, name: "Onion Raita", price: 50, categoryId: "200" },
  { id: 97, name: "Plain Raita", price: 50, categoryId: "200" },
  { id: 98, name: "Masala Chaas", price: 25, categoryId: "200" },
  { id: 99, name: "Chaas", price: 20, categoryId: "200" },
  { id: 100, name: "Curd", price: 25, categoryId: "200" },

  // -------- PAPAD / SALAD (900) --------
  { id: 101, name: "Masala Papad", price: 50, categoryId: "900" },
  { id: 102, name: "Plain Papad", price: 30, categoryId: "900" },
  { id: 103, name: "Green Salad", price: 60, categoryId: "900" },
];

export const FOOD_CATEGORIES: { name: string; id: string }[] = [
  {
    name: "Select Category",
    id: "",
  },
  {
    name: "Sabzi",
    id: "100",
  },
  {
    name: "Rayta",
    id: "200",
  },
  {
    name: "Roti",
    id: "300",
  },
  {
    name: "Parath",
    id: "400",
  },
  {
    name: "Rice",
    id: "500",
  },
  {
    name: "Chainies",
    id: "600",
  },
  {
    name: "South Indian",
    id: "700",
  },
  {
    name: "Faryali",
    id: "800",
  },
];
