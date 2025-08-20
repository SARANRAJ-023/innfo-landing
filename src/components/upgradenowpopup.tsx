"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FeatureAssessment, Mockin } from "@/assets";
import useFetchUserDetails from "@/hooks/useFetchUserDetails";
import Spinner from "./overlay";
import { Crown, Loader2, Check, X } from "lucide-react";
import { Button } from "./ui/button";
import { upgradeplan } from "@/services/pricingService";
import { RazorpayOptions, RazorpayResponse } from "../app/app/pricing/_components/pricing-component";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import Image from "next/image";
import expertsectionimg from "@/assets/Insights/expertsection.png";

declare global {
    interface Window {
        Razorpay: new (options: RazorpayOptions) => {
            on(event: string, callback: (response: any) => void): unknown;
            open: () => void;
        };
    }
}

interface UpgradeNowPopupProps {
    onClose: () => void;
}

export default function UpgradeNowPopup({ onClose }: UpgradeNowPopupProps) {
    const { loading, userDetails } = useFetchUserDetails();
    const [activeTab, setActiveTab] = useState("assessment");
    const [paymentLoading, setPaymentLoading] = useState(false);
    const router = useRouter();

    const upgradePackage = async () => {
        if (!userDetails) return;

        setPaymentLoading(true);
        try {
            const response = await upgradeplan({ user_id: userDetails.user_id });

            const options: RazorpayOptions = {
                key: "rzp_live_J4GuuYTXoI4jGW",
                currency: "INR",
                name: "Qualifit",
                description: `Upgrade package`,
                order_id: response.order_id,
                handler: (resp: RazorpayResponse) => {
                    verifyPayment(resp, response.order_id);
                },
                prefill: {
                    name: userDetails.name,
                    email: userDetails.email,
                    contact: userDetails.mobileno,
                },
                theme: {
                    color: "#F37254",
                },
                modal: {
                    ondismiss: () => {
                        setPaymentLoading(false);
                    },
                },
            };

            const rzp = new window.Razorpay(options);

            rzp.on("payment.failed", (response: any) => {
                setPaymentLoading(false);
                console.error("Payment failed:", response.error);
                toast.error(response.error.description || "Payment failed");
            });

            rzp.open();
        } catch (error) {
            setPaymentLoading(false);
            console.error("Error upgrading package:", error);
            toast.error("Failed to upgrade package");
        }
    };

    const verifyPayment = async (
        razorpayResponse: RazorpayResponse,
        order_id: string
    ) => {
        try {
            const response = await fetch("https://qualifit.top/App/upgverify.php", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    razorpay_payment_id: razorpayResponse.razorpay_payment_id,
                    razorpay_order_id: order_id,
                    razorpay_signature: razorpayResponse.razorpay_signature,
                }),
            });

            const data = await response.json();

            if (
                data.response === "Payment Successful" ||
                data.response === "Payment Successful & User Upgraded"
            ) {
                router.push(`/thanks?order_id=${order_id}`);
            } else {
                toast.error("Payment Verification Failed");
                setPaymentLoading(false);
            }
        } catch (error) {
            setPaymentLoading(false);
            console.error("Error during payment verification:", error);
            toast.error(
                "An error occurred during payment verification. Please contact support."
            );
        }
    };

    if (loading) {
        return <Spinner />;
    }

    if (!userDetails) {
        return <p className="text-center text-red-500">Error loading user details.</p>;
    }

    const featureContent = [
        {
            id: "assessment",
            title: "Role Specific Assessment Test",
            description:
                "Qualifit's AI-driven Assessment feature evaluates your skills and job suitability through role-based quizzes, helping you understand your strengths and areas for improvement.",
            benefits: [
                "AI-Backed Skill Analysis",
                "Personalized Role Recommendations",
                "Real-Time Performance Insights",
            ],
            imageSrc: FeatureAssessment,
            imageAlt: "Role Specific Assessment Test",
        },
        {
            id: "mockinterview",
            title: "Mock Interview by QBot",
            description:
                "Qualifit's Mock Interview simulates real interview scenarios using AI, providing instant feedback to help you improve your responses and boost confidence.",
            benefits: [
                "AI-Powered Questioning",
                "Instant Feedback & Scoring",
                "Improved Interview Readiness",
            ],
            imageSrc: Mockin,
            imageAlt: "Mock Interview by QBot",
        },
    ];

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-40 p-4">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-4xl relative overflow-y-auto max-h-[90vh]">
                {/* Close button - consistent position */}
                <button
                    className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 z-10 bg-white rounded-full p-1 hover:bg-gray-100 transition-colors"
                    onClick={onClose}
                    aria-label="Close"
                >
                    <X className="w-5 h-5" />
                </button>

                <div className="p-4 sm:p-6 md:p-8">
                    {userDetails.package_id === 1 ? (
                        <div>
                            <Tabs defaultValue="assessment" value={activeTab} onValueChange={setActiveTab}>
                                <TabsList className="grid grid-cols-3 mb-4 rounded-full w-full max-w-4xl mx-auto">
                                    <TabsTrigger value="assessment" className="text-xs sm:text-sm md:text-base font-medium py-2">Assessment</TabsTrigger>
                                    <TabsTrigger value="mockin" className="text-xs sm:text-sm md:text-base font-medium py-2">Mockin</TabsTrigger>
                                    <TabsTrigger value="talk-to-expert" className="text-xs sm:text-sm md:text-base font-medium py-2">Talk to Expert</TabsTrigger>
                                </TabsList>

                                <TabsContent value="assessment">
                                    <FeatureTab content={featureContent[0]} />
                                </TabsContent>

                                <TabsContent value="mockin">
                                    <FeatureTab content={featureContent[1]} />
                                </TabsContent>

                                <TabsContent value="talk-to-expert">
                                    <ExpertTab />
                                </TabsContent>
                            </Tabs>
                        </div>
                    ) : (
                        <div>
                            <ExpertTab />
                        </div>
                    )}

                    <div className="mt-6 flex justify-center md:justify-end">
                        <Button
                            variant="gradient"
                            className="flex items-center gap-2 px-4 py-2 rounded-md"
                            onClick={upgradePackage}
                            disabled={paymentLoading}
                        >
                            {paymentLoading ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                <Crown className="w-4 h-4" />
                            )}
                            <span>
                                {paymentLoading ? "Processing..." : "Upgrade Now"}
                            </span>
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Extract components for better organization
const FeatureTab = ({ content }) => {
    return (
        <section className="bg-white rounded-2xl relative flex flex-col lg:flex-row items-center gap-8 w-full mx-auto">
            {/* Content */}
            <div className="flex flex-col h-full justify-center w-full lg:w-3/5 space-y-4 text-left order-2 lg:order-1">
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-primary">{content.title}</h2>
                <p className="text-sm sm:text-base text-gray-500">{content.description}</p>
                <div className="space-y-2">
                    <h3 className="text-lg font-bold text-primary">Benefits:</h3>
                    <ul className="text-sm sm:text-base text-gray-500 space-y-1">
                        {content.benefits.map((benefit, index) => (
                            <li key={index} className="flex items-start">
                                <span className="text-primary mr-2">•</span> {benefit}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Image */}
            <div className="w-full lg:w-2/5 flex justify-center items-center order-1 lg:order-2">
                <Image
                    src={content.imageSrc || "/placeholder.svg"}
                    alt={content.imageAlt}
                    className="w-full h-auto max-w-xs"
                    width={300}
                    height={300}
                />
            </div>
        </section>
    );
};

const ExpertTab = () => {
    return (
        <div className="flex flex-col md:flex-row items-center justify-between gap-6  p-4 sm:p-0">
            {/* Left Column - Content */}
            <div className="space-y-4 text-center md:text-start w-full md:w-1/2 order-2 md:order-1">
                <div className="space-y-2">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary">
                        Talk to an Expert
                    </h2>
                    <p className="text-sm text-gray-600">
                        Talk to an Industry Expert to increase your confidence & elevate your interview performance.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
                <div className="w-28 h-28 flex flex-col p-4 items-center justify-center bg-[#EDE7FE] text-[#6E56CF] rounded-full text-center flex-shrink-0">
                        <span className="text-lg font-bold">30</span>
                        <span className="text-[10px] leading-tight text-center">
                            Minutes Audio/ Video Conferencing
                        </span>
                    </div>

                    <div className="bg-[#F4F1FE] p-3 rounded-lg text-sm space-y-2 flex flex-col items-start">
                        {[
                            "On-trend Tools Required",
                            "Industry Expectations",
                            "Necessary Certifications",
                            "Job Nature",
                        ].map((benefit, index) => (
                            <div key={index} className="flex items-center gap-2">
                                <div className="w-4 h-4 flex items-center justify-center bg-[#6E56CF] text-white rounded-full">
                                    <Check className="w-3 h-3" />
                                </div>
                                <span className="text-[#6E56CF] font-medium">{benefit}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <p className="text-[#6E56CF] text-sm md:text-base font-bold mt-3">
                    & lots of strategies to crack the interview
                </p>
            </div>

            {/* Right Column - Image */}
            <div className="w-full md:w-1/2 flex justify-center items-center order-1 md:order-2">
                <Image
                    src={expertsectionimg}
                    alt="Talk to an Expert"
                    className="w-full h-auto max-w-xs"
                    width={350}
                    height={350}
                    priority
                />
            </div>
        </div>
    );
};