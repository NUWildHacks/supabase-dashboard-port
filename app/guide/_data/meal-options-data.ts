import type { InlineSegment } from "../types";

type MealOptionRow = {
  readonly option: InlineSegment[];
  readonly notes?: InlineSegment[];
};

type SingleColumnRow = {
  readonly option: InlineSegment[];
};

const text = (content: string): InlineSegment[] => [{ content }];

export const saturdayBreakfastOptions: MealOptionRow[] = [
  {
    option: text("Plain Bagel"),
  },

  {
    option: text("Everything Bagel"),
  },

  {
    option: text("Sesame Seed Bagel"),
  },

  {
    option: text("Cinnamon Raisin Bagel"),
  },

  {
    option: text("Blueberry Bagel"),
  },

  {
    option: text("Plain Shmear"),
  },

  {
    option: text("Garden Veggie Shmear"),
  },

  {
    option: text("Strawberry Shmear"),
  },

  {
    option: text("To be Announced"),
    notes: text("Dairy Free Friendly"),
  },
];

export const saturdayLunchOptions: MealOptionRow[] = [
  {
    option: text("Chicken Burritos"),
  },

  {
    option: text("Steak Burritos"),
    notes: text("One Has No Garlic/Onion"),
  },

  {
    option: text("Meatless Burritos"),
    notes: text("Vegetarian Friendly"),
  },

  {
    option: text("Vegan Burritos"),
    notes: text("Vegetarian, Vegan Friendly"),
  },
];

export const saturdayDinnerOptions: MealOptionRow[] = [
  {
    option: text("Pepperoni Pizza"),
  },

  {
    option: text("Sausage Pizza"),
  },

  {
    option: text("Cheese Pizza"),
    notes: text("Vegetarian, Halal, Kosher Friendly"),
  },

  {
    option: text("Veggie Pizza"),
    notes: text("Vegetarian, Halal, Kosher Friendly"),
  },

  {
    option: text("Veggie Pizza with No Cheese"),
    notes: text("Dairy Free Friendly"),
  },

  // {
  //   option: text("Garden Veggie Papa Bowl"),
  //   notes: text(
  //     "Option for no cheese and no Italian seasoning"
  //   ),
  // },
];

export const snackOptions: MealOptionRow[] = [
  {
    option: text("Frito-Lay Variety Bags"),
  },

  {
    option: text("Nature Valley Granola Bars"),
  },

  {
    option: text("Smartsweets"),
  },

  {
    option: text("That's It Bars and Chomps"),
  },
];

export const drinkOptions: MealOptionRow[] = [
  {
    option: text("Red Bull"),
  },

  {
    option: text("Ghost Energy"),
  },

  {
    option: text("Sparkling Ice"),
  },

  {
    option: text("Electrolit"),
  },

  {
    option: text("Metropolis Coffee"),
  },

  {
    option: text("La Colombe Coffee"),
  },

  {
    option: text("Javvy Coffee"),
  },
];

// export const midnightSnack: MealOptionRow[] = [
//   { option: text("Chocolate Chunk") },
//   { option: text("Cookies 'N Cream") },
//   { option: text("Double Chocolate Chunk") },
//   { option: text("Classic with M&M'S") },
//   { option: text("Peanut Butter Chip") },
//   { option: text("Snickerdoodle") },
//   { option: text("Double Chocolate Mint") },
//   { option: text("Oatmeal Raisin") },
//   { option: text("Sugar") },
//   { option: text("White Chocolate Macademia") },
//   { option: text("Vegan Birthday Cake"), notes: text("Vegan Friendly") },
//   { option: text("Vegan Chocolate Chunk"), notes: text("Vegan Friendly") },
//   { option: text("Vegan Double Chocolate Chunk"), notes: text("Vegan Friendly") },
//   { option: text("Vegan Gluten Free Chocolate Chip"), notes: text("Vegan and Gluten Free Friendly") },
// ];
//
// export const sundayBreakfastBagels: SingleColumnRow[] = [
//   { option: text("Asiago Bagel") },
//   { option: text("Blueberry Bagel") },
//   { option: text("Chocolate Chip Bagel") },
//   { option: text("Cinnamon Raisin Bagel") },
//   { option: text("Everything Bagel") },
//   { option: text("Honey Whole Wheat Bagel") },
//   { option: text("Plain Bagel") },
//   { option: text("Pumpernickel Bagel") },
//   { option: text("Sesame Bagel") },
// ];
//
// export const sundayBreakfastShmears: SingleColumnRow[] = [
//   { option: text("Garden Veggie Shmear") },
//   { option: text("Onion and Chive Shmear") },
//   { option: text("Strawberry Shmear") },
//   { option: text("Honey Almond Shmear") },
//   { option: text("Jalapeno Salsa Shmear") },
//   { option: text("Regular Plain Shmear") },
// ];
//
// export const sundayLunchOptions: MealOptionRow[] = [
//   { option: text("K-BBQ Chicken Bowl") },
//   { option: text("Fire Chicken Bowl") },
//   { option: text("Katsu Chicken Bowl") },
//   { option: text("Fire Chicken Bowl"), notes: text("Halal Friendly") },
//   { option: text("K-BBQ Tofu Bowl"), notes: text("Vegan Friendly") },
//   { option: text("K-BBQ Chicken Bowl (Gluten Free)"), notes: text("Gluten Free Friendly") },
//   {
//     option: text("Fire Chicken Bowl (Allergy-Free)"),
//     notes: text("Allergy Free Friendly"),
//   },
//   { option: text("K-BBQ Chicken Bowl (Kosher)"), notes: text("Kosher Friendly") },
// ];

export type { MealOptionRow, SingleColumnRow };
