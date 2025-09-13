import React from "react";
import { useForm } from "@/hooks/useForm";
import { FormInput } from "@/components/forms/FormInput";
import { FormTextarea } from "@/components/forms/FormTextarea";
import { Button } from "@/components/ui/button";

const ContactForm: React.FC = () => {
  const { values, handleChange, handleSubmit, errors } = useForm({
    initialValues: { name: "", email: "", message: "" },
    onSubmit: (values) => {
      console.log("Form submitted:", values);
    },
    validate: (values) => {
      const errors: { name?: string; email?: string; message?: string } = {};
      if (!values.name) errors.name = "Name is required";
      if (!values.email) errors.email = "Email is required";
      if (!values.message) errors.message = "Message is required";
      return errors;
    },
  });

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-lg mx-auto p-6 bg-white shadow-md rounded-md"
      aria-label="Contact form for ClicknWash"
    >
      <h2 className="text-2xl font-bold text-center mb-4 text-yellow-500">
        Contact Us
      </h2>
      <FormInput
        id="name"
        name="name"
        type="text"
        placeholder="Your Name"
        value={values.name}
        onChange={handleChange}
        error={errors.name}
        aria-label="Name"
        className="mb-4"
      />
      <FormInput
        id="email"
        name="email"
        type="email"
        placeholder="Your Email"
        value={values.email}
        onChange={handleChange}
        error={errors.email}
        aria-label="Email"
        className="mb-4"
      />
      <FormTextarea
        id="message"
        name="message"
        placeholder="Your Message"
        value={values.message}
        onChange={handleChange}
        error={errors.message}
        aria-label="Message"
        className="mb-4"
      />
      <Button type="submit" className="w-full bg-yellow-500 text-white">
        Send Message
      </Button>
    </form>
  );
};

export default ContactForm;