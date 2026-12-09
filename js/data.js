export const scooterSvgs = {
  city: `<svg width="110" height="76" viewBox="0 0 120 90" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="26" cy="70" r="11"/><circle cx="94" cy="70" r="11"/><path d="M37 70H83"/><path d="M83 70L71 19H60"/><path d="M26 59L37 70"/><path d="M74 28H69"/>
  </svg>`,
  light: `<svg width="110" height="76" viewBox="0 0 120 90" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="28" cy="70" r="9.5"/><circle cx="92" cy="70" r="9.5"/><path d="M38 70H82"/><path d="M82 70L73 18H64"/><path d="M28 60L38 70"/>
  </svg>`,
  offroad: `<svg width="110" height="76" viewBox="0 0 120 90" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="26" cy="68" r="12.5"/><circle cx="94" cy="68" r="12.5"/><path d="M39 68H81"/><path d="M81 68L69 17H58"/><path d="M26 55L39 68"/><path d="M33 62L38 56M82 62L77 56"/>
  </svg>`
};

export const scootersData = [
  {
    id: 1,
    name: "Ninebot KickScooter Max G2",
    category: "city",
    categoryLabel: "Городской",
    speed: 25,
    range: 70,
    power: 450,
    weight: 24.3,
    wheels: "10″ бескамерные",
    suspension: "Двойная пружинная",
    brakes: "Барабанный + E-ABS",
    waterproof: "IPX5",
    description: "Надёжный городской круизер с двойной подвеской, указателями поворота и увеличенным запасом хода.",
    fullOverview: "Ninebot Max G2 создан как универсальный городской круизер для длительных ежедневных маршрутов. Оснащён встроенными поворотниками, системой контроля тяги (TCS) и самовосстанавливающимися 10-дюймовыми шинами.",
    pros: "Высокий реальный запас хода, встроенный блок питания и поворотники.",
    cons: "Масса 24,3 кг затрудняет частую переноску по лестницам без лифта."
  },
  {
    id: 2,
    name: "Xiaomi Electric Scooter 4 Lite",
    category: "light",
    categoryLabel: "Лёгкий",
    speed: 25,
    range: 20,
    power: 300,
    weight: 15.6,
    wheels: "8.5″ пневматические",
    suspension: "Без амортизаторов",
    brakes: "Барабанный + E-ABS",
    waterproof: "IPX4",
    description: "Компактная модель для поездок «последней мили» и удобного провоза в общественном транспорте.",
    fullOverview: "Лёгкий городской самокат для коротких маршрутов от дома до станции метро или офиса. Быстро складывается за 3 секунды и легко помещается в багажник.",
    pros: "Малый вес, простота обслуживания, компактные габариты.",
    cons: "Небольшой запас хода и жёсткость при езде по плитке."
  },
  {
    id: 3,
    name: "Kugoo Kirin G2 Pro",
    category: "offroad",
    categoryLabel: "Внедорожный",
    speed: 45,
    range: 55,
    power: 600,
    weight: 26.7,
    wheels: "9″ внедорожные",
    suspension: "Пружинно-эластомерная",
    brakes: "Дисковые механические",
    waterproof: "IP54",
    description: "Мощный электросамокат с 9-дюймовыми внедорожными покрышками и энергоёмкой подвеской.",
    fullOverview: "Модель для смешанных покрытий, парковых дорожек и брусчатки. Высокий клиренс и широкая дека обеспечивают устойчивость на неровной дороге.",
    pros: "Уверенная тяга на подъёмах, мягкая подвеска и дисковые тормоза.",
    cons: "Требует регулярной подтяжки тормозных тросов и резьбовых соединений."
  },
  {
    id: 4,
    name: "Ninebot KickScooter E2 Plus",
    category: "light",
    categoryLabel: "Лёгкий",
    speed: 25,
    range: 25,
    power: 300,
    weight: 14.4,
    wheels: "8.1″ перфорированные",
    suspension: "Без амортизаторов",
    brakes: "Электронный + барабанный",
    waterproof: "IPX4",
    description: "Лёгкий повседневный самокат с необслуживаемыми шинами и информативным дисплеем.",
    fullOverview: "Практичный самокат начального уровня с литыми перфорированными шинами, которым не страшны проколы. Отлично подходит для ровных велодорожек.",
    pros: "Не боится проколов, весит всего 14,4 кг, доступная цена.",
    cons: "Ограниченный комфорт на грубом асфальте и бордюрах."
  },
  {
    id: 5,
    name: "Halten RS-02",
    category: "offroad",
    categoryLabel: "Внедорожный",
    speed: 55,
    range: 65,
    power: 1200,
    weight: 29.5,
    wheels: "10″ камерные",
    suspension: "Маятниковая рычажная",
    brakes: "Дисковые гидравлические",
    waterproof: "IP54",
    description: "Высокопроизводительный самокат с рычажной подвеской и батареей повышенной ёмкости.",
    fullOverview: "Тяжёлый дальнобойный электросамокат с мощным редукторным или прямым приводом и рычажной амортизацией, рассчитанный на длительные загородные поездки.",
    pros: "Высокая динамика, мягкость хода, большой запас энергии.",
    cons: "Значительный вес и габариты, требует опыта управления и экипировки."
  },
  {
    id: 6,
    name: "Xiaomi Electric Scooter 4 Pro",
    category: "city",
    categoryLabel: "Городской",
    speed: 25,
    range: 55,
    power: 350,
    weight: 17.0,
    wheels: "10″ DuraGel",
    suspension: "Без амортизаторов",
    brakes: "Дисковый задний + E-ABS",
    waterproof: "IPX4",
    description: "Сбалансированный городской самокат с 10-дюймовыми шинами и небольшим весом.",
    fullOverview: "Удачный компромисс между лёгкостью и дальностью хода: благодаря 10-дюймовым самогерметизирующимся шинам DuraGel сглаживает мелкие неровности при массе всего 17 кг.",
    pros: "Отличное соотношение веса и запаса хода, магнитный разъём зарядки.",
    cons: "Отсутствие отдельной механической подвески."
  }
];
