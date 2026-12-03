import imgBreastFillet from '../assets/images/chicken_breast_fillet_1796286536946.jpg';
import imgChoppedCurry from '../assets/images/chicken_chopped_curry_1796286539575.jpg';
import imgDrumstickThigh from '../assets/images/chicken_drumstick_thigh_1796286538418.jpg';
import imgFeetOffal from '../assets/images/chicken_feet_offal_1796286538743.jpg';
import imgWingsFresh from '../assets/images/chicken_wings_fresh_1796286537519.jpg';
import imgRoastedKsk from '../assets/images/roasted_khao_suan_kwang_1796286539744.jpg';
import { Product } from '../types';

export const PRODUCTS: Product[] = [
  { id: 'p1', name: 'T-C4/5/6', pack: '10 KG', size: 'Unsize', priceKg: 63, packKg: 10, cat: 'fresh', img: imgBreastFillet },
  { id: 'p2', name: 'T-เนื้ออกเดี่ยว 5 KG/ถุง', pack: '5 KG', size: 'Unsize', priceKg: 74, packKg: 5, cat: 'fresh', img: imgBreastFillet },
  { id: 'p3', name: 'T-เนื้ออกเดี่ยวลอกหนัง 5 KG/ถุง', pack: '5 KG', size: 'Unsize', priceKg: 84, packKg: 5, cat: 'fresh', img: imgBreastFillet },
  { id: 'p4', name: 'T-สันใน 5 KG/ถุง', pack: '5 KG', size: 'Unsize', priceKg: 89, packKg: 5, cat: 'fresh', img: imgBreastFillet },
  { id: 'p5', name: 'T-ปีกบน 5 KG/ถุง', pack: '5 KG', size: 'Unsize', priceKg: 79, packKg: 5, cat: 'fresh', img: imgWingsFresh },
  { id: 'p6', name: 'T-ปีกปลาย 5 KG/ถุง', pack: '5 KG', size: 'Unsize', priceKg: 103, packKg: 5, cat: 'fresh', img: imgWingsFresh },
  { id: 'p7', name: 'T-ปีกเต็ม 5 KG/ถุง', pack: '5 KG', size: 'Unsize', priceKg: 90, packKg: 5, cat: 'fresh', img: imgWingsFresh },
  { id: 'p8', name: 'T-ปีกกลาง 5 KG/ถุง', pack: '5 KG', size: 'Unsize', priceKg: 123, packKg: 5, cat: 'fresh', img: imgWingsFresh, priceTrend: 'down' },
  { id: 'p9', name: 'T-ปลายปีก 5 KG/ถุง', pack: '5 KG', size: 'Unsize', priceKg: 17, packKg: 5, cat: 'offal', img: imgWingsFresh },
  { id: 'p10', name: 'T-น่อง 5 KG/ถุง', pack: '5 KG', size: 'Unsize', priceKg: 82, packKg: 5, cat: 'fresh', img: imgDrumstickThigh, priceTrend: 'up' },
  { id: 'p11', name: 'T-สะโพก 5 KG/ถุง', pack: '5 KG', size: 'Unsize', priceKg: 93, packKg: 5, cat: 'fresh', img: imgDrumstickThigh },
  { id: 'p12', name: 'T-น่องติดสะโพก 5 KG/ถุง (M)', pack: '5 KG', size: 'Unsize', priceKg: 87, packKg: 5, cat: 'fresh', img: imgDrumstickThigh },
  { id: 'p13', name: 'T-น่องติดสะโพกคัดไซส์ 5 KG/ถุง (S/M/L/XL)', pack: '5 KG', size: '200-450 g/pcs.', priceKg: 90, packKg: 5, cat: 'fresh', img: imgDrumstickThigh },
  { id: 'p14', name: 'T-น่องติดสะโพกสับ 5 KG/ถุง (M)', pack: '5 KG', size: 'Unsize', priceKg: 90, packKg: 5, cat: 'fresh', img: imgDrumstickThigh },
  { id: 'p15', name: 'T-ขาซี 5 KG/ถุง', pack: '5 KG', size: 'Unsize', priceKg: 47, packKg: 5, cat: 'offal', img: imgFeetOffal },
  { id: 'p16', name: 'T-ขาซี(ตัดเล็บ) 5 KG/ถุง', pack: '5 KG', size: 'Unsize', priceKg: 58, packKg: 5, cat: 'offal', img: imgFeetOffal },
  { id: 'p17', name: 'T-ข้อสั้น 5 KG/ถุง', pack: '5 KG', size: 'Unsize', priceKg: 57, packKg: 5, cat: 'offal', img: imgFeetOffal },
  { id: 'p18', name: 'T-โครง 5 KG/ถุง', pack: '5 KG', size: 'Unsize', priceKg: 20, packKg: 5, cat: 'offal', img: imgFeetOffal },
  { id: 'p19', name: 'T-เครื่องใน ผ่า(คัดใหญ่)', pack: '5 KG', size: 'Unsize', priceKg: 56, packKg: 5, cat: 'offal', img: imgFeetOffal },
  { id: 'p20', name: 'T-เครื่องใน ผ่า', pack: '5 KG', size: 'Unsize', priceKg: 55, packKg: 5, cat: 'offal', img: imgFeetOffal },
  { id: 'p21', name: 'T-ไก่สับแกง', pack: '5 KG', size: 'Unsize', priceKg: 63, packKg: 5, cat: 'fresh', img: imgChoppedCurry },
  { id: 'p22', name: 'ไก่ย่างเขาสวนกวางผ่าอก (ไม่หมัก) ไซส์ 6-7-8-9', pack: '10 ตัว', size: 'ตามไซส์', priceKg: 80, packKg: 10, cat: 'roasted', img: imgRoastedKsk },
  { id: 'p23', name: 'ไก่ย่างเขาสวนกวางตัดหัว/ตัดขา (ไม่หมัก) ไซส์ 6-7', pack: '10 ตัว', size: 'ตามไซส์', priceKg: 90, packKg: 10, cat: 'roasted', img: imgRoastedKsk },
  { id: 'p24', name: 'ไก่ย่างเขาสวนกวาง (หมักหนีบไม้) ไซส์ 6-7-8-9', pack: '5 ตัว', size: 'ตามไซส์', priceKg: 110, packKg: 5, cat: 'roasted', img: imgRoastedKsk },
  { id: 'p25', name: 'ไก่ย่างเขาสวนกวาง (หมักไม่หนีบไม้) ไซส์ 7', pack: '10 ตัว', size: 'ตามไซส์', priceKg: 120, packKg: 10, cat: 'roasted', img: imgRoastedKsk },
];
