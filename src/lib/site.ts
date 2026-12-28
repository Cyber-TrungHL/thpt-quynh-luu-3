const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Turns a site path (`/lien-he`) or a media path (`media/x.webp`) into a URL under the deploy base. */
export function url(path: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const clean = '/' + path.replace(/^\/+/, '');
  const isFile = /\.[a-z0-9]{2,5}$/i.test(clean);
  const [p, hash] = clean.split('#');
  return base + (isFile || p.endsWith('/') ? p : p + '/') + (hash ? '#' + hash : '');
}

export const school = {
  name: 'Trường THPT Quỳnh Lưu 3',
  short: 'THPT Quỳnh Lưu 3',
  authority: 'Sở Giáo dục và Đào tạo Nghệ An',
  phone: '0238.3651.612',
  phoneHref: 'tel:02383651612',
  email: 'c3quynhluu3@nghean.edu.vn',
  address: 'Xã Quỳnh Anh, tỉnh Nghệ An',
  addressBefore: 'Trước đây: Xóm 2, xã Quỳnh Lương, huyện Quỳnh Lưu',
  facebook: 'https://www.facebook.com/profile.php?id=100064054542557',
  elearning: 'http://e-learningvn.com/course/index.php?categoryid=13',
  // Google's own listing of the school, checked on the map: beside road 537B, Xóm 2, xã Quỳnh Anh.
  mapEmbed: `https://www.google.com/maps?q=${encodeURIComponent('Trường THPT Quỳnh Lưu 3, Nghệ An')}&hl=vi&z=15&output=embed`,
  mapSearch: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Trường THPT Quỳnh Lưu 3 Nghệ An')}`,
  founded: 1975,
};

export interface NavItem { label: string; href: string; children?: { label: string; href: string }[] }

export const nav: NavItem[] = [
  { label: 'Trang chủ', href: '/' },
  { label: 'Giới thiệu', href: '/gioi-thieu', children: [
    { label: 'Về trường', href: '/gioi-thieu' },
    { label: 'Lịch sử', href: '/lich-su' },
    { label: 'Thành tích', href: '/thanh-tich' },
    { label: 'Các đời hiệu trưởng', href: '/hieu-truong' },
    { label: 'Thư viện ảnh', href: '/hinh-anh' },
  ] },
  { label: 'Tin tức', href: '/tin-tuc' },
  { label: 'Học tập', href: '/thoi-khoa-bieu', children: [
    { label: 'Thời khóa biểu', href: '/thoi-khoa-bieu' },
    { label: 'Dạy và học', href: '/tin-tuc/chu-de/hoc-tap' },
    { label: 'Văn bản', href: '/van-ban' },
  ] },
  { label: 'Đoàn trường', href: '/tin-tuc/chu-de/doan-truong' },
  { label: 'Tuyển sinh', href: '/tin-tuc/chu-de/tuyen-sinh' },
  { label: 'Liên hệ', href: '/lien-he' },
];

/** Every page of the menu once, for the plain lists on the 404 and search pages. */
export const pages = nav.flatMap((n) => n.children ?? [n]);
