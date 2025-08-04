import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import axios from 'axios';

const Register = () => {
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    mot_de_passe: '',
    telephone: '',
    adresse: '',
    usertype: false
  });

  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await axios.post('http://127.0.0.1:8000/api/register/', {
        nom: formData.nom,
        prenom: formData.prenom,
        email: formData.email,
        mot_de_passe: formData.mot_de_passe,
        telephone: formData.telephone,
        adresse: formData.adresse,
        usertype: formData.usertype
      });

      if (response.status === 201) {
        navigate('/login');
      }
    } catch (err: any) {
      if (err.response) {
        // Afficher les erreurs de validation de Django
        const errors = err.response.data;
        const errorMessages = Object.values(errors).flat().join(', ');
        setError(errorMessages || "Erreur lors de l'inscription");
      } else {
        setError("Erreur de connexion au serveur");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-md">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold">Inscription</h2>
          <p className="text-sm text-gray-600">
            Déjà inscrit ?{' '}
            <Link to="/login" className="text-blue-600 hover:underline">
              Connectez-vous
            </Link>
          </p>
        </div>

        {error && (
          <div className="bg-red-100 text-red-700 px-4 py-2 rounded mb-4 text-sm">
            {error}
          </div>
        )}

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="prenom" className="block text-sm font-medium">
                Prénom
              </label>
              <input
                id="prenom"
                name="prenom"
                type="text"
                required
                value={formData.prenom}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded focus:ring focus:ring-blue-200"
              />
            </div>

            <div>
              <label htmlFor="nom" className="block text-sm font-medium">
                Nom
              </label>
              <input
                id="nom"
                name="nom"
                type="text"
                required
                value={formData.nom}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded focus:ring focus:ring-blue-200"
              />
            </div>
          </div>

          <div>
            <label htmlFor="telephone" className="block text-sm font-medium">
              Téléphone
            </label>
            <input
              id="telephone"
              name="telephone"
              type="tel"
              required
              value={formData.telephone}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded focus:ring focus:ring-blue-200"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded focus:ring focus:ring-blue-200"
            />
          </div>

          <div>
            <label htmlFor="mot_de_passe" className="block text-sm font-medium">
              Mot de passe
            </label>
            <input
              id="mot_de_passe"
              name="mot_de_passe"
              type="password"
              required
              value={formData.mot_de_passe}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded focus:ring focus:ring-blue-200"
            />
          </div>

          <div>
            <label htmlFor="adresse" className="block text-sm font-medium">
              Adresse
            </label>
            <input
              id="adresse"
              name="adresse"
              type="text"
              required
              value={formData.adresse}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded focus:ring focus:ring-blue-200"
            />
          </div>

          <div className="flex items-center">
            <input
              id="usertype"
              name="usertype"
              type="checkbox"
              checked={formData.usertype}
              onChange={handleChange}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label htmlFor="usertype" className="ml-2 block text-sm text-gray-900">
              Professionnel ?
            </label>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full flex justify-center items-center px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 ${
              isLoading ? 'opacity-75 cursor-not-allowed' : ''
            }`}
          >
            {isLoading ? (
              <>
                <Loader2 className="animate-spin h-4 w-4 mr-2" />
                Inscription en cours...
              </>
            ) : (
              "S'inscrire"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;