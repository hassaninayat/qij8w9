import { ReactNode } from "react";

// Service Types
export type Service = {
  id: string;
  title: string;
  description: string;
  price: number;
  duration: string; // e.g., "30 mins"
};

// Testimonial Types
export type Testimonial = {
  id: string;
  customerName: string;
  feedback: string;
  rating: number; // e.g., 1 to 5
  customerImage: string; // URL to customer's image
};

// FAQ Types
export type FAQ = {
  id: string;
  question: string;
  answer: string;
};

// Form Field Types
export type FormField = {
  name: string;
  label: string;
  type: "text" | "email" | "textarea";
  placeholder: string;
  required: boolean;
};

// Contact Form Types
export type ContactForm = {
  fields: FormField[];
  onSubmit: (formData: Record<string, string>) => void;
};

// Booking Form Types
export type BookingForm = {
  fields: FormField[];
  onSubmit: (formData: Record<string, string>) => void;
};

// Section Types
export type SectionProps = {
  id: string;
  title: string;
  children: ReactNode;
};

// Exporting all types
export type {
  Service,
  Testimonial,
  FAQ,
  FormField,
  ContactForm,
  BookingForm,
  SectionProps,
};