import Link from "next/link";
import { ArrowRight, Filter } from "lucide-react";

const allFunds = [
  { id: "zakat", title: "যাকাত তহবিল", desc: "দুস্থ পুনর্বাসন ও আত্মনির্ভরশীলতা তৈরিতে শরীয়াহ সম্মত যাকাত বণ্টন।", raised: 1250000, goal: 2000000, img: "🌙", tag: "যাকাত যোগ্য" },
  { id: "orphan", title: "এতিম ও শিশু কল্যাণ", desc: "আবাসন, দ্বীনি শিক্ষা ও পুষ্টি নিশ্চিতে এতিম শিশুদের পাশে।", raised: 780000, goal: 1500000, img: "📚", tag: "সদকা" },
  { id: "medical", title: "চিকিৎসা সহায়তা", desc: "ওষুধ ও জরুরি অস্ত্রোপচার ব্যয়ে দুস্থ রোগীদের পাশে দাঁড়ান।", raised: 560000, goal: 1000000, img: "🏥", tag: "জরুরি প্রকল্প" },
  { id: "disaster", title: "জরুরি দুর্যোগ ও শীতবস্ত্র", desc: "আকস্মিক দুর্যোগে দুর্গত মানুষের পাশে জরুরি সহায়তা প্রদান।", raised: 420000, goal: 800000, img: "🧥", tag: "জরুরি প্রকল্প" },
];

export default function FundsPage() {
  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      {/* Header */}
      <div className="bg-[#064E3B] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">তহবিল ও খাতসমূহ</h1>
          <p className="text-white/80 max-w-2xl mx-auto">
            আপনার সামর্থ্য অনুযায়ী সঠিক খাতে দান করুন। প্রতিটি তহবিলের ব্যয়ের হিসাব সম্পূর্ণ স্বচ্ছ।
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-8">
        {/* Filters */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-wrap gap-2 mb-8 items-center">
          <Filter size={18} className="text-gray-500 mr-2" />
          {["সকল তহবিল", "যাকাত যোগ্য", "সদকা ও দান", "জরুরি প্রকল্প"].map((f, i) => (
            <button key={i} className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${i === 0 ? 'bg-[#064E3B] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
              {f}
            </button>
          ))}
        </div>

        {/* Funds Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
          {allFunds.map((fund) => {
            const pct = Math.round((fund.raised / fund.goal) * 100);
            return (
              <div key={fund.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col sm:flex-row hover:shadow-md transition">
                <div className="bg-gradient-to-br from-[#064E3B]/10 to-[#D97706]/10 sm:w-48 h-48 sm:h-auto flex items-center justify-center text-6xl shrink-0">
                  {fund.img}
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-[#064E3B] text-xl">{fund.title}</h3>
                      <span className="text-xs font-semibold bg-amber-100 text-amber-700 px-2 py-1 rounded-full">{fund.tag}</span>
                    </div>
                    <p className="text-sm text-gray-500 mb-6">{fund.desc}</p>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm font-semibold mb-2">
                      <span className="text-[#064E3B]">সংগৃহীত: ৳{fund.raised.toLocaleString('bn-BD')}</span>
                      <span className="text-gray-400">লক্ষ্য: ৳{fund.goal.toLocaleString('bn-BD')}</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden mb-4">
                      <div className="h-full bg-[#D97706] rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                    <Link href={`/donate?fund=${fund.id}`} className="flex items-center justify-center gap-2 bg-[#064E3B] hover:bg-[#0F766E] text-white font-medium py-2.5 rounded-lg transition w-full">
                      এই তহবিলে দান করুন <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}