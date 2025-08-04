import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Voitures() {
  const [voitures, setVoitures] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    marque: '',
    modele: '',
    annee: '',
    immatriculation: '',
    prix: '',
    disponible: true,
    image: null,
    category: 'sedan', // Default value from model
    transmission: 'automatic', // Default value from model
    features: [] // Array to hold selected feature names
  });

  useEffect(() => {
    fetchVoitures();
  }, []);

  const fetchVoitures = async () => {
    try {
      const response = await axios.get('http://127.0.0.1:8000/api/voitures/');
      setVoitures(response.data.voitures);
    } catch (error) {
      console.error("Erreur lors du chargement des voitures:", error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleFileChange = (e) => {
    setFormData({
      ...formData,
      image: e.target.files[0]
    });
  };

  const handleFeatureChange = (e) => {
    const { value, checked } = e.target;
    setFormData((prevData) => {
      if (checked) {
        return { ...prevData, features: [...prevData.features, value] };
      } else {
        return { ...prevData, features: prevData.features.filter((f) => f !== value) };
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const data = new FormData();
    data.append('marque', formData.marque);
    data.append('modele', formData.modele);
    data.append('annee', formData.annee);
    data.append('immatriculation', formData.immatriculation);
    data.append('prix', formData.prix);
    data.append('disponible', formData.disponible);
    data.append('category', formData.category);
    data.append('transmission', formData.transmission);
    formData.features.forEach((feature) => {
      data.append('features', feature);
    });
    if (formData.image) {
      data.append('image', formData.image);
    }

    try {
      if (editingId) {
        await axios.put(`http://127.0.0.1:8000/api/voitures/update/${editingId}/`, data, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        });
      } else {
        await axios.post('http://127.0.0.1:8000/api/voitures/create/', data, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        });
      }
      fetchVoitures();
      setShowForm(false);
      setEditingId(null);
      resetForm();
    } catch (error) {
      console.error("Erreur lors de l'ajout/modification:", error);
    }
  };

  const resetForm = () => {
    setFormData({
      marque: '',
      modele: '',
      annee: '',
      immatriculation: '',
      prix: '',
      disponible: true,
      image: null,
      category: 'sedan',
      transmission: 'automatic',
      features: []
    });
  };

  const handleEdit = (voiture) => {
    setEditingId(voiture.id);
    setFormData({
      marque: voiture.marque,
      modele: voiture.modele,
      annee: voiture.annee,
      immatriculation: voiture.immatriculation,
      prix: voiture.prix,
      disponible: voiture.disponible,
      image: null,
      category: voiture.category || 'sedan',
      transmission: voiture.transmission || 'automatic',
      features: voiture.features ? voiture.features.map((f) => f.name) : []
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Supprimer cette voiture ?");
    if (confirmDelete) {
      try {
        await axios.delete(`http://127.0.0.1:8000/api/voitures/delete/${id}/`);
        setVoitures(voitures.filter(voiture => voiture.id !== id));
      } catch (error) {
        console.error("Erreur lors de la suppression :", error);
      }
    }
  };

  return (
    <div className="container mx-auto my-5 px-4">
      {/* En-tête avec bouton d'ajout */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-semibold text-gray-800">
          Nos Voitures
          <span className="block w-16 h-1 mt-2 mx-auto bg-gradient-to-r from-blue-500 to-green-500 rounded"></span>
        </h2>
        <button 
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
          onClick={() => {
            setShowForm(!showForm);
            setEditingId(null);
            resetForm();
          }}
        >
          {showForm ? (
            <>
              <i className="fas fa-times mr-2"></i>
              Annuler
            </>
          ) : (
            <>
              <i className="fas fa-plus mr-2"></i>
              Ajouter une voiture
            </>
          )}
        </button>
      </div>

      {/* Formulaire d'ajout/modification */}
      {showForm && (
        <div className="bg-white rounded-xl shadow-lg mb-8 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-gray-800 text-white p-4">
            <h5 className="flex items-center text-lg font-medium">
              <i className="fas fa-car mr-3 text-xl"></i>
              {editingId ? 'Modifier la voiture' : 'Ajouter une nouvelle voiture'}
            </h5>
          </div>
          
          <div className="p-6">
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Marque */}
                <div className="flex items-center">
                  <label className="font-semibold text-gray-700 w-32">
                    <span className="text-red-500">Marque</span>
                  </label>
                  <input
                    type="text"
                    className="flex-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    name="marque"
                    value={formData.marque}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                {/* Modèle */}
                <div className="flex items-center">
                  <label className="font-semibold text-gray-700 w-32">
                    <span className="text-red-500">Modèle</span>
                  </label>
                  <input
                    type="text"
                    className="flex-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    name="modele"
                    value={formData.modele}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                {/* Année */}
                <div className="flex items-center">
                  <label className="font-semibold text-gray-700 w-32">
                    <span className="text-red-500">Année</span>
                  </label>
                  <input
                    type="number"
                    className="flex-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    name="annee"
                    value={formData.annee}
                    onChange={handleInputChange}
                    min="1900"
                    max={new Date().getFullYear() + 1}
                    required
                  />
                </div>
                
                {/* Immatriculation */}
                <div className="flex items-center">
                  <label className="font-semibold text-gray-700 w-32">
                    <span className="text-red-500">Immatriculation</span>
                  </label>
                  <input
                    type="text"
                    className="flex-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    name="immatriculation"
                    value={formData.immatriculation}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                {/* Prix */}
                <div className="flex items-center">
                  <label className="font-semibold text-gray-700 w-32">
                    <span className="text-red-500">Prix/jour</span>
                  </label>
                  <div className="flex-1 flex">
                    <input
                      type="number"
                      step="0.01"
                      className="flex-1 p-2 border rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      name="prix"
                      value={formData.prix}
                      onChange={handleInputChange}
                      min="0"
                      required
                    />
                    <span className="bg-gray-100 border border-l-0 rounded-r-lg p-2 text-gray-600">MAD</span>
                  </div>
                </div>
                
                {/* Disponibilité */}
                <div className="flex items-center">
                  <label className="font-semibold text-gray-700 w-32">
                    Disponibilité
                  </label>
                  <select
                    className="flex-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    name="disponible"
                    value={formData.disponible}
                    onChange={handleInputChange}
                  >
                    <option value={true}>Disponible</option>
                    <option value={false}>Indisponible</option>
                  </select>
                </div>

                {/* Category */}
                <div className="flex items-center">
                  <label className="font-semibold text-gray-700 w-32">
                    Catégorie
                  </label>
                  <select
                    className="flex-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                  >
                    <option value="sedan">Sedan</option>
                    <option value="suv">SUV</option>
                    <option value="hatchback">Hatchback</option>
                    <option value="coupe">Coupe</option>
                    <option value="van">Van</option>
                  </select>
                </div>

                {/* Transmission */}
                <div className="flex items-center">
                  <label className="font-semibold text-gray-700 w-32">
                    Transmission
                  </label>
                  <select
                    className="flex-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    name="transmission"
                    value={formData.transmission}
                    onChange={handleInputChange}
                  >
                    <option value="automatic">Automatic</option>
                    <option value="manual">Manual</option>
                  </select>
                </div>

                {/* Features */}
                <div className="col-span-2">
                  <label className="font-semibold text-gray-700 block mb-2">
                    Caractéristiques
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {['gps', 'ac', 'bluetooth', 'usb', 'sunroof'].map((feature) => (
                      <label key={feature} className="flex items-center">
                        <input
                          type="checkbox"
                          value={feature}
                          checked={formData.features.includes(feature)}
                          onChange={handleFeatureChange}
                          className="mr-2"
                        />
                        <span className="capitalize">{feature.replace('_', ' ')}</span>
                      </label>
                    ))}
                  </div>
                </div>
                
                {/* Image */}
                <div className="col-span-2 flex">
                  <label className="font-semibold text-gray-700 w-32 mt-2">
                    Image
                  </label>
                  <div className="flex-1">
                    <input
                      type="file"
                      className="p-2 border rounded-lg w-full"
                      id="imageUpload"
                      accept="image/*"
                      onChange={handleFileChange}
                    />
                    <small className="text-gray-500 block mt-1">
                      Formats acceptés: JPG, PNG, JPEG (Max 5MB)
                    </small>
                  </div>
                </div>
                
                {/* Boutons */}
                <div className="col-span-2 flex justify-end mt-4">
                  <button 
                    type="button"
                    className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg mr-3 hover:bg-gray-300 transition-colors"
                    onClick={() => {
                      setShowForm(false);
                      setEditingId(null);
                      resetForm();
                    }}
                  >
                    Annuler
                  </button>
                  <button 
                    type="submit" 
                    className="bg-gradient-to-r from-blue-600 to-gray-800 text-white px-6 py-2 rounded-lg hover:from-blue-700 hover:to-gray-900 transition-colors"
                  >
                    <i className="fas fa-save mr-2"></i>
                    {editingId ? 'Mettre à jour' : 'Enregistrer'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Liste des voitures */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {voitures.map((voiture) => (
          <div 
            key={voiture.id} 
            className="bg-white rounded-xl shadow-md overflow-hidden transform hover:scale-105 transition-transform duration-300"
          >
            {/* Image */}
            <div className="relative h-48 bg-gray-100">
              {voiture.image ? (
                <img 
                  src={`http://127.0.0.1:8000${voiture.image}`} 
                  alt={`${voiture.marque} ${voiture.modele}`}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  <i className="fas fa-car text-4xl"></i>
                </div>
              )}
              <span 
                className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-semibold ${
                  voiture.disponible ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                }`}
              >
                {voiture.disponible ? 'Disponible' : 'Indisponible'}
              </span>
            </div>

            {/* Contenu */}
            <div className="p-5">
              <h5 className="text-xl font-semibold text-gray-800 mb-3">
                {voiture.marque} {voiture.modele}
              </h5>
              <div className="space-y-2 text-sm text-gray-600">
                <p><span className="font-medium">Année:</span> {voiture.annee}</p>
                <p><span className="font-medium">Immatriculation:</span> {voiture.immatriculation}</p>
                <p><span className="font-medium">Prix/Jour:</span> {voiture.prix} MAD</p>
                <p><span className="font-medium">Catégorie:</span> {voiture.category || 'N/A'}</p>
                <p><span className="font-medium">Transmission:</span> {voiture.transmission || 'N/A'}</p>
                <p>
                  <span className="font-medium">Caractéristiques:</span>{' '}
                  {voiture.features && voiture.features.length > 0
                    ? voiture.features.map((f) => f.name).join(', ')
                    : 'Aucune'}
                </p>
              </div>

              {/* Boutons */}
              <div className="mt-4 flex justify-between">
                <button 
                  className="bg-blue-100 text-blue-600 px-3 py-1 rounded-lg hover:bg-blue-200 transition-colors flex items-center"
                  onClick={() => handleEdit(voiture)}
                >
                  <i className="fas fa-edit mr-1"></i>
                  Modifier
                </button>
                <button 
                  className="bg-red-100 text-red-600 px-3 py-1 rounded-lg hover:bg-red-200 transition-colors flex items-center"
                  onClick={() => handleDelete(voiture.id)}
                >
                  <i className="fas fa-trash mr-1"></i>
                  Supprimer
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Voitures;