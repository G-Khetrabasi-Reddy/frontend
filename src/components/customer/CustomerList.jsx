const CustomerList = ({ customers }) => {
  if (!customers || customers.length === 0) {
    return (
      <div className="text-center text-gray-500 mt-10">
        No customers available.
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Customer List</h2>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-2xl shadow-md">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="py-3 px-4 text-left rounded-tl-2xl">Name</th>
              <th className="py-3 px-4 text-left">Phone</th>
              <th className="py-3 px-4 text-left">Email</th>
              <th className="py-3 px-4 text-left">Aadhar</th>
              <th className="py-3 px-4 text-left">Address</th>
              <th className="py-3 px-4 text-left">PIN</th>
              <th className="py-3 px-4 text-left">DOB</th>
              <th className="py-3 px-4 text-left rounded-tr-2xl">Status</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer, index) => (
              <tr
                key={index}
                className={`border-b hover:bg-blue-50 ${
                  index % 2 === 0 ? "bg-gray-50" : "bg-white"
                }`}
              >
                <td className="py-3 px-4">{customer.name}</td>
                <td className="py-3 px-4">{customer.phone}</td>
                <td className="py-3 px-4">{customer.email}</td>
                <td className="py-3 px-4">{customer.aadharNumber}</td>
                <td className="py-3 px-4">{customer.address}</td>
                <td className="py-3 px-4">{customer.pin}</td>
                <td className="py-3 px-4">{customer.dob}</td>
                <td
                  className={`py-3 px-4 font-semibold ${
                    customer.status === "Active" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {customer.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CustomerList;
