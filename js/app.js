import { getTransactions, saveTransaction } from './storage.js';
import { getDataTransaction, renderChart, renderSummaryAmounts, renderTransactions } from './ui.js';
import { calculateSummary } from './expenses.js';
import { generateId } from './utils.js';

let transactions = getTransactions();

function eventListenerForm() {
    const form = document.getElementById('form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        try {
            const data = getDataTransaction();
            transactions.push({
                id: generateId(),
                description: data.description,
                type: data.type,
                category: data.category,
                amount: parseFloat(data.amount)
            });
            saveTransaction(transactions);
            renderUI();
        } catch (error) {
            alert(error);
        }
        form.reset();
    });
}

function eventListenerDelete() {
    const list = document.getElementById('transactions-container');
    list.addEventListener('click', (e) => {
        if (e.target.tagName === 'BUTTON') {
            const id = Number(e.target.dataset.id);
            transactions = transactions
                .filter(transaction => transaction.id !== id);
            saveTransaction(transactions);
            renderUI();
        }
    });
}

function renderUI() {
    renderTransactions(transactions);
    renderSummaryAmounts(calculateSummary(transactions));
    renderChart(transactions);
}

eventListenerForm();
eventListenerDelete();
renderUI();