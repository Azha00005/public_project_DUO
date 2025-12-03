import React from 'react';
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children }) {
  const token = localStorage.getItem('access_token');

  if (!token) {
    // 2a. ЕСЛИ ТОКЕНА НЕТ:
    // "Выкидываем" пользователя на страницу входа.
    // 'replace' - чтобы пользователь не мог нажать "Назад" в браузере
    // и снова попасть на страницу, откуда его выкинуло.
    return <Navigate to="/login" replace />;
  }

  // 2b. ЕСЛИ ТОКЕН ЕСТЬ:
  // Пропускаем пользователя и показываем ему то, что он и хотел
  // (то, что было "обернуто" в этот компонент - 'children')
  return children;
}

export default ProtectedRoute;