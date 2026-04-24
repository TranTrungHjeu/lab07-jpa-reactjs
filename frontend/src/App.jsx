import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Eye,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';


const API_BASE_URL = '/api/books';

const EMPTY_FORM = {
  title: '',
  author: '',
  category: '',
  publisher: '',
  publishedYear: '',
  quantity: '0',
  description: '',
  imageUrl: '',
};

function App() {
  const [books, setBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);

  const [detailBook, setDetailBook] = useState(null);
  const [deleteBook, setDeleteBook] = useState(null);

  useEffect(() => {
    fetchBooks();
  }, []);

  const modalOpen = useMemo(
    () => isFormModalOpen || Boolean(detailBook) || Boolean(deleteBook),
    [isFormModalOpen, detailBook, deleteBook]
  );

  useEffect(() => {
    document.body.style.overflow = modalOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [modalOpen]);

  const extractErrorMessage = (error) => {
    const payload = error?.response?.data;
    if (!payload) return error.message || 'Yeu cau that bai';
    if (typeof payload === 'string') return payload;
    if (payload.message) return payload.message;
    if (Array.isArray(payload.errors) && payload.errors.length > 0) {
      return payload.errors.join(', ');
    }
    if (typeof payload === 'object') {
      const firstEntry = Object.values(payload).find(Boolean);
      if (typeof firstEntry === 'string') return firstEntry;
    }
    return 'Da xay ra loi khong xac dinh';
  };

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: '', text: '' }), 3500);
  };

  const fetchBooks = async (keyword = '') => {
    setIsLoading(true);
    try {
      const url = keyword.trim()
        ? `${API_BASE_URL}/search?keyword=${encodeURIComponent(keyword.trim())}`
        : API_BASE_URL;
      const response = await axios.get(url);
      setBooks(response.data);
    } catch (error) {
      showMessage('error', `Khong the tai danh sach sach: ${extractErrorMessage(error)}`);
    } finally {
      setIsLoading(false);
    }
  };

  const openCreateModal = () => {
    setSelectedBook(null);
    setFormData(EMPTY_FORM);
    setIsFormModalOpen(true);
  };

  const openEditModal = (book) => {
    setSelectedBook(book);
    setFormData({
      title: book.title ?? '',
      author: book.author ?? '',
      category: book.category ?? '',
      publisher: book.publisher ?? '',
      publishedYear: book.publishedYear ? String(book.publishedYear) : '',
      quantity: String(book.quantity ?? 0),
      description: book.description ?? '',
      imageUrl: book.imageUrl ?? '',
    });
    setIsFormModalOpen(true);
  };

  const closeFormModal = () => {
    setIsFormModalOpen(false);
    setSelectedBook(null);
    setFormData(EMPTY_FORM);
  };

  const normalizePayload = (data) => ({
    title: data.title.trim(),
    author: data.author.trim(),
    category: data.category.trim() || null,
    publisher: data.publisher.trim() || null,
    publishedYear: data.publishedYear === '' ? null : Number(data.publishedYear),
    quantity: Number(data.quantity || 0),
    description: data.description.trim() || null,
    imageUrl: data.imageUrl.trim() || null,
  });

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const payload = normalizePayload(formData);

    if (!payload.title || !payload.author) {
      showMessage('error', 'Ten sach va tac gia la bat buoc');
      return;
    }

    if (Number.isNaN(payload.quantity) || payload.quantity < 0) {
      showMessage('error', 'So luong khong duoc am');
      return;
    }

    if (
      payload.publishedYear !== null
      && (Number.isNaN(payload.publishedYear) || payload.publishedYear < 1000 || payload.publishedYear > 2100)
    ) {
      showMessage('error', 'Nam xuat ban phai nam trong khoang 1000-2100');
      return;
    }

    setIsLoading(true);
    try {
      if (selectedBook) {
        await axios.put(`${API_BASE_URL}/${selectedBook.id}`, payload);
        showMessage('success', 'Cap nhat sach thanh cong');
      } else {
        await axios.post(API_BASE_URL, payload);
        showMessage('success', 'Them sach moi thanh cong');
      }
      closeFormModal();
      await fetchBooks(searchTerm);
    } catch (error) {
      showMessage('error', `Khong the luu du lieu: ${extractErrorMessage(error)}`);
    } finally {
      setIsLoading(false);
    }
  };

  const requestDelete = (book) => {
    setDeleteBook(book);
  };

  const cancelDelete = () => {
    setDeleteBook(null);
  };

  const confirmDelete = async () => {
    if (!deleteBook) return;

    setIsLoading(true);
    try {
      await axios.delete(`${API_BASE_URL}/${deleteBook.id}`);
      showMessage('success', 'Xoa sach thanh cong');
      setDeleteBook(null);
      await fetchBooks(searchTerm);
    } catch (error) {
      showMessage('error', `Khong the xoa sach: ${extractErrorMessage(error)}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearchChange = async (event) => {
    const keyword = event.target.value;
    setSearchTerm(keyword);
    await fetchBooks(keyword);
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="container topbar-content">
          <div className="brand">
            <BookOpen size={24} />
            <div>
              <h1>Library Management</h1>
              <p>Spring Boot REST API + React Vite</p>
            </div>
          </div>
          <button type="button" className="btn btn-primary" onClick={openCreateModal}>
            <Plus size={16} />
            Them sach
          </button>
        </div>
      </header>

      <main className="container page-content">
        <section className="toolbar">
          <div className="search-box">
            <Search size={16} />
            <input
              type="text"
              value={searchTerm}
              onChange={handleSearchChange}
              placeholder="Tim theo ten sach, tac gia, the loai"
            />
          </div>
          <div className="counter-box">Tong sach: {books.length}</div>
        </section>

        {message.text && (
          <div className={`notice notice-${message.type}`}>
            <div className="flex items-center gap-3">
              {message.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
              <span>{message.text}</span>
            </div>
          </div>
        )}

        <section className="table-wrap">
          <table className="book-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Anh</th>
                <th>Ten sach</th>
                <th>Tac gia</th>
                <th>The loai</th>
                <th>NXB</th>
                <th>Nam</th>
                <th>So luong</th>
                <th>Mo ta</th>
                <th>Thao tac</th>
              </tr>
            </thead>
            <tbody>
              {books.map((book) => (
                <tr key={book.id}>
                  <td>{book.id}</td>
                  <td>
                    {book.imageUrl ? (
                      <img className="thumb" src={book.imageUrl} alt={book.title} />
                    ) : (
                      <div className="thumb thumb-empty">
                        <BookOpen size={14} />
                      </div>
                    )}
                  </td>
                  <td>{book.title}</td>
                  <td>{book.author}</td>
                  <td>{book.category || '-'}</td>
                  <td>{book.publisher || '-'}</td>
                  <td>{book.publishedYear || '-'}</td>
                  <td>{book.quantity ?? 0}</td>
                  <td className="description-cell">{book.description || '-'}</td>
                  <td>
                    <div className="row-actions">
                      <button type="button" className="btn btn-ghost" onClick={() => setDetailBook(book)}>
                        <Eye size={14} />
                      </button>
                      <button type="button" className="btn btn-ghost" onClick={() => openEditModal(book)}>
                        <Pencil size={14} />
                      </button>
                      <button type="button" className="btn btn-danger" onClick={() => requestDelete(book)}>
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {!isLoading && books.length === 0 && (
            <div className="empty-state">
              <BookOpen size={22} />
              <p>Khong co du lieu sach phu hop</p>
            </div>
          )}

          {isLoading && (
            <div className="loading-state">
              <span className="spinner" />
              <p>Dang tai du lieu...</p>
            </div>
          )}
        </section>
      </main>

      {isFormModalOpen && (
        <div className="modal-backdrop" role="presentation" onClick={closeFormModal}>
          <div className="modal" role="dialog" aria-modal="true" onClick={(event) => event.stopPropagation()}>
            <div className="modal-header">
              <h2>{selectedBook ? 'Cap nhat sach' : 'Them sach moi'}</h2>
              <button type="button" className="btn btn-ghost" onClick={closeFormModal}>
                <X size={16} />
              </button>
            </div>

            <form className="form-grid" onSubmit={handleSubmit}>
              <label>
                Ten sach *
                <input name="title" value={formData.title} onChange={handleInputChange} required />
              </label>
              <label>
                Tac gia *
                <input name="author" value={formData.author} onChange={handleInputChange} required />
              </label>
              <label>
                The loai
                <input name="category" value={formData.category} onChange={handleInputChange} />
              </label>
              <label>
                Nha xuat ban
                <input name="publisher" value={formData.publisher} onChange={handleInputChange} />
              </label>
              <label>
                Nam xuat ban
                <input
                  type="number"
                  name="publishedYear"
                  min="1000"
                  max="2100"
                  value={formData.publishedYear}
                  onChange={handleInputChange}
                />
              </label>
              <label>
                So luong
                <input
                  type="number"
                  name="quantity"
                  min="0"
                  value={formData.quantity}
                  onChange={handleInputChange}
                />
              </label>
              <label className="full-width">
                URL anh
                <input name="imageUrl" value={formData.imageUrl} onChange={handleInputChange} />
              </label>
              <label className="full-width">
                Mo ta
                <textarea name="description" rows="4" value={formData.description} onChange={handleInputChange} />
              </label>

              <div className="form-actions full-width">
                <button type="button" className="btn" onClick={closeFormModal}>
                  Huy
                </button>
                <button type="submit" className="btn btn-primary" disabled={isLoading}>
                  {selectedBook ? 'Luu thay doi' : 'Tao sach'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {detailBook && (
        <div className="modal-backdrop" role="presentation" onClick={() => setDetailBook(null)}>
          <div className="modal detail-modal" role="dialog" aria-modal="true" onClick={(event) => event.stopPropagation()}>
            <div className="modal-header">
              <h2>Chi tiet sach</h2>
              <button type="button" className="btn btn-ghost" onClick={() => setDetailBook(null)}>
                <X size={16} />
              </button>
            </div>

            <div className="detail-layout">
              <div>
                {detailBook.imageUrl ? (
                  <img className="detail-image" src={detailBook.imageUrl} alt={detailBook.title} />
                ) : (
                  <div className="detail-image detail-image-empty">
                    <BookOpen size={28} />
                  </div>
                )}
              </div>
              <div className="detail-grid">
                <p><strong>ID:</strong> {detailBook.id}</p>
                <p><strong>Ten sach:</strong> {detailBook.title}</p>
                <p><strong>Tac gia:</strong> {detailBook.author}</p>
                <p><strong>The loai:</strong> {detailBook.category || '-'}</p>
                <p><strong>Nha xuat ban:</strong> {detailBook.publisher || '-'}</p>
                <p><strong>Nam xuat ban:</strong> {detailBook.publishedYear || '-'}</p>
                <p><strong>So luong:</strong> {detailBook.quantity ?? 0}</p>
                <p className="full-width"><strong>Mo ta:</strong> {detailBook.description || '-'}</p>
                <p className="full-width"><strong>URL anh:</strong> {detailBook.imageUrl || '-'}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {deleteBook && (
        <div className="modal-backdrop" role="presentation" onClick={cancelDelete}>
          <div className="modal confirm-modal" role="dialog" aria-modal="true" onClick={(event) => event.stopPropagation()}>
            <div className="modal-header">
              <h2>Xac nhan xoa</h2>
              <button type="button" className="btn btn-ghost" onClick={cancelDelete}>
                <X size={16} />
              </button>
            </div>
            <p>
              Ban co chac chan muon xoa sach <strong>{deleteBook.title}</strong> (ID: {deleteBook.id})?
            </p>
            <div className="form-actions">
              <button type="button" className="btn" onClick={cancelDelete}>Huy</button>
              <button type="button" className="btn btn-danger" onClick={confirmDelete} disabled={isLoading}>
                Xoa
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
