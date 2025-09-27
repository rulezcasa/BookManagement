import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import api from './services/api';

import Home from './components/Home/Home';
import CreateBook from './components/Create/CreateBook';
import UpdateBook from './components/Update/UpdateBook';
import DeleteBook from './components/Delete/DeleteBook';

const App = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    try {
      const response = await api.getBooks();
      setBooks(response.data);
    } catch (err) {
      console.error('Error loading books:', err);
    }
  };

  const handleAddBook = async (newBook) => {
    try {
      const response = await api.createBook(newBook);
      setBooks(prevBooks => [...prevBooks, response.data]);
    } catch (err) {
      console.error('Error adding book:', err);
      throw err;
    }
  };

  const handleUpdateBook = async (updatedBook) => {
    try {
      const response = await api.updateBook(updatedBook.id, {
        title: updatedBook.title,
        author: updatedBook.author
      });
      setBooks(prevBooks => 
        prevBooks.map(book => 
          book.id === updatedBook.id ? response.data : book
        )
      );
    } catch (err) {
      console.error('Error updating book:', err);
      throw err;
    }
  };

  const handleDeleteBook = async (bookId) => {
    try {
      await api.deleteBook(bookId);
      setBooks(prevBooks => prevBooks.filter(book => book.id !== bookId));
    } catch (err) {
      console.error('Error deleting book:', err);
      throw err;
    }
  };

  return (
    <Router>
      <div className="App">
        <nav className="bg-gray-800">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex justify-center h-16">
              <div className="flex items-center">
                <h1 className="text-white text-xl font-bold">Book Management System</h1>
              </div>
            </div>
          </div>
        </nav>

        <Routes>
          <Route 
            path="/" 
            element={
              <Home 
                books={books} 
                onDeleteBook={handleDeleteBook}
              />
            } 
          />
          <Route 
            path="/create" 
            element={
              <CreateBook 
                onAddBook={handleAddBook} 
              />
            } 
          />
          <Route 
            path="/update/:id" 
            element={
              <UpdateBook 
                books={books} 
                onUpdateBook={handleUpdateBook} 
              />
            } 
          />
          <Route 
            path="/delete/:id" 
            element={
              <DeleteBook 
                books={books} 
                onDeleteBook={handleDeleteBook} 
              />
            } 
          />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
