"use client";

import { Card } from "@/components/ui/card";
import Image from "next/image";
import Img01 from "@/assets/1.png";
import Img02 from "@/assets/2.png";
import Img03 from "@/assets/3.png";
import Img04 from "@/assets/4.png";

export default function Dashboard() {
  return (
    <div className="p-4 sm:p-8 bg-gradient-to-b from-[#5c0c99] to-[#9f5ad2]">
      <div className="max-w-7xl mx-auto">
        {/* Title & Subtitle */}
        {/* Title & Subtitle */}
        <div className="text-center mb-10">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Who Benefits
          </h2>
          <p className="text-lg sm:text-xl text-purple-200 max-w-4xl mx-auto">
            Innfo is built to simplify operations for every role—whether you’re an owner, admin, guest, or vendor. Each user gets tailored access to manage, book, or monitor with ease.
          </p>
        </div>


        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-12 mb-6 mt-6 sm:mt-10">
          {/* Owner Card */}
          <Card className="p-5 sm:p-8 bg-white rounded-3xl shadow-sm transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 text-center sm:text-left">
              <Image
                src={Img01}
                alt="Owner"
                width={80}
                height={80}
                className="w-20 h-20 sm:w-28 sm:h-28 object-cover rounded-lg"
              />
              <div className="flex-1">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2 sm:mb-4">
                  Owner
                </h2>
                <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                  Monitor overall operations, finances, and occupancy with complete control.
                </p>
              </div>
            </div>
          </Card>

          {/* Admin Card */}
          <Card className="p-5 sm:p-8 bg-white rounded-3xl shadow-sm transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl cursor-pointer">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 text-center sm:text-left">
              <Image
                src={Img02}
                alt="Admin"
                width={80}
                height={80}
                className="w-20 h-20 sm:w-28 sm:h-28 object-cover rounded-lg"
              />
              <div className="flex-1">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2 sm:mb-4">
                  Admin
                </h2>
                <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                  Handle daily tasks, manage guests, rooms, and payment processes efficiently.
                </p>
              </div>
            </div>
          </Card>

          {/* Guests Card */}
          <Card className="p-5 sm:p-8 bg-white rounded-3xl shadow-sm transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl cursor-pointer">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 text-center sm:text-left">
              <Image
                src={Img03}
                alt="Guests"
                width={80}
                height={80}
                className="w-20 h-20 sm:w-28 sm:h-28 object-cover rounded-lg"
              />
              <div className="flex-1">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2 sm:mb-4">
                  Guests (PWA Login)
                </h2>
                <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                  Easily access bookings, stay details, and payment history online.
                </p>
              </div>
            </div>
          </Card>

          {/* Vendor Card */}
          <Card className="p-5 sm:p-8 bg-white rounded-3xl shadow-sm transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl cursor-pointer">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 text-center sm:text-left">
              <Image
                src={Img04}
                alt="Vendor"
                width={80}
                height={80}
                className="w-20 h-20 sm:w-28 sm:h-28 object-cover rounded-lg"
              />
              <div className="flex-1">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2 sm:mb-4">
                  Vendor (Coming Soon)
                </h2>
                <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                  Simplify vendor coordination, service requests, and expense tracking seamlessly.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
