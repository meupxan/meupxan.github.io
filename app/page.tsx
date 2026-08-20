const steps = [
  {
    year: "Старт",
    title: "Сатпаев",
    text: "Здесь я родился. Вырос в Караганде, а сейчас живу в Астане.",
  },
  {
    year: "2022",
    title: "Техник-программист",
    text: "Окончил колледж и получил первую профессиональную специальность.",
  },
  {
    year: "Сейчас",
    title: "Учёба продолжается",
    text: "Учусь в Карагандинском национальном исследовательском университете имени академика Е. А. Букетова.",
  },
];

const learningPlan = [
  "Подстроить недельный график под нагрузку курса",
  "Разбирать сложные темы, пока они не станут понятными",
  "Сразу проверять новые знания на рабочих задачах",
];

export default function Home() {
  return (
    <main>
      <section className="hero" id="top" aria-labelledby="hero-title">
        <nav className="hero__nav" aria-label="Навигация по странице">
          <a className="wordmark" href="#top" aria-label="В начало страницы">
            M.
          </a>
          <div className="nav-links">
            <a href="#story">История</a>
            <a href="#direction">Направление</a>
            <a href="#grant">Грант</a>
          </div>
        </nav>

        <div className="hero__content">
          <p className="eyebrow">Кандидат TechOrda · 2026</p>
          <h1 id="hero-title">Мейірхан</h1>
          <p className="hero__lead">
            Работаю бизнес-аналитиком в MacDent. В профессию пришёл через
            практику, а теперь хочу собрать опыт и знания в одну сильную
            систему.
          </p>
          <div className="hero__meta" aria-label="Краткая информация">
            <span>Астана, Казахстан</span>
            <span>Бизнес-аналитик</span>
            <span>@meupxan</span>
          </div>
        </div>

        <a className="scroll-cue" href="#story" aria-label="Перейти к истории">
          Листайте
          <span aria-hidden="true">↓</span>
        </a>
        <div className="hero__mark" aria-hidden="true">01</div>
      </section>

      <section className="story" id="story" aria-labelledby="story-title">
        <div className="section-heading">
          <p className="section-kicker">От Сатпаева до бизнес-анализа</p>
          <h2 id="story-title">Я не планировал короткий путь</h2>
        </div>

        <div className="timeline">
          {steps.map((step, index) => (
            <article className="timeline__item" key={step.title}>
              <span className="timeline__index">0{index + 1}</span>
              <p className="timeline__year">{step.year}</p>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="pivot" aria-labelledby="pivot-title">
        <div className="pivot__number" aria-hidden="true">02</div>
        <div className="pivot__content">
          <p className="section-kicker">Поворот в карьере</p>
          <h2 id="pivot-title">Из поддержки в анализ</h2>
          <p className="pivot__lead">
            В MacDent, компании из Astana Hub, я начинал менеджером технической
            поддержки. Руководство заметило мою инициативу и амбиции и
            предложило перейти в бизнес-анализ.
          </p>
          <p>
            Так я оказался в профессии, которой специально не учился. Пришлось
            разбираться на ходу. Практика дала хороший старт, но знания пока
            собираются по кусочкам. Хочу навести в них порядок.
          </p>
        </div>
      </section>

      <section className="direction" id="direction" aria-labelledby="direction-title">
        <div className="direction__intro">
          <p className="section-kicker">Выбранное направление</p>
          <h2 id="direction-title">
            Системный и бизнес-анализ:
            <br />
            <span>Agile-ориентированный подход</span>
          </h2>
        </div>

        <div className="direction__grid">
          <article className="reason-card reason-card--dark">
            <p className="card-label">Почему этот курс</p>
            <p className="card-quote">
              «У меня уже есть рабочая практика. Теперь нужна база, на которую
              можно уверенно опереться».
            </p>
          </article>
          <article className="reason-card reason-card--light">
            <p className="card-label">Что хочу изменить</p>
            <p>
              Хочу системнее работать с требованиями, лучше видеть связи между
              задачами и увереннее расти в бизнес-анализе. Курс подходит именно
              потому, что знания можно сразу применять в MacDent.
            </p>
          </article>
        </div>
      </section>

      <section className="grant" id="grant" aria-labelledby="grant-title">
        <div className="grant__header">
          <p className="section-kicker">Почему грант нужен сейчас</p>
          <h2 id="grant-title">Знания не останутся в конспекте</h2>
        </div>

        <div className="grant__body">
          <p className="grant__statement">
            Я уже работаю в этой сфере, поэтому смогу проверять материал на
            реальных задачах. В MacDent поддерживают повышение квалификации, а
            я готов подстроить график под курс и выделять столько времени,
            сколько понадобится, чтобы пройти программу до конца.
          </p>

          <div className="plan" aria-label="План обучения">
            <p className="card-label">Как буду учиться</p>
            <ol>
              {learningPlan.map((item, index) => (
                <li key={item}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="goal" aria-labelledby="goal-title">
        <p className="goal__index" aria-hidden="true">03</p>
        <div className="goal__content">
          <p className="section-kicker">После программы</p>
          <h2 id="goal-title">Работать увереннее. Расти дальше.</h2>
          <p>
            Моя цель проста: стать сильнее как бизнес-аналитик и приносить
            MacDent больше пользы. Хочу, чтобы переход в профессию перестал быть
            случайным карьерным поворотом и стал осознанным направлением.
          </p>
        </div>
      </section>

      <footer className="contact" aria-labelledby="contact-title">
        <div>
          <p className="section-kicker">На связи</p>
          <h2 id="contact-title">Давайте знакомиться</h2>
        </div>
        <div className="contact__links">
          <a href="https://t.me/meupxan" target="_blank" rel="noreferrer">
            Telegram <span aria-hidden="true">↗</span>
          </a>
          <a href="https://github.com/meupxan" target="_blank" rel="noreferrer">
            GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
        <p className="contact__note">Мейірхан · Астана · 2026</p>
      </footer>
    </main>
  );
}
