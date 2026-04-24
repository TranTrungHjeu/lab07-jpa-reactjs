export interface Book {
  id: number;
  title: string;
  author: string;
  category?: string;
  publisher?: string;
  publishedYear?: number;
  quantity: number;
  description?: string;
  imageUrl?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ApiError {
  message: string;
}

export interface ApiResponse<T> {
  data: T;
  error?: ApiError;
}
