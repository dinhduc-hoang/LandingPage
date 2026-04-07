import React from 'react';

const images = [
  "https://www.figma.com/api/mcp/asset/426026c9-bb1e-4a6b-b533-1895bd282f6c",
  "https://www.figma.com/api/mcp/asset/8cfec4f1-93de-45c0-819b-ce0b6d212d29",
  "https://www.figma.com/api/mcp/asset/38403db9-4e93-49bd-a1f8-49b120b818db",
  "https://www.figma.com/api/mcp/asset/6c3f8741-1990-408e-a8b0-288449038b3f"
];

export default function Gallery() {
  return (
    <div className="max-w-[1536px] mx-auto px-8 py-32 w-full" id="gallery">
      <div className="text-center flex flex-col gap-4 mb-16">
        <h2 className="font-bold text-4xl text-neab-text leading-tight">Thư viện Đổi mới Sáng tạo</h2>
        <p className="text-base text-slate-500 font-normal">
          Những khoảnh khắc từ phòng thí nghiệm, cánh đồng và hội nghị toàn cầu.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-[200px_200px] gap-4 h-[416px] md:h-[600px] w-full">
        <div className="col-span-1 md:col-span-2 row-span-1 md:row-span-2 overflow-hidden rounded-3xl relative group">
          <img src={images[0]} alt="Gallery 1" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
        </div>
        <div className="col-span-1 md:col-span-1 row-span-1 overflow-hidden rounded-3xl relative group">
          <img src={images[1]} alt="Gallery 2" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
        </div>
        <div className="col-span-1 md:col-span-1 row-span-1 overflow-hidden rounded-3xl relative group">
          <img src={images[2]} alt="Gallery 3" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
        </div>
        <div className="col-span-1 md:col-span-2 row-span-1 overflow-hidden rounded-3xl relative group">
          <img src={images[3]} alt="Gallery 4" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
        </div>
      </div>
    </div>
  );
}
