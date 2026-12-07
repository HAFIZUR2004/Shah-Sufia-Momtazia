import { ShieldCheck, Target, Users, Award } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      {/* Header */}
      <div className="bg-[#064E3B] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">আমাদের সম্পর্কে</h1>
          <p className="text-white/80 max-w-2xl mx-auto">
            আঞ্জুমানের গৌরবময় সমাজকল্যাণমূলক ইতিহাস এবং শাহ সুফিয়া মমতাজিয়া তহবিলের প্রাতিষ্ঠানিক রূপরেখা।
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Mission & Vision */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-amber-600/10 text-amber-600 rounded-xl flex items-center justify-center mb-4">
              <Target size={24} />
            </div>
            <h2 className="text-xl font-bold text-[#064E3B] mb-3">আমাদের লক্ষ্য (Mission)</h2>
            <p className="text-gray-600 leading-relaxed text-sm">
              সমাজের প্রান্তিক, অসহায়, এতিম ও দুস্থ মানুষের মৌলিক চাহিদা পূরণ এবং দ্বীনি শিক্ষার প্রসারে আঞ্জুমানের আদর্শ অনুসরণ করে একটি স্বনির্ভর ও কল্যাণমুখী সমাজ প্রতিষ্ঠা করা।
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-[#064E3B]/10 text-[#064E3B] rounded-xl flex items-center justify-center mb-4">
              <Award size={24} />
            </div>
            <h2 className="text-xl font-bold text-[#064E3B] mb-3">আমাদের ভিশন (Vision)</h2>
            <p className="text-gray-600 leading-relaxed text-sm">
              আগামী পাঁচ বছরের মধ্যে আরও ১০,০০০ প্রান্তিক মানুষের কাছে পৌঁছানো এবং শতভাগ শরীয়াহ সম্মত ও স্বচ্ছ আর্থিক ব্যবস্থাপনার মাধ্যমে দাতাদের আস্থার সর্বোচ্চ মানদণ্ড প্রতিষ্ঠা করা।
            </p>
          </div>
        </div>

        {/* Why Us */}
        <div className="mt-12 bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
          <h2 className="text-2xl font-bold text-[#064E3B] mb-6 text-center">কেন আমাদের উপর আস্থা রাখবেন?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "শরীয়াহ ভিত্তিক ব্যয়", desc: "প্রাজ্ঞ আলেমদের তত্ত্বাবধানে যাকাত ও সাধারণ ফান্ডের সম্পূর্ণ পৃথক বণ্টন ব্যবস্থা।", icon: ShieldCheck },
              { title: "সরাসরি উপকারভোগী নির্বাচন", desc: "কোনো মধ্যস্বত্বভোগী ছাড়াই মাঠ পর্যায়ে যাচাই করে প্রকৃত হকদারকে সহায়তা প্রদান।", icon: Users },
              { title: "প্রকাশ্য আর্থিক বিবরণী", desc: "প্রতিটি পয়সার হিসাব ও নিরপেক্ষ অডিট রিপোর্ট ওয়েবসাইটে উন্মুক্ত রাখা হয়।", icon: Target }
            ].map((item, i) => (
              <div key={i} className="text-center p-6 bg-slate-50 rounded-xl">
                <item.icon className="mx-auto text-amber-600 mb-4" size={32} />
                <h3 className="font-bold text-[#064E3B] mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}