"use client";

import { useState, useEffect } from "react";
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
import { useRouter } from "next/navigation";

interface Package {
  package_id: number;
  plan_name: string;
  price_inr: number;
  price_usd: string;
  features: string;
  days: number;
  status: number;
}

interface Plan {
  name: string;
  badge: {
    text: string;
    variant: "default" | "secondary";
    color: string;
  };
  description: string;
  price: number;
  duration: string;
  commitment: string;
  buttonText: string;
  buttonVariant: "default" | "outline";
  popular?: boolean;
  cardBg: string;
  keyFeatures: string[];
  includedFeatures: string[];
}

export default function PricingSection() {
  const router = useRouter();
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const response = await fetch('https://innfo.top/App/api.php?gofor=packageslist');
        const packages: Package[] = await response.json();

        // Free trial package
        const freeTrialPackage: Package = {
          package_id: 0,
          plan_name: "Free Trial",
          price_inr: 0,
          price_usd: "0",
          features: "Try all premium features; No payment required; Cancel anytime; Full access for 15 days",
          days: 15,
          status: 1
        };

        // Combine free trial with API packages
        const allPackages = [freeTrialPackage, ...packages.filter(pkg => pkg.status === 1)];

        // Transform to match your existing structure
        const transformedPlans: Plan[] = allPackages.map((pkg, index) => {
          const features = pkg.features.split(';').map(f => f.trim());

          if (pkg.package_id === 0) {
            // Free trial plan
            return {
              name: pkg.plan_name,
              badge: {
                text: "No credit card required",
                variant: "secondary" as const,
                color: "bg-red-50 text-red-600 border-red-200",
              },
              description: "Try all premium features for free with no commitment required.",
              price: pkg.price_inr,
              duration: `${pkg.days} Days`,
              commitment: "Always free, no commitment",
              buttonText: "Start Free Trial",
              buttonVariant: "outline" as const,
              cardBg: "bg-gray-100",
              keyFeatures: features.slice(0, 4),
              includedFeatures: features.slice(4) || [],
            };
          } else if (index === 1) {
            // First paid plan - make it popular
            return {
              name: pkg.plan_name,
              badge: {
                text: "Most popular",
                variant: "default" as const,
                color: "bg-[#5c0c99] text-white",
              },
              description: "Perfect for mid-sized PGs with advanced automation and streamlined operations.",
              price: pkg.price_inr,
              duration: `${pkg.days} Days`,
              commitment: `₹${pkg.price_inr} for ${pkg.days} days`,
              buttonText: "Get Started",
              buttonVariant: "default" as const,
              popular: true,
              cardBg: "bg-white",
              keyFeatures: features.slice(0, 4),
              includedFeatures: features.slice(4) || [],
            };
          } else {
            // Other paid plans
            return {
              name: pkg.plan_name,
              badge: {
                text: "Most powerful",
                variant: "secondary" as const,
                color: "bg-orange-100 text-orange-600 border-orange-200",
              },
              description: "All-in-one solution for large PGs, hostels, and co-living spaces with premium automation.",
              price: pkg.price_inr,
              duration: `${pkg.days} Days`,
              commitment: `₹${pkg.price_inr} for ${pkg.days} days`,
              buttonText: "Get Started",
              buttonVariant: "default" as const,
              cardBg: "bg-gray-100",
              keyFeatures: features.slice(0, 4),
              includedFeatures: features.slice(4) || [],
            };
          }
        });

        setPlans(transformedPlans);
      } catch (error) {
        console.error('Error fetching packages:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen py-16" id="PricingSection">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
              Choose the plan that's right for you
            </h1>
            <div className="flex justify-center items-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#5c0c99]"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-16" id="PricingSection">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
            Choose the plan that's right for you
          </h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-0 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={plan.name}
              className={`
                relative overflow-hidden transition-all duration-300 hover:shadow-xl
                ${index === 0 ? "lg:rounded-l-2xl lg:rounded-r-none" : ""}
                ${index === 1
                  ? "lg:rounded-2xl border-l-0 border-r-0 lg:border-l lg:border-r"
                  : ""
                }
                ${index === 2
                  ? "lg:rounded-r-2xl lg:rounded-l-none border-l-0 lg:border-l"
                  : ""
                }
                ${plan.popular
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
                  {plan.badge.text}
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
                      ₹{plan.price}
                    </span>
                    <span className="text-gray-500 text-sm ml-2">
                      / {plan.duration}
                    </span>
                  </div>
                  <p className="text-gray-500 text-sm font-medium">
                    {plan.commitment}
                  </p>
                </div>

                {/* CTA Button */}
                <Button
                  onClick={() => router.push("/download")}
                  className={`
                    w-full py-4 text-sm font-semibold rounded-xl transition-all duration-300 cursor-pointer
                    ${plan.buttonVariant === "default"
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
                          {feature}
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
