import { useEffect, useState } from "react";
import {
  openAccount,
  getAllAccounts,
  closeAccount,
} from "../api/accountApi";
import AccountForm from "../components/account/AccountForm";
import AccountList from "../components/account/AccountList";
import useAuth from "../hooks/useAuth"; // Import useAuth

const UserAccountsPage = () => {
  const [myAccounts, setMyAccounts] = useState([]);
  const [activeOperation, setActiveOperation] = useState('all'); // Default to 'all'
  const [searchNumber, setSearchNumber] = useState(""); // For closing
  const { user } = useAuth(); // Get the logged-in user

  useEffect(() => {
    if (user) {
      handleFetchMyAccounts();
    }
  }, [user]);

  // --- Handlers ---

  const handleFetchMyAccounts = async () => {
    if (!user) return;
    try {
      const res = await getAllAccounts();
      // Filter the results to show only this user's accounts
      const userAccounts = (res.accounts || []).filter(
        (acc) => acc.customerId === user.customerId
      );
      setMyAccounts(userAccounts);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to fetch accounts");
    }
  };

  // This function is passed to AccountForm
  const handleOpenAccount = async (accountData) => {
    // We re-throw the error so the form can catch it
    try {
      // Ensure the account is being opened for the logged-in user
      const dataWithUserId = { ...accountData, customerId: user.customerId };
      await openAccount(dataWithUserId);
      await handleFetchMyAccounts(); // Refresh list after adding
    } catch (err)
 {
      console.error("Open account error:", err.response?.data || err.message);
      throw err; // Re-throw to be caught by AccountForm
    }
  };

  const handleCloseAccount = async () => {
    if (!searchNumber) {
      alert("Please enter one of your account numbers.");
      return;
    }
    // Check if the account number belongs to the user
    if (!myAccounts.find(acc => acc.accountNumber === searchNumber)) {
      alert("That account number does not belong to you.");
      return;
    }
    if (!window.confirm(`Are you sure you want to CLOSE account: ${searchNumber}?`)) {
      return;
    }
    
    try {
      const res = await closeAccount(searchNumber);
      alert(res.message);
      await handleFetchMyAccounts(); // Refresh list
      setSearchNumber("");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to close account");
    }
  };

  // Helper to reset search state when switching operations
  const switchOperation = (op) => {
    setActiveOperation(op);
    setSearchNumber("");
  };

  return (
    <div className="p-4 max-w-6xl mx-auto">
      <h1 className="text-2xl font-semibold mb-4">My Accounts</h1>

      {/* Operation Buttons */}
      <div className="flex flex-wrap gap-2 mb-4">
        <button
          className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition"
          onClick={() => switchOperation("open")}
        >
          Open New Account
        </button>
        <button
          className="bg-purple-600 text-white px-3 py-1 rounded hover:bg-purple-700 transition"
          onClick={() => {
            switchOperation("all");
            handleFetchMyAccounts();
          }}
        >
          View All My Accounts
        </button>
        <button
          className="bg-yellow-600 text-white px-3 py-1 rounded hover:bg-yellow-700 transition"
          onClick={() => switchOperation("close")}
        >
          Close an Account
        </button>
      </div>

      {/* --- Conditional Rendering Area --- */}

      {/* Open Account */}
      {activeOperation === "open" && (
        <AccountForm onAccountOpened={handleOpenAccount} />
      )}

      {/* View All Accounts */}
      {activeOperation === "all" && <AccountList accounts={myAccounts} />}

      {/* Close Account */}
      {activeOperation === "close" && (
        <div className="max-w-md bg-white p-6 rounded-2xl shadow-md">
           <h3 className="text-lg font-semibold mb-4">Close Account</h3>
           <p className="text-sm text-gray-600 mb-3">Enter the account number you wish to close.</p>
           <div className="flex gap-2">
             <input
                type="text"
                placeholder="Enter Account Number"
                value={searchNumber}
                onChange={(e) => setSearchNumber(e.target.value)}
                className="flex-1 border rounded px-3 py-2"
              />
              <button
                onClick={handleCloseAccount}
                className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700 transition"
              >
                Close
              </button>
           </div>
        </div>
      )}

    </div>
  );
};

export default UserAccountsPage;