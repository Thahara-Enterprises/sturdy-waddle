// pages/cart.jsx
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import useCartStore, { COOKED_DELIVERY_AREAS } from "./store/cartStore";

export default function CartPage() {
    const router = useRouter();

    const items = useCartStore((s) => s.items);
    const updateQuantity = useCartStore((s) => s.updateQuantity);
    const removeItem = useCartStore((s) => s.removeItem);
    const cookedAddress = useCartStore((s) => s.cookedAddress);
    const dryAddress = useCartStore((s) => s.dryAddress);
    const setCookedAddress = useCartStore((s) => s.setCookedAddress);
    const setDryAddress = useCartStore((s) => s.setDryAddress);

    const getCartType = useCartStore((s) => s.getCartType);
    const getCookedItems = useCartStore((s) => s.getCookedItems);
    const getDryItems = useCartStore((s) => s.getDryItems);
    const getCookedTotal = useCartStore((s) => s.getCookedTotal);
    const getDryTotal = useCartStore((s) => s.getDryProductTotal);
    const getDryGrandTotal = useCartStore((s) => s.getDryGrandTotal);
    const getTotalItems = useCartStore((s) => s.getTotalItems);
    const isCookedAreaValid = useCartStore((s) => s.isCookedAreaValid);

    // ── Hydration guard — Zustand persist loads async ─────────
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    const cartType = getCartType();
    const cookedItems = getCookedItems();
    const dryItems = getDryItems();

    // Don\'t render until store is hydrated
    if (!mounted) return null;

    // ── Empty cart ─────────────────────────────────────────────
    if (cartType === "empty") {
        return (
            <main className="min-h-screen bg-[#FDFAF5] flex flex-col items-center justify-center px-6 text-center">
                <div className="text-6xl mb-4">🛒</div>
                <h2 className="text-xl font-bold text-[#1C1C1C] mb-2">
                    Your cart is empty
                </h2>
                <p className="text-sm text-gray-400 mb-6">
                    Add some homemade goodness to get started
                </p>
                <Link href="/products">
                    <button className="bg-[#1C1C1C] text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-[#333] transition-colors">
                        Browse Products
                    </button>
                </Link>
            </main>
        );
    }

    // ── Proceed to checkout ────────────────────────────────────
    function handleCheckout() {
        // Address validation
        // Validate cooked address if cart has cooked items
        if (cartType === "cooked" || cartType === "mixed") {
            if (!cookedAddress.name || !cookedAddress.phone || !cookedAddress.address_line || !cookedAddress.area || !cookedAddress.pincode) {
                alert("Please fill in all address fields for fresh cooked delivery.");
                return;
            }
            if (!isCookedAreaValid()) {
                alert(`Sorry! Fresh cooked items only deliver to: ${COOKED_DELIVERY_AREAS.join(", ")}.`);
                return;
            }
        }

        // Validate dry address if cart has dry items
        if (cartType === "dry" || cartType === "mixed") {
            if (!dryAddress.name || !dryAddress.phone || !dryAddress.address_line || !dryAddress.area || !dryAddress.pincode) {
                alert("Please fill in all address fields for dry goods delivery.");
                return;
            }
        }

        // Route based on cart type
        if (cartType === "cooked") {
            router.push("/checkout/cooked");
        } else if (cartType === "dry") {
            router.push("/checkout/dry");
        } else {
            // Mixed — start with cooked first
            router.push("/checkout/cooked");
        }
    }

    return (
        <>
            <Head>
                <title>Your Cart – Homemade with Love</title>
            </Head>

            <main className="min-h-screen bg-[#FDFAF5]">
                {/* ── Header ── */}
                <div className="max-w-3xl mx-auto px-6 pt-8 pb-4">
                    <div className="flex items-center justify-between mb-2">
                        <h1 className="text-2xl font-bold font-serif text-[#1C1C1C]">
                            Your Cart
                        </h1>
                        <span className="text-sm text-gray-400">
                            {getTotalItems()} item{getTotalItems() !== 1 ? "s" : ""}
                        </span>
                    </div>

                    {/* Mixed cart notice */}
                    {cartType === "mixed" && (
                        <div className="bg-[#FFF8E7] border border-[#F0D080] rounded-xl px-4 py-3 mt-3">
                            <p className="text-sm text-[#7A5C00] font-medium">
                                🛍️ You have both fresh cooked and dry goods in your cart.
                            </p>
                            <p className="text-xs text-[#7A5C00] mt-0.5">
                                These will be processed as 2 separate orders with 2 payments.
                                Same address will be used for both.
                            </p>
                        </div>
                    )}
                </div>

                <div className="max-w-3xl mx-auto px-6 pb-32 space-y-6">

                    {/* ── Cooked items section ── */}
                    {cookedItems.length > 0 && (
                        <OrderSection
                            title="🍽️ Fresh Cooked Order"
                            badge="Slot delivery · Min 2 days advance"
                            badgeColor="bg-[#FFF3E0] text-[#B05000]"
                            items={cookedItems}
                            updateQuantity={updateQuantity}
                            removeItem={removeItem}
                            total={getCookedTotal()}
                        />
                    )}

                    {/* ── Dry items section ── */}
                    {dryItems.length > 0 && (
                        <OrderSection
                            title="📦 Dry Goods Order"
                            badge="Delivered within 8 days · All Chennai"
                            badgeColor="bg-[#E8F5E9] text-[#2E7D32]"
                            items={dryItems}
                            updateQuantity={updateQuantity}
                            removeItem={removeItem}
                            total={getDryTotal()}
                        />
                    )}

                    {/* ── Address form ── */}
                    <AddressForm
                        cookedAddress={cookedAddress}
                        dryAddress={dryAddress}
                        setCookedAddress={setCookedAddress}
                        setDryAddress={setDryAddress}
                        cartType={cartType}
                    />

                    {/* ── Order summary ── */}
                    <div className="bg-white border border-[#EAE4D9] rounded-2xl p-5">
                        <h3 className="text-sm font-bold text-[#1C1C1C] mb-4 uppercase tracking-widest">
                            Order Summary
                        </h3>
                        {cookedItems.length > 0 && (
                            <SummaryRow label="Fresh Cooked Order" value={getCookedTotal()} />
                        )}
                        {dryItems.length > 0 && (
                            <SummaryRow label="Dry Goods Order" value={getDryGrandTotal()} />
                        )}
                        <div className="border-t border-[#EAE4D9] mt-3 pt-3">
                            <SummaryRow
                                label={cartType === "mixed" ? "Total (2 orders)" : "Total"}
                                value={getCookedTotal() + getDryGrandTotal()}
                                bold
                            />
                        </div>
                        {cartType === "mixed" && (
                            <p className="text-xs text-gray-400 mt-2">
                                * Paid in 2 separate Razorpay transactions
                            </p>
                        )}
                    </div>
                </div>

                {/* ── Sticky checkout button ── */}
                <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#EAE4D9] px-6 py-4">
                    <div className="max-w-3xl mx-auto">
                        <button
                            onClick={handleCheckout}
                            className="w-full bg-[#1C1C1C] text-white py-4 rounded-xl font-semibold text-sm hover:bg-[#333] transition-colors"
                        >
                            {cartType === "mixed"
                                ? "Proceed to Checkout (2 orders) →"
                                : "Proceed to Checkout →"}
                        </button>
                    </div>
                </div>
            </main>
        </>
    );
}

// ─── Order Section ────────────────────────────────────────────
function OrderSection({ title, badge, badgeColor, items, updateQuantity, removeItem, total }) {
    return (
        <div className="bg-white border border-[#EAE4D9] rounded-2xl overflow-hidden">
            {/* Section header */}
            <div className="px-5 py-4 border-b border-[#EAE4D9] flex items-center justify-between">
                <h2 className="text-sm font-bold text-[#1C1C1C]">{title}</h2>
                <span className={`text-[10px] font-semibold px-2 py-1 rounded-full ${badgeColor}`}>
                    {badge}
                </span>
            </div>

            {/* Items */}
            <div className="divide-y divide-[#F5F0E8]">
                {items.map((item) => (
                    <CartItem
                        key={`${item.id}-${item.cooking_preference_choice}`}
                        item={item}
                        updateQuantity={updateQuantity}
                        removeItem={removeItem}
                    />
                ))}
            </div>

            {/* Section total */}
            <div className="px-5 py-3 bg-[#FDFAF5] flex justify-between items-center">
                <span className="text-xs text-gray-400">Subtotal</span>
                <span className="text-sm font-bold text-[#1C1C1C]">₹{total}</span>
            </div>
        </div>
    );
}

// ─── Cart Item ────────────────────────────────────────────────
function CartItem({ item, updateQuantity, removeItem }) {
    return (
        <div className="px-5 py-4 flex gap-4 items-start">
            {/* Image */}
            <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-[#F5F0E8] flex-shrink-0">
                {item.image_url ? (
                    <Image src={item.image_url} alt={item.name} fill className="object-cover" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-xl">🍽️</div>
                )}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[#1C1C1C] truncate">{item.name}</p>

                {/* Cooking preference badge */}
                {item.cooking_preference_choice && (
                    <span className="inline-block text-[10px] font-semibold bg-[#FFF3E0] text-[#B05000] px-2 py-0.5 rounded-full mt-0.5">
                        {item.cooking_preference_choice === "half" ? "Half Cooked" : "Full Cooked"}
                    </span>
                )}

                <p className="text-xs text-gray-400 mt-0.5">₹{item.price} {item.unit}</p>

                {/* Quantity controls */}
                <div className="flex items-center gap-3 mt-2">
                    <button
                        onClick={() =>
                            updateQuantity(item.id, item.cooking_preference_choice, item.quantity - 1)
                        }
                        className="w-7 h-7 rounded-lg border border-[#E0D9CE] flex items-center justify-center text-[#1C1C1C] hover:border-[#1C1C1C] transition-colors font-bold"
                    >
                        −
                    </button>
                    <span className="text-sm font-semibold w-4 text-center">{item.quantity}</span>
                    <button
                        onClick={() =>
                            updateQuantity(item.id, item.cooking_preference_choice, item.quantity + 1)
                        }
                        className="w-7 h-7 rounded-lg border border-[#E0D9CE] flex items-center justify-center text-[#1C1C1C] hover:border-[#1C1C1C] transition-colors font-bold"
                    >
                        +
                    </button>
                </div>
            </div>

            {/* Price + remove */}
            <div className="flex flex-col items-end gap-2">
                <span className="text-sm font-bold text-[#1C1C1C]">
                    ₹{item.price * item.quantity}
                </span>
                <button
                    onClick={() => removeItem(item.id, item.cooking_preference_choice)}
                    className="text-xs text-red-400 hover:text-red-600 transition-colors"
                >
                    Remove
                </button>
            </div>
        </div>
    );
}

// ─── Address Form ─────────────────────────────────────────────
// Renders one or two address sections depending on cart type
function AddressForm({ cookedAddress, dryAddress, setCookedAddress, setDryAddress, cartType }) {
    function handleCooked(e) {
        setCookedAddress({ ...cookedAddress, [e.target.name]: e.target.value });
    }
    function handleDry(e) {
        setDryAddress({ ...dryAddress, [e.target.name]: e.target.value });
    }

    return (
        <div className="space-y-4">
            {/* Cooked address — restricted to 13 areas */}
            {(cartType === "cooked" || cartType === "mixed") && (
                <AddressFields
                    title="🍽️ Fresh Cooked Delivery Address"
                    address={cookedAddress}
                    onChange={handleCooked}
                    showAreaDropdown={true}
                    note="Fresh cooked items deliver only within 5km of Mylapore."
                />
            )}

            {/* Dry address — anywhere in Tamil Nadu */}
            {(cartType === "dry" || cartType === "mixed") && (
                <AddressFields
                    title="📦 Dry Goods Delivery Address"
                    address={dryAddress}
                    onChange={handleDry}
                    showAreaDropdown={false}
                    note="Delivered anywhere in Tamil Nadu within 8 days."
                />
            )}
        </div>
    );
}

const EMPTY_ADDRESS = { name: "", phone: "", address_line: "", area: "", pincode: "", landmark: "" };

function AddressFields({ title, address = EMPTY_ADDRESS, onChange, showAreaDropdown, note }) {
    const safe = address || EMPTY_ADDRESS;
    return (
        <div className="bg-white border border-[#EAE4D9] rounded-2xl p-5">
            <h3 className="text-sm font-bold text-[#1C1C1C] mb-1 uppercase tracking-widest">
                {title}
            </h3>
            <p className="text-xs text-gray-400 mb-4">{note}</p>

            <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label className="text-xs text-gray-400 font-medium mb-1 block">Full Name</label>
                        <input
                            name="name"
                            value={safe.name}
                            onChange={onChange}
                            placeholder="Your name"
                            className="w-full border border-[#E0D9CE] rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#1C1C1C] transition-colors"
                        />
                    </div>
                    <div>
                        <label className="text-xs text-gray-400 font-medium mb-1 block">Phone</label>
                        <input
                            name="phone"
                            value={safe.phone}
                            onChange={onChange}
                            placeholder="+91 98765 43210"
                            className="w-full border border-[#E0D9CE] rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#1C1C1C] transition-colors"
                        />
                    </div>
                </div>

                <div>
                    <label className="text-xs text-gray-400 font-medium mb-1 block">Address Line</label>
                    <input
                        name="address_line"
                        value={safe.address_line}
                        onChange={onChange}
                        placeholder="Door no, Street name"
                        className="w-full border border-[#E0D9CE] rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#1C1C1C] transition-colors"
                    />
                </div>

                <div>
                    <label className="text-xs text-gray-400 font-medium mb-1 block">
                        Area {showAreaDropdown && <span className="text-red-400">*</span>}
                    </label>
                    {showAreaDropdown ? (
                        <select
                            name="area"
                            value={safe.area}
                            onChange={onChange}
                            className="w-full border border-[#E0D9CE] rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#1C1C1C] transition-colors bg-white"
                        >
                            <option value="">Select your area</option>
                            {COOKED_DELIVERY_AREAS.map((area) => (
                                <option key={area} value={area}>{area}</option>
                            ))}
                        </select>
                    ) : (
                        <input
                            name="area"
                            value={safe.area}
                            onChange={onChange}
                            placeholder="Your area in Tamil Nadu"
                            className="w-full border border-[#E0D9CE] rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#1C1C1C] transition-colors"
                        />
                    )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label className="text-xs text-gray-400 font-medium mb-1 block">Pincode</label>
                        <input
                            name="pincode"
                            value={safe.pincode}
                            onChange={onChange}
                            placeholder="600004"
                            maxLength={6}
                            className="w-full border border-[#E0D9CE] rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#1C1C1C] transition-colors"
                        />
                    </div>
                    <div>
                        <label className="text-xs text-gray-400 font-medium mb-1 block">
                            Landmark <span className="text-gray-300">(optional)</span>
                        </label>
                        <input
                            name="landmark"
                            value={safe.landmark}
                            onChange={onChange}
                            placeholder="Near temple, etc."
                            className="w-full border border-[#E0D9CE] rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#1C1C1C] transition-colors"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

// ─── Summary Row ──────────────────────────────────────────────
function SummaryRow({ label, value, bold }) {
    return (
        <div className={`flex justify-between items-center py-1 ${bold ? "font-bold" : ""}`}>
            <span className={`text-sm ${bold ? "text-[#1C1C1C]" : "text-gray-500"}`}>
                {label}
            </span>
            <span className={`text-sm ${bold ? "text-[#1C1C1C]" : "text-gray-700"}`}>
                ₹{value}
            </span>
        </div>
    );
}