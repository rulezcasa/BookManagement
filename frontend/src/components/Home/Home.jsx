import React from 'react';
import { Link } from 'react-router-dom';

const Home = ({ books, onDeleteBook }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Books</h2>
        <Link 
          to="/create" 
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-medium"
        >
          Add Book
        </Link>
      </div>
      
      {books.length === 0 ? (
        <div className="bg-gray-50 border border-gray-200 rounded p-8 text-center">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No books found</h3>
          <p className="text-gray-600">Start by adding your first book using the "Add Book" button above.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {books.map((book) => (
            <div key={book.id} className="bg-white border border-gray-200 rounded p-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{book.title}</h3>
              <p className="text-gray-600 mb-2">
                <strong>Author:</strong> {book.author}
              </p>
              <p className="text-sm text-gray-500 mb-4">
                <strong>ID:</strong> {book.id}
              </p>
              
              <div className="flex space-x-2">
                <Link 
                  to={`/update/${book.id}`} 
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded text-sm font-medium text-center"
                >
                  Update
                </Link>
                <Link 
                  to={`/delete/${book.id}`} 
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded text-sm font-medium text-center"
                >
                  Delete
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
