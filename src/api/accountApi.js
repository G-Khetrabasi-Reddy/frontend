// src/api/accountApi.js
// import axios from "axios";
// import API_BASE_URL from "./axiosConfig";

// const ACCOUNT_API_URL = `${API_BASE_URL}/account`;

// --- MOCK DATABASE ---
let mockAccounts = [
  {
    accountId: 101,
    customerId: 1, // Admin's account
    createdAt: "2025-01-01T10:00:00",
    balance: 50000.00,
    accountType: "SAVINGS",
    accountNumber: "ADMIN0001",
    ifscCode: "BANK000001",
    status: "ACTIVE",
  },
  {
    accountId: 201,
    customerId: 2, // User's account
    createdAt: "2025-02-15T11:00:00",
    balance: 7500.50,
    accountType: "SAVINGS",
    accountNumber: "USER0001",
    ifscCode: "BANK000001",
    status: "ACTIVE",
  },
  {
    accountId: 202,
    customerId: 2, // User's second account
    createdAt: "2025-03-20T12:00:00",
    balance: 12000.00,
    accountType: "CURRENT",
    accountNumber: "USER0002",
    ifscCode: "BANK000001",
    status: "CLOSED",
  },
];
let nextAccountId = 203;
// --- END MOCK DATABASE ---


// ➕ Open a new account
export const openAccount = async (accountData) => {
  console.log("MOCK: openAccount", accountData);
  const newAccount = {
    ...accountData,
    accountId: nextAccountId++,
    createdAt: new Date().toISOString(),
    status: "ACTIVE",
  };
  mockAccounts.push(newAccount);
  
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        message: "Account opened successfully",
        account: newAccount
      });
    }, 500);
  });
};

// 📋 Get all accounts
export const getAllAccounts = async () => {
  console.log("MOCK: getAllAccounts");
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        message: "Accounts fetched successfully",
        accounts: mockAccounts
      });
    }, 500);
  });
};

// 🔍 Get account details
export const getAccountDetails = async (accountNumber) => {
  console.log("MOCK: getAccountDetails", accountNumber);
  const account = mockAccounts.find(a => a.accountNumber === accountNumber);
  
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (account) {
        resolve(account); // This endpoint returns the account directly
      } else {
        reject({ response: { data: { message: "Account not found" } } });
      }
    }, 500);
  });
};

// 💰 Get account balance
export const getAccountBalance = async (accountNumber) => {
  console.log("MOCK: getAccountBalance", accountNumber);
  const account = mockAccounts.find(a => a.accountNumber === accountNumber);

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (account) {
        resolve({
          accountNumber: account.accountNumber,
          balance: account.balance
        });
      } else {
        reject({ response: { data: { message: "Account not found" } } });
      }
    }, 500);
  });
};

// 🔒 Close an account
export const closeAccount = async (accountNumber) => {
  console.log("MOCK: closeAccount", accountNumber);
  let found = false;
  mockAccounts = mockAccounts.map(acc => {
    if (acc.accountNumber === accountNumber) {
      found = true;
      return { ...acc, status: "CLOSED" };
    }
    return acc;
  });

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (found) {
        resolve({ message: "Account closed successfully" });
      } else {
        reject({ response: { data: { message: "Account not found" } } });
      }
    }, 500);
  });
};