# DevOps Mini Project

## Phan A - Thong tin chung

### 1. Thong tin sinh vien
- Ho ten: Nguyen Van A
- MSSV: 22123456
- Lop: D21CQCN01-N

### 2. Gioi thieu ung dung
Ung dung `DevOps Student Task Tracker` la mot he thong quan ly cong viec don gian gom:
- Backend FastAPI
- Frontend Nginx + HTML/CSS/JavaScript
- Database PostgreSQL

Ung dung cho phep hien thi danh sach cong viec tu backend, them cong viec moi bang form, luu du lieu vao database that va xem thong tin sinh vien tai trang `/about`.

### 3. Tinh nang
- `GET /api/tasks`: Lay danh sach cong viec
- `POST /api/tasks`: Them cong viec moi vao PostgreSQL
- `GET /health`: Kiem tra trang thai he thong, tra ve `{ "status": "ok" }`
- `GET /about`: Trang hien thi thong tin sinh vien
- Su dung bien moi truong: `PORT`, `DB_HOST`, `DB_URL`, `APP_NAME`

### 4. Use cases
- Sinh vien mo trang chu de xem danh sach cong viec da luu trong database
- Sinh vien nhap tieu de va mo ta de them cong viec moi
- Giang vien kiem tra `health check` cua he thong qua endpoint `/health`
- Giang vien mo `/about` de xem thong tin sinh vien

## Cau truc thu muc

```text
.
|-- backend
|   |-- app
|   |   `-- main.py
|   |-- Dockerfile
|   `-- requirements.txt
|-- frontend
|   |-- nginx
|   |   `-- default.conf
|   |-- about.html
|   |-- app.js
|   |-- Dockerfile
|   |-- index.html
|   `-- styles.css
|-- .env
|-- .env.example
|-- docker-compose.yml
`-- README.md
```

## Huong dan chay bang Docker Compose

```bash
docker compose up --build
```

Sau khi chay:
- Frontend: `http://localhost:3000`
- About page: `http://localhost:3000/about`
- Health check: `http://localhost:3000/health`
- Backend API: `http://localhost:8000/api/tasks`

## Phan B - Minh chung can nop

### 1. Link GitHub
- Them sau khi tao repository va push code len GitHub

### 2. Link Docker Hub
- Them sau khi build va push image `backend` va `frontend` len Docker Hub

### 3. Anh minh chung
- Anh commit history trong VS Code
- Anh branch tren GitHub
- Anh Docker containers dang chay
- Anh trang `/about`
- Anh endpoint `/health`

## Doi chieu voi checklist de bai

- Co Backend + Frontend + Database
- Co `GET` va `POST` API
- Co trang `/about`
- Co endpoint `/health`
- Co `.env`
- Co `Dockerfile` cho Backend va Frontend
- Co `docker-compose.yml`
- San sang de push len GitHub va Docker Hub

## Ghi chu

Hay cap nhat file `.env` bang thong tin sinh vien thuc te cua ban truoc khi nop bai.
