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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { X, Loader } from "lucide-react";
import { chatSubmit } from "@/services/chatCardService";
import Cookies from "js-cookie";
import uploadImage from "@/services/imageUploadService";
import ImageUploader from "./image-uploader";
import Image from "next/image";
import toast, { Toaster } from "react-hot-toast";

interface ChatCardProps {
  onClose: () => void;
}

const ChatCard: React.FC<ChatCardProps> = ({ onClose }) => {
  const [selectedQuery, setSelectedQuery] = useState("");
  const [message, setMessage] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [isImageUploading, setIsImageUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const handleMessageChange = (e: ChangeEvent<HTMLTextAreaElement>) =>
    setMessage(e.target.value);

  const handleImageUpload = async (imageUrl: string) => {
    try {
      setIsImageUploading(true);
      setUploadSuccess(false);
      const payload = {
        gofor: "enqimage_upload",
        image: imageUrl.split(",")[1],
      };
      const uploadedUrl = await uploadImage(payload);
      setImageUrl(uploadedUrl);
      setUploadSuccess(true);
      toast.success("Image uploaded successfully");
    } catch (error) {
      toast.error("Failed to upload image");
      setImageUrl("");
    } finally {
      setIsImageUploading(false);
    }
  };

  const handleImageClick = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";

    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = async (e) => {
          const base64String = e.target?.result as string;
          await handleImageUpload(base64String);
        };
        reader.readAsDataURL(file);
      }
    };

    input.click();
  };

  const handleSubmit = async () => {
    if (isSubmitting) return;

    try {
      setIsSubmitting(true);

      const payload = {
        gofor: "submitenquiry",
        user_id: Cookies.get("userId") || "",
        category: selectedQuery || "",
        description: message || "",
        image: imageUrl || "",
      };

      toast.success("Enquiry submitted successfully.\nwe will get back in 24 hours.", { duration: 5000, style: { whiteSpace: "pre-line" } });


      onClose();

      await chatSubmit(payload);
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
          <CardTitle className="flex justify-between items-center text-lg">
            Enquiry
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 max-h-[400px] overflow-auto">
          <div className="space-y-2">
            <Label htmlFor="option">Select Query</Label>
            <Select value={selectedQuery} onValueChange={setSelectedQuery}>
              <SelectTrigger id="option" className="bg-white">
                <SelectValue placeholder="Select a Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="technical_issue">Technical Issue</SelectItem>
                <SelectItem value="payment_billing_issue">
                  Payment or Billing Issue
                </SelectItem>
                <SelectItem value="feature_request">Feature Request</SelectItem>
                <SelectItem value="account_access_issue">
                  Account Access Issue
                </SelectItem>
                <SelectItem value="content_data_issue">
                  Content or Data Issue
                </SelectItem>
                <SelectItem value="service_feedback">
                  Service Feedback
                </SelectItem>
                <SelectItem value="performance_issue">
                  Performance Issue
                </SelectItem>
                <SelectItem value="general_query">General Query</SelectItem>
                <SelectItem value="request_assistance">
                  Request for Assistance
                </SelectItem>
                <SelectItem value="subscription_management">
                  Subscription Management
                </SelectItem>
                <SelectItem value="report_abuse">
                  Report Abuse or Violation
                </SelectItem>
                <SelectItem value="others">Others</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              value={message}
              onChange={handleMessageChange}
              placeholder="Type your message here"
              rows={4}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="image">Upload Screenshot</Label>
            <div className="relative">
              {isImageUploading && (
                <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center z-10 rounded-lg">
                  <Loader className="h-8 w-8 animate-spin mb-2 text-white" />
                  <p className="text-white text-sm">Uploading image...</p>
                </div>
              )}
              {uploadSuccess && imageUrl ? (
                <div
                  className="relative cursor-pointer border-2 border-dashed border-gray-400 rounded-lg p-4"
                  onClick={handleImageClick}
                >
                  <div className="flex justify-center w-full">
                    <div className="relative w-full h-32">
                      <Image
                        src={imageUrl}
                        alt="uploaded image"
                        fill
                        className="object-cover rounded-lg"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity rounded-lg">
                        <p className="text-white text-sm">
                          Click to change image
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <ImageUploader
                  onImageUpload={handleImageUpload}
                  disabled={isImageUploading}
                />
              )}
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button
            onClick={handleSubmit}
            disabled={
              isImageUploading || isSubmitting || !message || !selectedQuery
            }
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
    </>
  );
};

export default ChatCard;
