// Sample shop shown on /demo. Prices and products are examples, not a real store.
export const DEMO_PRODUCTS = [
  { id: "serum", name: "Glow Serum", price: 18_500, alt: "Frosted glass serum bottle with a gold cap" },
  { id: "cream", name: "Barrier Cream", price: 14_000, alt: "Open jar of white face cream" },
  { id: "sunscreen", name: "Daily Sunscreen", price: 12_500, alt: "White sunscreen tube with water drops" },
  { id: "oil", name: "Body Oil", price: 9_500, alt: "Amber bottle of body oil on linen" },
] as const;

export const DEMO_INCLUDED = [
  { title: "Your brand throughout.", text: "Your name, logo, colours, photos and products, not the samples shown here." },
  { title: "Payments in naira.", text: "Customers pay by card, bank transfer or USSD through Paystack." },
  { title: "Made for phones.", text: "Designed on a phone first, then scaled up to tablets and computers." },
  { title: "You run it yourself.", text: "A private dashboard to update products and follow every order." },
];

export const DEMO_FAQ = [
  {
    q: "Is this demo free?",
    a: "Yes. Try as many names and colours as you like. There’s no sign-up and nothing to pay.",
  },
  {
    q: "I don’t sell skincare. Can I still use it?",
    a: "Yes. The design is a starting point. I’ve also built stores for food and jewellery, and the layout can be changed to suit what you sell.",
  },
  {
    q: "How much does the real store cost?",
    a: "It depends on what you need, such as the number of products and extra features. Message me and we’ll agree the price before any work starts.",
  },
  {
    q: "What happens to the logo I add?",
    a: "It stays on your phone or computer. It isn’t uploaded or saved, so send it to me on WhatsApp if you’d like to go ahead.",
  },
];
