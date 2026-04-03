# DevOps Mini Project

## Phần A - Thông tin chung

### 1. Thông tin sinh viên
- Họ tên: Phan Khánh Đức
- MSSV: 2251220178
- Lop: Chưa cập nhật

### 2. Giới thiệu ứng dụng
Ứng dụng `Ứng dụng quản lý công việc DevOps` là một hệ thống quản lý công việc đơn giản gồm:
- Backend FastAPI
- Frontend Nginx + HTML/CSS/JavaScript
- Database PostgreSQL

Ứng dụng cho phép hiển thị danh sách công việc từ backend, thêm công việc mới bằng form, lưu dữ liệu vào database thật và xem thông tin sinh viên tại trang `/about`.

### 3. Tính năng
- `GET /api/tasks`: Lấy danh sách công việc
- `POST /api/tasks`: Thêm công việc mới vào PostgreSQL
- `GET /health`: Kiểm tra trạng thái hệ thống, trả về `{ "status": "ok" }`
- `GET /about`: Trang hiển thị thông tin sinh viên
- Sử dụng biến môi trường: `PORT`, `DB_HOST`, `DB_URL`, `APP_NAME`

### 4. Use cases
- Sinh viên mở trang chủ để xem danh sách công việc đã lưu trong database
- Sinh viên nhập tiêu đề và mô tả để thêm công việc mới
- Giảng viên kiểm tra `health check` của hệ thống qua endpoint `/health`
- Giảng viên mở `/about` để xem thông tin sinh viên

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
