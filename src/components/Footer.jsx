import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#f1f5f9] w-full pt-20 border-t border-[#e2e8f0]">
      <div className="max-w-[1536px] mx-auto px-12 pb-12 w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="flex flex-col gap-6">
          <div className="font-bold text-xl text-[#064e3b]">NEAB</div>
          <p className="text-sm text-slate-500 lowercase leading-relaxed">
            PRECISION IN RESEARCH, FLUIDITY IN LIFE. <br/>
            MẠNG LƯỚI ĐÀO TẠO CNSH NÔNG NGHIỆP.
          </p>
        </div>
        
        <div className="flex flex-col gap-6">
          <h5 className="text-[#065f46] text-xs font-['Nimbus_Sans',sans-serif] tracking-[1.2px] uppercase">
            Liên kết Mạng lưới
          </h5>
          <ul className="text-slate-500 text-xs tracking-[1.2px] uppercase space-y-4">
            <li><a href="#" className="hover:text-[#064e3b] transition-colors">Chính sách Bảo mật</a></li>
            <li><a href="#" className="hover:text-[#064e3b] transition-colors">Điều khoản Nghiên cứu</a></li>
            <li><a href="#" className="hover:text-[#064e3b] transition-colors">Mạng lưới Toàn cầu</a></li>
          </ul>
        </div>
        
        <div className="flex flex-col gap-6">
          <h5 className="text-[#065f46] text-xs font-['Nimbus_Sans',sans-serif] tracking-[1.2px] uppercase">
            Cộng đồng
          </h5>
          <ul className="text-slate-500 text-xs tracking-[1.2px] uppercase space-y-4">
            <li><a href="#" className="hover:text-[#064e3b] transition-colors">Cựu Sinh viên</a></li>
            <li><a href="#" className="hover:text-[#064e3b] transition-colors">Liên hệ</a></li>
            <li><a href="#" className="hover:text-[#064e3b] transition-colors">Ấn phẩm</a></li>
          </ul>
        </div>

        <div className="flex flex-col gap-6">
          <h5 className="text-[#065f46] text-xs font-['Nimbus_Sans',sans-serif] tracking-[1.2px] uppercase">
            Liên hệ
          </h5>
          <p className="text-xs text-slate-500 tracking-[1.2px] leading-snug">
            Trường Đại học Cần Thơ, Cơ sở II <br/>
            Quận Ninh Kiều, Thành phố Cần Thơ <br/>
            Việt Nam
          </p>
        </div>
      </div>
      
      <div className="border-t border-[#e2e8f0] py-8 text-center px-12">
        <p className="text-[#64748b] text-[10px] tracking-[1px] uppercase">
          © 2024 Biotechnology Educational Network (NEAB). Precision in Research, Fluidity in Life.
        </p>
      </div>
    </footer>
  );
}
