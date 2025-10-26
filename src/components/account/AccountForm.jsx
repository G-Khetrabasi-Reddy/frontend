import { useState } from "react";

// This form is used for the "Open Account" operation
const AccountForm = ({ onAccountOpened }) => {
  const initialState = {
    customerId: "",
    accountType: "SAVINGS",
    balance: 0.0,
    accountNumber: "",
    ifscCode: "",
  };
  const [account, setAccount] = useState(initialState);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAccount({ ...account, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // Clear previous errors

    try {
      // The onAccountOpened prop is the handleAddAccount function from AccountsPage
      await onAccountOpened(account);
      alert("Account opened successfully!");
      setAccount(initialState); // Reset form
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to open account.");
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-2xl shadow-md">
      <h2 className="text-xl font-semibold mb-6">Open New Account</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Customer ID */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Customer ID</label>
          <input
            type="number"
            name="customerId"
            value={account.customerId}
            onChange={handleChange}
            className="w-full border rounded-md p-2"
            required
          />
        </div>

        {/* Account Type */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Account Type</label>
          <select
            name="accountType"
            value={account.accountType}
            onChange={handleChange}
            className="w-full border rounded-md p-2 bg-white"
          >
            <option value="SAVINGS">SAVINGS</option>
            <option value="CURRENT">CURRENT</option>
          </select>
        </div>

        {/* Account Number */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Account Number</label>
          <input
            type="text"
            name="accountNumber"
            value={account.accountNumber}
            onChange={handleChange}
            className="w-full border rounded-md p-2"
            required
          />
        </div>

        {/* IFSC Code */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">IFSC Code</label>
          <input
            type="text"
            name="ifscCode"
            value={account.ifscCode}
            onChange={handleChange}
            className="w-full border rounded-md p-2"
            required
          />
        </div>

        {/* Initial Balance */}
        <div className="md:col-span-2">
          <label className="block text-gray-700 font-medium mb-1">Initial Balance</label>
          <input
            type="number"
            name="balance"
            value={account.balance}
            onChange={handleChange}
            className="w-full border rounded-md p-2"
            required
            min="0"
            step="0.01"
          />
        </div>
        
        {/* Buttons */}
        <div className="md:col-span-2 flex gap-4 mt-2">
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
          >
            Open Account
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="md:col-span-2 text-red-600 text-sm mt-2">
            {error}
          </div>
        )}
      </form>
    </div>
  );
};

export default AccountForm;
