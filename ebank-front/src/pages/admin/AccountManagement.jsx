import React, { useState, useEffect } from 'react';
import { accountService } from '../../services/accountService';
import { clientService } from '../../services/clientService';
import { Plus, Search, Edit, Trash2, CreditCard, User, DollarSign } from 'lucide-react';

const AccountManagement = () => {
  const [accounts, setAccounts] = useState([]);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingAccount, setEditingAccount] = useState(null);
  const [deletingAccount, setDeletingAccount] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [accountsData, clientsData] = await Promise.all([
        accountService.getAllAccounts(),
        clientService.getAllClients()
      ]);
      setAccounts(accountsData);
      setClients(clientsData);
    } catch (error) {
      console.error('Erreur lors du chargement des données:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredAccounts = accounts.filter(account =>
    account.rib.includes(searchTerm) ||
    account.client?.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    account.client?.prenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    account.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getClientName = (clientId) => {
    const client = clients.find(c => c.id === clientId);
    return client ? `${client.prenom} ${client.nom}` : 'Client inconnu';
  };

  const handleDelete = async (accountId) => {
    try {
      await accountService.deleteAccount(accountId);
      fetchData();
      setDeletingAccount(null);
    } catch (error) {
      console.error('Erreur lors de la suppression du compte:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Erreur lors de la suppression du compte';
      alert(errorMessage);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestion des comptes</h1>
          <p className="text-gray-600 mt-2">Gérez les comptes bancaires</p>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          className="btn btn-primary flex items-center"
        >
          <Plus className="w-4 h-4 mr-2" />
          Nouveau compte
        </button>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Rechercher un compte..."
            className="input pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Accounts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAccounts.map((account) => (
          <div key={account.id} className="card">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center">
                <div className="p-2 bg-primary-100 rounded-lg mr-3">
                  <CreditCard className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {account.rib}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {getClientName(account.client?.id)}
                  </p>
                </div>
              </div>
              <div className="flex space-x-2">
                <button 
                  onClick={() => setEditingAccount(account)}
                  className="text-blue-600 hover:text-blue-800"
                  title="Modifier"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setDeletingAccount(account)}
                  className="text-red-600 hover:text-red-800"
                  title="Supprimer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Solde</span>
                <span className="text-lg font-bold text-gray-900">
                  {account.solde.toLocaleString('fr-FR', { style: 'currency', currency: 'MAD' })}
                </span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Statut</span>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                  account.status === 'OUVERT' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {account.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredAccounts.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <CreditCard className="w-16 h-16 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {searchTerm ? 'Aucun compte trouvé' : 'Aucun compte'}
          </h3>
          <p className="text-gray-600">
            {searchTerm 
              ? 'Essayez de modifier votre recherche' 
              : 'Commencez par ajouter un nouveau compte'
            }
          </p>
        </div>
      )}

      {/* Create Account Modal */}
      {showCreateForm && (
        <CreateAccountModal
          clients={clients}
          onClose={() => setShowCreateForm(false)}
          onSuccess={() => {
            setShowCreateForm(false);
            fetchData();
          }}
        />
      )}

      {/* Edit Account Modal */}
      {editingAccount && (
        <EditAccountModal
          account={editingAccount}
          onClose={() => setEditingAccount(null)}
          onSuccess={() => {
            setEditingAccount(null);
            fetchData();
          }}
        />
      )}

      {/* Delete Confirmation Modal */}
      {deletingAccount && (
        <DeleteAccountConfirmModal
          account={deletingAccount}
          onClose={() => setDeletingAccount(null)}
          onConfirm={() => handleDelete(deletingAccount.id)}
        />
      )}
    </div>
  );
};

const CreateAccountModal = ({ clients, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    rib: '',
    clientId: '',
    solde: '0'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await accountService.createAccount({
        rib: formData.rib,
        clientId: parseInt(formData.clientId),
        solde: parseFloat(formData.solde)
      });
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la création du compte');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full">
        <h2 className="text-xl font-bold mb-4">Nouveau compte bancaire</h2>
        
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">RIB *</label>
            <input
              type="text"
              name="rib"
              value={formData.rib}
              onChange={handleChange}
              className="input"
              placeholder="Ex: RIB001234567890"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Client *</label>
            <select
              name="clientId"
              value={formData.clientId}
              onChange={handleChange}
              className="input"
              required
            >
              <option value="">Sélectionnez un client</option>
              {clients.map((client) => (
                <option key={client.id} value={client.id}>
                  {client.prenom} {client.nom} - {client.cin}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Solde initial</label>
            <input
              type="number"
              name="solde"
              value={formData.solde}
              onChange={handleChange}
              className="input"
              step="0.01"
              min="0"
            />
          </div>

          <div className="flex space-x-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 btn btn-secondary"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 btn btn-primary"
            >
              {loading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mx-auto"></div>
              ) : (
                'Créer'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const EditAccountModal = ({ account, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    solde: account.solde.toString(),
    status: account.status
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await accountService.updateAccount(account.id, {
        solde: parseFloat(formData.solde),
        status: formData.status
      });
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la modification du compte');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full">
        <h2 className="text-xl font-bold mb-4">Modifier le compte</h2>
        
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm mb-4">
            {error}
          </div>
        )}

        <div className="mb-4 p-3 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">RIB</p>
          <p className="text-lg font-semibold text-gray-900">{account.rib}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Solde</label>
            <input
              type="number"
              name="solde"
              value={formData.solde}
              onChange={handleChange}
              className="input"
              step="0.01"
              min="0"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Statut *</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="input"
              required
            >
              <option value="OUVERT">OUVERT</option>
              <option value="BLOQUE">BLOQUE</option>
              <option value="CLOTURE">CLOTURE</option>
            </select>
          </div>

          <div className="flex space-x-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 btn btn-secondary"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 btn btn-primary"
            >
              {loading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mx-auto"></div>
              ) : (
                'Enregistrer'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const DeleteAccountConfirmModal = ({ account, onClose, onConfirm }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full">
        <h2 className="text-xl font-bold mb-4 text-red-600">Confirmer la suppression</h2>
        
        <p className="text-gray-700 mb-6">
          Êtes-vous sûr de vouloir supprimer le compte <strong>{account.rib}</strong> ?
          Cette action est irréversible.
        </p>

        <div className="flex space-x-4">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 btn btn-secondary"
          >
            Annuler
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 btn bg-red-600 hover:bg-red-700 text-white"
          >
            Supprimer
          </button>
        </div>
      </div>
    </div>
  );
};

export default AccountManagement;
