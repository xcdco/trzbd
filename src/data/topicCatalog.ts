import type { SectionId } from "../types";

export interface TopicDefinition {
  topic: string;
  headline: string;
  description: string;
  searchTerms: string[];
  practiceFocus: string[];
}

const topicDefinitions: Record<string, TopicDefinition> = {
  "Big Data": {
    topic: "Big Data",
    headline: "Пойми, когда данные уже требуют распределённого подхода",
    description:
      "Эта тема нужна для устных вопросов про архитектуру данных, масштабирование и отличие Big Data от обычных наборов данных.",
    searchTerms: ["big data", "распредел", "масштаб", "volume", "velocity"],
    practiceFocus: ["Distributed Systems", "Architecture", "Data Engineering"]
  },
  "ETL / ELT": {
    topic: "ETL / ELT",
    headline: "Разбери, где и когда именно преобразуются данные",
    description:
      "Обычно эта тема всплывает вместе с data warehouse, data lake и вопросами про загрузку данных в аналитические системы.",
    searchTerms: ["etl", "elt", "extract", "transform", "load"],
    practiceFocus: ["Architecture", "Data Engineering"]
  },
  "Data Lake": {
    topic: "Data Lake",
    headline: "Зафиксируй разницу между lake и warehouse без путаницы",
    description:
      "Здесь важно уметь объяснить не только хранение сырых данных, но и schema-on-read, гибкость и риски плохого управления.",
    searchTerms: ["data lake", "warehouse", "schema-on-read", "schema-on-write"],
    practiceFocus: ["Architecture", "Data Engineering"]
  },
  Kafka: {
    topic: "Kafka",
    headline: "Пойми роль Kafka как шины событий и буфера между системами",
    description:
      "Полезно для ответов про стриминг, consumer group, партиции и разгрузку связанных сервисов.",
    searchTerms: ["kafka", "consumer group", "партиц", "offset", "stream"],
    practiceFocus: ["Kafka", "Data Engineering", "Architecture"]
  },
  "Batch / Stream": {
    topic: "Batch / Stream",
    headline: "Научись быстро различать пакетную и потоковую обработку",
    description:
      "Частый базовый вопрос, который показывает, понимаешь ли ты требования к задержке, масштабу и сложности системы.",
    searchTerms: ["batch", "stream", "потоков", "пакетн", "стрим"],
    practiceFocus: ["Data Engineering", "Kafka", "Architecture"]
  },
  SQL: {
    topic: "SQL",
    headline: "Собери базу по запросам, структуре данных и типовым операциям",
    description:
      "Этот узел маршрута лучше проходить вместе с EXPLAIN, индексами, транзакциями и оконными функциями.",
    searchTerms: ["sql", "join", "cte", "query", "запрос"],
    practiceFocus: ["SQL"]
  },
  ACID: {
    topic: "ACID",
    headline: "Удержи в голове свойства транзакций и их практический смысл",
    description:
      "ACID часто проверяют не по определению, а через понимание, зачем транзакциям атомарность, согласованность, изоляция и долговечность.",
    searchTerms: ["acid", "транзакц", "consistency", "durability", "атомар"],
    practiceFocus: ["SQL", "Databases"]
  },
  EXPLAIN: {
    topic: "EXPLAIN",
    headline: "Научись читать план запроса и видеть дорогие операции",
    description:
      "Обычно от тебя ждут понимания оптимизатора, последовательности операций и роли статистики и индексов.",
    searchTerms: ["explain", "план", "оптимизатор", "query plan", "cost"],
    practiceFocus: ["SQL"]
  },
  Indexes: {
    topic: "Indexes",
    headline: "Разберись, почему индекс ускоряет чтение и не всегда помогает",
    description:
      "Здесь преподаватели любят ловить на нюансах: выборочность, вставки, обновления и случаи, когда СУБД выберет full scan.",
    searchTerms: ["index", "индекс", "btree", "scan", "full scan"],
    practiceFocus: ["SQL", "Databases"]
  },
  "Window Functions": {
    topic: "Window Functions",
    headline: "Отличай оконные функции от обычной агрегации",
    description:
      "Нужно понимать, когда применяются LAG, ROW_NUMBER, SUM OVER и почему они не схлопывают строки как GROUP BY.",
    searchTerms: ["window", "lag", "row_number", "sum over", "оконн"],
    practiceFocus: ["SQL"]
  },
  Cohort: {
    topic: "Cohort",
    headline: "Отработай логику когорт и когорты первой покупки",
    description:
      "Полезно для практики по удержанию пользователей и для объяснения, почему сравнение по когортам честнее общего среднего.",
    searchTerms: ["cohort", "когорт", "первая покупка", "cohort_index"],
    practiceFocus: ["Analytics"]
  },
  Retention: {
    topic: "Retention",
    headline: "Пойми, как удержание меняется по периодам и что из этого следует",
    description:
      "Важно не просто построить матрицу, а уметь по ней говорить о провале после первой покупки, разнице когорт и качестве продукта.",
    searchTerms: ["retention", "удержан", "cohort", "отток"],
    practiceFocus: ["Analytics"]
  },
  ABC: {
    topic: "ABC",
    headline: "Умей быстро выделять самые ценные группы по вкладу в результат",
    description:
      "Обычно проверяют, знаешь ли ты логику накопленной доли и умеешь ли сделать бизнес-выводы по группам A, B и C.",
    searchTerms: ["abc", "выручк", "накоплен", "группа a", "cum_share"],
    practiceFocus: ["Analytics"]
  },
  RFM: {
    topic: "RFM",
    headline: "Собери в голове три метрики сегментации клиентов",
    description:
      "Тема важна для практики по CRM-аналитике, поиску VIP, спящих клиентов и логике customer segmentation.",
    searchTerms: ["rfm", "recency", "frequency", "monetary", "сегмент"],
    practiceFocus: ["Analytics"]
  },
  Outliers: {
    topic: "Outliers",
    headline: "Научись отличать выброс в данных от реально важного клиента",
    description:
      "Здесь ценится не только поиск выбросов, но и правильная интерпретация: ошибка это, VIP-клиент или редкий паттерн поведения.",
    searchTerms: ["outlier", "выброс", "аномал", "boxplot"],
    practiceFocus: ["Analytics"]
  },
  Regression: {
    topic: "Regression",
    headline: "Закрепи базовый пайплайн прогнозирования числовой цели",
    description:
      "Полезно для задач на линейную регрессию, train/test split, метрики качества и объяснение ограничений модели.",
    searchTerms: ["regression", "регресс", "linear regression", "prediction"],
    practiceFocus: ["ML", "Time Series"]
  },
  Classification: {
    topic: "Classification",
    headline: "Разберись в логике классов, ошибок и метрик качества",
    description:
      "Эта тема чаще встречается в устной части: precision, recall, F1, confusion matrix и несбалансированные классы.",
    searchTerms: ["classification", "классиф", "precision", "recall", "f1"],
    practiceFocus: ["ML"]
  },
  MAE: {
    topic: "MAE",
    headline: "Пойми смысл средней абсолютной ошибки на бытовом уровне",
    description:
      "MAE любят сравнивать с RMSE, поэтому важно не просто помнить формулу, а понимать, что это средний промах в исходных единицах.",
    searchTerms: ["mae", "mean absolute error", "абсолютн"],
    practiceFocus: ["ML", "Time Series"]
  },
  RMSE: {
    topic: "RMSE",
    headline: "Запомни, как RMSE сильнее штрафует крупные ошибки",
    description:
      "Хорошо работает в связке с MAE: преподавателю важно услышать разницу в чувствительности к выбросам.",
    searchTerms: ["rmse", "root mean squared error", "mse", "квадрат"],
    practiceFocus: ["ML", "Time Series"]
  },
  "R²": {
    topic: "R²",
    headline: "Умей объяснять коэффициент детерминации без магии",
    description:
      "Здесь важно связать R² с базовым прогнозом средним значением и отдельно помнить, что отрицательный R² возможен.",
    searchTerms: ["r²", "r2", "коэффициент детерминации", "r squared"],
    practiceFocus: ["ML"]
  },
  "Time Series": {
    topic: "Time Series",
    headline: "Не путай задачу временного ряда с обычным табличным ML",
    description:
      "Сюда входят порядок наблюдений, train/test по времени, лаги, тренд, сезонность и честный прогноз на несколько шагов.",
    searchTerms: ["time series", "временн", "ряд", "forecast"],
    practiceFocus: ["Time Series"]
  },
  "Lag Features": {
    topic: "Lag Features",
    headline: "Пойми, как прошлые значения превращаются в признаки модели",
    description:
      "Эта тема особенно важна для прогноза на 5 шагов вперёд и для защиты от утечки будущего в обучении.",
    searchTerms: ["lag", "лаг", "shift", "предыдущ", "временн"],
    practiceFocus: ["Time Series"]
  },
  Trend: {
    topic: "Trend",
    headline: "Различай общий рост или спад и не путай его с шумом",
    description:
      "Тренд почти всегда спрашивают вместе с сезонностью и выбором модели для временного ряда.",
    searchTerms: ["trend", "тренд", "рост", "спад"],
    practiceFocus: ["Time Series"]
  },
  Seasonality: {
    topic: "Seasonality",
    headline: "Увидь повторяющийся паттерн и свяжи его с лагами",
    description:
      "Здесь важно показать, что ты понимаешь цикличность по неделям, месяцам или другим периодам, а не просто называешь слово.",
    searchTerms: ["seasonality", "сезон", "weekly pattern", "7 days"],
    practiceFocus: ["Time Series"]
  },
  Forecast: {
    topic: "Forecast",
    headline: "Собери логику прогноза на несколько шагов вперёд",
    description:
      "Тема полезна и для регрессии, и для временных рядов: преподаватель обычно ждёт внятный алгоритм, а не только код.",
    searchTerms: ["forecast", "прогноз", "5 days", "iterative"],
    practiceFocus: ["Time Series", "ML"]
  },
  NLP: {
    topic: "NLP",
    headline: "Разберись в базовой обработке текстов до векторизации",
    description:
      "Этот узел собирает всю текстовую часть курса: очистка, токенизация, стоп-слова, лемматизация и признаки.",
    searchTerms: ["nlp", "текст", "token", "tf-idf", "леммат"],
    practiceFocus: ["NLP"]
  },
  "Stop Words": {
    topic: "Stop Words",
    headline: "Пойми, зачем из текста убирают слишком общие слова",
    description:
      "Нужно уметь объяснить, как стоп-слова влияют на шум, словарь и итоговую векторизацию.",
    searchTerms: ["stop words", "стоп-слов", "частые слова", "шум"],
    practiceFocus: ["NLP"]
  },
  Lemmatization: {
    topic: "Lemmatization",
    headline: "Зафиксируй, почему для русского языка лемматизация особенно полезна",
    description:
      "Эта тема помогает объяснять богатую морфологию русского языка и сокращение лишних словоформ в словаре.",
    searchTerms: ["lemmatization", "леммат", "нормальн форма", "русск"],
    practiceFocus: ["NLP"]
  },
  "TF-IDF": {
    topic: "TF-IDF",
    headline: "Пойми, как частота слова превращается в информативный признак",
    description:
      "Тут важна логика TF, IDF и ответ на вопрос, почему TF-IDF обычно лучше простого мешка слов.",
    searchTerms: ["tf-idf", "tfidf", "idf", "bag of words", "мешок слов"],
    practiceFocus: ["NLP"]
  },
  IDF: {
    topic: "IDF",
    headline: "Запомни, как IDF снижает вес слишком общих слов",
    description:
      "Это один из самых любимых микро-вопросов на защите текстовой части билета, поэтому важно уметь ответить простыми словами.",
    searchTerms: ["idf", "inverse document frequency", "редкое слово", "информативн"],
    practiceFocus: ["NLP"]
  }
};

export function getTopicDefinition(topic: string): TopicDefinition {
  return (
    topicDefinitions[topic] ?? {
      topic,
      headline: "Собери по теме теорию, практику и короткие опоры",
      description:
        "Этот фокус-экран собирает всё, что на сайте связано с выбранной темой, чтобы по ней было удобно проходить подготовку отдельно.",
      searchTerms: [topic.toLowerCase()],
      practiceFocus: []
    }
  );
}

export function buildSectionHref(section: SectionId, topic?: null | string) {
  if (typeof window === "undefined") {
    const search = topic ? `?topic=${encodeURIComponent(topic)}` : "";
    return `${search}#${section}`;
  }

  const url = new URL(window.location.href);
  url.search = "";

  if (topic) {
    url.searchParams.set("topic", topic);
  }

  url.hash = section;
  return url.toString();
}

export function buildTopicHref(topic: string) {
  return buildSectionHref("topic", topic);
}

export function getTopicTerms(topic: string) {
  return getTopicDefinition(topic).searchTerms.map((item) => item.toLowerCase());
}

export function matchesTopic(text: string, topic: string) {
  const normalized = text.toLowerCase();
  return getTopicTerms(topic).some((term) => normalized.includes(term));
}

export function getTopicSectionHint(topic: string): SectionId {
  const definition = getTopicDefinition(topic);
  if (definition.practiceFocus.includes("NLP")) {
    return "theory";
  }
  if (
    definition.practiceFocus.includes("Analytics") ||
    definition.practiceFocus.includes("ML") ||
    definition.practiceFocus.includes("Time Series")
  ) {
    return "practice";
  }
  return "theory";
}
