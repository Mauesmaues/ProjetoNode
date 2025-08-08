// src/utils/dateFormatter.js
// Funções para tratar datas entre UTC (Supabase) e UTC-3 (Brasil)

const toUTC = (dateStr, endOfDay = false) => {
  // dateStr: DD/MM/YYYY
  const [day, month, year] = dateStr.split('/').map(Number);
  let date = new Date(Date.UTC(year, month - 1, day));
  if (endOfDay) {
    date.setUTCHours(23, 59, 59, 999);
  } else {
    date.setUTCHours(0, 0, 0, 0);
  }
  // Ajusta para UTC considerando UTC-3
  date.setUTCHours(date.getUTCHours() + 3);
  return date.toISOString();
};

const toBR = (utcDateStr) => {
  // Converte ISO UTC para DD/MM/YYYY no fuso UTC-3
  const date = new Date(utcDateStr);
  date.setUTCHours(date.getUTCHours() - 3);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
};

module.exports = { toUTC, toBR };
