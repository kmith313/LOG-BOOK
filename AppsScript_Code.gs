/**
 * वाहन चालक पंजी — Google Sheet को जोड़ने वाला कोड
 * ---------------------------------------------------
 * यह कोड Google Sheet ke Apps Script editor me paste karna hai.
 * Setup ke steps HTML app ke saath diye gaye instructions me hain.
 */

const SHEET_ID = '1qjqadOCDq8b_CmAYh7s9CfBxmj2h9PYrNSav5HzdwuQ';
const SHEET_NAME = 'LOG BOOK'; // Agar aapke sheet tab ka naam alag hai to yahan badal dein

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var data = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.openById(SHEET_ID);
    var sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      return jsonOut({ status: 'error', message: 'Sheet tab "' + SHEET_NAME + '" nahi mila.' });
    }

    // Row 4 se 103 tak, column B (तारीख) me pehli khaali row dhoondo
    var colB = sheet.getRange(4, 2, 100, 1).getValues();
    var targetRow = -1;
    for (var i = 0; i < colB.length; i++) {
      if (!colB[i][0]) { targetRow = 4 + i; break; }
    }
    if (targetRow === -1) {
      return jsonOut({ status: 'error', message: 'Register bhar chuka hai (100 entries poori). Sheet me naye row jodkar SHEET range badhayein.' });
    }

    sheet.getRange(targetRow, 2).setValue(data.date ? new Date(data.date) : '');       // B तारीख
    sheet.getRange(targetRow, 3).setValue(data.timeFrom || '');                         // C कब से
    sheet.getRange(targetRow, 4).setValue(data.timeTo || '');                           // D कब तक
    sheet.getRange(targetRow, 5).setValue(data.kmFrom === '' ? '' : Number(data.kmFrom)); // E कहाँ से
    sheet.getRange(targetRow, 6).setValue(data.kmTo === '' ? '' : Number(data.kmTo));     // F कहाँ तक
    sheet.getRange(targetRow, 7).setValue(data.distance === '' ? '' : Number(data.distance)); // G कुल तय दूरी
    sheet.getRange(targetRow, 8).setValue(data.fuelDate ? new Date(data.fuelDate) : '');  // H दिनांक (ईंधन)
    sheet.getRange(targetRow, 9).setValue(data.fuelLitre === '' ? '' : Number(data.fuelLitre)); // I लीटर
    sheet.getRange(targetRow, 10).setValue(data.dieselLitre === '' ? '' : Number(data.dieselLitre)); // J Diesel Litre
    sheet.getRange(targetRow, 11).setValue(data.fuelCost === '' ? '' : Number(data.fuelCost));  // K Diesel Cost ₹
    sheet.getRange(targetRow, 12).setValue(data.officer || '');    // L अधिकारी का नाम व पद
    sheet.getRange(targetRow, 13).setValue(data.destination || '');// M गंतव्य स्थान
    sheet.getRange(targetRow, 14).setValue(data.purpose || '');    // N यात्रा का कारण
    sheet.getRange(targetRow, 15).setValue(data.dutyType || '');   // O ड्यूटी/निजी
    sheet.getRange(targetRow, 16).setValue(data.signature || '');  // P हस्ताक्षर
    sheet.getRange(targetRow, 17).setValue(data.driver || '');     // Q ड्राइवर का नाम
    sheet.getRange(targetRow, 18).setValue(data.remarks || '');    // R विवरण

    return jsonOut({ status: 'success', row: targetRow });
  } catch (err) {
    return jsonOut({ status: 'error', message: err.toString() });
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  return jsonOut({ status: 'ok', message: 'Vehicle Log Book API chalu hai' });
}

function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
