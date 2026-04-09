# Khoa Nông nghiệp Website

Website React + Vite được tách thành 5 trang độc lập theo cấu trúc dễ bảo trì.

## Routes

- `/` - Trang chủ
- `/gioi-thieu` - Giới thiệu
- `/hoat-dong-tin-tuc` - Hoạt động & Tin tức
- `/thanh-vien` - Thành viên
- `/thu-vien` - Thư viện

## Cấu trúc thư mục

```text
src/
	components/
		home/
			CompetenciesSection.jsx
			GalleryPreviewSection.jsx
			HeroSection.jsx
			ManifestoSection.jsx
			NewsPreviewSection.jsx
			PartnersSection.jsx
			StatsSection.jsx
		layout/
			PageShell.jsx
			SiteFooter.jsx
			SiteHeader.jsx
	data/
		siteContent.js
	pages/
		AboutPage.jsx
		ActivitiesNewsPage.jsx
		GalleryPage.jsx
		HomePage.jsx
		MembersPage.jsx
	App.jsx
	index.css
	main.jsx
```

## Nguyên tắc tổ chức code

- Dữ liệu hiển thị tập trung trong `src/data/siteContent.js` để chỉnh nhanh nội dung.
- Mỗi route là một page riêng trong `src/pages`.
- Layout dùng chung (header/footer/shell) nằm trong `src/components/layout`.
- Section riêng của Trang chủ nằm trong `src/components/home`.

## Chạy dự án

Với workspace mở qua `\\wsl.localhost`, nên chạy npm trong WSL:

```bash
wsl -d Ubuntu -- bash -lc "cd /var/www/html/LandingPage ; npm install"
wsl -d Ubuntu -- bash -lc "cd /var/www/html/LandingPage ; npm run dev"
```

## Build production

```bash
wsl -d Ubuntu -- bash -lc "cd /var/www/html/LandingPage ; npm run build"
```
