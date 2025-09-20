import { describe, it, expect } from "vitest";
import { asignarPrioridad } from "../prioridadSoporte.js";

describe("Sistema de Prioridad de Soporte Técnico", () => {
  describe("Prioridad 1 - Máxima", () => {
    it("debe asignar prioridad 1 para Enterprise + Crítico", () => {
      expect(asignarPrioridad("Enterprise", "Crítico", "Primera vez")).toBe(1);
      expect(asignarPrioridad("Enterprise", "Crítico", "Recurrente")).toBe(1);
    });
  });

  describe("Prioridad 2 - Alta", () => {
    it("debe asignar prioridad 2 para Enterprise + Alto", () => {
      expect(asignarPrioridad("Enterprise", "Alto", "Primera vez")).toBe(2);
      expect(asignarPrioridad("Enterprise", "Alto", "Recurrente")).toBe(2);
    });

    it("debe asignar prioridad 2 para Business + Crítico", () => {
      expect(asignarPrioridad("Business", "Crítico", "Primera vez")).toBe(2);
      expect(asignarPrioridad("Business", "Crítico", "Recurrente")).toBe(2);
    });
  });

  describe("Prioridad 3 - Media", () => {
    it("debe asignar prioridad 3 para Enterprise + Medio", () => {
      expect(asignarPrioridad("Enterprise", "Medio", "Primera vez")).toBe(3);
      expect(asignarPrioridad("Enterprise", "Medio", "Recurrente")).toBe(3);
    });

    it("debe asignar prioridad 3 para Business + Alto", () => {
      expect(asignarPrioridad("Business", "Alto", "Primera vez")).toBe(3);
      expect(asignarPrioridad("Business", "Alto", "Recurrente")).toBe(3);
    });

    it("debe asignar prioridad 3 para Personal + Crítico", () => {
      expect(asignarPrioridad("Personal", "Crítico", "Primera vez")).toBe(3);
      expect(asignarPrioridad("Personal", "Crítico", "Recurrente")).toBe(3);
    });
  });

  describe("Prioridad 4 - Baja", () => {
    it("debe asignar prioridad 4 para casos diversos", () => {
      // Business + Medio + Recurrente
      expect(asignarPrioridad("Business", "Medio", "Recurrente")).toBe(4);

      // Personal + Alto + Recurrente
      expect(asignarPrioridad("Personal", "Alto", "Recurrente")).toBe(4);

      // Enterprise + Bajo
      expect(asignarPrioridad("Enterprise", "Bajo", "Primera vez")).toBe(4);

      // Personal + Medio + Primera vez
      expect(asignarPrioridad("Personal", "Medio", "Primera vez")).toBe(4);
    });
  });

  describe("Validación de parámetros", () => {
    it("debe lanzar error con tipo de cliente inválido", () => {
      expect(() =>
        asignarPrioridad("Gov", "Crítico", "Primera vez")
      ).toThrowError("Tipo de cliente inválido");
    });

    it("debe lanzar error con impacto inválido", () => {
      expect(() =>
        asignarPrioridad("Enterprise", "Urgente", "Primera vez")
      ).toThrowError("Impacto inválido");
    });

    it("debe lanzar error con frecuencia inválida", () => {
      expect(() =>
        asignarPrioridad("Enterprise", "Crítico", "Diaria")
      ).toThrowError("Frecuencia inválida");
    });
  });

  describe("Combinaciones de frontera", () => {
    it("debe manejar correctamente las transiciones entre prioridades", () => {
      // Frontera entre prioridad 2 y 3
      expect(asignarPrioridad("Enterprise", "Alto", "Primera vez")).toBe(2);
      expect(asignarPrioridad("Enterprise", "Medio", "Primera vez")).toBe(3);

      // Frontera entre prioridad 3 y 4
      expect(asignarPrioridad("Business", "Alto", "Primera vez")).toBe(3);
      expect(asignarPrioridad("Business", "Medio", "Primera vez")).toBe(4);
    });
  });
});
