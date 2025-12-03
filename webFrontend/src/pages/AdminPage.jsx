import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';



function AdminPage() {
  //Состояние для хранения данных из ВСЕХ полей формы
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    audio_url: '',
    transcript: '',
    level: '',
    vocabulary: '', 
  exercise: '',   
  questions: '',  
  preview_image_url: '', 
  });

  //Состояния для обратной связи (загрузка, ошибки)
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const navigate = useNavigate(); // Хук для редиректа

  //Единый обработчик для ВСЕХ полей ввода
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  //ГЛАВНАЯ ФУНКЦИЯ: Обработка отправки формы
  const handleSubmit = async (e) => {
    e.preventDefault();
    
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
      const response = await fetch(`/api/lessons/`, {
        method: 'POST',
        //ЗАГОЛОВКИ: Указываем, что шлем JSON и ПЕРЕДАЕМ ТОКЕН
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        //ТЕЛО ЗАПРОСА: Превращаем наш state в JSON-строку
        body: JSON.stringify(formData)
      });

      //Обработка ответа
      if (!response.ok) {
        // Если FastAPI вернул ошибку (4xx, 5xx), например "Slug уже занят"
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Не удалось создать урок');
      }

      // В случае успеха
      const newLesson = await response.json();
      alert(`Урок "${newLesson.title}" успешно создан!`);
      
      // Опционально: перенаправить на страницу нового урока
      navigate(`/lesson/${newLesson.slug}`);

    } catch (err) {
      // Поймать ошибку (сеть или ту, что мы "бросили" из response)
      setError(err.message);
    } finally {
      setLoading(false); // В любом случае выключить индикатор загрузки
    }
  };

  // JSX-разметка (сама форма)
  return (
    <div>
      <h2>Добавить новый урок</h2>
      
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
          <label>URL аудио/видео (EMBED):</label> 
          <input
            type="text"
            name="audio_url"
            
            
            placeholder="https://www.youtube.com/embed/VIDEO_ID" 
            
            value={formData.audio_url}
            onChange={handleChange}
            required
            style={{ width: '100%' }}
          />
        </div>
        <div>
  <label>URL картинки превью:</label>
  <input
    type="text"
    name="preview_image_url"
    placeholder="https://.../image.png" 
    value={formData.preview_image_url} 
    onChange={handleChange}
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
    onChange={handleChange} // Используем ту же функцию handleChange
    rows="5" 
    placeholder="Пример: word - перевод&#10;another - другой"
    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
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
    placeholder="Пример: The quick brown __ jumps over..."
    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
  />
   <p className="mt-1 text-xs text-gray-500">Можно использовать Markdown.</p>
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
  />
   <p className="mt-1 text-xs text-gray-500">Можно использовать Markdown.</p>
</div>


        <button type="submit" disabled={loading}>
          {loading ? 'Создание...' : 'Создать урок'}
        </button>

      </form>
    </div>
  );
}

export default AdminPage;