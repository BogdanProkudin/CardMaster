# Тестирование проекта

## Установка зависимостей

```bash
yarn install
```

## Запуск тестов

### Все тесты

```bash
yarn test
```

### Тесты в режиме watch

```bash
yarn test:watch
```

### Тесты с покрытием

```bash
yarn test:coverage
```

## Структура тестов

Тесты организованы по FSD архитектуре:

### 1. **Model Layer** (`src/**/model/__tests__/`)

- **Schema тесты** - валидация Zod схем
- **Actions тесты** - server actions логика

### 2. **Shared Layer** (`src/shared/**/__tests__/`)

- **Hook тесты** - кастомные React хуки
- **UI тесты** - переиспользуемые компоненты

### 3. **Features Layer** (`src/features/**/__tests__/`)

- **Component тесты** - компоненты с бизнес-логикой

## Что тестируется

### ✅ **Критически важно (тестируется сейчас):**

1. **Zod схемы валидации** - `src/feautres/auth/sign-up/model/schema.test.ts`

   - Валидация имени (мин. 2 символа)
   - Валидация email (корректный формат)
   - Валидация пароля (мин. 6 символов)

2. **Server Actions** - `src/feautres/auth/sign-up/model/actions.test.ts`

   - Валидация входящих данных
   - Обработка ошибок
   - Формат ответа

3. **React хуки** - `src/shared/hook/auth/use-create-account.test.ts`

   - Управление состоянием
   - Обработка успеха/ошибок
   - Сброс формы

4. **UI компоненты** - `src/shared/ui/input/input.test.tsx`

   - Отображение ошибок
   - Переключение стилей
   - Передача ref'ов

5. **Формы** - `src/feautres/auth/sign-up/components/form/form.test.tsx`
   - Рендер полей
   - Отображение ошибок
   - Отправка формы

### 🔄 **Средняя важность (планируется):**

- Widget компоненты
- Layout компоненты
- Интеграционные тесты

### ❌ **Не нужно сейчас:**

- E2E тесты (проект слишком маленький)
- Тесты для простых статичных компонентов

## Конфигурация

### Jest (`jest.config.js`)

- Поддержка TypeScript
- Алиасы FSD архитектуры
- Моки для SCSS модулей
- Настройка путей тестов

### Setup (`jest.setup.js`)

- Testing Library настройки
- Моки Next.js компонентов
- Глобальные моки

## Примеры тестов

### Тест Zod схемы:

```typescript
it("should reject name with less than 2 characters", () => {
  const result = signUpSchema.safeParse({
    name: "J", // меньше 2 символов
    email: "john@example.com",
    password: "password123",
  });

  expect(result.success).toBe(false);
  if (!result.success) {
    expect(result.error.issues[0].message).toBe("Минимум 2 символа");
  }
});
```

### Тест хука:

```typescript
it("should handle successful form submission", async () => {
  const mockResponse = { ok: true, userId: "u_abc1234" };
  mockSignUpAction.mockResolvedValue(mockResponse);

  const { result } = renderHook(() => useCreateAccount());

  await act(async () => {
    await result.current.form.handleSubmit();
  });

  expect(result.current.serverSuccess).toBe("Готово! id: u_abc1234");
});
```

### Тест компонента:

```typescript
it("should show error message when invalid is true", () => {
  render(<Input invalid={true} hint={{ message: "Error" }} />);

  const errorMessage = screen.getByText("Error");
  expect(errorMessage).toBeInTheDocument();
  expect(errorMessage).toHaveClass("errorMessage");
});
```

## Best Practices

1. **Изоляция тестов** - каждый тест независим
2. **Моки** - используем для внешних зависимостей
3. **Описательные названия** - тесты должны читаться как документация
4. **Группировка** - используем `describe` для логической группировки
5. **FSD принципы** - тестируем каждый слой отдельно

## Покрытие кода

Цель: **80%+ покрытие** для критически важных компонентов

```bash
yarn test:coverage
```

Отчет покажет:

- Общее покрытие
- Покрытие по файлам
- Непокрытые строки
- Ветки кода

## Отладка тестов

### Проблемы с импортами:

```bash
yarn test --verbose
```

### Проблемы с TypeScript:

```bash
yarn test --no-cache
```

### Проблемы с моками:

Проверить `jest.setup.js` и настройки моков

## CI/CD интеграция

Добавить в GitHub Actions:

```yaml
- name: Run tests
  run: yarn test:coverage

- name: Upload coverage
  uses: codecov/codecov-action@v3
```

## Следующие шаги

1. ✅ Настроить Jest + Testing Library
2. ✅ Написать тесты для критически важных компонентов
3. 🔄 Добавить тесты для widget компонентов
4. 🔄 Настроить CI/CD с тестами
5. 🔄 Добавить E2E тесты (когда проект вырастет)
