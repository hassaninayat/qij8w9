```tsx
import React from 'react';
import { Button } from "@/components/ui/button";
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink } from "@/components/ui/navigation-menu";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerClose } from "@/components/ui/drawer";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

const Header: React.FC = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!isMobileMenuOpen);
  };

  const navigationItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
    { name: 'FAQs', href: '#faqs' },
  ];

  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center">
          <Avatar className="mr-3">
            <AvatarImage src="/logo.png" alt="ClicknWash Logo" />
            <AvatarFallback>CNW</AvatarFallback>
          </Avatar>
          <span className="text-xl font-bold text-yellow-500">ClicknWash</span>
        </div>
        <nav className="hidden md:flex space-x-6">
          {navigationItems.map((item) => (
            <a key={item.name} href={item.href} className="text-gray-700 hover:text-yellow-500">
              {item.name}
            </a>
          ))}
        </nav>
        <div className="md:hidden">
          <Button variant="outline" onClick={toggleMobileMenu}>
            Menu
          </Button>
        </div>
      </div>
      <Drawer open={isMobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Menu</DrawerTitle>
            <DrawerClose asChild>
              <Button variant="outline" onClick={toggleMobileMenu}>Close</Button>
            </DrawerClose>
          </DrawerHeader>
          <nav className="flex flex-col space-y-4 p-4">
            {navigationItems.map((item) => (
              <a key={item.name} href={item.href} className="text-gray-700 hover:text-yellow-500">
                {item.name}
              </a>
            ))}
          </nav>
        </DrawerContent>
      </Drawer>
    </header>
  );
};

export default Header;
```