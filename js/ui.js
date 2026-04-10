/*==================================
 UI
 ===================================*/
import { formatAmount, getOperationSign } from "./utils.js";

let chartInstance = null;

/**
 * Renderiza las transacciones en su contenedor
 * @param {array} - lista de transacciones
 */
export function renderTransactions(transactions) {
    const container = document.getElementById('transactions-container');
    container.innerHTML = '';

    transactions.forEach(transaction => {

        const li = document.createElement('li');
        li.className = "flex justify-between items-center border-b pb-2";

        const textContainer = document.createElement('div');
        textContainer.className = "flex items-center gap-3";

        const border = document.createElement('div');
        border.className = (transaction.type === 'I'
            ? "bg-green-400" : "bg-red-400")
            + " w-1 h-10 rounded";

        const textContent = document.createElement('div');

        const title = document.createElement('p');
        title.className = "font-medium";
        title.textContent = transaction.description;

        const category = document.createElement('span');
        category.className = "text-sm text-gray-500 font-medium";
        category.textContent = transaction.category;

        const group = document.createElement('div');

        const amount = document.createElement('span');
        amount.className = "text-gray-500 text-lg font-semibold "; //(transaction.type === 'I' ? "text-green-400" : "text-red-400") + 
        amount.textContent = getOperationSign(transaction.type)
            + formatAmount(transaction.amount, transaction.type);

        const btnDelete = document.createElement('button');
        btnDelete.className = "bg-red-400 text-white rounded-lg hover:opacity-90 transition font-medium ms-3 px-2";
        btnDelete.textContent = "Eliminar";
        btnDelete.dataset.id = transaction.id;

        group.append(amount, btnDelete);
        textContent.append(title, category);
        textContainer.append(border, textContent);
        li.append(textContainer, group);
        container.append(li);

    });
}

/**
 * Renderiza el gráfico estadístico
 * @param {object} - resumen de operación
 */
export function renderChart(transactions) {
    const expenseChart = document.getElementById('expenseChart');

    if (chartInstance) {
        chartInstance.destroy();
    }

    const sumByCategory = transactions
        .filter(transaction => transaction.type === 'E')
        .reduce((acc, transaction) => {
            acc[transaction.category] = (acc[transaction.category] || 0) + transaction.amount;
            return acc;
        }, {});

    chartInstance = new Chart(expenseChart,
        {
            type: 'doughnut',
            data: {
                labels: Object.keys(sumByCategory),
                datasets: [{
                    data: Object.values(sumByCategory),
                    backgroundColor: [
                        '#FDBA74',
                        '#86EFAC',
                        '#93C5FD',
                        '#C4B5FD',
                        '#FCA5A5',
                        '#FDE68A'
                    ],
                    borderWidth: 4
                }]
            },
            options: {
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                },
                maintainAspectRatio: false
            }
        });
}

/**
 * Renderiza las transacciones en su contenedor
 * @param {object} - resumen de operación
 */
export function renderSummaryAmounts(summary) {

    const income = document.getElementById('income');
    income.textContent = formatAmount(summary.income);

    const expense = document.getElementById('expense');
    expense.textContent = formatAmount(summary.expense);

    const balance = document.getElementById('balance');
    balance.textContent = formatAmount(summary.balance);

    const balanceHeader = document.getElementById('balance-header');
    balanceHeader.textContent = formatAmount(summary.balance);
}

/**
 * Obtener datos de transaccion
 * @result objeto transaction
 */
export function getDataTransaction() {
    const description = document.getElementById('description').value;
    const amount = document.getElementById('amount').value;
    const type = document.getElementById('type').value;
    const category = document.getElementById('category').value;

    if (description === '') {
        throw new Error("Descripción es requerida!");
    }

    if (amount === '') {
        throw new Error("Monto es requerido!");
    }

    return {
        description,
        amount,
        type,
        category
    }
}

