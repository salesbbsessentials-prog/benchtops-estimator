"use client";
import React from "react";

export default function BenchtopEstimatorDemoUi() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-8">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-lg p-6 space-y-6 border border-gray-200">

        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between md:items-center gap-4">
          <h1 className="text-2xl font-bold text-gray-900">Kitchen Benchtop Estimator</h1>
          <span className="bg-gray-50 border border-gray-200 px-3 py-1 rounded-xl text-gray-500 text-xs flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full" /> Demo
          </span>
        </header>

        {/* Customer Information */}
        <section className="border border-gray-200 bg-white p-5 rounded-2xl space-y-4">
          <h2 className="text-lg font-semibold text-gray-800">Customer Information</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input className="border rounded-xl px-3 py-2 text-sm w-full" placeholder="Name" />
            <input className="border rounded-xl px-3 py-2 text-sm w-full" placeholder="Surname" />
            <input className="border rounded-xl px-3 py-2 text-sm w-full" placeholder="Address" />
            <input className="border rounded-xl px-3 py-2 text-sm w-full" placeholder="Post Code" />
            <input type="email" className="border rounded-xl px-3 py-2 text-sm w-full" placeholder="Email Address" />
          </div>
        </section>

        {/* Estimator */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Upload */}
          <section className="space-y-5">
            <div className="border border-dashed border-gray-300 bg-gray-50 p-5 rounded-2xl space-y-3">
              <label className="text-sm font-medium text-gray-700">Upload kitchen photo or paste URL</label>
              <input type="file" accept="image/*" className="text-sm" />
              <input className="border rounded-xl px-3 py-2 text-sm w-full" placeholder="Image URL" />
            </div>

            <div className="border border-gray-200 bg-white p-5 rounded-2xl space-y-3">
              <input className="border rounded-xl px-3 py-2 text-sm w-full" placeholder="Material" />
              <input type="number" className="border rounded-xl px-3 py-2 text-sm w-full" placeholder="Thickness (mm)" />
              <select className="border rounded-xl px-3 py-2 text-sm w-full">
                <option>Australis</option>
                <option>Calacatta Luxe</option>
                <option>Silver Silk</option>
              </select>
            </div>
          </section>

          {/* Quote */}
          <section className="space-y-5">
            <div className="border border-gray-200 bg-white p-5 rounded-2xl space-y-2 text-sm">
              <p className="font-semibold text-gray-700">Detected Layout</p>
              <p className="text-gray-500 text-xs">Static demo only</p>
              <p>Shape: L-Shape</p>
              <p>Main Length: 3250mm</p>
              <p>Return: 2100mm</p>
            </div>

            <div className="border border-gray-200 bg-gray-900 p-5 rounded-2xl text-white text-sm space-y-2">
              <p className="font-semibold">Quote Preview</p>
              <p className="flex justify-between"><span>Slabs</span><span>2</span></p>
              <p className="flex justify-between"><span>Cost</span><span>$3,450</span></p>
              <p className="flex justify-between"><span>Total (inc GST)</span><span>$3,795</span></p>
              <button className="w-full bg-green-400 hover:bg-green-300 text-gray-900 rounded-xl p-2 text-xs font-semibold mt-2">
                Run AI Estimate
              </button>
            </div>
          </section>
        </div>

      </div>
    </div>
  );
}