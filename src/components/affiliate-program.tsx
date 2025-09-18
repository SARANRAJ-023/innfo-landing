import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import {
  Play,
  DollarSign,
  Clock,
  Package,
  Shield,
  FileText,
  CreditCard,
} from "lucide-react";
import LandingPageHeader from "@/components/login-below/landing-header-section"
import FAQSection from "./login-below/faq-section";
import LandingPageFooter from "./login-below/landing-page-footer";
import TestimonialsSection from "./login-below/testimonials-section";

export default function AffiliatePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <LandingPageHeader />

      {/* Promotional Banner */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center text-sm">
           
            <Button
              variant="link"
              className="text-white underline ml-2 p-0 h-auto"
            >
              Get Deal →
            </Button>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Become a JoggAI Affiliate
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Monetize your influence and earn 30% commission for each customer
            you bring to JoggAI.
          </p>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg">
            Apply Now
          </Button>
        </div>
      </section>

      {/* How to Get Started */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            How to Get Started
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center p-8 border-2 hover:border-blue-200 transition-colors">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Badge className="bg-blue-600 text-white text-sm px-3 py-1">
                  STEP 1
                </Badge>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Join the Program
              </h3>
              <p className="text-gray-600 mb-6">
                Apply to become a JoggAI affiliate and start promoting a free
                application.
              </p>
            </Card>

            <Card className="text-center p-8 border-2 hover:border-blue-200 transition-colors">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Badge className="bg-blue-600 text-white text-sm px-3 py-1">
                  STEP 2
                </Badge>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Share Your Exclusive Link
              </h3>
              <p className="text-gray-600 mb-6">
                Get your unique affiliate link and start sharing it with your
                audience to track the progress on dashboard.
              </p>
            </Card>

            <Card className="text-center p-8 border-2 hover:border-blue-200 transition-colors">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Badge className="bg-blue-600 text-white text-sm px-3 py-1">
                  STEP 3
                </Badge>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Earn 30% on Each Sale!
              </h3>
              <p className="text-gray-600 mb-6">
                Earn 30% commission for every paying customer you refer.
              </p>
            </Card>
          </div>
          <div className="text-center mt-12">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
              Apply Now
            </Button>
          </div>
        </div>
      </section>

   <TestimonialsSection />

      {/* About Affiliate Program */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            About JoggAI Affiliate Program
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Commission
              </h3>
              <p className="text-gray-600 text-sm">
                Leverage the full potential of your influence with a 30%
                commission on your referrals' monthly payments for the first 12
                months.
              </p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Cookie Period
              </h3>
              <p className="text-gray-600 text-sm">Our 30-day cookie period.</p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Package className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Promotional Kit
              </h3>
              <p className="text-gray-600 text-sm">
                Access banners, logos and promotional materials to promote
                JoggAI effectively.
              </p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Restrictions
              </h3>
              <p className="text-gray-600 text-sm">
                Prohibited strategies, including via search engines, social
                media advertising, or brand keyword targeting are not allowed.
              </p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                <FileText className="w-6 h-6 text-teal-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Program Agreement
              </h3>
              <p className="text-gray-600 text-sm">
                Click here to review the Affiliate Terms of Service to ensure
                before you apply.
              </p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <CreditCard className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Payments
              </h3>
              <p className="text-gray-600 text-sm">
                Payments will be processed by the 5th of each month. Receive via
                a $50 USD minimum auto-payment, primarily via PayPal, with a
                30-day payment lag to account for transaction fees.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <FAQSection />

      {/* Footer */}
   <LandingPageFooter />
    </div>
  );
}
