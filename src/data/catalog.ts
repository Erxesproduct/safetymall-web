export type CategoryId =
  | 'all'
  | 'head-eye-face'
  | 'respiratory-welding'
  | 'hand-foot-fall'
  | 'workwear'
  | 'tools-storage';

export interface Category {
  id: CategoryId;
  name: string;
  shortName: string;
  badgeLabel: string;
  description: string;
  imageUrl?: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  brand: string;
  series: string;
  categoryId: Exclude<CategoryId, 'all'>;
  priceMnt: number;
  originalPriceMnt?: number;
  badge: string;
  featured?: boolean;
  imageUrl: string;
  galleryUrls: string[];
  shortDescription: string;
  specs: string[];
}

export const CATEGORIES: Category[] = [
  {
    "id": "all",
    "name": "Бүх бүтээгдэхүүн",
    "shortName": "Бүгд",
    "badgeLabel": "SAFETYMALL",
    "description": "Хөдөлмөр хамгааллын хэрэгсэл, ажлын хувцас болон багаж хэрэгслийн бүрэн каталог"
  },
  {
    "id": "head-eye-face",
    "name": "Толгой, нүд, нүүр & сонсгол",
    "shortName": "Толгой & Нүд",
    "badgeLabel": "PPE · HEAD",
    "description": "Хамгаалалтын дуулга, нүдний шил, нүүрний хаалт болон чихний бөглөө",
    "imageUrl": "https://cdn.zochil.shop/176af248-b234-47c7-9293-8fc60b1b7913.jpg"
  },
  {
    "id": "respiratory-welding",
    "name": "Амьсгал & Гагнуурын хамгаалалт",
    "shortName": "Амьсгал & Гагнуур",
    "badgeLabel": "3M · ARCCAPTAIN",
    "description": "3M амны хаалт, шүүлтүүр, гагнуурын баг болон цахилгааны хамгаалалт",
    "imageUrl": "https://cdn.zochil.shop/599ae490-5f4d-480c-9ce4-e6e092ab0151.png"
  },
  {
    "id": "hand-foot-fall",
    "name": "Гар, хөл & өндрөөс хамгаалах",
    "shortName": "Гутал & Бээлий",
    "badgeLabel": "DELTA PLUS · PPE",
    "description": "Ажлын хамгаалалтын гутал, бээлий, өндрийн бүс болон хамгаалах хэрэгсэл",
    "imageUrl": "https://cdn.zochil.shop/20374812-de27-4008-878c-ad3c39625d00.png"
  },
  {
    "id": "workwear",
    "name": "Ажлын хувцас & Хослол",
    "shortName": "Ажлын хувцас",
    "badgeLabel": "WORKWEAR",
    "description": "Өвөл зуны ажлын хослол, хантааз, комбинзон, цамц болон подволка",
    "imageUrl": "https://cdn.zochil.shop/9e122df9-b3f7-48c2-a60e-41eea58879dd.png"
  },
  {
    "id": "tools-storage",
    "name": "Багаж, цүнх & цэвэрлэгээ",
    "shortName": "Багаж & Цүнх",
    "badgeLabel": "TOOLS · GEAR",
    "description": "Хэмжих багаж, агуулах хайрцаг, микрофайбар алчуур болон захиалгат үйлчилгээ",
    "imageUrl": "https://cdn.zochil.shop/ddace350-3e68-48fa-b7b3-5058059a6536.png"
  }
];

export const PRODUCTS: Product[] = [
  {
    "id": "sm-918461",
    "sku": "5888",
    "name": "Микрофайбар (Microfiber) алчуур",
    "brand": "SAFETY MALL",
    "series": "Арчих, цэвэрлэх хэрэгсэл",
    "categoryId": "tools-storage",
    "priceMnt": 28500,
    "badge": "Онцлох",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/ddace350-3e68-48fa-b7b3-5058059a6536.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/ddace350-3e68-48fa-b7b3-5058059a6536.png",
      "https://cdn.zochil.shop/fc7ae367-259a-4ba1-b1f4-4e77779e4fc8.png",
      "https://cdn.zochil.shop/08127b2d-f242-494b-a8a0-dfffed577b27.png",
      "https://cdn.zochil.shop/cad48e4e-9764-43b6-b39d-c13ece8adec6.png",
      "https://cdn.zochil.shop/b9e418d2-e3e5-43e3-8d1e-0d15dc7c4639.png",
      "https://cdn.zochil.shop/fa8eb675-f012-4438-82ca-b15ac55f9b0d.png"
    ],
    "shortDescription": "Микрофайбар (Microfiber) алчуурны давуу талууд Микрофайбар алчуур нь ердийн даавуун алчууртай харьцуулахад цэвэрлэгээ болон арчилгааны ажилд асар их давуу талыг олгодог дэвшилтэ...",
    "specs": [
      "Ангилал: Арчих, цэвэрлэх хэрэгсэл",
      "Брэнд: SAFETY MALL",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-914999",
    "sku": "013478",
    "name": "YALA SUN хамгаалалтын шил",
    "brand": "SAFETY JOGGER",
    "series": "Нүд хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 25000,
    "badge": "Онцлох",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/176af248-b234-47c7-9293-8fc60b1b7913.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/176af248-b234-47c7-9293-8fc60b1b7913.jpg",
      "https://cdn.zochil.shop/479a0b58-6a01-4259-b260-39ca0493ccb5.jpg"
    ],
    "shortDescription": "Safety Jogger - YALA SUN хамгаалалтын нарны шил Нарны хэт ягаан (UV) туяа болон механик аюулаас нүдийг бүрэн хамгаалах Extra Large хэмжээтэй хамгаалалтын шил ирлээ! Тунгалаг бол...",
    "specs": [
      "Ангилал: Нүд хамгаалах хэрэгсэл",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-912110",
    "sku": "SM6500",
    "name": "Цахилгааны хамгаалалттай усны гутал",
    "brand": "SAFETY MALL",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 110000,
    "badge": "Онцлох",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/20374812-de27-4008-878c-ad3c39625d00.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/20374812-de27-4008-878c-ad3c39625d00.png"
    ],
    "shortDescription": "Тайлбар: EN ISO 20345 нь хөдөлмөрийн аюулгүй гутлын Европын нэгдсэн стандарт юм. S5S ангилал нь усанд тэсвэртэй ПВC/полимер биетэй, диэлектрик шинж чанартай, металл бус (Кевлар)...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETY MALL",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-910596",
    "sku": "780703",
    "name": "Harden өвдгөвч",
    "brand": "SAFETYMALL",
    "series": "Хамгаалах хэрэгсэл",
    "categoryId": "hand-foot-fall",
    "priceMnt": 59000,
    "badge": "Онцлох",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/f430b76c-07d9-4827-8cbb-c8869c8aa814.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/f430b76c-07d9-4827-8cbb-c8869c8aa814.jpg",
      "https://cdn.zochil.shop/3d653564-e43a-4870-8856-db3376763fde.jpg",
      "https://cdn.zochil.shop/e5fd65a3-4a1e-4929-9a8c-e1a9773cfff4.jpg",
      "https://cdn.zochil.shop/c527e2b0-caf8-42da-8fbe-8f3af5be8c2c.jpg",
      "https://cdn.zochil.shop/08204b8c-b694-4a24-b988-2ae6e76c0227.jpg",
      "https://cdn.zochil.shop/2010ab45-a2ad-4af9-a3da-6befaf37b085.jpg"
    ],
    "shortDescription": "Өвдгөвч",
    "specs": [
      "Ангилал: Хамгаалах хэрэгсэл",
      "Брэнд: SAFETYMALL",
      "Үлдэгдэл: Бэлэн (5 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-910471",
    "sku": "17399",
    "name": "Ковералл",
    "brand": "SAFETYMALL",
    "series": "Комбинзон & Ковералл",
    "categoryId": "workwear",
    "priceMnt": 180000,
    "badge": "Онцлох",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/9e122df9-b3f7-48c2-a60e-41eea58879dd.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/9e122df9-b3f7-48c2-a60e-41eea58879dd.png"
    ],
    "shortDescription": "Мэргэжлийн ажлын хувцас: Чанар, Аюулгүй байдал Химийн бодис болон статик цахилгаанаас найдвартай хамгаалж, тав тухыг хангана. Иж бүрэн хамгаалалт: Хүчил, шүлт болон химийн хорт...",
    "specs": [
      "Ангилал: Комбинзон & Ковералл",
      "Брэнд: SAFETYMALL",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-910361",
    "sku": "19511",
    "name": "Багажны Цүнх Arccaptain",
    "brand": "Arccaptain",
    "series": "Цүнх, агуулах сав, хайрцаг",
    "categoryId": "tools-storage",
    "priceMnt": 60000,
    "badge": "Онцлох",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/7251823d-397c-47ae-81b3-1931a7a7cec5.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/7251823d-397c-47ae-81b3-1931a7a7cec5.jpg",
      "https://cdn.zochil.shop/c8ff2f1a-0c1c-43a7-acf0-fd9688b602b6.jpg",
      "https://cdn.zochil.shop/b1cc1fa4-c260-4d0b-ad22-cdd4123e7c2b.jpg",
      "https://cdn.zochil.shop/eb60d02a-6de7-401a-9a06-7bf9945efd82.jpg"
    ],
    "shortDescription": "Мэргэжлийн Хүмүүст Зориулсан Багажны Цүнх Хайж буй багажаа цаг алдалгүй, шууд олоорой! Arccaptain гагнуурчин болон цахилгаанчны багажны цүнх нь хамгийн хүнд нөхцөлд ч багаж төхө...",
    "specs": [
      "Ангилал: Цүнх, агуулах сав, хайрцаг",
      "Брэнд: Arccaptain",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-910349",
    "sku": "X003SASBVZ",
    "name": "Гагнуурын бээлий ARCCAPTAIN",
    "brand": "Arccaptain",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "hand-foot-fall",
    "priceMnt": 58000,
    "badge": "Онцлох",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/eb2989d2-293e-40ad-823d-bff38b3a1ede.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/eb2989d2-293e-40ad-823d-bff38b3a1ede.webp",
      "https://cdn.zochil.shop/086bb3a2-c522-4764-939e-9c35bd32909d.webp",
      "https://cdn.zochil.shop/02c181f1-9277-4285-a9b7-7ff0ba0c8445.webp",
      "https://cdn.zochil.shop/ca403d5d-7bfb-42a3-9176-ab9c9120efeb.webp",
      "https://cdn.zochil.shop/45a8e836-50e0-4d2e-bf02-64648f808635.webp"
    ],
    "shortDescription": "ARCCAPTAIN 35cm TIG Гагнуурын Бээлий Дээд зэргийн мэдрэмж, найдвартай хамгаалалт. Зөөлөн ямааны арьс: Гар уян хатан хөдөлж, нарийн TIG гагнуур хийхэд дээд зэргийн мэдрэмж өгнө....",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: Arccaptain",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-909432",
    "sku": "1225",
    "name": "Хамгаалалтын Шил YALA",
    "brand": "SAFETY JOGGER",
    "series": "Хамгаалах хэрэгсэл",
    "categoryId": "hand-foot-fall",
    "priceMnt": 25000,
    "badge": "Онцлох",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/611de472-8b98-4ec1-801f-f074b2627f51.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/611de472-8b98-4ec1-801f-f074b2627f51.jpg",
      "https://cdn.zochil.shop/457db869-3bc3-48be-9c7d-ee684d91de19.png",
      "https://cdn.zochil.shop/297ac048-09b2-4951-8896-d4a5b49ff3ef.png"
    ],
    "shortDescription": "Safety Jogger YALA – Хамгаалалтын Шил Өргөн харагдац, дээд зэргийн хамгаалалт. Safety Jogger YALA загвар нь том хэмжээтэй рам болон линзтэй тул таны нүдийг гадны нөлөө болон хэт...",
    "specs": [
      "Ангилал: Хамгаалах хэрэгсэл",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-909429",
    "sku": "1224",
    "name": "Нүдний шил YALA SUN",
    "brand": "SAFETY JOGGER",
    "series": "Хамгаалах хэрэгсэл",
    "categoryId": "hand-foot-fall",
    "priceMnt": 25000,
    "badge": "Онцлох",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/68faa58d-aaf4-4c61-8a9c-6776fb4729cb.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/68faa58d-aaf4-4c61-8a9c-6776fb4729cb.jpg",
      "https://cdn.zochil.shop/e7924377-4964-4ba5-92b4-89c5453191e4.png",
      "https://cdn.zochil.shop/1ef693d6-4fa9-475d-ac50-4fcdfe0e27ef.png"
    ],
    "shortDescription": "Дээд зэргийн хамгаалалт. Төгс харагдац. Өдрийн турш тухтай. Барилга, уул уурхай болон задгай талбайн хүнд нөхцөлд ажиллахад таны нүдийг нарны хэт ягаан туяа болон гэнэтийн механ...",
    "specs": [
      "Ангилал: Хамгаалах хэрэгсэл",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-908801",
    "sku": "011662",
    "name": "VIRUNGA Тунгалаг шил",
    "brand": "SAFETY JOGGER",
    "series": "Нүд хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 8000,
    "badge": "Онцлох",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/c1ba6412-410d-413d-9db6-2527f542b1da.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/c1ba6412-410d-413d-9db6-2527f542b1da.jpg",
      "https://cdn.zochil.shop/5db6b760-10d1-4b27-9079-7fb193f9a700.jpg",
      "https://cdn.zochil.shop/f3d91269-3c28-49f9-a3c7-b3cb4ac12b6c.jpg"
    ],
    "shortDescription": "Энэхүү бүтээгдэхүүний танилцуулга болон техникийн үзүүлэлтийг монгол хэл рүү хөрвүүлбэл: Virunga хамгаалалтын шил нь үйлдвэрлэлийн орчинд хамгийн түгээмэл тохиолддог аюул ослууд...",
    "specs": [
      "Ангилал: Нүд хамгаалах хэрэгсэл",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (30 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-907891",
    "sku": "TM1000",
    "name": "Агаар шүүгчтэй гагнуурын хамгаалалтын баг TECMEN TM1000 (950D шүүлтүүр) + FreFlow™ V1 PAPR",
    "brand": "TECMEN",
    "series": "Амьсгал хамгаалах хэрэгсэл",
    "categoryId": "respiratory-welding",
    "priceMnt": 2970000,
    "badge": "Онцлох",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/599ae490-5f4d-480c-9ce4-e6e092ab0151.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/599ae490-5f4d-480c-9ce4-e6e092ab0151.png",
      "https://cdn.zochil.shop/a3262b06-a9ff-4b26-9253-d87fcdc1fdfe.png",
      "https://cdn.zochil.shop/d94d0124-febb-4832-8ad5-4d8913ab40d3.png",
      "https://cdn.zochil.shop/c9aa1598-e760-455a-b8f1-30c945008b64.png",
      "https://cdn.zochil.shop/5e282e1f-ee0e-4e7d-91af-53914437c4ff.png",
      "https://cdn.zochil.shop/99baed83-164b-4617-905f-597301f781db.png"
    ],
    "shortDescription": "TM1000 нь гагнуурын автомат харлалттай шүүлтүүр, өргөгддөг тунгалаг нүүрний хаалт, албадан агаар цэвэршүүлэх (PAPR) системийг нэг дор нэгтгэсэн гагнуурын хамгаалалтын баг юм. Fr...",
    "specs": [
      "Ангилал: Амьсгал хамгаалах хэрэгсэл",
      "Брэнд: TECMEN",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-902596",
    "sku": "011646",
    "name": "FFP2 Амьсгал хамгаалах маск (10 ширхэгтэй) STORA V P2",
    "brand": "SAFETY JOGGER",
    "series": "Амьсгал хамгаалах хэрэгсэл",
    "categoryId": "respiratory-welding",
    "priceMnt": 27000,
    "badge": "Онцлох",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/34e108d6-90e7-45b3-b1d5-79337d723703.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/34e108d6-90e7-45b3-b1d5-79337d723703.jpg",
      "https://cdn.zochil.shop/b2d59ee3-3599-4a99-9bdf-548802520d19.png",
      "https://cdn.zochil.shop/62b0cf80-b624-4675-ad01-8560dde9f9e7.jpg"
    ],
    "shortDescription": "FFP2 Амьсгал хамгаалах маск (10 ширхэгтэй) Ажлын байрны зөвшөөрөгдөх хязгаараас 10 дахин өндөр агууламж бүхий нарийн тоос, тосон мананцар зэрэг хортой хатуу болон шингэн тоосонц...",
    "specs": [
      "Ангилал: Амьсгал хамгаалах хэрэгсэл",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-902590",
    "sku": "305",
    "name": "Шар борооны цув",
    "brand": "Delta Plus",
    "series": "Бусад хослол",
    "categoryId": "workwear",
    "priceMnt": 55000,
    "badge": "Онцлох",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/8b5f9ea4-caa1-4576-ab07-8bc85251948a.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/8b5f9ea4-caa1-4576-ab07-8bc85251948a.png",
      "https://ai-image.zochil.dev/11782/8218082486509_5657a106-8a9a-48e1-9f5b-45fca6853e30.png"
    ],
    "shortDescription": "Шар өнгийн ус нэвтрүүлдэггүй борооны цув. Материал: полиэстер даавуун дээр PU/ПВХ ус хамгаалалтын бүрээс; Доторлогоо: нимгэн полиэстер даавуу; Өнгө: тод шар; Загвар: малгайтай (...",
    "specs": [
      "Ангилал: Бусад хослол",
      "Брэнд: Delta Plus",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-205861",
    "sku": "1735",
    "name": "ЗУНЫ ХОСЛОЛ - ШУУРХАЙ",
    "brand": "SAFETY MALL",
    "series": "Зуны ажлын хослол",
    "categoryId": "workwear",
    "priceMnt": 110000,
    "badge": "Онцлох",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/682c6425-7ede-4fd6-aad9-f4586ad7f0a0.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/682c6425-7ede-4fd6-aad9-f4586ad7f0a0.jpg"
    ],
    "shortDescription": "Зуны ажлын хослол — SAFETY MALL албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Зуны ажлын хослол",
      "Брэнд: SAFETY MALL",
      "Үлдэгдэл: Бэлэн (70 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-205853",
    "sku": "SM-205853",
    "name": "ЗУНЫ ХОСЛОЛ - БАЯЛАГ",
    "brand": "SAFETYMALL",
    "series": "Зуны ажлын хослол",
    "categoryId": "workwear",
    "priceMnt": 175000,
    "badge": "Онцлох",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/5db607ad-0821-449e-994f-7f1a4de3873b.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/5db607ad-0821-449e-994f-7f1a4de3873b.jpg",
      "https://cdn.zochil.shop/dea4f7c3-c190-46b6-8485-048933fe07ad.jpg",
      "https://cdn.zochil.shop/1c8ca4ee-1203-48c5-b015-bed61c4930a9.jpg",
      "https://cdn.zochil.shop/9d94c4c8-3e14-4a36-a2b6-da398bfbd0b5.jpg",
      "https://cdn.zochil.shop/21f15d31-5afd-4fb0-bd88-ccc9ffbc5ec6.jpg"
    ],
    "shortDescription": "Зуны ажлын хослол — SAFETYMALL албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Зуны ажлын хослол",
      "Брэнд: SAFETYMALL",
      "Захиалгаар нийлүүлнэ",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-205778",
    "sku": "SM-205778",
    "name": "ЗУНЫ ХОСЛОЛ - ГАВШГАЙ",
    "brand": "SAFETYMALL",
    "series": "Зуны ажлын хослол",
    "categoryId": "workwear",
    "priceMnt": 95000,
    "badge": "Онцлох",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/9e9844c2-a9d1-4533-9c16-000fd19e5ed0.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/9e9844c2-a9d1-4533-9c16-000fd19e5ed0.jpg",
      "https://cdn.zochil.shop/9618704c-f2cd-4ff0-8740-cde530c4b542.jpg",
      "https://cdn.zochil.shop/6fe895db-9ad1-4da4-82ad-ba175a4ed878.jpg",
      "https://cdn.zochil.shop/114a08b9-9254-4112-b686-3f908ecee314.jpg",
      "https://cdn.zochil.shop/06fa96af-e261-47e7-9e37-0b27391b58d4.jpg"
    ],
    "shortDescription": "Зуны ажлын хослол — SAFETYMALL албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Зуны ажлын хослол",
      "Брэнд: SAFETYMALL",
      "Захиалгаар нийлүүлнэ",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-205688",
    "sku": "1702",
    "name": "ЗУНЫ ХОСЛОЛ - БОСС",
    "brand": "SAFETYMALL",
    "series": "Зуны ажлын хослол",
    "categoryId": "workwear",
    "priceMnt": 189000,
    "badge": "Онцлох",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/ef6186de-74db-4aa0-ada3-f32dd34152fd.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/ef6186de-74db-4aa0-ada3-f32dd34152fd.jpg",
      "https://cdn.zochil.shop/d3d775ec-9c9a-472f-a736-d529e2aa0cef.jpg",
      "https://cdn.zochil.shop/95ee819f-e60e-41a0-96cb-308ad59b5682.jpg"
    ],
    "shortDescription": "Зуны ажлын хослол — SAFETYMALL албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Зуны ажлын хослол",
      "Брэнд: SAFETYMALL",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-977422",
    "sku": "SM-977422",
    "name": "Fleece цамц",
    "brand": "SAFETYMALL",
    "series": "Ажлын цамц",
    "categoryId": "workwear",
    "priceMnt": 76000,
    "badge": "Ажлын",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/0b4879cd-5986-45e3-8a75-bc438a0a40b1.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/0b4879cd-5986-45e3-8a75-bc438a0a40b1.jpg"
    ],
    "shortDescription": "🧥 Дулаахан бөгөөд загварлаг \"Fleece\" (Флис) цахилгаантай цамц 🧥 Намар, өвлийн жиндүү өдрүүдэд танд хамгийн тухтай, дулаан мэдрэмжийг бэлэглэх хос флис цамцыг танилцуулж байна....",
    "specs": [
      "Ангилал: Ажлын цамц",
      "Брэнд: SAFETYMALL",
      "Үлдэгдэл: Бэлэн (50 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-977417",
    "sku": "SM-977417",
    "name": "Fleece цамц",
    "brand": "SAFETYMALL",
    "series": "Өвлийн ажлын хослол",
    "categoryId": "workwear",
    "priceMnt": 85000,
    "badge": "Өвлийн",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/9076674a-076b-4b39-8ea7-95c06bfcd379.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/9076674a-076b-4b39-8ea7-95c06bfcd379.jpg",
      "https://cdn.zochil.shop/a799957f-6c16-4ff0-b001-fa9269225c11.jpg"
    ],
    "shortDescription": "🍂 Сэрүүн өдрүүдийн хамгийн дулаахан, тухтай сонголт! 🍂 Эрэгтэй эмэгтэй хүний өдөр тутмын чөлөөт хэв маягт төгс зохицох, тод цэнхэр өнгөтэй флис (fleece) цамцыг танилцуулж байн...",
    "specs": [
      "Ангилал: Өвлийн ажлын хослол",
      "Брэнд: SAFETYMALL",
      "Үлдэгдэл: Бэлэн (40 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-977393",
    "sku": "SM-977393",
    "name": "Fleece цамц",
    "brand": "SAFETYMALL",
    "series": "Өвлийн ажлын хослол",
    "categoryId": "workwear",
    "priceMnt": 85000,
    "badge": "Өвлийн",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/be998f75-da0e-4e03-9b4b-f2cbfb7a4ccc.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/be998f75-da0e-4e03-9b4b-f2cbfb7a4ccc.jpg",
      "https://cdn.zochil.shop/c686c96c-3c1d-4285-8017-2990b0e35841.jpg"
    ],
    "shortDescription": "Хөдөлмөр хамгаалалтын дулаан флис цамц (Ажлын хүрэм) Барилга, зам, уул уурхай болон гадна талбайн бүхий л төрлийн ажил, бүтээн байгуулалтын салбарт ажиллагсдад зориулсан, ХАБЭА...",
    "specs": [
      "Ангилал: Өвлийн ажлын хослол",
      "Брэнд: SAFETYMALL",
      "Үлдэгдэл: Бэлэн (300 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-977376",
    "sku": "SM-977376",
    "name": "Өвлийн күртик",
    "brand": "SAFETYMALL",
    "series": "Өвлийн ажлын хослол",
    "categoryId": "workwear",
    "priceMnt": 245000,
    "badge": "Өвлийн",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/d03fcd47-2a50-4695-b67a-2352bba8b39b.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/d03fcd47-2a50-4695-b67a-2352bba8b39b.jpg"
    ],
    "shortDescription": "Энэхүү хүрэм (күртик) нь уул уурхай, үйлдвэрлэлийн салбарын хүнд хэцүү, хүйтэн нөхцөлд ажиллахад зориулагдсан, өндөр хамгаалалттай ажлын өвлийн парка (парка хүрэм) юм. Зургийн д...",
    "specs": [
      "Ангилал: Өвлийн ажлын хослол",
      "Брэнд: SAFETYMALL",
      "Үлдэгдэл: Бэлэн (200 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-950416",
    "sku": "SM-950416",
    "name": "Өвөл,Хавар,Намарын күртик",
    "brand": "SAFETYMALL",
    "series": "Өвлийн ажлын хослол",
    "categoryId": "workwear",
    "priceMnt": 169000,
    "badge": "Өвлийн",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/a0cc22cc-b872-4c18-863b-6d41db5ffd02.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/a0cc22cc-b872-4c18-863b-6d41db5ffd02.png",
      "https://cdn.zochil.shop/e37a1c07-ac71-4996-acd0-f46adfbf66f9.jpg"
    ],
    "shortDescription": "Өвөл,хавар,намар өмсхөд тохиромжтой,Салхи усны хамгаалттай,ширмэл хөвөн даавуун дотортой,бүсэлхий хэсгээрээ салхинаас хамгаалсан хаалттай",
    "specs": [
      "Ангилал: Өвлийн ажлын хослол",
      "Брэнд: SAFETYMALL",
      "Үлдэгдэл: Бэлэн (50 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-950405",
    "sku": "SM-950405",
    "name": "Өвөл,Хавар,Намарын күртик",
    "brand": "SAFETYMALL",
    "series": "Өвлийн ажлын хослол",
    "categoryId": "workwear",
    "priceMnt": 169000,
    "badge": "Өвлийн",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/9322e7c9-ad56-41ad-9f97-ec67c64411ff.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/9322e7c9-ad56-41ad-9f97-ec67c64411ff.jpg",
      "https://cdn.zochil.shop/00402432-df4e-451f-8631-60ae96b9b2ab.png",
      "https://cdn.zochil.shop/fa2b9f22-2b35-4bb9-981a-74a198957f80.png"
    ],
    "shortDescription": "Өвөл,хавар,намар өмсхөд тохиромжтой,Салхи усны хамгаалттай,ширмэл хөвөн даавуун дотортой,бүсэлхий хэсгээрээ салхинаас хамгаалсан хаалттай",
    "specs": [
      "Ангилал: Өвлийн ажлын хослол",
      "Брэнд: SAFETYMALL",
      "Үлдэгдэл: Бэлэн (150 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-946586",
    "sku": "011925",
    "name": "Ажлын гутал AAK",
    "brand": "SAFETY JOGGER",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 165000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/78589996-b56c-4560-ab51-5f361c911830.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/78589996-b56c-4560-ab51-5f361c911830.jpg",
      "https://cdn.zochil.shop/02c991bf-6e54-4424-944c-f28b2229a224.jpg"
    ],
    "shortDescription": "Композит ултай хамгаалалтын гутал Сансар огторгуй шиг хөнгөн, хад чулуу шиг бат бөх. Энэхүү хөнгөн жинтэй хамгаалалтын гутлыг хамгийн товчоор ингэж тодорхойлж болно. Манай загва...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (30 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-942298",
    "sku": "SM-942298",
    "name": "🍂 ХАВАР • НАМРЫН ЗӨӨЛӨН ДОТОРТОЙ КҮРТИК + ӨМДНИЙ ХОСЛОЛ 🍂",
    "brand": "SAFETYMALL",
    "series": "Ажлын хувцас",
    "categoryId": "workwear",
    "priceMnt": 150000,
    "badge": "Ажлын",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/28092fe3-8c2a-4956-b729-eb5eef180f47.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/28092fe3-8c2a-4956-b729-eb5eef180f47.png"
    ],
    "shortDescription": "🍂 ХАВАР • НАМРЫН ЗӨӨЛӨН ДОТОРТОЙ КҮРТИК + ӨМДНИЙ ХОСЛОЛ 🍂 Ажилдаа өмсөхөд цэвэрхэн, дэгжин харагдахын зэрэгцээ аялал зугаалга, хөдөө гадаа гарахад эвтэйхэн, хөдөлгөөнд саад бо...",
    "specs": [
      "Ангилал: Ажлын хувцас",
      "Брэнд: SAFETYMALL",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-936525",
    "sku": "SM-936525",
    "name": "Хавар Намрын хослол",
    "brand": "SAFETYMALL",
    "series": "Ажлын хувцас",
    "categoryId": "workwear",
    "priceMnt": 150000,
    "badge": "Ажлын",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/d3e2b38d-4f6b-4e02-bfda-1df9c3b0481d.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/d3e2b38d-4f6b-4e02-bfda-1df9c3b0481d.png"
    ],
    "shortDescription": "🍃 Хавар, намрын сэрүүнд зориулсан иж бүрдэл Сэрүүн, салхитай хавар намрын өдрүүдэд өдөр тутам болон гадаа ажиллах, аялал зугаалгаар явахад тохиромжтой куртка + өмдний хослол. \ud83e...",
    "specs": [
      "Ангилал: Ажлын хувцас",
      "Брэнд: SAFETYMALL",
      "Үлдэгдэл: Бэлэн (50 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-934253",
    "sku": "17164",
    "name": "Зуны ажлын өмд",
    "brand": "Delta Plus",
    "series": "Зуны ажлын хослол",
    "categoryId": "workwear",
    "priceMnt": 95000,
    "badge": "Зуны",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/4131818b-f9cd-46a5-940c-21c6c9bfecb0.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/4131818b-f9cd-46a5-940c-21c6c9bfecb0.png",
      "https://cdn.zochil.shop/c5dcf4e1-3aa8-45f9-9c49-21e4f1f1b155.png"
    ],
    "shortDescription": "Зуны ажлын хослол — Delta Plus албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Зуны ажлын хослол",
      "Брэнд: Delta Plus",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-934251",
    "sku": "15156",
    "name": "Ажлын хувцас",
    "brand": "Delta Plus",
    "series": "Зуны ажлын хослол",
    "categoryId": "workwear",
    "priceMnt": 115000,
    "badge": "Зуны",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/9e37d95c-5d9b-4009-b299-0cb8f34fef74.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/9e37d95c-5d9b-4009-b299-0cb8f34fef74.jpg",
      "https://cdn.zochil.shop/ce552198-d214-4740-bcfe-42f9d112391a.jpg"
    ],
    "shortDescription": "Зуны ажлын хослол — Delta Plus албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Зуны ажлын хослол",
      "Брэнд: Delta Plus",
      "Үлдэгдэл: Бэлэн (50 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-928371",
    "sku": "15033",
    "name": "Гагнуурчины хувцас",
    "brand": "SAFETY MALL",
    "series": "Гагнуурын хэрэгсэл",
    "categoryId": "respiratory-welding",
    "priceMnt": 199000,
    "badge": "Гагнуурын",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/51112e35-c679-4c90-a369-216ce606d4b0.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/51112e35-c679-4c90-a369-216ce606d4b0.jpg",
      "https://cdn.zochil.shop/0d37bfb2-6783-410c-ba8c-958fd2676f4d.jpg",
      "https://cdn.zochil.shop/d7d1b5f6-0368-4bb3-bcd2-b7345924d628.jpg"
    ],
    "shortDescription": "Бүтээгдэхүүний нэр: Мэргэжлийн гагнуурчны бат бөх хамгаалалтын хувцас (Хүрэм ба өмдний хослол) Бүтээгдэхүүний танилцуулга: Таны ажлын аюулгүй байдал, тав тухыг бүрэн хангах өндө...",
    "specs": [
      "Ангилал: Гагнуурын хэрэгсэл",
      "Брэнд: SAFETY MALL",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-928134",
    "sku": "HR50",
    "name": "HR50 Earmuffs Чихэвч",
    "brand": "TECMEN",
    "series": "Сонсгол хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 55000,
    "badge": "Сонсгол",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/fe3490ca-fbc9-4c75-9b97-240884bc3279.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/fe3490ca-fbc9-4c75-9b97-240884bc3279.png",
      "https://cdn.zochil.shop/16bd30d1-0801-4ec1-a91b-53a32fd10552.png",
      "https://cdn.zochil.shop/a3677660-70da-42e3-a589-47c0bfad5009.png"
    ],
    "shortDescription": "TECMEN HR50 Earmuffs TECMEN брэндийн HR50 загварын чихэвч нь дуу чимээ ихтэй, хүний сонсголд сөрөг нөлөө үзүүлэхүйц хэцүү нөхцөл бүхий үйлдвэрлэлийн болон барилгын орчинд ажилла...",
    "specs": [
      "Ангилал: Сонсгол хамгаалах хэрэгсэл",
      "Брэнд: TECMEN",
      "Захиалгаар нийлүүлнэ",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-927559",
    "sku": "15033",
    "name": "Гагнуурчиний жинсэн матриалтай хувцас",
    "brand": "SAFETYMALL",
    "series": "Гагнуурын хэрэгсэл",
    "categoryId": "respiratory-welding",
    "priceMnt": 140000,
    "badge": "Гагнуурын",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/5808ce09-f9c0-43e8-b70e-732830413642.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/5808ce09-f9c0-43e8-b70e-732830413642.png",
      "https://cdn.zochil.shop/3e43cd71-06a3-40bf-b74a-0220f410d943.png",
      "https://cdn.zochil.shop/be265d23-e555-4fd0-b33b-72f7bc19d071.png"
    ],
    "shortDescription": "Гагнуурчны ажлын хувцас – Canvas материал Гагнуурчин болон үйлдвэрлэл, засвар үйлчилгээний салбарын ажилтнуудад зориулсан бат бөх, практик ажлын хувцас. Материал: Жинсэн даавуут...",
    "specs": [
      "Ангилал: Гагнуурын хэрэгсэл",
      "Брэнд: SAFETYMALL",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-927543",
    "sku": "1928",
    "name": "Урт түрийтэй усны гутал",
    "brand": "SAFETY MALL",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 110000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/6ae58a09-a554-4e8d-b6db-eddca1481268.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/6ae58a09-a554-4e8d-b6db-eddca1481268.jpg",
      "https://cdn.zochil.shop/0a98f034-3406-4b69-94da-49abd1ca1dff.jpg",
      "https://cdn.zochil.shop/0164b402-1abf-42a3-9c81-50111d8c2fe8.jpg",
      "https://cdn.zochil.shop/43c24457-7f1a-4927-8682-c6268e46242a.jpg"
    ],
    "shortDescription": "Хөл хамгаалах гутал — SAFETY MALL албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETY MALL",
      "Үлдэгдэл: Бэлэн (77 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-927397",
    "sku": "EA01",
    "name": "Согтуурлын зэрэг хэмжигч",
    "brand": "Shenzhen Minghao gloves Co., Ltd ",
    "series": "Амьсгал хамгаалах хэрэгсэл",
    "categoryId": "respiratory-welding",
    "priceMnt": 1,
    "badge": "Амьсгал",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/9a2e27f7-8f9f-4834-a7bf-30f2f898191f.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/9a2e27f7-8f9f-4834-a7bf-30f2f898191f.png",
      "https://cdn.zochil.shop/e1c5b94b-a101-46fb-9705-922f0e260f1b.jpg",
      "https://cdn.zochil.shop/f1b7b43c-ce0f-4812-a9cf-e06d83cbeecf.png",
      "https://cdn.zochil.shop/331021a1-e5be-44ad-9bb7-fb630ed0cc47.png",
      "https://cdn.zochil.shop/b15900be-e4bd-4987-9cef-08e21bb160e9.jpg"
    ],
    "shortDescription": "Амьсгал хамгаалах хэрэгсэл — Shenzhen Minghao gloves Co., Ltd  албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Амьсгал хамгаалах хэрэгсэл",
      "Брэнд: Shenzhen Minghao gloves Co., Ltd ",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-926588",
    "sku": "1217",
    "name": "VIRUNGA COVER Тунгалаг шил",
    "brand": "SAFETY JOGGER",
    "series": "Нүд хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 15000,
    "badge": "Нүд",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/6c92bd72-3197-4501-8669-d966b35f8aeb.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/6c92bd72-3197-4501-8669-d966b35f8aeb.jpg"
    ],
    "shortDescription": "UV-аюулгүй байдлын нүдний шил Virunga Cover нь үйлдвэрлэлийн хамгийн түгээмэл эрсдэлүүдээс хамгаалах эвтэйхэн нүдний хамгаалалт юм. Өргөн хүрээтэй загварын ачаар энэхүү хамгаала...",
    "specs": [
      "Ангилал: Нүд хамгаалах хэрэгсэл",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (102 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-926568",
    "sku": "1589",
    "name": "Delta Plus Арьсан Бээлий",
    "brand": "Delta Plus",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "hand-foot-fall",
    "priceMnt": 15000,
    "badge": "Гар",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/e59296e8-e0a2-45dd-b340-c9aa4c5730ef.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/e59296e8-e0a2-45dd-b340-c9aa4c5730ef.jpg"
    ],
    "shortDescription": "Чийг болон хүйтэнд тэсвэртэй дулаалгатай савхин бээлий, хэт хүйтэн нөхцөлд ашиглахад тохиромжтой",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: Delta Plus",
      "Үлдэгдэл: Бэлэн (244 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-925584",
    "sku": "P4560",
    "name": "Өвдгөвч",
    "brand": "SAFETY MALL",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 48000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/55bb7cfc-cf1d-4c6d-aaf3-980404914b92.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/55bb7cfc-cf1d-4c6d-aaf3-980404914b92.png",
      "https://cdn.zochil.shop/4e70089f-637a-422c-8c2f-f60923e88def.png",
      "https://cdn.zochil.shop/e9dda8da-e895-4dc9-9e0b-1ed960b05936.png",
      "https://cdn.zochil.shop/0c534336-58fa-4a08-9d07-b9a645ab6c8d.png",
      "https://cdn.zochil.shop/35963f80-1eff-45c1-8e11-741c28ef71d2.png",
      "https://cdn.zochil.shop/96a6297a-8e7b-4119-9379-cb8f3495054a.png"
    ],
    "shortDescription": "JL брэндийн 21002-1 загварын Өвдөгний хамгаалах (Мэргэжлийн түвшний хамгаалалт) Стандарт: IEC 62321-1:2013, IEC 62321-2:2021 Материал: Нэхмэл бус даавуу, TPE, EVA, GEL (Маш уян...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETY MALL",
      "Үлдэгдэл: Бэлэн (50 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-923679",
    "sku": "1505",
    "name": "PORTWEST A120",
    "brand": "PORTWEST",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "hand-foot-fall",
    "priceMnt": 2500,
    "badge": "Гар",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/2dc392e9-d26e-488a-932b-1d2d89126120.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/2dc392e9-d26e-488a-932b-1d2d89126120.jpg"
    ],
    "shortDescription": "Portwest-ийн хамгийн их борлуулалттай энэхүү бээлий нь олон төрлийн салбарт ашиглахад нэн тохиромжтой. Хурууны уян хатан байдал (хөдөлгөөн) болон агаар сэлэлт зайлшгүй шаардлага...",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: PORTWEST",
      "Үлдэгдэл: Бэлэн (27 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-922878",
    "sku": "249022",
    "name": "DELTA PLUS LIPARI T5 Гагнуурын болон нүдний хамгаалалтын зориулалттай мэргэжлийн нүдний шил",
    "brand": "SAFETYMALL",
    "series": "Нүд хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 20000,
    "badge": "Нүд",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/fda0dd01-e66b-493a-9da5-052525d0c2d3.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/fda0dd01-e66b-493a-9da5-052525d0c2d3.png",
      "https://cdn.zochil.shop/8199c79a-455c-4fc3-8df8-5db7ead5a0bd.jpg",
      "https://cdn.zochil.shop/5002c38d-ff60-469e-8e80-61e7037ca89d.jpg",
      "https://cdn.zochil.shop/a3811d44-8383-4d6c-a70e-8c6a14969817.png",
      "https://cdn.zochil.shop/5eae202a-d157-48e2-a6aa-fc26d17ea364.png",
      "https://cdn.zochil.shop/2bb39a3d-f11e-4e6c-9808-330e90fcb853.png"
    ],
    "shortDescription": "Гагнуурын болон нүдний хамгаалалтын зориулалттай мэргэжлийн нүдний шил Ажлын байрны аюулгүй байдал, тав тухыг дээд зэргээр хангахад зориулагдсан өндөр чанартай энэхүү хамгаалалт...",
    "specs": [
      "Ангилал: Нүд хамгаалах хэрэгсэл",
      "Брэнд: SAFETYMALL",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-922855",
    "sku": "012962",
    "name": "ECO PRODRY Усны хамгаалалттай ажлын бээлий",
    "brand": "SAFETY JOGGER",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "hand-foot-fall",
    "priceMnt": 12000,
    "badge": "Гар",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/8acef71a-29a6-4e5d-b56d-31aea626d33c.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/8acef71a-29a6-4e5d-b56d-31aea626d33c.jpg",
      "https://cdn.zochil.shop/4994ea49-ee74-4728-b6e7-ef078ea4eb25.png",
      "https://cdn.zochil.shop/737e23a3-566d-453d-a034-950388c9bbc1.png"
    ],
    "shortDescription": "Усны хамгаалалттай ажлын бээлий Дахин боловсруулсан материалаар хийсэн, ямар ч цаг агаарын нөхцөлд ашиглахад зориулсан оёдолгүй, усны хамгаалалттай ECO PRODRY бээлий. Полиэстер/...",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (480 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-921041",
    "sku": "CL023",
    "name": "BODYGUARD CL023 – Нитрил хөөст бүрхүүлтэй уян хатан ажлын бээлий",
    "brand": "Bodyguard Workwear",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "hand-foot-fall",
    "priceMnt": 9900,
    "badge": "Гар",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/5e007459-34d7-4d8d-8c7b-5208239c02c4.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/5e007459-34d7-4d8d-8c7b-5208239c02c4.png",
      "https://cdn.zochil.shop/8a347164-3c69-46c0-9a4a-c9b1ecdb84c0.png",
      "https://cdn.zochil.shop/5f7dd751-b77c-4427-8989-3f41c7dbb055.png",
      "https://cdn.zochil.shop/6430acca-165e-498c-81cc-21e901436b7c.png",
      "https://cdn.zochil.shop/f87cf87e-5688-43c9-a7ee-74af11b31e0c.png"
    ],
    "shortDescription": "BODYGUARD CL028 нь 15G Nylon/Spandex сүлжмэл суурьтай, хөөсөрхөг нитрил бүрэлт бүхий уян хатан хамгаалалтын ажлын бээлий юм Бүрхүүл: Алганы хэсэгт нитрил хөөсөн бүрхүүлтэй, гулс...",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: Bodyguard Workwear",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-916090",
    "sku": "23009",
    "name": "Шүүлтүүрийн таг StANLEY",
    "brand": "STANLEY",
    "series": "Амьсгал хамгаалах хэрэгсэл",
    "categoryId": "respiratory-welding",
    "priceMnt": 1500,
    "badge": "Амьсгал",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/3a7cf286-72f9-4962-b74f-0ac9ddddeda5.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/3a7cf286-72f9-4962-b74f-0ac9ddddeda5.png",
      "https://cdn.zochil.shop/dbe6f1f5-463b-47de-bc48-15720ea67f42.png"
    ],
    "shortDescription": "Зориулалт: шүүлтүүрийг барьж бэхлэхэд зориулагдсан Материал: Полипропилен Хайрцагтаа: 20 ширхэг Стандарт: NIOSH-оор баталгаажсан (стандартын шаардлага хангасан)",
    "specs": [
      "Ангилал: Амьсгал хамгаалах хэрэгсэл",
      "Брэнд: STANLEY",
      "Үлдэгдэл: Бэлэн (416 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-915856",
    "sku": "011664",
    "name": "SAFETY JOGGER Хамгаалалтын шил",
    "brand": "SAFETY JOGGER",
    "series": "Нүд хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 35000,
    "badge": "Нүд",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/b89b68c9-e812-4632-ba7a-c497491dcb27.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/b89b68c9-e812-4632-ba7a-c497491dcb27.png",
      "https://cdn.zochil.shop/67cb0485-b9f0-4729-8282-71ccf0a2cd56.png"
    ],
    "shortDescription": "Нүдийг бүх талаас нь иж бүрэн хамгаалах тав тухтай хамгаалалтын шил. Линзийг хүрээлсэн хамгаалалтын жийргэвч нь гадны биет, шингэн эсвэл нарийн ширхэгт бөөмсийг нэвтрэхээс сэрги...",
    "specs": [
      "Ангилал: Нүд хамгаалах хэрэгсэл",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (9 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-915839",
    "sku": "FREEDOM",
    "name": "Гагнуурын баг болон каскны дотуур өмсдөг малгай ARCCAPTAIN",
    "brand": "Arccaptain",
    "series": "Толгойн хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 42000,
    "badge": "Толгойн",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/b247d6a0-25d9-40e6-9b53-f74e511a6399.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/b247d6a0-25d9-40e6-9b53-f74e511a6399.webp",
      "https://cdn.zochil.shop/df7921b1-d69b-4792-9027-97daeae2596c.jpg"
    ],
    "shortDescription": "100% Цэвэр хөвөн дотор: Агаар сайн нэвтрүүлдэг, зөөлөн даавуун дотортой тул өдөржин өмсөхөд толгойг сэрүүн, тухтай байлгана. Гагнуурын баг болон каскны дотуур өмсөхөд тохиромжто...",
    "specs": [
      "Ангилал: Толгойн хамгаалах хэрэгсэл",
      "Брэнд: Arccaptain",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-911607",
    "sku": "YS-E-0002",
    "name": "Амны хэсэгтээ амьсгалдаг тортой маск — балаклава",
    "brand": "SAFETY MALL",
    "series": "Нүүр хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 10000,
    "badge": "Нүүр",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/6658e94d-70a2-4d94-a173-e17f9f8c2078.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/6658e94d-70a2-4d94-a173-e17f9f8c2078.png",
      "https://cdn.zochil.shop/e6ec2bd6-809e-475a-956d-6ff971bb88af.jpg",
      "https://cdn.zochil.shop/62b06dd0-3037-4d48-a1c4-7dcbd0b88b67.jpg",
      "https://cdn.zochil.shop/8fa858ee-f758-4281-acfd-03a00c7ca3be.jpg",
      "https://cdn.zochil.shop/9376feb1-1010-44dc-8525-3e28aeae6326.jpg",
      "https://cdn.zochil.shop/57efb9e1-569b-49ee-ac60-ceb90bb96f47.jpg"
    ],
    "shortDescription": "Уян хатан ирмэгийн технологи (Elastic edging technology) Ирмэг хэсэгт өндөр уян хатан боолтын технологи ашигласан. Тав тухтай, гоёмсог харагдацтай бөгөөд илүү найдвартай өмсөх б...",
    "specs": [
      "Ангилал: Нүүр хамгаалах хэрэгсэл",
      "Брэнд: SAFETY MALL",
      "Үлдэгдэл: Бэлэн (50 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-910469",
    "sku": "172315",
    "name": "Зуны Цамц",
    "brand": "SAFETYMALL",
    "series": "Ажлын цамц",
    "categoryId": "workwear",
    "priceMnt": 50000,
    "badge": "Ажлын",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/eea66ec6-2d37-4114-8970-57254fb04d35.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/eea66ec6-2d37-4114-8970-57254fb04d35.png"
    ],
    "shortDescription": "Prospersafe Үзэгдэх Орчны Хамгаалалттай Зуны Цамц Ажлын талбарт хамгийн тод, хамгийн аюулгүй нь бай. Зам тээвэр, барилга, хамгаалалтын салбарынханд зориулсан зуны хөнгөн, агаар...",
    "specs": [
      "Ангилал: Ажлын цамц",
      "Брэнд: SAFETYMALL",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-910421",
    "sku": "1936",
    "name": "Хамгаалалтын углаа гутал VISITOR",
    "brand": "SAFETY JOGGER",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 145000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/a8c126d6-9c42-4d41-b2bc-daa4a85a1d61.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/a8c126d6-9c42-4d41-b2bc-daa4a85a1d61.jpg",
      "https://cdn.zochil.shop/a6e0059e-215a-4408-83ca-7bb68f1f54b6.jpg",
      "https://cdn.zochil.shop/220a0044-310f-46bd-affb-3792c1bb5075.png",
      "https://cdn.zochil.shop/f6e3de69-2e13-4dbf-8485-95185412d772.png"
    ],
    "shortDescription": "Ажлын талбайн зочдод зориулсан шууд хамгаалалт Safety Jogger VISITOR хамгаалалтын углаа гутал нь таны үйлдвэр, ажлын талбайд ирж буй зочид болон шалгалтын багийн аюулгүй байдлыг...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-910410",
    "sku": "1545",
    "name": "Ажлын Бээлий MULTITASK",
    "brand": "SAFETY JOGGER",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "hand-foot-fall",
    "priceMnt": 5000,
    "badge": "Гар",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/3a1af31d-e350-4141-92a4-eb37fb6b5392.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/3a1af31d-e350-4141-92a4-eb37fb6b5392.jpg",
      "https://cdn.zochil.shop/660dcec8-fc66-4d4b-9b15-7f8330c339dc.png",
      "https://cdn.zochil.shop/eb1edee6-4993-476a-b4e3-2caeaad81480.png"
    ],
    "shortDescription": "Safety Jogger MULTITASK – Ажлын Бээлий Хоёр дахь арьс мэт мэдрэмж: Нарийн ажиллагааны төгс хамгаалалт. Хөдөлгөөний чөлөөт байдал болон аюулгүй байдлыг хамтад нь шийдээрэй. Safet...",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (50 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-910396",
    "sku": "SM-910396",
    "name": "Хамгаалалтын Бээлий EVERPRO PARA",
    "brand": "SAFETYMALL",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "hand-foot-fall",
    "priceMnt": 80000,
    "badge": "Гар",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/4c04c7ff-e539-4e23-a55a-6b659db2bf75.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/4c04c7ff-e539-4e23-a55a-6b659db2bf75.webp"
    ],
    "shortDescription": "Everpro Para-Aramid Хэт Өндөр Хэмийн Хамгаалалтын Бээлий (HR-601) Бүх талын хамгаалалт – Халуунаас айх аюулгүй ажиллагаа. Металл хайлуулах, гагнуур, шил болон керамик үйлдвэрлэл...",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: SAFETYMALL",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-910357",
    "sku": "X004YCG7J9",
    "name": "Гал, очны хамгаалалттай маск ARCCAPTAIN",
    "brand": "Arccaptain",
    "series": "Гагнуурын хэрэгсэл",
    "categoryId": "respiratory-welding",
    "priceMnt": 35000,
    "badge": "Гагнуурын",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/7ab25062-d086-44db-8c93-1bce78fb1d61.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/7ab25062-d086-44db-8c93-1bce78fb1d61.jpg",
      "https://cdn.zochil.shop/dfa18aad-db45-470f-964e-877f43523806.jpg",
      "https://cdn.zochil.shop/5dd24b25-53d8-41df-b076-81f05150e2f6.jpg"
    ],
    "shortDescription": "ARCCAPTAIN FR Балаклава – Гал, очны хамгаалалттай маск Аюулгүй байдлаа нэгдүгээрт тавь. ARCCAPTAIN FR Balaclava нь гагнуурчин болон үйлдвэрийн ажилчдад зориулсан галд тэсвэртэй,...",
    "specs": [
      "Ангилал: Гагнуурын хэрэгсэл",
      "Брэнд: Arccaptain",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-910354",
    "sku": "11520",
    "name": "Савхин Гагнуурын Хормогч ARCCAPTAIN",
    "brand": "Arccaptain",
    "series": "Ажлын хантааз",
    "categoryId": "workwear",
    "priceMnt": 118000,
    "badge": "Ажлын",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/66b8bdaa-f33b-4463-a253-a3a00ea429d2.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/66b8bdaa-f33b-4463-a253-a3a00ea429d2.webp",
      "https://cdn.zochil.shop/f2d015fb-73bd-4ba9-b2b1-1ba392c1df77.webp",
      "https://cdn.zochil.shop/8d5e1707-96f2-4305-bceb-9aa3f6e3e0c8.webp",
      "https://cdn.zochil.shop/6f48de07-35bc-4b63-bdfb-b038cdb13145.webp",
      "https://cdn.zochil.shop/de520887-8f0c-4e20-b0a8-a915349475ef.webp"
    ],
    "shortDescription": "ARCCAPTAIN Савхин Гагнуурын Хормогч Оч, дөлнөөс бүрэн хамгаална—Ажилдаа хамгийн дээд зэргээр төвлөр. ARCCAPTAIN Савхин Гагнуурын Хормогч нь гагнуур, зүсэлт, төмөр болон модон эд...",
    "specs": [
      "Ангилал: Ажлын хантааз",
      "Брэнд: Arccaptain",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-910351",
    "sku": "SM-910351",
    "name": "Ковералл tyvek 500 xpert",
    "brand": "SAFETYMALL",
    "series": "Комбинзон & Ковералл",
    "categoryId": "workwear",
    "priceMnt": 9900,
    "badge": "Комбинзон",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/539a78de-f453-49ff-8eae-0738003dcd7d.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/539a78de-f453-49ff-8eae-0738003dcd7d.png"
    ],
    "shortDescription": "DuPont™ Tyvek® 500 Xpert (Model CHF5) — Хамгаалалтын Комбинзон Дээд зэргийн хамгаалалт, Саадгүй хөдөлгөөн. Хөнгөн бөгөөд бат бөх: Жигнэмэг шиг хөнгөн (180г-аас бага) ч урагдалта...",
    "specs": [
      "Ангилал: Комбинзон & Ковералл",
      "Брэнд: SAFETYMALL",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-910350",
    "sku": "X003SAPTSX",
    "name": "Гагнуурын Бээлий Arccaptain",
    "brand": "Arccaptain",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "hand-foot-fall",
    "priceMnt": 68000,
    "badge": "Гар",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/7b367b1a-b896-448c-a5df-91430340703b.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/7b367b1a-b896-448c-a5df-91430340703b.webp",
      "https://cdn.zochil.shop/152bd608-9cf7-4aae-b1a8-da609bdf03fc.webp",
      "https://cdn.zochil.shop/0db94a54-e279-4c2d-b5e5-4ab3d016ad11.webp",
      "https://cdn.zochil.shop/47a447fb-5bb6-429e-9396-9f6f45f9977e.webp",
      "https://cdn.zochil.shop/fdd46001-4f9a-4b81-a220-de4c70889b6f.webp"
    ],
    "shortDescription": "Arccaptain 60cm.Халуунд Тэсвэртэй Гагнуурын Бээлий Шуугаа бүрэн хамгаалж, түлэгдэхээс найдвартай сэргийлнэ. MIG болон Stick гагнуурын явцад оч, халуунаас айх зүйлгүй ажиллахад т...",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: Arccaptain",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-910348",
    "sku": "SM-910348",
    "name": "Ковералл tyvek classic xpert",
    "brand": "SAFETYMALL",
    "series": "Комбинзон & Ковералл",
    "categoryId": "workwear",
    "priceMnt": 8800,
    "badge": "Комбинзон",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/fdcf8824-eebc-4eef-8e16-5f516c6a35d6.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/fdcf8824-eebc-4eef-8e16-5f516c6a35d6.webp"
    ],
    "shortDescription": "Tyvek® Classic Xpert Хамгаалалтын Хувцас Аюулгүй байдал, тав тухыг нэг дор — Tyvek® Classic Xpert-оор өөрийгөө хамгаал. Химийн хортой бодис, биологийн эрсдэл болон нарийн ширхэг...",
    "specs": [
      "Ангилал: Комбинзон & Ковералл",
      "Брэнд: SAFETYMALL",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-910347",
    "sku": "SM-910347",
    "name": "Нүүрний хамгаалалт Delta Plus VISOR-H + VISOR TORIC CLEAR",
    "brand": "Delta Plus",
    "series": "Нүүр хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 35000,
    "badge": "Нүүр",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/5801d632-76fb-4fc0-b0b3-62aa5378a9fe.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/5801d632-76fb-4fc0-b0b3-62aa5378a9fe.jpg",
      "https://cdn.zochil.shop/5e12c419-ea29-4672-828a-b2138fa3458a.jpg",
      "https://cdn.zochil.shop/266455ca-5b64-4548-b822-41bb0ce6492b.jpg",
      "https://cdn.zochil.shop/63dc788a-a2ab-42fc-b515-09b589ef6eee.png",
      "https://cdn.zochil.shop/513b7fa1-3231-4fa2-af0a-319980324c72.png"
    ],
    "shortDescription": "Delta Plus VISOR-H + VISOR TORIC CLEAR Хүнд үйлдвэрлэл, хими, авто засал болон лабораторийн аюулгүй байдлыг хангах Delta Plus VISOR-H тогтоогч болон VISOR TORIC CLEAR нүүрний ха...",
    "specs": [
      "Ангилал: Нүүр хамгаалах хэрэгсэл",
      "Брэнд: Delta Plus",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-910343",
    "sku": "X00385MHZB",
    "name": "Гагнуурын бээлий ARCCAPTAIN",
    "brand": "Arccaptain",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "hand-foot-fall",
    "priceMnt": 38000,
    "badge": "Гар",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/1f6de442-4809-485c-9cbb-143b42224cfc.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/1f6de442-4809-485c-9cbb-143b42224cfc.jpg",
      "https://cdn.zochil.shop/0c285e50-47fa-434e-88df-c2bfcddcd257.webp",
      "https://cdn.zochil.shop/0905c893-d701-4514-839a-12dedaeddc7c.jpg",
      "https://cdn.zochil.shop/42138578-f0a9-408d-b597-910c26c7f6b8.webp",
      "https://cdn.zochil.shop/d75b1e39-6e47-4e69-a12a-3eefe6fcbe55.webp"
    ],
    "shortDescription": "ARCCAPTAIN 40cm Гагнуурын Бээлий Галаас хамгаалж, гагнуурыг гардан удирд. Мэргэжлийн гагнуурчдад зориулсан энэхүү дээд зэргийн сурхин бээлий нь гар, шууг бүхэлд нь дээд зэргээр...",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: Arccaptain",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-910324",
    "sku": "1222",
    "name": "VIRUNGA Хар шил, Safety glass",
    "brand": "SAFETY JOGGER",
    "series": "Нүд хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 8000,
    "badge": "Нүд",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/79a074bc-0ad9-4313-8e5b-88e484492ee4.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/79a074bc-0ad9-4313-8e5b-88e484492ee4.jpg",
      "https://cdn.zochil.shop/a1b005ae-9fa7-440c-89ba-5d9852838a82.png",
      "https://cdn.zochil.shop/b305d890-c670-4720-85c0-3f643e5165ae.png"
    ],
    "shortDescription": "VIRUNGA SUN Хамгаалалтын Нарны Шил Нүдээ найдвартай хамгаалж, гадаа орчинд илүү тод, тухтай хараарай. Уул уурхай, барилга, гадаа талбайн хүнд нөхцөлд ажиллахад зориулагдсан Safe...",
    "specs": [
      "Ангилал: Нүд хамгаалах хэрэгсэл",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-908233",
    "sku": "5000K",
    "name": "TECMEN Хагас нүүрний амьсгалын маск",
    "brand": "TECMEN",
    "series": "Амьсгал хамгаалах хэрэгсэл",
    "categoryId": "respiratory-welding",
    "priceMnt": 60000,
    "badge": "Амьсгал",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/5507f9c7-8849-4e50-b619-663e4a905988.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/5507f9c7-8849-4e50-b619-663e4a905988.jpg",
      "https://cdn.zochil.shop/7cb33ea1-3b42-4e1a-9986-33d485207fcf.png",
      "https://cdn.zochil.shop/f57fa5b8-f5bd-4cd0-b94e-98d4bac896db.jpg",
      "https://cdn.zochil.shop/16daebac-febc-49d6-863f-1e6bdcad8e44.png",
      "https://cdn.zochil.shop/cbb736e6-e156-4cb2-9e94-f8dcfc1c9362.png",
      "https://cdn.zochil.shop/da3b15ba-810e-4f40-8427-b264a33a3446.png"
    ],
    "shortDescription": "TECMEN 5000K цувралын хагас нүүрний амьсгал хамгаалагч Маск нь EN140, AS/NZS1716, GB2890-2022 стандартад нийцсэн Гол давуу талууд: Хурдан салгах механизм — Багаа бүрэн авалгүйгэ...",
    "specs": [
      "Ангилал: Амьсгал хамгаалах хэрэгсэл",
      "Брэнд: TECMEN",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-908171",
    "sku": "Сайхнаа-Шар",
    "name": "Сайхнаа -1",
    "brand": "SAFETY MALL",
    "series": "Ажлын цамц",
    "categoryId": "workwear",
    "priceMnt": 185000,
    "badge": "Ажлын",
    "featured": false,
    "imageUrl": "https://ai-image.zochil.dev/11782/8217041153073_3159b990-9a4a-4555-8b89-25ab0c3903dd.png",
    "galleryUrls": [
      "https://ai-image.zochil.dev/11782/8217041153073_3159b990-9a4a-4555-8b89-25ab0c3903dd.png",
      "https://cdn.zochil.shop/3d007a7d-f628-4779-9c42-6d72f7d35e3b.png"
    ],
    "shortDescription": "Өндөр үзэгдэх чадвартай ажлын цамц, шар болон гүн хөх хоёр өнгийн хоёр өнгөт хослолтой. Материал: ойролцоогоор 65% полиэстр, 35% хөвөн хольц (хатуу даавуун бүтцэт), өнгө: шар (д...",
    "specs": [
      "Ангилал: Ажлын цамц",
      "Брэнд: SAFETY MALL",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-906562",
    "sku": "SAMANTHA",
    "name": "Ажлын гутал SAMANTHA",
    "brand": "SAFETY JOGGER",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 148000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/5c3971b8-4796-4119-b828-2931cd443f90.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/5c3971b8-4796-4119-b828-2931cd443f90.jpg",
      "https://cdn.zochil.shop/7f0e0296-9305-4fdf-b5d7-24007496ddff.jpg",
      "https://cdn.zochil.shop/6232bf05-4897-464c-8dff-0f1f7a57bfc2.png",
      "https://cdn.zochil.shop/c55a1bc1-0876-4888-82a3-4d46110528e9.png"
    ],
    "shortDescription": "SAMANTHA OB Эмэгтэй Ажлын Гутал Өдөржинжих тав тух, халтиргаанаас хамгаалсан дээд зэргийн аюулгүй байдал. Эмнэлэг, хоол үйлдвэрлэл, үйлчилгээний салбарын эмэгтэйчүүдэд зориулсан...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-906207",
    "sku": "ST6108",
    "name": "Ажлын гутал ST6108",
    "brand": "STANLEY",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 229000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/eaef24bc-13c8-4eb0-9d3b-eae732328b70.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/eaef24bc-13c8-4eb0-9d3b-eae732328b70.jpg",
      "https://cdn.zochil.shop/464852db-9405-4851-bbfc-e0e69f023501.jpg",
      "https://cdn.zochil.shop/18bf4415-7156-4e65-bb54-73af9b3143c5.jpg",
      "https://cdn.zochil.shop/500e22d6-c1b9-4eaf-9246-f95868b7ff8e.jpg"
    ],
    "shortDescription": "Stanley ST6108 Ажлын Хормойтой Аюулгүйн Гат Спортын Гутал Хөнгөн, эвтэйхэн атлаа дээд зэргийн хамгаалалт. Барилга, уул уурхай, хүнд үйлдвэрийн салбарт зориулагдсан Stanley ST610...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: STANLEY",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-906205",
    "sku": "ST6208",
    "name": "Ажлын гутал ST6208",
    "brand": "STANLEY",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 249000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/ba600b61-5ae3-46ea-bd9b-d66c0c313790.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/ba600b61-5ae3-46ea-bd9b-d66c0c313790.jpg",
      "https://cdn.zochil.shop/7f62f65d-9660-4e72-b886-b8258a6eb2bd.jpg",
      "https://cdn.zochil.shop/d4c23119-c528-47e2-a81d-2ab97462b89b.jpg",
      "https://cdn.zochil.shop/69d29eec-f426-41b9-b562-dca039dc0474.jpg",
      "https://cdn.zochil.shop/19c9caa1-590f-4a78-8e19-a83c0c8869c6.jpg",
      "https://cdn.zochil.shop/453ec3ed-04de-4d53-b09c-40d621bc41c7.jpg"
    ],
    "shortDescription": "Stanley ST6208 Ажлын Гутал Пүүз шиг хөнгөн, хуяг шиг бат бөх. Хүнд гуталнаас салж, өдрийн турш ядрахгүй хөдөл. Stanley ST6208 нь хөнгөн спорт загварыг үйлдвэрлэлийн дээд хамгаал...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: STANLEY",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-906201",
    "sku": "AVONO",
    "name": "Ажлын гутал AVONO",
    "brand": "Parade Protection",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 189000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/551c221f-3543-49fa-b16f-c459e128aef2.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/551c221f-3543-49fa-b16f-c459e128aef2.webp",
      "https://cdn.zochil.shop/471f28db-9016-46d6-a697-19bf55d0e234.webp",
      "https://cdn.zochil.shop/0f603f96-ff87-4fa4-b8bb-ae96acb36400.webp",
      "https://cdn.zochil.shop/501c5744-a83d-4db5-a4fe-1ba242fd5d4c.webp",
      "https://cdn.zochil.shop/1b673ecf-3e5d-4565-9065-19a563c2ac38.webp",
      "https://cdn.zochil.shop/44a2e2b0-33ae-474c-bb1b-6cbd576a4591.png"
    ],
    "shortDescription": "AVONO Хөдөлмөр Хамгааллын Гутал (S3) Ажлын урт өдрийн турш дээд зэргийн хамгаалалт, тухтай байдлыг мэдэр. Барилга, логистик болон хүнд үйлдвэрийн салбарт зориулагдсан Parade Avo...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: Parade Protection",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-906197",
    "sku": "RANGOR",
    "name": "Ажлын гутал RANGOR",
    "brand": "Parade Protection",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 189000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/b0fa7009-920d-455b-8ab3-b79f603d4e80.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/b0fa7009-920d-455b-8ab3-b79f603d4e80.jpg",
      "https://cdn.zochil.shop/b8b8e77a-a450-4406-8a1c-10de02902c99.jpg",
      "https://cdn.zochil.shop/b2683612-88d3-4baa-8ed8-f73b8501e9e7.jpg",
      "https://cdn.zochil.shop/bd7e12ce-9453-42a2-a2ad-708e4a7f2762.jpg",
      "https://cdn.zochil.shop/b062c7a2-0796-4b92-82f8-994921a558e3.jpg",
      "https://cdn.zochil.shop/db09b4fc-9b8b-4ac7-a174-3048181045b2.jpg"
    ],
    "shortDescription": "RANGOR 7844: Хөнгөн, Найдвартай Хамгаалалт Ложистик, үйлдвэрлэл, барилгын салбарт зориулсан спорт загварын хөнгөн, амьсгалдаг Parade RANGOR 7844 өндөр түрийтэй хамгаалалтын гута...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: Parade Protection",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-906192",
    "sku": "RAFFA",
    "name": "Ажлын гутал RAFFA",
    "brand": "Parade Protection",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 269000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/3df9935c-f4d5-4ecd-8c17-ec737a6861ea.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/3df9935c-f4d5-4ecd-8c17-ec737a6861ea.webp",
      "https://cdn.zochil.shop/62bf4c36-fdcc-4ba9-b3d1-5c0d68ffb1e9.webp",
      "https://cdn.zochil.shop/623ebe97-7eac-4540-b57b-af967116ac61.webp",
      "https://cdn.zochil.shop/26021063-8e85-47bf-9f11-813112c49131.webp",
      "https://cdn.zochil.shop/91d911d4-4922-45f3-a299-ad9647df46ea.webp",
      "https://cdn.zochil.shop/2d585942-8021-4bac-ba50-bcf97b4c1583.webp"
    ],
    "shortDescription": "RAFFA S3 Хамгаалалтын Гутал (Parade брэнд) Дээд зэргийн хамгаалалт, өдрийн турших тухтай байдал. Барилга, уул уурхай, логистик болон хүнд үйлдвэрлэлийн салбарт зориулагдсан Para...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: Parade Protection",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-906189",
    "sku": "MIAMI S1",
    "name": "Ажлын гутал MIAMI S1",
    "brand": "Delta Plus",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 149000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/f8decaae-422b-4cbf-b162-b3ee27569e29.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/f8decaae-422b-4cbf-b162-b3ee27569e29.png",
      "https://cdn.zochil.shop/68b9a055-a3c7-4513-96f6-57514d91657a.png",
      "https://cdn.zochil.shop/4a94f862-2445-41fc-81cb-76212663da38.png"
    ],
    "shortDescription": "Delta Plus MIAMI S1P SRC – Хэт Хөнгөн Ажлын Гутал Ядаргааг мартаж, хөнгөн бөгөөд аюулгүй алхаарай! Delta Plus MIAMI S1P SRC нь логистик, тээвэр, авто засвар, хөнгөн үйлдвэрийн с...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: Delta Plus",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-906188",
    "sku": "XPLORE S3S",
    "name": "Ажлын гутал XPLORE S3S",
    "brand": "SAFETY JOGGER",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 240000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/2967bcc6-4aa1-404e-89b0-17dfd1bcbb12.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/2967bcc6-4aa1-404e-89b0-17dfd1bcbb12.jpg",
      "https://cdn.zochil.shop/51e20c6f-c3b7-470d-80c9-a5479531c19f.jpg",
      "https://cdn.zochil.shop/2fdf8f34-50fb-405c-b2ab-a322eda5a485.jpg",
      "https://cdn.zochil.shop/e02907a4-d9ff-4054-adf7-3ea73c713dde.jpg",
      "https://cdn.zochil.shop/30712fd4-43c4-4e86-84a2-2645b662b319.png",
      "https://cdn.zochil.shop/b17d6af4-319b-446b-af53-f0d32507e8ae.png"
    ],
    "shortDescription": "Өндөр Хамгаалалт, Төгс Тухтай Байдал – Танд Зориулсан XPLORE S3S Ажлын урт өдрийг ядаргаагүй, аюулгүй өнгөрүүлээрэй. Safety Jogger XPLORE S3S ажлын гутал нь хамгийн хүнд нөхцөлд...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-906170",
    "sku": "ASAMA S3S MID",
    "name": "Ажлын гутал ASAMA S3S MID",
    "brand": "SAFETY JOGGER",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 264000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/ed36d888-7ace-4bc2-ae88-63c2d38a3a5e.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/ed36d888-7ace-4bc2-ae88-63c2d38a3a5e.webp",
      "https://cdn.zochil.shop/b8013f11-461f-4bbc-9570-45b609e7422f.webp",
      "https://cdn.zochil.shop/c25865a6-ecb0-486f-a74c-d15474f0549c.webp",
      "https://cdn.zochil.shop/51682a17-b58b-4165-bd9c-f496e19897a9.webp",
      "https://cdn.zochil.shop/d530cc42-cf8a-4648-bd00-3f2be49fbff6.png",
      "https://cdn.zochil.shop/e051758f-3bf7-412d-b4c9-a2eaa8346d3b.png"
    ],
    "shortDescription": "Хөнгөн, аюулгүй, хамгийн тухтай ажлын гутал Урт ажлын өдрийн турш хөлийг тань ядраахгүй Safety Jogger ASAMA S3S MID TLS гутлыг танилцуулж байна. Автомашин үйлдвэрлэл, угсралт бо...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-906167",
    "sku": "5000",
    "name": "Хагас нүүрний хамгаалалтын баг Tecmen 5000 цувралын",
    "brand": "TECMEN",
    "series": "Амьсгал хамгаалах хэрэгсэл",
    "categoryId": "respiratory-welding",
    "priceMnt": 60000,
    "badge": "Амьсгал",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/adb03275-6bf5-4f69-ab10-383bdbdbc67c.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/adb03275-6bf5-4f69-ab10-383bdbdbc67c.jpg",
      "https://cdn.zochil.shop/7af6768a-62f8-49aa-9548-5b8b03f8948a.jpg",
      "https://cdn.zochil.shop/3fcc70ef-2950-4fd5-9c90-029ad3de475a.png",
      "https://cdn.zochil.shop/ce22b27d-94ec-410d-b203-1c7e857b830a.png",
      "https://cdn.zochil.shop/9752082d-f9f8-4f94-907d-faee31256304.png",
      "https://cdn.zochil.shop/fb3ecfc3-28c5-4d34-84c2-04ec8530ef92.png"
    ],
    "shortDescription": "Толгойд үзүүлэх дарамтыг бууруулсан тэнцвэртэй уян бүс бүхий энэхүү баг нь хэрэглэгчид тав тухтай байх боломжийг олгоно. Өдөржингөө зүүхэд тохиромжтой бөгөөд олон төрлийн ажлын...",
    "specs": [
      "Ангилал: Амьсгал хамгаалах хэрэгсэл",
      "Брэнд: TECMEN",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-906165",
    "sku": "GOBI",
    "name": "Ажлын гутал GOBI",
    "brand": "SAFETY JOGGER",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 179000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/1a31c668-f9dc-4302-935d-b1abb98bdec9.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/1a31c668-f9dc-4302-935d-b1abb98bdec9.webp",
      "https://cdn.zochil.shop/232d7e51-57e3-4062-87ef-c0aea0c59598.webp",
      "https://cdn.zochil.shop/962560b8-e94b-45c6-be5d-784c7064b004.webp",
      "https://cdn.zochil.shop/6c229e10-09a0-48cb-a5f7-b61a5abb356b.webp",
      "https://cdn.zochil.shop/514ad76e-f8b7-48a2-a4b9-c4ca79c93432.png",
      "https://cdn.zochil.shop/5322a11b-38df-4735-8b79-c241e4994d86.png"
    ],
    "shortDescription": "Safety Jogger GOBI S1P – Хөнгөн, Найдвартай Хамгаалалт Хүнд гуталнаас салж, хөнгөн алхалтыг мэдэр. Автомашин, логистик, үйлдвэрлэл, барилгын салбарт зориулсан Safety Jogger GOBI...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-906163",
    "sku": "SANDY",
    "name": "Ажлын гутал SANDY",
    "brand": "SAFETY JOGGER",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 275000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/c2a9ab94-c145-4827-9fc0-a8dc0e73d110.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/c2a9ab94-c145-4827-9fc0-a8dc0e73d110.webp",
      "https://cdn.zochil.shop/0febc98c-084d-4405-bd7a-3aaf9d36ccb3.webp",
      "https://cdn.zochil.shop/e0141a11-b33f-4ac1-acb9-f59e40985b2b.webp",
      "https://cdn.zochil.shop/4b0887cf-2dbe-4c1c-aaed-0063bf0436d6.webp",
      "https://cdn.zochil.shop/b5f4db93-a06a-484d-af6c-3ad6b93c85ad.png",
      "https://cdn.zochil.shop/1890bb75-e827-4cfc-b2d5-4d50759c88cb.png"
    ],
    "shortDescription": "SANDY S3S MID TLS Ажлын Гутал Хөнгөн жинтэй, металлгүй хийцтэй, хөлд эвтэйхэн Twist Lock системтэй ажлын гутал. Логистик, авто угсралт, үйлдвэрлэлийн салбарт зориулагдсан. Өвдөг...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-906156",
    "sku": "AMB S3E",
    "name": "TECMEN ProQuiet AMB S3E Дуу чимээ тусгаарлагчтай Bluetooth Хамгаалалтын Чихэвч",
    "brand": "TECMEN",
    "series": "Сонсгол хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 800000,
    "badge": "Сонсгол",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/f745d6a0-e1b2-424a-9358-771190714fd2.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/f745d6a0-e1b2-424a-9358-771190714fd2.png",
      "https://cdn.zochil.shop/73ba2fef-ddbb-4f5e-8322-5b15ff99701c.png",
      "https://cdn.zochil.shop/edc0260b-f33c-47ac-95d8-320cddf4b341.png",
      "https://cdn.zochil.shop/b43fa268-1c85-4f21-a9a8-c5f56cc41d4a.png",
      "https://cdn.zochil.shop/15e4632a-4ec0-4292-8fd2-2e32a025e9b1.png",
      "https://cdn.zochil.shop/7d0d80b4-af96-485d-8770-0cb44a0f802f.png"
    ],
    "shortDescription": "ProQuiet AMB S3E Дуу чимээ тусгаарлагчтай Bluetooth Хамгаалалтын Чихэвч (Каскнаас бэхлэгддэг) Бүтээгдэхүүний тайлбар: ProQuiet AMB S3E нь орчны дуу чимээг мэдрэх болон хүний дуу...",
    "specs": [
      "Ангилал: Сонсгол хамгаалах хэрэгсэл",
      "Брэнд: TECMEN",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-906154",
    "sku": "MODULO S3S MID",
    "name": "Ажлын гутал MODULO S3S MID",
    "brand": "SAFETY JOGGER",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 229000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/7f2132a8-0300-41ab-81b5-8d02ad0d1922.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/7f2132a8-0300-41ab-81b5-8d02ad0d1922.webp",
      "https://cdn.zochil.shop/63aac511-f338-4cb0-b519-44ee8d8f915d.webp",
      "https://cdn.zochil.shop/d2060319-2c77-4e20-b2c9-799fcda35a94.webp",
      "https://cdn.zochil.shop/084bd160-c554-4024-80f5-d0c4651ccafb.webp",
      "https://cdn.zochil.shop/28d4123d-1b06-41c7-a493-ed043f9d8257.png",
      "https://cdn.zochil.shop/7ad62306-644e-444f-bdbd-d6dde1724c1c.png"
    ],
    "shortDescription": "Safety Jogger MODULO S3S MID – Хөнгөн бөгөөд дээд зэргийн хамгаалалт Ажлын урт өдөр хөл ядрахыг мартаарай. Логистик, авто угсралт болон хүнд үйлдвэрлэлийн салбарт зориулагдсан M...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-906138",
    "sku": "LIGERO 2",
    "name": "Ажлын гутал LIGERO 2",
    "brand": "SAFETY JOGGER",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 283000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/84511881-4cc1-4438-a79b-eb727dfaf2bd.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/84511881-4cc1-4438-a79b-eb727dfaf2bd.jpg",
      "https://cdn.zochil.shop/860c9be7-e22b-4a2f-94fa-8531f7dea44e.jpg",
      "https://cdn.zochil.shop/64507796-8ccc-4a89-822c-e2e54a8d2cac.jpg",
      "https://cdn.zochil.shop/dd13ee00-9f78-4840-a154-cc69e9499cc1.webp",
      "https://cdn.zochil.shop/8d9ae184-fe98-4f54-98d1-e5ccd56d03fe.png",
      "https://cdn.zochil.shop/7606f7a8-73e5-457d-b08e-f8b5d126adfa.png"
    ],
    "shortDescription": "Хөнгөн Хөдөлгөөн, Төгс Хамгаалалт: Ligero2 S1P Mid TLS Хүнд гуталнаас салж, ажлын бүтээмжээ нэмэгдүүл. Логистик, угсралт, автомашины үйлдвэрлэлд зориулсан энэхүү загвар нь таныг...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-906136",
    "sku": "LIGERO 2 LOW",
    "name": "Ажлын гутал LIGERO 2 LOW",
    "brand": "SAFETY JOGGER",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 236000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/e576ce1d-98a5-4dfd-8979-84c40a754606.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/e576ce1d-98a5-4dfd-8979-84c40a754606.webp",
      "https://cdn.zochil.shop/76d277fa-2a04-4330-95af-8f030726b34c.webp",
      "https://cdn.zochil.shop/b9a5753c-996f-48a9-80c8-85f0ce4be349.webp",
      "https://cdn.zochil.shop/a0dbb74d-2427-416e-93e1-656334ed86b0.webp",
      "https://cdn.zochil.shop/3512a67e-6c28-4dee-b924-2e6619025f5b.png",
      "https://cdn.zochil.shop/28a4a07b-53b5-407a-9b8f-7de994919b51.png"
    ],
    "shortDescription": "Хөлд огт мэдрэгдэхгүй мэт хөнгөн Safety Jogger Ligero2 S1P ажлын гутал нь таныг өдрийн турш ядраахгүй, тав тухтай байлгана. Хөнгөн атлаа хамгийн дээд зэргийн хамгаалалтыг нэг до...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-906133",
    "sku": "SLAMER 8824",
    "name": "Ажлын гутал SLAMER 8824",
    "brand": "Parade Protection",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 230000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/0df53a8e-0a5d-4d08-8d82-6ce156f09771.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/0df53a8e-0a5d-4d08-8d82-6ce156f09771.webp",
      "https://cdn.zochil.shop/8817916d-86cc-4ff1-bf15-e954042a5fb8.webp",
      "https://cdn.zochil.shop/2791a853-d6a8-4db7-82c3-dafbda27db20.webp",
      "https://cdn.zochil.shop/383f931b-6a0f-48da-ae81-8214ac1db988.webp",
      "https://cdn.zochil.shop/de3b19f2-69f0-4b2e-ac52-aeef10a4b382.webp",
      "https://cdn.zochil.shop/a4394637-312b-4813-9f05-ff828e04b9fc.webp"
    ],
    "shortDescription": "Slamer 2011 Ажлын Пүүз Хөнгөн, уян хатан, металлгүй хамгаалалт. Parade Slamer 2011 ажлын пүүз нь гүйлтийн гутал мэт хөнгөн бөгөөд металл илрүүлэгч хаалгаар дохио өгөхгүй нэвтрэх...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: Parade Protection",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-906127",
    "sku": "FREEDOM",
    "name": "Ажлын гутал FREEDOM LOW",
    "brand": "SAFETY JOGGER",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 299000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/38759a18-ff8f-4fac-8fc3-c15e4500eaf8.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/38759a18-ff8f-4fac-8fc3-c15e4500eaf8.webp",
      "https://cdn.zochil.shop/fecffb1f-385e-42bc-a3b4-0e31ca7ef131.webp",
      "https://cdn.zochil.shop/6096ff2c-ac05-401f-9b68-60d941a6294b.webp",
      "https://cdn.zochil.shop/a7ba6ea2-a580-4952-bd63-ce972deb54ae.webp",
      "https://cdn.zochil.shop/b26af5d8-1152-4f34-b5a5-f25f79783783.png",
      "https://cdn.zochil.shop/6b3d148d-c4ec-42ee-a0cc-217fe6ff0999.png"
    ],
    "shortDescription": "FREEDOM S1PS LOW TLS – Ажлын гутал Хөлийн хуруугаа чөлөөл. Байгалийн мэт чөлөөтэй хөдөлж, тав тухыг мэдэр. Safety Jogger брэндийн FREEDOM S1PS LOW TLS нь ажлын хамгаалалтыг хөли...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-906125",
    "sku": "FREEDOM",
    "name": "Ажлын гутал FREEDOM",
    "brand": "SAFETY JOGGER",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 309000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/4bcb5319-8590-48c4-95b7-4f18f88d78d9.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/4bcb5319-8590-48c4-95b7-4f18f88d78d9.webp",
      "https://cdn.zochil.shop/d875df32-48cf-421e-a785-e6b495fb5e0d.webp",
      "https://cdn.zochil.shop/ba5500cd-f8d1-4f5e-8617-dac6391af435.webp",
      "https://cdn.zochil.shop/8183ea24-fe6b-46cd-a47d-527b8ab66426.webp",
      "https://cdn.zochil.shop/8ea0927e-a34f-4bbe-8b4d-10c916716764.png",
      "https://cdn.zochil.shop/66364c35-9f46-4452-9a42-13533acc90ff.png"
    ],
    "shortDescription": "FREEDOM S1PS MID TLS Хөлийн тав тухыг дээд цэгтээ мэдэр. Хөлийн байгалийн хөдөлгөөн, биомеханикийг бүрэн дэмжих Safety Jogger Freedom S1PS Mid TLS ажлын гутал нь хөнгөн бөгөөд х...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-906123",
    "sku": "BALTO",
    "name": "Ажлын гутал BALTO",
    "brand": "SAFETY JOGGER",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 159000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/6b3a5caa-aaec-49c9-a82e-9a61c4763372.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/6b3a5caa-aaec-49c9-a82e-9a61c4763372.jpg",
      "https://cdn.zochil.shop/cf5a8b0d-0372-41d9-a7cd-6402746e5d64.jpg",
      "https://cdn.zochil.shop/d13b10f3-4b30-46c7-8b59-e6712d5f70ea.jpg",
      "https://cdn.zochil.shop/800286f6-8c3a-4b0f-ad87-6fb3d5063809.jpg",
      "https://cdn.zochil.shop/f2ce8da5-23c2-4da0-bd64-4e631ec4b553.png",
      "https://cdn.zochil.shop/9ab6dda6-a81a-4ff9-9c1c-2cc4af5f04cd.png"
    ],
    "shortDescription": "SAFETY JOGGER Balto Ажлын Гутал (Navy) Пүүз шиг хөнгөн, ажлын гутал шиг найдвартай — Өдөржин ядрахгүй, халтиргаанаас бүрэн хамгаалагдана. Ложистик, хөнгөн үйлдвэрлэл болон хөдөл...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-906122",
    "sku": "BALTA",
    "name": "Ажлын гутал BALTO",
    "brand": "SAFETY JOGGER",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 159000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/91f60015-8263-4042-ba34-b6b2b8dd4943.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/91f60015-8263-4042-ba34-b6b2b8dd4943.jpg",
      "https://cdn.zochil.shop/25545b05-a9fc-4786-824a-c41ea4f6bf8b.png",
      "https://cdn.zochil.shop/5b9f42c5-5dd3-4afc-85d1-642b1eed2f80.png"
    ],
    "shortDescription": "SAFETY JOGGER Balto Ажлын Гутал (Саарал) Пүүз шиг хөнгөн, ажлын гутал шиг найдвартай — Өдөржин ядрахгүй, халтиргаанаас бүрэн хамгаалагдана. Ложистик, хөнгөн үйлдвэрлэл болон хөд...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-906105",
    "sku": "ELECTA",
    "name": "Ажлын гутал ELECTA",
    "brand": "Parade Protection",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 215000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/20059a7d-1e76-44bd-b70d-9e09c4ec0f05.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/20059a7d-1e76-44bd-b70d-9e09c4ec0f05.webp",
      "https://cdn.zochil.shop/17f064e0-0c26-46d9-ad00-fbaa1c2ec2a1.webp",
      "https://cdn.zochil.shop/77cfe30f-423f-4ede-8142-eec610a79bc5.webp",
      "https://cdn.zochil.shop/99d1c147-cb26-46db-aa22-0db8493fcd77.webp",
      "https://cdn.zochil.shop/d7593590-9dc0-4890-99d9-8bd7e9324a65.webp",
      "https://cdn.zochil.shop/df5931b6-5710-47bc-a7bf-32f2a41b4f70.webp"
    ],
    "shortDescription": "ELECTA 9824 Цахилгаан Тусгаарлагчтай Гутал Өндөр хүчдэлээс найдвартай хамгаална — Хөнгөн, халтиргаагүй, дээд зэргийн ажлын гутал. Цахилгаан автомашины засвар, батерей үйлдвэрлэл...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: Parade Protection",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-906102",
    "sku": "ELIGHT",
    "name": "Ажлын гутал ELIGHT",
    "brand": "Parade Protection",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 245000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/bb9ac4e1-648f-4f32-aa49-ebaa6eb68e41.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/bb9ac4e1-648f-4f32-aa49-ebaa6eb68e41.webp",
      "https://cdn.zochil.shop/f0e88dfe-ac0e-4f5e-bd53-1af0b2ec3214.webp",
      "https://cdn.zochil.shop/e2032428-c541-4c82-8463-6af184ca7135.webp",
      "https://cdn.zochil.shop/738b2abe-62ab-4c6f-995c-ae7dec1ed87e.webp",
      "https://cdn.zochil.shop/449a9259-f144-4c83-8c03-8f88c108211e.webp",
      "https://cdn.zochil.shop/ff00147c-dc4e-4e94-92da-be8a8bcb2bb0.webp"
    ],
    "shortDescription": "ELIGHT 1824 — Цахилгааны хамгаалалттай ажлын гутал Аюулгүй байдал, дээд зэргийн тухыг нэг дор. Цахилгаан автомашины засвар, далд шугам сүлжээ болон техникийн үйлчилгээний мэргэж...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: Parade Protection",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-906082",
    "sku": "TACTIC",
    "name": "Ажлын гутал TACTIC",
    "brand": "SAFETY JOGGER",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 159000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/56e3520f-9c8b-4e85-b31f-869af0a5ca4e.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/56e3520f-9c8b-4e85-b31f-869af0a5ca4e.jpg",
      "https://cdn.zochil.shop/96605dee-6f37-4368-aba8-54a7847ebda3.jpg",
      "https://cdn.zochil.shop/63b73111-e256-4485-979e-a5cfd59a760c.jpg",
      "https://cdn.zochil.shop/b78d02bc-5eba-4dcd-95f9-e35fcee2b929.jpg",
      "https://cdn.zochil.shop/62576069-7875-43eb-b8e3-c869f962323d.png",
      "https://cdn.zochil.shop/3da8474c-901c-4630-83e1-7b38cf37b0b1.png"
    ],
    "shortDescription": "Хамгийн хөнгөн, хамгийн бат бөх: Аюулгүй байдлыг дээд зэргээр хангах тактикийн гутал. Цэрэг, цагдаа, хамгаалалтын алба болон тусгай үүрэг гүйцэтгэгчдэд зориулсан Safety Jogger T...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-906069",
    "sku": "CONSTRUBOY MID",
    "name": "Ажлын гутал CONSTRUBOY MID",
    "brand": "SAFETY JOGGER",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 189000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/68b353b8-83a0-4d67-9059-5e295718391a.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/68b353b8-83a0-4d67-9059-5e295718391a.webp",
      "https://cdn.zochil.shop/166450df-8877-4b05-b36b-94762f51d68c.webp",
      "https://cdn.zochil.shop/977fda6e-c827-47f7-97e7-97b5ee7a362b.webp",
      "https://cdn.zochil.shop/24238f4a-04fe-42a9-b6f8-3b13015c47c3.webp",
      "https://cdn.zochil.shop/828b1eb1-217d-4870-889a-5db8d2840cb3.png",
      "https://cdn.zochil.shop/d161db41-882d-4dae-8328-6f84c489bf1a.png"
    ],
    "shortDescription": "Барилга, уул уурхайн хамгийн хүнд нөхцөлд зориулагдсан Safety Jogger брэндийн CONSTRUBOY EW S3 MID загвар нь тав тух, аюулгүй байдлыг төгс хослуулсан өргөн загвартай, цэвэр арьс...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-906060",
    "sku": "JACKMAN",
    "name": "Ажлын гутал JACKMAN",
    "brand": "SAFETY JOGGER",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 205000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/26841c49-c2fe-4138-847d-0fb1adb349b9.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/26841c49-c2fe-4138-847d-0fb1adb349b9.webp",
      "https://cdn.zochil.shop/9a62cec8-1b31-4f30-a1fb-dcfb126f2474.webp",
      "https://cdn.zochil.shop/2184306e-2578-4401-8cfd-75e25955b9a8.webp",
      "https://cdn.zochil.shop/ac5014db-beeb-4738-a307-c5318c2ff73e.webp",
      "https://cdn.zochil.shop/512bb687-3799-4256-84ec-cf53ef668b12.png",
      "https://cdn.zochil.shop/63578a5c-0ed8-4d27-b797-053eb0101781.png"
    ],
    "shortDescription": "Safety Jogger брэндийн Jackman ган хошуутай Челси ажлын гутал нь хөдөлмөр хамгааллын дээд зэргийн аюулгүй байдал, орчин үеийн загварлаг хэв маягийг төгс хослуулсан бөгөөд хүнд н...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-906053",
    "sku": "BESTBOY231",
    "name": "Ажлын гутал BESTBOY231",
    "brand": "SAFETY JOGGER",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 129000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/3e726b11-3a18-4316-9f21-c739a3ea0dfa.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/3e726b11-3a18-4316-9f21-c739a3ea0dfa.webp",
      "https://cdn.zochil.shop/78acc90a-103c-41ae-bf62-edafe3efdb74.webp",
      "https://cdn.zochil.shop/e4ebcf4a-73d0-4102-b522-8cd8be1ef146.webp",
      "https://cdn.zochil.shop/8234fa76-926c-4513-bc74-e825e8add130.webp",
      "https://cdn.zochil.shop/f3a1f9aa-4e3a-4224-9ef6-99a17b51807d.png",
      "https://cdn.zochil.shop/1c10ed7b-0118-4674-94b3-b76e553b225f.png"
    ],
    "shortDescription": "Safety Jogger бол барилга, автомашин, газрын тос, хийн үйлдвэрлэл зэрэг хүнд нөхцөлтэй салбаруудад зориулсан, хамгаалалт болон тав тухыг дээд зэргээр хангасан үйлдвэрлэлийн боло...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-906047",
    "sku": "Rowing",
    "name": "Ажлын гутал ROWING",
    "brand": "Parade Protection",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 155000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/4a4a3368-a280-4a56-8658-35f0daec5f75.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/4a4a3368-a280-4a56-8658-35f0daec5f75.webp",
      "https://cdn.zochil.shop/c070537c-c1d1-4b30-8b96-38fedf5b4c39.webp",
      "https://cdn.zochil.shop/c8ac72ac-6b87-4f81-b626-371320427f55.webp",
      "https://cdn.zochil.shop/d22f7a8c-f9c8-4b85-b6a7-ecd3bb9c2a42.webp",
      "https://cdn.zochil.shop/0e20e17e-8913-4082-9476-04da1f293e04.webp",
      "https://cdn.zochil.shop/cf180318-e872-44dd-bd39-6091199b8d8f.webp"
    ],
    "shortDescription": "Parade Protection брэндийн Rowing загвар нь жижиглэн худалдаа, логистик, үйлдвэрлэл болон засвар үйлчилгээний салбарынханд зориулсан, эрэгтэй эмэгтэй хэн ч өмсөх боломжтой хөнгө...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: Parade Protection",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-906038",
    "sku": "MAGO",
    "name": "Ажлын гутал MAGO",
    "brand": "SAFETY JOGGER",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 180000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/d384fdcf-8dc9-4278-b5a0-1c5988bce6ea.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/d384fdcf-8dc9-4278-b5a0-1c5988bce6ea.jpg",
      "https://cdn.zochil.shop/557f62bd-58b1-41f9-9558-c512985e7797.jpg",
      "https://cdn.zochil.shop/a658297b-b161-4561-aff1-a1f2649f667b.jpg",
      "https://cdn.zochil.shop/b9e95ee0-065a-48c7-80a5-ffcfdc14f57f.jpg",
      "https://cdn.zochil.shop/4db45410-6d00-481a-92cb-6fac4c90922a.png",
      "https://cdn.zochil.shop/a9a9b4ad-1802-49ea-8d99-0a4bfa3b1434.png"
    ],
    "shortDescription": "Safety Jogger Mago S3 Mid нь үйлдвэр, уул уурхай, барилгын хүнд нөхцөлд зориулагдсан, металл ороогүй, хөнгөн жинтэй хамгаалалтын гутал юм. Амьсгалдаг савхин гадаргуутай, тосонд...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-906021",
    "sku": "SELF",
    "name": "Ажлын гутал SELF",
    "brand": "Parade Protection",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 149000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/f78e2e07-431a-4484-a683-228a894defca.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/f78e2e07-431a-4484-a683-228a894defca.jpg",
      "https://cdn.zochil.shop/86187e22-b069-409d-8673-f3e519d889bd.jpg",
      "https://cdn.zochil.shop/64b24e97-66ac-43c3-a4bd-e6c408733421.jpg",
      "https://cdn.zochil.shop/649f7792-16d6-4ccd-b317-4e2847c74718.jpg",
      "https://cdn.zochil.shop/f800cf7b-9f4f-437f-8c74-e8ba3170557c.jpg",
      "https://cdn.zochil.shop/1a9825eb-335b-4441-853e-71ff6a5bd349.jpg"
    ],
    "shortDescription": "Parade брэндийн Self (Загвар 9897) нь эрүүл мэнд, хүнс, нийтийн хоолны салбарынханд зориулсан, өмсөхөд эвтэйхэн, хөнгөн, өргөн хэлбэртэй unisex ажлын гутал юм. Цэвэрлэхэд хялбар...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: Parade Protection",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-906018",
    "sku": "SELF",
    "name": "Ажлын гутал SELF",
    "brand": "Parade Protection",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 149000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/313a24ae-45e3-4a63-ac50-90938c788a62.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/313a24ae-45e3-4a63-ac50-90938c788a62.webp",
      "https://cdn.zochil.shop/2c2efd1d-186f-43b9-8974-90df63a11f1f.webp",
      "https://cdn.zochil.shop/71e452a8-6ba3-4120-8974-1029b334864d.webp",
      "https://cdn.zochil.shop/d3ea7f6c-c197-4608-a1ee-2fae27219a83.webp",
      "https://cdn.zochil.shop/17a13176-370c-4d89-9cde-0404683641bc.webp",
      "https://cdn.zochil.shop/61fcb6ac-a1ec-4202-816e-ce0f35334acc.webp"
    ],
    "shortDescription": "Parade брэндийн Self (Загвар 9897) нь эрүүл мэнд, хүнс, нийтийн хоолны салбарынханд зориулсан, өмсөхөд эвтэйхэн, хөнгөн, өргөн хэлбэртэй unisex ажлын гутал юм. Цэвэрлэхэд хялбар...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: Parade Protection",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-905988",
    "sku": "caldera s7s",
    "name": "Ажлын гутал Caldera s7s",
    "brand": "SAFETY JOGGER",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 336000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/0c2af9b9-42d5-46e6-8510-cabcfc6c06e3.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/0c2af9b9-42d5-46e6-8510-cabcfc6c06e3.webp",
      "https://cdn.zochil.shop/b8239e14-036d-4ea3-8977-db61faf7c35e.webp",
      "https://cdn.zochil.shop/5a1fa7f0-c414-4a5e-ac38-f2e0c6390ca1.webp",
      "https://cdn.zochil.shop/e094f70e-7a55-4826-855a-9b19e2554ed5.webp",
      "https://cdn.zochil.shop/a6f66270-c1e0-45e3-aad6-002c336a349e.png",
      "https://cdn.zochil.shop/1f59840e-8b07-497a-b2f0-466792273644.png"
    ],
    "shortDescription": "Safety Jogger CALDERA S7S нь уул уурхай, барилгын хүнд нөхцөлд зориулагдсан, усны хамгаалалттай арьсан ажлын гутал юм. Хөнгөн нано-карбон хошуу, металл ороогүй цооролтоос хамгаа...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-905984",
    "sku": "mayons3s",
    "name": "Ажлын гутал mayons3s",
    "brand": "SAFETY JOGGER",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 296000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/26c2004e-4d3f-4f86-94da-12642ea617d4.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/26c2004e-4d3f-4f86-94da-12642ea617d4.webp",
      "https://cdn.zochil.shop/798992bc-8c10-4c2c-a8b2-61e3a2f50cdf.webp",
      "https://cdn.zochil.shop/c4c980d9-fac0-4cc6-89bb-9ba7af678961.webp",
      "https://cdn.zochil.shop/c7632196-fabe-4469-a5f5-0dd605694992.webp",
      "https://cdn.zochil.shop/215bc2b3-93ba-41ed-b4ec-4dd9598e5bc8.png",
      "https://cdn.zochil.shop/5fe0ce82-2919-4a2e-bcc2-b998a2aa9f38.png"
    ],
    "shortDescription": "Safety Jogger MAYON S3S хамгаалалтын гутал нь хүнд нөхцөлд зориулагдсан, өндөр түвшний хамгаалалттай ажлын гутал юм. Үндсэн зориулалт: Барилга, уул уурхай, газрын тос, хийн салб...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-905982",
    "sku": "bestboot2",
    "name": "Ажлын гутал BESTBOOT2",
    "brand": "SAFETY JOGGER",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 189000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/b3f60052-2c98-4b2e-a746-3e96181bf89d.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/b3f60052-2c98-4b2e-a746-3e96181bf89d.webp",
      "https://cdn.zochil.shop/501062df-ea91-401e-bcd1-db1ba03db682.webp",
      "https://cdn.zochil.shop/97471e8c-bf69-4405-ae7b-7a0604c4c065.webp",
      "https://cdn.zochil.shop/fc92ab26-d756-4edf-b537-3797a00f4415.webp",
      "https://cdn.zochil.shop/3a0d37b7-8369-4f94-9810-1682e68cd000.png",
      "https://cdn.zochil.shop/44e603d7-48ab-47c0-8791-d5abc5891552.png"
    ],
    "shortDescription": "Safety Jogger BESTBOOT2 нь уул уурхай, барилга, химийн үйлдвэрлэл зэрэг хүнд нөхцөлд зориулагдсан, дулаан доторлогоотой, цэвэр арьсан ажлын гутал юм. Биеийн зөв галбирыг дэмжиж,...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-905950",
    "sku": "HERCULES",
    "name": "Ажлын гутал HERCULES",
    "brand": "SAFETY JOGGER",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 85000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/182a03f5-35d3-407b-ba8f-ae9c275b5513.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/182a03f5-35d3-407b-ba8f-ae9c275b5513.webp",
      "https://cdn.zochil.shop/94ebce20-588e-4872-a94d-b274c2bc350a.webp",
      "https://cdn.zochil.shop/f2a91fd9-a787-4109-b84c-eeb58300e6a2.webp",
      "https://cdn.zochil.shop/5c21f817-b1b8-485f-97fc-e99d455f2e57.webp",
      "https://cdn.zochil.shop/1e0ae2e2-100d-4ac6-99b8-6d52731760a1.png",
      "https://cdn.zochil.shop/5cdd096a-6113-443b-bf13-7a1a940c8cfb.png"
    ],
    "shortDescription": "Хүнд даацын, усны хамгаалалттай PVC материалаар хийгдсэн Safety Jogger Hercules S5 FO ажлын гутал нь барилга, уул уурхай, химийн үйлдвэрлэл зэрэг хүнд нөхцөлтэй орчинд зориулагд...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-905935",
    "sku": "ST6501",
    "name": "Стэнли Оттава Ажлын Хамгаалалттай Усны Гутал",
    "brand": "STANLEY",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 85000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/ec60a2dd-6413-4850-a128-61a141c527cd.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/ec60a2dd-6413-4850-a128-61a141c527cd.jpg",
      "https://cdn.zochil.shop/c21755dc-bc58-4efe-bcc2-50db97021cc9.jpg",
      "https://cdn.zochil.shop/b57af796-dd21-40a5-942a-f3c42ebfd4f5.jpg",
      "https://cdn.zochil.shop/d58239e6-2fad-426a-97f2-d4387ceab07c.jpg",
      "https://cdn.zochil.shop/9c3ff890-51e6-4e34-9b13-abcfba381552.jpg",
      "https://cdn.zochil.shop/f4dd4894-17fc-47a1-8f57-3bc3e70065bb.jpg"
    ],
    "shortDescription": "EN ISO 20345 S5 SRC аюулгүй байдлын олон улсын сертификаттай, хүнд нөхцөлд зориулсан ажлын усны гутал. Шавар, устай орчинд хөлийг бүрэн хуурай байлгах 100% усны хамгаалалттай. Д...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: STANLEY",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-905928",
    "sku": "ST6500 plus",
    "name": "Stanley ST6500 PLUS Усны хамгаалалттай аюулгүйн ажлын гутал",
    "brand": "STANLEY",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 85000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/7e6620d0-88a6-45ea-954d-7c51797078c2.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/7e6620d0-88a6-45ea-954d-7c51797078c2.jpg",
      "https://cdn.zochil.shop/45effaf1-128b-4188-8448-539dbb54e3ef.jpg"
    ],
    "shortDescription": "Stanley ST6500 PLUS нь хүнд үйлдвэрлэл, уул уурхай, барилга, зам тээвэр болон хөдөө аж ахуйн салбарын хамгийн хүнд, эрсдэлтэй орчинд ажиллагсдад зориулан тусгайлан бүтээгдсэн, м...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: STANLEY",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-905922",
    "sku": "B1",
    "name": "Толгойн бэхэлгээ / Нүүрэвчний суурь B1",
    "brand": "Blue Eagle",
    "series": "Нүүр хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 12000,
    "badge": "Нүүр",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/ecd7949c-e3a5-4c4a-b3c9-c52b1c097cc3.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/ecd7949c-e3a5-4c4a-b3c9-c52b1c097cc3.webp"
    ],
    "shortDescription": "Бүтээгдэхүүний нэр: Browguard (Толгойн бэхэлгээ / Нүүрэвчний суурь) Стандартууд: EN ISO 16321, ANSI Z87.1, AS/NZS1337.1, Z94.3 Материал: Цохилтын өндөр тэсвэртэй ABS пластик (Hi...",
    "specs": [
      "Ангилал: Нүүр хамгаалах хэрэгсэл",
      "Брэнд: Blue Eagle",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-905921",
    "sku": "B7",
    "name": "Толгойн бэхэлгээ / Нүүрэвчний суурь B7",
    "brand": "Blue Eagle",
    "series": "Нүүр хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 12000,
    "badge": "Нүүр",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/5e9dbf70-307a-40fb-b215-484a921150f4.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/5e9dbf70-307a-40fb-b215-484a921150f4.png",
      "https://cdn.zochil.shop/152da9a6-7fae-4554-a34e-b3419341c9fb.png",
      "https://cdn.zochil.shop/61549265-a06d-4a6f-8a6b-1ae928ce0495.webp",
      "https://cdn.zochil.shop/b22cd6ff-d96c-489c-817e-1abeca81941e.webp"
    ],
    "shortDescription": "Бүтээгдэхүүний нэр: Browguard (Толгойн бэхэлгээ / Нүүрэвчний суурь) Стандартууд: EN ISO 16321, ANSI Z87.1, AS/NZS1337.1, Z94.3 Материал: Цохилтын өндөр тэсвэртэй ABS пластик (Hi...",
    "specs": [
      "Ангилал: Нүүр хамгаалах хэрэгсэл",
      "Брэнд: Blue Eagle",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-905920",
    "sku": "FC48T",
    "name": "FC48T Нүүрний хамгаалалт (Нүүрэвч)",
    "brand": "Blue Eagle",
    "series": "Нүүр хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 20000,
    "badge": "Нүүр",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/526d3c31-5fbe-4bc0-9139-f9371c1e421e.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/526d3c31-5fbe-4bc0-9139-f9371c1e421e.webp",
      "https://cdn.zochil.shop/120148c6-3fdc-4af6-baf8-c92f65f6532c.webp"
    ],
    "shortDescription": "Бүтээгдэхүүний нэр: FC48T Face Shield Visor (Нүүрний хамгаалалт / Нүүрэвч) Стандартууд: EN ISO 16321, ANSI Z87.1, AS/NZS1337.1, Z94.3 Зузаан: 1.5 мм Хэмжээ: 8″ x 15½” (20 см x 3...",
    "specs": [
      "Ангилал: Нүүр хамгаалах хэрэгсэл",
      "Брэнд: Blue Eagle",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-905919",
    "sku": "FC48AF",
    "name": "FC48AF Нүүрний хамгаалалт (Нүүрэвч)",
    "brand": "Blue Eagle",
    "series": "Нүүр хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 111000,
    "badge": "Нүүр",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/0bbf4f99-e2b7-4840-9a32-c7500d19dd9c.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/0bbf4f99-e2b7-4840-9a32-c7500d19dd9c.webp",
      "https://cdn.zochil.shop/752d6e4e-af80-45dd-8e4b-20b274c66380.webp"
    ],
    "shortDescription": "Бүтээгдэхүүний нэр: FC48AF Нүүрний хамгаалалт (Нүүрэвч) Стандартууд: EN166, ANSI Z87.1 Зузаан: 1.0 мм Хэмжээ: 8″ x 15½” (20 см x 39 см) Материал: Целлюлоз ацетат (Cellulose Acet...",
    "specs": [
      "Ангилал: Нүүр хамгаалах хэрэгсэл",
      "Брэнд: Blue Eagle",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-905918",
    "sku": "FC48",
    "name": "нүүрний хаалт FC45",
    "brand": "Blue Eagle",
    "series": "Нүүр хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 18000,
    "badge": "Нүүр",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/face028b-eef1-4453-8e09-57fd8894efb9.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/face028b-eef1-4453-8e09-57fd8894efb9.webp",
      "https://cdn.zochil.shop/ad4b53e1-d61b-4965-bee0-129b75eedcce.webp"
    ],
    "shortDescription": "FC45 Нүүрний хамгаалалт (Visor) – Бүтээгдэхүүний мэдээлэл Бүтээгдэхүүний нэр (Product Name): FC45 Нүүрний хамгаалалтын халхавч / маск (FC45 Face Shield Visor) Стандартууд (Stand...",
    "specs": [
      "Ангилал: Нүүр хамгаалах хэрэгсэл",
      "Брэнд: Blue Eagle",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-905897",
    "sku": "FCA8",
    "name": "Цахилгаан нумнаас хамгаалах нүүрний хаалт FCA8",
    "brand": "Blue Eagle",
    "series": "Нүүр хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 450000,
    "badge": "Нүүр",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/3d71eaee-6451-487c-a169-adaf1066a70e.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/3d71eaee-6451-487c-a169-adaf1066a70e.png",
      "https://cdn.zochil.shop/0e542ffb-4518-4e24-921e-f827ccb2ffae.png",
      "https://cdn.zochil.shop/fc90960e-8ab4-41ef-9720-ea72872f80cf.png",
      "https://cdn.zochil.shop/12cc51af-813e-4e19-aae4-a7b3ab5ee312.png"
    ],
    "shortDescription": "Arc Flash цахилгаан нумнаас хамгаалалтын нүүрний бамбай Бүтээгдэхүүний нэр: FCA8 Arc Flash Face Shield (цахилгаан нумын дэлбэрэлтээс хамгаалах нүүрний бамбай) Стандартууд: ANSI...",
    "specs": [
      "Ангилал: Нүүр хамгаалах хэрэгсэл",
      "Брэнд: Blue Eagle",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-905515",
    "sku": "1100",
    "name": "Хамгаалалтын каск Quartz 1",
    "brand": "Delta Plus",
    "series": "Толгойн хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 45000,
    "badge": "Толгойн",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/ef7a241b-443f-4b17-802d-f951cfec33b1.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/ef7a241b-443f-4b17-802d-f951cfec33b1.png",
      "https://cdn.zochil.shop/b7216f9a-3e19-4f1f-9793-4ce1ee4d3ece.png"
    ],
    "shortDescription": "QUARTZ I Хамгаалалтын Дуулга: Delta Plus брэндийн QUARTZ I нь үйлдвэрлэл, барилга угсралт, зам тээвэр, хөдөө аж ахуйн салбарын мэргэжилтнүүдэд зориулсан, толгойн хэсгийг найдвар...",
    "specs": [
      "Ангилал: Толгойн хамгаалах хэрэгсэл",
      "Брэнд: Delta Plus",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904834",
    "sku": "1187",
    "name": "Хамгаалалтын Малгай MSA",
    "brand": "SAFETY MALL",
    "series": "Толгойн хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 45000,
    "badge": "Толгойн",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/d94445a1-4c31-4399-96ef-e5a5bb9aba75.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/d94445a1-4c31-4399-96ef-e5a5bb9aba75.jpg"
    ],
    "shortDescription": "MSA V-Gard® Гэрлийн суурьтай хамгаалалтын каск (Улбар шар)MSA V-Gard® хамгаалалтын каск нь үйлдвэрлэл, уул уурхайн хүнд нөхцөлд дээрээс унах цохилтоос найдвартай хамгаална. Цохи...",
    "specs": [
      "Ангилал: Толгойн хамгаалах хэрэгсэл",
      "Брэнд: SAFETY MALL",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904829",
    "sku": "1117",
    "name": "Хамгаалалтын каск Stanley",
    "brand": "STANLEY",
    "series": "Толгойн хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 45000,
    "badge": "Толгойн",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/2ef11fdc-a319-45b8-a0ed-eb84fe276814.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/2ef11fdc-a319-45b8-a0ed-eb84fe276814.jpg",
      "https://cdn.zochil.shop/64fe31fa-f6ff-4efd-98b3-7d46a45b43fb.jpg",
      "https://cdn.zochil.shop/6dc11361-e1f1-4430-b3e3-0fcd9946fcde.jpg",
      "https://cdn.zochil.shop/51dc661b-8689-4f48-b782-7036b3e1a819.jpg",
      "https://cdn.zochil.shop/0892f7bd-485e-49e3-a926-9b7912a5d3a5.jpg",
      "https://cdn.zochil.shop/1f369ea4-a6a7-489f-a118-2c759d9d113c.jpg"
    ],
    "shortDescription": "Stanley Агааржуулалттай Хамгаалалтын МалгайБарилга болон үйлдвэрлэлийн орчинд зориулагдсан Stanley хамгаалалтын малгай нь толгойг найдвартай хамгаална. Дээд хэсэгтээ агааржуулал...",
    "specs": [
      "Ангилал: Толгойн хамгаалах хэрэгсэл",
      "Брэнд: STANLEY",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904813",
    "sku": "YUKON",
    "name": "Ажлын гутал YUKON",
    "brand": "SAFETY JOGGER",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 149000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/ad5c5a87-73a3-43cb-8d25-ec10d1aef065.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/ad5c5a87-73a3-43cb-8d25-ec10d1aef065.jpg",
      "https://cdn.zochil.shop/0da9ecde-f033-4c3d-8969-37be7d516693.jpg",
      "https://cdn.zochil.shop/993ea0cd-4bc2-475f-bab8-5aefd88a9d69.jpg",
      "https://cdn.zochil.shop/c9bdfa32-cb19-4c49-bc07-1d9be7f666e5.jpg",
      "https://cdn.zochil.shop/a05be293-37af-4b3e-97c2-65fb483220fd.png",
      "https://cdn.zochil.shop/7715b195-6787-4912-8462-507f763e4c6c.png"
    ],
    "shortDescription": "Эдэлгээ даах, хөнгөн бөгөөд тухтай хамгаалалтын гутал. Yukonstar бол хөнгөн, загварлаг бөгөөд хөлд хамгийн тухтай байхаар бүтээгдсэн хамгаалалтын гутал юм. Агаар нэвтрүүлдэг мат...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904809",
    "sku": "1123",
    "name": "Хамгаалалтын каск Stanley",
    "brand": "STANLEY",
    "series": "Толгойн хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 45000,
    "badge": "Толгойн",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/38a9eb68-47e2-4481-ab3f-36df02461b6a.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/38a9eb68-47e2-4481-ab3f-36df02461b6a.jpg"
    ],
    "shortDescription": "Stanley Агааржуулалттай Хамгаалалтын МалгайБарилга болон үйлдвэрлэлийн орчинд зориулагдсан Stanley хамгаалалтын малгай нь толгойг найдвартай хамгаална. Дээд хэсэгтээ агааржуулал...",
    "specs": [
      "Ангилал: Толгойн хамгаалах хэрэгсэл",
      "Брэнд: STANLEY",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904807",
    "sku": "1188",
    "name": "Каск шар SAFETY JOGGER",
    "brand": "SAFETY JOGGER",
    "series": "Толгойн хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 45000,
    "badge": "Толгойн",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/fef1c6f1-a9a7-4f88-9155-fd39064dfd74.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/fef1c6f1-a9a7-4f88-9155-fd39064dfd74.webp"
    ],
    "shortDescription": "Safety Jogger брэндийн Ajusco агааржуулалттай хамгаалалтын малгай нь барилга, үйлдвэрийн салбарт зориулагдсан бат бөх малгай юм. Цохилтод тэсвэртэй их бие, агааржуулалтын суваг,...",
    "specs": [
      "Ангилал: Толгойн хамгаалах хэрэгсэл",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (5 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904780",
    "sku": "1601",
    "name": "Өндрийн бүс",
    "brand": "STANLEY",
    "series": "Өндрөөс хамгаалах хэрэгсэл",
    "categoryId": "hand-foot-fall",
    "priceMnt": 289000,
    "badge": "Өндрөөс",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/12682ef8-c063-4e1c-b421-09bed6483887.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/12682ef8-c063-4e1c-b421-09bed6483887.jpg"
    ],
    "shortDescription": "Stanley ST7103 Бүтэн Биеийн Хамгаалалтын Бүс Өндрийн ажлын аюулгүй байдлыг хангах зориулалттай Stanley ST7103 бүтэн биеийн хамгаалалтын бүс нь GB6095-2021 стандартын шаардлагыг...",
    "specs": [
      "Ангилал: Өндрөөс хамгаалах хэрэгсэл",
      "Брэнд: STANLEY",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904499",
    "sku": "1101",
    "name": "Хамгаалалтын каск Stanley",
    "brand": "STANLEY",
    "series": "Толгойн хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 45000,
    "badge": "Толгойн",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/370df9f3-3297-46e9-970f-a4addc220c41.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/370df9f3-3297-46e9-970f-a4addc220c41.jpg",
      "https://cdn.zochil.shop/976a4ca6-d5b9-415f-808c-49394e2bdabe.jpg",
      "https://cdn.zochil.shop/a9e37381-b193-441c-b333-0d7a2787f656.jpg",
      "https://cdn.zochil.shop/5f3b02da-7f4d-4e20-9566-5e7d51d285d6.jpg",
      "https://cdn.zochil.shop/70d39fd6-efc3-4086-93ed-aa76f75ab13f.jpg",
      "https://cdn.zochil.shop/d78d3811-35b3-4d25-b580-e7e20108be98.jpg"
    ],
    "shortDescription": "Stanley 1120 Агааржуулалттай Хамгаалалтын КаскStanley 1120 үйлдвэрлэлийн хамгаалалтын цувралын стандартын дагуу хийгдсэн, өндөр үзэгдэх орчинтой шар өнгийн хамгаалалтын каск. Ба...",
    "specs": [
      "Ангилал: Толгойн хамгаалах хэрэгсэл",
      "Брэнд: STANLEY",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904494",
    "sku": "1313",
    "name": "Касканд суурилуулдаг чихэвч",
    "brand": "SAFETY JOGGER",
    "series": "Сонсгол хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 41500,
    "badge": "Сонсгол",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/0f9032c2-d34e-4bdd-9023-2fe352d507c0.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/0f9032c2-d34e-4bdd-9023-2fe352d507c0.webp"
    ],
    "shortDescription": "ETOSHA II DETACHABLE (салдаг) чихэвч нь ажлын байрны олон төрлийн нөхцөлд үүсдэг дунд зэргийн түвшний үйлдвэрлэлийн дуу чимээнээс сонсголыг үр дүнтэй хамгаална. AJUSCO CHINSTRAP...",
    "specs": [
      "Ангилал: Сонсгол хамгаалах хэрэгсэл",
      "Брэнд: SAFETY JOGGER",
      "Захиалгаар нийлүүлнэ",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904488",
    "sku": "1122",
    "name": "Каск цагаан SAFETY JOGGER",
    "brand": "SAFETY JOGGER",
    "series": "Толгойн хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 45000,
    "badge": "Толгойн",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/13296464-fe80-4178-a2e2-b441f69060fb.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/13296464-fe80-4178-a2e2-b441f69060fb.webp",
      "https://cdn.zochil.shop/b3d6521d-34c5-4743-912e-3fff0217b409.webp",
      "https://cdn.zochil.shop/0659c1f0-e48f-445d-a08f-475d903e84b7.webp"
    ],
    "shortDescription": "AJUSCO CHINSTRAP аюулгүйн хамгаалалтын дуулга (каск) нь хөнгөн бөгөөд өндөр бат бөх хамгаалалтыг санал болгож байна. Энэхүү дуулга нь агааржуулалтын системтэй ABS гадна бүрхүүл,...",
    "specs": [
      "Ангилал: Толгойн хамгаалах хэрэгсэл",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904475",
    "sku": "1611-1",
    "name": "Неон цацруулагчтай мөрөвч",
    "brand": "SAFETY MALL",
    "series": "Хамгаалах хэрэгсэл",
    "categoryId": "hand-foot-fall",
    "priceMnt": 10000,
    "badge": "Хамгаалах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/81ccf1f0-c15c-4759-86d9-906d536d8391.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/81ccf1f0-c15c-4759-86d9-906d536d8391.webp"
    ],
    "shortDescription": "Хэмжээгээ тохируулдаг, торон материалтай аюулгүйн цацруулагч хантааз болон бүс | Замын хөдөлгөөний аюулгүй байдлын цацруулагчтай хантааз Түлхүүр үгсийн задаргаа (Таг хийхэд зори...",
    "specs": [
      "Ангилал: Хамгаалах хэрэгсэл",
      "Брэнд: SAFETY MALL",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904467",
    "sku": "1410",
    "name": "Шүүлтүүр хос STANLEY",
    "brand": "STANLEY",
    "series": "Амьсгал хамгаалах хэрэгсэл",
    "categoryId": "respiratory-welding",
    "priceMnt": 30000,
    "badge": "Амьсгал",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/cd87adec-d79c-45e0-90bd-e4874f3fd060.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/cd87adec-d79c-45e0-90bd-e4874f3fd060.jpg"
    ],
    "shortDescription": "Stanley ST23003 Органик уур/Хүчлийн хийн шүүлтүүр (2 ширхэгтэй) Энэхүү Stanley брэндийн 2 ширхэгтэй солигддог шүүлтүүрээр уушгиа хамгаалаарай. Хортой органик уур болон хүчлийн х...",
    "specs": [
      "Ангилал: Амьсгал хамгаалах хэрэгсэл",
      "Брэнд: STANLEY",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904465",
    "sku": "1402",
    "name": "Хагас маск STANLEY",
    "brand": "STANLEY",
    "series": "Амьсгал хамгаалах хэрэгсэл",
    "categoryId": "respiratory-welding",
    "priceMnt": 25000,
    "badge": "Амьсгал",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/7b4a7683-6fc5-4139-b5c8-7c0bd7cefe07.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/7b4a7683-6fc5-4139-b5c8-7c0bd7cefe07.jpg",
      "https://cdn.zochil.shop/f0f4c51c-4b15-41cb-bc3e-6cb6e6036414.jpg",
      "https://cdn.zochil.shop/b7d94f23-4fb9-4900-b997-90269d19b3df.jpg",
      "https://cdn.zochil.shop/65432699-c9da-4206-b76b-8a82ee8b1953.jpg",
      "https://cdn.zochil.shop/e9ff86ac-d08b-4068-9073-dda6cf3667b0.jpg",
      "https://cdn.zochil.shop/a45d3a19-706e-4ee4-af9c-1e834282f5ad.jpg"
    ],
    "shortDescription": "Stanley ST2210 Дахин ашиглагдах хагас маскStanley ST2210 хагас маск нь химийн хорт хий, уур сая, нарийн ширхэгт тоосжилтоос амьсгалын замыг найдвартай хамгаална. Олон удаа угааж...",
    "specs": [
      "Ангилал: Амьсгал хамгаалах хэрэгсэл",
      "Брэнд: STANLEY",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904461",
    "sku": "1419-1",
    "name": "Каскны доторх нүүрний нимгэн маск",
    "brand": "SAFETY MALL",
    "series": "Толгойн хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 10000,
    "badge": "Толгойн",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/ea808c1a-323d-4cfc-9e6f-5ab043c724dd.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/ea808c1a-323d-4cfc-9e6f-5ab043c724dd.jpg"
    ],
    "shortDescription": "Амны хэсэгтээ агаар нэвтрүүлдэг торон, мотоциклын балаклава маск | Эрэлт ихтэй, хямд үнэтэй | Эрэгтэй, эмэгтэй өдөр тутам болон спортод зориулсан захиалгат маск Түлхүүр үгсийн з...",
    "specs": [
      "Ангилал: Толгойн хамгаалах хэрэгсэл",
      "Брэнд: SAFETY MALL",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904445",
    "sku": "1523",
    "name": "Зүсэлтээс хамгаалах бээлий",
    "brand": "SAFETY MALL",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "hand-foot-fall",
    "priceMnt": 38000,
    "badge": "Гар",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/dbeac49c-1009-497f-aee9-7f058f287e64.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/dbeac49c-1009-497f-aee9-7f058f287e64.jpg",
      "https://cdn.zochil.shop/556f17bd-f505-427e-bc2b-a7edfd3ed753.jpg"
    ],
    "shortDescription": "Зүсэлтэд тэсвэртэй ажлын хамгаалалтын бээлий | Цохилт болон зүсэлтээс хамгаалсан, мэдрэгчтэй дэлгэц дэмждэг | Усан доорх загасчлал, серфинг болон хавч барихад зориулагдсан механ...",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: SAFETY MALL",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904438",
    "sku": "1218",
    "name": "Аюулгүйн нүдний шил STANLEY",
    "brand": "STANLEY",
    "series": "Нүд хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 13000,
    "badge": "Нүд",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/7ab8380b-357d-4fee-8975-9f14575ef0f8.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/7ab8380b-357d-4fee-8975-9f14575ef0f8.jpg",
      "https://cdn.zochil.shop/e051190f-3968-4831-bdb4-cab3bed7e9b1.jpg",
      "https://cdn.zochil.shop/ab5a8a85-c422-4e1d-921e-d77f196bc596.jpg",
      "https://cdn.zochil.shop/e5415a6f-8f1b-4bfc-a612-df203e46e639.jpg",
      "https://cdn.zochil.shop/de9e9259-5201-4bd1-a727-167500c1a66b.jpg"
    ],
    "shortDescription": "Stanley ST1820 Хамгаалалтын Шил (10 ширхэгтэй)Ажлын талбар болон засвар үйлчилгээний явцад нүдээ найдвартай хамгаалаарай. Stanley ST1820 загварын хамгаалалтын шил нь цохилтод тэ...",
    "specs": [
      "Ангилал: Нүд хамгаалах хэрэгсэл",
      "Брэнд: STANLEY",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904435",
    "sku": "1534",
    "name": "Ажлын барзгар бээлий",
    "brand": "SAFETY JOGGER",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "hand-foot-fall",
    "priceMnt": 6000,
    "badge": "Гар",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/88a99ad7-dc4a-46a4-93f9-07293ecdefc0.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/88a99ad7-dc4a-46a4-93f9-07293ecdefc0.webp"
    ],
    "shortDescription": "Safety Jogger брэндийн оёдолгүй CONSTRUCTO бээлий нь ерөнхий зориулалтын хэрэглээнд бүтээгдсэн. Хөвөн болон полиэстер холимог суурьтай бөгөөд алганы хэсэгтээ ногоон өнгийн латек...",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904432",
    "sku": "1307",
    "name": "Чихэвч STANLEY",
    "brand": "STANLEY",
    "series": "Сонсгол хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 35000,
    "badge": "Сонсгол",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/d58ab1b2-3aa7-425e-8ef6-577dcfcaa430.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/d58ab1b2-3aa7-425e-8ef6-577dcfcaa430.jpg",
      "https://cdn.zochil.shop/b3473198-97f8-408d-8582-29c5826f4259.jpg",
      "https://cdn.zochil.shop/2a5af38d-2b76-4e40-a098-f6d138ef3ff2.jpg"
    ],
    "shortDescription": "31 SNR: Сонсгол хамгаалах зориулалттай 31 децибелийн дохио-шуугианы харьцаагаар баталгаажсан. Тохируулж болно: Өөр өөр хэмжээтэй толгойд тохируулан босоо чиглэлд тохируулж болох...",
    "specs": [
      "Ангилал: Сонсгол хамгаалах хэрэгсэл",
      "Брэнд: STANLEY",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904431",
    "sku": "1535-1",
    "name": "Зүсэлтээс хамгаалах бээлий",
    "brand": "SAFETY JOGGER",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "hand-foot-fall",
    "priceMnt": 15000,
    "badge": "Гар",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/8fd02324-2e4f-4cc2-89f6-723438974e55.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/8fd02324-2e4f-4cc2-89f6-723438974e55.jpg"
    ],
    "shortDescription": "HPPE (Өндөр бат бөх полиэтилен) утас Алга болон хурууны хэсгээрээ PU (полиуретан) бүрхүүлтэй. Хөвөн даавуун суурьтай, агаар сайн нэвтрүүлдэг ар тал.",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904429",
    "sku": "1315",
    "name": "Чихэвч STANLEY",
    "brand": "STANLEY",
    "series": "Сонсгол хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 35000,
    "badge": "Сонсгол",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/ec80f7d5-dc01-4253-9e4d-b79b0d6dc784.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/ec80f7d5-dc01-4253-9e4d-b79b0d6dc784.jpg",
      "https://cdn.zochil.shop/1f733f5d-ede6-44cb-8afa-16bff235155a.jpg",
      "https://cdn.zochil.shop/984995a9-cf93-41a4-a1f6-1cfac74ee14e.jpg"
    ],
    "shortDescription": "Stanley ST1610 аюулгүйн чихэвч нь голчлон өндөр дуу чимээтэй үйлдвэрлэлийн орчин, барилгын талбай болон техникийн үзүүлэлтүүдэд зориулагдсан өндөр хүчин чадалтай идэвхгүй сонсго...",
    "specs": [
      "Ангилал: Сонсгол хамгаалах хэрэгсэл",
      "Брэнд: STANLEY",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904426",
    "sku": "1315-1",
    "name": "Каскны чихэвч",
    "brand": "STANLEY",
    "series": "Сонсгол хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 44000,
    "badge": "Сонсгол",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/d0a20c2d-251d-4c27-9694-39024699f570.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/d0a20c2d-251d-4c27-9694-39024699f570.jpg",
      "https://cdn.zochil.shop/eeff3433-2c61-4679-aec2-3c3f7af61e72.jpg",
      "https://cdn.zochil.shop/61c9f025-9666-4d01-a5a0-682afe747196.jpg",
      "https://cdn.zochil.shop/d9935160-30e9-480b-ac19-c573558159d7.jpg"
    ],
    "shortDescription": "Шар өнгийн жижиглэнгийн хайрцагтай Stanley дуулгатай чихэвч (ST1640 загвар). Чихэвч нь сонсголын хамгаалалтын 30 дБ SNR (Дохио-шуугианы харьцаа)-тай. Эдгээрийг үйлдвэрлэлийн бол...",
    "specs": [
      "Ангилал: Сонсгол хамгаалах хэрэгсэл",
      "Брэнд: STANLEY",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904424",
    "sku": "1897",
    "name": "Өвдөгний хамгаалалт",
    "brand": "SAFETY MALL",
    "series": "Хамгаалах хэрэгсэл",
    "categoryId": "hand-foot-fall",
    "priceMnt": 47000,
    "badge": "Хамгаалах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/8316813b-2f3e-4924-9035-0c3ce0c7b56c.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/8316813b-2f3e-4924-9035-0c3ce0c7b56c.jpg",
      "https://cdn.zochil.shop/00994cca-21c3-4b5e-985b-369ce93a260f.jpg",
      "https://cdn.zochil.shop/c6baf1db-cd17-403a-82a6-a930a4dee744.jpg"
    ],
    "shortDescription": "Minor customization: Бага зэргийн өөрчлөлт (Бэлэн загвар дээр лого тавих, өнгө солих зэрэг жижиг өөрчлөлт оруулах) Drawing-based customization: Зургийн дагуух захиалга (Харилцаг...",
    "specs": [
      "Ангилал: Хамгаалах хэрэгсэл",
      "Брэнд: SAFETY MALL",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904422",
    "sku": "1409",
    "name": "Филтэр KN95",
    "brand": "STANLEY",
    "series": "Амьсгал хамгаалах хэрэгсэл",
    "categoryId": "respiratory-welding",
    "priceMnt": 22000,
    "badge": "Амьсгал",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/70197f97-40a2-4002-bd86-74ba5f2667aa.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/70197f97-40a2-4002-bd86-74ba5f2667aa.jpg",
      "https://cdn.zochil.shop/69dd50ab-37d1-4226-8b4f-ea439ef8edfc.jpg"
    ],
    "shortDescription": "Энэхүү Stanley брэндийн (загвар: ST22117) солигддог шүүлтүүр нь KN95 (GB 2626-2019) стандартын дагуу агаарт байгаа тоос шороо, цавуулаг болон хоргүй нарийн ширхэгт бөөмсийг 95%-...",
    "specs": [
      "Ангилал: Амьсгал хамгаалах хэрэгсэл",
      "Брэнд: STANLEY",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904418",
    "sku": "1406",
    "name": "НЭГ УДААГИЙН МАСК-STANLEY",
    "brand": "STANLEY",
    "series": "Амьсгал хамгаалах хэрэгсэл",
    "categoryId": "respiratory-welding",
    "priceMnt": 25000,
    "badge": "Амьсгал",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/844fb863-d643-4dd7-b80d-f37239bc7adb.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/844fb863-d643-4dd7-b80d-f37239bc7adb.jpg",
      "https://cdn.zochil.shop/cb9bd6ad-174a-49c8-83ac-15757625f540.jpg",
      "https://cdn.zochil.shop/a4fd1168-e9a5-40d7-975c-053ff2e3ed42.jpg",
      "https://cdn.zochil.shop/468a52c6-d9c7-401d-b281-900076de34e1.jpg"
    ],
    "shortDescription": "Шүүлтүүртэй STANLEY ST2105 тоосны маск нь барилга, засвар үйлчилгээ, мод боловсруулах болон ахуйн ажлын явцад үүсэх тоос шороо, жижиг хэсгүүдээс амьсгалын замыг найдвартай хамга...",
    "specs": [
      "Ангилал: Амьсгал хамгаалах хэрэгсэл",
      "Брэнд: STANLEY",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904412",
    "sku": "1304",
    "name": "3M чихний бөглөөс",
    "brand": "3M",
    "series": "Сонсгол хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 160000,
    "badge": "Сонсгол",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/e494978b-59a3-42fe-8be2-ed3dd33ef8e0.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/e494978b-59a3-42fe-8be2-ed3dd33ef8e0.png",
      "https://cdn.zochil.shop/ef971be1-b0a6-4ef7-b295-df1fa7faa421.png"
    ],
    "shortDescription": "3M™ Foam Earplugs 1110 нь зөөлөн, харшил үүсгэдэггүй хөөсөн материалаар хийгдсэн, чихний сувгийн хэлбэрт хялбархан зохицдог нэг удаагийн утастай чихний бөглөө бөгөөд утасны тусл...",
    "specs": [
      "Ангилал: Сонсгол хамгаалах хэрэгсэл",
      "Брэнд: 3M",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904403",
    "sku": "SM-904403",
    "name": "Чичиргээний эсрэг механик бээлий",
    "brand": "Delta Plus",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "hand-foot-fall",
    "priceMnt": 40000,
    "badge": "Гар",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/51d020c3-5356-4fd0-824c-c28c7587875b.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/51d020c3-5356-4fd0-824c-c28c7587875b.png"
    ],
    "shortDescription": "Цохилт болон доргилтоос хамгаалах өндөр чадвартай тул хүнд нөхцөлийн ажилд нэн тохиромжтой, чичиргээний эсрэг механик бээлий.",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: Delta Plus",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904398",
    "sku": "1310",
    "name": "Arusha C Чихний бөглөөс утастай",
    "brand": "SAFETY JOGGER",
    "series": "Сонсгол хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 100000,
    "badge": "Сонсгол",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/5d5c3e96-b6ee-4631-a95b-6b5d459620f1.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/5d5c3e96-b6ee-4631-a95b-6b5d459620f1.webp"
    ],
    "shortDescription": "Safety Jogger Arusha уян утастай нэг удаагийн чихний бөөгнөрүүлэгч нь барилга, үйлдвэрлэл, авто засвар зэрэг өндөр шуугиантай орчинд сонсгол хамгаалах зориулалттай, удаан хэлбэр...",
    "specs": [
      "Ангилал: Сонсгол хамгаалах хэрэгсэл",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (200 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904394",
    "sku": "1316",
    "name": "Arusha Чихний бөглөөс",
    "brand": "SAFETY JOGGER",
    "series": "Сонсгол хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 100000,
    "badge": "Сонсгол",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/5e33d813-b6b7-449e-9f38-91c04c4de7f9.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/5e33d813-b6b7-449e-9f38-91c04c4de7f9.webp",
      "https://cdn.zochil.shop/89a9d330-70e6-480d-aac8-2aa0ca385f1f.webp"
    ],
    "shortDescription": "Safety Jogger Arusha нэг удаагийн чихний бөөгнөрүүлэгч нь барилга, үйлдвэрлэл, авто засвар зэрэг өндөр шуугиантай орчинд сонсгол хамгаалах зориулалттай, удаан хэлбэрт ордог поли...",
    "specs": [
      "Ангилал: Сонсгол хамгаалах хэрэгсэл",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (200 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904369",
    "sku": "AN209CD",
    "name": "Өндрийн бүс Noshock",
    "brand": "Delta Plus",
    "series": "Өндрөөс хамгаалах хэрэгсэл",
    "categoryId": "hand-foot-fall",
    "priceMnt": 85000,
    "badge": "Өндрөөс",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/1ec08fcd-4699-46e5-b3d4-63d02f15fbbd.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/1ec08fcd-4699-46e5-b3d4-63d02f15fbbd.png"
    ],
    "shortDescription": "Chemical Industry: Химийн аж үйлдвэр / Химийн үйлдвэрлэл Automotive: Автомашины салбар / Авто засвар, үйлчилгээ Petrochemical: Нефть химийн салбар",
    "specs": [
      "Ангилал: Өндрөөс хамгаалах хэрэгсэл",
      "Брэнд: Delta Plus",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904365",
    "sku": "M6300",
    "name": "Амьсгалын замын хамгаалалт",
    "brand": "Delta Plus",
    "series": "Амьсгал хамгаалах хэрэгсэл",
    "categoryId": "respiratory-welding",
    "priceMnt": 39000,
    "badge": "Амьсгал",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/0e3a4fef-7918-4c71-998e-332689149b9e.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/0e3a4fef-7918-4c71-998e-332689149b9e.png"
    ],
    "shortDescription": "Agriculture: Хөдөө аж ахуй Public Works: Нийтийн аж ахуй / Дэд бүтцийн ажил Building: Барилга / Барилга угсралт Finishing Works/Craftsmanship: Засал чимэглэлийн ажил / Нарийн ур...",
    "specs": [
      "Ангилал: Амьсгал хамгаалах хэрэгсэл",
      "Брэнд: Delta Plus",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904362",
    "sku": "M6000",
    "name": "Шүүлтүүр хос M6000",
    "brand": "Delta Plus",
    "series": "Амьсгал хамгаалах хэрэгсэл",
    "categoryId": "respiratory-welding",
    "priceMnt": 35000,
    "badge": "Амьсгал",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/f06dd7f1-9004-4e51-af96-846bef8f9f97.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/f06dd7f1-9004-4e51-af96-846bef8f9f97.png"
    ],
    "shortDescription": "Agriculture: Хөдөө аж ахуй Public Works: Нийтийн аж ахуй / Дэд бүтцийн ажил Building: Барилга / Барилга угсралт Light Industry: Хөнгөн үйлдвэр / Хөнгөн үйлдвэрлэл Maintenance: З...",
    "specs": [
      "Ангилал: Амьсгал хамгаалах хэрэгсэл",
      "Брэнд: Delta Plus",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904339",
    "sku": "1209-1",
    "name": "Нүдний шил Galeras smoke",
    "brand": "Delta Plus",
    "series": "Нүд хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 35000,
    "badge": "Нүд",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/af4c5d98-3e29-4b9a-9a80-50e25eae7a9b.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/af4c5d98-3e29-4b9a-9a80-50e25eae7a9b.png"
    ],
    "shortDescription": "Public Works: Нийтийн аж ахуй / Дэд бүтцийн ажил Building: Барилга угсралт / Барилга Finishing Works/Craftsmanship: Засал чимэглэлийн ажил / Гар урлал (Ур ухаан шаардсан ажил) F...",
    "specs": [
      "Ангилал: Нүд хамгаалах хэрэгсэл",
      "Брэнд: Delta Plus",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904338",
    "sku": "1897-2",
    "name": "Өвдгөвч/гагнуурын GEL EVA/",
    "brand": "SAFETY MALL",
    "series": "Гагнуурын хэрэгсэл",
    "categoryId": "respiratory-welding",
    "priceMnt": 50000,
    "badge": "Гагнуурын",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/45e212b5-e5da-4ee6-adda-386eb4fb3663.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/45e212b5-e5da-4ee6-adda-386eb4fb3663.png",
      "https://cdn.zochil.shop/f76c05d1-d756-4022-bf71-9c0aa818c801.png"
    ],
    "shortDescription": "Гурван давхар хөөсөн зөөлөвч: Барилгын ажлын үед дээд зэргийн тав тухыг хангаж, доргилтыг маш сайн шингээнэ. Өндөр бат бөх гадна бүрхүүл: Ажлын хүнд нөхцөлд элэгдэж гэмтэхээс на...",
    "specs": [
      "Ангилал: Гагнуурын хэрэгсэл",
      "Брэнд: SAFETY MALL",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904136",
    "sku": "1313",
    "name": "Чихэвч Etosha II D Касканд бэхэлдэг",
    "brand": "SAFETY JOGGER",
    "series": "Сонсгол хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 41500,
    "badge": "Сонсгол",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/eeae4f99-6dbb-4e78-92fb-3b9aabd2ac34.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/eeae4f99-6dbb-4e78-92fb-3b9aabd2ac34.jpg"
    ],
    "shortDescription": "Safety Jogger Etosha II каскны чихэвч нь ажлын талбарын өндөр шуугианаас сонсголыг найдвартай хамгаалах зориулалттай бөгөөд EN 352-3 олон улсын стандартын дагуу 28дБ хүртэлх дуу...",
    "specs": [
      "Ангилал: Сонсгол хамгаалах хэрэгсэл",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904126",
    "sku": "1312",
    "name": "Чихэвч Safety Jogger",
    "brand": "SAFETY JOGGER",
    "series": "Сонсгол хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 35000,
    "badge": "Сонсгол",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/83368733-7329-4ad8-b3bb-da70ce537309.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/83368733-7329-4ad8-b3bb-da70ce537309.png",
      "https://ai-image.zochil.dev/11782/8217877351714_19c46e5c-2812-4ce0-b238-a666132a436e.png"
    ],
    "shortDescription": "Safety Jogger Etosha II нь үйлдвэрлэлийн дундаж түвшний болон үе үе чангарах дуу чимээнээс чихийг найдвартай хамгаалах хөнгөн жинтэй, авсаархан чихэвч юм. Чимээ бууруулалт (SNR)...",
    "specs": [
      "Ангилал: Сонсгол хамгаалах хэрэгсэл",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904109",
    "sku": "ST2300",
    "name": "FULL FACEPIECE RESPIRATOR ST2300 STANLEY",
    "brand": "STANLEY",
    "series": "Амьсгал хамгаалах хэрэгсэл",
    "categoryId": "respiratory-welding",
    "priceMnt": 275000,
    "badge": "Амьсгал",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/a6df3b07-82cd-4310-a0dc-2a22e20eace7.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/a6df3b07-82cd-4310-a0dc-2a22e20eace7.jpg",
      "https://cdn.zochil.shop/48c6042c-2492-41eb-b542-094959f2be05.jpg",
      "https://cdn.zochil.shop/337bf5d3-b3f2-49c5-b092-8e50791ed7ca.jpg",
      "https://cdn.zochil.shop/d0c6d6e5-5e09-48c2-9f49-a9960edea02d.jpg",
      "https://cdn.zochil.shop/36188071-8e8f-4919-a802-67aefcd8ca4b.jpg"
    ],
    "shortDescription": "Мэргэжлийн түвшний STANLEY ST2300 бүтэн нүүрний хамгаалалттай амьсгалын баг нь үйлдвэрлэл, барилга, химийн хортой орчинд нүүр болон амьсгалын замыг хорт хий, утаа, тоос шороо, х...",
    "specs": [
      "Ангилал: Амьсгал хамгаалах хэрэгсэл",
      "Брэнд: STANLEY",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904107",
    "sku": "1418",
    "name": "Particulate Filter N95",
    "brand": "3M",
    "series": "Амьсгал хамгаалах хэрэгсэл",
    "categoryId": "respiratory-welding",
    "priceMnt": 45000,
    "badge": "Амьсгал",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/95ea5a92-9c5f-495a-9e6f-f2558a04d76c.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/95ea5a92-9c5f-495a-9e6f-f2558a04d76c.png"
    ],
    "shortDescription": "3M 5N11 (N95) шүүлтүүр нь тос агуулаагүй хатуу болон шингэн тоосонцроос 95%-иас багагүй найдвартай хамгаалалт үзүүлнэ (NIOSH 42 CFR 84 стандартын гэрчилгээтэй). Будаг шүрших, га...",
    "specs": [
      "Ангилал: Амьсгал хамгаалах хэрэгсэл",
      "Брэнд: 3M",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904105",
    "sku": "1308",
    "name": "Чихэвч 3М Earmuff optime 98",
    "brand": "3M",
    "series": "Сонсгол хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 33000,
    "badge": "Сонсгол",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/4df5c7b1-0d64-4ecf-b9b1-357eb5c4d0ac.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/4df5c7b1-0d64-4ecf-b9b1-357eb5c4d0ac.png",
      "https://cdn.zochil.shop/0f988a61-b491-4a8b-b3cf-79f73c49ba1e.png"
    ],
    "shortDescription": "3M™ PELTOR™ Optime™ 98 (H9A) чихэвч нь үйлдвэрлэл, барилга угсралт, засвар үйлчилгээний явцад дунд болон өндөр түвшний чимээ шуугианаас (NRR 24 дБ) найдвартай хамгаалах зориулал...",
    "specs": [
      "Ангилал: Сонсгол хамгаалах хэрэгсэл",
      "Брэнд: 3M",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904104",
    "sku": "1414",
    "name": "Full Facepiece Respirator 3M 6800",
    "brand": "3M",
    "series": "Амьсгал хамгаалах хэрэгсэл",
    "categoryId": "respiratory-welding",
    "priceMnt": 269000,
    "badge": "Амьсгал",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/aa1ff1bc-d6e2-406f-8c3e-4469a8f3f9ba.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/aa1ff1bc-d6e2-406f-8c3e-4469a8f3f9ba.png"
    ],
    "shortDescription": "3M™ 6900 (дунд хэмжээтэй) нь амьсгалын зам болон нүдийг найдвартай хамгаалах хөнгөн жинтэй бүтэн нүүрний маск юм. Зөөлөн силикон битүүмжлэл, харах орчин өргөн, цохилтод тэсвэртэ...",
    "specs": [
      "Ангилал: Амьсгал хамгаалах хэрэгсэл",
      "Брэнд: 3M",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904054",
    "sku": "ST22101",
    "name": "Органик уур шүүгч",
    "brand": "STANLEY",
    "series": "Амьсгал хамгаалах хэрэгсэл",
    "categoryId": "respiratory-welding",
    "priceMnt": 10000,
    "badge": "Амьсгал",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/8ad46875-f864-4109-a59a-ca0f497be8e0.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/8ad46875-f864-4109-a59a-ca0f497be8e0.jpg"
    ],
    "shortDescription": "Харагдах орчин болон тэнцвэрийг сайжруулсан, хойш налуу, овор багатай загвар Хөнгөн жинтэй бөгөөд амьсгалахад саад багатай Дөрвний нэг (1/4) эргүүлээд л хурдан бөгөөд хялбар суу...",
    "specs": [
      "Ангилал: Амьсгал хамгаалах хэрэгсэл",
      "Брэнд: STANLEY",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904048",
    "sku": "ST2200",
    "name": "Хагас нүүрний амьсгалын баг",
    "brand": "STANLEY",
    "series": "Амьсгал хамгаалах хэрэгсэл",
    "categoryId": "respiratory-welding",
    "priceMnt": 35000,
    "badge": "Амьсгал",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/3f350f73-81c7-4198-ac2c-549ef9d61a02.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/3f350f73-81c7-4198-ac2c-549ef9d61a02.jpg",
      "https://cdn.zochil.shop/c92ff233-4ce7-49c6-b6b4-7c3e89ae165f.jpg",
      "https://cdn.zochil.shop/471b1255-7746-4420-af4c-2196629f094e.jpg"
    ],
    "shortDescription": "Химийн бодист тэсвэртэй хамгаалалтын комбинезон нь өргөн хүрээний органик бус химийн болон биологийн аюулаас 3-B, 4, 5 болон 6-р төрлийн хаалт болох хамгаалалтыг үзүүлэхийн зэрэ...",
    "specs": [
      "Ангилал: Амьсгал хамгаалах хэрэгсэл",
      "Брэнд: STANLEY",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-904040",
    "sku": "ST23003",
    "name": "Органик уур,хүчиллэг хийн шүүгч",
    "brand": "STANLEY",
    "series": "Амьсгал хамгаалах хэрэгсэл",
    "categoryId": "respiratory-welding",
    "priceMnt": 30000,
    "badge": "Амьсгал",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/da328384-9004-4d89-8780-c738b5ad8afa.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/da328384-9004-4d89-8780-c738b5ad8afa.jpg"
    ],
    "shortDescription": "Харагдах орчин, тэнцвэрийг сайжруулах зориулалттай, хойш налуу, намхан загвартай Хөнгөн жинтэй бөгөөд амьсгалахад саад багатай Хурдан бөгөөд хялбар суурилуулахын тулд дөрвний нэ...",
    "specs": [
      "Ангилал: Амьсгал хамгаалах хэрэгсэл",
      "Брэнд: STANLEY",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-903972",
    "sku": "ST 5950",
    "name": "Доргионы эсрэг ажлын бээлий",
    "brand": "STANLEY",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "hand-foot-fall",
    "priceMnt": 35000,
    "badge": "Гар",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/8a2993ec-10ae-4c3a-b0f0-fe279e9beb48.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/8a2993ec-10ae-4c3a-b0f0-fe279e9beb48.jpg",
      "https://cdn.zochil.shop/4d4ac5a9-fe73-4552-80fe-025a48384ed1.jpg",
      "https://cdn.zochil.shop/fd563368-9f6d-4bd5-9368-a1a0e16b7e63.jpg"
    ],
    "shortDescription": "ST5950 Доргионы эсрэг ажлын бээлий Агаар сайн нэвтрүүлдэг, хөлс сордог, цахилгаанждаггүй чанартай микрофибр материалтай. Гол онцлогууд: Давхар доргио сааруулагч: Ар талын EVA зө...",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: STANLEY",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-903950",
    "sku": "ST 1640",
    "name": "Хамгаалтын касканд суурьлуулдаг Stanley",
    "brand": "STANLEY",
    "series": "Сонсгол хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 41500,
    "badge": "Сонсгол",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/24568097-2f3a-4be2-9418-91a3930842b4.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/24568097-2f3a-4be2-9418-91a3930842b4.jpg",
      "https://cdn.zochil.shop/118c24d4-6357-4496-a629-54545bbb6d83.jpg",
      "https://cdn.zochil.shop/218db564-aeba-4276-8069-655d7b89e8aa.jpg",
      "https://cdn.zochil.shop/37d99717-2554-4d85-afd3-02c9e1211e3b.jpg",
      "https://cdn.zochil.shop/5329cbd9-fba5-4be9-bc1a-a20d859a51fe.jpg",
      "https://cdn.zochil.shop/4babfab9-d54c-464c-a8c6-4d00eb829fd1.jpg"
    ],
    "shortDescription": "шуугианаас хамгаалах салдаг чихэвч Stanley салдаг чихэвч нь ажлын байрны төрөл бүрийн орчинд үүсдэг үйлдвэрлэлийн дунд зэргийн шуугианаас сонсголыг үр дүнтэй хамгаална. AJUSCO C...",
    "specs": [
      "Ангилал: Сонсгол хамгаалах хэрэгсэл",
      "Брэнд: STANLEY",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-903925",
    "sku": "861000",
    "name": "Ажлын гутал ULTIMA",
    "brand": "SAFETY JOGGER",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 345000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/85938f05-95d5-408a-8678-4fe260dd75f6.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/85938f05-95d5-408a-8678-4fe260dd75f6.jpg",
      "https://cdn.zochil.shop/e99251b8-d660-47a7-a5fe-a48e997907c0.jpg",
      "https://cdn.zochil.shop/b7194374-e6cb-4efe-9345-d9a7bc2f079d.jpg",
      "https://cdn.zochil.shop/4d1260bc-bd34-4d83-becb-8758c079990a.jpg",
      "https://cdn.zochil.shop/8104d4be-233c-41dd-a793-d239bc60850d.png",
      "https://cdn.zochil.shop/2e57f087-59e4-4022-a09a-c1b6d09767c9.png"
    ],
    "shortDescription": "ULTIMA Хагас түрийтэй, хүнд нөхцөлийн гутал Уул уурхай, барилга болон хүнд үйлдвэрлэлийн салбарт зориулагдсан дээд зэрэглэлийн хөдөлмөр хамгааллын загвар. Гол үзүүлэлтүүд: S3 ст...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-903922",
    "sku": "012317",
    "name": "Ажлын гутал CARACAS",
    "brand": "SAFETY JOGGER",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 160000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/d2cb6bce-8eea-4845-88f5-418d0bae85df.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/d2cb6bce-8eea-4845-88f5-418d0bae85df.jpg",
      "https://cdn.zochil.shop/0c5c8a44-ecea-42bd-892e-7309d0e1b1e1.jpg",
      "https://cdn.zochil.shop/82f20d94-ce97-4775-bf68-20f9d1b2465f.jpg",
      "https://cdn.zochil.shop/2e532329-8ad8-4eba-903a-2a1c752245ad.jpg",
      "https://cdn.zochil.shop/79c3d553-f7bb-4053-a26d-d01471cea8ec.png",
      "https://cdn.zochil.shop/fd8f17ef-1ce2-48ad-85e8-9b95c94c22ef.png"
    ],
    "shortDescription": "Шууд өмсдөг, хөнгөн алхалтын гутал Сунадаг үдээстэй тул үдээс тайлагдах зовлонгүй, өмсөж тайлахад маш хялбар загвар. Үндсэн шинж: Усны бүрэн хамгаалалттай бөгөөд агаар сайн сэлг...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-903885",
    "sku": "012309",
    "name": "Ажлын гутал MANU",
    "brand": "SAFETY JOGGER",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 169000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/7b8f5f2d-8339-44be-8cb8-2f2afcaeaee0.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/7b8f5f2d-8339-44be-8cb8-2f2afcaeaee0.jpg",
      "https://cdn.zochil.shop/ec61bc68-3e11-4a2b-a6a6-13c9cc8a1a3d.jpg",
      "https://cdn.zochil.shop/23b7f65d-ad12-47a6-ad33-7625006d3912.jpg",
      "https://cdn.zochil.shop/2e269fed-8617-4cd6-b86d-23cacb7f8651.jpg",
      "https://cdn.zochil.shop/0000e7c7-0bd8-4f45-a740-5f859701474f.png",
      "https://cdn.zochil.shop/604833db-f288-411c-bb2a-6e3c2f54997e.png"
    ],
    "shortDescription": "Усны хамгаалалттай, хөнгөн алхалтын пүүз Хамгийн холын алхалтад ч хөлийг хуурай, дээд зэргээр тухтай байлгах загвар. Үндсэн шинж: Ус нэвтрэхгүй, агаар сайн сэлгэнэ, хэт хөнгөн....",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-903781",
    "sku": "012334",
    "name": "Ажлын гутал NAPO",
    "brand": "SAFETY JOGGER",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 160000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/8b1822ee-137f-4160-850e-f034844f33f6.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/8b1822ee-137f-4160-850e-f034844f33f6.jpg",
      "https://cdn.zochil.shop/bfeb038d-62fc-41a2-a34d-c58ca45dc095.jpg",
      "https://cdn.zochil.shop/fd477780-4aa9-40ef-a976-c5aa2f289a69.png",
      "https://cdn.zochil.shop/3b01d10e-1168-4258-94cf-5b92f53538e7.png"
    ],
    "shortDescription": "Спорт загварын алхалтын пүүз Ямар ч төрлийн зам, гадаргуу дээр алхахад зориулагдсан тав тухтай загвар. Tiger Grip технологи: Улны зууралт дээд зэргээр сайжирсан (хальтирахгүй)....",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-903712",
    "sku": "011355",
    "name": "Ажлын гутал ALTAR S3 HIGH",
    "brand": "SAFETY JOGGER",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 315000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/61e2cbd6-e824-4247-8852-901f6606c2a3.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/61e2cbd6-e824-4247-8852-901f6606c2a3.jpg",
      "https://cdn.zochil.shop/1d1e93a9-4e89-4536-b970-3273951f2a16.jpg",
      "https://cdn.zochil.shop/573612ba-ae93-49e1-a866-020725a9d674.jpg",
      "https://cdn.zochil.shop/6bd5d9c8-c79c-4e0e-8883-da7c1df45f08.jpg",
      "https://cdn.zochil.shop/ebea63ef-a3cf-4903-80d4-7770024bd738.png",
      "https://cdn.zochil.shop/8e4ab084-e89c-469d-849a-e7b4a68c3be1.png"
    ],
    "shortDescription": "ALTAR S3 HIGH Композит хуруувчтай хөдөлмөр хамгааллын гутал Өмсөж тайлахад хялбар хажуугийн цахилгаантай, олон зориулалтын өндөр түрийтэй арьсан гутал. Гол үзүүлэлтүүд: S3 станд...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-903698",
    "sku": "011154",
    "name": "Ажлын гутал X430-EH",
    "brand": "SAFETY JOGGER",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 221000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/713085c7-c644-4533-865c-00d96bfc1c0f.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/713085c7-c644-4533-865c-00d96bfc1c0f.jpg",
      "https://cdn.zochil.shop/4acddbd5-af77-4edb-aefc-814f42e86a50.jpg",
      "https://cdn.zochil.shop/1e5a3886-059c-43e1-a23f-53cca4a17161.jpg",
      "https://cdn.zochil.shop/48b49d72-19b6-4d2c-be76-72acc58b0315.jpg",
      "https://cdn.zochil.shop/1d922665-a0d2-4061-a12d-5294f3e1e09f.png",
      "https://cdn.zochil.shop/81e9f31f-0493-41f8-9aa8-32375984e38d.png"
    ],
    "shortDescription": "X430EH Өндөр түрийтэй хөдөлмөр хамгааллын гутал Цахилгааны эрсдэлтэй болон цаг уурын хүнд нөхцөлд ажилладаг хүмүүст зориулагдсан ус болон цахилгааны бүрэн хамгаалалттай загвар....",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-903601",
    "sku": "7844",
    "name": "Ажлын гутал Runnor 7844",
    "brand": "Parade Protection",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 149000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/ea3d865a-a061-4032-9b77-59105b3d720d.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/ea3d865a-a061-4032-9b77-59105b3d720d.webp",
      "https://cdn.zochil.shop/927ffb9a-426e-4647-8593-e34659c969e1.webp",
      "https://cdn.zochil.shop/4ec458df-a72c-4a89-b3d9-eb5f0949ea2d.webp",
      "https://cdn.zochil.shop/e94a1d42-c5af-4aad-876a-69bd9c30668d.webp",
      "https://cdn.zochil.shop/0367567e-46cd-48f8-ae54-0633811f1b50.webp",
      "https://cdn.zochil.shop/495b08e1-7648-48c1-9a9b-ff1112880699.png"
    ],
    "shortDescription": "Runnor (богино) болон Rangor (өндөр түрийтэй) хөдөлмөр хамгааллын гуталӨдөржин зогсож, хөдөлж ажилладаг хүмүүст зориулагдсан S1P стандартын хөнгөн, агаар маш сайн нэвтрүүлдэг гу...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: Parade Protection",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-903118",
    "sku": "1844",
    "name": "Ажлын гутал Rodger 1844",
    "brand": "Parade Protection",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 189000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/d255a41d-c4e9-4492-b498-38ab4f36b7d9.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/d255a41d-c4e9-4492-b498-38ab4f36b7d9.png",
      "https://cdn.zochil.shop/16886963-fc07-460a-8151-884beb6c20a7.webp",
      "https://cdn.zochil.shop/c02e57a7-765c-4ec2-abb4-62e6223e49d4.png",
      "https://cdn.zochil.shop/8bb6d403-901a-4d92-a0b4-d7d15e29e8d4.png",
      "https://cdn.zochil.shop/a34df823-7641-45b4-967c-8fbef317a086.png",
      "https://cdn.zochil.shop/d2a1cb87-a814-4886-b926-c50437c9965f.png"
    ],
    "shortDescription": "Parade Rodger (S3S) — Усны хамгаалалттай, тав тухтай өндөр түрийт ажлын гутал Parade брэндийн Racing цувралын энэхүү загвар нь гадаа болон дотор, тэгш бус, хальтаргаатай гадарга...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: Parade Protection",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-903103",
    "sku": "7802",
    "name": "Ажлын гутал Slalum",
    "brand": "Parade Protection",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 229000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/c1570ad2-3b72-4c46-9fb1-440033b7ded8.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/c1570ad2-3b72-4c46-9fb1-440033b7ded8.jpg",
      "https://cdn.zochil.shop/53ea9a99-1392-49da-8082-2b3c651b3ba8.jpg",
      "https://cdn.zochil.shop/4a9ce625-e2be-433c-8421-d4046316e61d.jpg",
      "https://cdn.zochil.shop/d2da996b-1748-4054-8a12-307cf93ad584.jpg",
      "https://cdn.zochil.shop/eab6719d-897c-4602-b41e-2e45614673e9.jpg",
      "https://cdn.zochil.shop/77e076f4-9953-4d3d-8072-5f46a07389b7.jpg"
    ],
    "shortDescription": "Parade Salum (S1P) — Хэт уян хатан, хөнгөн хөдөлмөрийн пүүз Гүйлтийн гуталнаас санаа авсан энэхүү загвар нь тав тух, орчин үеийн хэв маяг, дээд зэргийн хамгаалалтыг нэг дор шийд...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: Parade Protection",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-902685",
    "sku": "NIOSH N95",
    "name": "NIOSH N95 Тоосноос хамгаалах респиратор маск",
    "brand": "BENEHAL",
    "series": "Амьсгал хамгаалах хэрэгсэл",
    "categoryId": "respiratory-welding",
    "priceMnt": 22000,
    "badge": "Амьсгал",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/7217e4b3-b480-4051-9c26-90859626ea49.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/7217e4b3-b480-4051-9c26-90859626ea49.png",
      "https://cdn.zochil.shop/381891ad-ee64-4bb7-9c09-403fdc14a5cf.jpg",
      "https://cdn.zochil.shop/c7c2a312-4c92-45ff-83a7-dcca944727ed.jpg",
      "https://cdn.zochil.shop/ebfc5836-ef3e-495f-8920-dbbecd1f5e0b.jpg",
      "https://cdn.zochil.shop/e1bbeeb7-94a0-4f6b-8a5f-166879a53d34.jpg"
    ],
    "shortDescription": "АНУ-ын Хөдөлмөрийн аюулгүй байдал, эрүүл ахуйн үндэсний хүрээлэнгийн (NIOSH) N95 стандартаар албан ёсоор баталгаажсан, агаарт дэгдэх нарийн ширхэгт тоос, тоосонцроос амьсгалын з...",
    "specs": [
      "Ангилал: Амьсгал хамгаалах хэрэгсэл",
      "Брэнд: BENEHAL",
      "Үлдэгдэл: Бэлэн (10000 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-902602",
    "sku": "306",
    "name": "Хөх борооны цув",
    "brand": "Delta Plus",
    "series": "Бусад хослол",
    "categoryId": "workwear",
    "priceMnt": 55000,
    "badge": "Бусад",
    "featured": false,
    "imageUrl": "https://ai-image.zochil.dev/11782/8218077013164_684b4bd8-c0af-4f81-a319-1fb598375e5e.png",
    "galleryUrls": [
      "https://ai-image.zochil.dev/11782/8218077013164_684b4bd8-c0af-4f81-a319-1fb598375e5e.png"
    ],
    "shortDescription": "Хөх өнгийн ус нэвтрүүлдэггүй борооны цув. Материал: полиэстер даавуун дээр PU/ПВХ ус хамгаалалтын бүрээс; Өнгө:Хөх Цацруулагчтай Загвар: малгайтай (утас татагч), урд талын хавчи...",
    "specs": [
      "Ангилал: Бусад хослол",
      "Брэнд: Delta Plus",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-902594",
    "sku": "011664",
    "name": "SAREK Битүү нүдний шил Safety Jogger",
    "brand": "SAFETY JOGGER",
    "series": "Нүд хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 25000,
    "badge": "Нүд",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/4432789f-a29d-4e30-b0ed-34e2fb35103a.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/4432789f-a29d-4e30-b0ed-34e2fb35103a.jpg",
      "https://cdn.zochil.shop/04889045-fedf-4f01-846a-98d238d4ea53.png"
    ],
    "shortDescription": "Зүүхэд тухтай хамгаалалтын битүү нүдний шил (Goggles) Нүдийг тал бүрээс нь бүрэн хамгаалах зориулалттай, зүүхэд тухтай битүү нүдний шил. Линзийг тойрсон хамгаалалтын битүүмж жий...",
    "specs": [
      "Ангилал: Нүд хамгаалах хэрэгсэл",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-902593",
    "sku": "011666",
    "name": "TSAVO Safety Glasses — Safety Jogger",
    "brand": "SAFETY JOGGER",
    "series": "Нүд хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 25000,
    "badge": "Нүд",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/568a6085-09ed-4e93-b5e0-5fdb91ce2528.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/568a6085-09ed-4e93-b5e0-5fdb91ce2528.jpg",
      "https://cdn.zochil.shop/0b866b29-44f7-41d6-acce-fd3d222ce151.png",
      "https://cdn.zochil.shop/ae5834ea-a75c-47c5-8abc-b6da79a59e78.jpg"
    ],
    "shortDescription": "TSAVO хамгаалалтын нүдний шил Салдаг хөөсөн жийргэвчтэй хамгаалалтын нүдний шил Илүү хүнд, шаардлага өндөртэй нөхцөлд ашиглахад зориулагдсан, бат бөх хэрнээ зүүхэд тухтай хамгаа...",
    "specs": [
      "Ангилал: Нүд хамгаалах хэрэгсэл",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-902591",
    "sku": "013491",
    "name": "PALO Аюулгүйн нүдний шил (хар-шар)",
    "brand": "SAFETY JOGGER",
    "series": "Нүд хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 25000,
    "badge": "Нүд",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/551e0483-ddd0-4b27-8ac1-eae29acd7e30.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/551e0483-ddd0-4b27-8ac1-eae29acd7e30.jpg",
      "https://cdn.zochil.shop/365ac3ce-7bba-4c38-bc00-1a238fa4d899.png",
      "https://cdn.zochil.shop/9cda7331-b1ab-4c74-8e18-b2dbfe8846e8.png",
      "https://cdn.zochil.shop/dd6bacbb-878d-4d5f-a0cf-da0aea9ff18e.jpg"
    ],
    "shortDescription": "Цэвэр тунгалаг поликарбонат линзтэй аюулгүйн нүдний шил. Линз материал: поликарбонат (хүчтэй нөлөөлөлд тэсвэртэй), Бүрхүүл: цантахаас хамгаалсан бүрхүүлтэй Нарны хамгаалалт: UV4...",
    "specs": [
      "Ангилал: Нүд хамгаалах хэрэгсэл",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-898570",
    "sku": "MODULOS1PL",
    "name": "Ажлын гутал MODULO S1PS LOW PERFS1 PS",
    "brand": "SAFETY JOGGER",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 199000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/83b64508-6e32-48bf-8f87-95f1693b3fb3.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/83b64508-6e32-48bf-8f87-95f1693b3fb3.jpg",
      "https://cdn.zochil.shop/ec3e4e6c-54b3-4414-95a5-2a7001ceb9e8.jpg",
      "https://cdn.zochil.shop/f4af6524-28eb-47fa-b052-dd54f7e0e062.jpg",
      "https://cdn.zochil.shop/4df36cfc-be14-43e0-be26-60deb33b6c4e.jpg",
      "https://cdn.zochil.shop/458757f6-c407-46f3-bae6-4d0c598ce43b.png",
      "https://cdn.zochil.shop/a1500ed2-b378-4180-8202-3c0da1c603aa.png"
    ],
    "shortDescription": "Амьсгалдаг S1PS веган хөдөлмөр хамгааллын гутал Удаан хугацааны тав тухыг мэдрээрэй. MODULO бол хөдөлмөр хамгааллын гутлаасаа үргэлж хамгийн сайныг шаарддаг эрэгтэй, эмэгтэй хүм...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETY JOGGER",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-356973",
    "sku": "SM-356973",
    "name": "Саван түгээгч",
    "brand": "SAFETYMALL",
    "series": "Арчих, цэвэрлэх хэрэгсэл",
    "categoryId": "tools-storage",
    "priceMnt": 60500,
    "badge": "Арчих,",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/bcbfdeb4-699a-4bb2-8961-a6a47d14af85.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/bcbfdeb4-699a-4bb2-8961-a6a47d14af85.png"
    ],
    "shortDescription": "Арчих, цэвэрлэх хэрэгсэл — SAFETYMALL албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Арчих, цэвэрлэх хэрэгсэл",
      "Брэнд: SAFETYMALL",
      "Үлдэгдэл: Бэлэн (2 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-356972",
    "sku": "SM-356972",
    "name": "Үйлдвэрийн бохирдол арилгах нойтон салфетка",
    "brand": "SAFETYMALL",
    "series": "Арчих, цэвэрлэх хэрэгсэл",
    "categoryId": "tools-storage",
    "priceMnt": 198000,
    "badge": "Арчих,",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/abff4c87-c2da-4bf8-9432-9bd7b793d5bf.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/abff4c87-c2da-4bf8-9432-9bd7b793d5bf.png"
    ],
    "shortDescription": "Арчих, цэвэрлэх хэрэгсэл — SAFETYMALL албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Арчих, цэвэрлэх хэрэгсэл",
      "Брэнд: SAFETYMALL",
      "Үлдэгдэл: Бэлэн (4 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-355786",
    "sku": "SM-355786",
    "name": "Цоож хадгалах сав",
    "brand": "SAFETYMALL",
    "series": "Цүнх, агуулах сав, хайрцаг",
    "categoryId": "tools-storage",
    "priceMnt": 184900,
    "badge": "Цүнх,",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/24ed8a8b-a9c6-43c3-b19f-c91d0e60fc97.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/24ed8a8b-a9c6-43c3-b19f-c91d0e60fc97.jpg"
    ],
    "shortDescription": "Цүнх, агуулах сав, хайрцаг — SAFETYMALL албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Цүнх, агуулах сав, хайрцаг",
      "Брэнд: SAFETYMALL",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-347982",
    "sku": "SM-347982",
    "name": "Хагас маск 6100",
    "brand": "3M",
    "series": "Амьсгал хамгаалах хэрэгсэл",
    "categoryId": "respiratory-welding",
    "priceMnt": 55000,
    "badge": "Амьсгал",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/f177966c-17ec-4a5a-ab5c-71596817302f.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/f177966c-17ec-4a5a-ab5c-71596817302f.jpg"
    ],
    "shortDescription": "Амьсгал хамгаалах хэрэгсэл — 3M албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Амьсгал хамгаалах хэрэгсэл",
      "Брэнд: 3M",
      "Үлдэгдэл: Бэлэн (5 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-346682",
    "sku": "SM-346682",
    "name": "LASERLITE Чихний бөглөөс",
    "brand": "HONEYWELL",
    "series": "Сонсгол хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 412500,
    "badge": "Сонсгол",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/8d18d15d-7f7b-4b94-8215-6818086b9199.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/8d18d15d-7f7b-4b94-8215-6818086b9199.png"
    ],
    "shortDescription": "Сонсгол хамгаалах хэрэгсэл — HONEYWELL албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Сонсгол хамгаалах хэрэгсэл",
      "Брэнд: HONEYWELL",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-346680",
    "sku": "SM-346680",
    "name": "Өндрийн бүс AB17560",
    "brand": "3M",
    "series": "Өндрөөс хамгаалах хэрэгсэл",
    "categoryId": "hand-foot-fall",
    "priceMnt": 694100,
    "badge": "Өндрөөс",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/3e519fc5-6e84-4bd5-9506-17de967d6bf1.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/3e519fc5-6e84-4bd5-9506-17de967d6bf1.png"
    ],
    "shortDescription": "Өндрөөс хамгаалах хэрэгсэл — 3M албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Өндрөөс хамгаалах хэрэгсэл",
      "Брэнд: 3M",
      "Үлдэгдэл: Бэлэн (2 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-346678",
    "sku": "SM-346678",
    "name": "Каскны чихэвч 3M-H31P3AF",
    "brand": "3M",
    "series": "Сонсгол хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 282700,
    "badge": "Сонсгол",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/ecb7a737-84b5-41e2-aa94-98d2c604805e.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/ecb7a737-84b5-41e2-aa94-98d2c604805e.png"
    ],
    "shortDescription": "Сонсгол хамгаалах хэрэгсэл — 3M албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Сонсгол хамгаалах хэрэгсэл",
      "Брэнд: 3M",
      "Үлдэгдэл: Бэлэн (6 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-346677",
    "sku": "SM-346677",
    "name": "Чихний бөглөөс 390-1250",
    "brand": "3M",
    "series": "Сонсгол хамгаалах хэрэгсэл",
    "categoryId": "head-eye-face",
    "priceMnt": 336600,
    "badge": "Сонсгол",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/cf34778b-61a6-429a-86d3-4137a27fb739.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/cf34778b-61a6-429a-86d3-4137a27fb739.png"
    ],
    "shortDescription": "Сонсгол хамгаалах хэрэгсэл — 3M албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Сонсгол хамгаалах хэрэгсэл",
      "Брэнд: 3M",
      "Үлдэгдэл: Бэлэн (8 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-346346",
    "sku": "SM-346346",
    "name": "3M 6800 бүтэн нүүрний баг",
    "brand": "3M",
    "series": "Амьсгал хамгаалах хэрэгсэл",
    "categoryId": "respiratory-welding",
    "priceMnt": 330000,
    "badge": "Амьсгал",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/9a994ee5-e648-40b1-9db2-ce90f8c10b41.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/9a994ee5-e648-40b1-9db2-ce90f8c10b41.png"
    ],
    "shortDescription": "Амьсгал хамгаалах хэрэгсэл — 3M албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Амьсгал хамгаалах хэрэгсэл",
      "Брэнд: 3M",
      "Үлдэгдэл: Бэлэн (4 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-293813",
    "sku": "SM-293813",
    "name": "B1-3",
    "brand": "SAFETYMALL",
    "series": "Өвлийн ажлын хослол",
    "categoryId": "workwear",
    "priceMnt": 280000,
    "badge": "Өвлийн",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/854bd125-8c8a-425b-8a4b-3672358b7971.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/854bd125-8c8a-425b-8a4b-3672358b7971.png"
    ],
    "shortDescription": "Өвлийн ажлын хослол — SAFETYMALL албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Өвлийн ажлын хослол",
      "Брэнд: SAFETYMALL",
      "Үлдэгдэл: Бэлэн (69 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-293812",
    "sku": "SM-293812",
    "name": "B1-2A",
    "brand": "SAFETYMALL",
    "series": "Өвлийн ажлын хослол",
    "categoryId": "workwear",
    "priceMnt": 280000,
    "badge": "Өвлийн",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/32f66ee6-ec6f-410d-923d-c904f66b5593.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/32f66ee6-ec6f-410d-923d-c904f66b5593.png"
    ],
    "shortDescription": "Өвлийн ажлын хослол — SAFETYMALL албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Өвлийн ажлын хослол",
      "Брэнд: SAFETYMALL",
      "Үлдэгдэл: Бэлэн (56 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-293810",
    "sku": "SM-293810",
    "name": "B1-5",
    "brand": "SAFETYMALL",
    "series": "Өвлийн ажлын хослол",
    "categoryId": "workwear",
    "priceMnt": 280000,
    "badge": "Өвлийн",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/d13b4bb7-ddde-4930-ac7e-2bfb879cd63a.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/d13b4bb7-ddde-4930-ac7e-2bfb879cd63a.png"
    ],
    "shortDescription": "Өвлийн ажлын хослол — SAFETYMALL албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Өвлийн ажлын хослол",
      "Брэнд: SAFETYMALL",
      "Үлдэгдэл: Бэлэн (70 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-255701",
    "sku": "SM-255701",
    "name": "BAMA-Оймс",
    "brand": "SAFETYMALL",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 39000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/cf72b77d-c450-4936-be6a-d284d6cdf27e.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/cf72b77d-c450-4936-be6a-d284d6cdf27e.jpg",
      "https://cdn.zochil.shop/6ef77470-6817-46f0-b9c8-2a7b6a9a1a8b.jpg"
    ],
    "shortDescription": "Хөл хамгаалах гутал — SAFETYMALL албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETYMALL",
      "Үлдэгдэл: Бэлэн (16 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-249945",
    "sku": "SM-249945",
    "name": "Ажлын гутал AK-232",
    "brand": "SAFETYMALL",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 275000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/628711d6-f498-436e-b7b2-0d0910b1d0d9.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/628711d6-f498-436e-b7b2-0d0910b1d0d9.webp",
      "https://cdn.zochil.shop/ff35f48a-ea2a-496f-a341-48c7c51e8ad5.webp",
      "https://cdn.zochil.shop/8ef828d4-b676-429c-81e4-ab7318eea594.webp",
      "https://cdn.zochil.shop/5587eae4-5a0d-45f0-8cfb-14c25540b459.webp"
    ],
    "shortDescription": "ROCKROOSTER брэндийн ган хоншоортой, усанд тэсвэртэй ажлын гутал Ган хоншоор: Америкийн ASTM F2413 стандартаар баталгаажсан ба ажлын үед таны хөлийн хуруу хэсгийг аюулгүй байлга...",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETYMALL",
      "Үлдэгдэл: Бэлэн (22 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-239494",
    "sku": "SM-239494",
    "name": "3М - 8210 МАСК",
    "brand": "SAFETYMALL",
    "series": "Амьсгал хамгаалах хэрэгсэл",
    "categoryId": "respiratory-welding",
    "priceMnt": 74500,
    "badge": "Амьсгал",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/73f97ff6-bf11-4bcb-a1db-9fa96914a9aa.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/73f97ff6-bf11-4bcb-a1db-9fa96914a9aa.jpg",
      "https://cdn.zochil.shop/58088b15-238d-4b3c-9b00-c7b715cf8ced.jpg",
      "https://cdn.zochil.shop/329598a8-9e96-4d26-be0b-154cfbeecf38.jpg"
    ],
    "shortDescription": "Амьсгал хамгаалах хэрэгсэл — SAFETYMALL албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Амьсгал хамгаалах хэрэгсэл",
      "Брэнд: SAFETYMALL",
      "Үлдэгдэл: Бэлэн (2 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-239491",
    "sku": "SM-239491",
    "name": "3М - МАСК",
    "brand": "SAFETYMALL",
    "series": "Амьсгал хамгаалах хэрэгсэл",
    "categoryId": "respiratory-welding",
    "priceMnt": 36200,
    "badge": "Амьсгал",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/9ebff447-548d-48d8-a94b-c9898a08e9e3.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/9ebff447-548d-48d8-a94b-c9898a08e9e3.jpg",
      "https://cdn.zochil.shop/7745c145-afb1-4ac3-93ac-ae242b1bab40.jpg",
      "https://cdn.zochil.shop/7286527e-9965-44ef-bea9-a0a775caa4a1.jpg"
    ],
    "shortDescription": "Амьсгал хамгаалах хэрэгсэл — SAFETYMALL албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Амьсгал хамгаалах хэрэгсэл",
      "Брэнд: SAFETYMALL",
      "Захиалгаар нийлүүлнэ",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-239490",
    "sku": "SM-239490",
    "name": "3М - МАСКНЫ ФИЛТЕР",
    "brand": "SAFETYMALL",
    "series": "Амьсгал хамгаалах хэрэгсэл",
    "categoryId": "respiratory-welding",
    "priceMnt": 15000,
    "badge": "Амьсгал",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/c5c5518c-a34f-4d17-bc9e-4f012a04712a.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/c5c5518c-a34f-4d17-bc9e-4f012a04712a.jpg",
      "https://cdn.zochil.shop/c89a6b44-043e-4c57-86bb-4ba1b053c879.jpg",
      "https://cdn.zochil.shop/af99d807-0d9a-4969-921e-7036b0c33206.jpg",
      "https://cdn.zochil.shop/de84025f-951d-4aad-b299-bfc4416c1c4e.jpg"
    ],
    "shortDescription": "Амьсгал хамгаалах хэрэгсэл — SAFETYMALL албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Амьсгал хамгаалах хэрэгсэл",
      "Брэнд: SAFETYMALL",
      "Захиалгаар нийлүүлнэ",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-239443",
    "sku": "586078",
    "name": "Илгэн ажлын хослол",
    "brand": "SAFETY MALL",
    "series": "Гагнуурын хэрэгсэл",
    "categoryId": "respiratory-welding",
    "priceMnt": 190000,
    "badge": "Гагнуурын",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/5b306c72-b59b-4e99-b849-7778c7a3dfac.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/5b306c72-b59b-4e99-b849-7778c7a3dfac.png"
    ],
    "shortDescription": "Үхрийн арьсаар хийсэн ажлын хослол. Өнгө: шаргал Урьд талд товчтой хаалт, шулуун тайралттай өмд; доторлогоо нь нимгэн даавуугаар бүрсэн. Материал нь зуух, гагнуур зэрэг өндөр те...",
    "specs": [
      "Ангилал: Гагнуурын хэрэгсэл",
      "Брэнд: SAFETY MALL",
      "Үлдэгдэл: Бэлэн (5 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-237084",
    "sku": "SM-237084",
    "name": "ГАГНУУРЫН БЭЭЛИЙ",
    "brand": "SAFETYMALL",
    "series": "Гагнуурын хэрэгсэл",
    "categoryId": "respiratory-welding",
    "priceMnt": 10000,
    "badge": "Гагнуурын",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/4b8bef42-90fe-4807-9ad6-08eee55cb7aa.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/4b8bef42-90fe-4807-9ad6-08eee55cb7aa.jpg"
    ],
    "shortDescription": "Гагнуурын хэрэгсэл — SAFETYMALL албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Гагнуурын хэрэгсэл",
      "Брэнд: SAFETYMALL",
      "Үлдэгдэл: Бэлэн (10 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-237082",
    "sku": "SM-237082",
    "name": "PORTWEST - ГУТЛЫН ГЭРЭЛТЭЙ ХАВЧААР",
    "brand": "SAFETYMALL",
    "series": "Хөл хамгаалах гутал",
    "categoryId": "hand-foot-fall",
    "priceMnt": 22000,
    "badge": "Хөл",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/9b11d4b4-09cd-4d55-ba43-4d76dd1ed9ce.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/9b11d4b4-09cd-4d55-ba43-4d76dd1ed9ce.jpg",
      "https://cdn.zochil.shop/7c381cd0-a613-4fe6-bc35-c319f9ee4801.jpg",
      "https://cdn.zochil.shop/99c18e6b-e16e-49e6-87f2-7ef339ec8ab8.jpg"
    ],
    "shortDescription": "Хөл хамгаалах гутал — SAFETYMALL албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Хөл хамгаалах гутал",
      "Брэнд: SAFETYMALL",
      "Үлдэгдэл: Бэлэн (200 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-219392",
    "sku": "SM-219392",
    "name": "НЭГ УДААГИЙН МАСК - SOYOMBOT ORGIL",
    "brand": "SAFETYMALL",
    "series": "Амьсгал хамгаалах хэрэгсэл",
    "categoryId": "respiratory-welding",
    "priceMnt": 2640,
    "badge": "Амьсгал",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/0b061c2a-bb97-4543-9c4c-025fa5afff91.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/0b061c2a-bb97-4543-9c4c-025fa5afff91.jpg",
      "https://cdn.zochil.shop/9ee8fab7-b979-41e8-9e3b-22ba8ef797b6.jpg"
    ],
    "shortDescription": "Амьсгал хамгаалах хэрэгсэл — SAFETYMALL албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Амьсгал хамгаалах хэрэгсэл",
      "Брэнд: SAFETYMALL",
      "Захиалгаар нийлүүлнэ",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-208915",
    "sku": "SM-208915",
    "name": "СЕТКЭН ХАНТААЗ",
    "brand": "SAFETY MALL",
    "series": "Ажлын хантааз",
    "categoryId": "workwear",
    "priceMnt": 13000,
    "badge": "Ажлын",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/9b5ed55e-1de1-43e9-8726-3d4998dc85f3.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/9b5ed55e-1de1-43e9-8726-3d4998dc85f3.jpg",
      "https://cdn.zochil.shop/133a9765-8d7a-4045-bde6-393f3babdaee.jpg",
      "https://cdn.zochil.shop/5390bcce-80a7-4fb5-9d1e-bba49f8f5be9.jpg"
    ],
    "shortDescription": "Ажлын хантааз — SAFETY MALL албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Ажлын хантааз",
      "Брэнд: SAFETY MALL",
      "Үлдэгдэл: Бэлэн (20 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-208910",
    "sku": "SM-208910",
    "name": "НИМГЭН ХАНТААЗ",
    "brand": "SAFETYMALL",
    "series": "Ажлын хантааз",
    "categoryId": "workwear",
    "priceMnt": 35000,
    "badge": "Ажлын",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/3e8ed5f8-409c-443f-9b37-33572cde0b8a.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/3e8ed5f8-409c-443f-9b37-33572cde0b8a.jpg",
      "https://cdn.zochil.shop/a0163683-fb9d-464a-beee-732913c4f0a5.jpg",
      "https://cdn.zochil.shop/0c3ffe8a-a804-48bb-81b5-613a3308d8f1.jpg"
    ],
    "shortDescription": "Ажлын хантааз — SAFETYMALL албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Ажлын хантааз",
      "Брэнд: SAFETYMALL",
      "Захиалгаар нийлүүлнэ",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-208908",
    "sku": "SM-208908",
    "name": "АЖЛЫН СРОЧКОН ЦАМЦ",
    "brand": "SAFETYMALL",
    "series": "Ажлын цамц",
    "categoryId": "workwear",
    "priceMnt": 45000,
    "badge": "Ажлын",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/207e2d34-e6a1-4228-b793-b87a4a6532eb.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/207e2d34-e6a1-4228-b793-b87a4a6532eb.jpg",
      "https://cdn.zochil.shop/57ab320b-2690-44e6-a9db-37081cc54118.jpg",
      "https://cdn.zochil.shop/fdc59565-bad3-4432-9a10-6206e734adda.jpg"
    ],
    "shortDescription": "Ажлын цамц — SAFETYMALL албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Ажлын цамц",
      "Брэнд: SAFETYMALL",
      "Захиалгаар нийлүүлнэ",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-207248",
    "sku": "SM-207248",
    "name": "АЖЛЫН БЭЭЛИЙ",
    "brand": "SAFETYMALL",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "hand-foot-fall",
    "priceMnt": 1050,
    "badge": "Гар",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/a7416f04-42a0-48d5-99fa-46e88ce4c5c8.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/a7416f04-42a0-48d5-99fa-46e88ce4c5c8.jpg",
      "https://cdn.zochil.shop/6bc562ac-ae77-4dcb-9815-ed8c1c743f04.jpg"
    ],
    "shortDescription": "Гар хамгаалах хэрэгсэл — SAFETYMALL албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: SAFETYMALL",
      "Захиалгаар нийлүүлнэ",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-205883",
    "sku": "SM-205883",
    "name": "ПОЛО ПОДВОЛКА",
    "brand": "SAFETYMALL",
    "series": "Подволка",
    "categoryId": "workwear",
    "priceMnt": 35000,
    "badge": "Подволка",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/abe0fc2a-c64b-4ccd-9dc1-ae65ccbe9bda.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/abe0fc2a-c64b-4ccd-9dc1-ae65ccbe9bda.jpg",
      "https://cdn.zochil.shop/2500522a-29ae-4b4d-acb0-d241c88c5ee5.jpg",
      "https://cdn.zochil.shop/c7f4b4e7-5040-4284-8f0d-c2f5e4304085.jpg"
    ],
    "shortDescription": "Подволка — SAFETYMALL албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Подволка",
      "Брэнд: SAFETYMALL",
      "Захиалгаар нийлүүлнэ",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-205878",
    "sku": "SM-205878",
    "name": "ЗУЗААН - ПОЛО ЦАМЦ",
    "brand": "SAFETYMALL",
    "series": "Ажлын хувцас",
    "categoryId": "workwear",
    "priceMnt": 55000,
    "badge": "Ажлын",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/95afb1d0-4a66-4362-9916-c902418f2840.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/95afb1d0-4a66-4362-9916-c902418f2840.jpg",
      "https://cdn.zochil.shop/da65334b-2e5f-40ba-91b0-f2a359e91da2.jpg",
      "https://cdn.zochil.shop/9ed7bd3c-9214-43e7-9597-cdf4a0a7ba5c.jpg",
      "https://cdn.zochil.shop/76ebd44e-ab01-4333-a786-3833308cfeec.jpg"
    ],
    "shortDescription": "Ажлын хувцас — SAFETYMALL албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Ажлын хувцас",
      "Брэнд: SAFETYMALL",
      "Захиалгаар нийлүүлнэ",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-205877",
    "sku": "SM-205877",
    "name": "НИМГЭН ХАНТААЗ",
    "brand": "SAFETYMALL",
    "series": "Ажлын хантааз",
    "categoryId": "workwear",
    "priceMnt": 40000,
    "badge": "Ажлын",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/92fdfdbb-31a0-48b8-938e-e608cf64ebe7.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/92fdfdbb-31a0-48b8-938e-e608cf64ebe7.jpg"
    ],
    "shortDescription": "Ажлын хантааз — SAFETYMALL албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Ажлын хантааз",
      "Брэнд: SAFETYMALL",
      "Захиалгаар нийлүүлнэ",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-205871",
    "sku": "SM-205871",
    "name": "АЖЛЫН СРОЧКОН ЦАМЦ",
    "brand": "SAFETYMALL",
    "series": "Ажлын цамц",
    "categoryId": "workwear",
    "priceMnt": 58000,
    "badge": "Ажлын",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/dd1d416b-537b-4d83-b85b-03341135f191.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/dd1d416b-537b-4d83-b85b-03341135f191.jpg",
      "https://cdn.zochil.shop/c32d0842-dc30-42be-962e-4d19f7a445da.jpg",
      "https://cdn.zochil.shop/4d19ac3e-a2a6-47c7-a81a-489899b3c3a5.jpg",
      "https://cdn.zochil.shop/06731a86-2a68-4348-8143-554f0ce46b1b.jpg"
    ],
    "shortDescription": "Ажлын цамц — SAFETYMALL албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Ажлын цамц",
      "Брэнд: SAFETYMALL",
      "Захиалгаар нийлүүлнэ",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-205869",
    "sku": "SM-205869",
    "name": "АЖЛЫН СРОЧКОН ЦАМЦ",
    "brand": "SAFETYMALL",
    "series": "Ажлын цамц",
    "categoryId": "workwear",
    "priceMnt": 58000,
    "badge": "Ажлын",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/d1dc6490-353a-4232-be55-3d3454ee2741.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/d1dc6490-353a-4232-be55-3d3454ee2741.jpg",
      "https://cdn.zochil.shop/ed079ea8-be75-4ae2-9787-88f0174f7b19.jpg",
      "https://cdn.zochil.shop/c2d3d6e5-378d-43b0-916e-67fa7bdbaf31.jpg"
    ],
    "shortDescription": "Ажлын цамц — SAFETYMALL албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Ажлын цамц",
      "Брэнд: SAFETYMALL",
      "Захиалгаар нийлүүлнэ",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-205865",
    "sku": "SM-205865",
    "name": "ЗУНЫ ХОСЛОЛ - ГАН",
    "brand": "SAFETYMALL",
    "series": "Зуны ажлын хослол",
    "categoryId": "workwear",
    "priceMnt": 165000,
    "badge": "Зуны",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/975659c6-72aa-42ec-9f30-266b8d6c342d.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/975659c6-72aa-42ec-9f30-266b8d6c342d.jpg",
      "https://cdn.zochil.shop/96a1b028-a62a-4172-9a3d-9e8001b67d5b.jpg",
      "https://cdn.zochil.shop/731f8f94-b0d3-477a-9e80-36a14d9c2991.jpg"
    ],
    "shortDescription": "Зуны ажлын хослол — SAFETYMALL албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Зуны ажлын хослол",
      "Брэнд: SAFETYMALL",
      "Захиалгаар нийлүүлнэ",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  },
  {
    "id": "sm-205840",
    "sku": "SM-205840",
    "name": "ЗУНЫ ХОСЛОЛ - ХҮЧ",
    "brand": "SAFETYMALL",
    "series": "Зуны ажлын хослол",
    "categoryId": "workwear",
    "priceMnt": 189000,
    "badge": "Зуны",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/0881a260-4eab-42b0-9e53-09c07d1b6e94.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/0881a260-4eab-42b0-9e53-09c07d1b6e94.jpg",
      "https://cdn.zochil.shop/7502c6c2-0a4e-4aeb-bd52-2657b28a5583.jpg",
      "https://cdn.zochil.shop/9989fe56-b6e0-47f2-a31f-4c93f041d231.jpg"
    ],
    "shortDescription": "Зуны ажлын хослол — SAFETYMALL албан ёсны хөдөлмөр хамгааллын бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Зуны ажлын хослол",
      "Брэнд: SAFETYMALL",
      "Захиалгаар нийлүүлнэ",
      "Албан ёсны чанарын баталгаа · eBarimt олгогдоно"
    ]
  }
];

export function getDiscountPercent(product: Product): number | null {
  if (!product.originalPriceMnt || product.originalPriceMnt <= product.priceMnt) {
    return null;
  }
  return Math.round(
    ((product.originalPriceMnt - product.priceMnt) / product.originalPriceMnt) * 100,
  );
}
