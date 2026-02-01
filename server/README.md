# 🚀 Task Manager Backend (Spring Boot)

This is the backend REST API for the Task Manager Full Stack Application.

Built using **Java Spring Boot** and **MySQL**.

---

## 📌 Features

- User Registration
- User Login
- Create Task
- View Tasks
- Update Task
- Delete Task
- Tasks linked to individual users

---

## 🛠 Technologies Used

| Technology | Purpose |
|-----------|---------|
| Spring Boot | Backend framework |
| Spring Web | REST API development |
| Spring Data JPA | Database interaction |
| MySQL | Database |
| Hibernate | ORM |
| Lombok | Reduce boilerplate code |
| Validation API | Input validation |
| Maven | Build tool |

---

## 📚 Main Dependencies

- `spring-boot-starter-web`
- `spring-boot-starter-data-jpa`
- `spring-boot-starter-validation`
- `mysql-connector-j`
- `lombok`
- `spring-boot-starter-test`

---

## ⚙️ Setup Instructions

### 1️⃣ Configure Database

Open `src/main/resources/application.properties`

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/taskdb
spring.datasource.username=root
spring.datasource.password=yourpassword
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
