import { useState, useEffect } from "react";

const UpdateCustomerForm = ({ existingCustomer, onUpdate }) => {
  // Initialize state with existing customer details
  const [customer, setCustomer] = useState({
    customerId: "",
    name: "",
    phoneNumber: "",
    email: "",
    address: "",
    customerPin: "",
    aadharNumber: "",
    dob: "",
    status: "Active",
  });

  useEffect(() => {
    if (existingCustomer) {
      setCustomer({ ...existingCustomer });
    }
  }, [existingCustomer]);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustomer({ ...customer, [name]: value });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Updated Customer:", customer);
    if (onUpdate) onUpdate(customer);
    alert("Customer updated successfully!");
  };

  // Reset form to initial customer data
  const handleReset = () => {
    setCustomer({ ...existingCustomer });
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-2xl shadow-md">
      <h2 className="text-xl font-semibold mb-6">Update Customer</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Customer ID */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Customer ID</label>
          <input
            type="text"
            name="customerId"
            value={customer.customerId}
            readOnly
            className="w-full border rounded-md p-2 bg-gray-100 cursor-not-allowed"
          />
        </div>

        {/* Name */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Name</label>
          <input
            type="text"
            name="name"
            value={customer.name}
            onChange={handleChange}
            className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
            required
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Phone Number</label>
          <input
            type="tel"
            name="phoneNumber"
            value={customer.phoneNumber}
            onChange={handleChange}
            className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
            required
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={customer.email}
            onChange={handleChange}
            className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
            required
          />
        </div>

        {/* Aadhar Number */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Aadhar Number</label>
          <input
            type="text"
            name="aadharNumber"
            value={customer.aadharNumber}
            readOnly
            className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
            required
          />
        </div>

        {/* Address */}
        <div className="md:col-span-2">
          <label className="block text-gray-700 font-medium mb-1">Address</label>
          <textarea
            name="address"
            value={customer.address}
            onChange={handleChange}
            className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
            rows={3}
            required
          />
        </div>

        {/* PIN */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">PIN</label>
          <input
            type="text"
            name="customerPin"
            value={customer.customerPin}
            onChange={handleChange}
            className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
            required
          />
        </div>

        {/* Date of Birth */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Date of Birth</label>
          <input
            type="date"
            name="dob"
            value={customer.dob}
            onChange={handleChange}
            className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
            required
          />
        </div>

        {/* Status */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Status</label>
          <select
            name="status"
            value={customer.status}
            onChange={handleChange}
            className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </div>

        {/* Buttons */}
        <div className="md:col-span-2 flex gap-4 mt-2">
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
          >
            Update
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="bg-gray-200 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-300 transition"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateCustomerForm;
