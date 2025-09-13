import React from "react";
import "react-toastify/dist/ReactToastify.css";
import CompleteProfileForm from "../_components/complete-profile/CompleteProfileForm";

export default function CompleteProfilePage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto">
        <CompleteProfileForm />
      </div>
    </div>
  );
}
