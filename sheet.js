const SHEET_NAME = 'Webhook Data';

function logToSheet(eventType, dealId){
  try {
    const spreadsheet = SpreadsheetApp.openById(CONFIG_SHEET);
    const sheet = spreadsheet.getSheetByName(SHEET_NAME) || spreadsheet.insertSheet(SHEET_NAME);
    const timestamp = Utilities.formatDate(new Date(), 'American/Sao_Paulo', 'dd/MM/yyyy HH:mm:ss')

    if(sheet.getLastRow() === 0){
      sheet.appendRow(['Time', 'Evento', 'deal'])
    }

    sheet.appendRow([timestamp, eventType, dealId])
  } catch {
    sheet.appendRow(['erro','erro','erro']);
  }
}