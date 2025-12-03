import React, { useState } from 'react'; 
import { Link } from 'react-router-dom';
import Modal from 'react-modal'; 


// Импортируем иконки
import {
  ChatBubbleLeftRightIcon, 
  BookOpenIcon,            
  PlayCircleIcon,          
  PaperAirplaneIcon, 
  ChatBubbleOvalLeftEllipsisIcon, 
  EnvelopeIcon, 
  PhoneIcon, 
  XMarkIcon,   
  SparklesIcon,
  CheckCircleIcon,
  UserCircleIcon
} from '@heroicons/react/24/outline';
import { ArrowRightIcon } from '@heroicons/react/24/solid'; 

Modal.setAppElement('#root'); // Настройка модального окна

function HomePage() {
  // Состояние для модального окна контактов (из секции "Остались вопросы?")
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const handleContactSubmit = (event) => { /* TODO: Логика отправки формы контактов */ };


  return (
    // Главный контейнер страницы (внутри <main> из Layout.jsx)
    <div>

      {/* --- 1. HERO SECTION --- */}
      <section className="
      text-center px-4 py-28 {/* Горизонтальный отступ */}
      bg-gray-100 {/* Или ваш bg-gray-100 */}
      rounded-lg shadow-sm mb-16
      min-h-[60vh] {/* ЗАДАЕМ МИНИМАЛЬНУЮ ВЫСОТУ (например, 50% экрана) */}
      flex flex-col items-center justify-center {/* ПРИМЕНЯЕМ FLEXBOX ЗДЕСЬ */}
    ">
        <h1 className="text-xl md:text-4xl lg:text-5xl font-solid text-gray-900 mb-6 ">
          Ваш путь к свободному английскому — <br /> выберите свой формат!
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-3xl mx-auto">
          Практикуйте речь с AI, учитесь системно с преподавателями или занимайтесь самостоятельно с бесплатными уроками.
        </p>
        {/* Кнопка CTA, ведущая к секции выбора */}
        <button
          type="button"
          onClick={() => setIsContactModalOpen(true)} // Открывает модалку контактов
          className="inline-block 
                bg-white hover:bg-gray-300 
                text-gray-800 font-solid 
                px-5 py-3 rounded-3xl 
                border border-gray-300
                transition-colors"
        >
          Начать обучение
        </button>
      </section>


      {/* --- 2. СЕКЦИЯ "ВЫБЕРИТЕ СВОЙ ПУТЬ" --- */}
    
      <section className="my-12 py-160px-4 bg-white rounded-lg">
        <div className="max-w-7xl mx-auto">

          {/* Сетка для трех колонок */}
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* --- Колонка 1: Уроки / Платежи --- */}
            <Link
              to="/lessons"
              className="block group rounded-xl transition-all duration-300 ease-in-out" 
            >
              <div className="
    flex flex-col bg-white p-8 rounded-xl shadow-sm border border-gray-200 h-full
    group-hover:shadow-lg group-hover:-translate-y-1 {/* Тень и сдвиг при наведении на Link (group) */}
    transition-all duration-300 ease-in-out {/* Плавность для тени и сдвига */}
  ">

                <h2 className="text-2xl font-semibold text-gray-900 mb-3">Самостоятельное обучение</h2> 
                <p className="text-gray-600 leading-relaxed mb-6"> 
                  Материалы для самостоятельного изучения: аудио, тексты, упражнения для практики восприятия и чтения.
                </p>
                <div className="mt-auto">

                  <hr className="border-gray-100 my-6" />

                  <div className="grid grid-cols-2 gap-4 mt-auto"> 
                    
                    <Link to="/lessons" className="flex items-center text-sm font-medium text-gray-700 bg-gray-50 hover:bg-gray-100 p-3 rounded-md border border-gray-200">
                      <PlayCircleIcon className="w-5 h-5 mr-2 text-gray-500" /> Уроки
                    </Link>
                    <span className="flex items-center text-sm font-medium text-gray-700 bg-gray-50 p-3 rounded-md border border-gray-200">
                      <SparklesIcon className="w-5 h-5 mr-2 text-gray-500" /> Упражнения
                    </span>
                    <span className="flex items-center text-sm font-medium text-gray-700 bg-gray-50 p-3 rounded-md border border-gray-200">
                      <CheckCircleIcon className="w-5 h-5 mr-2 text-gray-500" /> Аудирование
                    </span>
                    <span className="flex items-center text-sm font-medium text-gray-700 bg-gray-50 p-3 rounded-md border border-gray-200">
                      <BookOpenIcon className="w-5 h-5 mr-2 text-gray-500" /> Чтение
                    </span>
                  </div>
                </div>
              </div>
            </Link>




            {/* --- Колонка 2: Курсы / Управление клиентами --- */}
            <Link
              to="/lessons"
              className="block group rounded-xl transition-all duration-300 ease-in-out" // Добавляем group и transition
            >
              {/* 👇 2. Добавляем hover-эффекты к самой карточке 👇 */}
              <div className="
    flex flex-col bg-white p-8 rounded-xl shadow-sm border border-gray-200 h-full
    group-hover:shadow-lg group-hover:-translate-y-1 {/* Тень и сдвиг при наведении на Link (group) */}
    transition-all duration-300 ease-in-out {/* Плавность для тени и сдвига */}
  ">
                <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                  Занятия с преподавателем
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Системное обучение по уровням с преподавателем по нашей уникальной методике. От новичка до профи.
                </p>

                <hr className="border-gray-100 my-6" />

                {/* Превью (как карточка John Doe) */}
                <div className="mt-auto bg-gray-50 border border-gray-200 rounded-lg p-4 shadow-inner">
                  <div className="flex items-center">
                    {/* Замените на реальное фото/аватар */}
                    <UserCircleIcon className="w-10 h-10 text-gray-400 mr-3" />
                    <div>
                      <div className="font-semibold text-gray-800">Мария Блинова</div>
                      <div className="text-sm text-gray-500">Преподаватель - методист {<br />} • Опыт 20+ лет {<br />} • 2000+ учеников</div>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
            {/* --- Колонка 3: AI-Teacher / Global Merchant --- */}
            <Link
              to="/lessons"
              className="block group rounded-xl transition-all duration-300 ease-in-out" // Добавляем group и transition
            >
              {/* 👇 2. Добавляем hover-эффекты к самой карточке 👇 */}
              <div className="
    flex flex-col bg-white p-8 rounded-xl shadow-sm border border-gray-200 h-full
    group-hover:shadow-lg group-hover:-translate-y-1 {/* Тень и сдвиг при наведении на Link (group) */}
    transition-all duration-300 ease-in-out {/* Плавность для тени и сдвига */}
  ">
                <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                  AI-Teacher
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Ваш персональный репетитор для практики диалога, исправлением и объяснением ошибок и с персональным словарем новых слов. Доступен 24/7.
                </p>

                <hr className="border-gray-100 my-6" />

                {/* Список (как Tax Report) */}
                <div className="mt-auto text-sm">
                  {/* 👇 Grid с 2 колонками, отступы между колонками 👇 */}
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2"> {/* gap-y-2 добавляет небольшой вертикальный отступ */}

                    {/* --- Строка 1 --- */}
                    {/* Колонка 1 (Текст слева) */}
                    <span className="text-gray-500 text-left">Практика диалога:</span>
                    {/* Колонка 2 (Текст справа) */}
                    <span className="font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded-full text-right justify-self-end">Доступно</span> {/* text-right + justify-self-end */}

                    {/* --- Строка 2 --- */}
                    <span className="text-gray-500 text-left">Исправление ошибок:</span>
                    <span className="font-medium text-gray-800 text-right justify-self-end">В реальном времени</span>

                    {/* --- Строка 3 --- */}
                    <span className="text-gray-500 text-left">Персональный словарь:</span>
                    <span className="font-medium text-gray-800 text-right justify-self-end">Автоматически</span>

                  </div>
                </div>
              </div>
            </Link>

          </div> {/* Конец сетки */}
        </div> {/* Конец центрирующего контейнера */}
      </section>
      {/* --- ↑↑↑ КОНЕЦ НОВОЙ СЕКЦИИ ↑↑↑ --- */}

      {/* --- 3. НАША УНИКАЛЬНАЯ МЕТОДИКА (Тизер с визуализацией) --- */}
      <section className="py-12 px-4 bg-blue-50 rounded-lg my-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center"> {/* Две колонки */}

          {/* Левая колонка: Текст */}
          <div className="text-center md:text-left md:pl-14">
            <h2 className="text-3xl font-semibold text-gray-900 mb-4">
              В основе обучения — понятная логика
            </h2>
            <p className="text-m text-gray-700 mb-6 max-w-xl md:max-w-none mx-auto">
              Наша уникальная логическая система превращает сложную грамматику в понятные закономерности. Мы учим не заучивать, а понимать язык, формируя прочную базу для уверенной речи без барьера.
            </p>

            {/* Список преимуществ (как в Polar.sh) */}
            <div className="space-y-3 mt-8">
              <div className="flex items-center text-gray-700 text-lg">
                <svg className="w-6 h-6 text-blue-600 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                Понимание, а не зазубривание
              </div>
              <div className="flex items-center text-gray-700 text-lg">
                <svg className="w-6 h-6 text-blue-600 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                Прочная база для уверенной речи
              </div>
              <div className="flex items-center text-gray-700 text-lg">
                <svg className="w-6 h-6 text-blue-600 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                Грамматика становится простой и логичной
              </div>
            </div>

            <Link
              to="/about-school#methodology" // Ссылка на секцию методики
              className="mt-10 inline-block text-blue-600 hover:text-blue-800 font-semibold text-lg"
            >
              Узнать больше о методике →
            </Link>
          </div>

          {/* Правая колонка: Визуализация (SVG) */}
          <div className="relative mt-8 md:mt-0 px-4 md:px-0 flex items-center justify-center">
            {/* 👇 Вставляем SVG-код клубка 👇 */}
            <img
              src="/images/Image.jpg" // <-- ЗАМЕНИТЕ НА НАЗВАНИЕ ВАШЕГО ФАЙЛА
              alt="курс для разговорного английского" // <-- Напишите, что изображено
              className="w-full max-w-sm rounded-lg shadow-md" // Стили для изображения
  />
          </div>

        </div>
      </section>

      {/* --- 4. СТАТИСТИКА --- */}
      {/* Скопировано из AboutSchoolPage, убраны рамки/тени, фон сделан прозрачным */}
      <section className="my-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <dl className="grid grid-cols-1 gap-x-8 gap-y-10 text-center md:grid-cols-3 divide-x divide-gray-200">
            {/* Статистика 1: Опыт */}
            <div className="flex flex-col p-8"> {/* Убраны bg-white, shadow, border */}
              <dt className="order-2 mt-2 text-base leading-6 font-solid text-gray-500">
                Опыта преподавания
              </dt>
              <dd className="order-1 text-5xl font-solid tracking-tight text-gray-600">
                20+ лет
              </dd>
            </div>
            {/* Статистика 2: Студенты */}
            <div className="flex flex-col p-8">
              <dt className="order-2 mt-2 text-base leading-6 font-solid text-gray-500">
                Студентов достигли цели
              </dt>
              <dd className="order-1 text-5xl font-solid tracking-tight text-gray-600">
                2000+
              </dd>
            </div>
            {/* Статистика 3: Экзамены */}
            <div className="flex flex-col p-8">
              <dt className="order-2 mt-2 text-base leading-6 font-solid text-gray-500">
                Сдают экзамены успешно
              </dt>
              <dd className="order-1 text-5xl font-solid tracking-tight text-gray-600">
                95%
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* --- 👇👇👇 ОБНОВЛЕННАЯ СЕКЦИЯ "КУРСЫ" 👇👇👇 --- */}
      <section className="py-16 px-4 bg-white rounded-lg my-16 shadow-sm border border-gray-100"> {/* Добавлены фон/тень/рамка */}
        <div className="max-w-4xl mx-auto text-center"> {/* Центрирование */}

          <h2 className="text-3xl md:text-4xl font-solid text-gray-900 mb-4">
            Перестаньте бояться говорить!{<br />}Базовый курс для уверенного старта. {/* Новый заголовок */}
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Забудьте о хаосе правил! Наш курс объяснит логику языка, научит строить предложения и уверенно использовать простые времена. Идеально для старта с нуля. {/* Новое описание */}
          </p>
          <Link
            to="/courses/beginner" // Ссылка на страницу курса
            className="
            inline-flex items-center justify-center {/* Для центрирования текста и иконки */}
            bg-gray-500 hover:bg-gray-700
            text-white font-solid
            px-6 py-3 rounded-full {/* Закругленная кнопка */}
            transition-colors text-lg shadow-md group {/* Добавлен group для hover-эффекта стрелки */}
          "
          >
            Подробнее {/* Новый текст кнопки */}
            <ArrowRightIcon className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" /> {/* Иконка стрелки */}
          </Link>

        </div>
      </section>
      {/* --- ↑↑↑ КОНЕЦ ОБНОВЛЕННОЙ СЕКЦИИ ↑↑↑ --- */}


      {/* --- 5. (Опционально) Отзывы --- */}
      {/* Здесь можно добавить секцию с отзывами */}

      {/* --- 6. ФИНАЛЬНЫЙ CTA ("Остались вопросы?") --- */}
      <section className="mt-24 mb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden bg-gradient-to-r from-gray-50 to-sky-100 rounded-3xl p-8 sm:p-12 lg:p-16 shadow-sm border border-gray-100">
            <div className="relative z-10 flex flex-col sm:flex-row justify-between items-center gap-8">
              <h2 className="text-3xl font-semibold tracking-tight text-gray-900 text-center sm:text-left">
                Остались вопросы?
              </h2>
              <button
                type="button"
                onClick={() => setIsContactModalOpen(true)} // Открывает модалку контактов
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent rounded-full shadow-sm text-base font-medium text-white bg-blue-500 hover:bg-blue-600 transition-colors whitespace-nowrap group"
              >
                Свяжитесь с нами
                <svg className="ml-2 -mr-1 h-5 w-5 transition-transform group-hover:translate-x-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clipRule="evenodd" /></svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* --- 7. ФУТЕР (Placeholder) --- */}
      <footer className="mt-24 py-8 border-t border-gray-200 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Duolang School. Все права защищены.
        <div className="flex justify-center space-x-6 mt-4">
          {/* Иконки соцсетей (можно скопировать из AboutSchoolPage) */}
          <a href="https://www.instagram.com/duolang.school"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="
            w-10 h-10 rounded-full
            bg-gray-300 text-white
            flex items-center justify-center
            hover:bg-gray-400 hover:text-white
            transition-colors duration-200
  ">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6C8.68629 6 6 8.68629 6 12C6 15.3137 8.68629 18 12 18ZM12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16Z" fill="currentColor" />
              <path d="M18 5C17.4477 5 17 5.44772 17 6C17 6.55228 17.4477 7 18 7C18.5523 7 19 6.55228 19 6C19 5.44772 18.5523 5 18 5Z" fill="currentColor" />
              <path fill-rule="evenodd" clip-rule="evenodd" d="M1.65396 4.27606C1 5.55953 1 7.23969 1 10.6V13.4C1 16.7603 1 18.4405 1.65396 19.7239C2.2292 20.8529 3.14708 21.7708 4.27606 22.346C5.55953 23 7.23969 23 10.6 23H13.4C16.7603 23 18.4405 23 19.7239 22.346C20.8529 21.7708 21.7708 20.8529 22.346 19.7239C23 18.4405 23 16.7603 23 13.4V10.6C23 7.23969 23 5.55953 22.346 4.27606C21.7708 3.14708 20.8529 2.2292 19.7239 1.65396C18.4405 1 16.7603 1 13.4 1H10.6C7.23969 1 5.55953 1 4.27606 1.65396C3.14708 2.2292 2.2292 3.14708 1.65396 4.27606ZM13.4 3H10.6C8.88684 3 7.72225 3.00156 6.82208 3.0751C5.94524 3.14674 5.49684 3.27659 5.18404 3.43597C4.43139 3.81947 3.81947 4.43139 3.43597 5.18404C3.27659 5.49684 3.14674 5.94524 3.0751 6.82208C3.00156 7.72225 3 8.88684 3 10.6V13.4C3 15.1132 3.00156 16.2777 3.0751 17.1779C3.14674 18.0548 3.27659 18.5032 3.43597 18.816C3.81947 19.5686 4.43139 20.1805 5.18404 20.564C5.49684 20.7234 5.94524 20.8533 6.82208 20.9249C7.72225 20.9984 8.88684 21 10.6 21H13.4C15.1132 21 16.2777 20.9984 17.1779 20.9249C18.0548 20.8533 18.5032 20.7234 18.816 20.564C19.5686 20.1805 20.1805 19.5686 20.564 18.816C20.7234 18.5032 20.8533 18.0548 20.9249 17.1779C20.9984 16.2777 21 15.1132 21 13.4V10.6C21 8.88684 20.9984 7.72225 20.9249 6.82208C20.8533 5.94524 20.7234 5.49684 20.564 5.18404C20.1805 4.43139 19.5686 3.81947 18.816 3.43597C18.5032 3.27659 18.0548 3.14674 17.1779 3.0751C16.2777 3.00156 15.1132 3 13.4 3Z" fill="currentColor" />
            </svg> </a>

          <a href="https://t.me/duolang_school"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Telegram"
            className="
            w-10 h-10 rounded-full
            bg-gray-300 text-white
            flex items-center justify-center
            hover:bg-gray-400 hover:text-white
            transition-colors duration-200
            ">
            <svg className="w-6 h-6" viewBox="0 0 24 24" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
              
               <path d="M19.7773,4.42984 C20.8652,3.97177 22.0315,4.8917 21.8394,6.05639 L19.5705,19.8131 C19.3517,21.1395 17.8949,21.9006 16.678,21.2396 C15.6597,20.6865 14.1489,19.8352 12.7873,18.9455 C12.1074,18.5012 10.0255,17.0766 10.2814,16.0625 C10.5002,15.1954 14.0001,11.9375 16.0001,10 C16.7857,9.23893 16.4279,8.79926 15.5001,9.5 C13.1985,11.2383 9.50332,13.8812 8.28136,14.625 C7.20323,15.2812 6.64031,15.3932 5.96886,15.2812 C4.74273,15.0769 3.60596,14.7605 2.67788,14.3758 C1.42351,13.8558 1.48461,12.132 2.67703,11.63 L19.7773,4.42984 Z" fill="currentColor">

               </path>
                  
            </svg>
          </a>
        </div>
      </footer>


      {/* --- Модальное окно для Контактов --- */}
      {/* Скопировано из AboutSchoolPage, но использует isContactModalOpen */}
      <Modal
        isOpen={isContactModalOpen}
        onRequestClose={() => setIsContactModalOpen(false)}
        contentLabel="Способы связи"
        className="relative top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg shadow-xl p-6 sm:p-8 w-full max-w-md border border-gray-200"
        overlayClassName="fixed inset-0 bg-black bg-opacity-60 z-50"
      >
        <button
          onClick={() => setIsContactModalOpen(false)}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
          aria-label="Закрыть"
        >
          <XMarkIcon className="w-6 h-6" />
        </button>
        <h2 className="text-xl font-semibold mb-4">Выберите способ связи:</h2>
        <div className="grid grid-cols-2 gap-4">
          <a href="https://t.me/@ave27eva" className="flex items-center space-x-2 p-3 bg-gray-100 rounded hover:bg-gray-200"><PaperAirplaneIcon className="w-6 h-6 text-blue-500" /><span>Telegram</span></a>
          <a href="viber://..." className="flex items-center space-x-2 p-3 bg-gray-100 rounded hover:bg-gray-200"><ChatBubbleOvalLeftEllipsisIcon className="w-6 h-6 text-purple-500" /><span>Viber</span></a>
          <a href="https://wa.me/37498578071" className="flex items-center space-x-2 p-3 bg-gray-100 rounded hover:bg-gray-200"><ChatBubbleOvalLeftEllipsisIcon className="w-6 h-6 text-green-500" /><span>WhatsApp</span></a>
          <a href="mailto:duolang.project@gmail.com" className="flex items-center space-x-2 p-3 bg-gray-100 rounded hover:bg-gray-200"><EnvelopeIcon className="w-6 h-6 text-red-500" /><span>Email</span></a>
        </div>
        {/* Кнопка "Закрыть" внутри <Modal> больше не нужна, так как есть "X" */}
      </Modal>

    </div> // <-- Конец главного div HomePage
  );
}

export default HomePage;