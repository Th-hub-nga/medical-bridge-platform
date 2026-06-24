"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<1 | 2>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    hospital_name: "",
    address_1: "",
    po_number: "",
  });

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    // Move to step 2 once step 1 validation passes
    setCurrentStep(2);
  };

  const handleCompleteRequisition = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const cartId = localStorage.getItem("medusa_cart_id");
      
      const response = await fetch("http://localhost:9000/store/custom", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-publishable-api-key": process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY || ""
        },
        body: JSON.stringify({
          cart_id: cartId,
          ...formData,
        }),
      });

      const data = await response.json();

      if (data.success) {
        alert("Requisition Submitted Successfully!");
        localStorage.removeItem("medusa_cart_id");
        router.push("/");
      } else {
        throw new Error(data.message || "Failed to process requisition");
      }
    } catch (err: any) {
      console.error("Submission Error:", err);
      alert(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="p-10 max-w-4xl mx-auto">
      {/* Visual Step Indicator Progress Bar */}
      <div className="flex items-center justify-between mb-8 bg-slate-50 p-4 border rounded">
        <div className={`flex items-center space-x-2 ${currentStep >= 1 ? "text-blue-600 font-bold" : "text-slate-400"}`}>
          <span className={`w-6 h-6 flex items-center justify-center rounded-full border ${currentStep >= 1 ? "border-blue-600 bg-blue-50" : "border-slate-300"}`}>1</span>
          <span>Hospital Requisition</span>
        </div>
        <div className="h-px bg-slate-300 flex-1 mx-4"></div>
        <div className={`flex items-center space-x-2 ${currentStep === 2 ? "text-blue-600 font-bold" : "text-slate-400"}`}>
          <span className={`w-6 h-6 flex items-center justify-center rounded-full border ${currentStep === 2 ? "border-blue-600 bg-blue-50" : "border-slate-300"}`}>2</span>
          <span>Fulfillment & PO</span>
        </div>
      </div>

      <h1 className="text-2xl font-bold mb-6">Institutional Requisition</h1>

      {/* STEP 1 FORM: Requisition Details */}
      {currentStep === 1 && (
        <form onSubmit={handleNextStep} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Contact Email Address</label>
            <input 
              name="email" 
              type="email"
              placeholder="Email" 
              required 
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})} 
              className="w-full border p-2 focus:outline-none focus:ring-2 focus:ring-blue-500" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Requesting Hospital / Facility</label>
            <input 
              name="hospital_name" 
              placeholder="Hospital Name" 
              required 
              value={formData.hospital_name}
              onChange={(e) => setFormData({...formData, hospital_name: e.target.value})} 
              className="w-full border p-2 focus:outline-none focus:ring-2 focus:ring-blue-500" 
            />
          </div>
          <button type="submit" className="bg-blue-600 text-white p-2 w-full mt-4 hover:bg-blue-700 transition">
            Continue to Delivery Details
          </button>
        </form>
      )}

      {/* STEP 2 FORM: Shipping & Purchase Order Confirmation */}
      {currentStep === 2 && (
        <form onSubmit={handleCompleteRequisition} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Delivery Address (Facility Location)</label>
            <input 
              name="address_1" 
              placeholder="Address" 
              required 
              value={formData.address_1}
              onChange={(e) => setFormData({...formData, address_1: e.target.value})} 
              className="w-full border p-2 focus:outline-none focus:ring-2 focus:ring-blue-500" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Institutional Purchase Order (PO) Number</label>
            <input 
              name="po_number" 
              placeholder="PO Number" 
              required 
              value={formData.po_number}
              onChange={(e) => setFormData({...formData, po_number: e.target.value})} 
              className="w-full border p-2 focus:outline-none focus:ring-2 focus:ring-blue-500" 
            />
          </div>
          
          <div className="flex space-x-4 pt-4">
            <button 
              type="button" 
              onClick={() => setCurrentStep(1)} 
              className="bg-slate-200 text-slate-700 p-2 w-1/3 hover:bg-slate-300 transition"
            >
              Back
            </button>
            <button 
              type="submit" 
              disabled={isSubmitting} 
              className="bg-green-600 text-white p-2 w-2/3 hover:bg-green-700 transition disabled:bg-slate-400"
            >
              {isSubmitting ? "Submitting Request..." : "Submit Requisition"}
            </button>
          </div>
        </form>
      )}
    </main>
  );
}