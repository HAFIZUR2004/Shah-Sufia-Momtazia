"use client";

import { useState } from "react";
import { Calculator, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ZakatPage() {
  const [cash, setCash] = useState<number | "">("");
  const [gold, setGold] = useState<number | "">("");
  const [silver, setSilver] = useState<number | "">("");
  const [business, setBusiness] = useState<number | "">("");
  const [liabilities, setLiabilities] = useState<number | "">("");

  const calculateZakat = () => {
    const totalAssets = (Number(cash) || 0) + (Number(gold) || 0) + (Number(silver) || 0) + (Number(business) || 0);
    const netAssets = totalAssets - (Number(liabilities) || 0);
    const nisab = 87500; // সিলভার ভিত্তিক নিসাব (আনুমানিক)
    
    if (netAssets >= nisab) {
      return netAssets * 0.025; // ২.৫%
    }
    return 0;
  };

  const zakatAmount = calculateZakat();

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      <div className="bg-[#064E3B] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">যাকাত ক্যালকুলেটর</h1>
          <p className="text-white/80 max-w-2xl mx-auto">
            সহজে ও সঠিকভাবে আপনার যাকাত নিরূপণ করুন এবং সাথে সাথে পরিশোধ করুন।
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 -mt-8">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-10">
          <h2 className="text-xl font-bold text-[#064E3B] mb-6 flex items-center gap-2">
            <Calculator className="text-amber-600" /> আপনার সম্পদের বিবরণ দিন
          </h2>

          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">নগদ অর্থ ও ব্যাংক ব্যালেন্স (৳)</label>
              <input type="number" value={cash} onChange={(e) => setCash(e.target.value ? Number(e.target.value) : "")} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#064E3B] outline-none" placeholder="0" />
            </div>
            
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">স্বর্ণের মূল্য (৳)</label>
                <input type="number" value={gold} onChange={(e) => setGold(e.target.value ? Number(e.target.value) : "")} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#064E3B] outline-none" placeholder="0" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">রৌপ্যের মূল্য (৳)</label>
                <input type="number" value={silver} onChange={(e) => setSilver(e.target.value ? Number(e.target.value) : "")} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#064E3B] outline-none" placeholder="0" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">ব্যবসার পণ্যদ্রব্য ও পুঁজি (৳)</label>
              <input type="number" value={business} onChange={(e) => setBusiness(e.target.value ? Number(e.target.value) : "")} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#064E3B] outline-none" placeholder="0" />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5 text-red-600">বাদ দেওয়ার ফিল্ড: দেনা ও ঋণ (৳)</label>
              <input type="number" value={liabilities} onChange={(e) => setLiabilities(e.target.value ? Number(e.target.value) : "")} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#064E3B] outline-none" placeholder="0" />
            </div>
          </div>

          {/* Result */}
          <div className="mt-8 bg-slate-50 rounded-xl p-6 border border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-sm text-gray-500 mb-1">আপনার প্রদেয় যাকাত</p>
              <p className="text-3xl font-bold text-[#064E3B]">৳ {zakatAmount.toLocaleString('bn-BD')}</p>
            </div>
            <Link href={`/donate?amount=${zakatAmount}&type=zakat`} className={`flex items-center justify-center gap-2 text-white font-semibold px-6 py-3 rounded-lg transition w-full sm:w-auto ${zakatAmount > 0 ? 'bg-amber-600 hover:bg-amber-500' : 'bg-gray-300 pointer-events-none'}`}>
              যাকাত পরিশোধ করুন <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}