import React from 'react';

export default function Navbar() {
  return (
    <div className="fixed top-0 left-0 w-full z-50 bg-white/70 backdrop-blur-md shadow-sm animate-fade-in-up">
      <div className="max-w-[1536px] mx-auto px-8 py-4 flex items-center justify-between">
        <div className="text-neab-primary font-black text-xl tracking-tighter">NEAB</div>
        
        <div className="hidden lg:flex items-center space-x-8 text-sm text-neab-text-muted font-medium">
          <a href="#research" className="hover:text-neab-primary transition-colors">Nghiên cứu</a>
          <a href="#network" className="hover:text-neab-primary transition-colors">Mạng lưới</a>
          <a href="#missions" className="hover:text-neab-primary transition-colors">Sứ mệnh</a>
          <a href="#news" className="hover:text-neab-primary transition-colors">Tin tức</a>
          <a href="#gallery" className="hover:text-neab-primary transition-colors">Thư viện</a>
        </div>

        <div className="flex items-center space-x-6">
          <div className="hidden md:flex relative group">
             <div className="bg-[#e3e9f380] rounded-full px-4 py-1.5 flex items-center w-48 border border-transparent group-hover:border-neab-primary/30 transition-all">
                <svg className="w-4 h-4 text-gray-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                <input type="text" placeholder="Tìm kiếm nghiên cứu..." className="bg-transparent text-xs outline-none w-full text-gray-600 placeholder-gray-500" />
             </div>
          </div>
          <button className="bg-neab-primary text-white text-xs font-bold uppercase tracking-wide px-6 py-2 rounded-full hover:bg-neab-primary/90 transition-colors shadow-md">
            Tham gia Mạng lưới
          </button>
        </div>
      </div>
    </div>
  );
}
