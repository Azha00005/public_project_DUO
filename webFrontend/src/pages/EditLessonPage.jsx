import React, { useState, useEffect } from 'react'; 
import { useNavigate, useParams } from 'react-router-dom'; 


function EditLessonPage() {
  //. Состояние для хранения данных из ВСЕХ полей формы
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    audio_url: '',
    transcript: '',
    level: '',
    vocabulary: '', 
  exercise: '',   
  questions: '', 
  preview_image_url: '' 
  });

  //Состояния для обратной связи (загрузка, ошибки)
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const navigate = useNavigate(); // Хук для редиректа
  const { slug } = useParams(); 

  //Добавляем useEffect для ЗАГРУЗКИ данных урока
  useEffect(() => {
    async function fetchLessonData() {
      setLoading(true);
      try {
        // Запрос к публичному GET-эндпоинту, токен не нужен
        const response = await fetch(`/api/lessons/${slug}`);
        if (!response.ok) {
          throw new Error('Урок не найден');
        }
        const data = await response.json();
        
        // ЗАПОЛНЯЕМ ФОРМУ данными из базы
        setFormData({
          title: data.title,
          slug: data.slug,
          audio_url: data.audio_url,
          transcript: data.transcript,
          level: data.level,
          vocabulary: data.vocabulary || '',
        exercise: data.exercise || '',   
        questions: data.questions || '',  
        preview_image_url: data.preview_image_url || '' 
        });
        
      } catch (err) {
        setError(err.message);
      }
      setLoading(false);
    }

    fetchLessonData();
  }, [slug]); 


  // Единый обработчик для ВСЕХ полей ввода
  const handleChange = (e) => {
    const { name, value } = e.target;
    
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  //ГЛАВНАЯ ФУНКЦИЯ: Обработка отправки формы
  const handleSubmit = async (e) => {
    e.preventDefault(); // Запретить браузеру перезагружать страницу
    
    setLoading(true);
    setError(null);

    // ПОЛУЧАЕМ ТОКЕН (VIP-браслет) ИЗ ХРАНИЛИЩА
    const token = localStorage.getItem('access_token');

    if (!token) {
      setError("Ошибка: Вы не авторизованы. Войдите в систему.");
      setLoading(false);
      return;
    }

    try {
      //ОТПРАВЛЯЕМ ЗАПРОС НА БЭКЕНД
      const response = await fetch(`/api/lessons/${slug}`, {
        method: 'PUT',
        //ЗАГОЛОВКИ: Указываем, что шлем JSON и ПЕРЕДАЕМ ТОКЕН
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        //ТЕЛО ЗАПРОСА: Превращаем state в JSON-строку
        body: JSON.stringify(formData)
      });

      //Обработка ответа
      if (!response.ok) {
    
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Не удалось создать урок');
      }

      // В случае успеха
      const updatedLesson = await response.json();
      alert(`Урок "${updatedLesson.title}" успешно обновлен!`);
      
    
      navigate('/admin');

    } catch (err) {
      
      setError(err.message);
    } finally {
      setLoading(false); 
    }
  };

  // ИЗМЕНЕНИЕ: Добавляем проверку загрузки в JSX
  if (loading && !formData.title) {
     return <div>Загрузка данных урока...</div>;
  }


  //JSX-разметка (сама форма)
  return (
    <div>
      <h2>Редактировать урок: {formData.title}</h2>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '500px' }}>
        
        <div>
          <label>Название (Title):</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            style={{ width: '100%' }}
          />
        </div>

        <div>
          <label>Ярлык (Slug):</label>
          <input
            type="text"
            name="slug"
            placeholder="naprimer-perviy-urok"
            value={formData.slug}
            onChange={handleChange}
            required
            style={{ width: '100%' }}
          />
        </div>

        <div>
          <label>URL аудио:</label>
          <input
            type="text"
            name="audio_url"
            placeholder="https://.../audio.mp3"
            value={formData.audio_url}
            onChange={handleChange}
            required
            style={{ width: '100%' }}
          />
        </div>

        <div>
          <label>Уровень (Level):</label>
          <input
            type="text"
            name="level"
            placeholder="beginner / intermediate / advanced"
            value={formData.level}
            onChange={handleChange}
            required
            style={{ width: '100%' }}
          />
        </div>

        <div>
          <label>Транскрипт (Transcript):</label>
          <textarea
            name="transcript"
            value={formData.transcript}
            onChange={handleChange}
            required
            rows="10"
            placeholder="Можно использовать Markdown или HTML..."
            style={{ width: '100%' }}
          />
        </div>
        <div>
          <label htmlFor="vocabulary" className="block text-sm font-medium text-gray-700 mb-1">
            Словарь (Vocabulary):
          </label>
          <textarea
            id="vocabulary"
            name="vocabulary"
            value={formData.vocabulary}
            onChange={handleChange} 
            rows="5"
            placeholder="Пример: word - перевод&#10;another - другой"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
            style={{ width: '100%' }} 
          />
          <p className="mt-1 text-xs text-gray-500">Можно использовать Markdown.</p>
        </div>

        {/* Поле для Упражнения */}
        <div>
          <label htmlFor="exercise" className="block text-sm font-medium text-gray-700 mb-1">
            Упражнение (Exercise):
          </label>
          <textarea
            id="exercise"
            name="exercise"
            value={formData.exercise}
            onChange={handleChange}
            rows="5"
            placeholder="Вставьте сюда JSON-массив..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
            style={{ width: '100%' }} 
          />
           <p className="mt-1 text-xs text-gray-500">Только в формате JSON.</p>
        </div>

        {/* Поле для Вопросов */}
        <div>
          <label htmlFor="questions" className="block text-sm font-medium text-gray-700 mb-1">
            Вопросы (Questions):
          </label>
          <textarea
            id="questions"
            name="questions"
            value={formData.questions}
            onChange={handleChange}
            rows="5"
            placeholder="Пример: 1. What color is the fox?&#10;2. ..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
            style={{ width: '100%' }} 
          />
           <p className="mt-1 text-xs text-gray-500">Можно использовать Markdown.</p>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Создание...' : 'Создать урок'}
        </button>

        {error && <p style={{ color: 'red' }}>{error}</p>}

      </form>
    </div>
  );
}

export default EditLessonPage;