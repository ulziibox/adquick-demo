import React, { useState } from "react";
import {
  Calendar,
  Map as MapIcon,
  HelpCircle,
  Settings,
  Moon,
  LogOut,
  Layout,
  PieChart,
  FileText,
  Building2,
  Plus,
  AlertCircle,
  ShoppingCart,
  X,
  Trash2,
  ArrowRight,
} from "lucide-react";

// --- MOCK DATA ---
const MOCK_BILLBOARDS = [
  {
    id: "#10202",
    name: "Мандах цацрал",
    address: "25-р эмийн сангийн зүүн талд: 59/1, 59/2-р байр",
    status: "available",
    boards: 4,
    pricePerDay: 45000,
    img: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?auto=format&fit=crop&q=80&w=400&h=250",
    x: 45,
    y: 40,
  },
  {
    id: "#10102",
    name: "Богд ар хороолол",
    address: "ТВD андуудын урд: 10А, 11А-р байр",
    status: "partial",
    boards: 3,
    pricePerDay: 50000,
    availableDate: "3-р сарын 15-нд сулрана",
    img: "https://images.unsplash.com/photo-1554200876-56c2f25224fa?auto=format&fit=crop&q=80&w=400&h=250",
    x: 55,
    y: 75,
  },
  {
    id: "#10301",
    name: "Дунд гол шилтгээн",
    address: "Нарны хорооллын урд: 30-А,Б,В байр",
    status: "available",
    boards: 15,
    pricePerDay: 35000,
    img: "https://images.unsplash.com/photo-1626014903708-3cece6058fb8?auto=format&fit=crop&q=80&w=400&h=250",
    x: 48,
    y: 45,
  },
  {
    id: "#10302",
    name: "Нарны хороолол 3-р ээлж",
    address: "19-р хороолол, дунд голын хойно: 14 өөс 19-р байр",
    status: "booked",
    boards: 18,
    pricePerDay: 40000,
    availableDate: "3-р сарын 24-нд сулрана",
    img: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=400&h=250",
    x: 35,
    y: 38,
  },
];

const DATE_RANGES = [
  { label: "2025/03/04 - 2025/03/19", days: 15 },
  { label: "2025/03/26 - 2025/04/11", days: 15 },
];

export default function BillboardManager() {
  const [activePin, setActivePin] = useState(null);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(true);

  const [currentDateIndex, setCurrentDateIndex] = useState(0);
  const currentDate = DATE_RANGES[currentDateIndex];

  const formatMNT = (amount) => {
    return new Intl.NumberFormat("mn-MN", {
      style: "currency",
      currency: "MNT",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "available":
        return "bg-[#22C55E]"; // Green
      case "partial":
        return "bg-[#EAB308]"; // Yellow
      case "booked":
        return "bg-[#CBD5E1]"; // Light Grey/Blue
      default:
        return "bg-gray-400";
    }
  };

  const toggleDateRange = () => {
    setCurrentDateIndex((prev) => (prev === 0 ? 1 : 0));
  };

  const addToCart = () => {
    if (!activePin || activePin.status === "booked") return;

    const newItem = {
      cartId: Math.random().toString(36).substr(2, 9),
      board: activePin,
      dateRange: currentDate.label,
      days: currentDate.days,
      totalPrice: activePin.pricePerDay * currentDate.days,
    };

    setCart([...cart, newItem]);
    setActivePin(null);
    setIsCartOpen(true);
  };

  const removeFromCart = (cartId) => {
    setCart(cart.filter((item) => item.cartId !== cartId));
  };

  // Group cart items by Date Range for the new UI layout
  const groupedCart = cart.reduce((acc, item) => {
    if (!acc[item.dateRange]) {
      acc[item.dateRange] = { days: item.days, items: [] };
    }
    acc[item.dateRange].items.push(item);
    return acc;
  }, {});

  const totalBoards = cart.reduce((sum, item) => sum + item.board.boards, 0);

  return (
    <div className="flex h-screen w-full bg-white font-sans text-slate-800 overflow-hidden">
      {/* 1. LEFT MAIN NAVIGATION (Sidebar) */}
      <aside className="w-[240px] bg-[#FAFAFA] border-r border-gray-200 flex flex-col justify-between z-30 flex-shrink-0">
        <div>
          <div className="p-6">
            <div className="bg-[#111827] text-white rounded-full px-4 py-2 inline-flex items-center gap-1">
              <span className="font-bold text-lg tracking-tight">Adspace</span>
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500 ml-0.5"></div>
            </div>
          </div>

          <div className="px-4 space-y-6">
            <div>
              <p className="text-xs font-semibold text-gray-400 mb-3 px-2">
                Үндсэн цэс
              </p>
              <nav className="space-y-1">
                <a
                  href="#"
                  className="flex items-center gap-3 px-2 py-2 text-sm text-gray-600 hover:text-gray-900 rounded-md transition"
                >
                  <PieChart size={18} /> Хяналтын самбар
                </a>
                <a
                  href="#"
                  className="flex items-center gap-3 px-2 py-2 text-sm text-gray-600 hover:text-gray-900 rounded-md transition"
                >
                  <Layout size={18} /> Миний захиалгууд
                </a>
                <a
                  href="#"
                  className="flex items-center gap-3 px-2 py-2 text-sm font-semibold text-gray-900 bg-gray-100/80 rounded-md transition"
                >
                  <MapIcon size={18} /> Байршлууд харах
                </a>
              </nav>
            </div>

            <div>
              <p className="text-xs font-semibold text-gray-400 mb-3 px-2">
                Байгууллага
              </p>
              <nav className="space-y-1">
                <a
                  href="#"
                  className="flex items-center gap-3 px-2 py-2 text-sm text-gray-600 hover:text-gray-900 rounded-md transition"
                >
                  <FileText size={18} /> Нэхэмжлэлүүд
                </a>
                <a
                  href="#"
                  className="flex items-center gap-3 px-2 py-2 text-sm text-gray-600 hover:text-gray-900 rounded-md transition"
                >
                  <Building2 size={18} /> Байгууллагын мэдээлэл
                </a>
              </nav>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-gray-200 bg-[#FAFAFA]">
          <nav className="space-y-1 mb-4">
            <a
              href="#"
              className="flex items-center gap-3 px-2 py-2 text-sm text-gray-600 hover:text-gray-900 rounded-md transition"
            >
              <HelpCircle size={18} /> Тусламж авах
            </a>
            <a
              href="#"
              className="flex items-center gap-3 px-2 py-2 text-sm text-gray-600 hover:text-gray-900 rounded-md transition"
            >
              <Settings size={18} /> Тохиргоо
            </a>
          </nav>

          <div className="flex items-center gap-3 px-2 pt-2">
            <img
              src="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=100&h=100"
              alt="Profile"
              className="w-8 h-8 rounded-full border border-gray-200 object-cover"
            />
            <div>
              <p className="text-sm font-bold text-gray-900 leading-tight">
                Бат-Өлзий
              </p>
              <p className="text-xs text-gray-500">bat-ulzii@hackum.com</p>
            </div>
          </div>
        </div>
      </aside>

      {/* 2. RIGHT CONTENT AREA */}
      <main className="flex flex-col flex-1 overflow-hidden bg-white">
        {/* TOP HEADER */}
        <header className="flex items-center h-[72px] px-6 border-b border-gray-200 flex-shrink-0 gap-6">
          <div className="flex items-center gap-3 text-slate-800">
            <Layout size={20} className="text-slate-400" />
            <h1 className="text-sm font-medium">Байршлууд харах</h1>
          </div>

          <div className="h-6 w-px bg-gray-200"></div>

          <div className="flex flex-1 items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={toggleDateRange}
                className="flex items-center gap-3 border border-gray-200 rounded-full pl-4 pr-1.5 py-1.5 cursor-pointer hover:bg-gray-50 transition relative group"
              >
                <Calendar size={16} className="text-slate-800" />
                <span className="text-[14px] font-medium text-slate-800">
                  {currentDate.label}
                </span>
                <span className="text-[12px] bg-gray-100 font-medium px-3 py-1 rounded-full text-slate-800 transition">
                  {currentDate.days} өдөр
                </span>
              </button>

              <button className="flex items-center gap-2 border border-gray-200 rounded-full px-4 py-2 text-sm font-medium text-slate-800 hover:bg-gray-50 transition">
                <Plus size={16} className="text-slate-800" />
                Самбарын төрөл
              </button>

              <button className="flex items-center gap-2 border border-gray-200 rounded-full px-4 py-2 text-sm font-medium text-slate-800 hover:bg-gray-50 transition">
                <Plus size={16} className="text-slate-800" />
                Байршил
              </button>
            </div>
          </div>
        </header>

        {/* WORKSPACE */}
        <div className="flex flex-1 overflow-hidden relative">
          {/* 2A. LOCATIONS LIST (Updated Design) */}
          <div className="w-[380px] bg-white border-r border-gray-200 flex flex-col z-20 flex-shrink-0 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
            <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-white">
              <h2 className="text-[15px] font-bold text-slate-900">
                Байршлууд
              </h2>
              <span className="bg-gray-50 border border-gray-100 text-slate-700 text-[12px] px-3 py-1 rounded-full font-semibold">
                {MOCK_BILLBOARDS.length}ш олдсон
              </span>
            </div>

            <div className="flex-1 overflow-y-auto bg-white">
              {MOCK_BILLBOARDS.map((board) => (
                <div
                  key={board.id}
                  onClick={() => setActivePin(board)}
                  className={`p-6 border-b border-gray-100 cursor-pointer transition-all
                    ${activePin?.id === board.id ? "bg-blue-50/20" : "bg-white hover:bg-gray-50/50"}
                  `}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-[15px] text-slate-900 leading-tight">
                      {board.name}
                    </h3>
                    <div
                      className={`w-3 h-3 rounded-full flex-shrink-0 mt-0.5 ${getStatusColor(board.status)}`}
                    ></div>
                  </div>

                  <p className="text-[13px] text-gray-500 mb-3.5 leading-relaxed pr-4">
                    {board.address}
                  </p>

                  {board.availableDate && (
                    <div className="border border-gray-200 bg-white rounded-full py-1.5 px-3 flex items-center gap-2 mb-3.5 w-max">
                      <AlertCircle
                        size={14}
                        className={
                          board.status === "partial"
                            ? "text-amber-500"
                            : "text-slate-400"
                        }
                      />
                      <span className="text-[13px] text-gray-600">
                        {board.availableDate}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-[13px] text-gray-400">
                        {board.id}
                      </span>
                      <span className="bg-gray-100 text-gray-700 text-[12px] font-semibold px-2.5 py-1 rounded-full">
                        {board.boards} самбар
                      </span>
                    </div>
                    <button className="text-[13px] font-semibold text-blue-500 hover:text-blue-700 transition">
                      Үзэх
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 2B. INTERACTIVE MAP */}
          <div className="flex-1 relative bg-[#E8ECEF] z-0 overflow-hidden">
            {/* Faux Map Background */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "radial-gradient(#94a3b8 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            ></div>
            <svg
              className="absolute inset-0 w-full h-full opacity-30"
              preserveAspectRatio="none"
            >
              <path
                d="M 0,200 Q 300,300 600,100 T 1200,400"
                fill="none"
                stroke="#64748b"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <path
                d="M 200,0 L 250,800"
                fill="none"
                stroke="#cbd5e1"
                strokeWidth="12"
              />
            </svg>

            {/* MAP PINS */}
            {MOCK_BILLBOARDS.map((board) => {
              const isActive = activePin?.id === board.id;
              return (
                <div
                  key={board.id}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10"
                  style={{ top: `${board.y}%`, left: `${board.x}%` }}
                >
                  <button
                    onClick={() => setActivePin(board)}
                    className={`relative flex items-center justify-center w-6 h-6 rounded-full shadow-md border-2 transition-all duration-200 
                      ${isActive ? "scale-125 border-white shadow-lg" : "border-white hover:scale-110"}
                      ${getStatusColor(board.status)} 
                    `}
                  >
                    {board.status === "available" && !isActive && (
                      <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-40 animate-ping"></span>
                    )}
                  </button>
                </div>
              );
            })}

            {/* MAP LEGEND (Updated design) */}
            <div className="absolute bottom-6 left-6 bg-white rounded-xl px-5 py-3.5 shadow-sm border border-gray-200 z-10 flex gap-5 text-[13px] font-semibold text-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-3.5 h-3.5 rounded-full bg-[#22C55E]"></div>
                <span>Боломжтой</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-3.5 h-3.5 rounded-full bg-[#EAB308]"></div>
                <span>Partial</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-3.5 h-3.5 rounded-full bg-[#CBD5E1]"></div>
                <span>Захиалагдсан</span>
              </div>
            </div>

            {/* MAP PIN DETAIL CARD */}
            {activePin && (
              <div className="absolute top-6 left-[400px] w-[320px] bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden z-20 animate-in fade-in slide-in-from-left-4 duration-200">
                <button
                  onClick={() => setActivePin(null)}
                  className="absolute top-3 right-3 p-1.5 bg-black/40 hover:bg-black/60 rounded-full text-white transition z-10 backdrop-blur-sm"
                >
                  <X size={14} />
                </button>

                <div className="h-40 w-full bg-gray-100 relative">
                  <img
                    src={activePin.img}
                    alt={activePin.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-5">
                  <h3 className="font-bold text-lg text-slate-900 mb-1">
                    {activePin.name}
                  </h3>
                  <p className="text-xs text-slate-500 mb-4">
                    {activePin.address}
                  </p>

                  <div className="flex items-center justify-between pt-2">
                    <div>
                      <p className="text-xs text-slate-400 mb-0.5">Нийт үнэ</p>
                      <p className="font-bold text-lg text-slate-900">
                        {formatMNT(activePin.pricePerDay * currentDate.days)}
                      </p>
                    </div>

                    {activePin.status === "booked" ? (
                      <button
                        disabled
                        className="px-4 py-2 bg-gray-100 text-gray-400 rounded-lg text-sm font-medium cursor-not-allowed"
                      >
                        Сулгүй
                      </button>
                    ) : (
                      <button
                        onClick={addToCart}
                        className="px-5 py-2.5 bg-[#8CA8F9] hover:bg-[#7b96f5] text-white rounded-lg text-sm font-bold shadow-sm transition"
                      >
                        Сагсанд нэмэх
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* FLOATING CART SUMMARY (Updated Design) */}
            {cart.length > 0 && isCartOpen && (
              <div className="absolute bottom-6 right-6 w-[400px] bg-white rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.1)] border border-gray-100 z-30 flex flex-col max-h-[85vh]">
                <div className="p-6 pb-2 relative flex-shrink-0">
                  <h2 className="text-[17px] font-bold text-slate-900 mb-2">
                    Таны захиалга
                  </h2>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="absolute top-5 right-5 text-gray-400 hover:text-gray-600 transition"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto px-6 py-2 space-y-6 scrollbar-thin">
                  {Object.entries(groupedCart).map(
                    ([dateRange, group], index) => (
                      <div key={index}>
                        <div className="flex justify-between items-center mb-4">
                          <span className="text-[14px] text-gray-600">
                            {dateRange}
                          </span>
                          <span className="bg-gray-100 text-gray-800 text-[12px] font-semibold px-3 py-1 rounded-full">
                            {group.days} өдөр
                          </span>
                        </div>

                        <div className="space-y-3">
                          {group.items.map((item) => (
                            <div
                              key={item.cartId}
                              className="border border-gray-200 rounded-[10px] p-4 flex justify-between items-center bg-white shadow-sm"
                            >
                              <div>
                                <h4 className="font-bold text-[15px] text-slate-900 mb-1">
                                  {item.board.name}
                                </h4>
                                <p className="text-[13px] text-gray-500">
                                  {item.board.boards} самбар
                                </p>
                              </div>
                              <button
                                onClick={() => removeFromCart(item.cartId)}
                                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-red-50 hover:text-red-500 transition"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    ),
                  )}
                </div>

                <div className="p-6 pt-4 bg-white border-t border-transparent flex-shrink-0">
                  <div className="mb-5">
                    <p className="text-[14px] text-gray-600 mb-1.5">
                      Нийт: {totalBoards} самбар
                    </p>
                    <p className="text-[14px] text-gray-500">
                      Хамгийн багадаа: 100 самбар
                    </p>
                  </div>
                  <button className="w-full py-3.5 bg-[#8CA8F9] hover:bg-[#7b96f5] text-white rounded-xl font-medium text-[15px] flex items-center justify-center gap-2 transition shadow-sm">
                    Захиалга үүсгэх <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            )}

            {/* MINIMIZED CART BUTTON (If panel is closed) */}
            {cart.length > 0 && !isCartOpen && (
              <button
                onClick={() => setIsCartOpen(true)}
                className="absolute bottom-6 right-6 flex items-center justify-center p-4 bg-[#8CA8F9] text-white rounded-full shadow-xl transition-all z-20 hover:scale-105"
              >
                <ShoppingCart size={24} />
                <span className="absolute -top-1.5 -right-1.5 w-6 h-6 bg-white text-[#8CA8F9] text-[11px] font-bold rounded-full flex items-center justify-center border border-[#8CA8F9] shadow-sm">
                  {cart.length}
                </span>
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
