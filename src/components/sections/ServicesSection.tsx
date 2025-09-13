```tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/layout/Container";
import { Grid } from "@/components/layout/Grid";
import { mockData } from "@/data/mockData";

interface Service {
  name: string;
  description: string;
  icon: string;
}

const services: Service[] = [
  {
    name: "Exterior Wash",
    description: "A thorough exterior wash to make your car shine like new.",
    icon: "/images/exterior-wash-icon.png",
  },
  {
    name: "Interior Cleaning",
    description: "Detailed cleaning of the car's interior to ensure a fresh and clean environment.",
    icon: "/images/interior-cleaning-icon.png",
  },
  {
    name: "Full Service",
    description: "Comprehensive cleaning service covering both interior and exterior.",
    icon: "/images/full-service-icon.png",
  },
  {
    name: "Wax & Polish",
    description: "Enhance the look of your car with our professional wax and polish service.",
    icon: "/images/wax-polish-icon.png",
  },
  {
    name: "Engine Cleaning",
    description: "Keep your engine in top condition with our detailed engine cleaning service.",
    icon: "/images/engine-cleaning-icon.png",
  },
];

export const ServicesSection = () => {
  return (
    <section id="services" className="py-12 bg-white">
      <Container>
        <h2 className="text-3xl font-bold text-center text-yellow-500 mb-8">
          Our Services
        </h2>
        <Grid className="gap-8">
          {services.map((service, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="flex items-center justify-center">
                <img
                  src={service.icon}
                  alt={`${service.name} icon`}
                  className="w-16 h-16 mb-4"
                />
              </CardHeader>
              <CardContent className="text-center">
                <CardTitle className="text-xl font-semibold text-yellow-500">
                  {service.name}
                </CardTitle>
                <p className="text-gray-700 mt-2">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </Grid>
      </Container>
    </section>
  );
};

export default ServicesSection;
```