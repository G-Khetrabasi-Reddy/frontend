import React from 'react';

// Helper function to format date/time
const formatDateTime = (dateTimeString) => {
    if (!dateTimeString) return 'N/A';
    try {
        const date = new Date(dateTimeString);
        // Adjust formatting as needed
        return date.toLocaleString('en-IN', {
             year: 'numeric', month: 'short', day: 'numeric',
             hour: 'numeric', minute: '2-digit', hour12: true
        });
    } catch (e) {
        return dateTimeString; // Return original if parsing fails
    }
};


const TransactionList = ({ transactions }) => {
    if (!transactions || transactions.length === 0) {
        return <p className="text-center text-gray-500 mt-6">No transactions found.</p>;
    }

    return (
        <div className="overflow-x-auto bg-white rounded-2xl shadow-md mt-6">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-blue-600 text-white">
                    <tr>
                        <th className="py-3 px-4 text-left text-xs font-semibold uppercase tracking-wider rounded-tl-2xl">ID</th>
                        <th className="py-3 px-4 text-left text-xs font-semibold uppercase tracking-wider">Sender Acc</th>
                        <th className="py-3 px-4 text-left text-xs font-semibold uppercase tracking-wider">Receiver Acc</th>
                        <th className="py-3 px-4 text-left text-xs font-semibold uppercase tracking-wider">Amount</th>
                        <th className="py-3 px-4 text-left text-xs font-semibold uppercase tracking-wider">Date & Time</th>
                        <th className="py-3 px-4 text-left text-xs font-semibold uppercase tracking-wider">Status</th>
                        <th className="py-3 px-4 text-left text-xs font-semibold uppercase tracking-wider">Mode</th>
                        <th className="py-3 px-4 text-left text-xs font-semibold uppercase tracking-wider rounded-tr-2xl">Description</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {transactions.map((t, index) => (
                        <tr key={t.transactionId || index} className="hover:bg-blue-50 transition-colors duration-150">
                            <td className="py-3 px-4 whitespace-nowrap text-sm text-gray-700">{t.transactionId}</td>
                            <td className="py-3 px-4 whitespace-nowrap text-sm text-gray-700">{t.senderAccountNumber}</td>
                            <td className="py-3 px-4 whitespace-nowrap text-sm text-gray-700">{t.receiverAccountNumber}</td>
                            <td className="py-3 px-4 whitespace-nowrap text-sm text-gray-900 font-medium">₹{t.amount?.toFixed(2)}</td>
                            <td className="py-3 px-4 whitespace-nowrap text-sm text-gray-600">{formatDateTime(t.transactionTime)}</td>
                            <td className="py-3 px-4 whitespace-nowrap text-sm">
                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                    t.status?.toUpperCase() === 'SUCCESS' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                }`}>
                                    {t.status || 'N/A'}
                                </span>
                            </td>
                            <td className="py-3 px-4 whitespace-nowrap text-sm text-gray-600">{t.transactionMode}</td>
                            <td className="py-3 px-4 text-sm text-gray-600 max-w-xs truncate" title={t.description}>{t.description || '-'}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default TransactionList;
