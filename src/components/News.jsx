import React from 'react';

const imgAb6AXuD98HpwikbP5lPjQguhitN0QU2CfTebJmrssNyvXTzyVpzQN3KFjE__Ot1ZT3uD__dVzooP0LbBagJTiwUKibB_iXWVvvk4sfFwn8jZxsLd9Z33m9Z2WSzeeLb3xtRnZLrLjnnoiNQqU1GYAusboEVpKSikNFfDu1r4XlzhaG_oFpfC00keuue_wObZ_eAX_13BQEPQQ8y1dFucGVUOmlf_mfsKT8MssJqej0g3tjjVx6_0_os2xe7G_MS3pImurvssRYqT2gHhlcLr = "https://www.figma.com/api/mcp/asset/3c0731fb-47b3-451a-a0f8-40d0934cb571";
const imgAb6AXuDfTdBn5h999WeoXvI5NaxjI10_GGQnBwi5SKB0Wi0aeWDZYS3jHfgmVLsYYfRXsTgzMp3Hr0iqXAkstVajICytqyTOWVQVKLmPyGio8wgo_4RxSgr0frFwaJvvO4p_FgVWJFU21yq1VjU3sC6wck9QZU_bvV5k8y9eCfK3J64Q9b_cHKtp7ODpBj6OaI9KuzXWjMEztrfD1oajxQjHiRYTOJ45Yllg5_fy5aaSB2SrAwbUMFvsDDEeSBXRmttsxD6wTSfPE8WzbQJY = "https://www.figma.com/api/mcp/asset/70604ad4-59d8-41b1-9aec-5ac664ccbdc4";
const imgAb6AXuCCB5vE_HGS9eeAur_sfaonqQe1yIA1dtBrejChWdrjDYERsCZwobTmjWBJk3qfte_mC469glP0LNz5JASQlwlMAr21_PQ9wn0mDA4aBOiWHqamgJ27WIkkJJTRvdrpaXlZjMG5OdwZ3SAZh6G1Dis19m4nySIUGdocPfKMUVnJ1pEYevykggpUihLvLhUN8_zMhEadaYEeiW5QxnHrUkFuF0sfZcuIJXhL6kG4ZeKpjFty1Nz5C_DGKoTo3ocxSqOMuN6HAfkbmQ2s = "https://www.figma.com/api/mcp/asset/2793a64b-ab2f-488e-ba86-4befbde91ddb";
const imgContainer6 = "https://www.figma.com/api/mcp/asset/15093fc5-80db-4540-8db9-f84e9bba1019";

export default function News() {
  const newsItems = [
    {
      img: imgAb6AXuD98HpwikbP5lPjQguhitN0QU2CfTebJmrssNyvXTzyVpzQN3KFjE__Ot1ZT3uD__dVzooP0LbBagJTiwUKibB_iXWVvvk4sfFwn8jZxsLd9Z33m9Z2WSzeeLb3xtRnZLrLjnnoiNQqU1GYAusboEVpKSikNFfDu1r4XlzhaG_oFpfC00keuue_wObZ_eAX_13BQEPQQ8y1dFucGVUOmlf_mfsKT8MssJqej0g3tjjVx6_0_os2xe7G_MS3pImurvssRYqT2gHhlcLr,
      category: "Nghiên cứu",
      dateInfo: "Oct 12, 2024 • Dr. Le Van A",
      title: "Đột phá trong nghiên cứu giống lúa chịu mặn tại đồng bằng sông Cửu Long",
      desc: "Nghiên cứu mới nhất đã xác định được bộ gen đặc thù cho phép các giống lúa địa phương phát triển mạnh…"
    },
    {
      img: imgAb6AXuDfTdBn5h999WeoXvI5NaxjI10_GGQnBwi5SKB0Wi0aeWDZYS3jHfgmVLsYYfRXsTgzMp3Hr0iqXAkstVajICytqyTOWVQVKLmPyGio8wgo_4RxSgr0frFwaJvvO4p_FgVWJFU21yq1VjU3sC6wck9QZU_bvV5k8y9eCfK3J64Q9b_cHKtp7ODpBj6OaI9KuzXWjMEztrfD1oajxQjHiRYTOJ45Yllg5_fy5aaSB2SrAwbUMFvsDDEeSBXRmttsxD6wTSfPE8WzbQJY,
      category: "Hội nghị",
      dateInfo: "Oct 05, 2024 • International Office",
      title: "Hội thảo Quốc tế về Công nghệ Sinh học Nông nghiệp lần thứ 5",
      desc: "Quy tụ hơn 50 chuyên gia hàng đầu từ Nhật Bản, Hàn Quốc và Hoa Kỳ để thảo luận về an ninh lương thực..."
    },
    {
      img: imgAb6AXuCCB5vE_HGS9eeAur_sfaonqQe1yIA1dtBrejChWdrjDYERsCZwobTmjWBJk3qfte_mC469glP0LNz5JASQlwlMAr21_PQ9wn0mDA4aBOiWHqamgJ27WIkkJJTRvdrpaXlZjMG5OdwZ3SAZh6G1Dis19m4nySIUGdocPfKMUVnJ1pEYevykggpUihLvLhUN8_zMhEadaYEeiW5QxnHrUkFuF0sfZcuIJXhL6kG4ZeKpjFty1Nz5C_DGKoTo3ocxSqOMuN6HAfkbmQ2s,
      category: "Đối tác",
      dateInfo: "Sep 28, 2024 • NEAB Board",
      title: "Ký kết hợp tác chiến lược với mạng lưới đại học ASEAN",
      desc: "Mở rộng chương trình trao đổi sinh viên và nghiên cứu viên trong lĩnh vực CNSH giữa các quốc gia thành viên."
    }
  ];

  return (
    <div className="max-w-[1536px] mx-auto px-8 py-32 w-full" id="news">
      <div className="flex flex-col sm:flex-row justify-between items-end gap-16 mb-16">
        <div className="max-w-[672px] space-y-4">
          <p className="font-black text-xs text-neab-primary tracking-[2.4px] uppercase">Góc nhìn Phòng thí nghiệm</p>
          <h2 className="font-bold text-4xl sm:text-5xl text-neab-text leading-tight">Tin tức mới nhất từ mạng lưới</h2>
        </div>
        <button className="font-bold text-base text-neab-primary flex items-center gap-2 hover:opacity-80 transition-opacity mb-2">
          Xem tất cả Tin tức
          <img src={imgContainer6} alt="" className="w-4 h-4 object-contain" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {newsItems.map((news, idx) => (
          <div key={idx} className="flex flex-col gap-5 hover:scale-[1.01] transition-transform duration-300 group cursor-pointer">
            <div className="w-full h-[280px] bg-gray-200 rounded-3xl relative overflow-hidden">
              <img src={news.img} alt={news.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-1 rounded-full border border-white/20">
                <span className="font-black text-[10px] text-neab-text tracking-[0.5px] uppercase">{news.category}</span>
              </div>
            </div>
            <p className="font-bold text-xs text-slate-400 tracking-[1.2px] uppercase mt-2">{news.dateInfo}</p>
            <h4 className="font-bold text-lg text-neab-text leading-snug group-hover:text-neab-primary transition-colors">{news.title}</h4>
            <p className="text-sm text-slate-500 leading-relaxed">{news.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
