import React from 'react';

// Helper function to format date/time (same as in TransactionList)
const formatDateTime = (dateTimeString) => {
    if (!dateTimeString) return 'N/A';
    try {
        const date = new Date(dateTimeString);
        return date.toLocaleString('en-IN', {
             year: 'numeric', month: 'short', day: 'numeric',
             hour: 'numeric', minute: '2-digit', hour12: true
        });
    } catch (e) {
        return dateTimeString;
    }
};

const TransactionDetails = ({ transaction }) => {
    if (!transaction) {
        return <p className="text-center text-gray-500 mt-6">No transaction details to display.</p>;
    }

    const {
        transactionId,
        senderAccountNumber,
        receiverAccountNumber,
        amount,
        transactionMode,
        status,
        transactionTime,
        description
    } = transaction;

    const statusStyle = status?.toUpperCase() === 'SUCCESS'
        ? "text-green-600 font-semibold"
        : "text-red-600 font-semibold";

    return (
        <div className="max-w-2xl mx-auto bg-white p-6 rounded-2xl shadow-md mt-6">
            <h3 className="text-lg font-semibold mb-4 text-blue-700 border-b pb-2">Transaction Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 text-sm">
                <div>
                    <p className="text-gray-500 font-medium">Transaction ID</p>
                    <p className="text-gray-800">{transactionId}</p>
                </div>
                <div>
                    <p className="text-gray-500 font-medium">Date & Time</p>
                    <p className="text-gray-800">{formatDateTime(transactionTime)}</p>
                </div>
                <div>
                    <p className="text-gray-500 font-medium">Sender Account</p>
                    <p className="text-gray-800 font-mono">{senderAccountNumber}</p>
                </div>
                <div>
                    <p className="text-gray-500 font-medium">Receiver Account</p>
                    <p className="text-gray-800 font-mono">{receiverAccountNumber}</p>
                </div>
                <div>
                    <p className="text-gray-500 font-medium">Amount</p>
                    <p className="text-gray-900 font-semibold text-base">₹{amount?.toFixed(2)}</p>
                </div>
                <div>
                    <p className="text-gray-500 font-medium">Status</p>
                    <p className={statusStyle}>{status || 'N/A'}</p>
                </div>
                 <div>
                    <p className="text-gray-500 font-medium">Mode</p>
                    <p className="text-gray-800">{transactionMode}</p>
                </div>
                 {description && (
                    <div className="md:col-span-2">
                        <p className="text-gray-500 font-medium">Description</p>
                        <p className="text-gray-800">{description}</p>
                    </div>
                 )}
            </div>
        </div>
    );
};

export default TransactionDetails;
