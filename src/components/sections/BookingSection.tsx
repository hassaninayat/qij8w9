```tsx
import React from "react";
import { Container } from "@/components/layout/Container";
import { FormInput } from "@/components/forms/FormInput";
import { Button } from "@/components/ui/button";
import { useForm } from "@/hooks/useForm";

const BookingSection: React.FC = () => {
  const { formData, handleInputChange, handleSubmit } = useForm({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
  });

  const onSubmit = () => {
    // Handle form submission, e.g., send data to server
    console.log("Form submitted", formData);
  };

  return (
    <section id="booking" className="py-12 bg-white">
      <Container>
        <div className="max-w-lg mx-auto text-center">
          <h2 className="text-3xl font-bold text-yellow-500">Book an Appointment</h2>
          <p className="mt-4 text-gray-600">
            Schedule your car wash appointment with ClicknWash. We offer professional services right at your convenience.
          </p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 max-w-md mx-auto space-y-6">
          <FormInput
            label="Name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            required
          />
          <FormInput
            label="Email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            required
          />
          <FormInput
            label="Phone"
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            required
          />
          <FormInput
            label="Date"
            type="date"
            name="date"
            value={formData.date}
            onChange={handleInputChange}
            required
          />
          <FormInput
            label="Time"
            type="time"
            name="time"
            value={formData.time}
            onChange={handleInputChange}
            required
          />
          <Button type="submit" className="w-full bg-yellow-500 text-white hover:bg-yellow-600">
            Book Now
          </Button>
        </form>
      </Container>
    </section>
  );
};

export default BookingSection;
```