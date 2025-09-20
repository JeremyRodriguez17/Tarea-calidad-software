import { describe, it, expect } from "vitest";
import { validarCodigoLaboratorio } from "../codigolaboratorio.js";

describe("Validación de Código de Laboratorio", () => {
  describe("Códigos válidos", () => {
    it("debe aceptar códigos con letras y dígitos mezclados", () => {
      expect(validarCodigoLaboratorio("ABC123")).toBe(true);
      expect(validarCodigoLaboratorio("A1B2C3")).toBe(true);
      expect(validarCodigoLaboratorio("1A2B3C")).toBe(true);
    });

    it("debe aceptar códigos en los límites de transición", () => {
      expect(validarCodigoLaboratorio("AAAAA1")).toBe(true); // 5A + 1D
      expect(validarCodigoLaboratorio("1AAAAA")).toBe(true); // 1D + 5A
      expect(validarCodigoLaboratorio("AAA1AA")).toBe(true); // 3A + 1D + 2A
    });
  });

  describe("Longitud inválida", () => {
    it("debe rechazar códigos con menos de 6 caracteres", () => {
      expect(validarCodigoLaboratorio("ABC12")).toBe(false); // 5 caracteres
      expect(validarCodigoLaboratorio("")).toBe(false); // 0 caracteres
    });

    it("debe rechazar códigos con más de 6 caracteres", () => {
      expect(validarCodigoLaboratorio("ABC1234")).toBe(false); // 7 caracteres
      expect(validarCodigoLaboratorio("A1B2C3D4")).toBe(false); // 8 caracteres
    });
  });

  describe("Caracteres inválidos", () => {
    it("debe rechazar códigos con caracteres especiales", () => {
      expect(validarCodigoLaboratorio("ABC-12")).toBe(false); // guión
      expect(validarCodigoLaboratorio("ABC@12")).toBe(false); // arroba
      expect(validarCodigoLaboratorio("ABC_12")).toBe(false); // guión bajo
    });

    it("debe rechazar códigos con espacios", () => {
      expect(validarCodigoLaboratorio("ABC 12")).toBe(false); // espacio
    });

    it("debe rechazar códigos con minúsculas", () => {
      expect(validarCodigoLaboratorio("abc123")).toBe(false); // minúsculas
      expect(validarCodigoLaboratorio("AbC123")).toBe(false); // mezcla
    });
  });

  describe("Composición inválida", () => {
    it("debe rechazar códigos con solo letras", () => {
      expect(validarCodigoLaboratorio("ABCDEF")).toBe(false);
      expect(validarCodigoLaboratorio("XYZXYZ")).toBe(false);
    });

    it("debe rechazar códigos con solo dígitos", () => {
      expect(validarCodigoLaboratorio("123456")).toBe(false);
      expect(validarCodigoLaboratorio("000000")).toBe(false);
    });
  });

  describe("Tipos de datos inválidos", () => {
    it("debe lanzar error con números", () => {
      expect(() => validarCodigoLaboratorio(123456)).toThrowError(
        "cadena de texto"
      );
    });

    it("debe lanzar error con null/undefined", () => {
      expect(() => validarCodigoLaboratorio(null)).toThrowError(
        "cadena de texto"
      );
      expect(() => validarCodigoLaboratorio(undefined)).toThrowError(
        "cadena de texto"
      );
    });

    it("debe lanzar error con objetos", () => {
      expect(() => validarCodigoLaboratorio({})).toThrowError(
        "cadena de texto"
      );
    });
  });
});
