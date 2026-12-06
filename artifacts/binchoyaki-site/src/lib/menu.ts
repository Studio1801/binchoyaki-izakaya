// Transcribed from Main_Menu_2026_v1.pdf and Lunch_2026_v1.pdf.
export type Dish = { name: string; price: string; desc?: string; add?: string[] };
export type Section = { id: string; title: string; jp?: string; note?: string; dishes: Dish[] };

const egg3 = 'Add soft egg +3';
const fried3 = 'Add fried egg +3';

export const dinner: Section[] = [
  {
    id: 'sara', title: 'Sara plates', jp: '皿', dishes: [
      { name: 'Edamame (v/gf)', price: '7', desc: 'Boiled soybeans, sea salt' },
      { name: 'Garlic Edamame (v)', price: '8', desc: 'Boiled soybeans, garlicky soy' },
      { name: 'Spicy Garlic Edamame (v)', price: '8', desc: 'Boiled soybeans, chili, garlicky soy' },
      { name: 'Kyuri Sunomono (v/gf)', price: '7', desc: 'Sliced cucumber, sweet vinegar, sesame seeds' },
      { name: 'Pickle Plate', price: '15', desc: 'Chef’s choice of assorted house made pickles' },
      { name: 'Binchoyaki Potato Salad', price: '8', desc: 'Yukon, cucumber, carrots, red onion, kewpie', add: [egg3] },
      { name: 'Binchoyaki Salad', price: 'Half 9 / Full 12', desc: 'Assorted cabbages, black sesame dressing' },
      { name: 'Oysters on a Half Shell', price: '4', desc: 'One piece, served with seasonal smoked vinaigrette' },
      { name: 'Furikake Fries', price: '8', desc: 'Furikake, sea salt, black pepper, garlic aioli' },
      { name: 'Crab Tempura', price: '15', desc: 'Soft shell crab, sweet sesame tare drizzle, pickles' },
      { name: 'Shrimp Tempura', price: '10', desc: 'Three shrimps, dipping sauce' },
      { name: 'Tempura Assortment', price: '20', desc: 'Three shrimps, veggies, dipping sauce' },
      { name: 'Agedashi Tofu', price: '16', desc: 'Flash fried tofu, sweet ginger sauce, scallions' },
      { name: 'Tori Karapon', price: '21', desc: 'Japanese fried chicken, ponzu, grain mustard' },
      { name: 'Curry Fries', price: '17', desc: 'Fries topped with braised beef and veggie curry, crème fraiche, cheese, scallions', add: [fried3] },
      { name: 'Arabiki Corn Dogs', price: '13', desc: 'Japanese sausages (2 pcs), cornmeal batter, spicy karashi mustard' },
      { name: 'Izakaya Set', price: '48', desc: 'Garlic edamame, tori karapon, blistered peppers, 2 yaki onigiri (no modifications)' },
      { name: 'Sashimi', price: 'Half 32 / Full 45', desc: 'Seasonal fish selections, ponzu' },
      { name: 'Hamachi Carpaccio', price: '29', desc: 'Yellowtail, avocado, ginger jalapeño dressing' },
      { name: 'Maguro Carpaccio (gf)', price: '29', desc: 'Seared tuna, seasonal smoked vinaigrette, rice crackers, micro herbs' },
      { name: 'Sake Avo Crudo (gf)', price: '26', desc: 'Flash seared salmon, avocado, garlic chili oil, yuzu miso vinaigrette, micro herbs' },
      { name: 'Krispy Rice', price: '23', desc: 'Spicy tuna, serrano chilis, chive ponzu' },
      { name: 'Gindara Misoyaki (gf)', price: '28', desc: 'Basil and sake miso marinated black cod, mushrooms, leeks, miso emulsion' },
      { name: 'Yakiniku', price: '27', desc: 'Sautéed sliced ribeye, mushrooms, onions, greens, bean sprouts, scallions, yakiniku sauce', add: [fried3] },
      { name: 'Blistered Peppers', price: '16', desc: 'Shishito peppers, garlic soy, bonito flakes' },
      { name: 'Beeru Ebi Tacos', price: '15', desc: 'Beer battered shrimps, cabbage, cilantro, pickled red onions, kimchee aioli' },
      { name: 'Katsu Sando', price: '24', desc: 'Breaded pork cutlet sandwich with potato salad, cabbage, katsu sauce, karashi mustard, garlic aioli, furikake fries with sweet and spicy aioli' },
    ],
  },
  {
    id: 'rice', title: 'Shime: rice', jp: '飯', dishes: [
      { name: 'Steamed Rice (v/gf)', price: '4', desc: 'Bowl of steamed short grain white rice', add: ['Add spicy beef miso (chilled) +3', 'Add scallions with chili garlic oil +2'] },
      { name: 'Yakiniku Onigiri', price: '8', desc: 'Rice ball, sliced ribeye, shichimi pepper, tare sauce, kewpie, nori wrapped' },
      { name: 'SPAM Musubi', price: '6', desc: 'Rice, spam, tare sauce, kewpie, nori wrapped' },
      { name: 'Tsuna Mayo Onigiri', price: '6', desc: 'Rice ball, tuna conserva, kewpie, scallions, nori wrapped' },
      { name: 'Ebi Mayo Onigiri', price: '6', desc: 'Rice ball, shrimp tempura, garlic aioli, nori wrapped' },
      { name: 'Harami Sake Goma Onigiri', price: '6', desc: 'Rice ball, salmon, scallions, sesame seeds, kewpie, nori wrapped' },
      { name: 'Kyuri Onigiri (v)', price: '5', desc: 'Rice ball, pickled cucumber with ginger, nori wrapped' },
      { name: 'Oyako Don', price: '23', desc: 'Chicken thigh, sweet onions, dashi soy, soft scrambled eggs, scallions over rice' },
      { name: 'Katsu Don', price: '24', desc: 'Breaded pork cutlet, sweet onions, scallions, dashi soy, soft scrambled eggs over rice' },
      { name: 'Tekka Don', price: 'Half 33 / Full 45', desc: 'Soy marinated tuna, kizami wasabi, raw jidori egg yolk, scallions, shredded nori over rice' },
      { name: 'Sake Don', price: 'Half 30 / Full 42', desc: 'Soy marinated salmon, kizami wasabi, ikura, scallions, sprouts, shredded nori over rice' },
      { name: 'Hamachi Don', price: 'Half 33 / Full 45', desc: 'Soy marinated yellowtail, kizami wasabi, masago, scallions, sprouts, shredded nori over rice' },
      { name: 'Curry Rice', price: '23', desc: 'Braised beef and veggie curry, pickles, rice', add: ['Add tonkatsu +10', fried3] },
      { name: 'Chicken Skin Fried Rice', price: '24', desc: 'Crispy chicken skin, onion, garlic, scallions, seasonal greens, sprouts, sesame seeds, white truffle oil', add: [fried3] },
    ],
  },
  {
    id: 'noodles', title: 'Shime: noodles and soup', jp: '麺', dishes: [
      { name: 'Awase Miso Soup (gf)', price: '6.5', desc: 'Country style miso, handcrafted dashi, seasonal veggies' },
      { name: 'Kinoko Miso Soup (gf)', price: '7.5', desc: 'Country style miso, handcrafted dashi, assorted mushrooms' },
      { name: 'Buta Moyashi Ramen', price: '22', desc: 'Thin sliced pork belly, bean sprouts, chili oil, scallions, miso broth', add: [egg3] },
      { name: 'Kinoko Ramen (v)', price: '20', desc: 'Mushrooms, onions, seasonal greens, scallions, bean sprouts, kombu soy broth, chili oil', add: [egg3, 'Add 3 pcs fried tofu +5'] },
      { name: 'Tan Tan Men', price: '22', desc: 'Spicy sesame ground beef and onion, menma, bean sprouts, scallions, chicken soy broth', add: [egg3] },
      { name: 'Niku Udon', price: '24', desc: 'Thinly sliced ribeye and sweet onions, greens, mitsuba, scallions, naruto, dashi soy broth', add: [egg3] },
      { name: 'Curry Ramen or Udon', price: '25', desc: 'Two shrimp tempura, scallions, crème fraiche, braised beef and veggie curry broth', add: [egg3] },
      { name: 'Tori Mazemen', price: '24', desc: 'Chicken thigh, mushrooms, onions, mitsuba, nori, thick ramen noodles, garlicky soy, no broth', add: [egg3] },
    ],
  },
  {
    id: 'kids', title: 'Kids menu', note: 'Age 10 and under, dine in only', dishes: [
      { name: 'French Fries', price: '7', desc: 'Bowl of french fries, sea salt, ketchup' },
      { name: 'Shio Ramen', price: '14', desc: 'Chicken and pork broth, noodles, naruto', add: [egg3] },
      { name: 'Miso Ramen', price: '14', desc: 'Miso broth with dashi, noodles, naruto', add: [egg3] },
      { name: 'Shoyu Ramen', price: '14', desc: 'Soy sauce and dashi broth, noodles, naruto', add: [egg3] },
      { name: 'Yakitori', price: '19', desc: 'Negima (thigh and scallions), muneniku (breast), edamame, arabiki corn dog, furikake rice, miso soup' },
      { name: 'Chicken Karaage', price: '19', desc: 'Japanese fried chicken, edamame, arabiki corn dog, furikake rice, miso soup' },
      { name: 'Tempura', price: '19', desc: '2 shrimps, veggies, dipping sauce, edamame, arabiki corn dog, furikake rice, miso soup' },
    ],
  },
  {
    id: 'dessert', title: 'Dessert', jp: '甘', dishes: [
      { name: 'Crème Caramel', price: '8' },
      { name: 'Kinako Parfait', price: '10' },
      { name: 'Ice Cream', price: '5' },
      { name: 'Sorbet', price: '5' },
    ],
  },
];

export const dinnerExtras = 'Kizami wasabi 3 / Chili oil 1 / Fire sauce 2 / Yuzu kosho 3';

export const lunch: Section[] = [
  {
    id: 'sets', title: 'Lunch sets', jp: '定食', note: 'Served with salad, rice, miso soup, potato salad, pickles', dishes: [
      { name: 'Agedashi Tofu', price: '20', desc: 'Flash fried tofu, sweet ginger sauce, scallions' },
      { name: 'Sashimi', price: '32', desc: 'Chef’s choice fish selections, kizami wasabi, ponzu' },
      { name: 'Tempura', price: '22', desc: 'Shrimp (2), veggies, dashi dipping sauce', add: ['Add more shrimp +3 each'] },
      { name: 'Gindara Misoyaki', price: '30', desc: 'Marinated black cod, mushrooms, leeks, miso emulsion' },
      { name: 'Saba Shioyaki', price: '22', desc: 'Grilled mackerel filet, grated daikon, ponzu' },
      { name: 'Sake Shioyaki', price: '25', desc: 'Grilled salmon filet, grated daikon, ponzu' },
      { name: 'Sumiyaki Chicken', price: '24', desc: 'Grilled jidori chicken thigh, yuzu kosho' },
      { name: 'Yakitori', price: '31', desc: 'Negima (thigh), muneniku (breast), tsukune (ground chicken)' },
      { name: 'Yakiniku', price: '28', desc: 'Sautéed sliced ribeye, onion, bean sprouts, sesame yakiniku sauce' },
      { name: 'Karaage Chicken', price: '22', desc: 'Japanese style fried chicken, kewpie mayo, shichimi pepper' },
    ],
  },
  {
    id: 'don', title: 'Don sets', jp: '丼', note: 'Served with miso soup', dishes: [
      { name: 'Tekka Don', price: '37', desc: 'Soy marinated tuna, kizami wasabi, raw jidori egg yolk, scallions, shredded nori over rice' },
      { name: 'Sake Don', price: '34', desc: 'Soy marinated salmon, kizami wasabi, ikura, scallions, sprouts, shredded nori over rice' },
      { name: 'Hamachi Don', price: '37', desc: 'Soy marinated yellowtail, kizami wasabi, masago, scallions, sprouts, shredded nori over rice' },
    ],
  },
  {
    id: 'rolls', title: 'Rolls', jp: '巻', dishes: [
      { name: 'Kappa Maki', price: '9', desc: 'Cucumber, nori' },
      { name: 'Veggie Maki', price: '10', desc: 'Cucumber, kaiware, seaweed salad, nori' },
      { name: 'Tekka Maki', price: '11', desc: 'Tuna, nori' },
      { name: 'Salmon Maki', price: '10', desc: 'Salmon, nori' },
      { name: 'Spicy Tuna', price: '12', desc: 'Spicy mayo, tuna, nori' },
      { name: 'Spider Roll', price: '14', desc: 'Soft shell crab, sprouts, cucumber, scallions, nori' },
    ],
  },
  {
    id: 'alacarte', title: 'À la carte', note: 'Small plates, rice, and noodles from our dinner menu are also served at lunch', dishes: [
      { name: 'Edamame (v/gf)', price: '7' }, { name: 'Garlic Edamame (v)', price: '8' }, { name: 'Spicy Garlic Edamame (v)', price: '8' },
      { name: 'Awase Miso Soup (gf)', price: '6.5' }, { name: 'Kinoko Miso Soup (gf)', price: '7.5' }, { name: 'Agedashi Tofu', price: '16' },
      { name: 'Crab Tempura', price: '15' }, { name: 'Shrimp Tempura', price: '10' }, { name: 'Tempura Assortment', price: '20' },
      { name: 'Tori Karapon', price: '21' }, { name: 'Kyuri Sunomono (v/gf)', price: '7' }, { name: 'Pickle Plate', price: '15' },
      { name: 'Furikake Fries', price: '8' }, { name: 'Binchoyaki Potato Salad', price: '8' }, { name: 'Binchoyaki Salad', price: 'Half 9 / Full 12' },
      { name: 'Krispy Rice', price: '23' }, { name: 'Oysters on a Half Shell', price: '4' }, { name: 'Curry Rice', price: '23' },
      { name: 'Oyako Don', price: '23' }, { name: 'Katsu Don', price: '24' }, { name: 'Katsu Sando', price: '24' },
      { name: 'Buta Moyashi Ramen', price: '22' }, { name: 'Kinoko Ramen (v)', price: '20' }, { name: 'Tan Tan Men', price: '22' },
      { name: 'Curry Ramen or Udon', price: '25' }, { name: 'Steamed Rice', price: '4' }, { name: 'Yakiniku Onigiri', price: '8' },
      { name: 'SPAM Musubi', price: '6' }, { name: 'Tsuna Mayo Onigiri', price: '6' }, { name: 'Ebi Mayo Onigiri', price: '6' },
      { name: 'Harami Sake Goma Onigiri', price: '6' }, { name: 'Kyuri Onigiri (v)', price: '5' },
    ],
  },
  {
    id: 'lunch-kids', title: 'Kids menu', note: 'Age 10 and under, dine in only', dishes: [
      { name: 'French Fries', price: '7' }, { name: 'Shio Ramen', price: '14' }, { name: 'Miso Ramen', price: '14' }, { name: 'Shoyu Ramen', price: '14' },
      { name: 'Yakitori Plate', price: '19' }, { name: 'Chicken Karaage', price: '19' }, { name: 'Tempura', price: '19' },
    ],
  },
  {
    id: 'lunch-dessert', title: 'Dessert', dishes: [
      { name: 'Crème Caramel', price: '8' }, { name: 'Kinako Parfait', price: '10' }, { name: 'Ice Cream', price: '5' }, { name: 'Sorbet', price: '5' },
    ],
  },
];

export const lunchExtras = 'Kizami wasabi 3 / Chili oil 1 / Fire sauce 2 / Yuzu kosho 3';
export const menuHighlights = [
  { category: 'Sara Plates', name: 'Blistered Peppers', description: 'Shishito peppers, garlic soy, bonito flakes.', price: '$16' },
  { category: 'Sara Plates', name: 'Beeru Ebi Tacos', description: 'Beer battered shrimps, cabbage, cilantro, pickled red onions, kimchee aioli.', price: '$15' },
  { category: 'Sara Plates', name: 'Tori Karapon', description: 'Japanese fried chicken, ponzu, grain mustard.', price: '$21' },
  { category: 'Sara Plates', name: 'Gindara Misoyaki', description: 'Basil and sake miso marinated black cod, mushrooms, leeks, miso emulsion.', price: '$28' },
  { category: 'Sara Plates', name: 'Sashimi', description: 'Seasonal fish selections, ponzu.', price: 'Half $32 / Full $45' },
  { category: 'Shime Rice', name: 'Yakiniku Onigiri', description: 'Rice ball, sliced ribeye, shichimi pepper, tare sauce, kewpie, nori wrapped.', price: '$8' },
  { category: 'Shime Rice', name: 'Chicken Skin Fried Rice', description: 'Crispy chicken skin, onion, garlic, scallions, seasonal greens, sprouts, sesame seeds, white truffle oil.', price: '$24' },
  { category: 'Shime Rice', name: 'Sake Don', description: 'Soy marinated salmon, kizami wasabi, ikura, scallions, sprouts, shredded nori over rice.', price: 'Half $30 / Full $42' },
  { category: 'Shime Rice', name: 'Katsu Don', description: 'Breaded pork cutlet, sweet onions, scallions, dashi soy, soft scrambled eggs over rice.', price: '$24' },
  { category: 'Shime Noodles', name: 'Curry Ramen or Udon', description: 'Two shrimp tempura, scallions, crème fraiche, braised beef and veggie curry broth.', price: '$25' },
  { category: 'Shime Noodles', name: 'Buta Moyashi Ramen', description: 'Thin sliced pork belly, bean sprouts, chili oil, scallions, miso broth.', price: '$22' },
  { category: 'Shime Noodles', name: 'Tan Tan Men', description: 'Spicy sesame ground beef and onion, menma, bean sprouts, scallions, chicken soy broth.', price: '$22' },
  { category: 'Shime Noodles', name: 'Tori Mazemen', description: 'Chicken thigh, mushrooms, onions, mitsuba, nori, thick ramen noodles, garlicky soy, no broth.', price: '$24' },
  { category: 'Lunch Sets', name: 'Yakitori', description: 'Negima (thigh), muneniku (breast), tsukune (ground chicken). With salad, rice, miso soup, potato salad, pickles.', price: '$31' },
  { category: 'Lunch Sets', name: 'Sumiyaki Chicken', description: 'Grilled jidori chicken thigh, yuzu kosho. With salad, rice, miso soup, potato salad, pickles.', price: '$24' },
  { category: 'Lunch Sets', name: 'Sake Shioyaki', description: 'Grilled salmon filet, grated daikon, ponzu. With salad, rice, miso soup, potato salad, pickles.', price: '$25' },
  { category: 'Lunch Sets', name: 'Karaage Chicken', description: 'Japanese style fried chicken, kewpie mayo, shichimi pepper. With salad, rice, miso soup, potato salad, pickles.', price: '$22' },
];
