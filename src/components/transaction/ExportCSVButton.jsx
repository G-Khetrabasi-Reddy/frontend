import React, { useState } from 'react';
import { downloadTransactionsCSV } from '../../api/transactionApi'; // Adjust path

const ExportCSVButton = () => {
    const [accountNumber, setAccountNumber] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleDownload = async () => {
        setError('');
        if (!accountNumber) {
            setError('Please enter an account number.');
            return;
        }
        setIsLoading(true);
        try {
            await downloadTransactionsCSV(accountNumber);
            // Success is handled by the browser download prompt
            setAccountNumber(''); // Clear input on success
        } catch (err) {
            // Error alert is handled within downloadTransactionsCSV, but we can set local error too
            setError(err.message || 'Failed to download CSV.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-md bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-lg font-semibold mb-4">Export Transactions to CSV</h3>
            <div className="flex flex-col sm:flex-row gap-2">
                <input
                    type="text"
                    placeholder="Enter Account Number"
                    value={accountNumber}
                    onChange={(e) => setAccountNumber(e.target.value)}
                    className="flex-1 border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300"
                />
                <button
                    onClick={handleDownload}
                    className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition disabled:opacity-50"
                    disabled={isLoading}
                >
                    {isLoading ? 'Downloading...' : 'Download CSV'}
                </button>
            </div>
             {error && <p className="text-red-600 mt-2 text-sm">{error}</p>}
        </div>
    );
};

export default ExportCSVButton;
