// Registro de descargas para okprettyboy loops
// Pega este código en Extensiones → Apps Script de tu hoja de Google.
// Guarda cada descarga (fecha, nombre artístico, correo, loop, archivo)
// y devuelve cuántas personas distintas descargaron cada loop.

const HOJA = 'Descargas';

function doGet(e) {
  const p = (e && e.parameter) || {};
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(HOJA);
  if (!sh) {
    sh = ss.insertSheet(HOJA);
    sh.appendRow(['Fecha', 'Nombre artístico', 'Correo', 'Loop', 'Archivo']);
  }

  if (p.action === 'log' && p.loop) {
    sh.appendRow([new Date(), limpio(p.name, 80), limpio(p.email, 120).toLowerCase(), limpio(p.loop, 120), limpio(p.file, 60)]);
  }

  // contador = personas distintas (por correo) que descargaron cada loop
  const filas = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 5).getValues() : [];
  const vistos = {}, counts = {};
  filas.forEach(function (r) {
    const loop = String(r[3]).replace(/^'/, '');
    const clave = loop + '|' + String(r[2]).toLowerCase();
    if (!vistos[clave]) { vistos[clave] = true; counts[loop] = (counts[loop] || 0) + 1; }
  });

  const json = JSON.stringify({ counts: counts });
  // la página pide los datos con ?callback=... (JSONP) para que el navegador no los bloquee
  const cb = String(p.callback || '');
  if (/^[A-Za-z_$][\w$]{0,40}$/.test(cb)) {
    return ContentService.createTextOutput(cb + '(' + json + ');')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(json)
    .setMimeType(ContentService.MimeType.JSON);
}

// evita que alguien meta fórmulas en tu hoja
function limpio(v, max) {
  let s = String(v || '').slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}
