import { Card } from "@/components/ui/card"
import Image from "next/image";
import Img01 from "@/assets/1.png";
import Img02 from "@/assets/2.png";
import Img03 from "@/assets/3.png";
import Img04 from "@/assets/4.png";

export default function Dashboard() {
  return (
    <div
  className="p-8 bg-gradient-to-b from-purple-500 to-white h-[90vh]"
  style={{
    background: "linear-gradient(to bottom, #5c0c99 0%, #ffffff 100%)"
  }}
>

      <div className="max-w-7xl mx-auto">
        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-6 mt-8">
          {/* Presentations Card */}
          <Card className="p-8 bg-white rounded-3xl shadow-sm transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl cursor-pointer">
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0">
                <Image
                  src={Img01}
                  alt="Presentations"
                  width={100}
                  height={100}
                  className="w-30 h-30 object-cover rounded-lg"
                />
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Owner</h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                   Monitor overall operations, finances, and occupancy with complete control.
                </p>
              </div>
            </div>
          </Card>

          {/* Documents Card */}
          <Card className="p-8 bg-white rounded-3xl shadow-sm transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl cursor-pointer">
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0">
                <Image
                  src={Img02}
                  alt="Presentations"
                  width={100}
                  height={100}
                  className="w-30 h-30 object-cover rounded-lg"
                />
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Admin</h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Handle daily tasks, manage guests, rooms, and payment processes efficiently.
                </p>
              </div>
            </div>
          </Card>

          {/* Social Media Card */}
          <Card className="p-8 bg-white rounded-3xl shadow-sm transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl cursor-pointer">
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0">
                <Image
                  src={Img03}
                  alt="Presentations"
                  width={100}
                  height={100}
                  className="w-30 h-30 object-cover rounded-lg"
                />
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">3. Guests (PWA Login)</h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Easily access bookings, stay details, and payment history online.
                </p>
              </div>
            </div>
          </Card>

          {/* Websites Card */}
          <Card className="p-8 bg-white rounded-3xl shadow-sm transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl cursor-pointer">
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0">
                <Image
                  src={Img04}
                  alt="Presentations"
                  width={100}
                  height={100}
                  className="w-30 h-30 object-cover rounded-lg"
                />
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Vendor (Coming Soon)</h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Simplify vendor coordination, service requests, and expense tracking seamlessly.
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* API Card - Full Width */}
        {/* <Card className="p-8 bg-white rounded-3xl shadow-sm transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded-full">BETA</span>
              <h2 className="text-3xl font-bold text-gray-900">API</h2>
            </div>
            <p className="text-gray-600 text-lg">
              Connect to Gamma programmatically. Automate creation, integrate with your tools, and scale your
              storytelling.
            </p>
          </div>
        </Card> */}
      </div>
    </div>
  )
}
