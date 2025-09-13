```tsx
import React from "react";
import { Button } from "@/components/ui/button";

type HeroSectionProps = {
  headline: string;
  subheadline: string;
  ctaText: string;
  backgroundImageUrl: string;
};

const HeroSection: React.FC<HeroSectionProps> = ({
  headline = "Welcome to ClicknWash",
  subheadline = "Professional Car Wash Services in Hong Kong",
  ctaText = "Download Our App",
  backgroundImageUrl = "https://via.placeholder.com/1920x1080",
}) => {
  return (
    <section
      className="relative flex items-center justify-center h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${backgroundImageUrl})` }}
      aria-label="Hero section with a call-to-action"
    >
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="relative z-10 text-center text-white px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">{headline}</h1>
        <p className="text-lg md:text-2xl mb-8">{subheadline}</p>
        <Button
          variant="default"
          size="lg"
          className="bg-yellow-500 hover:bg-yellow-600 text-black"
          onClick={() => window.location.href = "#download"}
        >
          {ctaText}
        </Button>
      </div>
    </section>
  );
};

export default HeroSection;
```