import React, { useState, useEffect } from 'react';
import axios from 'axios';

function ReservationPage() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchReservations = async () => {
      try {
        setLoading(true);
        const response = await axios.get('http://127.0.0.1:8000/api/reservations/');
        setReservations(response.data.reservations);
        console.log(reservations);
      } catch (error) {
        console.error('Error fetching reservations:', error);
        setError('Failed to load reservations');
      } finally {
        setLoading(false);
      }
    };
    fetchReservations();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Supprimer cette réservation ?");
    if (confirmDelete) {
      try {
        await axios.delete(`http://127.0.0.1:8000/api/reservations/delete/${id}/`);
        setReservations(reservations.filter(res => res.id !== id));
      } catch (error) {
        console.error('Error deleting reservation:', error);
        alert('Failed to delete reservation');
      }
    }
  };

  if (loading) return <div className="text-center my-5">Chargement en cours...</div>;
  if (error) return <div className="alert alert-danger text-center my-5">{error}</div>;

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
        Réservations
      </h2>
      
      <div className="table-responsive">
        <table className="table table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th>ID</th>
              <th>Date Début</th>
              <th>Date Fin</th>
              <th>Montant Total</th>
              <th>Client ID</th>
              <th>Voiture ID</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {reservations.map((res) => (
              <tr key={res.id}>
                <td>{res.id}</td>
                <td>{res.date_debut}</td>
                <td>{res.date_fin}</td>
                <td>{res.montant_total} MAD</td>
                <td>{res.client}</td>
                <td>{res.voiture}</td>
                <td>
                  <button 
                    onClick={() => handleDelete(res.id)}
                    className="btn btn-sm btn-outline-danger"
                  >
                    <i className="fas fa-trash-alt me-1"></i>
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {reservations.length === 0 && (
        <div className="alert alert-info text-center">
          Aucune réservation trouvée
        </div>
      )}
    </div>
  );
}

export default ReservationPage;