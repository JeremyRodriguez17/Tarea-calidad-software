## 📋 CLASES DE EQUIVALENCIA

| ID   | Clase                 | Descripción                 | Ejemplos                           | Válido |
| ---- | --------------------- | --------------------------- | ---------------------------------- | ------ |
| CE1  | Longitud correcta     | Exactamente 8 caracteres    | "AB12CD34", "1A2B3C4D"             | ✅     |
| CE2  | Longitud corta        | Menos de 8 caracteres       | "AB12C", ""                        | ❌     |
| CE3  | Longitud larga        | Más de 8 caracteres         | "AB12CD34EF", "123456789"          | ❌     |
| CE4  | Caracteres válidos    | Solo A-Z y 0-9              | "ABC12345", "1A2B3C4D"             | ✅     |
| CE5  | Caracteres inválidos  | Con símbolos o minúsculas   | "AB-1234", "ab123CD", "AB@1234"    | ❌     |
| CE6  | Composición válida    | ≥2 letras y ≥2 dígitos      | "AB123456", "12ABCDEF"             | ✅     |
| CE7  | Solo letras           | 8 letras, 0 dígitos         | "ABCDEFGH", "XYZXYZXY"             | ❌     |
| CE8  | Solo dígitos          | 8 dígitos, 0 letras         | "12345678", "00000000"             | ❌     |
| CE9  | Letras insuficientes  | <2 letras (pero ≥2 dígitos) | "A1234567", "11223344"             | ❌     |
| CE10 | Dígitos insuficientes | <2 dígitos (pero ≥2 letras) | "ABCDEFG1", "ABCDEFGH"             | ❌     |
| CE11 | Sin secuencias        | Sin 3+ caracteres iguales   | "AB12CD34", "1A2B3C4D"             | ✅     |
| CE12 | Con secuencias        | Con 3+ caracteres iguales   | "AAA12345", "ABC11111", "AAAAABCD" | ❌     |

---

## 🎯 VALORES FRONTERA

### Longitud del Código

| Caracteres | Estado   | Ejemplo     |
| ---------- | -------- | ----------- |
| 7          | Inválido | "ABCDE12"   |
| 8          | Válido\* | "AB12CD34"  |
| 9          | Inválido | "AB12CD34E" |

### Cantidad de Letras

| Letras | Estado   | Ejemplo    |
| ------ | -------- | ---------- |
| 1      | Inválido | "A1234567" |
| 2      | Válido   | "AB123456" |
| 3      | Válido   | "ABC12345" |

### Cantidad de Dígitos

| Dígitos | Estado   | Ejemplo    |
| ------- | -------- | ---------- |
| 1       | Inválido | "ABCDEFG1" |
| 2       | Válido   | "ABCDEF12" |
| 3       | Válido   | "ABCDE123" |

### Secuencias de Caracteres

| Secuencia            | Estado   | Ejemplo    |
| -------------------- | -------- | ---------- |
| 2 caracteres iguales | Válido   | "AAB12345" |
| 3 caracteres iguales | Inválido | "AAA12345" |
| 4 caracteres iguales | Inválido | "AAAA1234" |

---

## 🧪 CASOS DE PRUEBA CRÍTICOS

### Pruebas de Frontera de Longitud

```javascript
"1234567"; // 7 chars → ❌ (frontera inferior)
"AB123456"; // 8 chars → ✅ (frontera válida)
"123456789"; // 9 chars → ❌ (frontera superior)
```
