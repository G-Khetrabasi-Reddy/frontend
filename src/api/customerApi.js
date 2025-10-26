// src/api/customerApi.js
// import axios from "axios";
// import API_BASE_URL from "./axiosConfig";

// const CUSTOMER_API_URL = `${API_BASE_URL}/customer`;

// --- MOCK DATABASE ---
let mockCustomers = [
  {
    customerId: 1,
    name: "Admin User",
    phoneNumber: "9876543210",
    email: "admin@bank.com",
    address: "123 Admin St, Admin City",
    customerPin: "1234",
    aadharNumber: "111122223333",
    dob: "1990-01-01",
    status: "Active",
  },
  {
    customerId: 2,
    name: "Normal User",
    phoneNumber: "1234567890",
    email: "user@bank.com",
    address: "456 User Ave, User Town",
    customerPin: "4321",
    aadharNumber: "444455556666",
    dob: "1995-05-05",
    status: "Active",
  },
];
let nextCustomerId = 3;
// --- END MOCK DATABASE ---


// ➕ Add Customer
export const addCustomer = async (customer) => {
  console.log("MOCK: addCustomer", customer);
  const newCustomer = {
    ...customer,
    customerId: nextCustomerId++,
  };
  mockCustomers.push(newCustomer);
  
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({ 
        message: "Customer added successfully!",
        customer: newCustomer 
      });
    }, 500);
  });
}

// 🔍 Get Customer by ID
export const getCustomerById = async (customerId) => {
  console.log("MOCK: getCustomerById", customerId);
  const id = parseInt(customerId, 10);
  const customer = mockCustomers.find(c => c.customerId === id);
  
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (customer) {
        resolve({
          message: "Customer fetched successfully",
          customer: customer
        });
      } else {
        reject({ response: { data: { message: "Customer not found" } } });
      }
    }, 500);
  });
};

// 📋 Get All Customers
export const getAllCustomers = async () => {
  console.log("MOCK: getAllCustomers");
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        message: "Customers fetched successfully",
        customers: mockCustomers
      });
    }, 500);
  });
};

// ✏️ Update Customer
export const updateCustomer = async (customer) => {
  console.log("MOCK: updateCustomer", customer);
  mockCustomers = mockCustomers.map(c => 
    c.customerId === customer.customerId ? { ...c, ...customer } : c
  );
  
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({ 
        message: "Customer updated successfully",
        updated: true 
      });
    }, 500);
  });
};

// 🗑️ Delete Customer
export const deleteCustomer = async (customerId) => {
  console.log("MOCK: deleteCustomer", customerId);
  const id = parseInt(customerId, 10);
  mockCustomers = mockCustomers.filter(c => c.customerId !== id);
  
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({ 
        message: "Customer deleted successfully",
        deleted: true 
      });
    }, 500);
  });
};