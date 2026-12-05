// Single place for Binchoyaki's links and business details.
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export const LINKS = {
  order: 'https://order.toasttab.com/online/binchoyaki-2226-10th-st',
  reserve: 'https://resy.com/cities/sacramento-ca/venues/binchoyaki',
  giftCardBuy: 'https://order.toasttab.com/egiftcards/binchoyaki-2226-10th-st',
  giftCardBalance: 'https://www.toasttab.com/binchoyaki-2226-10th-st/findcard',
  rewards: 'https://www.toasttab.com/binchoyaki-2226-10th-st/rewardsSignup',
  emailSignup: 'https://www.toasttab.com/binchoyaki-2226-10th-st/marketing-signup',
  instagram: 'https://instagram.com/binchoyaki',
  maps: 'https://maps.google.com/?q=2226+10th+St,+Sacramento,+CA+95818',
  dinnerMenu: `${BASE}/menus/main-menu-2026.pdf`,
  lunchMenu: `${BASE}/menus/lunch-2026.pdf`,
  cateringMenu: `${BASE}/menus/catering-3-4ppl.pdf`,
  lousMenu: `${BASE}/menus/binchoyaki-x-lou-catering.pdf`,
  athleticsMenu: `${BASE}/menus/binchoyaki-x-lou-mlb.pdf`,
};

export const CONTACT = {
  phone: '(916) 469-9448',
  phoneHref: 'tel:9164699448',
  email: 'info@binchoyaki.com',
  street: '2226 10th St',
  city: 'Sacramento, CA 95818',
};

export const HOURS = [
  {
    days: 'Tuesday',
    lines: [
      { label: 'Lunch', time: '11:00 AM - 2:00 PM', last: 'Last seating 1:30 PM' },
      { label: 'Dinner', time: '4:00 PM - 9:00 PM', last: 'Last seating 8:00 PM' },
    ],
  },
  {
    days: 'Wed - Sat',
    lines: [
      { label: 'Lunch', time: '11:00 AM - 2:00 PM', last: 'Last seating 1:30 PM' },
      { label: 'Dinner', time: '4:00 PM - 10:00 PM', last: 'Last seating 9:00 PM' },
    ],
  },
  {
    days: 'Sun - Mon',
    lines: [{ label: 'Online to-go only', time: '9:00 AM - 2:00 PM', last: '' }],
  },
];
