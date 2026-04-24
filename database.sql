-- Script tạo database và bảng cho ứng dụng quản lý sách
-- Tạo database (chạy lệnh này trong MySQL)
CREATE DATABASE IF NOT EXISTS librarydb CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE librarydb;

CREATE TABLE IF NOT EXISTS books (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(150) NOT NULL,
    category VARCHAR(100),
    publisher VARCHAR(150),
    published_year INT,
    quantity INT DEFAULT 0,
    description TEXT,
    image_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Ví dụ dữ liệu mẫu (optional)
INSERT INTO
    books (
        title,
        author,
        category,
        publisher,
        published_year,
        quantity,
        description,
        image_url
    )
VALUES (
        'Clean Code',
        'Robert C. Martin',
        'Công nghệ',
        'Prentice Hall',
        2008,
        5,
        'Hướng dẫn viết code sạch và chuyên nghiệp.',
        'https://example.com/clean-code.jpg'
    ),
    (
        'Harry Potter và Hòn đá phù thủy',
        'J.K. Rowling',
        'Fantasy',
        'Bloomsbury',
        1997,
        10,
        'Cuốn sách mở đầu series Harry Potter nổi tiếng.',
        'https://example.com/harry-potter.jpg'
    ),
    (
        'Dế Mèn Phiêu Lưu Ký',
        'Tô Hoài',
        'Thiếu nhi',
        'Kim Đồng',
        1941,
        3,
        'Tác phẩm kinh điển của văn học Việt Nam.',
        'https://example.com/de-men.jpg'
    );

-- Chạy lệnh sau khi tạo database:
-- mysql -u root -p librarydb < database.sql
