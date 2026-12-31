export const BRAND = {
  name: "Bứt Phá Marketing",
  tagline: "Website · Facebook · Maps · SEO",
  hotline: "0937417982",
  hotlineDisplay: "093.741.7982",
  email: "butphamarketing@gmail.com",
  address: "Tổ 8 ấp 6 Bình Mỹ, Hồ Chí Minh",
  hours: "08:30 – 17:30 (Thứ 2 – Thứ 7)",
  website: "https://www.butphamarketing.com",
  zalo: "https://zalo.me/0937417982",
} as const;

export const NEW_YEAR_TARGET = new Date("2027-01-01T00:00:00+07:00");

export type GreetingTone = "trang-trong" | "than-mat";

export const TONE_OPTIONS: { id: GreetingTone; label: string; hint: string }[] = [
  {
    id: "trang-trong",
    label: "Trang trọng",
    hint: "Phù hợp gửi doanh nghiệp, đối tác",
  },
  {
    id: "than-mat",
    label: "Thân mật",
    hint: "Phù hợp gửi anh/chị đã đồng hành lâu",
  },
];

const MAX_NAME_LENGTH = 80;

export function sanitizeName(value: string | null | undefined): string {
  if (!value) return "";
  return value
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_NAME_LENGTH);
}

export function recipientLabel(name: string, tone: GreetingTone): string {
  const clean = sanitizeName(name);
  if (!clean) {
    return tone === "than-mat" ? "Anh/Chị thân mến" : "Quý khách hàng thân mến";
  }
  return tone === "than-mat" ? `${clean} thân mến` : `Kính gửi ${clean}`;
}

export function buildGreeting(name: string, tone: GreetingTone): string {
  const greetingLine = recipientLabel(name, tone);

  if (tone === "than-mat") {
    return [
      greetingLine + ",",
      "",
      "Nhân dịp Tết Dương lịch 2027, đội ngũ Bứt Phá Marketing xin gửi lời cảm ơn vì sự tin tưởng và đồng hành trong năm vừa qua.",
      "",
      "Chúc anh/chị năm mới an khang, công việc hanh thông, khách hàng tăng đều và thương hiệu ngày càng vững. Năm 2027, chúng tôi vẫn sát cánh cùng anh/chị trên website, Facebook, Google Maps và SEO — tư vấn đúng, làm đến nơi, báo cáo rõ.",
      "",
      "Chúc mừng năm mới!",
      "Bứt Phá Marketing",
    ].join("\n");
  }

  return [
    greetingLine + ",",
    "",
    "Nhân dịp năm mới 2027, toàn thể đội ngũ Bứt Phá Marketing xin gửi lời cảm ơn chân thành vì sự tin tưởng và đồng hành trong năm 2026.",
    "",
    "Kính chúc Quý vị một năm mới an khang, thịnh vượng. Kính chúc doanh nghiệp bứt phá doanh thu, thương hiệu vững mạnh và khách hàng tăng trưởng bền vững.",
    "",
    "Năm 2027, chúng tôi tiếp tục đồng hành cùng Quý vị trên Website, Facebook, Google Maps và SEO — tư vấn đúng, triển khai hiệu quả, đo lường minh bạch.",
    "",
    "Trân trọng,",
    "Bứt Phá Marketing",
  ].join("\n");
}

export const WISHES_2027 = [
  {
    title: "Website chuyển đổi tốt hơn",
    body: "Trang rõ ràng, tải nhanh, đúng thông điệp — để khách vào là hiểu và để lại liên hệ.",
  },
  {
    title: "Fanpage nuôi lead đều",
    body: "Nội dung có chiến lược, tương tác thật, inbox được chăm sóc đến lúc ra đơn.",
  },
  {
    title: "Google Maps nổi bật khu vực",
    body: "Xuất hiện đúng lúc khách đang tìm gần nhà, gần cửa hàng, gần phòng khám.",
  },
  {
    title: "Số liệu đo được từng tuần",
    body: "Báo cáo minh bạch từ Search Console, quảng cáo và lead thực tế — không vanity metrics.",
  },
] as const;
