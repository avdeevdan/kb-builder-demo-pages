const reportPath = ['Все о Saby', 'Отчетность report'];
const articleResults = [
  {
    path: reportPath,
    title: 'Заполнить отчетность по данным учета',
    text: 'Организации, которые ведут учет зарплаты в Saby, могут формировать отчетность по данным учета. Бухгалтеру не нужно заполнять отчеты вручную, достаточно проверить их и, если требуется, скорректировать.\nС 2023 года вступили в силу новые редакции форм отчетности по зарплате.'
  },
  {
    path: reportPath,
    title: 'Заполнить годовую бухгалтерскую отчетность (формы 1-4) по данным учета',
    text: 'Годовая бухгалтерская (финансовая) отчетность содержит сведения об имущественном и финансовом положении организации. Сдается один раз в год, не позднее 31 марта года, следующего за отчетным. Какие формы включает отчетность?\nПредварительная настройка. Чтобы отчетность заполнялась правильно, перед началом работы в Saby укажите реквизиты вашей компании и настройте параметры учетной политики.'
  },
  {
    path: ['Все о Saby', 'Бухгалтерия'],
    title: 'Проверить отчетность для НКО',
    text: 'НКО, как и коммерческие организации, обязаны предоставить отчеты о своей деятельности в контролирующие органы. Кроме того, НКО должны отчитаться по поступлениям и использованию средств целевого финансирования. В Saby отчеты формируются автоматически. Рассмотрим, откуда попадают данные в отчеты по целевому финансированию.'
  },
  {
    path: reportPath,
    title: 'Отчетность через интернет (ЭО)',
    text: 'Налоговая инспекция, Социальный фонд России, Росстат, ФСКАТР (ФСРАР), Росприроднадзор, МВД и Центральный банк принимают отчетность в электронном виде. Как все устроено\n 1. Организация создает отчет в Saby или загружает готовый файл из другой программы. Saby проверяет актуальность формы и правильность заполнения.'
  },
  {
    path: reportPath,
    title: 'API сервиса «Отчетность»',
    text: 'Через API Saby можно отправлять как первичные документы, так и отчеты в госорганы — при условии, что отправка отчета реализована в Saby. Все отправленные файлы доступны в личном кабинете. Как это работает: Чтобы обмениваться первичными документами с госорганами через API, в вашей системе нужно настроить алгоритмы отправки, получения служебных документов и ответов от госорганов.'
  },
  {
    path: ['Бизнес-процессы, проекты, задачи', 'Работа с документами', 'Конструктор задач'],
    title: 'Предоставляем отчетность в банк',
    text: 'Описание: Переменная Default Large. Размер от заголовка @grouping_expander_padding-left_list @offset_2xs @offset_l @offset_2xs Таблица: Описание переменной. Эта переменная определяет стандартный размер для крупных элементов интерфейса. Она используется для обеспечения консистентности размеров элементов в различных частях приложения.'
  }
];

// В макете седьмая карточка повторяет вторую.
const reportResults = [...articleResults, articleResults[1]];

function appendResultText(node, text, pattern) {
  let start = 0;
  for (const match of text.matchAll(pattern)) {
    const mark = document.createElement('mark');
    mark.textContent = match[0];
    node.append(text.slice(start, match.index), mark);
    start = match.index + match[0].length;
  }
  node.append(text.slice(start));
}

function createArticleResults(items, pattern = /(?<!\p{L})отч(?:[её]т|ит)[а-яё]*/giu) {
  const list = document.createElement('ol');
  list.className = 'article-results';
  list.ariaLabel = 'Результаты поиска';
  for (const {path, title, text} of items) {
    const row = document.createElement('li');
    const crumbs = document.createElement('div');
    crumbs.className = 'article-results__path';
    const book = path.length === 2;
    path.forEach((name, index) => {
      if (index) {
        const arrow = document.createElement('img');
        const variant = book ? Number(name === 'Бухгалтерия') : index + 1;
        arrow.src = `widgets/article/breadcrumb-${variant}.svg`;
        arrow.alt = '';
        crumbs.append(arrow);
      }
      const segment = document.createElement('span');
      appendResultText(segment, name, pattern);
      if (book && index) segment.className = 'article-results__book';
      crumbs.append(segment);
    });
    const heading = document.createElement('h3');
    appendResultText(heading, title, pattern);
    const excerpt = document.createElement('div');
    excerpt.className = 'article-results__excerpt';
    appendResultText(excerpt, text, pattern);
    row.append(crumbs, heading, excerpt);
    list.append(row);
  }
  return list;
}
