import React, { useState, useEffect } from 'react';
import axios from 'axios';
import config from './config.js';
import './style.css';

const BookManager = () => {
  const [books, setBooks] = useState([]);
  const [book, setBook] = useState({ id: '', name: '' });
  const [idToFetch, setIdToFetch] = useState('');
  const [fetchedBook, setFetchedBook] = useState(null);
  const [message, setMessage] = useState('');
  const [editMode, setEditMode] = useState(false);

  const baseUrl = `${config.url}/bookapi`;

  useEffect(() => {
    fetchAllBooks();
  }, []);

  const fetchAllBooks = async () => {
    try {
      const res = await axios.get(`${baseUrl}/all`);
      setBooks(res.data);
    } catch (error) {
      setMessage('Failed to fetch books.');
    }
  };

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const addBook = async () => {
    if (!book.name.trim()) {
      setMessage('Book name is required.');
      return;
    }
    try {
      await axios.post(`${baseUrl}/add`, { name: book.name });
      setMessage('Book added successfully.');
      fetchAllBooks();
      resetForm();
    } catch (error) {
      setMessage('Error adding book.');
    }
  };

  const updateBook = async () => {
    if (!book.name.trim()) {
      setMessage('Book name is required.');
      return;
    }
    try {
      await axios.put(`${baseUrl}/update`, book);
      setMessage('Book updated successfully.');
      fetchAllBooks();
      resetForm();
    } catch (error) {
      setMessage('Error updating book.');
    }
  };

  const deleteBook = async (id) => {
    try {
      const res = await axios.delete(`${baseUrl}/delete/${id}`);
      setMessage(res.data);
      fetchAllBooks();
    } catch (error) {
      setMessage('Error deleting book.');
    }
  };

  const getBookById = async () => {
    try {
      const res = await axios.get(`${baseUrl}/get/${idToFetch}`);
      setFetchedBook(res.data);
      setMessage('');
    } catch (error) {
      setFetchedBook(null);
      setMessage('Book not found.');
    }
  };

  const handleEdit = (b) => {
    setBook(b);
    setEditMode(true);
    setMessage(`Editing book with ID ${b.id}`);
  };

  const resetForm = () => {
    setBook({ id: '', name: '' });
    setEditMode(false);
  };

  return (
    <div className="book-container">
      {message && (
        <div className={`message-banner ${message.toLowerCase().includes('error') ? 'error' : 'success'}`}>
          {message}
        </div>
      )}

      <h2>📚 Book Management System</h2>

      {/* Add / Edit Form */}
      <div>
        <h3>{editMode ? 'Edit Book' : 'Add Book'}</h3>
        <input
          type="text"
          name="name"
          placeholder="Book Name"
          value={book.name}
          onChange={handleChange}
        />
        <div className="btn-group">
          {!editMode ? (
            <button className="btn-blue" onClick={addBook}>Add Book</button>
          ) : (
            <>
              <button className="btn-green" onClick={updateBook}>Update Book</button>
              <button className="btn-gray" onClick={resetForm}>Cancel</button>
            </>
          )}
        </div>
      </div>

      {/* Get Book By ID */}
      <div>
        <h3>Get Book By ID</h3>
        <input
          type="number"
          value={idToFetch}
          onChange={(e) => setIdToFetch(e.target.value)}
          placeholder="Enter ID"
        />
        <button className="btn-blue" onClick={getBookById}>Fetch</button>

        {fetchedBook && (
          <div>
            <h4>Book Found:</h4>
            <pre>{JSON.stringify(fetchedBook, null, 2)}</pre>
          </div>
        )}
      </div>

      {/* All Books */}
      <div>
        <h3>All Books</h3>
        {books.length === 0 ? (
          <p>No books found.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {books.map((b) => (
                <tr key={b.id}>
                  <td>{b.id}</td>
                  <td>{b.name}</td>
                  <td>
                    <button className="btn-green" onClick={() => handleEdit(b)}>Edit</button>
                    <button className="btn-red" onClick={() => deleteBook(b.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default BookManager;
