import { Container } from "@/components/layout/Container"
import { ContactForm } from "@/components/forms/ContactForm"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

const ContactSection = () => {
  return (
    <section id="contact" className="py-16 bg-white">
      <Container>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-yellow-600">Contact Us</h2>
          <p className="mt-4 text-gray-600">
            Have questions or need more information? Reach out to us!
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="bg-yellow-50">
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center mb-4">
                <Avatar className="mr-4">
                  <AvatarImage src="/images/contact-avatar.png" alt="Contact Avatar" />
                  <AvatarFallback>CNW</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-lg font-semibold">ClicknWash</p>
                  <p className="text-gray-600">Professional Car Wash Services</p>
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-gray-700">
                  <strong>Email:</strong> contact@clicknwash.hk
                </p>
                <p className="text-gray-700">
                  <strong>Phone:</strong> +852 1234 5678
                </p>
                <p className="text-gray-700">
                  <strong>Address:</strong> 123 Car Wash Lane, Kowloon, Hong Kong
                </p>
              </div>
              <div className="mt-6">
                <Button variant="outline" className="border-yellow-600 text-yellow-600">
                  Get Directions
                </Button>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-yellow-50">
            <CardHeader>
              <CardTitle>Send Us a Message</CardTitle>
            </CardHeader>
            <CardContent>
              <ContactForm />
            </CardContent>
          </Card>
        </div>
      </Container>
    </section>
  )
}

export default ContactSection;