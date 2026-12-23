import type { CaseStudy } from "#shared/types/project";

// Full case studies. Keys match the project's slug in projects.ts.
// Images live in /public/projects/<slug>/.

export const CASE_STUDIES: Record<string, CaseStudy> = {
  "massive-barbeque": {
    tagline: "Online ordering for a Lagos BBQ kitchen, tracked live from the grill to the door.",
    seoTitle: "Massive Barbeque: Restaurant Ordering Website (Lagos)",
    metaDescription:
      "Massive Barbeque case study: a restaurant ordering website in Lagos with Paystack checkout, live order tracking, phone alerts and an owner dashboard.",
    overview: [
      "Massive Barbeque grills whole catfish, croaker, chicken and turkey to order in Lagos, for delivery or pickup. Food isn’t like other products: there is only so much the grill can cook in a day, delivery depends on the area, and a hungry customer wants to know where their order is. The store is built around those three things.",
      "Customers can order by occasion, from a solo lunch to an office party, or take a 60-second quiz that picks a plate for them. They choose a size, add sides and pay by card, bank transfer or USSD. After that, the order page updates by itself from confirmed to delivered, and they can turn on phone alerts for that order.",
      "The hard part is behind the scenes. Portions are held the moment someone checks out, so two people can’t buy the last catfish, and they go back on sale if payment doesn’t arrive within the hour. Every payment is confirmed with Paystack directly, and the amount must match exactly before an order reaches the kitchen. Automated tests cover these rules, along with the main customer journeys on phone and desktop.",
    ],
    features: [
      "Shop by occasion: solo lunch, date night, family table, party and office",
      "“Find your plate” quiz based on group size, spice level and budget",
      "Combos that show the saving, and sides to complete the meal",
      "Paystack checkout by card, bank transfer or USSD, with fees and delivery times for each Lagos area",
      "Live order tracking with phone alerts, for guests too",
      "Daily portion counts, so the kitchen never sells more than it can grill",
      "Coupons, referral rewards, abandoned-bag emails and “back on the grill” alerts",
      "Owner dashboard for orders, stock, combos, coupons and reviews, with a phone alert for every new paid order",
      "A Regulars page showing who keeps coming back and what they order",
    ],
    gallery: [
      { src: "/projects/massive-barbeque/shot-2.webp", alt: "Massive Barbeque shop by occasion: solo lunch, date night, family table, and party and office", width: 1600, height: 1000 },
      { src: "/projects/massive-barbeque/shot-3.webp", alt: "Massive Barbeque catfish page with three sizes, naira prices and sides to complete the meal", width: 1600, height: 1000 },
      { src: "/projects/massive-barbeque/shot-4.webp", alt: "Massive Barbeque “Find your plate” quiz asking who the customer is feeding", width: 1600, height: 1000 },
    ],
    mobile: { src: "/projects/massive-barbeque/mobile.webp", alt: "Massive Barbeque homepage on a phone", width: 600, height: 1022 },
    ogImage: "/projects/massive-barbeque/og.jpg",
  },
  "evera-skincare": {
    tagline: "A luxury skincare website for melanin-rich skin, made for shoppers across Nigeria.",
    seoTitle: "Evéra: Luxury Skincare E-Commerce Website (Nigeria)",
    metaDescription:
      "Evéra: a luxury skincare e-commerce website for melanin-rich skin in Nigeria, with shop by skin concern, a skin quiz, routine sets and Paystack checkout.",
    overview: [
      "Evéra is a luxury skincare brand from Lagos, made for melanin-rich skin: serums, cleansers, moisturisers, sunscreen and body care that fade dark spots and even skin tone with no hydroquinone and no mercury. The skincare website needed to feel as calm and premium as the products, and help shoppers in Nigeria find the right skincare for dark skin quickly.",
      "The design pairs warm golden photography with an elegant serif headline: “Your skin’s quiet luxury”. Shoppers can browse by skin concern, follow a simple four-step routine, or take a two-minute skin quiz. Ritual sets bundle complete routines at a lower price, and a skincare journal answers the questions people search for, like how to fade dark spots or choose a sunscreen for dark skin with no white cast.",
    ],
    features: [
      "Shop by skin concern: dark spots and uneven tone, breakouts, dullness, dryness, fine lines, texture and pores",
      "Two-minute skin quiz that builds a personal skincare routine",
      "Four-step routine (cleanse, treat, moisturise, protect) and discounted ritual sets",
      "Product pages with key ingredients, how to use, full ingredient lists and verified-buyer reviews",
      "Skincare journal with guides on fading dark spots, sunscreen for dark skin and routines for Lagos weather",
      "Customer accounts with favourites and order tracking",
      "Secure Paystack checkout by card, bank transfer or USSD, with delivery across Nigeria",
    ],
    gallery: [
      { src: "/projects/evera-skincare/shot-2.webp", alt: "Evéra skincare essentials: tranexamic acid serum, vitamin C serum, barrier cream and SPF 50 sunscreen with naira prices", width: 1600, height: 1000 },
      { src: "/projects/evera-skincare/shot-3.webp", alt: "Evéra skincare ritual sets for even tone, barrier repair and clear skin, with discounted prices", width: 1600, height: 1000 },
      { src: "/projects/evera-skincare/shot-4.webp", alt: "Evéra product page for Even Tone Tranexamic Serum, a dark spot serum for melanin-rich skin", width: 1600, height: 1000 },
    ],
    mobile: { src: "/projects/evera-skincare/mobile.webp", alt: "Evéra skincare website on a phone", width: 600, height: 1022 },
    ogImage: "/projects/evera-skincare/og.jpg",
  },
  "ringler": {
    tagline: "An online store for lab-grown diamond engagement rings, delivered discreetly across Lagos.",
    metaDescription:
      "Ringler: a luxury jewellery e-commerce website for lab-grown diamond engagement rings in Lagos, with a ring builder, shop by shape and Paystack checkout.",
    overview: [
      "Ringler sells engagement rings with IGI-certified lab-grown diamonds, set by hand in 18k gold and delivered across Lagos. Most rings are bought by one person, in secret, so the store is built around that: calm, private and reassuring.",
      "The design uses soft gallery-white photography and an elegant serif headline: “Ask the question. We’ll handle the diamond.” Shoppers browse by diamond shape, compare lab-grown and mined diamonds side by side, then build their ring by choosing the metal, centre stone and ring size, with the price updating as they go. Discreet packaging, a free resize within 60 days and a private WhatsApp chat with a jeweller answer the worries buyers have before they spend.",
    ],
    features: [
      "Ring builder: choose the metal, centre-stone carat and ring size, with live pricing",
      "Shop by diamond shape: round, oval, pear, emerald, cushion and marquise",
      "Engagement rings, wedding bands and couple sets",
      "Clear details on every ring: shape, carat, colour, clarity, origin and IGI certificate",
      "Lab-grown vs mined diamond comparison that explains the price difference",
      "Surprise-friendly buying: ring size guide, free resize within 60 days and plain, insured packaging",
      "Private WhatsApp chat with a jeweller, and secure Paystack checkout by card, transfer or USSD",
    ],
    gallery: [
      { src: "/projects/ringler/shot-2.webp", alt: "Ringler engagement ring collection: The Adaeze, The Ife, The Amara and The Simi with naira prices", width: 1600, height: 1000 },
      { src: "/projects/ringler/shot-3.webp", alt: "Ringler section comparing lab-grown and mined diamonds beside a close-up of a diamond ring", width: 1600, height: 1000 },
      { src: "/projects/ringler/shot-4.webp", alt: "Ringler ring builder for The Adaeze with metal, centre-stone and ring size options", width: 1600, height: 1000 },
    ],
    mobile: { src: "/projects/ringler/mobile.webp", alt: "Ringler homepage on a phone", width: 600, height: 1022 },
    ogImage: "/projects/ringler/og.jpg",
  },
  "melare": {
    tagline: "A skincare store for melanin-rich skin, with a skin quiz and naira or dollar checkout.",
    metaDescription:
      "Melaré case study: a mobile-first skincare store for melanin-rich skin, with a skin quiz, bundles, Paystack and Flutterwave checkout in naira or dollars, and full admin and customer dashboards.",
    overview: [
      "Melaré sells gentle, effective skincare for melanin-rich skin: products that fade dark spots and even tone without bleaching. The store needed to feel calm and premium, load fast on mobile data, and take payments from customers in Nigeria and abroad.",
      "The design pairs blush tones with large serif headlines and clean product photography. Shoppers can browse by skin concern, take a two-minute quiz for a personal routine, and check out as guests in naira or dollars. Behind the scenes, the owner runs everything from an admin dashboard with live order alerts, stock tracking and shipping updates.",
    ],
    features: [
      "Mobile-first PWA that installs like an app and works well on slow networks",
      "Shop by skin concern, bestsellers, new arrivals and money-saving bundles",
      "Two-minute skin quiz that builds a personal routine",
      "Checkout in naira or dollars with Paystack or Flutterwave: card, bank transfer, USSD and bank",
      "Customer accounts with order tracking, reorder, saved addresses, wishlist and referral rewards",
      "Admin dashboard with sales stats, order management, tracking numbers, stock alerts and push notifications",
      "Security-first backend: verified payments, abuse-proof promo codes and privacy-safe analytics",
    ],
    gallery: [
      { src: "/projects/melare/shot-2.webp", alt: "Melaré shop-by-concern icons above the “Loved right now” bestsellers row", width: 1600, height: 1000 },
      { src: "/projects/melare/shot-3.webp", alt: "Melaré product page for Rare Glow Serum with naira price and add to bag", width: 1600, height: 1000 },
      { src: "/projects/melare/shot-4.webp", alt: "Melaré checkout with the order summary and a choice of Paystack or Flutterwave", width: 1600, height: 1000 },
    ],
    mobile: { src: "/projects/melare/mobile.webp", alt: "Melaré homepage on a phone", width: 600, height: 1022 },
    ogImage: "/projects/melare/og.jpg",
  },
  "perferm": {
    tagline: "An online perfume house for Arabian and niche luxury fragrances in Nigeria.",
    metaDescription:
      "Perferm case study: a luxury e-commerce site for Arabian and niche perfumes in Nigeria, with scent-family browsing, editorial collections and a refined shop.",
    overview: [
      "Perferm sells rare ouds, attars, bakhoor and niche perfumes from the Gulf, Paris and Grasse, delivered across Nigeria. The site needed to feel like walking into a quiet perfume house, not a busy marketplace.",
      "The design pairs large editorial photography with light, elegant type. Collections such as Arabian, Oud, Niche, Attars and Gifts sit at the top level, so shoppers browse the way perfume lovers think. Trust signals, like authentic batch-coded stock, hand gift-wrapping and nationwide delivery, appear early and often.",
    ],
    features: [
      "Collection pages for Arabian, Oud, Niche, Attars and gift sets",
      "Shop page with search, sorting and filters by collection, gender and scent family",
      "“Find your scent family” browsing: woody, amber, floral, musk, gourmand, fresh and citrus",
      "Editorial “Oud edit” feature that tells the story behind the product",
      "Product cards with prices in Naira, bottle sizes and quick add-to-bag",
      "Wishlist, account login, customer reviews and newsletter sign-up",
    ],
    gallery: [
      { src: "/projects/perferm/shot-2.webp", alt: "Perferm signature collections: Arabian, Oud, Niche and Attars", width: 1600, height: 1000 },
      { src: "/projects/perferm/shot-3.webp", alt: "Perferm “the oud edit” feature section on a dark background", width: 1600, height: 1000 },
      { src: "/projects/perferm/shot-4.webp", alt: "Perferm shop page with collection and scent-family filters", width: 1600, height: 1000 },
    ],
    mobile: { src: "/projects/perferm/mobile.webp", alt: "Perferm homepage on a phone", width: 600, height: 1022 },
    ogImage: "/projects/perferm/og.jpg",
  },
  "oats-collection": {
    tagline: "A calm, natural skincare store built around oat-based products.",
    metaDescription:
      "OAT Collection case study: a minimalist e-commerce site for oat-based skincare, with editorial layouts, a bestsellers showcase and a filterable product catalogue.",
    overview: [
      "OAT Collection is a skincare line built on oats: creams, serums, lip care and essential water. The site needed to look as gentle and natural as the products.",
      "The design uses a warm beige palette, oversized serif headlines and plenty of space. The homepage opens with the brand name set large across a product photo, followed by a photo mosaic and a bestsellers row. Shopping stays simple, with search, favourites and the cart one tap away on every page.",
    ],
    features: [
      "Editorial homepage with oversized type and a product photo mosaic",
      "Bestsellers showcase with clear prices and quick add-to-cart",
      "Product catalogue filtered by collection: skin, hair, bath and skin wellness",
      "Slide-out search, favourites list and cart",
      "Newsletter sign-up with a first-order discount",
    ],
    gallery: [
      { src: "/projects/oats-collection/shot-2.webp", alt: "OAT Collection product photo mosaic in warm neutral tones", width: 1600, height: 1000 },
      { src: "/projects/oats-collection/shot-3.webp", alt: "OAT Collection bestsellers row with oat cream, serum and lip mask", width: 1600, height: 1000 },
      { src: "/projects/oats-collection/shot-4.webp", alt: "OAT Collection cosmetics catalogue with collection filters", width: 1600, height: 1000 },
    ],
    mobile: { src: "/projects/oats-collection/mobile.webp", alt: "OAT Collection homepage on a phone", width: 600, height: 1022 },
    ogImage: "/projects/oats-collection/og.jpg",
  },
  "hours-collection": {
    tagline: "A modern streetwear store with fast browsing and a bold, friendly look.",
    metaDescription:
      "Hours Collection case study: a streetwear e-commerce site built with Nuxt, with category browsing, product search and filters, ratings and a light and dark theme.",
    overview: [
      "Hours Collection sells everyday streetwear: hoodies, trousers, T-shirts, sweatshirts, footwear and accessories. The goal was a store that feels current and is easy to shop on any device.",
      "The homepage leads with a full-width campaign photo, then moves quickly into top sellers, categories and trending pieces. Product cards show stock status, discounts, ratings and tags at a glance, so shoppers can decide without opening every item.",
    ],
    features: [
      "Product cards with stock status, discounts, ratings, tags and quick view",
      "Shop by category, plus a full catalogue with search, filters, sorting and grid or list view",
      "Top-sales and trending sections on the homepage",
      "Customer accounts with sign-in",
      "Light and dark theme switch",
      "Brand story, customer reviews and newsletter sign-up",
    ],
    gallery: [
      { src: "/projects/hours-collection/shot-2.webp", alt: "Hours Collection top sales with jeans, a hoodie and chinos", width: 1600, height: 1000 },
      { src: "/projects/hours-collection/shot-3.webp", alt: "Hours Collection “Redefining Streetwear” brand story section", width: 1600, height: 1000 },
    ],
    mobile: { src: "/projects/hours-collection/mobile.webp", alt: "Hours Collection homepage on a phone", width: 600, height: 1022 },
    ogImage: "/projects/hours-collection/og.jpg",
  },
};
