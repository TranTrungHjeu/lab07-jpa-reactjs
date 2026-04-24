package com.example.lab07_library_management;

import com.example.lab07_library_management.model.Book;
import com.example.lab07_library_management.service.BookService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.client.HttpClientErrorException;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
public class Lab07LibraryManagementApplicationTests {

    @Autowired
    private BookService bookService;

    @Autowired
    private TestRestTemplate restTemplate;

    @LocalServerPort
    private int port;

    private String getBaseUrl() {
        return "http://localhost:" + port + "/api/books";
    }

    @BeforeEach
    public void setUp() {
        // Clear database before each test
        bookService.deleteAll();
    }

    @Test
    public void testCreateBook() {
        Book book = new Book();
        book.setTitle("Test Book");
        book.setAuthor("Test Author");
        book.setPublishedYear(2023);
        book.setQuantity(5);

        ResponseEntity<String> response = restTemplate.postForEntity(getBaseUrl(), book, String.class);
        assertEquals(HttpStatus.CREATED, response.getStatusCode());
    }

    @Test
    public void testGetAllBooks() {
        // Create test data
        Book book1 = new Book();
        book1.setTitle("Book 1");
        book1.setAuthor("Author 1");
        book1.setPublishedYear(2020);
        book1.setQuantity(3);
        bookService.createBook(book1);

        Book book2 = new Book();
        book2.setTitle("Book 2");
        book2.setAuthor("Author 2");
        book2.setPublishedYear(2021);
        book2.setQuantity(2);
        bookService.createBook(book2);

        ResponseEntity<String> response = restTemplate.getForEntity(getBaseUrl(), String.class);
        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertTrue(response.getBody().contains("Book 1"));
        assertTrue(response.getBody().contains("Book 2"));
    }

    @Test
    public void testGetBookById() {
        Book book = new Book();
        book.setTitle("Test Book");
        book.setAuthor("Test Author");
        book.setPublishedYear(2023);
        book.setQuantity(5);
        Book createdBook = bookService.createBook(book);

        ResponseEntity<String> response = restTemplate.getForEntity(getBaseUrl() + "/" + createdBook.getId(), String.class);
        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertTrue(response.getBody().contains(createdBook.getTitle()));
    }

    @Test
    public void testUpdateBook() {
        Book book = new Book();
        book.setTitle("Test Book");
        book.setAuthor("Test Author");
        book.setPublishedYear(2023);
        book.setQuantity(5);
        Book createdBook = bookService.createBook(book);

        createdBook.setTitle("Updated Title");
        createdBook.setAuthor("Updated Author");
        createdBook.setPublishedYear(2024);
        createdBook.setQuantity(10);

        ResponseEntity<String> response = restTemplate.exchange(
            getBaseUrl() + "/" + createdBook.getId(),
            HttpMethod.PUT,
            new HttpEntity<>(createdBook),
            String.class
        );

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertTrue(response.getBody().contains("Updated Title"));
        assertTrue(response.getBody().contains("Updated Author"));
    }

    @Test
    public void testDeleteBook() {
        Book book = new Book();
        book.setTitle("Test Book");
        book.setAuthor("Test Author");
        book.setPublishedYear(2023);
        book.setQuantity(5);
        Book createdBook = bookService.createBook(book);

        ResponseEntity<String> response = restTemplate.exchange(
            getBaseUrl() + "/" + createdBook.getId(),
            HttpMethod.DELETE,
            null,
            String.class
        );

        assertEquals(HttpStatus.NO_CONTENT, response.getStatusCode());

        // Verify book was deleted
        ResponseEntity<String> getResponse = restTemplate.getForEntity(getBaseUrl() + "/" + createdBook.getId(), String.class);
        assertEquals(HttpStatus.NOT_FOUND, getResponse.getStatusCode());
    }

    @Test
    public void testSearchBooks() {
        Book book1 = new Book();
        book1.setTitle("Spring Boot Guide");
        book1.setAuthor("John Doe");
        book1.setPublishedYear(2022);
        book1.setQuantity(5);
        bookService.createBook(book1);

        Book book2 = new Book();
        book2.setTitle("Java Programming");
        book2.setAuthor("Jane Smith");
        book2.setPublishedYear(2021);
        book2.setQuantity(3);
        bookService.createBook(book2);

        ResponseEntity<String> response = restTemplate.getForEntity(getBaseUrl() + "/search?keyword=Spring", String.class);
        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertTrue(response.getBody().contains("Spring Boot Guide"));
        assertFalse(response.getBody().contains("Java Programming"));
    }

    @Test
    public void testInvalidRequest() {
        // Test missing title
        Book book = new Book();
        book.setAuthor("Test Author");
        book.setPublishedYear(2023);
        book.setQuantity(5);

        ResponseEntity<String> response = restTemplate.postForEntity(getBaseUrl(), book, String.class);
        assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode());
        assertTrue(response.getBody().contains("Ten sach va tac gia la bat buoc"));
    }

    @Test
    public void testNotFound() {
        ResponseEntity<String> response = restTemplate.getForEntity(getBaseUrl() + "/999", String.class);
        assertEquals(HttpStatus.NOT_FOUND, response.getStatusCode());
        assertTrue(response.getBody().contains("Khong tim thay sach"));
    }
}
