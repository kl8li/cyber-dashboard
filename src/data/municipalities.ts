export interface Municipality {
  id: string;
  name: string;
  mayor: { name: string; phone: string };
  deputy1: { name: string; phone: string };
  deputy2: { name: string; phone: string };
}

export const municipalities: Municipality[] = [
  {
    id: "sadawi",
    name: "بلدية الصداوي",
    mayor: { name: "نايف صعفق الدويش", phone: "0554235523" },
    deputy1: { name: "عبد العزيز بن مطلق الجبعاء", phone: "0507939939" },
    deputy2: { name: "عماش بن عبد الله الجبعاء", phone: "0500555125" },
  },
  {
    id: "qaisumah",
    name: "بلدية القيصومة",
    mayor: { name: "محمد مصبح الظفيري", phone: "0506599842" },
    deputy1: { name: "محمد البشري العنزي", phone: "0530179099" },
    deputy2: { name: "مشعل فلاح المطيري", phone: "0555959190" },
  },
  {
    id: "dhibiyah",
    name: "بلدية الذيبية",
    mayor: { name: "خالد عبد الله الحربي", phone: "0504888071" },
    deputy1: { name: "سلمان بن عشوان", phone: "0508888423" },
    deputy2: { name: "فلاح صياف المطيري", phone: "0509691085" },
  },
  {
    id: "sairah",
    name: "بلدية السعيرة",
    mayor: { name: "عبد الله محمد المطيري", phone: "0591161186" },
    deputy1: { name: "محمد مقبول العازمي", phone: "0543332400" },
    deputy2: { name: "ماجد غزاي الرحيمي", phone: "058115511" },
  },
  {
    id: "sharq",
    name: "بلدية شرق",
    mayor: { name: "محمد مهاوش", phone: "0555709569" },
    deputy1: { name: "نواف عبيد المطيري", phone: "0555949595" },
    deputy2: { name: "سعود الحسيني", phone: "0561303331" },
  },
  {
    id: "gharb",
    name: "بلدية غرب",
    mayor: { name: "محمد معجب", phone: "0502777355" },
    deputy1: { name: "بدر الحربي", phone: "0505910818" },
    deputy2: { name: "فيصل المسعر", phone: "0568899929" },
  },
  {
    id: "janoub",
    name: "بلدية جنوب",
    mayor: { name: "شاتي مطيران الشمري", phone: "0500397526" },
    deputy1: { name: "سعود شحاذ الظفيري", phone: "0595055593" },
    deputy2: { name: "خالد حطاب المطيري", phone: "0557905579" },
  },
];

export function getMunicipality(id: string): Municipality | undefined {
  return municipalities.find((m) => m.id === id);
}
