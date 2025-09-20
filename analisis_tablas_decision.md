## 📋 TABLA DE DECISIÓN COMPLETA

### Parámetros de Entrada:

- **Tipo de Activo:** infraestructura, datos, usuario
- **Nivel de Impacto:** critico, alto, medio, bajo
- **Origen del Incidente:** externo, interno, desconocido

### Matriz de Priorización:

| Regla | Tipo Activo     | Impacto | Origen      | Prioridad |
| ----- | --------------- | ------- | ----------- | --------- |
| 1     | infraestructura | critico | externo     | 1         |
| 2     | infraestructura | critico | interno     | 2         |
| 3     | infraestructura | critico | desconocido | 2         |
| 4     | infraestructura | alto    | externo     | 3         |
| 5     | infraestructura | alto    | interno     | 4         |
| 6     | infraestructura | alto    | desconocido | 4         |
| 7     | infraestructura | medio   | externo     | 4         |
| 8     | infraestructura | medio   | interno     | 4         |
| 9     | infraestructura | medio   | desconocido | 4         |
| 10    | infraestructura | bajo    | externo     | 4         |
| 11    | infraestructura | bajo    | interno     | 4         |
| 12    | infraestructura | bajo    | desconocido | 4         |
| 13    | datos           | critico | externo     | 2         |
| 14    | datos           | critico | interno     | 3         |
| 15    | datos           | critico | desconocido | 3         |
| 16    | datos           | alto    | externo     | 4         |
| 17    | datos           | alto    | interno     | 4         |
| 18    | datos           | alto    | desconocido | 4         |
| 19    | datos           | medio   | externo     | 4         |
| 20    | datos           | medio   | interno     | 4         |
| 21    | datos           | medio   | desconocido | 4         |
| 22    | datos           | bajo    | externo     | 4         |
| 23    | datos           | bajo    | interno     | 4         |
| 24    | datos           | bajo    | desconocido | 4         |
| 25    | usuario         | critico | externo     | 3         |
| 26    | usuario         | critico | interno     | 4         |
| 27    | usuario         | critico | desconocido | 4         |
| 28    | usuario         | alto    | externo     | 4         |
| 29    | usuario         | alto    | interno     | 4         |
| 30    | usuario         | alto    | desconocido | 4         |
| 31    | usuario         | medio   | externo     | 4         |
| 32    | usuario         | medio   | interno     | 4         |
| 33    | usuario         | medio   | desconocido | 4         |
| 34    | usuario         | bajo    | externo     | 4         |
| 35    | usuario         | bajo    | interno     | 4         |
| 36    | usuario         | bajo    | desconocido | 4         |

---

## 🎯 RESUMEN DE PRIORIDADES

### Prioridad 1 - Máxima Criticidad

- **Criterios:** infraestructura + critico + externo
- **Ejemplo:** Ataque externo a servidores críticos

### Prioridad 2 - Alta Criticidad

- **Criterios:**
  - infraestructura + critico + (interno/desconocido)
  - datos + critico + externo
- **Ejemplo:** Error interno en servidores críticos

### Prioridad 3 - Media Criticidad

- **Criterios:**
  - infraestructura + alto + externo
  - datos + critico + (interno/desconocido)
  - usuario + critico + externo
- **Ejemplo:** Ataque externo de alto impacto a servidores

### Prioridad 4 - Baja Criticidad

- **Criterios:** Todos los demás casos
- **Ejemplo:** Incidente de bajo impacto en estaciones de trabajo

---

## 🧪 CASOS DE PRUEBA REPRESENTATIVOS

### Prioridad 1

```javascript
("infraestructura", "critico", "externo") → 1
```
