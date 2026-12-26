/**
 * The Google Business Profile reviews, copied by hand from the profile. Update `rating`, `count`,
 * `asOf` and `reviews` together. Wording stays exactly as written; leave `text` out for a rating
 * given without a comment.
 */
export const googleReviews: {
  rating: number;
  count: number;
  asOf: string;
  reviews: { name: string; stars: number; text?: string }[];
} = {
  rating: 5.0,
  count: 5,
  asOf: 'December 2026',
  reviews: [
    {
      name: 'Supreme Kumar',
      stars: 5,
      text: 'Rented a Dzire from here for an Indore trip and it was honestly a great experience. The car was clean, smooth, and really comfortable for the whole journey. Best part was we could just go wherever we wanted—no dependency on cabs or timings. Pickup and return were easy too. Had a really fun trip because of this, would definitely recommend 👍',
    },
    { name: 'Vivek Prajapati', stars: 5, text: 'Best Tour and Travel agency at Bhopal' },
    { name: 'vicky kumar', stars: 5, text: 'Best Service' },
    { name: 'Abhishek Baba', stars: 5 },
    { name: 'suraj upadhyay', stars: 5 },
  ],
};
