import React from 'react';

export default function Stats() {
  const stats = [
    { label: 'Đối tác Toàn cầu', value: '30+', color: 'text-neab-primary' },
    { label: 'Dự án Hiện tại', value: '100+', color: 'text-neab-secondary' },
    { label: 'Cựu Sinh viên', value: '15k', color: 'text-neab-primary' },
    { label: 'Ấn phẩm', value: '200+', color: 'text-neab-secondary' },
  ];

  return (
    <div className="bg-white rounded-3xl shadow-[0_20px_50px_0_rgba(0,0,0,0.08)] p-10 max-w-[1536px] mx-auto animate-slide-up-delay lg:-translate-y-1/2">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-gray-100">
        {stats.map((stat, i) => (
          <div key={i} className="flex flex-col items-center justify-center space-y-2 hover:scale-105 transition-transform duration-300">
            <div className={`font-black text-4xl ${stat.color}`}>{stat.value}</div>
            <div className="font-bold text-[10px] text-neab-text-muted uppercase tracking-widest">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
