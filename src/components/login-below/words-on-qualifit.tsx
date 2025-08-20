import Image from "next/image"
import { ChevronRight } from "lucide-react"
import { useState } from "react"
import syed from "@/assets/login-below/syed.webp"
import santhosh from "@/assets/login-below/santhosh-wiq.webp"
import alex from "@/assets/login-below/alex.webp"

const mediaTeam = [
  {
    name: "Mr. Syed Nasrullah",
    role: "Founder - Comfort Living PGs",
    testimonial: {
      title: "[Safe & Modern] A Home Away From Home",
      content:
        "What impressed me is how thoughtfully this PG is designed—for safety, comfort, and convenience. From biometric access to high-speed WiFi, it’s perfect for today’s working professionals and students.",
      source: "The Hindu MetroPlus"
    },
    imagesrc: syed
  },
  {
    name: "Mrs. Santhosh Vijayabaskar",
    role: "PG Association Member - South Chennai",
    testimonial: {
      title: "[Resident Satisfaction] A benchmark for urban PGs",
      content:
        "Clean rooms, responsive staff, and hygienic food—the standards here are unmatched. Residents stay longer and recommend it to friends, which says a lot about the trust built.",
      source: "Deccan Chronicle"
    },
    imagesrc: santhosh
  },
  {
    name: "Mr. Alex Melwyn",
    role: "Admin Head - MetroPG Group",
    testimonial: {
      title: "[Smart Amenities] Blending tech with comfort",
      content:
        "With app-based visitor logs, digital rent tracking, and regular maintenance updates, this PG is setting a new standard for managed accommodation.",
      source: "Times Property"
    },
    imagesrc: alex
  },
];


export default function WordsOnQualifit() {
    const [activeTeamMember, setActiveTeamMember] = useState(0);

    return (
        <div className="container mx-auto px-4 py-24 max-w-7xl">
            <div className="mb-2">
                <h2 className="text-primary font-semibold text-lg">Words on Innfo</h2>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
  Trusted by Hundreds of Happy Residents
</h1>


            {/* SM Screen: Horizontal scroll cards */}
            <div
                className="md:hidden flex overflow-x-auto gap-4 pb-4 -mx-4 px-4 snap-x snap-mandatory"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
                {/* Hide scrollbar for Chrome, Safari and Opera */}
                <style jsx>{`
                  div::-webkit-scrollbar {
                   display: none;
                   }
                 `}</style>
                {mediaTeam.map((member, index) => (
                    <div
                        key={index}
                        className="snap-center w-full flex-shrink-0 relative bg-purple-50 rounded-lg p-6 border border-gray-200 shadow-sm"
                    >
                        <div className="mb-4 flex items-center justify-start ">
                            <div className="w-12 h-12 rounded-full mr-4  text-white flex items-center justify-center text-lg font-semibold">
                                <Image
                                    src={member.imagesrc}
                                    alt={member.name}
                                    className="w-full h-full object-cover rounded-full"
                                />
                            </div>
                            <div>
                                <h3 className="font-semibold">{member.name}</h3>
                                <p className="text-sm text-gray-600">{member.role}</p>
                            </div>
                        </div>

                        <div className="absolute top-0 right-0 text-primary text-6xl opacity-80 leading-none">”</div>

                        <h3 className="text-lg font-semibold text-gray-800 mb-3">
                            {member.testimonial.title}
                        </h3>

                        <p className="text-gray-700 mb-3">{member.testimonial.content}</p>

                        <div className="text-sm text-gray-600">- {member.testimonial.source}</div>
                    </div>
                ))}
            </div>

            {/* MD+ Screens: Interactive member selection + article */}
            <div className="hidden md:grid md:grid-cols-12 gap-8">
                <div className="md:col-span-5">
                    <div className="space-y-6 rounded-lg">
                        {mediaTeam.map((member, index) => (
                            <div
                                key={index}
                                className={`flex items-center gap-4 mb-4 border rounded-lg p-4 cursor-pointer transition-all ${activeTeamMember === index
                                    ? "border-primary shadow-md bg-gradient-to-r from-[var(--btn-gradient-from)] to-[var(--btn-gradient-to)] text-white"
                                    : "border-gray-300 hover:border-primary hover:bg-purple-50/30"
                                    }`}
                                onClick={() => setActiveTeamMember(index)}
                            >
                                <div className="w-12 h-12 rounded-full  text-white flex items-center justify-center text-lg font-semibold overflow-hidden">
                                    <Image
                                        src={member.imagesrc}
                                        alt={member.name}
                                        className="w-full h-full object-cover rounded-full"
                                    />
                                </div>

                                <div>
                                    <h3
                                        className={`font-semibold ${activeTeamMember === index ? "text-white" : "text-gray-900"
                                            }`}
                                    >
                                        {member.name}
                                    </h3>
                                    <p
                                        className={`text-sm ${activeTeamMember === index ? "text-white/90" : "text-gray-600"
                                            }`}
                                    >
                                        {member.role}
                                    </p>
                                </div>

                                {activeTeamMember === index && (
                                    <ChevronRight className="ml-auto text-white transition-transform transform " />
                                )}
                            </div>
                        ))}

                    </div>
                </div>

                <div className="md:col-span-7 relative rounded-lg h-full">
                    <div className="absolute top-0 right-0 text-primary text-8xl opacity-80">&quot;</div>
                    <div className="bg-white rounded-lg p-8 relative border border-primary   shadow-sm">
                        <h3 className="text-xl font-bold text-gray-800 mb-4">
                            {mediaTeam[activeTeamMember].testimonial.title}
                        </h3>
                        <p className="text-gray-700 mb-4">{mediaTeam[activeTeamMember].testimonial.content}</p>
                        <div className="mt-4 text-gray-600">- {mediaTeam[activeTeamMember].testimonial.source}</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
