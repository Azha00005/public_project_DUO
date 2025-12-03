import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Modal from 'react-modal'; 
import ReactMarkdown from 'react-markdown';
import { CheckCircleIcon, LightBulbIcon, XMarkIcon, Bars3BottomLeftIcon } from '@heroicons/react/24/solid'; // Или /outline
import { UserIcon, UsersIcon, AcademicCapIcon, SparklesIcon } from '@heroicons/react/24/outline'; // Outline стиль

Modal.setAppElement('#root');


function AboutSchoolPage() {
  const [isTestModalOpen, setIsTestModalOpen] = useState(false);
  const [name, setName] = useState('');
const [email, setEmail] = useState('');
const [phone, setPhone] = useState('');
const [formStatus, setFormStatus] = useState('');

  const handleTestSubmit = async (event) => {
    event.preventDefault();
    setFormStatus('Отправка...'); 

    const leadData = {
        name: name,
        email: email,
        phone: phone,
    };

    try {
        const response = await fetch(`/api/submit_lead`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(leadData),
        });

        if (!response.ok) {
            let errorMsg = 'Ошибка отправки заявки';
            try {
                const errorData = await response.json();
                errorMsg = errorData.detail || errorMsg;
            } catch(e) { /* ignore json parse error */ }
            throw new Error(errorMsg);
        }

        setFormStatus('Заявка успешно отправлена!');
        setName('');
        setEmail('');
        setPhone('');
        setTimeout(() => {
            setIsTestModalOpen(false);
            setFormStatus('');
        }, 2000);

    } catch (error) {
        console.error("Submit error:", error);
        setFormStatus(`Ошибка: ${error.message}`);
    }
};

  return (
    <div className="max-w-7xl mx-auto py-12 px-4"> 
      <div className="bg-white text-black rounded-3xl p-12  mb-16 text-center">
        <h1 className="text-4xl md:text-5xl font-solid mb-6">
          Duolang school <br />
           онлайн школа английского языка с уникальной методикой
        </h1>
        <p className="text-lg text-neutral-600 mb-10 max-w-2xl mx-auto">
          Откройте для себя мир новых возможностей с английским. Наша методика делает обучение простым, эффективным и вдохновляющим.
        </p>
        <button
    type="button" 
    onClick={() => setIsTestModalOpen(true)} 
    className="
                inline-block 
                bg-gray-200 hover:bg-gray-300 
                text-gray-800 font-semibold 
                px-5 py-3 rounded-3xl 
                border border-gray-300
                transition-colors
              " 
  >
    Попробовать бесплатно 
  </button>
      </div>


<div className="max-w-4xl mx-auto">
      <section id="methodology" className="mb-16">
        <h2 className="text-3xl font-semibold text-gray-900 mb-8 text-center">Методика обучения: Понимание Вместо Зубрежки</h2>
        
        <p className="text-lg text-gray-700 mb-6">
          Устали от хаоса английских правил? В Duolang мы используем логическую систему, которая превращает грамматику из сложного набора исключений в понятную карту языка.
          </p>
        

        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">

          <div className="relative pl-16"> 
            <dt className="inline font-semibold text-gray-900">
              <div className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100">
                 <CheckCircleIcon className="h-6 w-6 text-gray-600" aria-hidden="true" />
              </div>
              Все навыки сразу
            </dt>
            <dd className="mt-2 text-base leading-7 text-gray-600"> 
              Мы комплексно развиваем говорение, чтение, письмо и восприятие на слух, последовательно наращивая ваш словарный запас на каждом уровне.
            </dd>
          </div>

          {/* Элемент 2: Логика, а не правила */}
          <div className="relative pl-16">
            <dt className="inline font-semibold text-gray-900">
              <div className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100">
                 <LightBulbIcon className="h-6 w-6 text-gray-600" aria-hidden="true" />
              </div>
              Логика, а не правила
            </dt>
            <dd className="mt-2 text-base leading-7 text-gray-600">
              Вместо заучивания сотен правил, вы поймете **взаимосвязи** и **закономерности** грамматики. Мы объясняем "почему" так, а не просто "как".
            </dd>
          </div>

          {/* Элемент 3: От простого к сложному */}
          <div className="relative pl-16">
            <dt className="inline font-semibold text-gray-900">
              <div className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100">
                <Bars3BottomLeftIcon className="h-6 w-6 text-gray-600" aria-hidden="true" />
              </div>
              От простого к сложному
            </dt>
            <dd className="mt-2 text-base leading-7 text-gray-600">
              Каждая новая тема логично вытекает из предыдущей, создавая **целостную картину** языка и уверенность на каждом шаге.
            </dd>
          </div>

          {/* Элемент 4: Осознанное обучение */}
          <div className="relative pl-16">
            <dt className="inline font-semibold text-gray-900">
              <div className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100">
               <svg className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true"> {/* Пример SVG иконки */}
                 <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
               </svg>
              </div>
              Осознанное обучение
            </dt>
            <dd className="mt-2 text-base leading-7 text-gray-600">
              Понятные схемы, примеры из жизни и анализ ошибок помогут вам не просто запомнить, а **почувствовать** язык.
            </dd>
          </div>

        </div>

        {/* Результат */}
        <div className="mt-10 bg-blue-50 p-6 rounded-lg"> 
          <dd className="text-lg text-gray-800 text-center"> {/* Центрируем текст */}
            <strong>Результат?</strong> 
            <ReactMarkdown>
              
              Вы не просто знаете правила — вы **свободно и грамотно** выражаете свои мысли, **без страха и "языкового барьера"**. Наша система строит прочный фундамент для уверенного общения на английском.
              </ReactMarkdown>
          </dd>
        </div>
      </section>

      </div>

{/*"ПРОВЕРИМ УРОВЕНЬ" */}
      <section id="level-check" className="mt-24 mb-16">
       {/* 1. ГЛАВНЫЙ КОНТЕЙНЕР С ГРАДИЕНТОМ */}
        <div className="
          relative overflow-hidden 
          bg-gradient-to-r from-gray-50 to-sky-100
          rounded-2xl shadow-xl 
          p-8 md:p-16 text-white
          
        " >
<img
            alt="" // Декоративное изображение, alt можно оставить пустым
            loading="lazy" // Ленивая загрузка
            width="919" // Оригинальные размеры 
            height="1351"
            decoding="async"
            src="https://keynote.tailwindui.com/_next/static/media/background-newsletter.488a0204.jpg" 
            className="
              absolute top-0 left-1/2 max-w-none {/* Базовое позиционирование */}
              translate-x-[-50%] translate-y-[-40%] {/* Сдвигаем влево и вверх */}
              lg:translate-x-[-50%] {/* Другой сдвиг на больших экранах */}
              opacity-30 {/* Делаем полупрозрачным */}
              blur-sm {/* Немного размываем */}
              pointer-events-none {/* Картинка не мешает кликам */}
            "
            style={{ color: 'transparent' }} 
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10"> {/* Добавлен z-10 */}
  
            <div>
              <h2 className="text-3xl md:text-4xl font-solid tracking-tight text-gray-900 mb-4">
                Не знаешь какой у тебя уровень английского? Проверим вместе!
              </h2>
              <p className="text-lg text-gray-600">
                На пробном занятии познакомимся, узнаем твой уровень английского и определим с чего стартовать. И дальше - обучение под твои цели, формат и ритм.
              </p>
            </div>

            <div className="mt-8 lg:mt-0">
              
              <div 
                className="flex flex-col sm:flex-row gap-3 p-2 bg-white border border-gray-300 rounded-lg shadow-sm cursor-pointer hover:border-gray-400 transition"
                onClick={() => setIsTestModalOpen(true)} // Open modal on click
              >
                
                <div 
                  className="flex-grow px-4 py-2 text-gray-500 bg-white rounded-md text-left" // Added text-left
                 >
                  Ваши контактные данные...
                </div>
                {/* Button */}
                <button 
                  type="button" 
                  onClick={() => setIsTestModalOpen(true)} 
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-md transition whitespace-nowrap"
                >
                  Записаться
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>


      <section id="founder" className="my-24"> {/* Отступы сверху и снизу */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"> {/* Центрирование */}
          
          {/* Сетка для карточек статистики */}
          <dl className="grid grid-cols-1 gap-x-8 gap-y-10 text-center md:grid-cols-3 divide-x divide-gray-200 ">

            {/* Статистика 1: Опыт */}
            <div className="flex flex-col bg-white p-10">
              <dt className="order-2 mt-2 text-base leading-6 font-medium text-gray-500">
                Опыта преподавания
              </dt>
              <dd className="order-1 text-4xl font-semibold tracking-tight text-black">
                20+ лет
              </dd>
            </div>

            {/* Статистика 2: Студенты */}
            <div className="flex flex-col bg-white p-10">
              <dt className="order-2 mt-2 text-base leading-6 font-medium text-gray-500">
                Студентов достигли своей цели
              </dt>
              <dd className="order-1 text-4xl font-semibold tracking-tight text-black">
                2000+
              </dd>
            </div>

            {/* Статистика 3: Экзамены */}
            <div className="flex flex-col bg-white p-10">
              <dt className="order-2 mt-2 text-base leading-6 font-medium text-gray-500">
                Успешно сдают экзамены (IELTS, TOEFL и др.)
              </dt>
              <dd className="order-1 text-4xl font-semibold tracking-tight text-black">
                95%
              </dd>
            </div>

          </dl>
        </div>
      </section>
      
      {/* Выберите свой формат обучения */}
      <section id="formats" className="my-24"> 
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"> {/* Центрирование */}
          <h2 className="text-3xl font-solid text-gray-900 text-center mb-12">
            Выберите свой формат обучения
          </h2>
          {/* Сетка для карточек форматов */}
          {/* Используем grid, 2 колонки на средних экранах */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

            {/* Формат 1: Индивидуально (Взрослые) */}
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
                <UserIcon className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-xl font-solid text-gray-900">Индивидуально (Взрослые)</h3>
                <p className="mt-1 text-base text-gray-500">
                  Английский для взрослых открывает двери к новым знаниям и возможностям. Максимальное внимание преподавателя и программа под ваши личные цели.
                </p>
              </div>
            </div>

            {/* Формат 2: Индивидуально (Дети/Подростки) */}
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center">
                <SparklesIcon className="w-6 h-6" aria-hidden="true" /> {/* Иконка для детей */}
              </div>
              <div>
                <h3 className="text-xl font-solid text-gray-900">Индивидуально (Дети/Подростки)</h3>
                <p className="mt-1 text-base text-gray-500">
                  Увлекательные занятия, адаптированные под возраст. Помогаем полюбить язык, улучшить оценки и подготовиться к будущему.
                </p>
              </div>
            </div>

            {/* Формат 3: Парные занятия */}
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center">
                 <UsersIcon className="w-6 h-6" aria-hidden="true" /> {/* Иконка для пар */}
              </div>
              <div>
                <h3 className="text-xl font-solid text-gray-900">Парные занятия</h3>
                <p className="mt-1 text-base text-gray-500">
                  Занимайтесь вместе с другом, коллегой или партнером. Эффективно, выгодно и мотивирующе! Общая цель и взаимная поддержка.
                </p>
              </div>
            </div>

            {/* Формат 4: Групповые занятия */}
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-yellow-100 text-yellow-600 rounded-lg flex items-center justify-center">
                 <UsersIcon className="w-6 h-6" aria-hidden="true" /> 
              </div>
              <div>
                <h3 className="text-xl font-solid text-gray-900">Групповые занятия</h3>
                <p className="mt-1 text-base text-gray-500">
                  Динамичное обучение в небольшой группе (до 6 человек). Занятия по 90 минут 2 раза в неделю. Отличная практика общения!
                </p>
              </div>
            </div>

            {/* Формат 5: Подготовка к экзаменам */}
            <div className="flex items-start space-x-4 md:col-span-2"> 
              <div className="flex-shrink-0 w-12 h-12 bg-red-100 text-red-600 rounded-lg flex items-center justify-center">
                <AcademicCapIcon className="w-6 h-6" aria-hidden="true" /> 
              </div>
              <div>
                <h3 className="text-xl font-solid text-gray-900">Подготовка к экзаменам</h3>
                <p className="mt-1 text-base text-gray-500">
                  Целенаправленная подготовка к IELTS, TOEFL, FCE, CAE, CELPIP и другим международным экзаменам. Разбор стратегий и практика всех частей теста.
                </p>
              </div>
            </div>

          </div> {/* Конец сетки */}
        </div>
      </section>

      {/*ОСТАЛИСЬ ВОПРОСЫ?*/}
      <section id="questions" className="mt-24 mb-12"> 
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"> 
          <div className="
            relative overflow-hidden {/* Для позиционирования градиента */}
            bg-gradient-to-r from-gray-50 to-sky-100
            rounded-3xl {/* Большое скругление */}
            p-8 sm:p-12 lg:p-16 {/* Отступы */}
            shadow-sm border border-rose-100 {/* Легкая тень и рамка */}
          ">
            
            <div className="relative z-10 flex flex-col sm:flex-row justify-between items-center gap-8">
             
              <h2 className="text-3xl font-semibold tracking-tight text-gray-900 text-center sm:text-left">
                Остались вопросы?
              </h2>

              {/* Кнопка */}
              <button
                type="button"
                onClick={() => setIsTestModalOpen(true)} // <-- Открывает  модальное окно
                className="
                  inline-flex items-center justify-center 
                  px-6 py-3 
                  border border-transparent rounded-full 
                  shadow-sm 
                  text-base font-medium text-white 
                  bg-blue-500 hover:bg-blue-600 {/* Оранжевая кнопка */}
                  transition-colors 
                  whitespace-nowrap
                  group {/* Для эффекта стрелки */}
                "
              >
                Свяжитесь с нами
                 <svg 
                   className="ml-2 -mr-1 h-5 w-5 transition-transform group-hover:translate-x-1" 
                   xmlns="http://www.w3.org/2000/svg" 
                   viewBox="0 0 20 20" 
                   fill="currentColor" 
                   aria-hidden="true"
                  >
                   <path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clipRule="evenodd" />
                 </svg>
              </button>
            </div>
          </div>
        </div>
      </section>
      {/*КОНЕЦ НОВОЙ СЕКЦИИ */}

{/* Модальное окно для записи на тест */}
      <Modal
        isOpen={isTestModalOpen}
        onRequestClose={() => setIsTestModalOpen(false)}
        contentLabel="Запись на пробное занятие"
        className="relative top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg shadow-xl p-6 sm:p-8 w-full max-w-lg border border-gray-200"
        overlayClassName="fixed inset-0 bg-black bg-opacity-60 z-50" 
      >
        <button
          onClick={() => setIsTestModalOpen(false)}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
          aria-label="Закрыть"
        >
          <XMarkIcon className="w-6 h-6" />
        </button>

        <h2 className="text-xl font-semibold mb-6 text-center">Запишись на бесплатный пробный урок</h2>
        <form onSubmit={handleTestSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Имя</label>
            <input
  type="text"
  id="name"
  name="name"
  required
  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
  placeholder="Ваше имя"
  value={name} 
  onChange={(e) => setName(e.target.value)} 
/>
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              required 
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" 
              placeholder="you@example.com" 
              value={email}
        onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Телефон</label>
            <input 
              type="tel" 
              id="phone" 
              name="phone" 
              required 
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" 
              placeholder="+1234567890" 
              value={phone}
        onChange={(e) => setPhone(e.target.value)}
            />
          </div>
          {formStatus && <p className={`text-center mt-2 ${formStatus.startsWith('Ошибка') ? 'text-red-600' : 'text-green-600'}`}>{formStatus}</p>}
          <div className="pt-4 text-center">
            <button 
              type="submit" 
              className="
              w-full sm:w-auto inline-flex 
              justify-center py-2 px-6 
              border border-transparent shadow-sm text-base font-medium rounded-md text-white bg-blue-600 
              hover:bg-blue-700 
              focus:outline-none 
              focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Записаться
            </button>
          </div>
        </form>
      </Modal>

    </div>
  );
}

export default AboutSchoolPage;