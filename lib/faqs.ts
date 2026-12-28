export type Faq = { q: string; a: string };

export const customerFaqs: Faq[] = [
  { q: "Is the app available now?", a: "Not yet. We are getting it ready for launch. Send us a WhatsApp message with your city and we will tell you when it opens there." },
  { q: "How fast is delivery?", a: "Our goal is 10 to 15 minutes, from a shop within 1 to 2 km of you. The actual time depends on your area, the shop and the time of day." },
  { q: "How do I know if you deliver to me?", a: "Enter your pincode in the app. You will see the shops that deliver there." },
  { q: "Which brands can I order?", a: "Bisleri, Kinley, Bailey, Aquafina, Champa Sure and Other Brands, depending on what the shops in your area keep in stock." },
  { q: "How do I pay?", a: "Online, when you place the order. We do not take cash on delivery." },
  { q: "Is there a delivery charge?", a: "It depends on the distance and the size of your order. You see the delivery charge and the minimum order value before you pay." },
  { q: "What if my order cannot be delivered?", a: "If SipUp rejects or cannot deliver a paid order, you get your money back." },
];

export const canFaqs: Faq[] = [
  { q: "Can I order 20 litre cans for one day?", a: "No. For now, 20 litre cans come with a subscription only. For a single event, order bottles instead." },
  { q: "What is the shortest subscription?", a: "Three months." },
  { q: "Why is there a deposit?", a: "The can belongs to the shop and is reused. You pay the can deposit online when you start the subscription." },
  { q: "Who brings the cans?", a: "The shop's own staff. Your plan and payments stay in the SipUp app." },
];

export const shopFaqs: Faq[] = [
  { q: "Is an FSSAI licence compulsory?", a: "No, it is optional. You can also use your Gumasta, a Nagar Nigam document or another shop document." },
  { q: "Who sets the price customers see?", a: "You enter your wholesale price. SipUp sets the price in the app." },
  { q: "Do I have to deliver the orders?", a: "For bottles, a SipUp delivery partner collects the order from your shop. For 20 litre subscriptions, your own staff delivers." },
];
