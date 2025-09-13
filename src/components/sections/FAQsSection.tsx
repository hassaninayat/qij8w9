import React from "react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { Container } from "@/components/layout/Container";

type FAQ = {
  question: string;
  answer: string;
};

const faqs: FAQ[] = [
  {
    question: "What services does ClicknWash offer?",
    answer:
      "ClicknWash offers a range of professional car wash services including exterior wash, interior cleaning, waxing, and detailing. We ensure your car looks as good as new.",
  },
  {
    question: "How can I book a car wash service?",
    answer:
      "You can easily book a car wash service through our mobile app available on both iOS and Android platforms. Simply download the app, choose your service, and schedule a time.",
  },
  {
    question: "Where is ClicknWash located?",
    answer:
      "We are based in Hong Kong and offer our services across various locations in the city. Check our app for the nearest service point to you.",
  },
  {
    question: "What are the operating hours?",
    answer:
      "Our services are available from 8:00 AM to 8:00 PM, Monday to Sunday. We strive to accommodate your schedule as best as we can.",
  },
  {
    question: "Do you offer any discounts or loyalty programs?",
    answer:
      "Yes, we offer a loyalty program through our app where you can earn points with each service and redeem them for discounts on future washes.",
  },
];

const FAQsSection: React.FC = () => {
  return (
    <section className="bg-white py-12">
      <Container>
        <h2 className="text-3xl font-bold text-yellow-500 text-center mb-8">
          Frequently Asked Questions
        </h2>
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-lg font-medium text-gray-800 hover:text-yellow-500">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-600">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  );
};

export default FAQsSection;