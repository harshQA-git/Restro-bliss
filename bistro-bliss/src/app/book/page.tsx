"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";

const TIME_SLOTS = [
  "05:30 PM",
  "06:00 PM",
  "06:30 PM",
  "07:00 PM",
  "07:30 PM",
  "08:00 PM",
  "08:30 PM",
  "09:00 PM",
];

const PARTY_SIZES = [
  "1 Person",
  "2 Persons",
  "3 Persons",
  "4 Persons",
  "5 Persons",
  "6+ Persons",
];

export default function BookTablePage() {
  const [date, setDate] = useState("2026-12-20");
  const [time, setTime] = useState("06:30 PM");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [guests, setGuests] = useState("1 Person");
  const [confirmed, setConfirmed] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    try {
      const existing = JSON.parse(
        window.localStorage.getItem("bistro_bookings_v1") || "[]"
      );
      existing.unshift({
        id: `RES-${Date.now().toString(36).toUpperCase()}`,
        date,
        time,
        name: name.trim(),
        phone: phone.trim(),
        guests,
        createdAt: new Date().toISOString(),
      });
      window.localStorage.setItem(
        "bistro_bookings_v1",
        JSON.stringify(existing)
      );
    } catch {
      // Ignore storage failures
    }
    setConfirmed(true);
  }

  return (
    <div className="bg-white">
      {/* Upper Cream Header */}
      <section className="bg-[#F9F9F7] pb-44 pt-16 sm:pb-56 sm:pt-[85px]">
        <div className="mx-auto max-w-[580px] px-4 text-center sm:px-6">
          <h1 className="font-display text-[52px] font-normal leading-[1] text-[#2C2F24] sm:text-[100px] sm:leading-[96px]">
            Book A Table
          </h1>
          <p className="mt-5 text-[18px] leading-[28px] text-[#495460]">
            We consider all the drivers of change gives you the components you
            need to change to create a truly happens.
          </p>
        </div>
      </section>

      {/* Overlapping Map & Form Card */}
      <section className="relative">
        <div className="relative z-10 mx-auto -mt-32 max-w-[812px] px-4 sm:-mt-44">
          <div className="rounded-[16px] border border-white bg-white p-7 shadow-[0px_2.979px_59.574px_0px_rgba(0,0,0,0.08)] sm:p-[48px]">
            {confirmed ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto h-14 w-14 text-[#4D592B]" />
                <h2 className="mt-4 font-display text-3xl font-medium text-[#2C2F24]">
                  Table Reserved!
                </h2>
                <p className="mx-auto mt-3 max-w-md text-[16px] leading-[24px] text-[#414536]">
                  Thank you, <strong>{name}</strong>. Your reservation for{" "}
                  <strong>{guests}</strong> on <strong>{date}</strong> at{" "}
                  <strong>{time}</strong> is confirmed.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmed(false);
                    setName("");
                    setPhone("");
                  }}
                  className="mt-7 rounded-[118px] bg-[#AD343E] px-8 py-4 text-[16px] font-bold text-white transition hover:bg-[#922831]"
                >
                  Make Another Reservation
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="book-date"
                      className="block text-[16px] font-bold leading-[24px] text-[#2C2F24]"
                    >
                      Date
                    </label>
                    <input
                      id="book-date"
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="mt-2 h-[60px] w-full rounded-[72px] border border-[#DBDFD0] bg-white px-6 text-[16px] text-[#2C2F24] outline-none transition focus:border-[#AD343E]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="book-time"
                      className="block text-[16px] font-bold leading-[24px] text-[#2C2F24]"
                    >
                      Time
                    </label>
                    <select
                      id="book-time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="mt-2 h-[60px] w-full rounded-[72px] border border-[#DBDFD0] bg-white px-6 text-[16px] text-[#2C2F24] outline-none transition focus:border-[#AD343E]"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="book-name"
                      className="block text-[16px] font-bold leading-[24px] text-[#2C2F24]"
                    >
                      Name
                    </label>
                    <input
                      id="book-name"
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
                      htmlFor="book-phone"
                      className="block text-[16px] font-bold leading-[24px] text-[#2C2F24]"
                    >
                      Phone
                    </label>
                    <input
                      id="book-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="x-xxx-xxx-xxxx"
                      className="mt-2 h-[60px] w-full rounded-[72px] border border-[#DBDFD0] bg-white px-6 text-[16px] text-[#2C2F24] placeholder:text-[#737865] outline-none transition focus:border-[#AD343E]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="book-guests"
                    className="block text-[16px] font-bold leading-[24px] text-[#2C2F24]"
                  >
                    Total Person
                  </label>
                  <select
                    id="book-guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="mt-2 h-[60px] w-full rounded-[72px] border border-[#DBDFD0] bg-white px-6 text-[16px] text-[#2C2F24] outline-none transition focus:border-[#AD343E]"
                  >
                    {PARTY_SIZES.map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-[118px] bg-[#AD343E] px-8 py-[20px] text-[16px] font-bold leading-[24px] text-white transition hover:bg-[#922831]"
                >
                  Book A Table
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Map Backdrop */}
        <div className="-mt-48 h-[420px] w-full overflow-hidden sm:-mt-56 sm:h-[580px]">
          <img
            src="/figma/79ce4b15fd7c1e99.png"
            alt="Bistro Bliss restaurant map location"
            className="h-full w-full object-cover"
          />
        </div>
      </section>
    </div>
  );
}
