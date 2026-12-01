"use client";
import React, { useState } from "react";
import {
  CONTACT_EMAIL,
  LOCATION,
  PHONE_DISPLAY,
  PHONE_HREF,
  SOCIALS,
} from "../data/site";
import {
  IconGitHub,
  IconLinkedIn,
  IconMail,
  IconMapPin,
  IconPhone,
} from "./Icons";
import { ScrollReveal } from "./ScrollReveal";

const links = [
  { icon: IconMapPin, label: "Location", value: LOCATION, href: undefined },
  { icon: IconMail, label: "Email", value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  { icon: IconPhone, label: "Phone", value: PHONE_DISPLAY, href: PHONE_HREF },
  { icon: IconLinkedIn, label: "LinkedIn", value: "tasif-hossain-emon", href: SOCIALS.linkedin },
  { icon: IconGitHub, label: "GitHub", value: "github.com/tasifHE", href: SOCIALS.github },
];

export function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Failed to send message.");
      }
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Failed to send message.");
    }
  };

  return (
    <section id="contact" className="section-padding">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <h2 className="section-title">Contact</h2>
          </div>
          <div className="contact-grid">
            <div className="contact-info-card">
              <p className="bio-text" style={{ marginBottom: 0 }}>
                Have a role, a project or a game you want to talk about? Email me or use the form. I usually reply within a day or two.
              </p>
              <div className="contact-links-list">
                {links.map((item) => {
                  const Icon = item.icon;
                  const content = (
                    <>
                      <span className="contact-link-icon">
                        <Icon size={18} />
                      </span>
                      <div>
                        <div className="profile-detail-label">{item.label}</div>
                        <div>{item.value}</div>
                      </div>
                    </>
                  );
                  return item.href ? (
                    <a
                      key={item.label}
                      href={item.href}
                      className="contact-link-item"
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    >
                      {content}
                    </a>
                  ) : (
                    <div key={item.label} className="contact-link-item">
                      {content}
                    </div>
                  );
                })}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="contact-form-card">
              <div className="form-group-redesign">
                <label htmlFor="name-field" className="form-label-redesign">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name-field"
                  className="form-control-redesign"
                  autoComplete="name"
                  maxLength={100}
                  required
                />
              </div>
              <div className="form-group-redesign">
                <label htmlFor="email-field" className="form-label-redesign">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  id="email-field"
                  className="form-control-redesign"
                  autoComplete="email"
                  maxLength={200}
                  required
                />
              </div>
              <div className="form-group-redesign">
                <label htmlFor="subject-field" className="form-label-redesign">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  id="subject-field"
                  className="form-control-redesign"
                  maxLength={150}
                  required
                />
              </div>
              <div className="form-group-redesign">
                <label htmlFor="message-field" className="form-label-redesign">
                  Message
                </label>
                <textarea
                  name="message"
                  id="message-field"
                  className="form-control-redesign"
                  rows={5}
                  maxLength={5000}
                  required
                ></textarea>
              </div>
              {/* Honeypot: hidden from people, filled in by most spam bots. */}
              <div className="hp-field" aria-hidden="true">
                <label htmlFor="website-field">Website</label>
                <input
                  type="text"
                  name="website"
                  id="website-field"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div aria-live="polite">
                {status === "error" && (
                  <p className="form-status form-status--error">{errorMessage}</p>
                )}
                {status === "success" && (
                  <p className="form-status form-status--ok">
                    Thanks, your message was sent. I&apos;ll get back to you soon.
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="btn-primary-gold"
                disabled={status === "loading"}
                style={{ width: "100%", justifyContent: "center" }}
              >
                {status === "loading" ? "Sending..." : "Send message"}
              </button>
            </form>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
