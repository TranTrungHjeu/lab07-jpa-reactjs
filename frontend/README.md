# Library Management System

Ứng dụng quản lý sách với Spring Boot REST API và React Vite.

## Mô tả

Ứng dụng cho phép quản lý sách với các chức năng:
- Hiển thị danh sách sách
- Thêm mới sách
- Cập nhật thông tin sách
- Xóa sách
- Tìm kiếm sách theo tên, tác giả, thể loại
- Xem chi tiết sách

## Công nghệ sử dụng

- Backend: Spring Boot 4.0.6, JPA, MySQL
- Frontend: React 19, Vite, Tailwind CSS, Lucide React
- Font: Inter (Google Fonts)

## Cài đặt và chạy

### Yêu cầu hệ thống
- Java 21
- Node.js 18+
- MySQL 8.0+

### 1. Cài đặt database

```bash
# Tạo database và bảng
mysql -u root -p < database.sql
```

### 2. Chạy backend

```bash
cd lab07-jpa-reactjs
./mvnw.cmd spring-boot:run
```

Backend sẽ chạy tại http://localhost:8080

### 3. Chạy frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend sẽ chạy tại http://localhost:5173

## API endpoints

- `GET /api/books` - Lấy danh sách sách
- `GET /api/books/{id}` - Lấy chi tiết sách theo ID
- `POST /api/books` - Thêm sách mới
- `PUT /api/books/{id}` - Cập nhật sách
- `DELETE /api/books/{id}` - Xóa sách
- `GET /api/books/search?keyword=...` - Tìm kiếm sách

## Cấu hình database

Cấu hình kết nối MySQL trong `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/librarydb?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=your_password_here
```

## Giao diện

- Theme đen trắng tối giản
- Font Inter
- Icon từ Lucide React
- Responsive design
- Modal cho form thêm/sửa/xóa/xem chi tiết

## Cấu trúc project

```
lab07-jpa-reactjs/
├── src/main/java/com/example/lab07_library_management/  # Backend
│   ├── controller/BookController.java
│   ├── model/Book.java
│   ├── repository/BookRepository.java
│   ├── service/BookService.java
│   └── Lab07LibraryManagementApplication.java
├── src/main/resources/
│   └── application.properties
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── README.md
├── database.sql
└── pom.xml
```

## Demo

1. Mở http://localhost:5173
2. Sử dụng ô tìm kiếm để tìm sách
3. Click "Thêm sách" để thêm mới
4. Click icon mắt để xem chi tiết
5. Click bút chì để sửa
6. Click thùng rác để xóa

## Lưu ý

- Backend và frontend cần chạy đồng thời
- Đảm bảo MySQL đã khởi động và database đã được tạo
- Frontend tự động proxy các request `/api` đến backend
