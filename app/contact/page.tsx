import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      <div className="bg-[#064E3B] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">যোগাযোগ করুন</h1>
          <p className="text-white/80 max-w-2xl mx-auto">
            যেকোনো জিজ্ঞাসা বা সহযোগিতার জন্য আমাদের সাথে যোগাযোগ করুন।
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 -mt-8">
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {[
            { icon: MapPin, title: "ঠিকানা", text: "প্রধান কার্যালয়, আঞ্জুমান ভবন, সিলেট, বাংলাদেশ" },
            { icon: Phone, title: "ফোন", text: "+৮৮০ ১৭০০-০০০০০০" },
            { icon: Mail, title: "ইমেইল", text: "info@shahsufiafund.org" },
          ].map((c, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center">
              <div className="w-12 h-12 mx-auto bg-[#064E3B]/5 text-[#064E3B] rounded-full flex items-center justify-center mb-4">
                <c.icon size={24} />
              </div>
              <h3 className="font-bold text-gray-800 mb-2">{c.title}</h3>
              <p className="text-sm text-gray-600">{c.text}</p>
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-10">
          <h2 className="text-xl font-bold text-[#064E3B] mb-6">বার্তা পাঠান</h2>
          <form className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">আপনার নাম</label>
                <input type="text" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#064E3B] outline-none" placeholder="নাম লিখুন" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">মোবাইল নম্বর</label>
                <input type="tel" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#064E3B] outline-none" placeholder="০১৭xxxxxxxx" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">বার্তা</label>
              <textarea rows={4} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#064E3B] outline-none resize-none" placeholder="আপনার বার্তা লিখুন..."></textarea>
            </div>
            <button type="button" className="bg-[#D97706] hover:bg-amber-500 text-white font-semibold px-8 py-3 rounded-lg transition">
              বার্তা পাঠান
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}