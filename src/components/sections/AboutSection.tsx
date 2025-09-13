```tsx
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Container } from "@/components/layout/Container";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const AboutSection: React.FC = () => {
  return (
    <section className="bg-white py-16">
      <Container>
        <Card className="bg-yellow-50 shadow-lg">
          <CardHeader>
            <CardTitle className="text-yellow-700 text-3xl font-bold text-center">
              About ClicknWash
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="text-center">
              <p className="text-lg text-gray-700">
                ClicknWash is a professional car wash company based in Hong Kong, dedicated to providing top-notch car cleaning services. Our mission is to deliver convenience and quality through our innovative mobile app, allowing car owners to book services effortlessly.
              </p>
            </div>
            <Accordion type="single" collapsible>
              <AccordionItem value="history">
                <AccordionTrigger className="text-yellow-700 font-semibold">
                  Company History and Mission
                </AccordionTrigger>
                <AccordionContent className="text-gray-700">
                  <p>
                    Founded in 2010, ClicknWash started as a small local car wash service. Over the years, we have grown into a leading provider in Hong Kong, known for our commitment to customer satisfaction and environmental responsibility. Our mission is to make car washing accessible and eco-friendly, ensuring every vehicle looks its best while minimizing our carbon footprint.
                  </p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="achievements">
                <AccordionTrigger className="text-yellow-700 font-semibold">
                  Key Achievements and Milestones
                </AccordionTrigger>
                <AccordionContent className="text-gray-700">
                  <ul className="list-disc list-inside">
                    <li>2012: Expanded to multiple locations across Hong Kong.</li>
                    <li>2015: Launched our mobile app, revolutionizing the booking process.</li>
                    <li>2018: Achieved ISO certification for quality and environmental management.</li>
                    <li>2022: Celebrated serving over 100,000 satisfied customers.</li>
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>
      </Container>
    </section>
  );
};

export default AboutSection;
```