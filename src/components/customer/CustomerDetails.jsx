// src/components/customer/CustomerDetails.jsx
const CustomerDetails = ({ customer }) => {
  return (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
      {/* Card Header */}
      <div className="bg-blue-600 p-6">
        <h2 className="text-white text-xl font-semibold">Customer Details</h2>
      </div>

      {/* Card Body */}
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Name */}
        <div>
          <p className="text-gray-500 font-medium">Name</p>
          <p className="text-gray-800 font-semibold">{customer.name}</p>
        </div>

        {/* Phone */}
        <div>
          <p className="text-gray-500 font-medium">Phone Number</p>
          <p className="text-gray-800">{customer.phoneNumber}</p>
        </div>

        {/* Email */}
        <div>
          <p className="text-gray-500 font-medium">Email</p>
          <p className="text-gray-800">{customer.email}</p>
        </div>

        {/* Aadhar Number */}
        <div>
          <p className="text-gray-500 font-medium">Aadhar Number</p>
          <p className="text-gray-800">{customer.aadharNumber}</p>
        </div>

        {/* Address (span both columns) */}
        <div className="md:col-span-2">
          <p className="text-gray-500 font-medium">Address</p>
          <p className="text-gray-800">{customer.address}</p>
        </div>

        {/* PIN */}
        <div>
          <p className="text-gray-500 font-medium">PIN</p>
          <p className="text-gray-800">{customer.customerPin}</p>
        </div>

        {/* DOB */}
        <div>
          <p className="text-gray-500 font-medium">Date of Birth</p>
          <p className="text-gray-800">{customer.dob}</p>
        </div>

        {/* Status */}
        <div className="md:col-span-2">
          <p className="text-gray-500 font-medium">Status</p>
          <p
            className={`font-semibold ${
              customer.status === "Active" ? "text-green-600" : "text-red-600"
            }`}
          >
            {customer.status}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CustomerDetails;