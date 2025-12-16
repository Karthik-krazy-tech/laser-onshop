"use client";

import { useEffect, useState } from "react";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function LoginModal({ open, onClose }: any) {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [confirmation, setConfirmation] = useState<any>(null);

  useEffect(() => {
    if (!open) return;

    if (typeof window === "undefined") return;

    if (!window.recaptchaVerifier) {
      console.log("🟡 Initializing reCAPTCHA");

      window.recaptchaVerifier = new RecaptchaVerifier(
        auth,
        "recaptcha-container",
        {
          size: "invisible",
          callback: () => console.log("✅ reCAPTCHA solved"),
        }
      );
    }
  }, [open]);

  const sendOtp = async () => {
    try {
      const appVerifier = window.recaptchaVerifier!;
      const result = await signInWithPhoneNumber(auth, phone, appVerifier);
      setConfirmation(result);
    } catch (err: any) {
      console.error(err);
      alert(err.message);
    }
  };

  const verifyOtp = async () => {
    try {
      await confirmation.confirm(otp);
      onClose();
    } catch {
      alert("Invalid OTP");
    }
  };

  if (!open) return null;

  return (
    <>
      {!confirmation ? (
        <>
          <input
            placeholder="+91XXXXXXXXXX"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <button onClick={sendOtp}>Send OTP</button>
        </>
      ) : (
        <>
          <input
            placeholder="OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />
          <button onClick={verifyOtp}>Verify OTP</button>
        </>
      )}

      {/* MUST EXIST IN DOM */}
      <div id="recaptcha-container"></div>
    </>
  );
}
