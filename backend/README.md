# TrueState Backend

Simple Express API that loads a CSV dataset and exposes `/api/sales`.

Quick start

1. Install dependencies:

```powershell
cd backend; npm install
```

2. Run:

```powershell
npm run start
```

3. API example:

GET `http://localhost:3000/api/sales?page=1&limit=20&q=Jane&sort=amount&order=desc`
