import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  CreditCard,
  Lock,
  PackageCheck,
  Truck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { OrderDetails } from '../types/store';
import { SafeImage } from './SafeImage';

interface CheckoutViewProps {
  onBackToStore: () => void;
}

interface FormState {
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  shippingMethod: 'standard' | 'express';
  paymentMethod: 'card' | 'cod';
  cardNumber: string;
  cardExpiry: string;
  cardCvc: string;
}

function formatCardNumber(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 19);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

function formatCardExpiry(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  if (digits.length >= 3) {
    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  }
  return digits;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({ onBackToStore }) => {
  const {
    cart,
    subtotal,
    discountAmount,
    shippingCost,
    taxAmount,
    promoCode,
    placeOrder,
  } = useStore();

  const [form, setForm] = useState<FormState>({
    customerName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'United States',
    shippingMethod: 'standard',
    paymentMethod: 'card',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [confirmedOrder, setConfirmedOrder] = useState<OrderDetails | null>(null);
  const [mobileSummaryOpen, setMobileSummaryOpen] = useState(false);

  const effectiveShipping = form.shippingMethod === 'express' ? 28 : shippingCost;
  const discountedSub = Math.max(0, subtotal - discountAmount);
  const finalTotal = Math.round((discountedSub + effectiveShipping + taxAmount) * 100) / 100;
  const totalItemsCount = cart.reduce((s, i) => s + i.quantity, 0);

  const updateField = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): { ok: boolean; firstError?: keyof FormState } => {
    const next: Partial<Record<keyof FormState, string>> = {};

    if (form.customerName.trim().length < 2) {
      next.customerName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!/^[+\d\s()-]{7,20}$/.test(form.phone.trim())) {
      next.phone = 'Please enter a valid contact phone number.';
    }
    if (form.address.trim().length < 5) {
      next.address = 'Please enter a complete street address.';
    }
    if (form.city.trim().length < 2) {
      next.city = 'City is required.';
    }
    if (form.postalCode.trim().length < 3) {
      next.postalCode = 'Postal / ZIP code is required.';
    }
    if (form.country.trim().length < 2) {
      next.country = 'Country is required.';
    }

    if (form.paymentMethod === 'card') {
      const digits = form.cardNumber.replace(/\D/g, '');
      if (digits.length < 13 || digits.length > 19) {
        next.cardNumber = 'Enter a valid 13–19 digit card number.';
      }
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(form.cardExpiry.trim())) {
        next.cardExpiry = 'Use MM/YY format.';
      }
      if (!/^\d{3,4}$/.test(form.cardCvc.trim())) {
        next.cardCvc = 'Enter a 3 or 4 digit security code.';
      }
    }

    setErrors(next);
    const keys = Object.keys(next) as (keyof FormState)[];
    return { ok: keys.length === 0, firstError: keys[0] };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    const result = validate();
    if (!result.ok) {
      if (result.firstError) {
        document
          .getElementById(`checkout-${result.firstError}`)
          ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    const order = placeOrder({
      customerName: form.customerName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      city: form.city.trim(),
      postalCode: form.postalCode.trim(),
      country: form.country.trim(),
      shippingMethod: form.shippingMethod,
      paymentMethod: form.paymentMethod,
    });
    setConfirmedOrder(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (confirmedOrder) {
    return (
      <div className="bg-[#f9f9f7] min-h-screen py-8 sm:py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-5">
          <div className="bg-white border border-[#e5e5e2] rounded-[4px] p-5 sm:p-10">
            <div className="flex items-center gap-3 text-[#3e4a3e]">
              <CheckCircle2 className="w-6 h-6 stroke-[1.5] shrink-0" />
              <span className="text-xs font-semibold uppercase tracking-[0.12em]">
                Order Confirmed — Preparing Shipment
              </span>
            </div>

            <h1 className="font-editorial text-[28px] sm:text-[40px] leading-tight text-[#111111] mt-3">
              Thank you, {confirmedOrder.customerName}
            </h1>
            <p className="text-sm text-[#444748] mt-2 break-words">
              Order confirmation recorded for{' '}
              <strong className="text-[#111111]">{confirmedOrder.email}</strong>.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-[#f9f9f7] border border-[#e5e5e2] rounded-[4px] text-xs">
              <div>
                <p className="uppercase tracking-[0.08em] text-[#5f5e5e]">Order Number</p>
                <p className="font-semibold text-[#111111] mt-1 tabular-nums">
                  {confirmedOrder.orderId}
                </p>
              </div>
              <div>
                <p className="uppercase tracking-[0.08em] text-[#5f5e5e]">Order Date</p>
                <p className="font-semibold text-[#111111] mt-1">
                  {confirmedOrder.placedAt}
                </p>
              </div>
              <div>
                <p className="uppercase tracking-[0.08em] text-[#5f5e5e]">
                  Estimated Delivery
                </p>
                <p className="font-semibold text-[#111111] mt-1">
                  {confirmedOrder.estimatedDelivery}
                </p>
              </div>
            </div>

            {/* Shipping & Payment Details */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-[#444748] border-b border-[#e5e5e2] pb-6">
              <div>
                <p className="uppercase tracking-[0.08em] font-semibold text-[#111111] mb-1.5">
                  Delivery Address
                </p>
                <p>{confirmedOrder.customerName}</p>
                <p>{confirmedOrder.address}</p>
                <p>
                  {confirmedOrder.city}, {confirmedOrder.postalCode}
                </p>
                <p>{confirmedOrder.country}</p>
                <p className="mt-1">Tel: {confirmedOrder.phone}</p>
              </div>
              <div>
                <p className="uppercase tracking-[0.08em] font-semibold text-[#111111] mb-1.5">
                  Payment &amp; Method
                </p>
                <p>
                  {confirmedOrder.paymentMethod === 'cod'
                    ? 'Cash on Delivery (COD)'
                    : 'Credit / Debit Card'}
                </p>
                <p className="mt-1">
                  {confirmedOrder.shippingMethod === 'express'
                    ? 'Express Atelier Courier'
                    : 'Carbon-Neutral Standard Shipping'}
                </p>
              </div>
            </div>

            {/* Itemized Receipt */}
            <div className="mt-6 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#111111]">
                Items Purchased ({confirmedOrder.items.reduce((s, i) => s + i.quantity, 0)})
              </p>
              <div className="divide-y divide-[#e5e5e2]">
                {confirmedOrder.items.map((item) => {
                  const unitPrice = item.product.discountPrice ?? item.product.price;
                  return (
                    <div key={item.id} className="py-3 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <SafeImage
                          src={item.selectedColor.image || item.product.images[0]}
                          alt={item.product.name}
                          className="w-12 aspect-[3/4] object-cover bg-[#f4f4f2] rounded-[2px] border border-[#e5e5e2] shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#111111] truncate">
                            {item.product.name}
                          </p>
                          <p className="text-xs text-[#5f5e5e]">
                            {item.selectedColor.name} · Size {item.selectedSize} · Qty{' '}
                            {item.quantity}
                          </p>
                        </div>
                      </div>
                      <p className="text-sm font-semibold tabular-nums text-[#111111] shrink-0">
                        ${(unitPrice * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#e5e5e2] space-y-1.5 text-xs text-[#444748] tabular-nums">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${confirmedOrder.subtotal.toFixed(2)}</span>
              </div>
              {confirmedOrder.discount > 0 && (
                <div className="flex justify-between text-[#7a5823]">
                  <span>Discount</span>
                  <span>−${confirmedOrder.discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>
                  {confirmedOrder.shippingCost === 0
                    ? 'Complimentary'
                    : `$${confirmedOrder.shippingCost.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Tax</span>
                <span>${confirmedOrder.tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-[#e5e5e2] text-base font-semibold text-[#111111]">
                <span>Total</span>
                <span>${confirmedOrder.total.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onBackToStore}
              className="mt-8 w-full min-h-[44px] h-12 bg-[#111111] text-white hover:bg-[#2a2a2a] rounded-[4px] text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="bg-[#f9f9f7] min-h-[70vh] flex items-center justify-center px-4 sm:px-5">
        <div className="max-w-md w-full bg-white border border-[#e5e5e2] rounded-[4px] p-8 sm:p-10 text-center">
          <PackageCheck className="w-8 h-8 stroke-[1.25] mx-auto text-[#7a5823] mb-3" />
          <h1 className="font-editorial text-2xl text-[#111111]">
            Your Shopping Bag is Empty
          </h1>
          <p className="text-sm text-[#5f5e5e] mt-2">
            Add garments to your bag before proceeding to checkout.
          </p>
          <button
            type="button"
            onClick={onBackToStore}
            className="mt-6 min-h-[44px] h-11 px-6 bg-[#111111] text-white rounded-[4px] text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer"
          >
            Return to Storefront
          </button>
        </div>
      </div>
    );
  }

  const summaryItemsMarkup = (
    <>
      <div className="divide-y divide-[#e5e5e2] max-h-80 overflow-y-auto pr-1">
        {cart.map((item) => {
          const unitPrice = item.product.discountPrice ?? item.product.price;
          return (
            <div key={item.id} className="py-3.5 first:pt-0 flex items-center gap-3.5">
              <SafeImage
                src={item.selectedColor.image || item.product.images[0]}
                alt={item.product.name}
                className="w-14 aspect-[3/4] object-cover bg-[#f4f4f2] border border-[#e5e5e2] rounded-[2px] shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[#111111] truncate">
                  {item.product.name}
                </p>
                <p className="text-xs text-[#5f5e5e]">
                  {item.selectedColor.name} · Size {item.selectedSize} · Qty{' '}
                  {item.quantity}
                </p>
              </div>
              <p className="text-sm font-semibold tabular-nums text-[#111111] shrink-0">
                ${(unitPrice * item.quantity).toFixed(2)}
              </p>
            </div>
          );
        })}
      </div>

      <div className="pt-4 border-t border-[#e5e5e2] space-y-2 text-xs text-[#444748] tabular-nums">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span className="text-[#111111] font-medium">${subtotal.toFixed(2)}</span>
        </div>
        {discountAmount > 0 && (
          <div className="flex justify-between text-[#7a5823]">
            <span>Discount ({promoCode})</span>
            <span>−${discountAmount.toFixed(2)}</span>
          </div>
        )}
        <div className="flex justify-between">
          <span>Shipping</span>
          <span className="text-[#111111] font-medium">
            {effectiveShipping === 0
              ? 'Complimentary'
              : `$${effectiveShipping.toFixed(2)}`}
          </span>
        </div>
        <div className="flex justify-between">
          <span>Estimated Tax</span>
          <span className="text-[#111111] font-medium">${taxAmount.toFixed(2)}</span>
        </div>
        <div className="flex justify-between pt-3 border-t border-[#e5e5e2] text-base font-semibold text-[#111111]">
          <span>Total Due</span>
          <span>${finalTotal.toFixed(2)}</span>
        </div>
      </div>
    </>
  );

  return (
    <div className="bg-[#f9f9f7] min-h-screen pb-16">
      <div className="border-b border-[#e5e5e2] bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-3 sm:py-4 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBackToStore}
            className="min-h-[40px] inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#111111] hover:text-[#7a5823] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Shopping</span>
          </button>
          <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs text-[#5f5e5e]">
            <Lock className="w-3.5 h-3.5" />
            <span>Atelier Checkout</span>
          </span>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 pt-6 sm:pt-8 md:pt-12">
        <h1 className="font-editorial text-[28px] sm:text-[32px] md:text-[40px] text-[#111111] mb-5 sm:mb-8">
          Checkout
        </h1>

        {/* Mobile Collapsible Order Summary */}
        <div className="lg:hidden mb-6 bg-white border border-[#e5e5e2] rounded-[4px] overflow-hidden">
          <button
            type="button"
            aria-expanded={mobileSummaryOpen}
            onClick={() => setMobileSummaryOpen((prev) => !prev)}
            className="w-full min-h-[52px] px-5 py-3.5 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.08em] text-[#111111] cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <span>
                {mobileSummaryOpen ? 'Hide' : 'Show'} Order Summary ({totalItemsCount})
              </span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  mobileSummaryOpen ? 'rotate-180' : ''
                }`}
              />
            </span>
            <span className="text-sm font-semibold tabular-nums">${finalTotal.toFixed(2)}</span>
          </button>
          {mobileSummaryOpen && (
            <div className="px-5 pb-5 pt-2 border-t border-[#e5e5e2] space-y-4">
              {summaryItemsMarkup}
            </div>
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start"
        >
          {/* Left Form Columns */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            {/* Contact & Delivery */}
            <div className="bg-white border border-[#e5e5e2] rounded-[4px] p-5 sm:p-8 space-y-5">
              <h2 className="font-editorial text-xl sm:text-2xl text-[#111111]">
                01. Contact &amp; Shipping Address
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-customerName"
                    className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#444748] mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="checkout-customerName"
                    type="text"
                    autoComplete="name"
                    value={form.customerName}
                    onChange={(e) => updateField('customerName', e.target.value)}
                    placeholder="Claire Beaumont"
                    className="w-full h-11 px-3.5 bg-white border border-[#e5e5e2] focus:border-[#111111] rounded-[4px] text-sm focus:outline-none"
                  />
                  {errors.customerName && (
                    <p className="mt-1 text-xs text-[#ba1a1a]">{errors.customerName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-email"
                    className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#444748] mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="claire@example.com"
                    className="w-full h-11 px-3.5 bg-white border border-[#e5e5e2] focus:border-[#111111] rounded-[4px] text-sm focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-[#ba1a1a]">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-phone"
                    className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#444748] mb-1.5"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="+1 (555) 234-5678"
                    className="w-full h-11 px-3.5 bg-white border border-[#e5e5e2] focus:border-[#111111] rounded-[4px] text-sm focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-[#ba1a1a]">{errors.phone}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-address"
                    className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#444748] mb-1.5"
                  >
                    Street Address *
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    autoComplete="street-address"
                    value={form.address}
                    onChange={(e) => updateField('address', e.target.value)}
                    placeholder="420 Mercer Street, Apt 4B"
                    className="w-full h-11 px-3.5 bg-white border border-[#e5e5e2] focus:border-[#111111] rounded-[4px] text-sm focus:outline-none"
                  />
                  {errors.address && (
                    <p className="mt-1 text-xs text-[#ba1a1a]">{errors.address}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-city"
                    className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#444748] mb-1.5"
                  >
                    City *
                  </label>
                  <input
                    id="checkout-city"
                    type="text"
                    autoComplete="address-level2"
                    value={form.city}
                    onChange={(e) => updateField('city', e.target.value)}
                    placeholder="New York"
                    className="w-full h-11 px-3.5 bg-white border border-[#e5e5e2] focus:border-[#111111] rounded-[4px] text-sm focus:outline-none"
                  />
                  {errors.city && (
                    <p className="mt-1 text-xs text-[#ba1a1a]">{errors.city}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-postalCode"
                    className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#444748] mb-1.5"
                  >
                    Postal / ZIP Code *
                  </label>
                  <input
                    id="checkout-postalCode"
                    type="text"
                    autoComplete="postal-code"
                    value={form.postalCode}
                    onChange={(e) => updateField('postalCode', e.target.value)}
                    placeholder="10013"
                    className="w-full h-11 px-3.5 bg-white border border-[#e5e5e2] focus:border-[#111111] rounded-[4px] text-sm focus:outline-none"
                  />
                  {errors.postalCode && (
                    <p className="mt-1 text-xs text-[#ba1a1a]">{errors.postalCode}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-country"
                    className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#444748] mb-1.5"
                  >
                    Country *
                  </label>
                  <input
                    id="checkout-country"
                    type="text"
                    autoComplete="country-name"
                    value={form.country}
                    onChange={(e) => updateField('country', e.target.value)}
                    className="w-full h-11 px-3.5 bg-white border border-[#e5e5e2] focus:border-[#111111] rounded-[4px] text-sm focus:outline-none"
                  />
                  {errors.country && (
                    <p className="mt-1 text-xs text-[#ba1a1a]">{errors.country}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Shipping Method */}
            <div className="bg-white border border-[#e5e5e2] rounded-[4px] p-5 sm:p-8 space-y-4">
              <h2 className="font-editorial text-xl sm:text-2xl text-[#111111]">
                02. Delivery Method
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => updateField('shippingMethod', 'standard')}
                  className={`min-h-[64px] p-4 border rounded-[4px] text-left transition-colors cursor-pointer ${
                    form.shippingMethod === 'standard'
                      ? 'border-[#111111] bg-[#f9f9f7]'
                      : 'border-[#e5e5e2] hover:border-[#111111]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.08em]">
                      Standard Ground
                    </span>
                    <span className="text-xs font-semibold tabular-nums">
                      {shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}`}
                    </span>
                  </div>
                  <p className="text-xs text-[#5f5e5e] mt-1.5">
                    4–6 business days · Carbon-neutral parcel
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => updateField('shippingMethod', 'express')}
                  className={`min-h-[64px] p-4 border rounded-[4px] text-left transition-colors cursor-pointer ${
                    form.shippingMethod === 'express'
                      ? 'border-[#111111] bg-[#f9f9f7]'
                      : 'border-[#e5e5e2] hover:border-[#111111]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.08em]">
                      Express Courier
                    </span>
                    <span className="text-xs font-semibold tabular-nums">$28.00</span>
                  </div>
                  <p className="text-xs text-[#5f5e5e] mt-1.5">
                    2–3 business days · Priority garment box
                  </p>
                </button>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white border border-[#e5e5e2] rounded-[4px] p-5 sm:p-8 space-y-5">
              <h2 className="font-editorial text-xl sm:text-2xl text-[#111111]">
                03. Payment Method
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => updateField('paymentMethod', 'card')}
                  className={`min-h-[60px] p-4 border rounded-[4px] text-left flex items-center gap-3 cursor-pointer ${
                    form.paymentMethod === 'card'
                      ? 'border-[#111111] bg-[#f9f9f7]'
                      : 'border-[#e5e5e2] hover:border-[#111111]'
                  }`}
                >
                  <CreditCard className="w-4 h-4 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.08em]">
                      Credit / Debit Card
                    </p>
                    <p className="text-[11px] text-[#5f5e5e]">Visa, Mastercard, Amex</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => updateField('paymentMethod', 'cod')}
                  className={`min-h-[60px] p-4 border rounded-[4px] text-left flex items-center gap-3 cursor-pointer ${
                    form.paymentMethod === 'cod'
                      ? 'border-[#111111] bg-[#f9f9f7]'
                      : 'border-[#e5e5e2] hover:border-[#111111]'
                  }`}
                >
                  <Truck className="w-4 h-4 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.08em]">
                      Cash on Delivery
                    </p>
                    <p className="text-[11px] text-[#5f5e5e]">Pay upon courier arrival</p>
                  </div>
                </button>
              </div>

              {form.paymentMethod === 'card' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="checkout-cardNumber"
                      className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#444748] mb-1.5"
                    >
                      Card Number *
                    </label>
                    <input
                      id="checkout-cardNumber"
                      type="text"
                      inputMode="numeric"
                      autoComplete="cc-number"
                      value={form.cardNumber}
                      onChange={(e) =>
                        updateField('cardNumber', formatCardNumber(e.target.value))
                      }
                      placeholder="4532 8910 2234 5567"
                      className="w-full h-11 px-3.5 bg-white border border-[#e5e5e2] focus:border-[#111111] rounded-[4px] text-sm tabular-nums focus:outline-none"
                    />
                    {errors.cardNumber && (
                      <p className="mt-1 text-xs text-[#ba1a1a]">{errors.cardNumber}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-cardExpiry"
                      className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#444748] mb-1.5"
                    >
                      Expiration (MM/YY) *
                    </label>
                    <input
                      id="checkout-cardExpiry"
                      type="text"
                      inputMode="numeric"
                      autoComplete="cc-exp"
                      maxLength={5}
                      value={form.cardExpiry}
                      onChange={(e) =>
                        updateField('cardExpiry', formatCardExpiry(e.target.value))
                      }
                      placeholder="09/28"
                      className="w-full h-11 px-3.5 bg-white border border-[#e5e5e2] focus:border-[#111111] rounded-[4px] text-sm tabular-nums focus:outline-none"
                    />
                    {errors.cardExpiry && (
                      <p className="mt-1 text-xs text-[#ba1a1a]">{errors.cardExpiry}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-cardCvc"
                      className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#444748] mb-1.5"
                    >
                      Security Code (CVC) *
                    </label>
                    <input
                      id="checkout-cardCvc"
                      type="text"
                      inputMode="numeric"
                      autoComplete="cc-csc"
                      maxLength={4}
                      value={form.cardCvc}
                      onChange={(e) =>
                        updateField(
                          'cardCvc',
                          e.target.value.replace(/\D/g, '').slice(0, 4)
                        )
                      }
                      placeholder="842"
                      className="w-full h-11 px-3.5 bg-white border border-[#e5e5e2] focus:border-[#111111] rounded-[4px] text-sm tabular-nums focus:outline-none"
                    />
                    {errors.cardCvc && (
                      <p className="mt-1 text-xs text-[#ba1a1a]">{errors.cardCvc}</p>
                    )}
                  </div>
                </div>
              ) : (
                <div className="p-4 bg-[#f9f9f7] border border-[#e5e5e2] rounded-[4px] text-xs text-[#444748] leading-relaxed">
                  Please have{' '}
                  <strong className="text-[#111111] tabular-nums">
                    ${finalTotal.toFixed(2)}
                  </strong>{' '}
                  ready in cash or mobile terminal payment upon courier arrival. Orders over $250 qualify for complimentary standard delivery.
                </div>
              )}

              {/* Mobile Submit CTA right beneath form */}
              <div className="pt-2 lg:hidden">
                <button
                  type="submit"
                  className="w-full min-h-[48px] h-12 bg-[#111111] text-white hover:bg-[#2a2a2a] rounded-[4px] text-xs font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer"
                >
                  Complete Order — ${finalTotal.toFixed(2)}
                </button>
              </div>
            </div>
          </div>

          {/* Right Order Summary (Desktop Sticky; always shown below form too if needed) */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-white border border-[#e5e5e2] rounded-[4px] p-5 sm:p-8 space-y-5">
            <h2 className="font-editorial text-xl sm:text-2xl text-[#111111]">
              Order Summary
            </h2>

            {summaryItemsMarkup}

            <button
              type="submit"
              className="w-full min-h-[48px] h-12 bg-[#111111] text-white hover:bg-[#2a2a2a] rounded-[4px] text-xs font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer"
            >
              Complete Order — ${finalTotal.toFixed(2)}
            </button>
          </aside>
        </form>
      </div>
    </div>
  );
};
