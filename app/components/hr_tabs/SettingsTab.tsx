"use client";

import { useState } from "react";

export default function SettingsTab() {
  const [companyName, setCompanyName] = useState("TechCorp Ltd");
  const [email, setEmail] = useState("hr@techcorp.com");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);

    // simulate API delay
    setTimeout(() => {
      setSaved(false);
    }, 2000);
  };

  return (
    <div>
      <div className="space-y-4 max-w-md">
        <input
          type="text"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          className="w-full p-3 border rounded-lg"
          placeholder="Company Name"
        />

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 border rounded-lg"
          placeholder="Company Email"
        />

        <button
          onClick={handleSave}
          className="bg-black text-white px-4 py-2 rounded-lg"
        >
          Save Settings
        </button>

        {saved && (
          <p className="text-green-600">Settings saved successfully ✅</p>
        )}
      </div>
    </div>
  );
}