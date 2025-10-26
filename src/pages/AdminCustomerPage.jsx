// src/pages/CustomerPage.jsx (Admin - Final)
import { useEffect, useState } from "react";
// AddCustomerForm is removed
import CustomerDetails from "../components/customer/CustomerDetails";
import CustomerList from "../components/customer/CustomerList";
import UpdateCustomerForm from "../components/customer/UpdateCustomerForm";
import { 
  // addCustomer is removed
  getCustomerById,
  getAllCustomers,
  updateCustomer
 } from "../api/customerApi";

const AdminCustomerPage = () => {
  const [customers, setCustomers] = useState([]);
  const [activeOperation, setActiveOperation] = useState('all');
  const [searchId, setSearchId] = useState("");
  const [foundCustomer, setFoundCustomer] = useState(null);

  useEffect(() => {
    handleFetchAll();
  }, []);

  // --- Handlers ---
  // handleAddCustomer is REMOVED

  const handleFetchAll = async () => {
    try {
      const res = await getAllCustomers();
      setCustomers(res.customers || []);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to fetch customers");
    }
  };

  const handleSearch = async () => {
    try {
      const res = await getCustomerById(searchId);
      setFoundCustomer(res.customer || null);
      if (!res.customer) alert("Customer not found!");
    } catch (err) {
      console.error(err);
      alert("Error fetching customer");
    }
  };

  const handleUpdateCustomer = async (updatedCustomer) => {
    try {
      const res = await updateCustomer(updatedCustomer);
      alert(res.message);
      handleFetchAll();
    } catch (err) {
      console.error(err);
      alert("Failed to update customer");
    }
  };

  return (
    <div className="p-4 max-w-6xl mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Customer Operations (Admin)</h1>

      {/* Operation Buttons */}
      <div className="flex flex-wrap gap-2 mb-4">
        {/* Add Customer Button is REMOVED */}

        <button
          className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition"
          onClick={() => setActiveOperation("find")}
        >
          Find Customer by ID
        </button>

        <button
          className="bg-purple-600 text-white px-3 py-1 rounded hover:bg-purple-700 transition"
          onClick={() =>{
             setActiveOperation("all");
             handleFetchAll();
          }}
        >
          All Customers
        </button>

        <button
          className="bg-yellow-600 text-white px-3 py-1 rounded hover:bg-yellow-700 transition"
          onClick={() => setActiveOperation("update")}
        >
          Update Customer
        </button>
      </div>

      {/* Conditional Rendering */}

      {/* Add Customer is REMOVED */}

      {/* Find Customer */}
      {activeOperation === "find" && (
        <div className="max-w-2xl">
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              placeholder="Enter Customer ID"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              className="flex-1 border rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
            <button
              onClick={handleSearch}
              className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition"
            >
              Search
            </button>
          </div>
          {foundCustomer && <CustomerDetails customer={foundCustomer} />}
        </div>
      )}

      {/* All Customers */}
      {activeOperation === "all" && <CustomerList customers={customers} />}

      {/* Update Customer */}
      {activeOperation === "update" && (
        <div className="max-w-2xl">
          <input
            type="text"
            placeholder="Enter Customer ID to edit"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            className="w-full border rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-yellow-300 mb-2"
          />
          <button
            onClick={handleSearch}
            className="bg-yellow-600 text-white px-3 py-1 rounded hover:bg-yellow-700 transition mb-4"
          >
            Edit Customer
          </button>
          {foundCustomer && (
            <UpdateCustomerForm
              existingCustomer={foundCustomer}
              onUpdate={handleUpdateCustomer}
            />
          )}
        </div>
      )}
      
    </div>
  );
};

export default AdminCustomerPage;