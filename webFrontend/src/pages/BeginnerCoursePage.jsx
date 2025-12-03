import React, { useState } from 'react'; 
import { Link } from 'react-router-dom';
import Modal from 'react-modal'; 
import { CheckCircleIcon, UserCircleIcon, VideoCameraIcon, StarIcon, XMarkIcon } from '@heroicons/react/24/solid'; // Иконки

Modal.setAppElement('#root'); // Настройка модального окна


function BeginnerCoursePage() {
    const [isTestModalOpen, setIsTestModalOpen] = useState(false);

    // Состояния для полей формы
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
            const response = await fetch(`/api/submit_lead`, { // Используем API_URL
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
    <div className="max-w-4xl mx-auto py-12 px-4">

      {/* Заголовок курса */}
      <h1 className="text-4xl md:text-5xl font-semibold text-center mb-4 text-gray-900">
        Базовый курс английского: {<br/>}Строй предложения легко!
      </h1>
      <p className="text-xl text-center text-gray-600 mb-12">
        Хочешь наконец-то понять, как строятся предложения в английском языке и перестать бояться говорить?
      </p>

      {/* Секция: Для кого этот курс */}
      <section className="mb-12 bg-blue-50 p-8 rounded-lg">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">Для кого этот курс?</h2>
        <ul className="space-y-4">
          <li className="flex items-start">
            <CheckCircleIcon className="w-6 h-6 text-blue-600 mr-3 mt-1 flex-shrink-0" />
            <span className="text-lg text-gray-700">Ты только начинаешь учить английский и хочешь сразу научиться думать на языке, а не переводить в голове.</span>
          </li>
          <li className="flex items-start">
            <CheckCircleIcon className="w-6 h-6 text-blue-600 mr-3 mt-1 flex-shrink-0" />
            <span className="text-lg text-gray-700">Учишь язык со школы, но до сих пор путаешься в простом: быть или делать?</span>
          </li>
          <li className="flex items-start">
            <CheckCircleIcon className="w-6 h-6 text-blue-600 mr-3 mt-1 flex-shrink-0" />
            <span className="text-lg text-gray-700">Кажется, что знаешь базовую грамматику, но в разговоре всё равно чувствуешь неуверенность.</span>
          </li>
        </ul>
      </section>

      {/* Секция: Автор курса */}
      <section className="mb-12 text-center">
        <div className="flex items-center justify-center space-x-6 mb-8"> 
    
    {/* Имя автора (слева) */}
    <h2 className="text-3xl font-semibold text-gray-800">Мария Блинова</h2>
    <img
    src="/images/photo_5348025429837086408_y.jpg" 
    alt="Мария Блинова"
    className="
      w-24 h-24           {/* Размер фото (96x96px) */}
      rounded-full        {/* Делает фото круглым */}
      mx-auto             {/* Центрирует фото */}
      mb-4                {/* Отступ снизу */}
      object-cover        {/* Масштабирует фото без искажений */}
      shadow-md           {/* Небольшая тень */}
    "
  />
  </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-left max-w-lg mx-auto text-gray-600">
    <li className="flex items-start">
      <svg className="w-5 h-5 text-blue-500 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2l4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
      Более 2000 студентов
    </li>
    <li className="flex items-start">
      <svg className="w-5 h-5 text-blue-500 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2l4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
      Успешная подготовка к международным экзаменам
    </li>
    <li className="flex items-start">
      <svg className="w-5 h-5 text-blue-500 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2l4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
      Опыт преподавания 20+ лет (или "Объясняет сложное простым языком", если это пункт)
    </li>
    <li className="flex items-start">
      <svg className="w-5 h-5 text-blue-500 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2l4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
      95% студентов поступают в иностранные ВУЗы
    </li>
  </ul>
      </section>

      {/* Секция: Что тебя ждёт */}
      <section className="mb-12">
         <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">Что тебя ждёт на курсе?</h2>
         <p className="text-center text-gray-600 mb-6">5 видеоуроков + бонусный урок с упражнениями, таблицами и лексикой.</p>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg shadow border border-gray-100 flex items-start space-x-3">
              <VideoCameraIcon className="w-6 h-6 text-green-500 flex-shrink-0 mt-1"/>
              <span>Простая схема построения любого предложения.</span>
            </div>
             <div className="bg-white p-6 rounded-lg shadow border border-gray-100 flex items-start space-x-3">
              <VideoCameraIcon className="w-6 h-6 text-green-500 flex-shrink-0 mt-1"/>
              <span>Глагол <code className="bg-gray-200 px-1 rounded">to be</code> во всех временах + упражнения.</span>
            </div>
             <div className="bg-white p-6 rounded-lg shadow border border-gray-100 flex items-start space-x-3">
              <VideoCameraIcon className="w-6 h-6 text-green-500 flex-shrink-0 mt-1"/>
              <span>Present, Past и Future Simple с практикой и лексикой.</span>
            </div>
             <div className="bg-white p-6 rounded-lg shadow border border-gray-100 flex items-start space-x-3">
              <VideoCameraIcon className="w-6 h-6 text-green-500 flex-shrink-0 mt-1"/>
              <span>Разница между <code className="bg-gray-200 px-1 rounded">быть</code> и <code className="bg-gray-200 px-1 rounded">делать</code> (и больше никакой путаницы!).</span>
            </div>
             <div className="bg-white p-6 rounded-lg shadow border border-gray-100 flex items-start space-x-3">
              <VideoCameraIcon className="w-6 h-6 text-green-500 flex-shrink-0 mt-1"/>
              <span>70 неправильных глаголов в удобном списке.</span>
            </div>
             <div className="bg-white p-6 rounded-lg shadow border border-gray-100 flex items-start space-x-3">
              <VideoCameraIcon className="w-6 h-6 text-green-500 flex-shrink-0 mt-1"/>
              <span>Бонус: предлоги времени с практическими заданиями.</span>
            </div>
         </div>
      </section>

      {/* Секция: Результат */}
       <section className="mb-12 bg-gradient-to-r from-blue-50 to-indigo-100 p-8 rounded-lg">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">Результат, который ты получишь:</h2>
        <ul className="space-y-4">
          <li className="flex items-start">
            <StarIcon className="w-6 h-6 text-yellow-500 mr-3 mt-1 flex-shrink-0" />
            <span className="text-lg text-gray-700">Наконец-то поймёшь, как строятся предложения в английском.</span>
          </li>
          <li className="flex items-start">
            <StarIcon className="w-6 h-6 text-yellow-500 mr-3 mt-1 flex-shrink-0" />
            <span className="text-lg text-gray-700">Начнёшь мыслить на английском без постоянных переводов в голове.</span>
          </li>
          <li className="flex items-start">
            <StarIcon className="w-6 h-6 text-yellow-500 mr-3 mt-1 flex-shrink-0" />
            <span className="text-lg text-gray-700">Легко будешь использовать простые времена — настоящее, прошедшее и будущее.</span>
          </li>
           <li className="flex items-start">
            <StarIcon className="w-6 h-6 text-yellow-500 mr-3 mt-1 flex-shrink-0" />
            <span className="text-lg text-gray-700">Освоишь 40 прилагательных, 40 глаголов и 70 неправильных глаголов.</span>
          </li>
           <li className="flex items-start">
            <StarIcon className="w-6 h-6 text-yellow-500 mr-3 mt-1 flex-shrink-0" />
            <span className="text-lg text-gray-700">Получишь доступ к материалам навсегда.</span>
          </li>
        </ul>
        <p className="mt-8 text-center text-lg font-medium text-gray-800">
           После этого курса английский станет понятным и логичным — и ты перестанешь бояться говорить!
        </p>
      </section>

       <div className="text-center">
         <button
            type="button"
            onClick={() => setIsTestModalOpen(true)} 
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-full transition-colors text-lg"
        >
            Узнать подробнее
        </button>
       </div>


        {/* --- Модальное окно для записи --- */}
      <Modal
              isOpen={isTestModalOpen}
              onRequestClose={() => setIsTestModalOpen(false)}
              contentLabel="Запись на курс"
              className="relative top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg shadow-xl p-6 sm:p-8 w-full max-w-lg border border-gray-200"
              overlayClassName="fixed inset-0 bg-black bg-opacity-60 z-50" // Increased z-index
            >
              <button
                onClick={() => setIsTestModalOpen(false)}
                className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
                aria-label="Закрыть"
              >
                <XMarkIcon className="w-6 h-6" />
              </button>
      
              <h2 className="text-xl font-semibold mb-6 text-center">Запишись на курс</h2>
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
                    {/* Отображение статуса отправки */}
                    {formStatus && <p className={`text-center mt-2 ${formStatus.startsWith('Ошибка') ? 'text-red-600' : 'text-green-600'}`}>{formStatus}</p>}
                    <div className="pt-4 text-center">
                        <button
                            type="submit"
                            className="w-full sm:w-auto inline-flex justify-center py-2 px-6 border border-transparent shadow-sm text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                            disabled={formStatus === 'Отправка...'} 
                        >
                            {formStatus === 'Отправка...' ? 'Отправка...' : 'Отправить заявку'}
                        </button>
                    </div>
                </form>
            </Modal>
    </div> 
  );
}

export default BeginnerCoursePage;