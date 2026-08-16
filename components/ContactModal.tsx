"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const WORK_TYPES = [
  "Videography",
  "Video Editing",
  "Graphic Design",
  "Creative Direction",
] as const;

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [preferredContact, setPreferredContact] = useState("WhatsApp");
  const [contactHandle, setContactHandle] = useState("");
  const [selectedWorks, setSelectedWorks] = useState<string[]>(["Videography"]);
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  if (!isOpen) return null;

  const toggleWorkType = (type: string) => {
    if (selectedWorks.includes(type)) {
      if (selectedWorks.length > 1) {
        setSelectedWorks(selectedWorks.filter((w) => w !== type));
      }
    } else {
      setSelectedWorks([...selectedWorks, type]);
    }
  };

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!name.trim()) errs.name = "Please enter your name.";
    if (!email.trim()) {
      errs.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = "Please enter a valid email format.";
    }
    if (!contactHandle.trim()) {
      errs.contactHandle = `Please provide your ${preferredContact} handle or phone number.`;
    }
    if (selectedWorks.length === 0) {
      errs.works = "Please select at least one type of work.";
    }
    if (!message.trim()) {
      errs.message = "Please share a few details about your project or vision.";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          preferredContact,
          contactHandle,
          workTypes: selectedWorks,
          message,
        }),
      });

      if (response.ok) {
        setSubmitStatus("success");
        setTimeout(() => {
          setIsSubmitting(false);
          onClose();
          router.push("/thank-you");
        }, 800);
      } else {
        throw new Error("Failed to send via server");
      }
    } catch {
      // Fallback direct mailto trigger if offline or serverless cold start
      const subject = encodeURIComponent(`Project Inquiry: ${name} [${selectedWorks.join(", ")}]`);
      const body = encodeURIComponent(
        `Hi Aryan,\n\nName: ${name}\nEmail: ${email}\nPreferred Contact: ${preferredContact} (${contactHandle})\nRequested Work: ${selectedWorks.join(
          ", "
        )}\n\nProject Details:\n${message}\n\nSent from Aryan Kapil Creative Portfolio Portal`
      );
      window.location.href = `mailto:arkapil2007251@gmail.com?subject=${subject}&body=${body}`;

      setSubmitStatus("success");
      setTimeout(() => {
        setIsSubmitting(false);
        onClose();
        router.push("/thank-you");
      }, 900);
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(3, 5, 8, 0.88)",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
        zIndex: 99999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
        overflowY: "auto",
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "600px",
          background: "#080c14",
          border: "1px solid rgba(255, 255, 255, 0.12)",
          borderRadius: "18px",
          padding: "clamp(24px, 5vw, 36px)",
          color: "#ffffff",
          position: "relative",
          boxShadow: "0 24px 80px rgba(0,0,0,0.85)",
          margin: "auto",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "20px",
            right: "20px",
            background: "rgba(255, 255, 255, 0.08)",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            color: "#ffffff",
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            fontSize: "1.2rem",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "background 0.2s",
          }}
          aria-label="Close modal"
        >
          ×
        </button>

        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.75rem",
            color: "#c8ff3c",
            letterSpacing: "0.15em",
            marginBottom: "6px",
          }}
        >
          DIRECT INQUIRY // ARYAN KAPIL STUDIO
        </div>
        <h2
          style={{
            fontSize: "clamp(1.6rem, 4vw, 2.2rem)",
            margin: "0 0 6px 0",
            textTransform: "uppercase",
            letterSpacing: "-0.02em",
          }}
        >
          Send Project Brief
        </h2>
        <p style={{ color: "rgba(255, 255, 255, 0.6)", fontSize: "0.85rem", margin: "0 0 20px 0" }}>
          Fill out the details below to transmit an inquiry directly to Aryan Kapil&apos;s personal inbox.
        </p>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          {/* Name & Email Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "12px" }}>
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "0.7rem",
                  fontFamily: "var(--font-mono)",
                  color: "rgba(255,255,255,0.7)",
                  marginBottom: "5px",
                }}
              >
                YOUR NAME *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Christopher Nolan"
                style={{
                  width: "100%",
                  padding: "11px 13px",
                  background: "rgba(255, 255, 255, 0.05)",
                  border: `1px solid ${errors.name ? "#ff4757" : "rgba(255, 255, 255, 0.15)"}`,
                  borderRadius: "8px",
                  color: "#fff",
                  fontSize: "0.9rem",
                  outline: "none",
                }}
              />
              {errors.name && (
                <span style={{ color: "#ff4757", fontSize: "0.72rem", marginTop: "3px", display: "block" }}>
                  {errors.name}
                </span>
              )}
            </div>

            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "0.7rem",
                  fontFamily: "var(--font-mono)",
                  color: "rgba(255,255,255,0.7)",
                  marginBottom: "5px",
                }}
              >
                EMAIL ADDRESS *
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your.email@domain.com"
                style={{
                  width: "100%",
                  padding: "11px 13px",
                  background: "rgba(255, 255, 255, 0.05)",
                  border: `1px solid ${errors.email ? "#ff4757" : "rgba(255, 255, 255, 0.15)"}`,
                  borderRadius: "8px",
                  color: "#fff",
                  fontSize: "0.9rem",
                  outline: "none",
                }}
              />
              {errors.email && (
                <span style={{ color: "#ff4757", fontSize: "0.72rem", marginTop: "3px", display: "block" }}>
                  {errors.email}
                </span>
              )}
            </div>
          </div>

          {/* Preferred Mode of Contact Besides Email */}
          <div>
            <label
              style={{
                display: "block",
                fontSize: "0.7rem",
                fontFamily: "var(--font-mono)",
                color: "rgba(255,255,255,0.7)",
                marginBottom: "5px",
              }}
            >
              PREFERRED CONTACT (BESIDES EMAIL) *
            </label>
            <div style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: "8px" }}>
              <select
                value={preferredContact}
                onChange={(e) => setPreferredContact(e.target.value)}
                style={{
                  width: "100%",
                  padding: "11px 10px",
                  background: "#0d131f",
                  border: "1px solid rgba(255, 255, 255, 0.15)",
                  borderRadius: "8px",
                  color: "#c8ff3c",
                  fontSize: "0.85rem",
                  fontFamily: "var(--font-mono)",
                  outline: "none",
                  cursor: "pointer",
                }}
              >
                <option value="WhatsApp">WhatsApp</option>
                <option value="Instagram">Instagram</option>
                <option value="Phone Call">Phone Call</option>
                <option value="Telegram">Telegram</option>
              </select>

              <input
                type="text"
                value={contactHandle}
                onChange={(e) => setContactHandle(e.target.value)}
                placeholder={
                  preferredContact === "Instagram"
                    ? "@your_instagram_handle"
                    : preferredContact === "Telegram"
                    ? "@telegram_username"
                    : "+91 98765 43210 (Phone / WhatsApp)"
                }
                style={{
                  width: "100%",
                  padding: "11px 13px",
                  background: "rgba(255, 255, 255, 0.05)",
                  border: `1px solid ${errors.contactHandle ? "#ff4757" : "rgba(255, 255, 255, 0.15)"}`,
                  borderRadius: "8px",
                  color: "#fff",
                  fontSize: "0.9rem",
                  outline: "none",
                }}
              />
            </div>
            {errors.contactHandle && (
              <span style={{ color: "#ff4757", fontSize: "0.72rem", marginTop: "3px", display: "block" }}>
                {errors.contactHandle}
              </span>
            )}
          </div>

          {/* Type of Work (Videography, Video Editing, Graphic Design, Creative Direction) */}
          <div>
            <label
              style={{
                display: "block",
                fontSize: "0.7rem",
                fontFamily: "var(--font-mono)",
                color: "rgba(255,255,255,0.7)",
                marginBottom: "8px",
              }}
            >
              TYPE OF WORK REQUIRED (SELECT ALL THAT APPLY) *
            </label>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
                gap: "8px",
              }}
            >
              {WORK_TYPES.map((type) => {
                const isSelected = selectedWorks.includes(type);
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => toggleWorkType(type)}
                    style={{
                      padding: "10px 8px",
                      background: isSelected ? "rgba(200, 255, 60, 0.15)" : "rgba(255, 255, 255, 0.04)",
                      border: `1px solid ${isSelected ? "#c8ff3c" : "rgba(255, 255, 255, 0.12)"}`,
                      borderRadius: "8px",
                      color: isSelected ? "#c8ff3c" : "rgba(255, 255, 255, 0.8)",
                      fontSize: "0.78rem",
                      fontFamily: "var(--font-mono)",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "6px",
                      transition: "all 0.15s ease",
                    }}
                  >
                    <span>{isSelected ? "✓" : "+"}</span> {type}
                  </button>
                );
              })}
            </div>
            {errors.works && (
              <span style={{ color: "#ff4757", fontSize: "0.72rem", marginTop: "3px", display: "block" }}>
                {errors.works}
              </span>
            )}
          </div>

          {/* Project Details */}
          <div>
            <label
              style={{
                display: "block",
                fontSize: "0.7rem",
                fontFamily: "var(--font-mono)",
                color: "rgba(255,255,255,0.7)",
                marginBottom: "5px",
              }}
            >
              PROJECT DETAILS &amp; TIMELINE *
            </label>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell Aryan about your project goals, scope, timeline, or vision..."
              style={{
                width: "100%",
                padding: "11px 13px",
                background: "rgba(255, 255, 255, 0.05)",
                border: `1px solid ${errors.message ? "#ff4757" : "rgba(255, 255, 255, 0.15)"}`,
                borderRadius: "8px",
                color: "#fff",
                fontSize: "0.9rem",
                outline: "none",
                resize: "vertical",
              }}
            />
            {errors.message && (
              <span style={{ color: "#ff4757", fontSize: "0.72rem", marginTop: "3px", display: "block" }}>
                {errors.message}
              </span>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              marginTop: "6px",
              padding: "15px",
              background: isSubmitting ? "#333" : "#c8ff3c",
              color: "#05070a",
              fontWeight: 800,
              fontSize: "0.88rem",
              letterSpacing: "0.06em",
              border: "none",
              borderRadius: "8px",
              cursor: isSubmitting ? "not-allowed" : "pointer",
              textTransform: "uppercase",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              boxShadow: "0 8px 24px rgba(200, 255, 60, 0.25)",
              transition: "transform 0.15s, background 0.15s",
            }}
          >
            {isSubmitting ? "TRANSMITTING EMAIL TO ARYAN..." : "SEND INQUIRY DIRECTLY ↗"}
          </button>
        </form>

        {/* Footer info */}
        <div
          style={{
            marginTop: "18px",
            paddingTop: "14px",
            borderTop: "1px solid rgba(255, 255, 255, 0.08)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "0.72rem",
            color: "rgba(255, 255, 255, 0.5)",
            fontFamily: "var(--font-mono)",
            flexWrap: "wrap",
            gap: "8px",
          }}
        >
          <span>MUMBAI, INDIA</span>
          <span style={{ color: "#00f2fe" }}>TO: arkapil2007251@gmail.com</span>
        </div>
      </div>
    </div>
  );
}
