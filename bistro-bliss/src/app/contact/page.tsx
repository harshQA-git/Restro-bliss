"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div className="bg-white">
      {/* Upper Cream Header */}
      <section className="bg-[#F9F9F7] pb-44 pt-16 sm:pb-56 sm:pt-[85px]">
        <div className="mx-auto max-w-[560px] px-4 text-center sm:px-6">
          <h1 className="font-display text-[40px] font-normal leading-[1.08] text-[#2C2F24] sm:text-[64px] sm:leading-[70px]">
            Contact Us
          </h1>
          <p className="mt-5 text-[18px] leading-[28px] text-[#495460]">
            We consider all the drivers of change gives you the components you
            need to change to create a truly happens.
          </p>
        </div>
      </section>

      {/* Overlapping Form Card */}
      <section className="relative z-10 mx-auto -mt-32 max-w-[797px] px-4 sm:-mt-44">
        <div className="rounded-[16px] bg-white p-7 shadow-[0px_2.979px_59.574px_0px_rgba(0,0,0,0.08)] sm:p-[40px]">
          {sent ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="mx-auto h-14 w-14 text-[#4D592B]" />
              <h2 className="mt-4 font-display text-3xl font-medium text-[#2C2F24]">
                Message Received!
              </h2>
              <p className="mx-auto mt-3 max-w-md text-[16px] leading-[24px] text-[#414536]">
                Thank you for reaching out, <strong>{name}</strong>. Our
                hospitality team will reply to <strong>{email}</strong> shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setName("");
                  setEmail("");
                  setSubject("");
                  setMessage("");
                }}
                className="mt-7 rounded-[118px] bg-[#AD343E] px-8 py-4 text-[16px] font-bold text-white transition hover:bg-[#922831]"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[16px] font-bold leading-[24px] text-[#2C2F24]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="mt-2 h-[60px] w-full rounded-[72px] border border-[#DBDFD0] bg-white px-6 text-[16px] text-[#2C2F24] placeholder:text-[#737865] outline-none transition focus:border-[#AD343E]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[16px] font-bold leading-[24px] text-[#2C2F24]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email address"
                    className="mt-2 h-[60px] w-full rounded-[72px] border border-[#DBDFD0] bg-white px-6 text-[16px] text-[#2C2F24] placeholder:text-[#737865] outline-none transition focus:border-[#AD343E]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-[16px] font-bold leading-[24px] text-[#2C2F24]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Write a subject"
                  className="mt-2 h-[60px] w-full rounded-[72px] border border-[#DBDFD0] bg-white px-6 text-[16px] text-[#2C2F24] placeholder:text-[#737865] outline-none transition focus:border-[#AD343E]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[16px] font-bold leading-[24px] text-[#2C2F24]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message"
                  className="mt-2 w-full rounded-[16px] border border-[#DBDFD0] bg-white p-6 text-[16px] text-[#2C2F24] placeholder:text-[#737865] outline-none transition focus:border-[#AD343E]"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-[118px] bg-[#AD343E] px-8 py-[20px] text-[16px] font-bold leading-[24px] text-white transition hover:bg-[#922831]"
              >
                Send
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Contact Info Row */}
      <section className="mx-auto max-w-[776px] px-4 py-20 sm:py-24">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
          <div>
            <h2 className="text-[20px] font-bold leading-[26px] text-[#2C2F24]">
              Call Us:
            </h2>
            <p className="mt-6 text-[24px] font-bold leading-[30px] tracking-[-0.72px] text-[#AD343E]">
              +1-234-567-8900
            </p>
          </div>

          <div>
            <h2 className="text-[20px] font-bold leading-[26px] text-[#2C2F24]">
              Hours:
            </h2>
            <p className="mt-6 text-[18px] leading-[28px] text-[#2C2F24]">
              Mon-Fri: 11am - 8pm
              <br />
              Sat, Sun: 9am - 10pm
            </p>
          </div>

          <div>
            <h2 className="text-[20px] font-bold leading-[26px] text-[#2C2F24]">
              Our Location:
            </h2>
            <p className="mt-6 text-[18px] leading-[28px] text-[#2C2F24]">
              123 Bridge Street
              <br />
              Nowhere Land, LA 12345
              <br />
              United States
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
