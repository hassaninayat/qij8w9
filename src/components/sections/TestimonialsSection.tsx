```tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Container } from "@/components/layout/Container";

type Testimonial = {
  quote: string;
  name: string;
  image: string;
};

const testimonials: Testimonial[] = [
  {
    quote: "ClicknWash transformed my car! The service was quick and the team was professional. Highly recommend!",
    name: "John Doe",
    image: "/images/john-doe.jpg",
  },
  {
    quote: "Fantastic experience! My car looks brand new. The app makes booking so easy.",
    name: "Jane Smith",
    image: "/images/jane-smith.jpg",
  },
  {
    quote: "Best car wash in Hong Kong! The attention to detail is unmatched.",
    name: "Michael Lee",
    image: "/images/michael-lee.jpg",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-12 bg-white">
      <Container>
        <h2 className="text-3xl font-bold text-center text-yellow-600 mb-8">
          What Our Customers Say
        </h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="shadow-lg">
              <CardHeader className="flex items-center space-x-4">
                <Avatar>
                  <AvatarImage src={testimonial.image} alt={testimonial.name} />
                  <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <CardTitle className="text-lg font-semibold">
                  {testimonial.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">{testimonial.quote}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default TestimonialsSection;
```