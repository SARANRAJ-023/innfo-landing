"use client";

import { useState, ChangeEvent } from "react";
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { X, Loader } from "lucide-react";
import { Input } from "@/components/ui/input";
import toast, { Toaster } from "react-hot-toast";

interface LoginChatCardProps {
    onClose: () => void;
}

const LoginChatCard: React.FC<LoginChatCardProps> = ({ onClose }) => {
    const [message, setMessage] = useState("");
    const [email, setEmail] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleMessageChange = (e: ChangeEvent<HTMLTextAreaElement>) =>
        setMessage(e.target.value);

    const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) =>
        setEmail(e.target.value);

    const handleSubmit = async () => {
        if (isSubmitting) return;

        try {
            setIsSubmitting(true);

            const payload = {
                gofor: "needhelp",
                category: "general_query",
                description: message,
                name: "",
                email,
                mobileno: "",
            };

            toast.success("Enquiry submitted successfully.\nWe will get back in 24 hours.", {
                duration: 5000,
                style: { whiteSpace: "pre-line" },
            });

            onClose();

            await (payload);
        } catch (error) {
            toast.error("Failed to submit enquiry");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            <Card className="w-full shadow-lg">
                <CardHeader>
                    <CardTitle className="flex justify-between items-start text-lg">
                        <div>
                            <div>Need Help? We&apos;re Here for You!</div>
                            <div className="text-gray-400 text-sm font-thin">
                                Have questions before registering? Submit your enquiry, and we&apos;ll assist you promptly!
                            </div>
                        </div>
                        <Button variant="ghost" size="sm" onClick={onClose}>
                            <X className="h-4 w-4" />
                        </Button>
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 max-h-[400px] overflow-auto">
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                            id="email"
                            type="email"
                            value={email}
                            onChange={handleEmailChange}
                            placeholder="Enter your email"
                            className="bg-white"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="message">Your Doubt</Label>
                        <Textarea
                            id="message"
                            value={message}
                            onChange={handleMessageChange}
                            placeholder="Type your message here"
                            rows={4}
                        />
                    </div>
                </CardContent>
                <CardFooter>
                    <Button
                        onClick={handleSubmit}
                        disabled={isSubmitting || !message || !email}
                        className="w-full"
                    >
                        {isSubmitting ? (
                            <div className="flex items-center gap-2">
                                <Loader className="h-4 w-4 animate-spin" />
                                <span>Submitting...</span>
                            </div>
                        ) : (
                            "Submit"
                        )}
                    </Button>
                </CardFooter>
            </Card>
            <Toaster />
        </>
    );
};

export default LoginChatCard;
