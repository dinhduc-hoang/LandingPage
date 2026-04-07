import React from 'react';

const icons = [
  "https://www.figma.com/api/mcp/asset/f4a72740-7bca-4859-acf5-02ae3f7576b7",
  "https://www.figma.com/api/mcp/asset/4a932a76-8fc4-4241-bd58-3eca35fac08f",
  "https://www.figma.com/api/mcp/asset/8ded2ca3-ac85-45f0-a7b1-96e57f9e4daa",
  "https://www.figma.com/api/mcp/asset/c1b4de59-6c9a-4672-926d-8b52ad1a24c5",
  "https://www.figma.com/api/mcp/asset/cef356a8-7fc6-446f-a7dc-70b64edcb64d",
  "https://www.figma.com/api/mcp/asset/15093fc5-80db-4540-8db9-f84e9bba1019"
];

const fields = [
  {
    title: "Kỹ thuật Bản đồ gen",
    desc: "Lập bản đồ và chỉnh sửa bộ gen nông nghiệp tiên tiến để đảm bảo khả năng chống chịu của cây trồng.",
    icon: icons[0],
    bg: "bg-[rgba(0,208,132,0.2)]",
  },
  {
    title: "Hệ thống Bền vững",
    desc: "Phát triển các phương thức canh tác không phát thải carbon và giải pháp phân bón sinh học hữu cơ.",
    icon: icons[1],
    bg: "bg-[rgba(63,173,254,0.2)]",
  },
  {
    title: "Bảo vệ Mùa màng",
    desc: "Phòng vệ sinh học chống lại các loại sâu bệnh xâm lấn và mầm bệnh thực vật biến đổi.",
    icon: icons[2],
    bg: "bg-[rgba(0,208,132,0.2)]",
  },
  {
    title: "Đổi mới Thủy canh",
    desc: "Tối ưu hóa nông nghiệp thẳng đứng dựa trên nước cho các khu vực nông nghiệp đô thị.",
    icon: icons[3],
    bg: "bg-[rgba(63,173,254,0.2)]",
  },
  {
    title: "Tin sinh học",
    desc: "Phân tích dữ liệu lớn để dự đoán năng suất thu hoạch và xu hướng đa dạng di truyền.",
    icon: icons[4],
    bg: "bg-[rgba(0,208,132,0.2)]",
  },
  {
    title: "Chính sách & Đạo đức",
    desc: "Định hình tương lai công nghệ sinh học thông qua các tiêu chuẩn đạo đức nghiêm ngặt.",
    icon: icons[5],
    bg: "bg-[rgba(63,173,254,0.2)]",
  }
];

export default function ResearchFields() {
  return (
    <div className="max-w-[1536px] mx-auto px-8 py-24 sm:py-32 w-full" id="research">
      <div className="flex flex-col lg:flex-row justify-between items-end gap-12 mb-16">
        <div className="max-w-[672px] space-y-4">
          <p className="font-black text-xs text-neab-primary tracking-[2.4px] uppercase">Năng lực Cốt lõi</p>
          <h2 className="font-bold text-4xl sm:text-5xl text-neab-text leading-tight">
            Thúc đẩy các bước đột phá trên 6 lĩnh vực nghiên cứu cơ bản.
          </h2>
        </div>
        <div className="max-w-sm text-sm text-neab-text-muted font-medium mb-2">
          Hệ sinh thái phòng thí nghiệm của chúng tôi kết hợp nông học truyền thống với phân tích bộ gen hiện đại.
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {fields.map((field, idx) => (
          <div key={idx} className="bg-white rounded-[32px] p-10 flex flex-col gap-4 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${field.bg}`}>
              <img src={field.icon} alt={field.title} className="w-auto h-6 object-contain" />
            </div>
            <h3 className="font-bold text-xl text-neab-text mt-4">{field.title}</h3>
            <p className="text-sm text-slate-600 font-normal leading-relaxed">{field.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
