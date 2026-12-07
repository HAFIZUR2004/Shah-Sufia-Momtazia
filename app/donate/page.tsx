"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Heart, ArrowRight, ArrowLeft, CheckCircle2, 
  Wallet, CreditCard, Building2, Download, ShieldCheck
} from "lucide-react";

const donationTypes = ["যাকাত", "সদকা", "এতিম তহবিল", "সাধারণ অনুদান", "চিকিৎসা সহায়তা"];
const presetAmounts = [500, 1000, 2500, 5000, 10000];

export default function DonatePage() {
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState<number>(1000);
  const [type, setType] = useState(donationTypes[0]);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("bkash");
  
  // Form State
  const [formData, setFormData] = useState({ name: "", phone: "", email: "" });

  const handleNext = () => setStep((prev) => Math.min(prev + 1, 4));
  const handlePrev = () => setStep((prev) => Math.max(prev - 1, 1));

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-4">
        
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-emerald-900 mb-2">নিরাপদ অনলাইন অনুদান</h1>
          <p className="text-gray-500 text-sm">আপনার প্রতিটি অনুদান পৌঁছে যাবে প্রকৃত হকদারের কাছে</p>
        </div>

        {/* Progress Stepper */}
        <div className="flex items-center justify-between mb-8 relative">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-200 -z-10 rounded-full">
            <div 
              className="h-full bg-amber-600 rounded-full transition-all duration-300"
              style={{ width: `${((step - 1) / 3) * 100}%` }}
            />
          </div>
          {[1, 2, 3, 4].map((num) => (
            <div key={num} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-colors ${
              step >= num ? "bg-amber-600 border-amber-600 text-white" : "bg-white border-gray-300 text-gray-400"
            }`}>
              {step > num ? <CheckCircle2 size={20} /> : num}
            </div>
          ))}
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          
          {/* STEP 1: Amount & Type */}
          {step === 1 && (
            <div className="p-6 sm:p-8">
              <h2 className="text-xl font-bold text-emerald-900 mb-6">ধাপ ১: পরিমাণ ও খাত নির্বাচন</h2>
              
              <p className="text-sm font-semibold text-gray-700 mb-3">অনুদানের ধরন</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {donationTypes.map((t) => (
                  <button key={t} onClick={() => setType(t)} className={`px-4 py-2 rounded-lg text-sm font-medium border transition ${
                    type === t ? "bg-emerald-900 text-white border-emerald-900" : "bg-gray-50 text-gray-700 border-gray-200 hover:border-emerald-900"
                  }`}>
                    {t}
                  </button>
                ))}
              </div>

              <p className="text-sm font-semibold text-gray-700 mb-3">পরিমাণ (৳)</p>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-4">
                {presetAmounts.map((a) => (
                  <button key={a} onClick={() => setAmount(a)} className={`py-2.5 rounded-lg text-sm font-bold border transition ${
                    amount === a ? "bg-amber-600 text-white border-amber-600" : "bg-gray-50 text-gray-700 border-gray-200 hover:border-amber-600"
                  }`}>
                    ৳{a}
                  </button>
                ))}
              </div>
              <div className="relative mb-8">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold">৳</span>
                <input type="number" value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600 font-bold text-lg text-emerald-900" placeholder="কাস্টম পরিমাণ" />
              </div>

              <button onClick={handleNext} className="w-full bg-emerald-900 hover:bg-emerald-800 text-white font-bold py-3.5 rounded-lg transition flex justify-center items-center gap-2">
                পরবর্তী ধাপ <ArrowRight size={18} />
              </button>
            </div>
          )}

          {/* STEP 2: Donor Information */}
          {step === 2 && (
            <div className="p-6 sm:p-8">
              <h2 className="text-xl font-bold text-emerald-900 mb-6">ধাপ ২: দাতার তথ্য</h2>
              
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">আপনার নাম *</label>
                  <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-600 outline-none" placeholder="পুরো নাম লিখুন" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">মোবাইল নম্বর *</label>
                  <input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-600 outline-none" placeholder="০১৭xxxxxxxx" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">ইমেইল (ঐচ্ছিক)</label>
                  <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-600 outline-none" placeholder="example@mail.com" />
                </div>
              </div>

              <label className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg cursor-pointer bg-gray-50 mb-8">
                <input type="checkbox" checked={isAnonymous} onChange={(e) => setIsAnonymous(e.target.checked)} className="w-5 h-5 text-amber-600 rounded focus:ring-amber-600" />
                <span className="text-sm text-gray-700 font-medium">আমি নাম গোপন রাখতে চাই (গোপন অনুদানকারী)</span>
              </label>

              <div className="flex gap-3">
                <button onClick={handlePrev} className="w-1/3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3.5 rounded-lg transition flex justify-center items-center gap-2">
                  <ArrowLeft size={18} /> পেছনে
                </button>
                <button onClick={handleNext} disabled={!formData.name || !formData.phone} className="w-2/3 bg-emerald-900 hover:bg-emerald-800 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold py-3.5 rounded-lg transition flex justify-center items-center gap-2">
                  পেমেন্টে যান <ArrowRight size={18} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Payment Method */}
          {step === 3 && (
            <div className="p-6 sm:p-8">
              <h2 className="text-xl font-bold text-emerald-900 mb-6">ধাপ ৩: পেমেন্ট মেথড</h2>
              
              <div className="space-y-3 mb-8">
                {[
                  { id: "bkash", label: "বিকাশ (bKash)", icon: Wallet, desc: "মোবাইল ওয়ালেট" },
                  { id: "nagad", label: "নগদ (Nagad)", icon: Wallet, desc: "মোবাইল ওয়ালেট" },
                  { id: "card", label: "কার্ড (Visa/Mastercard)", icon: CreditCard, desc: "ডেবিট/ক্রেডিট কার্ড" },
                  { id: "bank", label: "ব্যাংক ট্রান্সফার", icon: Building2, desc: "সরাসরি ব্যাংক একাউন্ট" },
                ].map((method) => (
                  <label key={method.id} className={`flex items-center gap-4 p-4 border rounded-xl cursor-pointer transition ${paymentMethod === method.id ? "border-amber-600 bg-amber-50" : "border-gray-200 hover:border-gray-300"}`}>
                    <input type="radio" name="payment" value={method.id} checked={paymentMethod === method.id} onChange={() => setPaymentMethod(method.id)} className="w-5 h-5 text-amber-600 focus:ring-amber-600" />
                    <method.icon className={paymentMethod === method.id ? "text-amber-600" : "text-gray-400"} size={24} />
                    <div>
                      <p className="font-bold text-gray-800">{method.label}</p>
                      <p className="text-xs text-gray-500">{method.desc}</p>
                    </div>
                  </label>
                ))}
              </div>

              <div className="bg-emerald-900/5 p-4 rounded-xl flex items-start gap-3 mb-8 border border-emerald-900/10">
                <ShieldCheck className="text-emerald-900 shrink-0 mt-0.5" size={20} />
                <p className="text-xs text-emerald-900 leading-relaxed">
                  আপনার পেমেন্ট সম্পূর্ণ নিরাপদ ও এনক্রিপ্টেড (SSL)। পেমেন্ট প্রসেস করার পর আপনাকে একটি ডিজিটাল রিসিট দেওয়া হবে।
                </p>
              </div>

              <div className="flex gap-3">
                <button onClick={handlePrev} className="w-1/3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3.5 rounded-lg transition flex justify-center items-center gap-2">
                  <ArrowLeft size={18} /> পেছনে
                </button>
                <button onClick={handleNext} className="w-2/3 bg-amber-600 hover:bg-amber-500 text-white font-bold py-3.5 rounded-lg transition flex justify-center items-center gap-2">
                  ৳{amount} পেমেন্ট করুন <ArrowRight size={18} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Success & Receipt */}
          {step === 4 && (
            <div className="p-6 sm:p-10 text-center">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={40} />
              </div>
              <h2 className="text-2xl font-bold text-emerald-900 mb-2">অনুদান সফল হয়েছে!</h2>
              <p className="text-gray-500 mb-8">আপনার অনুদানের জন্য আন্তরিক শুকরিয়া। আল্লাহ আপনার মঙ্গল করুন।</p>

              <div className="bg-slate-50 border border-gray-200 rounded-xl p-6 text-left mb-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-amber-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">ডেমো রিসিট</div>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between border-b border-gray-200 pb-2">
                    <span className="text-gray-500">ট্র্যাকিং আইডি:</span>
                    <span className="font-bold text-emerald-900">TRX-83920144</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-200 pb-2">
                    <span className="text-gray-500">দাতার নাম:</span>
                    <span className="font-medium">{isAnonymous ? "গোপন দাতা" : formData.name}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-200 pb-2">
                    <span className="text-gray-500">খাত:</span>
                    <span className="font-medium">{type}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-200 pb-2">
                    <span className="text-gray-500">পেমেন্ট মেথড:</span>
                    <span className="font-medium uppercase">{paymentMethod}</span>
                  </div>
                  <div className="flex justify-between text-base pt-2">
                    <span className="font-bold text-gray-700">মোট পরিমাণ:</span>
                    <span className="font-bold text-amber-600">৳{amount.toLocaleString('bn-BD')}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button onClick={() => window.print()} className="flex-1 flex items-center justify-center gap-2 bg-emerald-900 hover:bg-emerald-800 text-white font-bold py-3 rounded-lg transition">
                  <Download size={18} /> PDF রিসিট ডাউনলোড
                </button>
                <Link href="/" className="flex-1 flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3 rounded-lg transition">
                  হোম পেজে ফিরে যান
                </Link>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}