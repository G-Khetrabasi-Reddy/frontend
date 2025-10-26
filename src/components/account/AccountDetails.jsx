import React from 'react';

// This is a simple card to show the details of a single found account
const AccountDetails = ({ account }) => {
  return (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden mt-6">
      <div className="bg-blue-600 p-6">
        <h2 className="text-white text-xl font-semibold">Account Details</h2>
      </div>

      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <p className="text-gray-500 font-medium">Account Number</p>
          <p className="text-gray-800 font-semibold break-words">{account.accountNumber}</p>
        </div>
        <div>
          <p className="text-gray-500 font-medium">Customer ID</p>
          <p className="text-gray-800 font-semibold">{account.customerId}</p>
        </div>
        <div>
          <p className="text-gray-500 font-medium">Account Type</p>
          <p className="text-gray-800">{account.accountType}</p>
        </div>
        <div>
          <p className="text-gray-500 font-medium">Balance</p>
          <p className="text-gray-800 font-semibold text-blue-700">₹{account.balance.toFixed(2)}</p>
        </div>
        <div className="md:col-span-2">
          <p className="text-gray-500 font-medium">IFSC Code</p>
          <p className="text-gray-800">{account.ifscCode}</p>
        </div>
        <div className="md:col-span-2">
          <p className="text-gray-500 font-medium">Status</p>
          <p
            className={`font-semibold ${
              account.status.toUpperCase() === 'ACTIVE'
                ? 'text-green-600'
                : 'text-red-600'
            }`}
          >
            {account.status}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AccountDetails;
