export const productCategories = [
  ['General_Equipment', '일반기기류'], ['Heat_Cooker', '열조리기기류'],
  ['Distribution_Table__ConveyorSystem', '배식대/컨베이어시스템'], ['Refrigerating_Appliances', '냉장기기류'],
  ['Cleaning_Equipment', '세척기기류'], ['Disinfection_Equipment', '소독기기류'],
  ['Food_Processing_Equipment', '식품가공기기류'], ['Cold_and_Hot_Water_Basin__Exhaust_hood', '취반기기/냉온음수대/배기후드'],
  ['Other_Equipment', '기타기기류'], ['Cooperative_Company', '협력사'],
];

export const navigation = [
  { label: '회사소개', href: '/AboutUs/Greeting', links: [
    ['/AboutUs/Greeting', '인사말'], ['/AboutUs/History', '회사연혁'],
    ['/AboutUs/BusinessItem', '영업종목'], ['/AboutUs/Cretificates', '인증서 및 수상'],
  ] },
  { label: '제품소개', href: '/Introduction_to_Item', links: [
    ['/Introduction_to_Item', '전체 제품 보기'],
    ...productCategories.map(([slug, label]) => ['/Introduction_to_Item/' + slug, label]),
  ] },
  { label: '시공사진', href: '/Performance/ConstructionPhotos', links: [
    ['/Performance/ConstructionPhotos', '시공사진'], ['/Performance/MajorClient', '거래처'],
  ] },
  { label: '고객센터', href: '/ServiceCenter/Notice', links: [
    ['/ServiceCenter/Notice', '공지사항'], ['/ServiceCenter/follow_Management', '사후관리'],
    ['/ServiceCenter/Reference_Room', '자료실'],
  ] },
  { label: '오시는 길', href: '/Direction', links: [] },
];
