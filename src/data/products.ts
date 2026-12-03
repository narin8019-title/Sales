import { Product } from '../types';

export const BRAND_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrBwH9lhbnK76fWnhyXtY4Louja2yMRIaQyGUdr9rN8o8Ev4Q7ETnbDh2EaW_v6O3IWxPbUynWSD_N8241YoTdoH-guDjhH20EiNLaWgpEFxkPt5NgVR9M_TDpFWsrbEuuwamMYHXDiBXmpRqCLucZHfyXYNxyYKh1mrJI572aIFIbeBv4CyF43QsSdey1N2A7XeqlssGDirvYaotFRJmHzCCmxRrzthYCkrY4tYpL2QEesBimsXrcmjiS09';

const IMG_BREAST_WING =
  'https://lh3.googleusercontent.com/aida/ALJJyrAsJW2r2PAcEa0xVJ0jMk855_HQRTt14ZqpTxQTJQHPFRTLQ5l2zGbk_qkolmqCzBtNQ7PGrHYjgoqwnqdb8jgKiGP7jIxnOZeOa9vS2q4RxbeI0CztgH4vrA2-dx5aUY6JoHwXQtCU-soxyc28qSaW4BM0abmbHYNkJwHQ4EzA3ZloeQWfWuFnWLOaI0NM2LZv54BqCv52iR-FMhMCd4wP3mJ5dmWMRfL8W40rvbqbhu1z3BGh_r2ZJXMu';
const IMG_DRUMSTICK =
  'https://lh3.googleusercontent.com/aida/ALJJyrDPRvnF9uDy3p-NwY9bj1SPz0P2n24AJKJ5j6rRccGodjdCtI-MK8MvuQFCjNZl3-qo7F6tSnAPn0o0Z9RVJcvyrQS6MI_vx66h0gPjMxfrqVCkaqfXNOeYS7MseF6PLdQhCsetbKSEkcIXx1s9pbNf8Dkl1xnZcOeOXDBrNd5Y4w4PXdh4eamFmHMaos_l0nin6R5BMLwpqYdIuWMZ-1dCrFHS75LzmvyU37RLAJ_j4as2BRhCfvIF54vU';
const IMG_OFFAL =
  'https://lh3.googleusercontent.com/aida/ALJJyrC1IRJwoZxaBW38HaMhSIgvZoL0ffr6uJnYvvUtiSag1LA-cI8T-BcxQ_fhjx4cumDb9ozS--kfpWwlOUt9047S7ClXTHOLEnsOPNhwyA874pIpLkZL5CJVBkHV5VFXFlHiSWTygV1FruwBWsk9Bi3Anz1S3Fuk6fuWSvf9LJSjjZU9MVmY9gbalUS2UB6rEbHcQeT9-7ekClBypaiBD9ZnHFo1bZZnW9MM9J68ulvYrXcPk4MFb6Ck9E1F';
const IMG_CURRY_CHOPPED =
  'https://lh3.googleusercontent.com/aida/ALJJyrDPuXuoOWG22tg2tXcuYnIjJXwgpxDNI0WuFkMmGJHAxc5NXPpJm2n2PmB_SHZU3qHCIqmfkp128QHuBMgiqzqBOVfv9JVcrNQ9_PbHG6F0U9JhTwnhAx3Ar347qeXSpFQ9mnVGFNzXgBFJsi_uuyzOiT9DzOe_pK16Q1cbjR5NGAjE2IDp3sd3tigPRgGEWAHVIoU_Q8BgTPTcdM4hLHyQpL1Mfu_fmdixbWJhFH8Bp16FmAvAu4TC7194';
const IMG_ROASTED_PLAIN =
  'https://lh3.googleusercontent.com/aida/ALJJyrC5aP2XvF9eQYzHggEJ0aKUhDz1vRSjBI4_vxZQtKNAWcC7BFfbjTz4tqe7h0UvfqpkqzCkjet5I4U8rTjgOuJkywLE16InlfrWh2UgJxRe_cXxnpQ2NBgXdjze4R1zkoV-Bq3e_39brxiIOGfYS79HOeZKq0n4qS5_zmuyUaFjuG6Q0U0oFjvcNfyUMei_Fn9UfHbvRZOoNZ2E1vt8whly6_wKubNtMLj5t6g9i5PU5vOWvVSaVeQgt_c';
const IMG_ROASTED_MARINATED =
  'https://lh3.googleusercontent.com/aida/ALJJyrD1UCH3SdFxS4Yfi3657ks7wFXP2qUUML9xmSrbuo68dRqcMEE9a5OjBzQ9R6CcRbpNcLw_7t27_wn887dz7sWuVAa4SMqbotWQZLXXejxsFhvoQcKI9aJ4WgbrR5RLi3I5WyPhgWEa-Hm7nU-zHcTSE9Eo79UZXkbIeUholI1TpeUUm6qJ6ZzXLl4Ws9e0_DSiF2Ajg6fEO1-VlGUfIR7mPcjGqWtdW8R7PNW_GYKVR3etS2yiexTt8OPm';

export const PRODUCTS: Product[] = [
  { id: 'p1', name: 'T-C4/5/6', pack: '10 KG', size: 'Unsize', priceKg: 63, packKg: 10, cat: 'fresh', img: IMG_BREAST_WING },
  { id: 'p2', name: 'T-เนื้ออกเดี่ยว 5 KG/ถุง', pack: '5 KG', size: 'Unsize', priceKg: 74, packKg: 5, cat: 'fresh', img: IMG_BREAST_WING },
  { id: 'p3', name: 'T-เนื้ออกเดี่ยวลอกหนัง 5 KG/ถุง', pack: '5 KG', size: 'Unsize', priceKg: 84, packKg: 5, cat: 'fresh', img: IMG_BREAST_WING },
  { id: 'p4', name: 'T-สันใน 5 KG/ถุง', pack: '5 KG', size: 'Unsize', priceKg: 89, packKg: 5, cat: 'fresh', img: IMG_BREAST_WING },
  { id: 'p5', name: 'T-ปีกบน 5 KG/ถุง', pack: '5 KG', size: 'Unsize', priceKg: 79, packKg: 5, cat: 'fresh', img: IMG_BREAST_WING },
  { id: 'p6', name: 'T-ปีกปลาย 5 KG/ถุง', pack: '5 KG', size: 'Unsize', priceKg: 103, packKg: 5, cat: 'fresh', img: IMG_BREAST_WING },
  { id: 'p7', name: 'T-ปีกเต็ม 5 KG/ถุง', pack: '5 KG', size: 'Unsize', priceKg: 90, packKg: 5, cat: 'fresh', img: IMG_BREAST_WING },
  { id: 'p8', name: 'T-ปีกกลาง 5 KG/ถุง', pack: '5 KG', size: 'Unsize', priceKg: 123, packKg: 5, cat: 'fresh', img: IMG_BREAST_WING, priceTrend: 'down' },
  { id: 'p9', name: 'T-ปลายปีก 5 KG/ถุง', pack: '5 KG', size: 'Unsize', priceKg: 17, packKg: 5, cat: 'offal', img: IMG_BREAST_WING },
  { id: 'p10', name: 'T-น่อง 5 KG/ถุง', pack: '5 KG', size: 'Unsize', priceKg: 82, packKg: 5, cat: 'fresh', img: IMG_DRUMSTICK, priceTrend: 'up' },
  { id: 'p11', name: 'T-สะโพก 5 KG/ถุง', pack: '5 KG', size: 'Unsize', priceKg: 93, packKg: 5, cat: 'fresh', img: IMG_BREAST_WING },
  { id: 'p12', name: 'T-น่องติดสะโพก 5 KG/ถุง (M)', pack: '5 KG', size: 'Unsize', priceKg: 87, packKg: 5, cat: 'fresh', img: IMG_DRUMSTICK },
  { id: 'p13', name: 'T-น่องติดสะโพกคัดไซส์ 5 KG/ถุง (S/M/L/XL)', pack: '5 KG', size: '200-450 g/pcs.', priceKg: 90, packKg: 5, cat: 'fresh', img: IMG_DRUMSTICK },
  { id: 'p14', name: 'T-น่องติดสะโพกสับ 5 KG/ถุง (M)', pack: '5 KG', size: 'Unsize', priceKg: 90, packKg: 5, cat: 'fresh', img: IMG_DRUMSTICK },
  { id: 'p15', name: 'T-ขาซี 5 KG/ถุง', pack: '5 KG', size: 'Unsize', priceKg: 47, packKg: 5, cat: 'offal', img: IMG_OFFAL },
  { id: 'p16', name: 'T-ขาซี(ตัดเล็บ) 5 KG/ถุง', pack: '5 KG', size: 'Unsize', priceKg: 58, packKg: 5, cat: 'offal', img: IMG_OFFAL },
  { id: 'p17', name: 'T-ข้อสั้น 5 KG/ถุง', pack: '5 KG', size: 'Unsize', priceKg: 57, packKg: 5, cat: 'offal', img: IMG_OFFAL },
  { id: 'p18', name: 'T-โครง 5 KG/ถุง', pack: '5 KG', size: 'Unsize', priceKg: 20, packKg: 5, cat: 'offal', img: IMG_OFFAL },
  { id: 'p19', name: 'T-เครื่องใน ผ่า(คัดใหญ่)', pack: '5 KG', size: 'Unsize', priceKg: 56, packKg: 5, cat: 'offal', img: IMG_OFFAL },
  { id: 'p20', name: 'T-เครื่องใน ผ่า', pack: '5 KG', size: 'Unsize', priceKg: 55, packKg: 5, cat: 'offal', img: IMG_OFFAL },
  { id: 'p21', name: 'T-ไก่สับแกง', pack: '5 KG', size: 'Unsize', priceKg: 63, packKg: 5, cat: 'fresh', img: IMG_CURRY_CHOPPED },
  { id: 'p22', name: 'ไก่ย่างเขาสวนกวางผ่าอก (ไม่หมัก) ไซส์ 6-7-8-9', pack: '10 ตัว', size: 'ตามไซส์', priceKg: 80, packKg: 10, cat: 'roasted', img: IMG_ROASTED_PLAIN },
  { id: 'p23', name: 'ไก่ย่างเขาสวนกวางตัดหัว/ตัดขา (ไม่หมัก) ไซส์ 6-7', pack: '10 ตัว', size: 'ตามไซส์', priceKg: 90, packKg: 10, cat: 'roasted', img: IMG_ROASTED_PLAIN },
  { id: 'p24', name: 'ไก่ย่างเขาสวนกวาง (หมักหนีบไม้) ไซส์ 6-7-8-9', pack: '5 ตัว', size: 'ตามไซส์', priceKg: 110, packKg: 5, cat: 'roasted', img: IMG_ROASTED_MARINATED },
  { id: 'p25', name: 'ไก่ย่างเขาสวนกวาง (หมักไม่หนีบไม้) ไซส์ 7', pack: '10 ตัว', size: 'ตามไซส์', priceKg: 120, packKg: 10, cat: 'roasted', img: IMG_ROASTED_MARINATED },
];
