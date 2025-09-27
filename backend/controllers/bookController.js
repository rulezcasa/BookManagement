const { Book } = require('../models');
exports.createBook = async (req, res) => {
  try {
    const { title, author } = req.body;
    
    if (!title || !author) {
      return res.status(400).json({ 
        error: 'Title and author are required' 
      });
    }

    const book = await Book.create({ title, author });
    res.status(201).json({
      success: true,
      message: 'Book created successfully',
      data: book
    });
  } catch (error) {
    console.error('Error creating book:', error);
    res.status(500).json({ 
      error: 'Failed to create book',
      details: error.message 
    });
  }
};

exports.getAllBooks = async (req, res) => {
  try {
    const books = await Book.findAll({
      order: [['id', 'ASC']]
    });
    
    res.status(200).json({
      success: true,
      count: books.length,
      data: books
    });
  } catch (error) {
    console.error('Error fetching books:', error);
    res.status(500).json({ 
      error: 'Failed to fetch books',
      details: error.message 
    });
  }
};

exports.getBookById = async (req, res) => {
  try {
    const { id } = req.params;
    
    if (!id || isNaN(id)) {
      return res.status(400).json({ 
        error: 'Valid book ID is required' 
      });
    }

    const book = await Book.findByPk(id);
    
    if (!book) {
      return res.status(404).json({ 
        error: 'Book not found' 
      });
    }

    res.status(200).json({
      success: true,
      data: book
    });
  } catch (error) {
    console.error('Error fetching book:', error);
    res.status(500).json({ 
      error: 'Failed to fetch book',
      details: error.message 
    });
  }
};

exports.updateBook = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, author } = req.body;

    if (!id || isNaN(id)) {
      return res.status(400).json({ 
        error: 'Valid book ID is required' 
      });
    }

    if (!title || !author) {
      return res.status(400).json({ 
        error: 'Title and author are required' 
      });
    }

    const existingBook = await Book.findByPk(id);
    if (!existingBook) {
      return res.status(404).json({ 
        error: 'Book not found' 
      });
    }

    await Book.update(
      { title, author },
      { where: { id } }
    );

    const updatedBook = await Book.findByPk(id);

    res.status(200).json({
      success: true,
      message: 'Book updated successfully',
      data: updatedBook
    });
  } catch (error) {
    console.error('Error updating book:', error);
    res.status(500).json({ 
      error: 'Failed to update book',
      details: error.message 
    });
  }
};

exports.deleteBook = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id || isNaN(id)) {
      return res.status(400).json({ 
        error: 'Valid book ID is required' 
      });
    }

    const existingBook = await Book.findByPk(id);
    if (!existingBook) {
      return res.status(404).json({ 
        error: 'Book not found' 
      });
    }

    await Book.destroy({ where: { id } });

    res.status(200).json({
      success: true,
      message: 'Book deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting book:', error);
    res.status(500).json({ 
      error: 'Failed to delete book',
      details: error.message 
    });
  }
};
