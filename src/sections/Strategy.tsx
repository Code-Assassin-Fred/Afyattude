import { Compass, Handshake, ArrowUpCircle, Settings, Unlock } from "lucide-react";

export default function Strategy() {
  const items = [
    {
      icon: Compass,
      title: "Discovery",
      desc: "Uncover the keys to better health and lasting wellness.",
    },
    {
      icon: Handshake,
      title: "Commitment",
      desc: "Stay consistent with guided steps designed for long-term thriving.",
    },
    {
      icon: ArrowUpCircle,
      title: "Level Up",
      desc: "Elevate your lifestyle through science-based strategies.",
    },
    {
      icon: Settings,
      title: "Optimize",
      desc: "Fine-tune your health by mastering daily habits.",
    },
    {
      icon: Unlock,
      title: "Freedom",
      desc: "Rediscover strength and enjoy a vibrant, confident life.",
    },
  ];

  return (
    <div className="relative z-20 -mt-10"> {/* overlap slightly less */}
      <div className="max-w-5xl mx-auto px-4">
        <div className="bg-white rounded-full shadow-md flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-gray-200 overflow-hidden">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className="flex-1 px-3 py-3 flex flex-col items-center text-center hover:bg-gray-50 transition"
              >
                <Icon className="w-5 h-5 text-blue-600 mb-1" />
                <h3 className="text-xs font-semibold text-gray-800">{item.title}</h3>
                <p className="text-gray-500 mt-0.5 text-[11px] leading-tight">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
