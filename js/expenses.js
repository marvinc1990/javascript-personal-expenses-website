/*==================================
 Logica de negocio
 ===================================*/

/**
 * Calcular Resumen de Ingresos, Egresos y Balance
 * @returns {object} objeto que contiene el balance
*/
export function calculateSummary(transactions) {

    const income = transactions
        .filter(t => t.type === 'I')
        .reduce((acc, t) => acc + t.amount, 0);

    const expense = transactions
        .filter(t => t.type === 'E')
        .reduce((acc, t) => acc + t.amount, 0);

    const balance = income - expense;

    return {
        income,
        expense,
        balance
    }
}