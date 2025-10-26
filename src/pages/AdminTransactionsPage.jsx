// src/pages/TransactionPage.jsx (Admin - Final)
import React, { useState, useEffect } from 'react';
import { getAllTransactions, getTransactionById } from '../api/transactionApi';
// TransferForm is removed
import TransactionList from '../components/transaction/TransactionList';
import TransactionDetails from '../components/transaction/TransactionDetails';
import ExportCSVButton from '../components/transaction/ExportCSVButton';

const AdminTransactionsPage = () => {
    const [transactions, setTransactions] = useState([]);
    const [activeOperation, setActiveOperation] = useState('all'); // Default to showing all
    const [searchId, setSearchId] = useState('');
    const [foundTransaction, setFoundTransaction] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (activeOperation === 'all') {
            handleFetchAll();
        }
    }, [activeOperation]);

    const handleFetchAll = async () => {
        setIsLoading(true);
        setError('');
        try {
            const res = await getAllTransactions();
            setTransactions(res.transactions || []);
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to fetch transactions');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

     const handleSearchById = async () => {
        if (!searchId) {
            setError('Please enter a Transaction ID.');
            return;
        }
        setIsLoading(true);
        setError('');
        setFoundTransaction(null);
        try {
            const res = await getTransactionById(parseInt(searchId, 10));
            setFoundTransaction(res.transaction || null);
             if (!res.transaction) {
                 setError('Transaction not found.');
             }
        } catch (err) {
             setError(err.response?.data?.error || 'Error fetching transaction');
             console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    // handleTransferSuccess is REMOVED

     // Helper to reset search state when switching operations
    const switchOperation = (op) => {
        setActiveOperation(op);
        setSearchId("");
        setFoundTransaction(null);
        setError('');
    };

    return (
        <div className="p-4 max-w-7xl mx-auto">
            <h1 className="text-2xl font-semibold mb-4">Transaction Operations (Admin)</h1>

            {/* Operation Buttons */}
            <div className="flex flex-wrap gap-2 mb-6 border-b pb-4">
                 {/* Transfer Money Button is REMOVED */}
                 <button
                    className={`px-3 py-1 rounded transition ${activeOperation === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                    onClick={() => { switchOperation('all'); handleFetchAll(); }}
                >
                    View All Transactions
                </button>
                 <button
                    className={`px-3 py-1 rounded transition ${activeOperation === 'findById' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                    onClick={() => switchOperation('findById')}
                >
                    Find by Transaction ID
                </button>
                 <button
                   className={`px-3 py-1 rounded transition ${activeOperation === 'export' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                   onClick={() => switchOperation('export')}
                >
                    Export CSV by Account
                </button>
            </div>

            {/* --- Conditional Rendering Area --- */}
            {error && <p className="text-red-500 mb-4 text-center">{error}</p>}

            {/* Transfer Money is REMOVED */}

            {/* View All Transactions */}
            {activeOperation === 'all' && (
                isLoading ? <p>Loading transactions...</p> : <TransactionList transactions={transactions} />
            )}

            {/* Find by Transaction ID */}
            {activeOperation === 'findById' && (
                 <div className="max-w-md bg-white p-6 rounded-2xl shadow-md">
                   <h3 className="text-lg font-semibold mb-4">Find Transaction by ID</h3>
                   <div className="flex gap-2 mb-4">
                     <input
                        type="number"
                        placeholder="Enter Transaction ID"
                        value={searchId}
                        onChange={(e) => setSearchId(e.target.value)}
                        className="flex-1 border rounded px-3 py-2"
                        min="1"
                      />
                      <button
                        onClick={handleSearchById}
                        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition disabled:opacity-50"
                        disabled={isLoading}
                      >
                         {isLoading ? 'Searching...' : 'Search'}
                      </button>
                   </div>
                   {foundTransaction && <TransactionDetails transaction={foundTransaction} />}
                </div>
            )}

             {/* Export CSV */}
             {activeOperation === 'export' && (
                 <ExportCSVButton />
             )}

        </div>
    );
};

export default AdminTransactionsPage;