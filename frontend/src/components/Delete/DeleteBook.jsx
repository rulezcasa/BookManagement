import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const DeleteBook = ({ books, onDeleteBook }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [book, setBook] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const bookToDelete = books.find(book => book.id === parseInt(id));
    
    if (bookToDelete) {
      setBook(bookToDelete);
    } else {
      navigate('/');
    }
  }, [id, books, navigate]);

  const handleDelete = async () => {
    if (window.confirm(`Are you sure you want to delete "${book.title}" by ${book.author}?`)) {
      try {
        await onDeleteBook(book.id);
        navigate('/');
      } catch (err) {
        alert('Failed to delete book');
      }
    }
  };

  if (!book) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <div className="flex items-center space-x-2">
            <svg className="w-6 h-6 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <h4 className="text-lg font-semibold text-yellow-800">Book not found!</h4>
          </div>
          <p className="text-yellow-700 mt-2">Redirecting to home page...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-center">
        <div className="w-full max-w-md">
          <div className="bg-white border border-gray-200 rounded">
            <div className="bg-red-600 text-white px-6 py-4 rounded-t">
              <h3 className="text-xl font-semibold">Delete Book</h3>
            </div>
            <div className="p-6">
              <div className="bg-gray-50 border border-gray-200 rounded p-4 mb-6">
                <h4 className="font-semibold text-gray-900 text-lg mb-2">{book.title}</h4>
                <p className="text-gray-700 mb-1">
                  <strong>Author:</strong> {book.author}
                </p>
                <p className="text-sm text-gray-500">
                  <strong>ID:</strong> {book.id}
                </p>
              </div>
              
              <div className="flex space-x-3">
                <button
                  type="button"
                  className="flex-1 bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded font-medium"
                  onClick={() => navigate('/')}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded font-medium"
                  onClick={handleDelete}
                >
                  Delete Book
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteBook;
