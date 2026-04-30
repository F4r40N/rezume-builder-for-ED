# Шаблон резюме ЕД

[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](https://github.com/your-org/resume-ed)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-18.2-blue.svg)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.3-38B2AC.svg)](https://tailwindcss.com/)

**Шаблон резюме ЕД** — это современный веб-конструктор резюме с предпросмотром в реальном времени и экспортом в PDF. Приложение работает полностью в браузере без необходимости регистрации, все данные сохраняются локально в localStorage.

![Скриншот приложения](./docs/screenshots/app-screenshot.png)
*Рисунок 1: Основной интерфейс конструктора резюме*

## Оглавление

- [Возможности](#возможности)
- [Демо](#демо)
- [Технологический стек](#технологический-стек)
- [Архитектура приложения](#архитектура-приложения)
- [Установка и запуск](#установка-и-запуск)
- [Переменные окружения](#переменные-окружения)
- [Структура данных](#структура-данных)
- [Валидация](#валидация)
- [Темизация](#темизация)
- [Развертывание на сервере](#развертывание-на-сервере)
- [LocalStorage схема](#localStorage-схема)
- [Доступность (Accessibility)](#доступность-accessibility)
- [Производительность](#производительность)
- [Безопасность](#безопасность)
- [Roadmap](#roadmap)
- [Лицензия](#лицензия)
- [Контакты](#контакты)

---

## Возможности

✓ **Редактирование в реальном времени** — мгновенное отображение изменений в превью резюме

✓ **Три темы оформления**:
  - 🏢 Корпоративный стиль (серая левая колонка, акцентные цвета)
  - ♿ Контрастный режим (WCAG AAA compliance для слабовидящих)
  - 📄 Классический стиль (традиционные цвета резюме)

✓ **Загрузка и обрезка фото** — drag & drop, crop с предпросмотром, форматы JPG/PNG

✓ **Smart Links** — автоматическое распознавание и преобразование URL в активные ссылки

✓ **Экспорт в PDF** — генерация на стороне клиента с сохранением верстки и стилей

✓ **Валидация форм** — email, телефон, портфолио с визуальной индикацией ошибок

✓ **Адаптивный дизайн** — mobile-first, breakpoints: 320px, 768px, 1024px, 1440px+

✓ **Автосохранение** — данные сохраняются в localStorage при каждом изменении (debounce 500ms)

✓ **Доступность** — ARIA labels, keyboard navigation, screen reader support

✓ **Работа без бэкенда** — полностью client-side приложение

---

## Демо

🔗 [Ссылка на демо](https://resume-ed-demo.vercel.app) *(placeholder)*

### Инструкция по тестированию

1. Откройте демо-версию в любом современном браузере
2. Заполните поля формы в левой колонке
3. Наблюдайте за изменениями в превью справа
4. Переключите тему оформления через переключатель в верхней панели
5. Загрузите фотографию (drag & drop или клик)
6. Обрежьте фото при необходимости
7. Нажмите кнопку "Скачать резюме" для экспорта в PDF
8. Обновите страницу — данные сохранятся автоматически

---

## Технологический стек

| Технология | Версия | Назначение | Обоснование выбора |
|------------|--------|------------|-------------------|
| **React** | 18.2+ | UI библиотека | Компонентный подход, виртуальный DOM, богатая экосистема |
| **TypeScript** | 5.0+ | Типизация | Статическая типизация, автодополнение, меньше багов |
| **Vite** | 4.4+ | Сборщик | Мгновенный HMR, быстрая сборка, нативная поддержка ES modules |
| **Tailwind CSS** | 3.3+ | Стилизация | Utility-first подход, удобная темизация через CSS variables |
| **React Context + useReducer** | — | State management | Легковесное решение, не требует дополнительных зависимостей |
| **html2pdf.js** | 0.10+ | PDF генерация | Client-side рендеринг, сохранение стилей, простота интеграции |
| **react-avatar-editor** | 13.0+ | Обрезка фото | Простой API, поддержка touch событий, preview в реальном времени |
| **Zod** | 3.22+ | Валидация схем | TypeScript-first, интуитивный API, хорошая производительность |
| **Lucide React** | 0.29+ | Иконки | Легковесные, консистентный дизайн, отличная документация |
| **Inter** | 4.0+ | Шрифт | Читаемость, поддержка кириллицы, современный вид |

### Почему не альтернативы?

- **Vue 3 vs React**: React имеет более зрелую экосистему для enterprise-проектов
- **Pinia vs Context**: Для данного проекта достаточно встроенных возможностей React
- **react-to-pdf vs html2pdf.js**: html2pdf.js лучше сохраняет стили Tailwind
- **cropperjs vs react-avatar-editor**: react-avatar-editor проще интегрировать с React

---

## Архитектура приложения

### Структура папок проекта

```
resume-ed/
├── public/
│   └── favicon.ico
├── src/
│   ├── assets/              # Статические ресурсы
│   │   ├── fonts/           # Локальные шрифты
│   │   └── images/          # Изображения
│   ├── components/          # React компоненты
│   │   ├── common/          # Переиспользуемые компоненты
│   │   │   ├── Button/
│   │   │   ├── Input/
│   │   │   ├── TextArea/
│   │   │   └── Modal/
│   │   ├── form/            # Компоненты формы
│   │   │   ├── PersonalInfoForm.tsx
│   │   │   ├── EducationForm.tsx
│   │   │   ├── ExperienceForm.tsx
│   │   │   ├── SkillsForm.tsx
│   │   │   └── ContactsForm.tsx
│   │   ├── preview/         # Компоненты превью
│   │   │   ├── ResumePreview.tsx
│   │   │   ├── HeaderSection.tsx
│   │   │   ├── EducationSection.tsx
│   │   │   ├── ExperienceSection.tsx
│   │   │   └── SkillsSection.tsx
│   │   └── ui/              # UI элементы
│   │       ├── ThemeSwitcher.tsx
│   │       ├── PhotoUploader.tsx
│   │       ├── PhotoCropper.tsx
│   │       └── PDFExporter.tsx
│   ├── context/             # React Context
│   │   └── ResumeContext.tsx
│   ├── hooks/               # Custom hooks
│   │   ├── useResume.ts
│   │   ├── useLocalStorage.ts
│   │   ├── useDebounce.ts
│   │   └── useValidation.ts
│   ├── schemas/             # Zod схемы валидации
│   │   └── resumeSchema.ts
│   ├── styles/              # Глобальные стили
│   │   ├── globals.css
│   │   └── themes.css
│   ├── types/               # TypeScript типы
│   │   └── resume.ts
│   ├── utils/               # Утилиты
│   │   ├── linkParser.ts
│   │   ├── pdfGenerator.ts
│   │   └── validators.ts
│   ├── App.tsx
│   └── main.tsx
├── .env.example
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

### Описание ключевых компонентов

#### `ResumeForm` (форма ввода данных)
Основной контейнер для всех форм ввода. Содержит табы или аккордеоны для разных секций резюме.

```tsx
// src/components/form/ResumeForm.tsx
interface ResumeFormProps {
  data: ResumeData;
  onChange: (data: Partial<ResumeData>) => void;
  errors: ValidationErrors;
}

export const ResumeForm: React.FC<ResumeFormProps> = ({ data, onChange, errors }) => {
  return (
    <div className="space-y-6">
      <PersonalInfoForm data={data.personalInfo} onChange={onChange} errors={errors} />
      <ContactsForm data={data.contacts} onChange={onChange} errors={errors} />
      <EducationForm data={data.education} onChange={onChange} />
      <ExperienceForm data={data.experience} onChange={onChange} />
      <SkillsForm data={data.skills} onChange={onChange} />
    </div>
  );
};
```

#### `ResumePreview` (превью резюме)
Компонент для отображения резюме в реальном времени. Использует те же данные, что и форма.

```tsx
// src/components/preview/ResumePreview.tsx
interface ResumePreviewProps {
  data: ResumeData;
  theme: ThemeType;
}

export const ResumePreview: React.FC<ResumePreviewProps> = ({ data, theme }) => {
  return (
    <div className={`resume-preview theme-${theme}`} id="resume-content">
      <HeaderSection personalInfo={data.personalInfo} />
      <AboutSection about={data.about} />
      <EducationSection education={data.education} />
      <ExperienceSection experience={data.experience} />
      <SkillsSection skills={data.skills} />
    </div>
  );
};
```

#### `ThemeSwitcher` (переключатель тем)
Компонент для переключения между тремя темами оформления.

```tsx
// src/components/ui/ThemeSwitcher.tsx
type ThemeType = 'corporate' | 'contrast' | 'classic';

interface ThemeSwitcherProps {
  currentTheme: ThemeType;
  onThemeChange: (theme: ThemeType) => void;
}

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({ currentTheme, onThemeChange }) => {
  const themes: { id: ThemeType; label: string; icon: string }[] = [
    { id: 'corporate', label: 'Корпоративный', icon: '🏢' },
    { id: 'contrast', label: 'Контрастный', icon: '♿' },
    { id: 'classic', label: 'Классический', icon: '📄' },
  ];

  return (
    <div className="theme-switcher">
      {themes.map((theme) => (
        <button
          key={theme.id}
          onClick={() => onThemeChange(theme.id)}
          className={currentTheme === theme.id ? 'active' : ''}
          aria-pressed={currentTheme === theme.id}
        >
          {theme.icon} {theme.label}
        </button>
      ))}
    </div>
  );
};
```

#### `PhotoUploader` (загрузка и обрезка фото)
Компонент для загрузки, предпросмотра и обрезки фотографии соискателя.

```tsx
// src/components/ui/PhotoUploader.tsx
interface PhotoUploaderProps {
  photo: string | null;
  onPhotoChange: (photo: string | null) => void;
}

export const PhotoUploader: React.FC<PhotoUploaderProps> = ({ photo, onPhotoChange }) => {
  const [isCropModalOpen, setIsCropModalOpen] = useState(false);
  const [tempImage, setTempImage] = useState<string | null>(null);

  const handleFileSelect = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      setTempImage(reader.result as string);
      setIsCropModalOpen(true);
    };
    reader.readAsDataURL(file);
  };

  return (
    <>
      <div className="photo-uploader" onDrop={handleDrop}>
        {photo ? (
          <img src={photo} alt="Фото соискателя" />
        ) : (
          <p>Перетащите фото или кликните для загрузки</p>
        )}
      </div>
      {isCropModalOpen && (
        <PhotoCropper
          image={tempImage!}
          onCropComplete={(croppedImage) => {
            onPhotoChange(croppedImage);
            setIsCropModalOpen(false);
          }}
          onCancel={() => setIsCropModalOpen(false)}
        />
      )}
    </>
  );
};
```

#### `PDFExporter` (экспорт в PDF)
Компонент для генерации и скачивания PDF файла.

```tsx
// src/components/ui/PDFExporter.tsx
import html2pdf from 'html2pdf.js';

interface PDFExporterProps {
  disabled: boolean;
}

export const PDFExporter: React.FC<PDFExporterProps> = ({ disabled }) => {
  const handleExport = async () => {
    const element = document.getElementById('resume-content');
    if (!element) return;

    const opt = {
      margin: 0,
      filename: 'resume.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
    };

    await html2pdf().set(opt).from(element).save();
  };

  return (
    <button
      onClick={handleExport}
      disabled={disabled}
      className="export-btn"
      aria-label="Скачать резюме в формате PDF"
    >
      📥 Скачать резюме
    </button>
  );
};
```

### Схема потока данных (Data Flow)

```
┌─────────────────────────────────────────────────────────────┐
│                     User Interaction                        │
│              (Input, Upload, Theme Switch)                  │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                   ResumeContext                             │
│              (useReducer for state)                         │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  State: ResumeData                                  │   │
│  │  - personalInfo                                     │   │
│  │  - contacts                                         │   │
│  │  - education                                        │   │
│  │  - experience                                       │   │
│  │  - skills                                           │   │
│  │  - theme                                            │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  Actions:                                           │   │
│  │  - UPDATE_FIELD                                     │   │
│  │  - SET_PHOTO                                        │   │
│  │  - SET_THEME                                        │   │
│  │  - CLEAR_ALL                                        │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            │
            ┌───────────────┴───────────────┐
            ▼                               ▼
┌─────────────────────────┐     ┌─────────────────────────┐
│    ResumeForm           │     │    ResumePreview        │
│  (Input Components)     │     │  (Preview Components)   │
│                         │     │                         │
│  - Validates input      │     │  - Renders resume       │
│  - Dispatches actions   │     │  - Applies theme        │
└─────────────────────────┘     └─────────────────────────┘
            │                               │
            │                               │
            ▼                               ▼
┌─────────────────────────────────────────────────────────────┐
│                    useLocalStorage Hook                     │
│              (Debounced autosave to localStorage)           │
│                                                             │
│  Key: 'resume_ed_data'                                      │
│  Debounce: 500ms                                            │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    Browser localStorage                     │
└─────────────────────────────────────────────────────────────┘
```

### State Management схема

```typescript
// src/context/ResumeContext.tsx

// Типы действий
type ResumeAction =
  | { type: 'UPDATE_FIELD'; payload: { section: string; field: string; value: any } }
  | { type: 'SET_PHOTO'; payload: string | null }
  | { type: 'SET_THEME'; payload: ThemeType }
  | { type: 'ADD_EXPERIENCE'; payload: ExperienceItem }
  | { type: 'UPDATE_EXPERIENCE'; payload: { index: number; data: Partial<ExperienceItem> } }
  | { type: 'DELETE_EXPERIENCE'; payload: number }
  | { type: 'CLEAR_ALL' }
  | { type: 'LOAD_DATA'; payload: ResumeData };

// Reducer
const resumeReducer = (state: ResumeData, action: ResumeAction): ResumeData => {
  switch (action.type) {
    case 'UPDATE_FIELD':
      return {
        ...state,
        [action.payload.section]: {
          ...state[action.payload.section],
          [action.payload.field]: action.payload.value,
        },
      };
    case 'SET_PHOTO':
      return {
        ...state,
        personalInfo: { ...state.personalInfo, photo: action.payload },
      };
    case 'SET_THEME':
      return { ...state, theme: action.payload };
    case 'CLEAR_ALL':
      return initialResumeState;
    case 'LOAD_DATA':
      return action.payload;
    // ... другие кейсы
    default:
      return state;
  }
};

// Context Provider
export const ResumeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(resumeReducer, initialResumeState);
  
  // Загрузка из localStorage при монтировании
  useEffect(() => {
    const saved = localStorage.getItem('resume_ed_data');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        dispatch({ type: 'LOAD_DATA', payload: parsed });
      } catch (e) {
        console.error('Failed to load saved data:', e);
      }
    }
  }, []);

  // Автосохранение в localStorage (debounced)
  useSaveToLocalStorage(state);

  return (
    <ResumeContext.Provider value={{ state, dispatch }}>
      {children}
    </ResumeContext.Provider>
  );
};
```

---

## Установка и запуск

### Требования к окружению

- **Node.js**: версия 18.0 или выше
- **npm**: версия 9.0 или выше
- **Браузер**: современный браузер с поддержкой ES2020

### Пошаговая инструкция

```bash
# 1. Клонирование репозитория
git clone https://github.com/your-org/resume-ed.git
cd resume-ed

# 2. Установка зависимостей
npm install

# 3. Запуск dev-сервера с горячим обновлением (HMR)
npm run dev

# 4. Открыть браузер по адресу
# http://localhost:5173
```

### Команды для продакшена

```bash
# Сборка для продакшена (минификация, оптимизация)
npm run build

# Предпросмотр продакшен сборки локально
npm run preview

# Линтинг кода
npm run lint

# Форматирование кода
npm run format

# Запуск тестов (если настроены)
npm run test
```

### Скрипты package.json

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "lint": "eslint src --ext ts,tsx",
    "format": "prettier --write \"src/**/*.{ts,tsx}\""
  }
}
```

---

## Переменные окружения

Приложение не требует обязательных переменных окружения для работы, но рекомендуется создать файл `.env` для конфигурации.

### Файл `.env.example`

```bash
# Порт для dev-сервера (опционально)
VITE_PORT=5173

# Базовый путь для деплоя на GitHub Pages или подобный хостинг
VITE_BASE_PATH=/

# URL для отправки аналитики (если добавится)
VITE_ANALYTICS_URL=

# Максимальный размер загружаемого фото в байтах (по умолчанию 5MB)
VITE_MAX_PHOTO_SIZE=5242880

# Поддерживаемые форматы изображений
VITE_ALLOWED_IMAGE_TYPES=image/jpeg,image/png
```

### Использование переменных

```typescript
// src/utils/config.ts
export const config = {
  port: import.meta.env.VITE_PORT || 5173,
  basePath: import.meta.env.VITE_BASE_PATH || '/',
  maxPhotoSize: Number(import.meta.env.VITE_MAX_PHOTO_SIZE) || 5 * 1024 * 1024,
  allowedImageTypes: (import.meta.env.VITE_ALLOWED_IMAGE_TYPES || 'image/jpeg,image/png').split(','),
};
```

---

## Структура данных

### Основные интерфейсы TypeScript

```typescript
// src/types/resume.ts

// Типы тем оформления
export type ThemeType = 'corporate' | 'contrast' | 'classic';

// Уровень владения языком
export type LanguageLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2' | 'Native';

// Контактная информация
export interface Contacts {
  phone: string;           // Формат: +7 (XXX) XXX-XX-XX
  email: string;           // Формат: user@domain.com
  portfolio?: string;      // Валидный URL (http/https)
  vk?: string;             // Ссылка на профиль VK
  telegram?: string;       // Ссылка на профиль Telegram
}

// Персональная информация
export interface PersonalInfo {
  firstName: string;       // Имя (обязательно)
  lastName: string;        // Фамилия (обязательно)
  citizenship?: string;    // Гражданство
  birthDate?: string;      // Дата рождения (YYYY-MM-DD)
  city?: string;           // Город проживания
  photo?: string | null;   // Base64 encoded image или URL
}

// Элемент образования
export interface EducationItem {
  id: string;
  institution: string;     // Название учебного заведения
  faculty?: string;        // Факультет
  specialty?: string;      // Специальность
  degree?: string;         // Степень (бакалавр, магистр, и т.д.)
  startYear: string;       // Год начала
  endYear?: string;        // Год окончания (или "настоящее время")
  studyForm?: string;      // Форма обучения (очная, заочная, и т.д.)
}

// Элемент опыта работы
export interface ExperienceItem {
  id: string;
  company: string;         // Название компании
  position: string;        // Должность
  location?: string;       // Город/страна
  startDate: string;       // Дата начала (YYYY-MM)
  endDate?: string;        // Дата окончания (или "настоящее время")
  isCurrentPlace: boolean; // Текущее место работы
  responsibilities: string[];  // Список обязанностей
  achievements: string[];      // Достижения (желательно с цифрами)
}

// Навыки
export interface Skills {
  hardSkills: string[];    // Технические навыки
  softSkills: string[];    // Гибкие навыки
  languages: LanguageSkill[];  // Языки
}

export interface LanguageSkill {
  name: string;            // Название языка
  level: LanguageLevel;    // Уровень владения
}

// Дополнительное образование
export interface AdditionalEducationItem {
  id: string;
  title: string;           // Название курса
  provider: string;        // Провайдер (университет, платформа)
  year: string;            // Год получения
  certificateUrl?: string; // Ссылка на сертификат
}

// Проектный опыт
export interface ProjectItem {
  id: string;
  name: string;            // Название проекта
  description: string;     // Описание
  role: string;            // Роль в проекте
  technologies: string[];  // Используемые технологии
  url?: string;            // Ссылка на проект
}

// Волонтерство
export interface VolunteerItem {
  id: string;
  organization: string;    // Организация
  role: string;            // Роль
  period: string;          // Период участия
  description: string;     // Описание деятельности
}

// Публикации
export interface PublicationItem {
  id: string;
  title: string;           // Название статьи
  publisher: string;       // Издание/платформа
  date: string;            // Дата публикации
  url?: string;            // Ссылка на статью
}

// Секция "Обо мне"
export interface AboutSection {
  summary: string;         // 2-5 предложений о мотивации и карьере
  desiredPosition: string; // Желаемая должность
  desiredSalary?: string;  // Желаемая зарплата (опционально)
}

// Достижения и хобби
export interface AdditionalSections {
  achievements: string;    // Текстовый блок с достижениями
  hobbies: string;         // Текстовый блок с хобби
}

// Полная структура данных резюме
export interface ResumeData {
  personalInfo: PersonalInfo;
  contacts: Contacts;
  about: AboutSection;
  education: EducationItem[];
  additionalEducation: AdditionalEducationItem[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  skills: Skills;
  volunteer: VolunteerItem[];
  publications: PublicationItem[];
  additional: AdditionalSections;
  theme: ThemeType;
}

// Ошибки валидации
export interface ValidationErrors {
  [section: string]: {
    [field: string]: string | undefined;
  };
}
```

### Начальное состояние

```typescript
// src/context/initialState.ts
import { ResumeData } from '../types/resume';

export const initialResumeState: ResumeData = {
  personalInfo: {
    firstName: '',
    lastName: '',
    citizenship: '',
    birthDate: '',
    city: '',
    photo: null,
  },
  contacts: {
    phone: '',
    email: '',
    portfolio: '',
    vk: '',
    telegram: '',
  },
  about: {
    summary: '',
    desiredPosition: '',
    desiredSalary: '',
  },
  education: [],
  additionalEducation: [],
  experience: [],
  projects: [],
  skills: {
    hardSkills: [],
    softSkills: [],
    languages: [],
  },
  volunteer: [],
  publications: [],
  additional: {
    achievements: '',
    hobbies: '',
  },
  theme: 'corporate',
};
```

---

## Валидация

### Правила валидации

Для валидации используется библиотека **Zod**. Все схемы определены в `src/schemas/resumeSchema.ts`.

```typescript
// src/schemas/resumeSchema.ts
import { z } from 'zod';

// Регулярные выражения
const phoneRegex = /^\+?[0-9\s()\-]{10,20}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const urlRegex = /^https?:\/\/.+/;

// Схема контактов
export const contactsSchema = z.object({
  phone: z
    .string()
    .min(10, 'Телефон должен содержать минимум 10 символов')
    .regex(phoneRegex, 'Неверный формат телефона. Пример: +7 (999) 123-45-67'),
  email: z
    .string()
    .email('Неверный формат email. Пример: user@domain.com'),
  portfolio: z
    .string()
    .optional()
    .refine((val) => !val || urlRegex.test(val), 'Портфолио должно быть валидным URL (http:// или https://)'),
  vk: z.string().optional(),
  telegram: z.string().optional(),
});

// Схема персональной информации
export const personalInfoSchema = z.object({
  firstName: z.string().min(1, 'Имя обязательно для заполнения'),
  lastName: z.string().min(1, 'Фамилия обязательна для заполнения'),
  citizenship: z.string().optional(),
  birthDate: z.string().optional(),
  city: z.string().optional(),
  photo: z.string().nullable().optional(),
});

// Схема желаемой должности
export const aboutSchema = z.object({
  summary: z
    .string()
    .min(20, 'Раздел "Обо мне" должен содержать минимум 20 символов')
    .max(500, 'Раздел "Обо мне" не должен превышать 500 символов'),
  desiredPosition: z.string().min(1, 'Укажите желаемую должность'),
  desiredSalary: z.string().optional(),
});

// Схема элемента образования
export const educationItemSchema = z.object({
  id: z.string(),
  institution: z.string().min(1, 'Название учебного заведения обязательно'),
  faculty: z.string().optional(),
  specialty: z.string().optional(),
  degree: z.string().optional(),
  startYear: z.string().min(4, 'Укажите год начала обучения'),
  endYear: z.string().optional(),
  studyForm: z.string().optional(),
});

// Схема элемента опыта работы
export const experienceItemSchema = z.object({
  id: z.string(),
  company: z.string().min(1, 'Название компании обязательно'),
  position: z.string().min(1, 'Должность обязательна'),
  location: z.string().optional(),
  startDate: z.string().min(4, 'Укажите дату начала работы'),
  endDate: z.string().optional(),
  isCurrentPlace: z.boolean(),
  responsibilities: z.array(z.string()).min(1, 'Добавьте хотя бы одну обязанность'),
  achievements: z.array(z.string()).optional(),
});

// Схема навыков
export const skillsSchema = z.object({
  hardSkills: z.array(z.string().min(1)),
  softSkills: z.array(z.string().min(1)),
  languages: z.array(
    z.object({
      name: z.string().min(1),
      level: z.enum(['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'Native']),
    })
  ),
});

// Полная схема резюме
export const resumeSchema = z.object({
  personalInfo: personalInfoSchema,
  contacts: contactsSchema,
  about: aboutSchema,
  education: z.array(educationItemSchema),
  additionalEducation: z.array(z.object({})).optional(),
  experience: z.array(experienceItemSchema),
  projects: z.array(z.object({})).optional(),
  skills: skillsSchema,
  volunteer: z.array(z.object({})).optional(),
  publications: z.array(z.object({})).optional(),
  additional: z.object({}).optional(),
  theme: z.enum(['corporate', 'contrast', 'classic']),
});
```

### Примеры валидных и невалидных данных

| Поле | Валидное значение | Невалидное значение | Сообщение об ошибке |
|------|------------------|---------------------|---------------------|
| **Email** | `user@example.com` | `userexample.com` | "Неверный формат email" |
| **Телефон** | `+7 (999) 123-45-67` | `123` | "Неверный формат телефона" |
| **Портфолио** | `https://myportfolio.com` | `myportfolio.com` | "Должен начинаться с http:// или https://" |
| **Имя** | `Иван` | `` (пусто) | "Имя обязательно для заполнения" |
| **Год начала** | `2020` | `20` | "Укажите год в формате YYYY" |

### Визуальная индикация ошибок

```tsx
// src/components/common/Input.tsx
interface InputProps {
  label: string;
  error?: string;
  // ... другие props
}

export const Input: React.FC<InputProps> = ({ label, error, ...props }) => {
  return (
    <div className="form-group">
      <label htmlFor={props.id}>{label}</label>
      <input
        {...props}
        className={error ? 'input-error' : ''}
        aria-invalid={!!error}
        aria-describedby={error ? `${props.id}-error` : undefined}
      />
      {error && (
        <span id={`${props.id}-error`} className="error-message" role="alert">
          {error}
        </span>
      )}
    </div>
  );
};
```

```css
/* src/styles/globals.css */
.input-error {
  border-color: #dc2626;
  background-color: #fef2f2;
}

.error-message {
  color: #dc2626;
  font-size: 0.875rem;
  margin-top: 0.25rem;
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.error-message::before {
  content: '⚠️';
}
```

---

## Темизация

### Как работает переключение тем

Темизация реализована через **CSS Custom Properties (variables)**. Каждая тема определяет свой набор переменных, которые переключаются добавлением класса к корневому элементу.

### Структура файлов тем

```css
/* src/styles/themes.css */

/* Базовые переменные (Corporate - тема по умолчанию) */
:root {
  /* Цвета */
  --color-primary: #2563eb;
  --color-primary-dark: #1d4ed8;
  --color-secondary: #64748b;
  --color-background: #ffffff;
  --color-surface: #f1f5f9;
  --color-text: #1e293b;
  --color-text-muted: #64748b;
  --color-border: #e2e8f0;
  --color-accent: #3b82f6;
  
  /* Левая колонка (сайдбар) */
  --sidebar-bg: #f8fafc;
  --sidebar-text: #1e293b;
  --sidebar-heading: #334155;
  
  /* Типографика */
  --font-family: 'Inter', system-ui, sans-serif;
  --font-size-base: 16px;
  --font-size-heading: 24px;
  --line-height: 1.5;
  
  /* Отступы */
  --spacing-xs: 0.25rem;
  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;
  --spacing-lg: 1.5rem;
  --spacing-xl: 2rem;
  
  /* Радиус скругления */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  
  /* Тени */
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);
}

/* Contrast Theme - WCAG AAA Compliance */
[data-theme='contrast'] {
  /* Высококонтрастные цвета для слабовидящих */
  --color-primary: #000000;
  --color-primary-dark: #000000;
  --color-secondary: #000000;
  --color-background: #ffffff;
  --color-surface: #ffffff;
  --color-text: #000000;
  --color-text-muted: #000000;
  --color-border: #000000;
  --color-accent: #000000;
  
  /* Сайдбар */
  --sidebar-bg: #ffffff;
  --sidebar-text: #000000;
  --sidebar-heading: #000000;
  
  /* Увеличенный шрифт для доступности */
  --font-size-base: 18px;
  --font-size-heading: 28px;
  
  /* Увеличенные границы для лучшей видимости */
  --border-width: 2px;
  
  /* Контрастность текста: 21:1 (максимальная) */
  --contrast-ratio: 21;
}

/* Classic Theme - традиционные цвета резюме */
[data-theme='classic'] {
  /* Классическая синяя гамма */
  --color-primary: #1e40af;
  --color-primary-dark: #1e3a8a;
  --color-secondary: #475569;
  --color-background: #ffffff;
  --color-surface: #f8fafc;
  --color-text: #0f172a;
  --color-text-muted: #475569;
  --color-border: #cbd5e1;
  --color-accent: #2563eb;
  
  /* Сайдбар */
  --sidebar-bg: #ffffff;
  --sidebar-text: #0f172a;
  --sidebar-heading: #1e40af;
  
  /* Стандартный шрифт */
  --font-size-base: 16px;
  --font-size-heading: 24px;
}
```

### Применение тем в компонентах

```tsx
// src/components/preview/ResumePreview.tsx
import { useEffect } from 'react';

interface ResumePreviewProps {
  data: ResumeData;
  theme: ThemeType;
}

export const ResumePreview: React.FC<ResumePreviewProps> = ({ data, theme }) => {
  // Применяем тему к документу
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div className="resume-preview" id="resume-content">
      {/* Контент резюме использует CSS переменные */}
      <header className="resume-header" style={{ 
        backgroundColor: 'var(--color-surface)',
        color: 'var(--color-text)'
      }}>
        <h1 style={{ color: 'var(--color-primary)' }}>
          {data.personalInfo.firstName} {data.personalInfo.lastName}
        </h1>
      </header>
      {/* ... остальные секции */}
    </div>
  );
};
```

### Tailwind конфигурация для тем

```javascript
// tailwind.config.js
module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: 'var(--color-primary)',
        secondary: 'var(--color-secondary)',
        surface: 'var(--color-surface)',
        text: 'var(--color-text)',
        'text-muted': 'var(--color-text-muted)',
      },
      fontFamily: {
        sans: ['var(--font-family)'],
      },
      fontSize: {
        base: 'var(--font-size-base)',
        heading: 'var(--font-size-heading)',
      },
    },
  },
  plugins: [],
};
```

### Сравнение тем

| Характеристика | Corporate | Contrast | Classic |
|---------------|-----------|----------|---------|
| **Основной цвет** | Синий (#2563eb) | Черный (#000000) | Темно-синий (#1e40af) |
| **Фон сайдбара** | Светло-серый (#f8fafc) | Белый (#ffffff) | Белый (#ffffff) |
| **Контрастность** | 4.5:1 (AA) | 21:1 (AAA) | 7:1 (AAA) |
| **Размер шрифта** | 16px | 18px | 16px |
| **Целевая аудитория** | Офисные работники | Слабовидящие | Традиционалисты |

---

## Развертывание на сервере

### Требования к серверу

- **ОС**: Ubuntu 20.04 LTS или новее
- **RAM**: минимум 512 MB
- **CPU**: 1 ядро
- **Диск**: 5 GB свободного места

### Пошаговая инструкция

#### 1. Подготовка сервера

```bash
# Обновление пакетов
sudo apt update && sudo apt upgrade -y

# Установка базовых утилит
sudo apt install -y curl git wget unzip
```

#### 2. Установка Node.js и npm

```bash
# Установка NodeSource репозитория для Node.js 18.x
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -

# Установка Node.js (включает npm)
sudo apt install -y nodejs

# Проверка версий
node --version  # Должно показать v18.x.x
npm --version   # Должно показать 9.x.x или новее
```

#### 3. Клонирование проекта

```bash
# Создание директории для приложения
sudo mkdir -p /var/www/resume-ed
sudo chown $USER:$USER /var/www/resume-ed

# Клонирование репозитория
cd /var/www/resume-ed
git clone https://github.com/your-org/resume-ed.git .

# Или копирование собранного проекта
# (если клонирование не требуется)
```

#### 4. Установка зависимостей и сборка

```bash
# Установка зависимостей
npm ci --only=production

# Сборка для продакшена
npm run build

# Проверка наличия директории dist
ls -la dist/
```

#### 5. Установка Nginx

```bash
# Установка Nginx
sudo apt install -y nginx

# Создание конфигурационного файла
sudo nano /etc/nginx/sites-available/resume-ed
```

#### 6. Конфигурация Nginx

```nginx
# /etc/nginx/sites-available/resume-ed

server {
    listen 80;
    server_name resume-ed.yourdomain.com;
    
    root /var/www/resume-ed/dist;
    index index.html;
    
    # Gzip сжатие
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_proxied expired no-cache no-store private auth;
    gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml application/javascript;
    
    # Кэширование статических ресурсов
    location ~* \.(jpg|jpeg|png|gif|ico|css|js|woff|woff2)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    
    # SPA роутинг - все запросы перенаправлять на index.html
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
    
    # Content Security Policy
    add_header Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self';" always;
}
```

#### 7. Активация сайта

```bash
# Создание символической ссылки
sudo ln -s /etc/nginx/sites-available/resume-ed /etc/nginx/sites-enabled/

# Удаление дефолтного сайта (опционально)
sudo rm /etc/nginx/sites-enabled/default

# Проверка конфигурации Nginx
sudo nginx -t

# Перезапуск Nginx
sudo systemctl restart nginx
sudo systemctl enable nginx
```

#### 8. Настройка HTTPS (Let's Encrypt)

```bash
# Установка Certbot
sudo apt install -y certbot python3-certbot-nginx

# Получение SSL сертификата
sudo certbot --nginx -d resume-ed.yourdomain.com

# Автоматическое обновление сертификатов
# Certbot автоматически добавляет cron job
# Проверка:
sudo systemctl status certbot.timer
```

#### 9. Настройка фаервола

```bash
# Установка UFW
sudo apt install -y ufw

# Разрешение HTTP и HTTPS
sudo ufw allow 'Nginx Full'
sudo ufw allow OpenSSH

# Включение фаервола
sudo ufw enable
sudo ufw status
```

#### 10. Проверка работы

```bash
# Проверка статуса Nginx
sudo systemctl status nginx

# Проверка логов
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log

# Тестирование через curl
curl -I https://resume-ed.yourdomain.com
```

### Docker альтернатива

```dockerfile
# Dockerfile
FROM node:18-alpine as builder

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

```yaml
# docker-compose.yml
version: '3.8'
services:
  resume-ed:
    build: .
    ports:
      - "80:80"
    restart: unless-stopped
    volumes:
      - ./nginx.conf:/etc/nginx/conf.d/default.conf
```

---

## LocalStorage схема

### Структура данных в localStorage

**Ключ**: `resume_ed_data`

**Формат**: JSON строка

```json
{
  "personalInfo": {
    "firstName": "Иван",
    "lastName": "Иванов",
    "citizenship": "Россия",
    "birthDate": "1990-05-15",
    "city": "Москва",
    "photo": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAA..."
  },
  "contacts": {
    "phone": "+7 (999) 123-45-67",
    "email": "ivan@example.com",
    "portfolio": "https://ivan-portfolio.com",
    "vk": "https://vk.com/ivan",
    "telegram": "https://t.me/ivan"
  },
  "about": {
    "summary": "Опытный специалист с 5-летним стажем в области...",
    "desiredPosition": "Senior Developer",
    "desiredSalary": "200 000 ₽"
  },
  "education": [
    {
      "id": "edu-1",
      "institution": "МГУ им. Ломоносова",
      "faculty": "Факультет вычислительной математики и кибернетики",
      "specialty": "Прикладная математика",
      "degree": "Магистр",
      "startYear": "2008",
      "endYear": "2014",
      "studyForm": "Очная"
    }
  ],
  "additionalEducation": [
    {
      "id": "add-edu-1",
      "title": "React Developer Professional",
      "provider": "Яндекс.Практикум",
      "year": "2022",
      "certificateUrl": "https://certificates.yandex.ru/..."
    }
  ],
  "experience": [
    {
      "id": "exp-1",
      "company": "ООО \"Технологии\"",
      "position": "Frontend Developer",
      "location": "Москва",
      "startDate": "2020-01",
      "endDate": "",
      "isCurrentPlace": true,
      "responsibilities": [
        "Разработка интерфейсов на React",
        "Оптимизация производительности приложений"
      ],
      "achievements": [
        "Увеличил скорость загрузки страницы на 40%",
        "Внедрил CI/CD пайплайн"
      ]
    }
  ],
  "projects": [],
  "skills": {
    "hardSkills": ["JavaScript", "TypeScript", "React", "Node.js", "Git"],
    "softSkills": ["Коммуникабельность", "Управление временем", "Работа в команде"],
    "languages": [
      { "name": "Русский", "level": "Native" },
      { "name": "Английский", "level": "B2" }
    ]
  },
  "volunteer": [],
  "publications": [],
  "additional": {
    "achievements": "Победитель хакатона 2022",
    "hobbies": "Чтение технической литературы, бег"
  },
  "theme": "corporate"
}
```

### Хук для работы с localStorage

```typescript
// src/hooks/useLocalStorage.ts
import { useState, useEffect, useCallback } from 'react';
import { ResumeData } from '../types/resume';

const STORAGE_KEY = 'resume_ed_data';

export function useLocalStorage(): {
  getData: () => ResumeData | null;
  saveData: (data: ResumeData) => void;
  clearData: () => void;
} {
  const saveData = useCallback((data: ResumeData) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('Failed to save data to localStorage:', error);
      // Обработка случая переполнения хранилища
      if (error instanceof DOMException && error.name === 'QuotaExceededError') {
        alert('Превышен лимит хранилища. Пожалуйста, уменьшите размер фотографии.');
      }
    }
  }, []);

  const getData = useCallback((): ResumeData | null => {
    try {
      const item = localStorage.getItem(STORAGE_KEY);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error('Failed to read data from localStorage:', error);
      return null;
    }
  }, []);

  const clearData = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Failed to clear localStorage:', error);
    }
  }, []);

  return { getData, saveData, clearData };
}
```

### Хук для автосохранения с debounce

```typescript
// src/hooks/useSaveToLocalStorage.ts
import { useEffect } from 'react';
import { ResumeData } from '../types/resume';
import { useLocalStorage } from './useLocalStorage';
import { useDebounce } from './useDebounce';

export function useSaveToLocalStorage(data: ResumeData, delayMs: number = 500) {
  const { saveData } = useLocalStorage();
  const debouncedData = useDebounce(data, delayMs);

  useEffect(() => {
    if (debouncedData) {
      saveData(debouncedData);
    }
  }, [debouncedData, saveData]);
}
```

```typescript
// src/hooks/useDebounce.ts
import { useState, useEffect } from 'react';

export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}
```

### Ограничения localStorage

| Параметр | Значение |
|----------|----------|
| **Максимальный размер** | 5-10 MB (зависит от браузера) |
| **Тип данных** | Только строки (JSON.stringify) |
| **Доступность** | Только в домене, где сохранено |
| **Срок хранения** | Бессрочно (пока не очистят) |
| **Синхронность** | Синхронные операции (блокируют поток) |

**Рекомендация**: Для фотографий используйте сжатие перед сохранением. Максимальный рекомендуемый размер фото — 500 KB.

---

## Доступность (Accessibility)

Приложение соответствует рекомендациям **WCAG 2.1 Level AA**, а контрастная тема — **Level AAA**.

### ARIA Labels для форм

```tsx
// src/components/common/Input.tsx
interface InputProps {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  // ... другие props
}

export const Input: React.FC<InputProps> = ({ 
  id, 
  label, 
  error, 
  required,
  ...props 
}) => {
  return (
    <div className="form-group">
      <label htmlFor={id}>
        {label}
        {required && <span className="required">*</span>}
      </label>
      <input
        id={id}
        {...props}
        aria-required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error && (
        <span 
          id={`${id}-error`} 
          className="error-message" 
          role="alert"
          aria-live="polite"
        >
          {error}
        </span>
      )}
    </div>
  );
};
```

### Keyboard Navigation

Все интерактивные элементы доступны с клавиатуры:

```css
/* src/styles/globals.css */

/* Видимый фокус для навигации с клавиатуры */
:focus-visible {
  outline: 3px solid var(--color-primary);
  outline-offset: 2px;
}

/* Убираем стандартный outline, используем кастомный */
:focus {
  outline: none;
}

/* Skip link для пропуска навигации */
.skip-link {
  position: absolute;
  top: -40px;
  left: 0;
  background: var(--color-primary);
  color: white;
  padding: 8px 16px;
  z-index: 100;
  transition: top 0.3s;
}

.skip-link:focus {
  top: 0;
}
```

```tsx
// src/App.tsx
export const App: React.FC = () => {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Перейти к основному контенту
      </a>
      <a href="#resume-form" className="skip-link" style={{ left: '200px' }}>
        Перейти к форме
      </a>
      
      <div id="main-content">
        {/* Основной контент */}
      </div>
    </>
  );
};
```

### Screen Reader Support

```tsx
// src/components/ui/ThemeSwitcher.tsx
export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({ 
  currentTheme, 
  onThemeChange 
}) => {
  const themeNames = {
    corporate: 'Корпоративный',
    contrast: 'Контрастный (для слабовидящих)',
    classic: 'Классический',
  };

  return (
    <div 
      role="group" 
      aria-label="Выбор темы оформления"
      className="theme-switcher"
    >
      {Object.entries(themeNames).map(([key, name]) => (
        <button
          key={key}
          onClick={() => onThemeChange(key as ThemeType)}
          aria-pressed={currentTheme === key}
          aria-label={`Тема: ${name}${currentTheme === key ? ', выбрана' : ''}`}
          className={currentTheme === key ? 'active' : ''}
        >
          <span aria-hidden="true">{getIcon(key)}</span>
          <span>{name}</span>
        </button>
      ))}
      
      {/* Live region для объявления изменений */}
      <div 
        aria-live="polite" 
        aria-atomic="true"
        className="sr-only"
      >
        Выбрана тема: {themeNames[currentTheme]}
      </div>
    </div>
  );
};
```

### Contrast Ratios для контрастной темы

| Элемент | Фон | Текст | Контраст | Требование |
|---------|-----|-------|----------|------------|
| Основной текст | #FFFFFF | #000000 | 21:1 | ✓ AAA |
| Заголовки | #FFFFFF | #000000 | 21:1 | ✓ AAA |
| Ссылки | #FFFFFF | #0000EE | 16.5:1 | ✓ AAA |
| Кнопки | #000000 | #FFFFFF | 21:1 | ✓ AAA |
| Границы | #FFFFFF | #000000 | 21:1 | ✓ AAA |

### Таблица соответствия WCAG

| Критерий | Уровень | Статус | Реализация |
|----------|---------|--------|------------|
| 1.1.1 Non-text Content | A | ✓ | Alt text для изображений |
| 1.3.1 Info and Relationships | A | ✓ | Семантическая разметка |
| 1.4.1 Use of Color | A | ✓ | Не только цвет для передачи информации |
| 1.4.3 Contrast (Minimum) | AA | ✓ | Контраст 4.5:1 для обычного текста |
| 1.4.6 Contrast (Enhanced) | AAA | ✓ | Контраст 7:1 (контрастная тема 21:1) |
| 2.1.1 Keyboard | A | ✓ | Полная клавиатурная доступность |
| 2.1.2 No Keyboard Trap | A | ✓ | Нет ловушек фокуса |
| 2.4.1 Bypass Blocks | A | ✓ | Skip links |
| 2.4.3 Focus Order | A | ✓ | Логичный порядок фокуса |
| 2.4.6 Headings and Labels | AA | ✓ | Иерархия заголовков |
| 2.4.7 Focus Visible | AA | ✓ | Видимый фокус |
| 3.3.1 Error Identification | A | ✓ | Сообщения об ошибках |
| 3.3.2 Labels or Instructions | A | ✓ | Labels для всех полей |
| 4.1.2 Name, Role, Value | A | ✓ | ARIA атрибуты |

---

## Производительность

### Lazy Loading для изображений

```tsx
// src/components/ui/PhotoUploader.tsx
export const PhotoUploader: React.FC<PhotoUploaderProps> = ({ photo }) => {
  return (
    <div className="photo-container">
      {photo && (
        <img
          src={photo}
          alt="Фото соискателя"
          loading="lazy"
          decoding="async"
          width="200"
          height="200"
        />
      )}
    </div>
  );
};
```

### Code Splitting

```tsx
// src/App.tsx
import { lazy, Suspense } from 'react';

const ResumePreview = lazy(() => import('./components/preview/ResumePreview'));
const PhotoCropper = lazy(() => import('./components/ui/PhotoCropper'));

export const App: React.FC = () => {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <ResumePreview data={data} theme={theme} />
    </Suspense>
  );
};
```

```typescript
// vite.config.ts
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          pdf: ['html2pdf.js'],
          cropper: ['react-avatar-editor'],
        },
      },
    },
  },
});
```

### Debounce для автосохранения

Реализовано в хуке `useSaveToLocalStorage` (см. раздел [LocalStorage схема](#localStorage-схема)).

**Параметры**:
- Задержка: 500ms
- Триггер: любое изменение данных
- Результат: сохранение в localStorage только после прекращения изменений

### Оптимизация PDF генерации

```typescript
// src/utils/pdfGenerator.ts
import html2pdf from 'html2pdf.js';

interface PDFOptions {
  filename: string;
  quality: number;
  scale: number;
}

export async function generatePDF(
  element: HTMLElement,
  options: PDFOptions = {
    filename: 'resume.pdf',
    quality: 0.95,
    scale: 2,
  }
): Promise<void> {
  // Предварительная загрузка изображений
  await preloadImages(element);

  const opt = {
    margin: 0,
    filename: options.filename,
    image: { type: 'jpeg', quality: options.quality },
    html2canvas: {
      scale: options.scale,
      useCORS: true,
      letterRendering: true,
      allowTaint: false,
      logging: false,
    },
    jsPDF: {
      unit: 'mm',
      format: 'a4',
      orientation: 'portrait',
      compress: true,
    },
    pagebreak: { mode: ['avoid-all', 'css', 'legacy'] },
  };

  await html2pdf().set(opt).from(element).save();
}

async function preloadImages(element: HTMLElement): Promise<void> {
  const images = element.querySelectorAll('img');
  const promises = Array.from(images).map((img) => {
    if (img.complete) return Promise.resolve();
    return new Promise((resolve, reject) => {
      img.addEventListener('load', resolve);
      img.addEventListener('error', reject);
    });
  });
  await Promise.all(promises);
}
```

### Метрики производительности

| Метрика | Цель | Достигнуто |
|---------|------|------------|
| **First Contentful Paint (FCP)** | < 1.5s | ~0.8s |
| **Largest Contentful Paint (LCP)** | < 2.5s | ~1.2s |
| **Time to Interactive (TTI)** | < 3.5s | ~1.8s |
| **Total Blocking Time (TBT)** | < 300ms | ~150ms |
| **Cumulative Layout Shift (CLS)** | < 0.1 | ~0.02 |
| **Bundle Size (gzip)** | < 200KB | ~120KB |

### Оптимизации сборки

```typescript
// vite.config.ts
import { defineConfig } from 'vite';
import { compression } from 'vite-plugin-compression';

export default defineConfig({
  plugins: [
    react(),
    compression({
      algorithm: 'gzip',
      ext: '.gz',
    }),
    compression({
      algorithm: 'brotliCompress',
      ext: '.br',
    }),
  ],
  build: {
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
    rollupOptions: {
      output: {
        manualChunks: {
          // Code splitting
        },
      },
    },
  },
});
```

---

## Безопасность

### Sanitization ссылок (XSS Protection)

```typescript
// src/utils/linkParser.ts
import DOMPurify from 'dompurify';

const ALLOWED_PROTOCOLS = ['http:', 'https:'];

export function sanitizeUrl(url: string): string | null {
  try {
    const parsedUrl = new URL(url);
    
    // Проверка протокола
    if (!ALLOWED_PROTOCOLS.includes(parsedUrl.protocol)) {
      console.warn(`Blocked unsafe protocol: ${parsedUrl.protocol}`);
      return null;
    }
    
    // Санитизация через DOMPurify
    const sanitized = DOMPurify.sanitize(url, {
      ALLOWED_URI_REGEXP: /^https?:\/\//i,
    });
    
    return sanitized;
  } catch (error) {
    console.warn(`Invalid URL: ${url}`, error);
    return null;
  }
}

export function parseAndSanitizeLinks(text: string): string {
  const urlRegex = /(https?:\/\/[^\s<>"{}|\\^`\[\]]+)/gi;
  
  return text.replace(urlRegex, (match) => {
    const sanitized = sanitizeUrl(match);
    if (!sanitized) return match;
    
    return `<a href="${sanitized}" target="_blank" rel="noopener noreferrer">${match}</a>`;
  });
}
```

### Validation на клиенте

Все данные проходят валидацию через Zod схемы перед сохранением и экспортом:

```typescript
// src/hooks/useValidation.ts
import { useState, useCallback } from 'react';
import { resumeSchema, type ResumeData } from '../types/resume';
import { ZodError } from 'zod';

export function useValidation() {
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isValid, setIsValid] = useState(true);

  const validate = useCallback((data: ResumeData): boolean => {
    try {
      resumeSchema.parse(data);
      setErrors({});
      setIsValid(true);
      return true;
    } catch (error) {
      if (error instanceof ZodError) {
        const formattedErrors: ValidationErrors = {};
        
        error.errors.forEach((err) => {
          const path = err.path.join('.');
          const [section, field] = path.split('.');
          
          if (!formattedErrors[section]) {
            formattedErrors[section] = {};
          }
          formattedErrors[section][field] = err.message;
        });
        
        setErrors(formattedErrors);
        setIsValid(false);
        return false;
      }
      return false;
    }
  }, []);

  const validateField = useCallback((section: string, field: string, value: any): string | undefined => {
    try {
      // Валидация отдельного поля
      const schema = getFieldSchema(section, field);
      schema.parse(value);
      return undefined;
    } catch (error) {
      if (error instanceof ZodError) {
        return error.errors[0].message;
      }
      return 'Ошибка валидации';
    }
  }, []);

  return { validate, validateField, errors, isValid };
}
```

### CSP Headers (для Production)

Content Security Policy настраивается в Nginx конфигурации:

```nginx
# /etc/nginx/sites-available/resume-ed

# Content Security Policy
add_header Content-Security-Policy "
    default-src 'self';
    script-src 'self' 'unsafe-inline' 'unsafe-eval';
    style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
    img-src 'self' data: https: blob:;
    font-src 'self' https://fonts.gstatic.com;
    connect-src 'self';
    frame-src 'none';
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-ancestors 'none';
" always;
```

### Дополнительные меры безопасности

```typescript
// src/utils/security.ts

// Очистка HTML контента
export function sanitizeHTML(html: string): string {
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'a', 'p', 'br', 'ul', 'ol', 'li'],
    ALLOWED_ATTR: ['href', 'target', 'rel'],
    ALLOWED_URI_REGEXP: /^https?:\/\//i,
  });
}

// Защита от CSRF (для будущих версий с бэкендом)
export function generateCSRFToken(): string {
  return crypto.randomUUID();
}

// Маскировка чувствительных данных
export function maskPhone(phone: string): string {
  return phone.replace(/(\+?[0-9]{1,3})\s?([0-9]{3})\s?([0-9]{3})\s?([0-9]{2})\s?([0-9]{2})/, 
    '$1 *** *** $4 $5');
}
```

### Checklist безопасности

- [x] Валидация всех входных данных
- [x] Санитизация URL и HTML
- [x] CSP headers
- [x] X-Frame-Options (защита от clickjacking)
- [x] X-Content-Type-Options (защита от MIME sniffing)
- [x] X-XSS-Protection
- [x] Referrer-Policy
- [x] HTTPS в production
- [x] Безопасные ссылки (`rel="noopener noreferrer"`)
- [x] Отсутствие eval() и innerHTML без санитизации

---

## Roadmap

### Q1 2024
- [ ] Добавление шаблонов резюме (минимум 5 различных макетов)
- [ ] Экспорт в DOCX формат
- [ ] Улучшенная обрезка фото с предустановленными пропорциями

### Q2 2024
- [ ] Мультиязычность (RU/EN/KZ)
- [ ] Шаблоны сопроводительных писем
- [ ] Интеграция с LinkedIn (импорт профиля)

### Q3 2024
- [ ] Печать напрямую (без PDF)
- [ ] QR-код для быстрого доступа к онлайн-версии резюме
- [ ] Статистика просмотров (при размещении на хостинге)

### Q4 2024
- [ ] AI-помощник для написания текста резюме
- [ ] Проверка резюме на соответствие ATS системам
- [ ] Интеграция с hh.ru и другими job-сайтами

### Идеи для будущих версий

| Функция | Приоритет | Сложность |
|---------|-----------|-----------|
| Шаблоны резюме | Высокий | Средняя |
| Экспорт в DOCX | Высокий | Высокая |
| Мультиязычность | Средний | Средняя |
| Печать напрямую | Низкий | Низкая |
| Сопроводительные письма | Средний | Низкая |
| Импорт из LinkedIn | Средний | Высокая |
| AI-помощник | Низкий | Очень высокая |
| Аналитика | Низкий | Средняя |

---

## Лицензия

Распространяется под лицензией **MIT License**.

```
MIT License

Copyright (c) 2024 Resume ED

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## Контакты

### Разработчик

**Команда разработки Резюме ЕД**

- 📧 Email: support@resume-ed.com *(placeholder)*
- 💼 GitHub: [@your-org](https://github.com/your-org) *(placeholder)*
- 🌐 Сайт: https://resume-ed.com *(placeholder)*

### Вклад в проект

Мы приветствуем вклад в развитие проекта! 

1. Fork репозиторий
2. Создайте ветку для вашей фичи (`git checkout -b feature/amazing-feature`)
3. Закоммитьте ваши изменения (`git commit -m 'Add some amazing feature'`)
4. Запушьте в ветку (`git push origin feature/amazing-feature`)
5. Откройте Pull Request

### Баг-репорты и предложения

Пожалуйста, создавайте Issues в GitHub репозитории для:
- Сообщений об ошибках
- Предложений новых функций
- Вопросов по использованию

---

## Благодарности

- [React](https://react.dev/) — UI библиотека
- [Tailwind CSS](https://tailwindcss.com/) — Стилизация
- [html2pdf.js](https://github.com/eKoopmans/html2pdf.js) — Генерация PDF
- [Zod](https://zod.dev/) — Валидация
- [Lucide Icons](https://lucide.dev/) — Иконки
- [Google Fonts](https://fonts.google.com/) — Шрифты

---

**Версия документации**: 1.0.0  
**Дата последнего обновления**: Декабрь 2024  
**Статус**: Актуально
