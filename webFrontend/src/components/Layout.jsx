import React, { useState } from 'react';
import { NavLink, useLocation, Link } from 'react-router-dom';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';

function Layout({ children }) {
  const location = useLocation();
  const currentPath = location.pathname;

  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  
  const getNavLinkClass = ({ isActive }) => {
    const baseClasses = "flex items-center justify-between w-full px-3 py-2 rounded-md text-sm font-medium";
    if (isActive) {
      return `${baseClasses} bg-gray-100 text-gray-900`;
    } else {
      return `${baseClasses} text-gray-600 hover:bg-gray-50 hover:text-gray-900`;
    }
  };

  const aboutPageNav = (
    <ul className="mt-8 pt-6 border-t border-gray-200 space-y-1">
       <li>
        <a href="#methodology" className="block px-3 py-2 rounded-md text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900">
          Методика
        </a>
      </li>
       <li>
        <a href="#level-check" className="block px-3 py-2 rounded-md text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900">
          Проверить уровень
        </a>
      </li>
        <li>
        <a href="#formats" className="block px-3 py-2 rounded-md text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900">
          Форматы обучения
        </a>
      </li>
       <li>
        <a href="#questions" className="block px-3 py-2 rounded-md text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900">
          Вопросы
        </a>
      </li>
    </ul>
  );

  const defaultNav = (
    <ul className="mt-8 pt-6 border-t border-gray-200 space-y-1">
       <li>
        <NavLink to="/about-school" className={getNavLinkClass}>
          <span>Про школу</span>
          {({ isActive }) => (isActive && <span>&gt;</span>)}
        </NavLink>
      </li>
       <li>
        <NavLink to="/courses/beginner" className={getNavLinkClass}>
          <span>Курс</span>
          {({ isActive }) => (isActive && <span>&gt;</span>)}
        </NavLink>
      </li>
      <li>
        <NavLink to="/contacts" className={getNavLinkClass}>
          <span>Контакты</span>
          {({ isActive }) => (isActive && <span>&gt;</span>)}
        </NavLink>
      </li>
      <li>
        <NavLink to="/ai-teacher" className={getNavLinkClass}>
          <span>AI-Teacher</span>
          {({ isActive }) => (isActive && <span>&gt;</span>)}
        </NavLink>
      </li>
    </ul>
  );


  return (
    <div className="h-screen flex bg-white"> 

      <nav className={`
        fixed inset-y-0 left-0 z-30
        w-56 bg-white p-5 overflow-y-auto border-r
        transform ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        md:relative md:translate-x-0
        transition-transform duration-300 ease-in-out 
      `}>
        <div className="flex justify-between items-center mb-8">
          <Link to="/">
            <span className="font-bold text-lg">DUOLANG project</span>
          </Link>
          <button
            type="button"
            className="md:hidden text-gray-500 hover:text-gray-700" 
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <span className="sr-only">Закрыть меню</span>
            <XMarkIcon className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
        
      
      <ul className="space-y-1">
        <li>
         
          <NavLink to="/about-school" className={getNavLinkClass}>
            <span>Duolang school</span>
            {({ isActive }) => (isActive && <span className="text-gray-400">&gt;</span>)}
          </NavLink>
        </li>
        <li>
          <a
            href="https://t.me/DUOLANG_AI_BOT" 
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between w-full px-3 py-2 rounded-md text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900"
          >
            AI - Teacher
          </a>
        </li>
        <li>
          <NavLink to="/lessons" className={getNavLinkClass}>
            <span>Самостоятельное обучение</span>
            {({ isActive }) => (isActive && <span className="text-gray-400">&gt;</span>)}
          </NavLink>
        </li>
        <li>
          <a
             href="/#questions" 
             onClick={() => setIsMobileMenuOpen(false)}
             className="flex items-center justify-between w-full px-3 py-2 rounded-md text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900"
           >
            Контакты
          </a>
          </li>
      </ul>

       {currentPath === '/about-school' ? (
        aboutPageNav 
      ) : currentPath !== '/lessons' && !currentPath.startsWith('/lesson/') ? (
        defaultNav 
      ) : null }

      </nav>

      <main className="flex-1 overflow-y-auto">
        <div className="md:hidden sticky top-0 z-10 flex items-center justify-between bg-white p-4 border-b"> {/* Только на мобильных */}
          <Link to="/">
            <span className="font-bold text-lg">DUOLANG project</span>
          </Link>
          <button
            type="button"
            className="text-gray-500 hover:text-gray-700"
            onClick={() => setIsMobileMenuOpen(true)} 
          >
            <span className="sr-only">Открыть меню</span>
            <Bars3Icon className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6">{children}</div>
      </main>

      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-20 bg-black bg-opacity-50 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)} 
        ></div>
      )}

    </div>
  );
}

export default Layout;