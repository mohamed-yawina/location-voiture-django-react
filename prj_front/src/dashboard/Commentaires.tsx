import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Commentaires() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:8000/api/commentaires/');
        setMessages(response.data.commentaires); 
      } catch (error) {
        console.error('Error fetching messages:', error);
      }
    };
    fetchMessages();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Supprimer ce commentaire ?");
    if (confirmDelete) {
      try {
        await axios.delete(`http://127.0.0.1:8000/api/commentaires/delete/${id}/`);
        setMessages(messages.filter(message => message.id !== id));
      } catch (error) {
        console.error('Error deleting message:', error);
      }
    }
  };

  return (
    <div className="container my-5">
      <h2 className="text-center mb-5" style={{ 
        color: '#2c3e50', 
        fontWeight: '600',
        position: 'relative',
        paddingBottom: '15px'
      }}>
        <span style={{
          position: 'absolute',
          bottom: '0',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '100px',
          height: '3px',
          background: 'linear-gradient(to right, #3498db, #2ecc71)',
          borderRadius: '3px'
        }}></span>
        Commentaires Clients
      </h2>
      
      <div className="row g-4">
        {messages.map((message) => (
          <div className="col-lg-4 col-md-6" key={message.id}>
            <div className="card h-100 border-0" 
                 style={{ 
                   borderRadius: '12px',
                   boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
                   transition: 'all 0.3s ease',
                   overflow: 'hidden'
                 }}>
              <div className="card-body p-4" style={{ 
                background: 'linear-gradient(to bottom right, #f8f9fa, #ffffff)',
                borderLeft: '4px solid #3498db'
              }}>
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div>
                    <h5 className="mb-1" style={{ 
                      color: '#2c3e50', 
                      fontSize: '1.1rem',
                      fontWeight: '600'
                    }}>
                      <i className="fas fa-user me-2" style={{ color: '#3498db' }}></i>
                      {message.nom}
                    </h5>
                    <p className="text-muted mb-2" style={{ fontSize: '0.9rem' }}>
                      <i className="fas fa-envelope me-2" style={{ color: '#3498db' }}></i>
                      {message.email}
                    </p>
                  </div>
                  <div style={{
                    background: '#f1f8fe',
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <i className="fas fa-quote-right" style={{ 
                      color: '#7f8c8d', 
                      fontSize: '0.8rem'
                    }}></i>
                  </div>
                </div>

                <div className="mb-4" style={{
                  padding: '15px',
                  background: 'white',
                  borderRadius: '8px',
                  borderLeft: '3px solid #e0e0e0'
                }}>
                  <p className="mb-0" style={{ 
                    color: '#2c3e50',
                    fontStyle: 'italic'
                  }}>
                    "{message.message}"
                  </p>
                </div>

                <div className="d-flex justify-content-end">
                  <button 
                    onClick={() => handleDelete(message.id)}
                    style={{ 
                      background: 'none',
                      border: 'none',
                      color: '#e74c3c',
                      padding: '6px 12px',
                      borderRadius: '6px',
                      fontSize: '0.85rem',
                      fontWeight: '500',
                      display: 'flex',
                      alignItems: 'center',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <i className="fas fa-trash-alt me-2"></i>
                    Supprimer
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Styles */}
      <style jsx>{`
        .card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 25px rgba(0,0,0,0.1);
        }
        button:hover {
          background: rgba(231, 76, 60, 0.1) !important;
        }
      `}</style>
    </div>
  );
}

export default Commentaires;