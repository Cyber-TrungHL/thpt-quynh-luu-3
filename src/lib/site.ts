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
  founded: 1975,
};

export interface NavItem { label: string; href: string; children?: { label: string; href: string }[] }

export const nav: NavItem[] = [
  { label: 'Nhà trường', href: '/gioi-thieu', children: [
    { label: 'Giới thiệu', href: '/gioi-thieu' },
    { label: 'Lịch sử', href: '/lich-su' },
    { label: 'Thành tích', href: '/thanh-tich' },
    { label: 'Các đời hiệu trưởng', href: '/hieu-truong' },
    { label: 'Thư viện ảnh', href: '/hinh-anh' },
  ] },
  { label: 'Tin tức', href: '/tin-tuc' },
  { label: 'Thời khóa biểu', href: '/thoi-khoa-bieu' },
  { label: 'Tuyển sinh', href: '/tin-tuc/chu-de/tuyen-sinh' },
  { label: 'Văn bản', href: '/van-ban' },
  { label: 'Liên hệ', href: '/lien-he' },
];
