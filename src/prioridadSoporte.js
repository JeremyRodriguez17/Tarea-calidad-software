/**
 * Asigna prioridad a un ticket de soporte técnico.
 *
 * @param {string} tipoCliente - "Enterprise", "Business", "Personal"
 * @param {string} impacto - "Crítico", "Alto", "Medio", "Bajo"
 * @param {string} frecuencia - "Recurrente", "Primera vez"
 * @returns {number} Nivel de prioridad (1-4)
 * @throws {Error} Si los parámetros no son válidos
 */
export function asignarPrioridad(tipoCliente, impacto, frecuencia) {
  // Validaciones de entrada
  const tiposValidos = ["Enterprise", "Business", "Personal"];
  const impactosValidos = ["Crítico", "Alto", "Medio", "Bajo"];
  const frecuenciasValidas = ["Recurrente", "Primera vez"];

  if (!tiposValidos.includes(tipoCliente)) {
    throw new Error(
      `Tipo de cliente inválido. Debe ser: ${tiposValidos.join(", ")}`
    );
  }

  if (!impactosValidos.includes(impacto)) {
    throw new Error(
      `Impacto inválido. Debe ser: ${impactosValidos.join(", ")}`
    );
  }

  if (!frecuenciasValidas.includes(frecuencia)) {
    throw new Error(
      `Frecuencia inválida. Debe ser: ${frecuenciasValidas.join(", ")}`
    );
  }

  // Reglas de prioridad
  if (tipoCliente === "Enterprise" && impacto === "Crítico") {
    return 1;
  }

  if (
    (tipoCliente === "Enterprise" && impacto === "Alto") ||
    (tipoCliente === "Business" && impacto === "Crítico")
  ) {
    return 2;
  }

  if (
    (tipoCliente === "Enterprise" && impacto === "Medio") ||
    (tipoCliente === "Business" && impacto === "Alto") ||
    (tipoCliente === "Personal" && impacto === "Crítico")
  ) {
    return 3;
  }

  return 4;
}
