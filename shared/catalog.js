// Данные корневого уровня по макету. Пары контуров — тёмный и синий.
const knowledgeCatalog = {
  navigationRows: [
    { title: 'Все о Saby' },
    { index: 0, title: 'Отчетность', code: 'report' },
    { index: 1, title: 'Бухгалтерия', code: 'bu' },
    { index: 2, title: 'Документооборот', code: 'docs' },
    { index: 3, title: 'Транспорт и логистика', code: 'tms' },
    { index: 12, title: 'Маркировка и госсистемы' },
    { index: 4, title: 'Все о компаниях', code: 'profile' },
    { index: 5, title: 'Торги и закупки', code: 'trade' },
    { index: 6, title: 'CRM для продаж', code: 'crm' },
    { index: 7, title: 'Электронная подпись' },
    { index: 8, title: 'Розница, Horeca и услуги', folder: true },
    { index: 10, title: 'Персонал и коммуникации', folder: true },
    { index: 9, title: 'Отраслевые решения', folder: true },
    { index: 11, title: 'Сервис-деск и администрирование', folder: true },
    { index: 13, title: 'Дополнительные возможности', folder: true },
  ],
  title: 'Руководство пользователя',
  bases: [
    ['Saby Report — Отчетность через интернет', 'M41 19a9 9 0 0 1 18 0 M2 89l14 14 M92 98a9 9 0 0 1 18 0', 'M18 28h15l17 38 17-38h15 M22 45H3q2 36 39 38l-8 17m44-55h19q-2 36-39 38l8 17'],
    ['Saby Bu — Бухгалтерия и учет', 'M6 100a55 55 0 1 1 88 0', 'M31 37h30a14 14 0 0 1 0 28H31m14-28v60M31 76h34'],
    ['Saby Docs — Электронный документооборот', 'M6 104V57l26-26h42v73M6 59h26V31M45 14h47v61', 'M27 81l9 9 22-29'],
    ['Saby TMS — Транспорт и логистика', 'M7 50V29q0-5 5-5h67v28m11-10 14 13M91 83h10M68 84a8 8 0 1 0 16 0 8 8 0 1 0-16 0', 'M7 104V66h42v38M19 66v15l9-5 9 5V66'],
    ['Saby Profile — Всё о компаниях и владельцах', 'M46 15a44 44 0 1 1 0 88 44 44 0 1 1 0-88M14 89l8-13q4-6 10-6h28q6 0 10 6l8 13', 'M46 34a11 11 0 1 1 0 22 11 11 0 1 1 0-22M86 98l8 8'],
    ['Saby Trade — Закупки и торги', 'M17 15h43v72H17zM17 31h43M17 72h43M60 38h45M60 63h45', 'M17 105h43'],
    ['Saby CRM — Управление продажами', 'M11 99v1m24-5v5m24-8v8m24-23v23', 'M4 76h48q29 0 29-31V21M70 36l11-15 11 15'],
    ['Электронная подпись', 'M47 32l34 34-32 32a24 24 0 0 1-34-34z', 'M59 32l14-14 25 25-13 13M70 39l8-8m0 16 8-8']
  ].map(([title, dark, blue]) => ({ title, dark, blue })),
  groups: [
    { title: 'Розница, HoReCa и услуги', children: ['Presto', 'БЗ'], tint: '#fcffea' },
    { title: 'Отраслевые решения', tint: '#ffebfc' },
    { title: 'Персонал и коммуникации', tint: '#fcffea' },
    { title: 'Сервис-деск и администрирование', tint: '#eaf4fe' },
    { title: 'Маркировка и госсистемы', tint: '#fff8eb' },
    { title: 'Дополнительные возможности', children: ['Saby Net'], tint: '#fff8eb' }
  ]
};
