import Head from "next/head";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

// ── Status config ──────────────────────────────────────────────
const STATUS = {
    pending: { label: "Pending", color: "bg-yellow-100 text-yellow-700", icon: "⏳" },
    confirmed: { label: "Confirmed", color: "bg-blue-100 text-blue-700", icon: "✅" },
    packed: { label: "Packed", color: "bg-purple-100 text-purple-700", icon: "📦" },
    dispatched: { label: "Dispatched", color: "bg-orange-100 text-orange-700", icon: "🚚" },
    delivered: { label: "Delivered", color: "bg-green-100 text-green-700", icon: "🎉" },
    cancelled: { label: "Cancelled", color: "bg-red-100 text-red-500", icon: "❌" },
};

export default function OrdersPage() {
    const router = useRouter();
    const [user, setUser] = useState(null);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("all"); // all | cooked | dry

    // ── Auth check ─────────────────────────────────────────────
    useEffect(() => {
        supabase.auth.getUser().then(({ data: { user } }) => {
            if (!user) {
                router.push("/auth?redirect=/orders");
                return;
            }
            setUser(user);
            fetchOrders(user.id);
        });
    }, []);

    // ── Fetch orders with items and address ────────────────────
    async function fetchOrders(userId) {
        setLoading(true);

        const { data, error } = await supabase
            .from("orders")
            .select(`
        id, order_type, status, total_amount, subtotal,
        delivery_fee, payment_status, created_at,
        slot_id, courier_name, estimated_delivery, razorpay_order_id,
        addresses ( address_line, area, city, pincode ),
        order_items ( quantity, unit_price, notes, product_id )
      `)
            .eq("user_id", userId)
            .order("created_at", { ascending: false });

        // Enrich order_items with product names from JSON
        // since product_id is varchar ("1","2","3") not a uuid FK
        if (data) {
            const products = await import("../data/products.json");
            data.forEach((order) => {
                order.order_items = order.order_items?.map((item) => ({
                    ...item,
                    product_name: products.default.find((p) => p.id === item.product_id)?.name || "Product",
                    product_unit: products.default.find((p) => p.id === item.product_id)?.unit || "",
                }));
            });
        }

        if (error) {
            console.error("Error fetching orders:", error);
        } else {
            console.log("Orders fetched:", data?.length, data);
            setOrders(data || []);
        }

        setLoading(false);
    }

    const filtered = activeTab === "all"
        ? orders
        : orders.filter((o) => o.order_type === activeTab);

    // ── Format date ────────────────────────────────────────────
    function formatDate(dateStr) {
        return new Date(dateStr).toLocaleDateString("en-IN", {
            day: "numeric", month: "short", year: "numeric",
        });
    }

    function formatTime(time) {
        if (!time) return "";
        const [h, m] = time.split(":").map(Number);
        const period = h >= 12 ? "PM" : "AM";
        return `${h % 12 || 12}:${m.toString().padStart(2, "0")} ${period}`;
    }

    return (
        <>
            <Head>
                <title>My Orders – Homemade with Love</title>
            </Head>

            <main className="min-h-screen bg-[#FDFAF5]">
                <div className="max-w-2xl mx-auto px-6 py-8">

                    {/* Header */}
                    <div className="flex items-center justify-between mb-6">
                        <h1 className="text-2xl font-bold font-serif text-[#1C1C1C]">
                            My Orders
                        </h1>
                        <Link href="/products">
                            <button className="text-xs text-[#C8A96E] font-semibold hover:text-[#B8945A] transition-colors">
                                + New Order
                            </button>
                        </Link>
                    </div>

                    {/* Tabs */}
                    <div className="flex gap-2 mb-6">
                        {["all", "cooked", "dry"].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all ${activeTab === tab
                                    ? "bg-[#1C1C1C] text-white border-[#1C1C1C]"
                                    : "bg-white text-[#555] border-[#D5CFC4] hover:border-[#1C1C1C]"
                                    }`}
                            >
                                {tab === "all" ? "All Orders" : tab === "cooked" ? "🍽️ Fresh Cooked" : "📦 Dry Goods"}
                            </button>
                        ))}
                    </div>

                    {/* Loading */}
                    {loading && (
                        <div className="space-y-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="bg-white border border-[#EAE4D9] rounded-2xl p-5 animate-pulse">
                                    <div className="h-4 bg-[#F0EAE0] rounded w-1/3 mb-3" />
                                    <div className="h-3 bg-[#F0EAE0] rounded w-1/2 mb-2" />
                                    <div className="h-3 bg-[#F0EAE0] rounded w-1/4" />
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Empty */}
                    {!loading && filtered.length === 0 && (
                        <div className="text-center py-20">
                            <div className="text-5xl mb-4">🛒</div>
                            <p className="text-gray-400 font-medium">No orders yet</p>
                            <Link href="/products">
                                <button className="mt-4 bg-[#1C1C1C] text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#333] transition-colors">
                                    Start Shopping
                                </button>
                            </Link>
                        </div>
                    )}

                    {/* Orders list */}
                    {!loading && filtered.length > 0 && (
                        <div className="space-y-4">
                            {filtered.map((order) => (
                                <OrderCard
                                    key={order.id}
                                    order={order}
                                    formatDate={formatDate}
                                    formatTime={formatTime}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </>
    );
}

// ─── Order Card ───────────────────────────────────────────────
function OrderCard({ order, formatDate, formatTime }) {
    const [expanded, setExpanded] = useState(false);
    const status = STATUS[order.status] || STATUS.pending;
    const isCooked = order.order_type === "cooked";
    const address = order.addresses;

    return (
        <div className="bg-white border border-[#EAE4D9] rounded-2xl overflow-hidden">

            {/* Card header */}
            <div
                className="px-5 py-4 cursor-pointer"
                onClick={() => setExpanded(!expanded)}
            >
                <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                        {/* Order type + ID */}
                        <div className="flex items-center gap-2 mb-1">
                            <span className="text-sm font-bold text-[#1C1C1C]">
                                {isCooked ? "🍽️ Fresh Cooked" : "📦 Dry Goods"}
                            </span>
                            <span className="text-[10px] text-gray-300 font-mono">
                                #{order.id.slice(0, 8).toUpperCase()}
                            </span>
                        </div>

                        {/* Date */}
                        <p className="text-xs text-gray-400 mb-2">
                            Ordered on {formatDate(order.created_at)}
                        </p>

                        {/* Delivery info */}
                        {isCooked && order.slot_id ? (
                            <p className="text-xs text-[#C8A96E] font-medium">
                                🕐 {order.slot_id === "morning" ? "Morning: 8:00 AM – 10:00 AM" : "Evening: 6:00 PM – 9:00 PM"}
                            </p>
                        ) : (
                            <p className="text-xs text-green-600 font-medium">
                                🚚 {order.estimated_delivery
                                    ? `Est. delivery: ${formatDate(order.estimated_delivery)}`
                                    : "Delivered within 8 days"}
                                {order.courier_name && ` · ${order.courier_name}`}
                            </p>
                        )}
                    </div>

                    {/* Status + amount */}
                    <div className="flex flex-col items-end gap-2">
                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${status.color}`}>
                            {status.icon} {status.label}
                        </span>
                        <span className="text-sm font-bold text-[#1C1C1C]">
                            ₹{order.total_amount}
                        </span>
                    </div>
                </div>

                {/* Expand toggle */}
                <div className="flex items-center gap-1 mt-2">
                    <span className="text-xs text-gray-400">
                        {order.order_items?.length || 0} item{order.order_items?.length !== 1 ? "s" : ""}
                    </span>
                    <span className="text-xs text-gray-300 ml-auto">
                        {expanded ? "▲ Less" : "▼ Details"}
                    </span>
                </div>
            </div>

            {/* Expanded details */}
            {expanded && (
                <div className="border-t border-[#F5F0E8]">

                    {/* Items */}
                    <div className="px-5 py-4 space-y-3">
                        <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
                            Items
                        </p>
                        {order.order_items?.map((item, idx) => (
                            <div key={idx} className="flex items-center justify-between gap-3">
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-[#1C1C1C] truncate">
                                        {item.product_name}
                                    </p>
                                    <div className="flex items-center gap-2 mt-0.5">
                                        <p className="text-xs text-gray-400">
                                            {item.product_unit} · Qty: {item.quantity}
                                        </p>
                                        {item.notes && (
                                            <span className="text-[10px] bg-[#FFF3E0] text-[#B05000] px-1.5 py-0.5 rounded-full font-medium">
                                                {item.notes}
                                            </span>
                                        )}
                                    </div>
                                </div>
                                <p className="text-sm font-semibold text-[#1C1C1C]">
                                    ₹{item.unit_price * item.quantity}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Price breakdown */}
                    <div className="px-5 py-3 bg-[#FDFAF5] border-t border-[#F5F0E8] space-y-1">
                        <div className="flex justify-between text-xs text-gray-400">
                            <span>Subtotal</span>
                            <span>₹{order.subtotal}</span>
                        </div>
                        {order.delivery_fee > 0 && (
                            <div className="flex justify-between text-xs text-gray-400">
                                <span>Delivery charge</span>
                                <span>₹{order.delivery_fee}</span>
                            </div>
                        )}
                        <div className="flex justify-between text-sm font-bold text-[#1C1C1C] pt-1 border-t border-[#EAE4D9]">
                            <span>Total</span>
                            <span>₹{order.total_amount}</span>
                        </div>
                    </div>

                    {/* Delivery address */}
                    {address && (
                        <div className="px-5 py-3 border-t border-[#F5F0E8]">
                            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">
                                Delivery Address
                            </p>
                            <p className="text-xs text-gray-500">
                                {address.address_line}, {address.area}, {address.city} – {address.pincode}
                            </p>
                        </div>
                    )}

                    {/* Status progress bar */}
                    <div className="px-5 py-4 border-t border-[#F5F0E8]">
                        <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">
                            Order Progress
                        </p>
                        <StatusTracker currentStatus={order.status} />
                    </div>
                </div>
            )}
        </div>
    );
}

// ─── Status Tracker ───────────────────────────────────────────
const STATUS_STEPS = ["confirmed", "packed", "dispatched", "delivered"];

function StatusTracker({ currentStatus }) {
    const currentIdx = STATUS_STEPS.indexOf(currentStatus);

    return (
        <div className="flex items-center gap-0">
            {STATUS_STEPS.map((step, idx) => {
                const isDone = idx <= currentIdx;
                const isCurrent = idx === currentIdx;
                const cfg = STATUS[step];

                return (
                    <div key={step} className="flex items-center flex-1 last:flex-none">
                        {/* Dot */}
                        <div className="flex flex-col items-center">
                            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs transition-colors ${isDone
                                ? "bg-[#1C1C1C] text-white"
                                : "bg-[#F0EAE0] text-gray-300"
                                } ${isCurrent ? "ring-2 ring-offset-1 ring-[#C8A96E]" : ""}`}>
                                {isDone ? "✓" : idx + 1}
                            </div>
                            <p className={`text-[9px] mt-1 font-medium text-center leading-tight ${isDone ? "text-[#1C1C1C]" : "text-gray-300"
                                }`}>
                                {cfg.label}
                            </p>
                        </div>
                        {/* Connector line */}
                        {idx < STATUS_STEPS.length - 1 && (
                            <div className={`flex-1 h-0.5 mb-4 mx-0.5 ${idx < currentIdx ? "bg-[#1C1C1C]" : "bg-[#E0D9CE]"
                                }`} />
                        )}
                    </div>
                );
            })}
        </div>
    );
}