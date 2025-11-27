import React, { useState } from "react";

type FormState = {
  firstName: string;
  surName: string;
  middleName: string;
  email: string;
  phoneNumber: string;
  department: string;
  yourLevel: string;
  matricNumber: string;
  signature: File | null;
};

export default function RegistrationPage() {
  const [formData, setFormData] = useState<FormState>({
    firstName: "",
    surName: "",
    middleName: "",
    email: "",
    phoneNumber: "",
    department: "",
    yourLevel: "",
    matricNumber: "",
    signature: null,
  });

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [registrationId, setRegistrationId] = useState<string | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      signature: e.target.files?.[0] || null,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const fd = new FormData();

      Object.entries(formData).forEach(([key, value]) => {
        if (value) fd.append(key, value as any);
      });

      const response = await fetch("/api/register", {
        method: "POST",
        body: fd,
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.message || "Registration failed");
      }

      const data = await response.json();
      setRegistrationId(data.registrationId);
      setShowSuccessModal(true);

      // reset form
      setFormData({
        firstName: "",
        surName: "",
        middleName: "",
        email: "",
        phoneNumber: "",
        department: "",
        yourLevel: "",
        matricNumber: "",
        signature: null,
      });
    } catch (error) {
      setSubmitStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Unknown error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
  {/* Header */}
  <header className="bg-white border-b border-blue-100 sticky top-0 z-50">
    <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/newhorizonlogo-I3M6VXexaxw3vJs5jxQMSwk9IRpI2t.png"
          alt="New Horizons"
          className="h-10 w-auto"
        />
        <div>
          <h1 className="text-xl font-bold text-blue-900">New Horizons</h1>
          <p className="text-xs text-blue-600">Lead City University ICT Registration</p>
        </div>
      </div>

   
    </div>
  </header>

  {/* Main */}
  <main className="max-w-2xl mx-auto px-4 py-12">
    <div className="text-center mb-8">
      <h2 className="text-4xl font-bold text-blue-900 mb-2">Student Registration</h2>
      <p className="text-gray-600">Register for Lead City University ICT Courses</p>
    </div>

    <div className="p-8 bg-white shadow-lg border border-blue-100 rounded-xl">
      {submitStatus === "error" && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-800 font-semibold">Error</p>
          <p className="text-red-700 text-sm">{errorMessage}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* First Name */}
        <div>
          <label className="text-blue-900 font-semibold">First Name *</label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            required
            onChange={handleInputChange}
            className="mt-2 w-full px-3 py-2 border border-blue-200 rounded-md focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your first name"
          />
        </div>

        {/* Surname */}
        <div>
          <label className="text-blue-900 font-semibold">Surname *</label>
          <input
            type="text"
            name="surName"
            value={formData.surName}
            required
            onChange={handleInputChange}
            className="mt-2 w-full px-3 py-2 border border-blue-200 rounded-md focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your surname"
          />
        </div>

        {/* Middle Name */}
        <div>
          <label className="text-blue-900 font-semibold">Middle Name *</label>
          <input
            type="text"
            name="middleName"
            value={formData.middleName}
            onChange={handleInputChange}
            className="mt-2 w-full px-3 py-2 border border-blue-200 rounded-md focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your middle name"
          />
        </div>

        {/* Email */}
        <div>
          <label className="text-blue-900 font-semibold">Email Address *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            required
            onChange={handleInputChange}
            className="mt-2 w-full px-3 py-2 border border-blue-200 rounded-md focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your email"
          />
        </div>

        {/* Phone Number */}
        <div>
          <label className="text-blue-900 font-semibold">Phone Number *</label>
          <input
            type="tel"
            name="phoneNumber"
            value={formData.phoneNumber}
            required
            onChange={handleInputChange}
            className="mt-2 w-full px-3 py-2 border border-blue-200 rounded-md focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your phone number"
          />
        </div>

        {/* Department */}
        <div>
          <label className="text-blue-900 font-semibold">Department *</label>
          <select
            name="department"
            value={formData.department}
            required
            onChange={handleInputChange}
            className="mt-2 w-full px-3 py-2 border border-blue-200 rounded-md focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select a department</option>
            <option>Computer Science</option>
            <option>Information Technology</option>
            <option>Software Engineering</option>
            <option>Cybersecurity</option>
          </select>
        </div>

        {/* Level */}
        <div>
          <label className="text-blue-900 font-semibold">Level *</label>
          <select
            name="yourLevel"
            value={formData.yourLevel}
            required
            onChange={handleInputChange}
            className="mt-2 w-full px-3 py-2 border border-blue-200 rounded-md focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select your level</option>
            <option>100Level</option>
            <option>200Level</option>
            <option>300Level</option>
            <option>400Level</option>
            <option>500Level</option>
          </select>
        </div>

        {/* Matric Number */}
        <div>
          <label className="text-blue-900 font-semibold">Matric Number *</label>
          <input
            type="text"
            name="matricNumber"
            value={formData.matricNumber}
            required
            onChange={handleInputChange}
            className="mt-2 w-full px-3 py-2 border border-blue-200 rounded-md focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your matric number"
          />
        </div>

        {/* Signature */}
        <div>
          <label className="text-blue-900 font-semibold">Upload Signature *</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="mt-2 w-full px-3 py-2 border border-blue-200 rounded-md bg-white focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Submit Button */}
        <button
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : "Submit Registration"}
        </button>
      </form>
    </div>
  </main>

  {/* Success Modal */}
  {showSuccessModal && registrationId && (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-sm">
        <h3 className="text-xl font-bold text-blue-900">Registration Successful!</h3>
        <p className="mt-2 text-gray-700">Your Registration ID:</p>
        <div className="mt-3 text-2xl font-bold text-blue-600">{registrationId}</div>

        <button
          onClick={() => setShowSuccessModal(false)}
          className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg"
        >
          Close
        </button>
      </div>
    </div>
  )}
</div>

  );
}
