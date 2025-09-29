"use client";

import React, { useState } from "react";
import { GraduationCap, Mail, Phone, User, AlertCircle, CheckCircle2, X } from "lucide-react";

const JoinSchoolForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    grade: "",
    message: "",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [showSuccess, setShowSuccess] = useState(false);

  const validateField = (name: string, value: string) => {
    switch (name) {
      case "name":
        return value.trim().length < 3
          ? "Numele trebuie să aibă minim 3 caractere."
          : "";
      case "email":
        return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
          ? "Introdu un email valid."
          : "";
      case "phone":
        return !/^(07\d{8})$/.test(value)
          ? "Introdu un număr de telefon valid (07xxxxxxxx)."
          : "";
      case "grade":
        return value === "" ? "Selectează clasa dorită." : "";
      default:
        return "";
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: { [key: string]: string } = {};
    Object.entries(formData).forEach(([key, value]) => {
      if (["name", "email", "phone", "grade"].includes(key)) {
        newErrors[key] = validateField(key, value);
      }
    });

    setErrors(newErrors);
    if (Object.values(newErrors).some((e) => e)) return;

    console.log("Form data submitted:", formData);
    setFormData({ name: "", email: "", phone: "", grade: "", message: "" });

    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3500);
  };

  return (
    <section className="w-full py-24 bg-gradient-to-br from-blue-50 to-blue-100 relative">
      {/* ✅ TOAST SUCCESS */}
      {showSuccess && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
          <div className="bg-green-600 text-white px-6 py-3 rounded-xl shadow-lg flex items-center gap-2 animate-slide-down">
            <CheckCircle2 className="w-5 h-5" />
            Formular trimis! Vei fi contactat în curând.
            <button onClick={() => setShowSuccess(false)}>
              <X className="w-4 h-4 opacity-70 hover:opacity-100" />
            </button>
          </div>
        </div>
      )}

      <div className="container mx-auto px-6 max-w-3xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-200 rounded-full mb-4 shadow-md">
            <GraduationCap className="w-8 h-8 text-blue-900" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900">
            Înscrie-te la Școala Noastră
          </h2>
          <p className="text-gray-600 mt-3 max-w-xl mx-auto text-lg">
            Completează formularul de mai jos pentru a începe procesul de înscriere
            în clasele <span className="font-bold text-gray-600">0 - VIII</span>.
          </p>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl shadow-xl p-8 sm:p-10 space-y-6 border border-gray-200"
        >
          {[
            {
              label: "Nume complet",
              name: "name",
              type: "text",
              placeholder: "Introdu numele tău",
              icon: <User className="absolute left-3 top-3 w-5 h-5 text-gray-400" />,
            },
            {
              label: "Email",
              name: "email",
              type: "email",
              placeholder: "Introdu email-ul tău",
              icon: <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />,
            },
            {
              label: "Telefon",
              name: "phone",
              type: "tel",
              placeholder: "07xx xxx xxx",
              icon: <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />,
            },
          ].map(({ label, name, type, placeholder, icon }) => (
            <div key={name}>
              <label className="block text-gray-700 font-semibold mb-2">{label}</label>
              <div className="relative">
                {icon}
                <input
                  type={type}
                  name={name}
                  value={formData[name as keyof typeof formData]}
                  onChange={handleChange}
                  placeholder={placeholder}
                  className={`w-full border rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 transition-all ${
                    errors[name]
                      ? "border-red-400 focus:ring-red-400"
                      : "border-gray-300 focus:ring-blue-500"
                  }`}
                />
              </div>
              {errors[name] && (
                <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" /> {errors[name]}
                </p>
              )}
            </div>
          ))}


          <div>
            <label
      htmlFor="grade" 
      className="block text-gray-700 font-semibold mb-2"
      >
     Clasa dorită
      </label>
            <select
            id="grade"
              name="grade"
              value={formData.grade}
              onChange={handleChange}
              className={`w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 transition-all ${
                errors.grade
                  ? "border-red-400 focus:ring-red-400"
                  : "border-gray-300 focus:ring-blue-500"
              }`}
            >
              <option value="">Selectează clasa</option>
              {[...Array(9)].map((_, i) => (
                <option key={i} value={i}>
                  {i === 0 ? "Clasa 0 (Pregătitoare)" : `Clasa ${i}`}
                </option>
              ))}
            </select>
            {errors.grade && (
              <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" /> {errors.grade}
              </p>
            )}
          </div>

          {/* Message */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Mesaj (opțional)
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Scrie un mesaj (opțional)"
              rows={4}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-900 hover:bg-blue-800 text-white font-bold py-3 rounded-xl shadow-lg transition transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Trimite Cererea
          </button>
        </form>
      </div>
    </section>
  );
};

export default JoinSchoolForm;
