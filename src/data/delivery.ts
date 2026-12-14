export type DeliveryZoneId = 'ub-central' | 'ub-standard' | 'pickup';

export interface DeliveryZone {
  id: DeliveryZoneId;
  name: string;
  eta: string;
  feeMnt: number;
  description: string;
}

export const UB_CENTRAL_FEE_MNT = 5000;
export const UB_STANDARD_FEE_MNT = 10000;

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: 'ub-central',
    name: 'Улаанбаатар — Төвийн бүс',
    eta: '24–48 цагийн дотор',
    feeMnt: UB_CENTRAL_FEE_MNT,
    description:
      '15:00 цагаас өмнө баталгаажсан захиалга тухайн өдрийн бүртгэлд орж 48 цагт хүргэгдэнэ. Зуслангийн бүсэд хүргэлт боломжгүй.',
  },
  {
    id: 'ub-standard',
    name: 'Улаанбаатар — Үндсэн хүргэлт (Алслагдсан бүс / Том оврын ачаа)',
    eta: '48 цагийн дотор',
    feeMnt: UB_STANDARD_FEE_MNT,
    description:
      'Улаанбаатар хотын үндсэн болон байгууллагын багц хүргэлт (safetymall.mn үндсэн тариф).',
  },
  {
    id: 'pickup',
    name: 'Өөрөө очиж авах (БЗД, 25-р хороо, Нарны зам)',
    eta: 'Баталгаажсанаас 1 цагийн дотор',
    feeMnt: 0,
    description:
      'Люкс хаус-5 барилгын 153 байр, 2-р давхар · 8020-8083, 8048-4499 утсаар холбогдон авна.',
  },
];

export type OrderStatusId =
  | 'created'
  | 'paid'
  | 'packing'
  | 'out_for_delivery'
  | 'delivered';

export interface OrderStatusStep {
  id: OrderStatusId;
  label: string;
  description: string;
}

export const ORDER_STATUS_STEPS: OrderStatusStep[] = [
  {
    id: 'created',
    label: 'Бүртгэгдсэн',
    description: 'Захиалга SAFETYMALL системд амжилттай үүслээ',
  },
  {
    id: 'paid',
    label: 'Төлбөр төлөгдсөн',
    description: 'QPay төлбөр болон eBarimt баталгаажлаа',
  },
  {
    id: 'packing',
    label: 'Бэлтгэж байна',
    description: 'Агуулахаас шалгаж хүргэлтэнд бэлтгэж байна',
  },
  {
    id: 'out_for_delivery',
    label: 'Хүргэлтэнд гарсан',
    description: 'Хүргэлтийн ажилтан таны хаягаар хүргэж байна',
  },
  {
    id: 'delivered',
    label: 'Хүлээлгэн өгсөн',
    description: 'Захиалга амжилттай хүргэгдлээ',
  },
];

export function calculateDeliveryFee(zoneId: DeliveryZoneId): number {
  const zone = DELIVERY_ZONES.find((z) => z.id === zoneId);
  if (!zone) return UB_STANDARD_FEE_MNT;
  return zone.feeMnt;
}
