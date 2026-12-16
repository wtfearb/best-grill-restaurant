"use client";

import { useState } from "react";
import {
  CalendarCheck,
  MapPin,
  MessageCircle,
  ShoppingBag,
  Users,
  Utensils,
} from "lucide-react";
import {
  GROUP_TYPES,
  MENU_CATEGORIES,
  ORDER_TYPES,
  PARTY_SIZES,
  buildOrderWhatsAppUrl,
  buildReservationWhatsAppUrl,
  type GroupType,
  type OrderType,
  type PartySize,
} from "@/lib/business";

type ActiveTab = "order" | "reserve";

export function WhatsAppOrderOrReserve() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("order");

  const [orderType, setOrderType] = useState<OrderType>(ORDER_TYPES[0]);
  const [selectedCategory, setSelectedCategory] = useState<string>(
    MENU_CATEGORIES[0].title
  );
  const [ajmanArea, setAjmanArea] = useState<string>("");

  const [partySize, setPartySize] = useState<PartySize>(PARTY_SIZES[1]);
  const [groupType, setGroupType] = useState<GroupType>(GROUP_TYPES[0]);
  const [reservationNotes, setReservationNotes] = useState<string>("");

  const orderHref = buildOrderWhatsAppUrl(
    orderType,
    selectedCategory,
    ajmanArea
  );
  const reservationHref = buildReservationWhatsAppUrl(
    partySize,
    groupType,
    reservationNotes
  );

  return (
    <div className="rounded-2xl border border-[#E5DDD2] bg-white p-5 shadow-lg shadow-[#18181B]/5 sm:p-6">
      <div
        role="tablist"
        aria-label="Direct Order or Table Reservation"
        className="grid grid-cols-2 gap-1.5 rounded-xl border border-[#EAE3D8] bg-[#F7F4F0] p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "order"}
          onClick={() => setActiveTab("order")}
          className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-xs font-bold transition-colors sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] ${
            activeTab === "order"
              ? "bg-[#B91C1C] text-white shadow-sm"
              : "text-[#3F3F46] hover:text-[#18181B]"
          }`}
        >
          <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Order Direct</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "reserve"}
          onClick={() => setActiveTab("reserve")}
          className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-xs font-bold transition-colors sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] ${
            activeTab === "reserve"
              ? "bg-[#B91C1C] text-white shadow-sm"
              : "text-[#3F3F46] hover:text-[#18181B]"
          }`}
        >
          <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Reserve a Table</span>
        </button>
      </div>

      {activeTab === "order" ? (
        <div role="tabpanel" aria-label="Order Direct" className="mt-5 space-y-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#92400E]">
              1. Service Mode
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {ORDER_TYPES.map((type) => {
                const selected = orderType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setOrderType(type)}
                    className={`rounded-xl border px-3 py-2.5 text-center text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] ${
                      selected
                        ? "border-[#B91C1C] bg-[#FEF2F2] text-[#991B1B]"
                        : "border-[#E5DDD2] bg-[#FFFDFB] text-[#3F3F46] hover:border-[#B45309]"
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="order-category-select"
              className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#92400E]"
            >
              <Utensils className="h-3.5 w-3.5" aria-hidden="true" />
              <span>2. Signature Menu Category</span>
            </label>
            <select
              id="order-category-select"
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
              className="mt-2 w-full rounded-xl border border-[#D6CFC5] bg-[#FFFDFB] px-3.5 py-2.5 text-sm font-medium text-[#18181B] focus:border-[#B91C1C] focus:outline-none focus:ring-2 focus:ring-[#B91C1C]/20"
            >
              {MENU_CATEGORIES.map((category) => (
                <option key={category.id} value={category.title}>
                  {category.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="ajman-area-input"
              className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#92400E]"
            >
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>3. Ajman Area (Optional)</span>
            </label>
            <input
              id="ajman-area-input"
              type="text"
              value={ajmanArea}
              onChange={(event) => setAjmanArea(event.target.value)}
              placeholder=""
              className="mt-2 w-full rounded-xl border border-[#D6CFC5] bg-[#FFFDFB] px-3.5 py-2.5 text-sm text-[#18181B] focus:border-[#B91C1C] focus:outline-none focus:ring-2 focus:ring-[#B91C1C]/20"
            />
          </div>

          <a
            href={orderHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#B91C1C] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#991B1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Send Direct Order on WhatsApp</span>
          </a>
        </div>
      ) : (
        <div
          role="tabpanel"
          aria-label="Reserve a Table"
          className="mt-5 space-y-4"
        >
          <div>
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#92400E]">
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              <span>1. Party Size</span>
            </p>
            <div className="mt-2 grid grid-cols-4 gap-2">
              {PARTY_SIZES.map((size) => {
                const selected = partySize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setPartySize(size)}
                    className={`rounded-xl border px-2 py-2.5 text-center text-xs font-bold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] ${
                      selected
                        ? "border-[#B91C1C] bg-[#FEF2F2] text-[#991B1B]"
                        : "border-[#E5DDD2] bg-[#FFFDFB] text-[#3F3F46] hover:border-[#B45309]"
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#92400E]">
              2. Dining Type
            </p>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {GROUP_TYPES.map((option) => {
                const selected = groupType === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setGroupType(option)}
                    className={`rounded-xl border px-3 py-2.5 text-center text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] ${
                      selected
                        ? "border-[#B91C1C] bg-[#FEF2F2] text-[#991B1B]"
                        : "border-[#E5DDD2] bg-[#FFFDFB] text-[#3F3F46] hover:border-[#B45309]"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="reservation-notes-input"
              className="block text-xs font-bold uppercase tracking-wider text-[#92400E]"
            >
              3. Preferred Time / Notes (Optional)
            </label>
            <input
              id="reservation-notes-input"
              type="text"
              value={reservationNotes}
              onChange={(event) => setReservationNotes(event.target.value)}
              placeholder=""
              className="mt-2 w-full rounded-xl border border-[#D6CFC5] bg-[#FFFDFB] px-3.5 py-2.5 text-sm text-[#18181B] focus:border-[#B91C1C] focus:outline-none focus:ring-2 focus:ring-[#B91C1C]/20"
            />
          </div>

          <a
            href={reservationHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#B91C1C] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#991B1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Reserve Table on WhatsApp</span>
          </a>
        </div>
      )}

      <p className="mt-3 text-center text-xs text-[#52525B]">
        Direct WhatsApp ordering &amp; table requests — zero third-party app markups.
      </p>
    </div>
  );
}
