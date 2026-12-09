// Registro de descargas para okprettyboy loops
// Pega este código en Extensiones → Apps Script de tu hoja de Google (cuenta Gmail personal).
// Guarda cada descarga (fecha, nombre artístico, correo, loop, archivo),
// devuelve cuántas personas distintas descargaron cada loop
// y, con la clave correcta, la lista completa para el panel de la llave 🔑.
//
// LA CLAVE NO VA AQUÍ: ponla en Apps Script → ⚙️ Configuración del proyecto →
// Propiedades de la secuencia de comandos → Agregar propiedad:  CLAVE = tu clave
// Así nunca queda escrita en el código ni en GitHub.

const HOJA = 'Descargas';

function doGet(e) {
  const p = (e && e.parameter) || {};
  let res;
  if (p.action === 'list') {
    res = listar(p.key);
  } else {
    const sh = hoja();
    if (p.action === 'log' && p.loop) {
      sh.appendRow([new Date(), limpio(p.name, 80), limpio(p.email, 120).toLowerCase(), limpio(p.loop, 120), limpio(p.file, 60)]);
    }
    res = { counts: contar(filas(sh)) };
  }
  return responder(res, p.callback);
}

// el panel de la llave envía la clave por POST (no queda en el link ni en la consola)
function doPost(e) {
  let body = {};
  try { body = JSON.parse((e && e.postData && e.postData.contents) || '{}'); } catch (err) {}
  return responder(body.action === 'list' ? listar(body.key) : { error: 'accion' });
}

// ejecútala UNA vez desde el editor (▶ Ejecutar) para autorizar los permisos de la clave
function autorizar() {
  PropertiesService.getScriptProperties().getProperty('CLAVE');
  CacheService.getScriptCache().get('fallos');
  Logger.log(PropertiesService.getScriptProperties().getProperty('CLAVE') ? 'Listo: la clave está guardada.' : 'Falta crear la propiedad CLAVE.');
}

function hoja() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(HOJA);
  if (!sh) {
    sh = ss.insertSheet(HOJA);
    sh.appendRow(['Fecha', 'Nombre artístico', 'Correo', 'Loop', 'Archivo']);
  }
  return sh;
}

function filas(sh) {
  return sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 5).getValues() : [];
}

// contador = personas distintas (por correo) que descargaron cada loop
function contar(rows) {
  const vistos = {}, counts = {};
  rows.forEach(function (r) {
    const loop = String(r[3]).replace(/^'/, '');
    const clave = loop + '|' + String(r[2]).toLowerCase();
    if (!vistos[clave]) { vistos[clave] = true; counts[loop] = (counts[loop] || 0) + 1; }
  });
  return counts;
}

// lista completa, solo con la clave correcta. Tras 10 intentos fallidos se bloquea 15 minutos.
function listar(key) {
  const real = PropertiesService.getScriptProperties().getProperty('CLAVE');
  if (!real) return { error: 'sin-clave' };
  const cache = CacheService.getScriptCache();
  const fallos = Number(cache.get('fallos') || 0);
  if (fallos >= 10) return { error: 'bloqueado' };
  if (String(key || '') !== real) {
    cache.put('fallos', String(fallos + 1), 900);
    Utilities.sleep(800);
    return { error: 'clave' };
  }
  cache.remove('fallos');
  const rows = filas(hoja()).map(function (r) {
    return [r[0] instanceof Date ? r[0].toISOString() : String(r[0]), String(r[1]).replace(/^'/, ''), String(r[2]).replace(/^'/, ''), String(r[3]).replace(/^'/, ''), String(r[4]).replace(/^'/, '')];
  }).reverse();
  return { rows: rows };
}

// la página pide los datos con ?callback=... (JSONP) para que el navegador no los bloquee
function responder(obj, callback) {
  const json = JSON.stringify(obj);
  const cb = String(callback || '');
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
