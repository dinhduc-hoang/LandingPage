import React from 'react';

export default function Network() {
  return (
    <div className="bg-[rgba(221,227,237,0.3)] py-32 w-full" id="network">
      <div className="max-w-[1536px] mx-auto px-8 text-center flex flex-col gap-16">
        <h2 className="font-black text-xs text-slate-400 tracking-[3.6px] uppercase">
          Mạng lưới Tổ chức của Chúng tôi
        </h2>
        <div className="flex flex-wrap justify-center gap-12 opacity-50 contrast-0 hover:contrast-100 hover:opacity-80 transition-all duration-700">
          {[1,2,3,4,5,6].map((i) => (
            <div key={i} className="w-32 h-12 bg-slate-400 rounded-md hover:bg-neab-secondary transition-colors duration-300"></div>
          ))}
        </div>
      </div>
    </div>
  );
}
