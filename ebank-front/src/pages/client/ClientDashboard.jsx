import React, { useState, useEffect } from 'react';
import { accountService } from '../../services/accountService';
import { ArrowRight, CreditCard, TrendingUp, TrendingDown, Calendar, Search, DollarSign } from 'lucide-react';

const ClientDashboard = () => {
  const [accounts, setAccounts] = useState([]);
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [dashboardData, setDashboardData] = useState(null);
  const [operations, setOperations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  useEffect(() => {
    fetchAccounts();
  }, []);

  useEffect(() => {
    if (selectedAccount) {
      fetchDashboardData(selectedAccount.id);
      fetchOperations(selectedAccount.id);
      setCurrentPage(1);
    }
  }, [selectedAccount]);

  const fetchAccounts = async () => {
    try {
      const data = await accountService.getClientAccounts();
      setAccounts(data);
      if (data.length > 0) {
        setSelectedAccount(data[0]);
      }
    } catch (error) {
      console.error('Erreur lors du chargement des comptes:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchDashboardData = async (accountId) => {
    try {
      const data = await accountService.getAccountDashboard(accountId);
      setDashboardData(data);
    } catch (error) {
      console.error('Erreur lors du chargement du dashboard:', error);
    }
  };

  const fetchOperations = async (accountId) => {
    try {
      const data = await accountService.getAccountOperations(accountId);
      setOperations(data);
    } catch (error) {
      console.error('Erreur lors du chargement des opérations:', error);
    }
  };

  const filteredOperations = operations.filter(operation =>
    operation.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    operation.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.max(1, Math.ceil(filteredOperations.length / pageSize));
  const currentPageSafe = Math.min(currentPage, totalPages);
  const startIndex = (currentPageSafe - 1) * pageSize;
  const paginatedOperations = filteredOperations.slice(startIndex, startIndex + pageSize);

  const handleSearchChange = (value) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatAmount = (amount, type) => {
    const formatted = amount.toLocaleString('fr-FR', { style: 'currency', currency: 'MAD' });
    return type === 'DEBIT' ? `-${formatted}` : `+${formatted}`;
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
          <h1 className="text-3xl font-bold text-gray-900">Tableau de bord</h1>
          <p className="text-gray-600 mt-2">Vue d'ensemble de vos comptes</p>
        </div>
        <button
          onClick={() => window.location.href = '/client/transfer'}
          className="btn btn-primary flex items-center"
        >
          <ArrowRight className="w-4 h-4 mr-2" />
          Nouveau virement
        </button>
      </div>

      {/* Account Selector */}
      {accounts.length > 1 && (
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Sélectionner un compte
          </label>
          <select
            value={selectedAccount?.id || ''}
            onChange={(e) => {
              const account = accounts.find(a => a.id === parseInt(e.target.value));
              setSelectedAccount(account);
            }}
            className="input"
          >
            {accounts.map((account) => (
              <option key={account.id} value={account.id}>
                {account.rib} - {account.solde.toLocaleString('fr-FR', { style: 'currency', currency: 'MAD' })}
              </option>
            ))}
          </select>
        </div>
      )}

      {selectedAccount && dashboardData && (
        <>
          {/* Account Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="card">
              <div className="flex items-center">
                <div className="p-3 bg-primary-100 rounded-lg mr-4">
                  <CreditCard className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">RIB</p>
                  <p className="text-lg font-semibold text-gray-900">{dashboardData.rib}</p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center">
                <div className="p-3 bg-green-100 rounded-lg mr-4">
                  <DollarSign className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Solde disponible</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {dashboardData.solde.toLocaleString('fr-FR', { style: 'currency', currency: 'MAD' })}
                  </p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center">
                <div className="p-3 bg-blue-100 rounded-lg mr-4">
                  <Calendar className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Dernières opérations</p>
                  <p className="text-lg font-semibold text-gray-900">{dashboardData.lastOperations?.length || 0}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Operations Section */}
          <div className="card">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Dernières opérations</h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Rechercher..."
                  className="input pl-10 text-sm"
                  style={{ width: '200px' }}
                  value={searchTerm}
                  onChange={(e) => handleSearchChange(e.target.value)}
                />
              </div>
            </div>

            {filteredOperations.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Description
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Type
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Montant
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {paginatedOperations.map((operation) => (
                      <tr key={operation.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {formatDate(operation.dateOperation)}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">
                          {operation.description || 'Opération sans description'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            operation.type === 'CREDIT' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {operation.type === 'CREDIT' ? (
                              <TrendingUp className="w-3 h-3 mr-1" />
                            ) : (
                              <TrendingDown className="w-3 h-3 mr-1" />
                            )}
                            {operation.type}
                          </span>
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${
                          operation.type === 'CREDIT' ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {formatAmount(operation.montant, operation.type)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {/* Pagination controls */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-between mt-4">
                    <button
                      className="btn btn-secondary text-sm"
                      disabled={currentPageSafe === 1}
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    >
                      Précédent
                    </button>
                    <span className="text-sm text-gray-600">
                      Page {currentPageSafe} sur {totalPages}
                    </span>
                    <button
                      className="btn btn-secondary text-sm"
                      disabled={currentPageSafe === totalPages}
                      onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    >
                      Suivant
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <Calendar className="w-16 h-16 mx-auto" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {searchTerm ? 'Aucune opération trouvée' : 'Aucune opération'}
                </h3>
                <p className="text-gray-600">
                  {searchTerm 
                    ? 'Essayez de modifier votre recherche' 
                    : 'Ce compte n\'a pas encore d\'opérations'
                  }
                </p>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default ClientDashboard;
