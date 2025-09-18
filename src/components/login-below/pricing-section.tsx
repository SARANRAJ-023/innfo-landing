"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Info, Diamond } from "lucide-react";

export function PricingSection() {
  const [isYearly, setIsYearly] = useState(true);

 const plans = [
  {
    name: "Free",
    badge: {
      text: "No credit card required",
      variant: "secondary" as const,
      color: "bg-red-50 text-red-600 border-red-200",
      icon: "🚫",
    },
    description:
      "Essential tools for small PGs and hostels to get started with digital management.",
    price: { monthly: 0, yearly: 0 },
    yearlyTotal: 0,
    commitment: "Always free, no commitment",
    buttonText: "Get Started",
    buttonVariant: "outline" as const,
    cardBg: "bg-gray-100",
    keyFeatures: [
      "Up to 10 tenant records",
      "Basic room/bed allocation",
      "Generate up to 5 rent/expense reports",
    ],
    includedFeatures: [
      "Tenant profiles with contact info",
      "Track room occupancy status",
      "Basic rent collection records",
      "Simple expense tracking",
    ],
  },
  {
    name: "Plus",
    badge: {
      text: "Most popular",
      variant: "default" as const,
      color: "bg-[#5c0c99] text-white",
      icon: "⭐",
    },
    description:
      "Perfect for mid-sized PGs with advanced automation, unlimited tenants, and streamlined operations.",
    price: { monthly: 400, yearly: 300 }, // 25% discount for yearly
    yearlyTotal: 3600, // 300 * 12
    commitment: isYearly ? "₹3,600 billed annually" : "₹400 billed monthly",
    buttonText: "Get Started",
    buttonVariant: "default" as const,
    popular: true,
    cardBg: "bg-white",
    keyFeatures: [
      "Unlimited tenant records",
      "Automated rent reminders",
      "Generate up to 20 detailed reports",
      "Remove watermarks from reports",
    ],
    includedFeatures: [
      "Advanced analytics dashboard",
      "Maintenance request tracking",
      "Priority customer support",
      "Early access to new PG features",
    ],
  },
  {
    name: "Pro",
    badge: {
      text: "Most powerful",
      variant: "secondary" as const,
      color: "bg-orange-100 text-orange-600 border-orange-200",
      icon: "🔥",
    },
    description:
      "All-in-one solution for large PGs, hostels, and co-living spaces with premium automation and customization.",
    price: { monthly: 750, yearly: 563 }, // 25% discount for yearly
    yearlyTotal: 6750, // 563 * 12
    commitment: isYearly ? "₹6,750 billed annually" : "₹750 billed monthly",
    buttonText: "Get Started",
    buttonVariant: "default" as const,
    cardBg: "bg-gray-100",
    keyFeatures: [
      "Unlimited tenants & properties",
      "Automated invoicing & receipts",
      "Generate unlimited financial reports",
      "Premium workflow automation",
      
    ],
    includedFeatures: [
      "Custom branding (logo, receipts, reports)",
      "Multi-property & building management",
      "Advanced financial analytics",
      "Custom domain & white-label support",
      "Integration with payment gateways",
    ],
  },
];


  return (
    <div className="min-h-screen  py-16" id="PricingSection">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
            Choose the plan that's right for you
          </h1>

          {/* Monthly/Yearly Toggle Tabs */}
          <div className="flex items-center justify-center mb-6">
            <div className="bg-white/90 backdrop-blur-sm rounded-full p-1 shadow-lg border border-white/50">
              <button
                onClick={() => setIsYearly(false)}
                className={`px-8 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                  !isYearly
                    ? "bg-white text-gray-900 shadow-md transform scale-105"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Pay monthly
              </button>
              <button
                onClick={() => setIsYearly(true)}
                className={`px-8 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                  isYearly
                    ? "bg-white text-gray-900 shadow-md transform scale-105"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Pay yearly
              </button>
            </div>
          </div>

          {/* Yearly Savings Badge */}
          {isYearly && (
            <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-6 py-3 rounded-full text-sm font-medium border border-green-200 animate-pulse">
              Save up to 25% with a yearly plan ✨
            </div>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-0 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={plan.name}
              className={`
                relative overflow-hidden transition-all duration-300 hover:shadow-xl
                ${index === 0 ? "lg:rounded-l-2xl lg:rounded-r-none" : ""}
                ${
                  index === 1
                    ? "lg:rounded-2xl border-l-0 border-r-0 lg:border-l lg:border-r"
                    : ""
                }
                ${
                  index === 2
                    ? "lg:rounded-r-2xl lg:rounded-l-none border-l-0 lg:border-l"
                    : ""
                }
                ${
                  plan.popular
                    ? "ring-2 ring-[#5c0c99] z-10 scale-[1.02] shadow-2xl"
                    : "border border-gray-200"
                }
                ${plan.cardBg}
              `}
            >
              {/* Badge */}
              <div className="absolute top-4 right-4">
                <Badge
                  className={`${plan.badge.color} px-3 py-1 text-xs font-semibold rounded-full`}
                >
                  {plan.badge.icon} {plan.badge.text}
                </Badge>
              </div>

              <CardHeader className="pt-16 pb-6 px-6">
                <CardTitle className="text-3xl font-bold text-gray-900 mb-3 text-left">
                  {plan.name}
                </CardTitle>
                <CardDescription className="text-gray-600 text-sm leading-relaxed text-left">
                  {plan.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="px-6 pb-8 space-y-6">
                {/* Pricing */}
                <div className="text-left">
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="text-5xl font-bold text-gray-900">
                      ₹{isYearly ? plan.price.yearly : plan.price.monthly}
                    </span>
                    <span className="text-gray-500 text-sm ml-2">
                      / per seat / per month
                    </span>
                  </div>
                  {/* Show original price with strikethrough if yearly and not free plan */}
                  {isYearly && plan.price.monthly > 0 && (
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-gray-400 text-sm line-through">
                        ₹{plan.price.monthly}/month
                      </span>
                      <Badge className="bg-green-100 text-green-700 text-xs px-2 py-0">
                        25% OFF
                      </Badge>
                    </div>
                  )}
                  <p className="text-gray-500 text-sm font-medium">
                    {isYearly
                      ? plan.commitment.replace(
                          plan.yearlyTotal.toString(),
                          (plan.price.yearly * 12).toString()
                        )
                      : plan.commitment}
                  </p>
                </div>

                {/* CTA Button */}
                <Button
                  className={`
                    w-full py-4 text-sm font-semibold rounded-xl transition-all duration-300
                    ${
                      plan.buttonVariant === "default"
                        ? "bg-[#5c0c99] hover:from-[#4c0a85] hover:to-[#6d28d9] text-white shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                        : "bg-white border-2 border-gray-200 text-gray-900 hover:bg-gray-50 hover:border-gray-300"
                    }
                  `}
                  variant={plan.buttonVariant}
                >
                  {plan.buttonText}
                </Button>

                {/* Key Features */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-4 text-sm text-left">
                    Key features
                  </h4>
                  <ul className="space-y-3">
                    {plan.keyFeatures.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Diamond className="w-4 h-4 text-[#5c0c99] mt-0.5 flex-shrink-0 fill-[#5c0c99]" />
                        <span className="text-gray-700 text-sm flex items-center gap-2 leading-relaxed">
                          {typeof feature === "string" ? feature : feature.text}
                          {typeof feature === "object" && feature.badge && (
                            <Badge className="text-xs bg-green-50 text-green-600 border-green-200 px-2 py-0">
                              {feature.badge}
                            </Badge>
                          )}
                          {typeof feature === "string" &&
                            (feature.includes("Advanced") ||
                              feature.includes("API")) && (
                              <Info className="w-3 h-3 text-gray-400" />
                            )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Included Features */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-4 text-sm text-left">
                    {index === 0
                      ? "Free plan includes..."
                      : `Includes everything in ${
                          index === 1 ? "Free" : "Plus"
                        }, and...`}
                  </h4>
                  <ul className="space-y-3">
                    {plan.includedFeatures.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700 text-sm flex items-center gap-2 leading-relaxed">
                          {feature}
                          {(feature.includes("analytics") ||
                            feature.includes("branding") ||
                            feature.includes("integration")) && (
                            <Info className="w-3 h-3 text-gray-400" />
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
