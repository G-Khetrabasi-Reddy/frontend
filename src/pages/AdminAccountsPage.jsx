// src/pages/AccountPage.jsx (Admin - Final)
import { useEffect, useState } from "react";
import {
  getAllAccounts,
  getAccountDetails,
  getAccountBalance,
  // closeAccount is removed
} from "../api/accountApi";
import AccountList from "../components/account/AccountList";
import AccountDetails from "../components/account/AccountDetails";

const AdminAccountsPage = () => {
  const [accounts, setAccounts] = useState([]);
  const [activeOperation, setActiveOperation] = useState('all');
  const [searchNumber, setSearchNumber] = useState("");
  const [foundAccount, setFoundAccount] = useState(null);
  const [accountBalance, setAccountBalance] = useState(null);

  useEffect(() => {
    handleFetchAll();
  }, []);

  // --- Handlers ---

  const handleFetchAll = async () => {
    try {
      const res = await getAllAccounts();
      setAccounts(res.accounts || []);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to fetch accounts");
    }
  };

  const handleGetDetails = async () => {
    setAccountBalance(null);
    try {
      const res = await getAccountDetails(searchNumber);
      setFoundAccount(res || null);
    } catch (err) {
      setFoundAccount(null);
      console.error(err);
      alert(err.response?.data?.message || "Account not found");
    }
  };

  const handleCheckBalance = async () => {
    setFoundAccount(null);
    try {
      const res = await getAccountBalance(searchNumber);
      setAccountBalance(res.balance);
    } catch (err) {
      setAccountBalance(null);
      console.error(err);
      alert(err.response?.data?.message || "Account not found");
    }
  };

  // handleCloseAccount is REMOVED

  const switchOperation = (op) => {
    setActiveOperation(op);
    setSearchNumber("");
    setFoundAccount(null);
    setAccountBalance(null);
  };

  return (
    <div className="p-4 max-w-6xl mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Account Operations (Admin)</h1>

      {/* Operation Buttons */}
      <div className="flex flex-wrap gap-2 mb-4">
        <button
          className="bg-purple-600 text-white px-3 py-1 rounded hover:bg-purple-700 transition"
          onClick={() => {
            switchOperation("all");
            handleFetchAll();
          }}
        >
          View All Accounts
        </button>
        <button
          className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition"
          onClick={() => switchOperation("find")}
        >
          Find Account
        </button>
        {/* Close Account Button is REMOVED */}
      </div>

      {/* --- Conditional Rendering Area --- */}

      {/* View All Accounts */}
      {activeOperation === "all" && <AccountList accounts={accounts} />}

      {/* Find Account (Details or Balance) */}
      {activeOperation === "find" && (
        <div className="max-w-2xl bg-white p-6 rounded-2xl shadow-md">
          <h3 className="text-lg font-semibold mb-4">Find Account Details or Balance</h3>
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              placeholder="Enter Account Number"
              value={searchNumber}
              onChange={(e) => setSearchNumber(e.target.value)}
              className="flex-1 border rounded px-3 py-2"
            />
            <button
              onClick={handleGetDetails}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
            >
              Get Details
            </button>
            <button
              onClick={handleCheckBalance}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
            >
              Check Balance
            </button>
          </div>
          {/* Results Area */}
          {foundAccount && <AccountDetails account={foundAccount} />}
          {accountBalance !== null && (
            <div className="mt-6 text-center">
              <p className="text-gray-600 text-lg">Available Balance:</p>
              <p className="text-3xl font-bold text-blue-700">₹{accountBalance.toFixed(2)}</p>
            </div>
          )}
        </div>
      )}

      {/* Close Account is REMOVED */}

    </div>
  );
};

export default AdminAccountsPage;