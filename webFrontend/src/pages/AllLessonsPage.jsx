import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const INITIAL_VISIBLE_COUNT = 9; // Сколько уроков показывать сначала

function AllLessonsPage() {
  const [allLessons, setAllLessons] = useState([]); // Все загруженные уроки
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Состояния для фильтрации 
  const [selectedLevel, setSelectedLevel] = useState('all'); 
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);

  // Загрузка всех уроков при монтировании
  useEffect(() => {
    async function fetchLessons() {
      setLoading(true); // Показываем загрузку при каждом запросе
      setError(null);
      try {
        // Запрос ВСЕХ уроков с бэкенда
        const response = await fetch(`/api/lessons/`);
        if (!response.ok) throw new Error('Не удалось загрузить уроки');
        const data = await response.json();
        setAllLessons(data);
      } catch (err) {
        console.error("Failed to fetch lessons:", err);
        setError(err.message);
      } finally {
         setLoading(false);
      }
    }
    fetchLessons();
  }, []); 

  // Фильтрация уроков на основе выбранного уровня
  const filteredLessons = allLessons.filter(lesson =>
    selectedLevel === 'all' || lesson.level.toLowerCase() === selectedLevel.toLowerCase()
  );

  // Определяем, какие уроки показывать 
  const lessonsToShow = filteredLessons.slice(0, visibleCount);

  // Функция для кнопки "See More"
  const handleSeeMore = () => {
    setVisibleCount(filteredLessons.length); // Показать все отфильтрованные уроки
  };

   // Функция для смены фильтра
   const handleFilterChange = (level) => {
     setSelectedLevel(level);
     setVisibleCount(INITIAL_VISIBLE_COUNT); // Сбросить количество видимых при смене фильтра
   };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Lessons</h1>

      {/* --- Фильтр по уровням --- */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => handleFilterChange('all')}
          className={`px-4 py-2 rounded-full text-sm font-medium border ${
            selectedLevel === 'all'
              ? 'bg-blue-600 text-white border-blue-600'
              : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
          }`}
        >
          Все уровни
        </button>
        
        {['Level 1', 'Level 2', 'Level 3'].map(level => (
           <button
             key={level}
             onClick={() => handleFilterChange(level.toLowerCase())}
             className={`px-4 py-2 rounded-full text-sm font-medium border ${
               selectedLevel === level.toLowerCase()
                 ? 'bg-blue-600 text-white border-blue-600'
                 : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
             }`}
           >
             {level}
           </button>
        ))}
      </div>

      {/* --- Отображение уроков --- */}
      {loading && <div>Загрузка уроков...</div>}
      {error && <div className="text-red-600">Ошибка: {error}</div>}

      {!loading && !error && (
        <>
          {/* Сетка уроков */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {lessonsToShow.length > 0 ? (
              lessonsToShow.map(lesson => (
                <Link key={lesson.id} to={`/lesson/${lesson.slug}`} className="block group">
                  <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow border border-gray-100 group-hover:-translate-y-1 h-full flex flex-col">
                    {lesson.preview_image_url ? (
  <img 
    src={lesson.preview_image_url} 
    alt={lesson.title}
    className="w-full h-48 object-cover" 
  />
) : (
  <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-400">
    Превью урока (аудио/видео)
  </div>
)}
                    <div className="p-4 flex flex-col flex-grow">
                      <h3 className="font-bold text-lg mb-1">{lesson.title}</h3>
                      <p className="text-gray-600 text-sm mb-3">Уровень: {lesson.level}</p>
                      
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              <p className="md:col-span-2 lg:col-span-3 text-center text-gray-500">Уроки по выбранному уровню не найдены.</p>
            )}
          </div>

          {filteredLessons.length > visibleCount && (
            <div className="text-center mt-10">
              <button
                onClick={handleSeeMore}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-full transition-colors shadow-md"
              >
                Показать еще ({filteredLessons.length - visibleCount})
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default AllLessonsPage;