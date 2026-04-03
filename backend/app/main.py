import os
import time
from contextlib import asynccontextmanager

import psycopg
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from psycopg.rows import dict_row

APP_NAME = os.getenv("APP_NAME", "Ứng dụng quản lý công việc DevOps")
DB_URL = os.getenv(
    "DB_URL",
    "postgresql://devops_user:devops_pass@db:5432/devops_tasks",
)


class TaskCreate(BaseModel):
    title: str = Field(..., min_length=1, max_length=120)
    description: str = Field(default="", max_length=500)


def get_connection():
    return psycopg.connect(DB_URL, row_factory=dict_row)


def initialize_database():
    last_error = None
    for _ in range(10):
        try:
            with get_connection() as conn:
                with conn.cursor() as cursor:
                    cursor.execute(
                        """
                        CREATE TABLE IF NOT EXISTS tasks (
                            id SERIAL PRIMARY KEY,
                            title VARCHAR(120) NOT NULL,
                            description TEXT NOT NULL DEFAULT '',
                            created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
                        )
                        """
                    )
                conn.commit()
            return
        except psycopg.OperationalError as exc:
            last_error = exc
            time.sleep(2)

    raise RuntimeError(f"Cannot connect to database: {last_error}")


@asynccontextmanager
async def lifespan(_: FastAPI):
    initialize_database()
    yield


app = FastAPI(title=APP_NAME, lifespan=lifespan)


@app.get("/")
def read_root():
    return {"app": APP_NAME, "message": "Backend is running"}


@app.get("/health")
def health_check():
    return {"status": "ok"}


@app.get("/api/about")
def about():
    return {
        "student_name": os.getenv("STUDENT_NAME", "Phan Khánh Đức"),
        "student_id": os.getenv("STUDENT_ID", "2251220178"),
        "student_class": os.getenv("STUDENT_CLASS", "22CT4"),
        "app_name": APP_NAME,
        "db_host": os.getenv("DB_HOST", "db"),
        "requirements_done": [
            "Có Backend + Frontend + Database PostgreSQL",
            "Có ít nhất 2 API: GET /api/tasks và POST /api/tasks",
            'Có endpoint /health trả về { "status": "ok" }',
            "Có trang /about hiển thị thông tin sinh viên",
            "Có sử dụng biến môi trường: PORT, DB_HOST, DB_URL, APP_NAME",
            "Có Dockerfile cho Backend",
            "Có Dockerfile cho Frontend",
            "Có docker-compose.yml chạy toàn bộ hệ thống",
            "Dữ liệu được lưu trong database thật, không hard-code",
        ],
    }


@app.get("/api/tasks")
def list_tasks():
    with get_connection() as conn:
        with conn.cursor() as cursor:
            cursor.execute(
                """
                SELECT id, title, description, created_at
                FROM tasks
                ORDER BY created_at DESC, id DESC
                """
            )
            return cursor.fetchall()


@app.post("/api/tasks", status_code=201)
def create_task(task: TaskCreate):
    with get_connection() as conn:
        with conn.cursor() as cursor:
            cursor.execute(
                """
                INSERT INTO tasks (title, description)
                VALUES (%s, %s)
                RETURNING id, title, description, created_at
                """,
                (task.title.strip(), task.description.strip()),
            )
            created_task = cursor.fetchone()
        conn.commit()

    if not created_task:
        raise HTTPException(status_code=500, detail="Cannot create task")

    return created_task
