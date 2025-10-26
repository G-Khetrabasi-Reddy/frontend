import React, { useState } from 'react';
import TransferForm from '../components/transaction/TransferForm';
import ExportCSVButton from '../components/transaction/ExportCSVButton';
// TransactionList and TransactionDetails are not needed for the user page

const UserTransactionsPage = () => {
    const [activeOperation, setActiveOperation] = useState('transfer'); // Default to transfer

    // Callback for TransferForm success
    const handleTransferSuccess = () => {
        // We could show a success message here
        alert("Transfer successful!");
    };

     // Helper to reset state when switching operations
    const switchOperation = (op) => {
        setActiveOperation(op);
    };

    return (
        <div className="p-4 max-w-7xl mx-auto">
            <h1 className="text-2xl font-semibold mb-4">My Transactions</h1>

            {/* Operation Buttons */}
            <div className="flex flex-wrap gap-2 mb-6 border-b pb-4">
                 <button
                    className={`px-3 py-1 rounded transition ${activeOperation === 'transfer' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                    onClick={() => switchOperation('transfer')}
                >
                    Transfer Money
                </button>
                 <button
                   className={`px-3 py-1 rounded transition ${activeOperation === 'export' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                   onClick={() => switchOperation('export')}
                >
                    Export My Transactions (CSV)
                </button>
            </div>

            {/* --- Conditional Rendering Area --- */}

            {/* Transfer Money */}
            {activeOperation === 'transfer' && (
                <TransferForm onTransferSuccess={handleTransferSuccess} />
            )}

            {/* Export CSV */}
             {activeOperation === 'export' && (
                 <div>
                    <p className="text-gray-600 mb-4">
                        Enter one of your account numbers to download its transaction history.
                    </p>
                    <ExportCSVButton />
                 </div>
             )}
        </div>
    );
};

export default UserTransactionsPage;