# Система управления приказами о перемещении работников

Проект на `MongoDB + Flask + Vue.js`.

## Актуальные сущности

- `positions`: должности
- `organizations`: организации
- `departments`: подразделения
- `employees`: сотрудники
- `orders`: приказы
- `order_details`: детали приказов

## API

Базовый URL: `http://localhost:5001/api/`

- `GET/POST/PUT/DELETE /positions`
- `GET/POST/PUT/DELETE /organizations`
- `GET/POST/PUT/DELETE /departments`
- `GET/POST/PUT/DELETE /employees`
- `GET/POST/PUT/DELETE /orders`

## Импорт новых тестовых данных

Импорт из папки `MONGODB_NEW/`:

```bash
mongoimport --uri="mongodb://localhost:27017/mydatabase" --collection=positions --file="./MONGODB_NEW/positions.json" --jsonArray
mongoimport --uri="mongodb://localhost:27017/mydatabase" --collection=organizations --file="./MONGODB_NEW/organizations.json" --jsonArray
mongoimport --uri="mongodb://localhost:27017/mydatabase" --collection=departments --file="./MONGODB_NEW/departments.json" --jsonArray
mongoimport --uri="mongodb://localhost:27017/mydatabase" --collection=employees --file="./MONGODB_NEW/employees.json" --jsonArray
mongoimport --uri="mongodb://localhost:27017/mydatabase" --collection=orders --file="./MONGODB_NEW/orders.json" --jsonArray
mongoimport --uri="mongodb://localhost:27017/mydatabase" --collection=order_details --file="./MONGODB_NEW/order_details.json" --jsonArray
```

## Локальный запуск (без Docker)

### Backend

```bash
python3 -m venv backend/venv
source backend/venv/bin/activate
pip install -r requirements.txt
cd backend
python main.py
```

### Frontend

```bash
cd frontend
npm install
npm run serve
```

Открыть:

- UI: `http://localhost:8080`
- API: `http://localhost:5001/api/orders`

## Запуск через Docker

```bash
docker compose up -d --build
```

Сервисы:

- frontend: `http://localhost:8080`
- backend: `http://localhost:5001/api/`
- mongodb: `localhost:27017`

Остановить:

```bash
docker compose down
```

## Проверка CRUD

1. Создать запись в справочниках (`positions`, `departments`, `employees`)
2. Создать приказ в разделе `Orders`
3. Открыть `OrderDetailView` (`/orders/:id`) и распечатать форму приказа
4. Обновить и удалить запись, убедиться, что изменения отразились в MongoDB
