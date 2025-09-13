```typescript
export interface ServiceDescription {
  id: number;
  title: string;
  description: string;
  price: string;
}

export interface Testimonial {
  id: number;
  name: string;
  feedback: string;
  avatar: string;
}

export interface FAQ {
  id: number;
  question: string;
  answer: string;
}

export const serviceDescriptions: ServiceDescription[] = [
  {
    id: 1,
    title: "Basic Car Wash",
    description: "Our Basic Car Wash includes exterior washing and drying, tire cleaning, and window cleaning.",
    price: "HKD 100",
  },
  {
    id: 2,
    title: "Premium Car Wash",
    description: "The Premium Car Wash offers a thorough exterior and interior cleaning, including vacuuming and dashboard polishing.",
    price: "HKD 200",
  },
  {
    id: 3,
    title: "Deluxe Car Wash",
    description: "Our Deluxe Car Wash provides a comprehensive cleaning package with waxing and engine cleaning.",
    price: "HKD 300",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "John Doe",
    feedback: "ClicknWash provided an excellent service. My car looks brand new!",
    avatar: "/images/avatar1.jpg",
  },
  {
    id: 2,
    name: "Jane Smith",
    feedback: "The team was professional and efficient. Highly recommend their services!",
    avatar: "/images/avatar2.jpg",
  },
  {
    id: 3,
    name: "Michael Lee",
    feedback: "Great attention to detail and customer service. Will definitely return.",
    avatar: "/images/avatar3.jpg",
  },
];

export const faqs: FAQ[] = [
  {
    id: 1,
    question: "What are your operating hours?",
    answer: "We operate from 8 AM to 8 PM, Monday to Sunday.",
  },
  {
    id: 2,
    question: "Do I need to book an appointment?",
    answer: "While walk-ins are welcome, we recommend booking an appointment for faster service.",
  },
  {
    id: 3,
    question: "What payment methods do you accept?",
    answer: "We accept cash, credit cards, and mobile payments.",
  },
];
```