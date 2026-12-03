import { Language } from '../types';

export interface I18nStrings {
  brandName: string;
  brandSub: string;
  navProducts: string;
  navQuotation: string;
  navProductsShort: string;
  navQuotShort: string;
  localSaved: string;
  productsTitle: string;
  productsSubtitle: string;
  searchPlaceholder: string;
  catAll: string;
  catFresh: string;
  catOffal: string;
  catRoasted: string;
  cartTitle: string;
  clearCart: string;
  emptyCart: string;
  totalWeight: string;
  totalAmount: string;
  btnToQuotation: string;
  unitKg: string;
  unitPerKg: string;
  quotTitle: string;
  quotSubtitle: string;
  btnSaveQuot: string;
  btnPrintQuot: string;
  quotModeLabel: string;
  quotModePriceSheet: string;
  quotModeOrderQuote: string;
  quotLoadAll25: string;
  quotCustomerInfo: string;
  quotDocTitleLabel: string;
  quotDocNo: string;
  quotIssueDateLabel: string;
  quotCustomerName: string;
  quotValidRange: string;
  quotAddProduct: string;
  quotBtnAdd: string;
  quotSavedListTitle: string;
  quotLoad: string;
  quotDelete: string;
  quotDatePrefix: string;
  quotToCustomer: string;
  quotEffectivePrefix: string;
  colItem: string;
  colPackaging: string;
  colSize: string;
  colPriceKg: string;
  colQty: string;
  colTotal: string;
  colRemove: string;
  grandTotalLabel: string;
  quotTermsLead: string;
  quotTermsLines: string[];
  quotRegards: string;
  quotSignName: string;
  quotSignRole: string;
  companyFullName: string;
  companyAddress: string;
  companyPhone: string;
  authTitle: string;
  authDesc: string;
  authConnectedLabel: string;
  authEmailLabel: string;
  btnSignInGmail: string;
  btnSignOut: string;
  signInHeaderLabel: string;
  noProductsFound: string;
  resetFilter: string;
  savedNoticePrefix: string;
}

export const I18N: Record<Language, I18nStrings> = {
  th: {
    brandName: 'บริษัท ไก่นำโชค จำกัด',
    brandSub: 'ระบบเลือกซื้อสินค้าเนื้อไก่ & ใบเสนอราคา',
    navProducts: 'เลือกซื้อสินค้า',
    navQuotation: 'สร้างใบเสนอราคา',
    navProductsShort: 'สินค้า',
    navQuotShort: 'ใบเสนอราคา',
    localSaved: 'บันทึกในเครื่องอัตโนมัติ',
    productsTitle: 'เลือกซื้อสินค้าชิ้นส่วนไก่สด',
    productsSubtitle: 'อ้างอิงราคาขายมาตรฐาน บริษัท สยามฟีดแอนด์ฟู้ด / ไก่นำโชค (บาท/กก.)',
    searchPlaceholder: 'ค้นหาชิ้นส่วนไก่...',
    catAll: 'ทุกหมวดหมู่ (25 รายการ)',
    catFresh: 'ชิ้นส่วนไก่สด',
    catOffal: 'ขา / โครง / เครื่องใน',
    catRoasted: 'ไก่ย่างเขาสวนกวาง',
    cartTitle: 'รายการที่เลือกซื้อ',
    clearCart: 'ล้างรายการ',
    emptyCart: 'ยังไม่ได้เลือกสินค้า',
    totalWeight: 'น้ำหนักรวมโดยประมาณ',
    totalAmount: 'ยอดรวมสุทธิ',
    btnToQuotation: 'นำไปสร้างใบเสนอราคา',
    unitKg: 'กก.',
    unitPerKg: 'กก.',
    quotTitle: 'แบบฟอร์มใบเสนอราคา / ประกาศราคา (ต้นแบบ 69.pdf)',
    quotSubtitle: 'จัดรูปแบบตรงตามเอกสารประกาศราคาชิ้นส่วนไก่ชำแหละ บริษัท สยามฟีดแอนด์ฟู้ด จำกัด',
    btnSaveQuot: 'บันทึกเอกสาร',
    btnPrintQuot: 'พิมพ์ / บันทึก PDF',
    quotModeLabel: 'รูปแบบตารางเอกสาร',
    quotModePriceSheet: 'ประกาศราคา 4 คอลัมน์ (ตาม PDF)',
    quotModeOrderQuote: 'ใบเสนอราคาสั่งซื้อ (มีจำนวน & ยอดรวม)',
    quotLoadAll25: 'โหลดครบ 25 รายการ (ตาม PDF)',
    quotCustomerInfo: 'ข้อมูลเอกสารและลูกค้า',
    quotDocTitleLabel: 'หัวข้อเอกสาร',
    quotDocNo: 'เลขที่เอกสาร',
    quotIssueDateLabel: 'วันที่ออกเอกสาร',
    quotCustomerName: 'เรียน / ชื่อลูกค้า (เว้นว่างได้สำหรับประกาศราคา)',
    quotValidRange: 'ช่วงวันที่เริ่มใช้ราคา',
    quotAddProduct: 'เพิ่มรายการสินค้า',
    quotBtnAdd: '+ เพิ่ม',
    quotSavedListTitle: 'เอกสารที่บันทึกไว้',
    quotLoad: 'เปิดดู',
    quotDelete: 'ลบ',
    quotDatePrefix: 'วันที่',
    quotToCustomer: 'เรียน / ลูกค้า:',
    quotEffectivePrefix: 'ประกาศราคาขายสินค้า เริ่มตั้งแต่วันที่',
    colItem: 'รายการ',
    colPackaging: 'packaging',
    colSize: 'ไซส์',
    colPriceKg: 'ราคา บาท/กก.',
    colQty: 'จำนวน (ถุง)',
    colTotal: 'รวมเงิน (฿)',
    colRemove: 'ลบ',
    grandTotalLabel: 'รวมทั้งสิ้น (Grand Total)',
    quotTermsLead: 'หมายเหตุ ; ราคาดังกล่าวใช้สำหรับช่วงวันที่',
    quotTermsLines: [
      '; ระยะเวลายืนราคา 15 วัน โดยประกาศราคาไม่เกินวันที่ 19 ของเดือนนี้ เพื่อใช้สำหรับส่งมอบสินค้าของรอบ 1-15 เดือนถัดไป',
      'ประกาศราคาไม่เกินวันที่ 9 ของเดือนนี้ เพื่อใช้สำหรับส่งมอบสินค้าของรอบวันที่ 16-31 ของเดือนเดียวกัน',
      '; Lead time ในการสั่งซื้อ แจ้ง PO ยืนยันล่วงหน้า 3 วันก่อนวันจัดส่งสินค้า โดยต้องแจ้งก่อน 12.00 น.',
      '; อายุสินค้า 7 วันหลังจากวันผลิต',
      '; ปริมาณสินค้าขั้นต่ำในการสั่งซื้อต่อรอบ 800 กก +/-10%',
      '; รอบการจัดส่งสินค้า จันทร์ - ศุกร์',
      '; Credit term ชำระเงินภายใน 2 วัน หลังจากตรวจรับสินค้า',
    ],
    quotRegards: 'ขอแสดงความนับถือ',
    quotSignName: 'นรินทร์ ยุรยาตร์สัมพันธ์',
    quotSignRole: 'ผู้จัดการฝ่ายขายไก่สดภายในประเทศ',
    companyFullName: 'บริษัท สยามฟีดแอนด์ฟู้ด จำกัด',
    companyAddress: '85/198 ม.9 ต.บางเลน อ.บางใหญ่ จ.นนทบุรี 11140',
    companyPhone: 'โทร. 02-0408244 FAX. 02-0408244 ต่อ 206',
    authTitle: 'บัญชีผู้ใช้งาน (Gmail)',
    authDesc: 'เข้าสู่ระบบด้วยอีเมล Gmail เพื่อผูกชื่อผู้ขายและสำรองข้อมูลใบเสนอราคาในเครื่อง',
    authConnectedLabel: 'เข้าสู่ระบบใช้งานแล้ว',
    authEmailLabel: 'บัญชี Gmail',
    btnSignInGmail: 'เข้าสู่ระบบด้วย Gmail',
    btnSignOut: 'ออกจากระบบ',
    signInHeaderLabel: 'Sign in Gmail',
    noProductsFound: 'ไม่พบรายการสินค้าที่ค้นหา',
    resetFilter: 'แสดงสินค้าทั้งหมด',
    savedNoticePrefix: 'บันทึกเอกสารแล้ว:',
  },
  en: {
    brandName: 'Kai Num Chok Co., Ltd.',
    brandSub: 'Poultry Wholesale Catalog & Quotation System',
    navProducts: 'Order Products',
    navQuotation: 'Quotation',
    navProductsShort: 'Products',
    navQuotShort: 'Quote',
    localSaved: 'Local Saved',
    productsTitle: 'Chicken Cuts Catalog',
    productsSubtitle: 'Standard wholesale pricing from SiamFeedAndFood / Kai Num Chok (THB/kg)',
    searchPlaceholder: 'Search chicken cuts...',
    catAll: 'All Categories (25 items)',
    catFresh: 'Fresh Chicken Cuts',
    catOffal: 'Feet / Frame / Offal',
    catRoasted: 'Khao Suan Kwang Roasted',
    cartTitle: 'Selected Order',
    clearCart: 'Clear',
    emptyCart: 'No items selected yet',
    totalWeight: 'Estimated Weight',
    totalAmount: 'Grand Total',
    btnToQuotation: 'Create Quotation',
    unitKg: 'kg',
    unitPerKg: 'kg',
    quotTitle: 'Official Quotation & Price Sheet (Ref: 69.pdf)',
    quotSubtitle: 'Formatted after SiamFeedAndFood Co., Ltd. official poultry price sheet',
    btnSaveQuot: 'Save Document',
    btnPrintQuot: 'Print / Save PDF',
    quotModeLabel: 'Form Layout Mode',
    quotModePriceSheet: '4-Column Price Sheet (PDF Layout)',
    quotModeOrderQuote: 'Order Quotation (Qty & Total)',
    quotLoadAll25: 'Load All 25 Items (PDF)',
    quotCustomerInfo: 'Document & Customer Info',
    quotDocTitleLabel: 'Document Title',
    quotDocNo: 'Document No.',
    quotIssueDateLabel: 'Issue Date',
    quotCustomerName: 'Customer / Company (Optional)',
    quotValidRange: 'Effective Price Period',
    quotAddProduct: 'Add Product Row',
    quotBtnAdd: '+ Add',
    quotSavedListTitle: 'Saved Documents',
    quotLoad: 'Load',
    quotDelete: 'Delete',
    quotDatePrefix: 'Date',
    quotToCustomer: 'To / Customer:',
    quotEffectivePrefix: 'Effective wholesale price period:',
    colItem: 'Item',
    colPackaging: 'packaging',
    colSize: 'Size',
    colPriceKg: 'Price THB/kg',
    colQty: 'Qty (Packs)',
    colTotal: 'Total (฿)',
    colRemove: 'Remove',
    grandTotalLabel: 'Grand Total',
    quotTermsLead: 'Note ; Prices valid for period',
    quotTermsLines: [
      '; 15-day price validity: announced by the 19th of this month for deliveries on the 1st–15th of next month',
      'and by the 9th of this month for deliveries on the 16th–31st of the same month',
      '; Order lead time: Confirm PO at least 3 days prior to delivery date before 12:00 PM',
      '; Product shelf life: 7 days from production date',
      '; Minimum order quantity per delivery: 800 kg (+/-10%)',
      '; Delivery schedule: Monday – Friday',
      '; Credit term: Payment within 2 days after delivery inspection',
    ],
    quotRegards: 'Sincerely yours,',
    quotSignName: 'Narin Yurayatsamphan',
    quotSignRole: 'Domestic Fresh Poultry Sales Manager',
    companyFullName: 'SiamFeedAndFood Co., Ltd.',
    companyAddress: '85/198 Moo 9, Bang Len, Bang Yai, Nonthaburi 11140',
    companyPhone: 'Tel. 02-0408244 FAX. 02-0408244 ext. 206',
    authTitle: 'Sales Account (Gmail)',
    authDesc: 'Sign in with your Gmail address to associate your sales profile with local quotations.',
    authConnectedLabel: 'Signed in locally',
    authEmailLabel: 'Gmail Address',
    btnSignInGmail: 'Sign in with Gmail',
    btnSignOut: 'Sign Out',
    signInHeaderLabel: 'Sign in Gmail',
    noProductsFound: 'No matching chicken cuts found',
    resetFilter: 'Show All Products',
    savedNoticePrefix: 'Saved document:',
  },
  my: {
    brandName: 'Kai Num Chok ကုမ္ပဏီ',
    brandSub: 'ကြက်သားရောင်းဝယ်ရေးနှင့် ဈေးနှုန်းလွှာစနစ်',
    navProducts: 'ကုန်ပစ္စည်းမှာယူရန်',
    navQuotation: 'ဈေးနှုန်းလွှာ',
    navProductsShort: 'ကုန်ပစ္စည်း',
    navQuotShort: 'ဈေးနှုန်းလွှာ',
    localSaved: 'စက်ထဲတွင်သိမ်းပြီး',
    productsTitle: 'ကြက်သားအစိတ်အပိုင်းများ',
    productsSubtitle: 'SiamFeedAndFood / Kai Num Chok စံနှုန်းဈေးနှုန်း (ဘတ်/ကီလို)',
    searchPlaceholder: 'ကြက်သားအမည် ရှာဖွေရန်...',
    catAll: 'အမျိုးအစားအားလုံး (၂၅ မျိုး)',
    catFresh: 'လတ်ဆတ်သောကြက်သား',
    catOffal: 'ခြေထောက် / အရိုး / ကလီစာ',
    catRoasted: 'ကင်ပြီးသားကြက်သား',
    cartTitle: 'ရွေးချယ်ထားသောစာရင်း',
    clearCart: 'ဖျက်ရန်',
    emptyCart: 'ကုန်ပစ္စည်း မရွေးချယ်ရသေးပါ',
    totalWeight: 'ခန့်မှန်းအလေးချိန်',
    totalAmount: 'စုစုပေါင်းကျသင့်ငွေ',
    btnToQuotation: 'ဈေးနှုန်းလွှာထုတ်ရန်',
    unitKg: 'ကီလို',
    unitPerKg: 'ကီလို',
    quotTitle: 'ဈေးနှုန်းလွှာ / ဈေးနှုန်းကြေညာချက် (69.pdf)',
    quotSubtitle: 'SiamFeedAndFood Co., Ltd. တရားဝင်ဈေးနှုန်းလွှာပုံစံအတိုင်း',
    btnSaveQuot: 'သိမ်းဆည်းရန်',
    btnPrintQuot: 'ပရင့်ထုတ်ရန် / PDF',
    quotModeLabel: 'စာရွက်ပုံစံ',
    quotModePriceSheet: 'ဈေးနှုန်းဇယား ၄ ကော်လံ (PDF ပုံစံ)',
    quotModeOrderQuote: 'မှာယူမှုဈေးနှုန်းလွှာ (အရေအတွက်ပါ)',
    quotLoadAll25: '၂၅ မျိုးလုံးထည့်ရန် (PDF)',
    quotCustomerInfo: 'စာရွက်နှင့် ဖောက်သည်အချက်အလက်',
    quotDocTitleLabel: 'စာရွက်ခေါင်းစဉ်',
    quotDocNo: 'စာရွက်အမှတ်',
    quotIssueDateLabel: 'ထုတ်ပေးသည့်ရက်စွဲ',
    quotCustomerName: 'ဖောက်သည်အမည်',
    quotValidRange: 'ဈေးနှုန်းသက်တမ်း',
    quotAddProduct: 'ကုန်ပစ္စည်းထပ်ထည့်ရန်',
    quotBtnAdd: '+ ထည့်ရန်',
    quotSavedListTitle: 'သိမ်းဆည်းထားသော စာရွက်များ',
    quotLoad: 'ဖွင့်ရန်',
    quotDelete: 'ဖျက်ရန်',
    quotDatePrefix: 'ရက်စွဲ',
    quotToCustomer: 'သို့ / ဖောက်သည်:',
    quotEffectivePrefix: 'အကျုံးဝင်သည့်ရက်စွဲ:',
    colItem: 'အကြောင်းအရာ',
    colPackaging: 'packaging',
    colSize: 'အရွယ်အစား',
    colPriceKg: 'ဘတ်/ကီလို',
    colQty: 'အရေအတွက်',
    colTotal: 'စုစုပေါင်း (฿)',
    colRemove: 'ဖျက်',
    grandTotalLabel: 'စုစုပေါင်း (Grand Total)',
    quotTermsLead: 'မှတ်ချက် ; ဈေးနှုန်းသက်တမ်း',
    quotTermsLines: [
      '; ဈေးနှုန်းသက်တမ်း ၁၅ ရက် (လစဉ် ၁၉ ရက်နှင့် ၉ ရက်တွင် ကြေညာသည်)',
      '; မှာယူရန်ကြိုတင်ချိန်: ပို့ဆောင်မည့်ရက်မတိုင်မီ ၃ ရက်အလို (မွန်းတည့် ၁၂:၀၀ မတိုင်မီ) PO ပေးပို့ရန်',
      '; ထုတ်လုပ်ပြီး ၇ ရက်အတွင်း သုံးစွဲနိုင်သည်',
      '; အနည်းဆုံးမှာယူမှု ၈၀၀ ကီလို (+/-10%)',
      '; ပို့ဆောင်ရက်: တနင်္လာ - သောကြာ',
      '; ငွေချေစနစ်: ပစ္စည်းစစ်ဆေးပြီး ၂ ရက်အတွင်း',
    ],
    quotRegards: 'လေးစားစွာဖြင့်',
    quotSignName: 'Narin Yurayatsamphan',
    quotSignRole: 'ပြည်တွင်းကြက်သားအရောင်းမန်နေဂျာ',
    companyFullName: 'SiamFeedAndFood Co., Ltd.',
    companyAddress: '85/198 M.9 Bang Len, Bang Yai, Nonthaburi 11140',
    companyPhone: 'Tel. 02-0408244 FAX. 02-0408244 ext. 206',
    authTitle: 'အသုံးပြုသူအကောင့် (Gmail)',
    authDesc: 'ဈေးနှုန်းလွှာများကို သိမ်းဆည်းရန် Gmail ဖြင့် ဝင်ရောက်ပါ',
    authConnectedLabel: 'စက်ထဲတွင် ဝင်ရောက်ပြီးပါပြီ',
    authEmailLabel: 'Gmail လိပ်စာ',
    btnSignInGmail: 'Gmail ဖြင့်ဝင်ရောက်ရန်',
    btnSignOut: 'အကောင့်ထွက်ရန်',
    signInHeaderLabel: 'Sign in Gmail',
    noProductsFound: 'ရှာဖွေသော ကုန်ပစ္စည်း မတွေ့ပါ',
    resetFilter: 'အားလုံးပြန်ပြရန်',
    savedNoticePrefix: 'သိမ်းဆည်းပြီးပါပြီ:',
  },
};
