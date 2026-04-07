import React from 'react';

const Hbg = "https://www.figma.com/api/mcp/asset/907eff49-bfac-4bc5-930e-4d5bd1454b4a";

export default function Hero() {
  return (
    <div className="relative min-h-[870px] flex items-center justify-center overflow-hidden py-36 pt-40 w-full" id="hero">
      <div className="absolute inset-0 z-0">
        <img src={Hbg} alt="Hero background" className="absolute w-full h-full object-cover animate-fade-in" />
        <div className="absolute inset-0 bg-gradient-to-br from-[#006d43e6] to-[#00639bd9] mix-blend-multiply"></div>
      </div>
      
      <div className="relative z-10 w-full max-w-[1536px] px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col items-start gap-8">
          <div className="bg-[#31e193] rounded-full px-4 py-1.5 animate-slide-up" style={{animationDelay: '0.1s', opacity: 0, animationFillMode: 'forwards'}}>
            <span className="font-bold text-[10px] uppercase text-[#002111] tracking-widest">Sáng tạo trong Nông nghiệp</span>
          </div>
          
          <h1 className="font-black text-white text-5xl md:text-7xl leading-tight tracking-tighter animate-slide-up" style={{animationDelay: '0.2s', opacity: 0, animationFillMode: 'forwards'}}>
            Mạng lưới <br/>
            Công nghệ sinh học <br/>
            Nông nghiệp <br/>
            Xuất sắc
          </h1>
          
          <p className="font-medium text-xl text-[#ecfdf4e6] max-w-[576px] animate-slide-up" style={{animationDelay: '0.3s', opacity: 0, animationFillMode: 'forwards'}}>
            Mạng lưới giáo dục và nghiên cứu Công nghệ sinh học Nông nghiệp xuất sắc, kết nối tri thức và đổi mới sáng tạo.
          </p>
          
          <div className="flex flex-wrap gap-4 pt-4 animate-slide-up" style={{animationDelay: '0.4s', opacity: 0, animationFillMode: 'forwards'}}>
            <button className="bg-white text-neab-primary font-bold text-sm px-8 py-4 rounded-full shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)] hover:shadow-lg hover:scale-105 transition-all flex items-center gap-2">
              Khám phá Mạng lưới
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </button>
            <button className="backdrop-blur-md bg-white/10 border border-white/20 text-white font-bold text-sm px-8 py-4 rounded-full hover:bg-white/20 transition-all">
              Xem Sứ mệnh
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
