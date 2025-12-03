import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/solid';


function LessonPage() {
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); 
  const { slug } = useParams();

  const [isTranscriptOpen, setIsTranscriptOpen] = useState(true); // Текст открыт
  const [isVocabOpen, setIsVocabOpen] = useState(false);        // Остальные закрыты
  const [isExerciseOpen, setIsExerciseOpen] = useState(false);
  const [isQuestionsOpen, setIsQuestionsOpen] = useState(false);
  const [exerciseData, setExerciseData] = useState([]); // Массив с заданиями
  const [userAnswers, setUserAnswers] = useState({}); // Объект для ответов пользователя 
  const [results, setResults] = useState({});       // Объект для результатов
  const [isChecked, setIsChecked] = useState(false); // Статус проверки


  useEffect(() => {
    async function fetchLesson() {
      setLoading(true); // Показываем загрузку
      setError(null);   // Сбрасываем ошибку
      try {
        console.log('Fetching lesson', slug, `/api/lessons/${slug}`);
        const response = await fetch(`/api/lessons/${slug}`);

        if (!response.ok) {
          let body = null;
          try {
            body = await response.text();
          } catch (e) {
          }
          console.error('Lesson fetch failed', { status: response.status, statusText: response.statusText, body });

          if (response.status === 404) {
            throw new Error("Урок не найден.");
          }
          throw new Error(`Не удалось загрузить урок. (${response.status} ${response.statusText})${body ? ' — ' + body : ''}`);
        }

        const data = await response.json();
        setLesson(data);

        //ПАРСИНГ ДАННЫХ УПРАЖНЕНИЯ 👇 
        if (data.exercise) {
          try {
            const parsedExercise = JSON.parse(data.exercise);
            if (Array.isArray(parsedExercise)) {
              setExerciseData(parsedExercise);
              // Инициализируем ответы пустыми строками
              const initialAnswers = {};
              parsedExercise.forEach((_, index) => {
                initialAnswers[index] = '';
              });
              setUserAnswers(initialAnswers);
              setResults({}); // Сбрасываем результаты
              setIsChecked(false); // Сбрасываем статус проверки
            } else {
              console.error("Exercise data is not an array:", parsedExercise);
              setExerciseData([]); // Ставим пустой массив в случае ошибки
            }
          } catch (parseError) {
            console.error("Failed to parse exercise JSON:", parseError);
            setError("Ошибка в формате данных упражнения."); // Показываем ошибку пользователю
            setExerciseData([]); // Ставим пустой массив
          }
        } else {
          setExerciseData([]); // Упражнения нет
        }
        //КОНЕЦ ПАРСИНГА 

      } catch (err) {
        console.error("Failed to fetch lesson:", err);
        setError(err.message); // Сохраняем ошибку
      } finally {
        setLoading(false); // Убираем загрузку в любом случае
      }
    }
    fetchLesson();
  }, [slug]); // Перезагружать при смене slug

  // ОБРАБОТКА ИЗМЕНЕНИЯ В INPUT 
  const handleAnswerChange = (index, value) => {
    setUserAnswers(prev => ({ ...prev, [index]: value }));
    // Сбрасываем результаты при изменении ответа
    if (isChecked) {
      setIsChecked(false);
      setResults({});
    }
  };

  //НОВАЯ ФУНКЦИЯ: ПРОВЕРКА ОТВЕТОВ 
  const handleCheckAnswers = () => {
    const newResults = {};
    exerciseData.forEach((item, index) => {
      // Сравниваем без учета регистра и пробелов по краям
      const correctAnswer = item.answer.trim().toLowerCase();
      const userAnswer = (userAnswers[index] || '').trim().toLowerCase();
      newResults[index] = userAnswer === correctAnswer;
    });
    setResults(newResults);
    setIsChecked(true); // Устанавливаем статус "Проверено"
  };

  if (loading) return <div className="text-center p-10">Загрузка урока...</div>;
  if (error) return (
    <div className="text-center p-10 text-red-600">
      <p>Ошибка: {error}</p>
      <Link to="/lessons" className="text-blue-600 hover:underline mt-4 inline-block">Вернуться к списку уроков</Link>
    </div>
  );
  if (!lesson) return <div className="text-center p-10">Урок не найден.</div>; // На случай, если что-то пошло не так

  // Структура страницы урока
  return (
    <div className="max-w-3xl mx-auto"> 


      {/* 1. Видео/Аудио плеер (ваш правильный код) */}
      <div className='player-wrapper mb-6 rounded-lg overflow-hidden shadow-sm border border-gray-200 aspect-video'>
        <iframe
          className='react-player' 
          src={lesson.audio_url}    // Прямая ссылка из БД
          width='100%'
          height='100%'
          frameBorder='0'
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          title={lesson.title}
        ></iframe>
      </div>


      {/*Название урока */}
      <h1 className="text-3xl font-semibold mb-2 text-gray-900">{lesson.title}</h1>
      <p className="text-sm text-gray-500 mb-6">Уровень: {lesson.level}</p>

      {/* Разделитель */}
      <hr className="my-8 border-gray-200" />

      {/*Текст (Транскрипт) */}
      <section className="mb-6"> 
        {/* Кнопка для переключения */}
        <button
          onClick={() => setIsTranscriptOpen(!isTranscriptOpen)}
          className="flex justify-between items-center w-full text-left text-2xl font-solid mb-4 text-gray-800 hover:text-blue-600 transition-colors"
        >
          <span>Text</span>
          {isTranscriptOpen ? (
            <ChevronUpIcon className="w-6 h-6 flex-shrink-0" />
          ) : (
            <ChevronDownIcon className="w-6 h-6 flex-shrink-0" />
          )}
        </button>
        {/* Условное отображение контента */}
        {isTranscriptOpen && (
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <ReactMarkdown>{lesson.transcript}</ReactMarkdown>
          </div>
        )}
      </section>

      {/* --- Разделитель --- */}
      <hr className="my-8 border-gray-200" />

      {/*  Словарь - Сворачиваемый */}
      <section className="mb-6">
        <button
          onClick={() => setIsVocabOpen(!isVocabOpen)}
          className="flex justify-between items-center w-full text-left text-2xl font-solid mb-4 text-gray-800 hover:text-blue-600 transition-colors"
        >
          <span>Vocabulary</span>
          {isVocabOpen ? <ChevronUpIcon className="w-6 h-6" /> : <ChevronDownIcon className="w-6 h-6" />}
        </button>
        {isVocabOpen && (
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            {lesson.vocabulary ? (
              <div className="prose max-w-none">
                <ReactMarkdown>{lesson.vocabulary}</ReactMarkdown>
              </div>
            ) : (
              <p className="text-gray-500 italic">Словарь для этого урока пока не добавлен.</p>
            )}</div>
        )}
      </section>

      {/* Разделитель */}
      <hr className="my-8 border-gray-200" />

      {/*  УПРАЖНЕНИЯ  */}
      <section className="mb-6">
        <button
          onClick={() => setIsExerciseOpen(!isExerciseOpen)}
          className="flex justify-between items-center w-full text-left text-2xl font-solid mb-4 text-gray-800 hover:text-blue-600 transition-colors"
        >
          <span>Упражнение: Заполните пропуски</span>
          {isExerciseOpen ? <ChevronUpIcon className="w-6 h-6" /> : <ChevronDownIcon className="w-6 h-6" />}
        </button>
        {isExerciseOpen && (
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            {exerciseData.length > 0 ? (
              <div className="space-y-6"> 
                {exerciseData.map((item, index) => (
                  <div key={index} className="text-lg">
                    <span>{item.part1}</span>
                    <input
                      type="text"
                      value={userAnswers[index] || ''}
                      onChange={(e) => handleAnswerChange(index, e.target.value)}
                      disabled={isChecked} 
                      className={`
                        mx-1 px-2 py-1 border rounded text-lg
                        ${isChecked ? (results[index] ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50') : 'border-gray-300'}
                      `}
                      style={{ minWidth: '80px', display: 'inline-block', verticalAlign: 'baseline' }} // Стили для input
                    />
                    <span>{item.part2}</span>

                    {/* Показываем результат и правильный ответ ПОСЛЕ проверки */}
                    {isChecked && (
                      <div className="text-sm mt-1 ml-2">
                        {results[index] ? (
                          <span className="text-green-600 font-medium">Верно!</span>
                        ) : (
                          <span className="text-red-600 font-medium">
                            Неверно. Правильно: <strong className="font-bold">{item.answer}</strong>
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                ))}
                {/* Кнопка проверки */}
                {!isChecked && exerciseData.length > 0 && (
                  <div className="text-center mt-8">
                    <button
                      onClick={handleCheckAnswers}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-md transition-colors shadow-sm"
                    >
                      Check
                    </button>
                  </div>
                )}
                {/* Кнопка Попробовать снова */}
                {isChecked && exerciseData.length > 0 && (
                  <div className="text-center mt-8">
                    <button
                      onClick={() => {
                        setIsChecked(false);
                        setResults({});
                        // Очищаем ответы пользователя
                        const clearedAnswers = {};
                        exerciseData.forEach((_, index) => { clearedAnswers[index] = ''; });
                        setUserAnswers(clearedAnswers);
                      }}
                      className="bg-gray-500 hover:bg-gray-600 text-white font-semibold px-6 py-2 rounded-md transition-colors shadow-sm"
                    >
                      Попробовать снова
                    </button>
                  </div>
                )}
              </div>
            ) : (
              // Показываем, если данных нет или ошибка формата
              error?.includes("формате данных") ? (
                <p className="text-red-500 italic">{error}</p>
              ) : (
                <p className="text-gray-500 italic">Упражнение для этого урока пока не добавлено.</p>
              )
            )}
          </div>
        )}
      </section>

      {/* Разделитель */}
      <hr className="my-8 border-gray-200" />

      {/* Вопросы к тексту - Сворачиваемые */}
      <section className="mb-10"> 
        <button
          onClick={() => setIsQuestionsOpen(!isQuestionsOpen)}
          className="flex justify-between items-center w-full text-left text-2xl font-solid mb-4 text-gray-800 hover:text-blue-600 transition-colors"
        >
          <span>Questions</span>
          {isQuestionsOpen ? <ChevronUpIcon className="w-6 h-6" /> : <ChevronDownIcon className="w-6 h-6" />}
        </button>
        {isQuestionsOpen && (
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            {lesson.questions ? (
              <div className="prose max-w-none">
                <ReactMarkdown>{lesson.questions}</ReactMarkdown>
              </div>
            ) : (
              <p className="text-gray-500 italic">Вопросы для этого урока пока не добавлены.</p>
            )}
          </div>
        )}
      </section>

    </div> 
  );
}

export default LessonPage;