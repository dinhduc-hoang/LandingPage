import React from 'react';

const imgIcon = "https://www.figma.com/api/mcp/asset/7e495652-b290-4dfa-99c2-fc0e57704a08";
const imgIcon1 = "https://www.figma.com/api/mcp/asset/9ce87348-11ed-488a-b458-301e3276aabd";
const imgIcon2 = "https://www.figma.com/api/mcp/asset/68254d14-625c-4a2e-a18e-8091688a1a66";

export default function Missions() {
  const items = [
    {
      title: "Tầm nhìn",
      desc: "Trở thành trung tâm xuất sắc hàng đầu khu vực trong nghiên cứu và đào tạo ứng dụng công nghệ sinh học nông nghiệp.",
      icon: imgIcon
    },
    {
      title: "Sứ mệnh",
      desc: "Thúc đẩy sự hợp tác giữa các trường đại học, viện nghiên cứu và doanh nghiệp nhằm nâng cao năng lực cạnh tranh nông nghiệp.",
      icon: imgIcon1
    },
    {
      title: "Lĩnh vực trọng tâm",
      desc: "Tập trung vào chọn tạo giống cây trồng chịu mặn, chuyển đổi số trong nông nghiệp và bảo vệ môi trường sinh thái.",
      icon: imgIcon2
    }
  ];

  return (
    <div className="bg-[#eef4fe] py-24 w-full" id="missions">
      <div className="max-w-[1536px] mx-auto px-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-12">
        {items.map((item, idx) => (
          <div key={idx} className="bg-white rounded-[24px] p-12 flex flex-col gap-6 hover:shadow-2xl transition-all hover:scale-[1.02] duration-500 group">
            <img src={item.icon} alt={item.title} className="w-8 h-8 object-contain opacity-80 group-hover:opacity-100 transition-opacity" />
            <h3 className="font-bold text-2xl text-neab-text mt-4">{item.title}</h3>
            <p className="text-base text-slate-600 leading-relaxed font-normal">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
