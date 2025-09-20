/**
 * Valida un código de acceso al laboratorio según las reglas establecidas.
 *
 * @param {string} codigo - Código a validar
 * @returns {boolean} True si es válido, False en caso contrario
 * @throws {TypeError} Si el código no es una cadena de texto
 */
export function validarCodigoLaboratorio(codigo) {
  if (typeof codigo !== "string") {
    throw new TypeError("El código debe ser una cadena de texto");
  }

  // Verificar longitud exacta
  if (codigo.length !== 6) {
    return false;
  }

  // Verificar caracteres permitidos (solo mayúsculas y dígitos)
  if (!/^[A-Z0-9]+$/.test(codigo)) {
    return false;
  }

  // Verificar que tenga al menos una letra y un dígito
  const tieneLetra = /[A-Z]/.test(codigo);
  const tieneDigito = /[0-9]/.test(codigo);

  return tieneLetra && tieneDigito;
}
