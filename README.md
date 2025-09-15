# DevMarket

**DevMarket** — SaaS платформа для команд і фрілансерів.  
Це повноцінний full-stack проєкт, який дозволяє керувати проектами, вакансіями, портфоліо, оплатами, контрактами, внутрішніми задачами, аналітикою та ролями.

---

## 🚀 Мета проєкту

- Прокачати навички **Laravel API**: routes, controllers, models, migrations, authentication, authorization, queues, jobs, caching, websockets, search, background processing, security hardening.
- Прокачати навички **React + TypeScript**: SPA, API integration, routing, state management.
- Створити повністю **production-ready full-stack проєкт**, який можна використовувати як портфоліо.
- Впровадити реальні практики SaaS-платформ: рольова система, аналітика, платежі, notifications.

---

## 📂 Структура проєкту

/devmarket
├── backend/ # Laravel API
│ ├── app/
│ ├── database/
│ ├── routes/api.php
│ └── ...
├── frontend/ # React + TypeScript SPA
│ ├── src/
│ │ ├── components/
│ │ ├── pages/
│ │ ├── api.ts
│ │ └── App.tsx
│ └── ...
├── docker/ # Docker файли для бекенду, фронта та БД
├── .github/workflows/ # CI/CD (тести, деплой)
└── README.md

---

## ⚙️ Технології

**Backend (Laravel 12)**
- PHP 8.x
- Laravel 12.x
- MySQL / PostgreSQL
- Redis (caching & queues)
- Laravel Sanctum (auth)
- Horizon & Telescope (observability)
- Meilisearch / Scout (search)
- Docker

**Frontend (React SPA)**
- React 18 + TypeScript
- Vite
- React Router DOM
- Axios (API calls)
- TailwindCSS
- Zustand / Redux Toolkit (state management)
- React Query (optional)
- Docker

---

## 🛠️ Запуск проєкту

### Backend
```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
# налаштувати .env (DB, Redis, Sanctum)
php artisan migrate
php artisan serve
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

---

### 🔗 Архітектура
- React SPA <-> Laravel API <-> Database / Redis / Queue
- Frontend робить запити до API (/api/...)
- Laravel обробляє бізнес-логіку, повертає JSON
- Redis / Jobs / Queues обробляють фонові завдання
- WebSockets для нотифікацій та реального часу

---

### ⚡ Функціональні модулі

- Authentication: логін, реєстрація, ролі

- Projects & Tasks: CRUD проектів та задач

- Vacancies & Orders: створення вакансій та замовлень

- Portfolio: профілі користувачів, кейси, відгуки

- Contracts & Payments: підписання контрактів та оплати (Stripe / PayPal)

- Analytics: дашборди для адміністраторів та команд

- Realtime: чати та notifications

- Search: повнотекстовий пошук вакансій та портфоліо

---

### 🔖 Ліцензія

MIT License

---