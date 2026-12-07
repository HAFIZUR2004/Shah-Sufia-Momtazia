"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ShieldCheck, ArrowLeft, Loader2 } from "lucide-react";

function PaymentContent() {
  const searchParams = useSearchParams();
  const amount = Number(searchParams.get("amount")) || 1000;
  const type = searchParams.get("type") || "সাধারণ অনুদান";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      const res = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, name, phone, type }),
      });
      
      const data = await res.json();
      
      if (data.url) {
        // SSLCOMMERZ পেজে রিডাইরেক্ট
        window.location.href = data.url;
      } else {
        alert("পেমেন্ট শুরু করা যায়নি। আবার চেষ্টা করুন।");
        setIsProcessing(false);
      }
    } catch (error) {
      alert("সার্ভার এরর!");
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden mt-10">
      <div className="bg-emerald-900 p-6 text-center text-white relative">
        <h2 className="text-xl font-bold">পেমেন্ট গেটওয়ে</h2>
        <p className="text-emerald-100 text-sm mt-1">আপনার তথ্য দিয়ে পেমেন্ট সম্পন্ন করুন</p>
      </div>

      <div className="p-6">
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-center mb-6">
          <p className="text-sm text-gray-600 mb-1">খাত: <span className="font-semibold text-emerald-900">{type}</span></p>
          <p className="text-3xl font-bold text-amber-600">৳ {amount.toLocaleString('bn-BD')}</p>
        </div>

        <form onSubmit={handlePayment} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">আপনার নাম *</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">মোবাইল নম্বর *</label>
            <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 outline-none" placeholder="01XXXXXXXXX" required />
          </div>

          <button type="submit" disabled={isProcessing} className="w-full bg-emerald-900 hover:bg-emerald-800 disabled:bg-gray-400 text-white font-bold py-4 rounded-xl transition shadow-lg flex justify-center items-center gap-2 mt-6">
            {isProcessing ? (
              <><Loader2 className="animate-spin" size={20} /> পেমেন্ট পেজে নিয়ে যাওয়া হচ্ছে...</>
            ) : (
              <>পেমেন্ট করুন (SSLCOMMERZ)</>
            )}
          </button>
          
          <p className="flex items-center justify-center gap-1.5 text-xs text-gray-500 mt-2">
            <ShieldCheck size={14} className="text-green-600" /> SSLCOMMERZ দ্বারা সুরক্ষিত
          </p>
        </form>
      </div>
    </div>
  );
}

export default function PaymentPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-12 px-4">
      <Suspense fallback={<div className="text-center font-bold mt-20">লোড হচ্ছে...</div>}>
        <PaymentContent />
      </Suspense>
    </div>
  );
}