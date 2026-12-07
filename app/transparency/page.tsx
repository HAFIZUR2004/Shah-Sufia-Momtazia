import { FileText, Download } from "lucide-react";

const reports = [
  { year: "২০২৩ - ২০২৪", title: "বার্ষিক অডিট রিপোর্ট", size: "2.4 MB" },
  { year: "২০২২ - ২০২৩", title: "বার্ষিক অডিট রিপোর্ট", size: "1.8 MB" },
  { year: "২০২১ - ২০২২", title: "বার্ষিক অডিট রিপোর্ট", size: "1.5 MB" },
];

export default function TransparencyPage() {
  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      <div className="bg-[#064E3B] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">স্বচ্ছতা ও প্রতিবেদন</h1>
          <p className="text-white/80 max-w-2xl mx-auto">
            আপনার প্রতিটি টাকার হিসাব সবার সামনে। আমাদের আয়ের প্রতিটি খাত এবং ব্যয়ের প্রতিটি বিবরণী নিচে দেওয়া হলো।
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 -mt-8">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <h2 className="text-xl font-bold text-[#064E3B] mb-6">ডাউনলোড সেন্টার</h2>
          
          <div className="space-y-4">
            {reports.map((r, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-slate-50 border border-gray-100 rounded-xl hover:bg-white hover:shadow-md transition">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-red-100 text-red-600 rounded-lg flex items-center justify-center">
                    <FileText size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">{r.title}</p>
                    <p className="text-xs text-gray-500">{r.year} • PDF • {r.size}</p>
                  </div>
                </div>
                <button className="flex items-center gap-2 text-sm font-semibold text-[#064E3B] hover:text-[#D97706] transition">
                  <Download size={16} /> ডাউনলোড
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}