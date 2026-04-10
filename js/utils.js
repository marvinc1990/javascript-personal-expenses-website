/*==================================
 UTILITARIO
 ===================================*/

/**
 * Genera un ID único basado en la fecha actual
 * @returns {number} timestamp en milisegundos
 */
export function generateId() {
    return Date.now();
}

/**
 * Formatea el monto a texto con moneda
*/
export function formatAmount(amount, type) {
    return "S/ " + parseFloat(amount).toFixed(2);
}

/**
 * Obtiene simbolo positivo o negativo
*/
export function getOperationSign(type) {
    return type === "E" ? "- " : "+ ";
}