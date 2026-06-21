export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export const faqData: FAQ[] = [
  {
    id: "price",
    question: "Bridal makeup ka price kitna hai?",
    answer: "Bridal makeup packages start from ₹15,000. It depends on the look (Airbrush vs HD) and venue location. Please reach out on WhatsApp for a custom quote!",
  },
  {
    id: "airbrush",
    question: "Airbrush makeup kya hai?",
    answer: "Airbrush makeup is a lightweight, flawless, and long-lasting makeup applied using a specialized airgun. It is highly recommended for brides as it looks extremely natural in HD cameras and doesn't melt easily.",
  },
  {
    id: "trial",
    question: "Trial makeup available hai?",
    answer: "Yes, paid trials are available at the studio. If you book the bridal package after the trial, 50% of the trial fee is adjusted in the final booking amount.",
  },
  {
    id: "booking_time",
    question: "Booking kitne din pehle karni chahiye?",
    answer: "For wedding seasons, it's best to book at least 3 to 6 months in advance to secure your dates.",
  },
  {
    id: "travel",
    question: "Travel charges lagte hain?",
    answer: "Yes, for outstation or out-of-studio venue bookings, standard travel and accommodation charges apply depending on the location.",
  },
];
