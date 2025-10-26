// src/components/customer/AddCustomerForm.jsx
import { useState } from "react";
// We no longer need addCustomer here, the page will handle it.
// import { addCustomer } from "../../api/customerApi";

// Accept 'onAdd' and 'isSignup' props
const AddCustomerForm = ({ onAdd, isSignup = false }) => {
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    pin: "",
    aadharNumber: "",
    dob: "",
    status: "Active",
    password: "", // New field
  });

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustomer({ ...customer, [name]: value });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      name: customer.name,
      phoneNumber: customer.phone,
      email: customer.email,
      address: customer.address,
      customerPin: customer.pin,
      aadharNumber: customer.aadharNumber,
      dob: customer.dob,
      status: customer.status.toUpperCase(),
      // Include password if it's a signup form
      ...(isSignup && { password: customer.password }),
    };

    try{
      // Call the onAdd function passed from the page (SignupPage or CustomerPage)
      if (onAdd) {
        await onAdd(payload);
      }
      
      alert(isSignup ? "Signup successful!" : "Customer Created Successfully!");

      // Reset form after success
      handleReset();

    }catch(error){
      console.error("Error adding customer:", error.response?.data || error.message)
      alert(error.response?.data?.message || "Failed to add customer");
    }
  };

  // Reset form
  const handleReset = () => {
    setCustomer({
      name: "",
      phone: "",
      email: "",
      address: "",
      pin: "",
      aadharNumber: "",
      dob: "",
      status: "Active",
      password: "",
    });
  };

  return (
    <div className="max-w-4xl mx-auto bg-blue-50 p-6 rounded-2xl shadow-md">
      <h2 className="text-xl font-semibold mb-6">
        {isSignup ? "Create Your Account" : "Add New Customer"}
      </h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
            name="phone"
            value={customer.phone}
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
            onChange={handleChange}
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
            name="pin"
            value={customer.pin}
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

        {/* Password (Conditional) */}
        {isSignup && (
          <div>
            <label className="block text-gray-700 font-medium mb-1">Password</label>
            <input
              type="password"
              name="password"
              value={customer.password}
              onChange={handleChange}
              className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
              required
            />
          </div>
        )}

        {/* Status (Hidden for signup, default to Active) */}
        {!isSignup && (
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
        )}

        {/* Buttons */}
        <div className="md:col-span-2 flex gap-4 mt-2">
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
          >
            {isSignup ? "Sign Up" : "Create"}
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

export default AddCustomerForm;