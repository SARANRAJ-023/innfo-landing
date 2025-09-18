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

    if (!email || !message) {
      toast.error("Please fill in all fields");
      return;
    }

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

      // TODO: Replace with actual API call
      // await fetch("https://innfo.top/App/api.php", { method: "POST", body: JSON.stringify(payload) })

      toast.success(
        "Enquiry submitted successfully.\nWe will get back in 24 hours.",
        {
          duration: 5000,
          style: { whiteSpace: "pre-line" },
        }
      );

      onClose();
    } catch (error) {
      toast.error("Failed to submit enquiry");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Card className="w-full max-w-md mx-auto shadow-xl bg-white rounded-2xl border border-gray-100">
        <CardHeader>
          <CardTitle className="flex justify-between items-start">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Need Help? We&apos;re Here for You!
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                Have questions before registering? Submit your enquiry, and we&apos;ll assist you promptly!
              </p>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-5 w-5 text-gray-500 hover:text-gray-700" />
            </Button>
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-5 max-h-[400px] overflow-y-auto pr-1 text-gray-900">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={handleEmailChange}
              placeholder="Enter your email"
              className="bg-white border-gray-300 focus:border-[#5c0c99] focus:ring-[#5c0c99]"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">Your Doubt</Label>
            <Textarea
              id="message"
              value={message}
              onChange={handleMessageChange}
              placeholder="Type your message here..."
              rows={4}
              className="resize-none border-gray-300 focus:border-[#5c0c99] focus:ring-[#5c0c99]"
            />
          </div>
        </CardContent>

        <CardFooter>
          <Button
            onClick={handleSubmit}
            disabled={isSubmitting || !message || !email}
            className="w-full bg-[#5c0c99] hover:bg-[#4a087c] text-white font-medium"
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
