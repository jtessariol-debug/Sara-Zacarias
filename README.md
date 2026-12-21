# Sara Zacarías

Desde esta carpeta con Node.js 22, ejecutar `node server.mjs` y abrir http://127.0.0.1:4173/ .

El servidor solo escucha en el equipo local. Ctrl+C lo detiene en la terminal donde se inició. La página estática también abre directamente desde site/index.html. No requiere instalación para visualizarse. Solo site contiene los archivos del sitio.

## Antes de publicar

Editar site/config.js con datos aprobados. Todo el contenido de este archivo es público.

- whatsapp debe ser una cadena con código internacional y número, solo dígitos sin + ni espacios. Verificar el destinatario. Si falta, el formulario válido permanece en vista previa. El enlace comparte los campos con WhatsApp al abrir el chat. El visitante debe tocar Enviar y acordar la cita después.
- correo solo habilita un enlace de contacto. **Copia por correo pendiente** hasta aprobar un servicio o backend y su tratamiento de datos. No colocar claves en el cliente. Sin analítica ni almacenamiento local de campos.
- instagram y linkedin aceptan direcciones completas HTTPS.
- retrato admite el nombre de una foto profesional autorizada en site, preferiblemente vertical 400 × 544 o proporcional, o una URL HTTPS aprobada. La portada usa el retrato optimizado sara.webp.
- proyectos es una lista de objetos con nombre, foto, enlace HTTPS y aprobado (booleano true). Verificar fotos, derechos y destinos antes de incorporar los datos. La sección permanece oculta sin entradas completas aprobadas.
- Reiniciar el servidor tras modificar server.mjs. Usar nombres de archivo simples sin espacios ni tildes.

## Pruebas

Con Chrome instalado y el servidor activo, ejecutar `npm ci` y después `node test.mjs` y `node touch.mjs`. Las capturas se generan fuera de site. La prueba presupone configuración vacía y examina el mensaje en memoria sin navegar a WhatsApp. Las fuentes latinas y sus licencias se incluyen localmente.

