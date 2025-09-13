import { FC } from "react";
import { Link } from "react-router-dom";
import { Container } from "@/components/layout/Container";
import { Grid } from "@/components/layout/Grid";
import { Badge } from "@/components/ui/badge";

const Footer: FC = () => {
  return (
    <footer className="bg-white text-gray-800 py-8">
      <Container>
        <Grid className="grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h2 className="text-xl font-bold text-yellow-600">ClicknWash</h2>
            <p className="mt-2">
              We are a professional car wash company based in Hong Kong,
              dedicated to providing top-notch services to car owners.
            </p>
            <address className="mt-4 not-italic">
              <p>123 Car Wash Lane</p>
              <p>Kowloon, Hong Kong</p>
              <p>Email: <a href="mailto:info@clicknwash.hk" className="text-yellow-600">info@clicknwash.hk</a></p>
              <p>Phone: <a href="tel:+85212345678" className="text-yellow-600">+852 1234 5678</a></p>
            </address>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="mt-2 space-y-2">
              <li><Link to="/services" className="hover:text-yellow-600">Services</Link></li>
              <li><Link to="/about" className="hover:text-yellow-600">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-yellow-600">Contact</Link></li>
              <li><Link to="/faqs" className="hover:text-yellow-600">FAQs</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Follow Us</h3>
            <ul className="mt-2 space-y-2">
              <li>
                <a href="https://facebook.com/clicknwash" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-600">
                  Facebook
                </a>
              </li>
              <li>
                <a href="https://twitter.com/clicknwash" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-600">
                  Twitter
                </a>
              </li>
              <li>
                <a href="https://instagram.com/clicknwash" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-600">
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </Grid>
        <div className="mt-8 text-center">
          <Badge className="bg-yellow-600 text-white">Download Our App</Badge>
          <p className="mt-2">Book your car wash on the go with our mobile app.</p>
        </div>
        <div className="mt-8 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} ClicknWash. All rights reserved.
        </div>
      </Container>
    </footer>
  );
};

export default Footer;