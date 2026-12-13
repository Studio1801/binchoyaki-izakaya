// From Binchoyaki's grill menu spreadsheet (sumiyaki menu, sent by Tokiko Dec 2026), names and descriptions as on binchoyaki.com/menu.
export type Skewer = { name: string; desc?: string; price: string };

export const skewerGroups: { title: string; items: Skewer[] }[] = [
  {
    title: 'Chicken',
    items: [
      { name: 'Negima', desc: 'Jidori chicken thigh, scallions', price: '6' },
      { name: 'Muneniku', desc: 'Jidori chicken breast, yuzu kosho', price: '6' },
      { name: 'Tsukune', desc: 'Seasoned ground chicken', price: '7' },
      { name: 'Teba', desc: 'Spicy marinade wings', price: '7' },
      { name: 'Heart', desc: 'Jidori chicken heart', price: '5.5' },
      { name: 'Liver', desc: 'Chicken liver', price: '5.5' },
      { name: 'Nankotsu', desc: 'Jidori chicken knee cartilage', price: '5' },
      { name: 'Bonjiri', desc: 'Jidori chicken tail', price: '5.5' },
    ],
  },
  {
    title: 'Meat',
    items: [
      { name: 'NY Strip Loin', desc: 'Niman Ranch strip loin', price: '8.5' },
      { name: 'Kurobuta Pork Belly', desc: 'Black pork belly, grain mustard', price: '7.5' },
      { name: 'Kurobuta Arabiki Sausage', desc: 'Black pork sausage, hot mustard (3 pcs)', price: '7' },
      { name: 'Kamo Negi', desc: 'Duck breast, scallions, wasabi', price: '9' },
      { name: 'Enoki Mushroom Bacon', price: '8' },
      { name: 'Mochi Bacon', price: '6' },
    ],
  },
  {
    title: 'Seafood',
    items: [
      { name: 'Hamachi', desc: 'Yellowtail, grated daikon', price: '19' },
      { name: 'Saba', desc: 'Mackerel, grated daikon', price: '12' },
      { name: 'Salmon', desc: 'Topped with salmon roe', price: '7.5' },
      { name: 'Marinated Aka Ebi', desc: 'Sweet shrimp', price: '6' },
      { name: 'Oyster', price: '4' },
    ],
  },
  {
    title: 'Vegetables and rice',
    items: [
      { name: 'Tanuki', desc: 'Shiitake stuffed with tsukune', price: '7' },
      { name: 'Shiitake Mushroom', price: '5.5' },
      { name: 'Shishito Peppers', price: '5.5' },
      { name: 'Sweet Potato', desc: 'Spiced butter, crème fraiche, chives', price: '5' },
      { name: 'Yukon Potato', desc: 'Crème fraiche, tobiko', price: '5' },
      { name: 'Eggplant', price: '4' },
      { name: 'Tofu', price: '4.5' },
      { name: 'Negi', desc: 'Scallions', price: '4.5' },
      { name: 'Ninniku', desc: 'Garlic cloves', price: '2.5' },
      { name: 'Yaki Onigiri', desc: 'Grilled rice ball, tare, butter', price: '5' },
    ],
  },
];

export const skewerSets: Skewer[] = [
  { name: 'Beginners Set', desc: 'Negima, teba, tsukune, pork belly, shishito, shiitake', price: '37' },
  { name: 'Experienced Set', desc: 'NY strip, tanuki, nankotsu, heart, liver, 3 arabiki sausages', price: '37' },
  { name: 'Seafood Set', desc: 'Salmon, saba, marinated aka ebi, hamachi', price: '43' },
  { name: 'Veggie Set', desc: 'Shiitake, eggplant, shishito, negi, garlic, yukon potato', price: '25' },
];

export const PRESS = [
  {
    outlet: 'KCRA',
    title: 'Craig Takehara, James Beard semifinalist',
    note: 'KCRA and the Sacramento Bee both reported Craig’s recognition as a James Beard Award semifinalist for Best Chef: California, a nod to the craft behind every skewer.',
    href: 'https://www.kcra.com/article/sacramento-chef-craig-takehara-with-binchoyaki-named-as-a-semifinalist-for-james-beard-award/42662371',
    cta: 'Read the KCRA story',
  },
  {
    outlet: 'Eater SF',
    title: 'On Sacramento’s Japantown',
    note: 'SF Eater covered Binchoyaki as part of its reporting on Sacramento’s Japanese restaurant scene.',
    href: 'https://sf.eater.com/24056228/sacramento-new-restaurants-japantown',
    cta: 'Read the SF Eater piece',
  },
  {
    outlet: 'The Sacramento Bee',
    title: 'Sacramento Bee and Sacramento Revealed',
    note: 'The Sacramento Bee reviewed the restaurant and covered Craig’s Beard nomination. Sacramento Revealed featured Binchoyaki among the city’s standout dining destinations.',
    href: 'https://www.sacbee.com/food-drink/restaurants/carla-meyer/article89678597.html',
    cta: 'Read the Sacramento Bee review',
  },
];
