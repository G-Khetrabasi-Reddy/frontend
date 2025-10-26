import React, { useState } from 'react';
import { performTransfer } from '../../api/transactionApi';

const TransferForm = ({ onTransferSuccess }) => {
    const [formData, setFormData] = useState({
        senderAccountNumber: '',
        receiverAccountNumber: '',
        amount: '',
        pin: '',
        description: '',
        transactionMode: 'ONLINE', // Default or make it selectable
    });
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccessMessage('');
        setIsLoading(true);

        // Basic validation
        if (!formData.senderAccountNumber || !formData.receiverAccountNumber || !formData.amount || !formData.pin) {
            setError('Please fill in all required fields (Sender, Receiver, Amount, PIN).');
            setIsLoading(false);
            return;
        }
        if (parseFloat(formData.amount) <= 0) {
             setError('Amount must be positive.');
             setIsLoading(false);
             return;
        }
        if (formData.senderAccountNumber === formData.receiverAccountNumber) {
            setError('Sender and Receiver accounts cannot be the same.');
            setIsLoading(false);
            return;
        }


        try {
            const transferData = {
                ...formData,
                amount: parseFloat(formData.amount) // Ensure amount is a number
            };
            const response = await performTransfer(transferData);
            setSuccessMessage(response.message || 'Transfer successful!');
             // Optionally clear form
             setFormData({
                 senderAccountNumber: '',
                 receiverAccountNumber: '',
                 amount: '',
                 pin: '',
                 description: '',
                 transactionMode: 'ONLINE',
             });
            if (onTransferSuccess) {
                onTransferSuccess(response.transaction); // Pass transaction details up if needed
            }
        } catch (err) {
            console.error("Transfer error:", err.response?.data || err.message);
            setError(err.response?.data?.error || err.message || 'Transfer failed. Please check details and try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto bg-white p-6 rounded-2xl shadow-md">
            <h2 className="text-xl font-semibold mb-6 text-gray-800">Perform Money Transfer</h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Sender Account */}
                <div>
                    <label className="block text-gray-700 font-medium mb-1">Sender Account Number *</label>
                    <input
                        type="text"
                        name="senderAccountNumber"
                        value={formData.senderAccountNumber}
                        onChange={handleChange}
                        className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
                        required
                    />
                </div>

                {/* Receiver Account */}
                <div>
                    <label className="block text-gray-700 font-medium mb-1">Receiver Account Number *</label>
                    <input
                        type="text"
                        name="receiverAccountNumber"
                        value={formData.receiverAccountNumber}
                        onChange={handleChange}
                        className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
                        required
                    />
                </div>

                {/* Amount */}
                <div>
                    <label className="block text-gray-700 font-medium mb-1">Amount *</label>
                    <input
                        type="number"
                        name="amount"
                        value={formData.amount}
                        onChange={handleChange}
                        min="0.01" // Minimum amount
                        step="0.01" // Allow decimals
                        className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
                        required
                    />
                </div>

                {/* PIN */}
                <div>
                    <label className="block text-gray-700 font-medium mb-1">Sender PIN *</label>
                    <input
                        type="password" // Use password type for PIN
                        name="pin"
                        value={formData.pin}
                        onChange={handleChange}
                        className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
                        required
                    />
                </div>

                {/* Description */}
                <div className="md:col-span-2">
                    <label className="block text-gray-700 font-medium mb-1">Description (Optional)</label>
                    <input
                        type="text"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
                        maxLength={100} // Optional length limit
                    />
                </div>

                 {/* Transaction Mode (Optional - could be dropdown if needed) */}
                 {/* <div className="md:col-span-2">
                     <label className="block text-gray-700 font-medium mb-1">Mode</label>
                     <select name="transactionMode" value={formData.transactionMode} onChange={handleChange} className="...">
                        <option value="ONLINE">Online</option>
                        <option value="ATM">ATM</option>
                     </select>
                 </div> */}

                {/* Submit Button & Messages */}
                <div className="md:col-span-2 mt-2">
                    {error && <p className="text-red-600 mb-3 text-sm">{error}</p>}
                    {successMessage && <p className="text-green-600 mb-3 text-sm">{successMessage}</p>}
                    <button
                        type="submit"
                        className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition disabled:opacity-50"
                        disabled={isLoading}
                    >
                        {isLoading ? 'Processing...' : 'Transfer Money'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default TransferForm;
