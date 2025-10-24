function doPost(e) {
  try {
    // Verifica se há dados no POST
    if (!e || !e.postData || !e.postData.contents) {
      throw new Error('Nenhum dado recebido no webhook');
    }

    const payload = JSON.parse(e.postData.contents);
    const eventType = payload.meta?.action || 'Desconhecido';
    const dealId = payload.meta?.entity_id  || 'Desconhecido';

   logToSheet(eventType, dealId);
   
   if (eventType != 'change' || Number(dealId) != 8900){
    return;
   } else{
    getDealPipedrive(dealId);
   }

  } catch (error) {
    // Log do erro para depuração
    console.error(`Erro ao processar webhook: ${error.message}`);
    console.error(`Stack: ${error.stack}`);

    // Retorna erro para o Pipedrive (permite retry)
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: error.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}


