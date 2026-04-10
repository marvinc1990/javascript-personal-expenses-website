/*==================================
 STORAGE
 ===================================*/

const TRANSACTIONS_KEY = "transactions";

/**
 * Guarda las transacciones en el storage
 * @returns
 */
export function saveTransaction(transactions) {
    localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(transactions));
}

/**
 * Obtiene las transacciones en el storage
 * @returns
 */
export function getTransactions() {
    const transactions = localStorage.getItem(TRANSACTIONS_KEY);
    return transactions ? JSON.parse(transactions) : [];
}