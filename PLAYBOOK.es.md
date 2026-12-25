# Playbook: de cero a la página funcionando

De la carpeta vacía a la página que dice qué no entregarle a la IA. Cada fase termina con una comprobación.

## Lo que vas a tener al final

```
antes-de-dar-a-senha/
├── kit/
│   ├── index.html      página y estilo
│   ├── regras.js       ítems, respuestas, fuentes y orden de los pasos
│   ├── pagina.js       diseño y clics
│   ├── pt.json, en.json, es.json
│   ├── juntar.js       junta los textos
│   └── textos.js       generado
└── tests/
    └── regras.test.js
```

```mermaid
flowchart LR
  A[La persona marca los ítems] --> B{¿Piensa darla o ya la dio?}
  B -->|Piensa| C[Respuesta más dura entre los ítems]
  C --> D[Motivo, qué hacer en su lugar y fuente]
  B -->|Ya la dio| E[Junta los pasos sin repetir]
  E --> F[Ordena del más urgente al menos urgente]
```

## Fase 1: las fuentes

Antes de escribir una regla, lee las páginas oficiales de los asistentes que usa tu público: memoria, navegador e inicio de sesión. Anota la frase, el enlace y la fecha.

**Comprueba:** toda regla tiene enlace. Una regla sin fuente es un consejo tuyo, y el texto no puede decir que es de la empresa.

## Fase 2: las reglas

**Pedido para la IA:** "Crea `kit/regras.js` con diez ítems. Cada uno tiene `id`, `resposta` (`nao`, `olhando` o `pode`), `fontes` y `passos` para deshacer. Escribe `resposta(ids)`, que devuelve la más dura entre los ítems marcados, y `plano(ids)`, que junta los pasos sin repetir en este orden: cambiar la contraseña, tarjeta, cerrar la sesión, dos pasos, revisar el estado de cuenta, desconectar la aplicación, documento, borrar la memoria."

**Comprueba:** marcar "contraseña del banco" y "secreto" devuelve cambiar la contraseña en primer lugar.

## Fase 3: los textos

**Pedido para la IA:** "Escribe `kit/pt.json` con nombre, motivo y qué hacer en su lugar, para cada ítem, y con nombre y cómo hacerlo, para cada paso. Lenguaje de quien no es del área. Donde el camino cambia según el asistente, usa las claves `chatgpt`, `claude` y `outro`."

Traduce los valores a `en.json` y `es.json` sin cambiar las claves. Ejecuta `node kit/juntar.js`.

**Comprueba:** los tres archivos tienen las mismas claves.

## Fase 4: la página

**Pedido para la IA:** "Crea `kit/index.html` y `kit/pagina.js`: dos botones (estoy pensando en darla, ya la di), casillas para marcar, y la respuesta al lado. Ningún campo para escribir. Nada de red, cookies ni almacenamiento. La dirección acepta `lang`, `modo`, `marca` e `ia`."

**Comprueba:** abre `kit/index.html?modo=dei&marca=banco,segredo` en la computadora y en el celular. No puede haber desplazamiento hacia los lados.

## Fase 5: las pruebas

**Pedido para la IA:** "Escribe `tests/regras.test.js` con `node:test`, sin paquetes."

Las que no pueden faltar:

1. en las 1.024 combinaciones de ítems, vale la respuesta más dura;
2. en las 1.024 combinaciones, los pasos salen en orden y sin repetir;
3. todo ítem tiene fuente con dirección https;
4. la página no tiene campo de texto ni de contraseña;
5. el código no envía ni guarda nada.

**Comprueba:** `node --test tests/regras.test.js` → 11 pasando.

## Fase 6: mantener al día

Los menús de los asistentes cambian. Cada tres meses, abre los enlaces de `FONTES`, en `kit/regras.js`, y revisa los caminos en `passos.sessao` y `passos.apagar` de los textos. Si algo cambió, corrige los tres idiomas, ejecuta `node kit/juntar.js` y las pruebas, actualiza la fecha en el pie de página y publica con `git push`.
