// src/pages/AdminDashboard.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom'; 


function AdminDashboard() {
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  //Инициализируем 'navigate'
  const navigate = useNavigate();

  //Загрузка всех уроков при открытии страницы
  useEffect(() => {
    async function fetchLessons() {
      try {
        const response = await fetch(`/api/lessons/`);
        const data = await response.json();
        setLessons(data);
      } catch (error) {
        setError("Не удалось загрузить уроки");
      }
      setLoading(false);
    }
    fetchLessons();
  }, []); // [] = выполнить 1 раз

  // Функция УДАЛЕНИЯ урока
  const handleDelete = async (slug) => {
    // Подтверждение
    if (!window.confirm("Вы уверены, что хотите удалить этот урок?")) {
      return;
    }

    //Получаем токен
    const token = localStorage.getItem('access_token');
    if (!token) {
      setError("Ошибка авторизации. Войдите снова.");
      return;
    }

    try {
      //Отправляем DELETE запрос
      const response = await fetch(`/api/lessons/${slug}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error('Ошибка при удалении');
      }

      //Обновляем список на странице (убираем удаленный урок)
      setLessons(currentLessons => 
        currentLessons.filter(lesson => lesson.slug !== slug)
      );
      
    } catch (err) {
      setError(err.message);
    }
  };

  const handleLogout = () => {
    //Удаляем "VIP-браслет" из хранилища
    localStorage.removeItem('access_token');
    
    //Перенаправляем пользователя на главную страницу
    navigate('/');
  };

  if (loading) return <div>Загрузка...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;

  return (
    <div>
      <h2>Панель Управления Уроками</h2>
      <div style={{ margin: '10px 0', display: 'flex', gap: '20px' }}>
      <Link to="/admin/new" style={{ margin: '10px', display: 'inline-block' }}>
        + Добавить новый урок
      </Link>

      <button 
          onClick={handleLogout} 
          style={{ color: 'blue', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
        >Выйти (Logout)
        </button>
        </div>
      
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ border: '1px solid #ccc' }}>Название</th>
            <th style={{ border: '1px solid #ccc' }}>Действия</th>
          </tr>
        </thead>
        <tbody>
          {lessons.map(lesson => (
            <tr key={lesson.id}>
              <td style={{ border: '1px solid #ccc' }}>{lesson.title}</td>
              <td style={{ border: '1px solid #ccc' }}>
                
                
                <Link to={`/admin/edit/${lesson.slug}`}>
                  Редактировать
                </Link>
                
                <span style={{ margin: '0 5px' }}>|</span>

                
                <button 
                  onClick={() => handleDelete(lesson.slug)}
                  style={{ color: 'red', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  Удалить
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminDashboard;