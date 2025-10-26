// src/api/transactionApi.js
// import axios from 'axios';
// import API_BASE_URL from './axiosConfig';

// const TRANSACTION_API_URL = `${API_BASE_URL}/transaction`;

// --- MOCK DATABASE ---
// We need to import the mock accounts to update balances
// This is a bit hacky, but fine for a mock setup.
// Let's just keep it simple and not update balances.

let mockTransactions = [
  {
    transactionId: 1001,
    senderAccountId: 101, // Admin
    receiverAccountId: 201, // User
    senderAccountNumber: "ADMIN0001",
    receiverAccountNumber: "USER0001",
    amount: 500.00,
    transactionMode: "ONLINE",
    status: "SUCCESS",
    transactionTime: "2025-10-20T14:30:00",
    description: "Initial seed"
  },
  {
    transactionId: 1002,
    senderAccountId: 201, // User
    receiverAccountId: 202, // User 2
    senderAccountNumber: "USER0001",
    receiverAccountNumber: "USER0002",
    amount: 150.25,
    transactionMode: "ONLINE",
    status: "SUCCESS",
    transactionTime: "2025-10-21T09:15:00",
    description: "Transfer to current"
  },
];
let nextTransactionId = 1003;
// --- END MOCK DATABASE ---


export const performTransfer = async (transferData) => {
  console.log("MOCK: performTransfer", transferData);

  // Simple validation
  if (transferData.senderAccountNumber === transferData.receiverAccountNumber) {
    return new Promise((_, reject) => {
      setTimeout(() => reject({ response: { data: { error: "Sender and receiver accounts cannot be the same." } } }), 500);
    });
  }
  
  const newTransaction = {
    ...transferData,
    transactionId: nextTransactionId++,
    status: "SUCCESS",
    transactionTime: new Date().toISOString(),
  };
  mockTransactions.push(newTransaction);
  
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        message: "Transfer successful",
        transaction: newTransaction
      });
    }, 1000); // Simulate network delay
  });
};

export const getTransactionById = async (transactionId) => {
  console.log("MOCK: getTransactionById", transactionId);
  const id = parseInt(transactionId, 10);
  const transaction = mockTransactions.find(t => t.transactionId === id);

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (transaction) {
        resolve({
          message: "Transaction found successfully",
          transaction: transaction
        });
      } else {
        reject({ response: { data: { error: "Transaction not found" } } });
      }
    }, 500);
  });
};

export const getAllTransactions = async () => {
  console.log("MOCK: getAllTransactions");
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        message: "All transactions fetched successfully",
        transactions: mockTransactions
      });
    }, 500);
  });
};

export const downloadTransactionsCSV = async (accountNumber) => {
  console.log("MOCK: downloadTransactionsCSV", accountNumber);
  
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!accountNumber) {
        reject(new Error("Account number must be provided."));
      }
      
      // Simulate CSV data
      const csvHeader = "Transaction ID,Sender Account,Receiver Account,Amount,Date,Description,Mode\n";
      const csvBody = mockTransactions
        .filter(t => t.senderAccountNumber === accountNumber || t.receiverAccountNumber === accountNumber)
        .map(t => 
          [t.transactionId, t.senderAccountNumber, t.receiverAccountNumber, t.amount, t.transactionTime, t.description, t.transactionMode].join(',')
        ).join('\n');
      
      const csvData = csvHeader + csvBody;
      
      // Create a blob and trigger download
      const blob = new Blob([csvData], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `transactions_${accountNumber}.csv`);
      document.body.appendChild(link);
      link.click();
      
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      resolve();
    }, 1000);
  });
};