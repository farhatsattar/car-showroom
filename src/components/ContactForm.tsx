"use client";

import { useState, FormEvent } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-green-500/30 bg-green-500/10 p-8 text-center">
        <div className="mb-4 text-4xl">✓</div>
        <h3 className="mb-2 text-xl font-bold text-white">Thank You!</h3>
        <p className="text-gray-400">
          Your driving experience request has been received. Our team will contact
          you shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="First Name" name="firstName" type="text" required />
        <Field label="Last Name" name="lastName" type="text" required />
      </div>
      <Field label="CNIC" name="cnic" type="text" placeholder="12345-1234567-1" required />
      <Field label="Email" name="email" type="email" required />
      <Field label="Mobile" name="mobile" type="tel" placeholder="+92 3XX XXXXXXX" required />
      <button
        type="submit"
        className="w-full rounded-full bg-orange-500 py-3 font-semibold text-white transition-colors hover:bg-orange-600"
      >
        Submit Request
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type,
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-gray-300">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-lg border border-white/10 bg-zinc-800 px-4 py-3 text-white placeholder-gray-500 outline-none transition-colors focus:border-orange-500"
      />
    </div>
  );
}
