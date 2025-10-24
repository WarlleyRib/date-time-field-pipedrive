function callPipedrive(endpoint, method = "GET", payload = null) {
  const url = `${CONFIG_CONNECTION.URL}/${endpoint}${endpoint.includes("?") ? "&" : "?"}api_token=${CONFIG_CONNECTION.TOKEN}`;
  
  const options = {
    method: method.toUpperCase(),
    headers: { "Content-Type": "application/json" },
    muteHttpExceptions: true
  };
  
  if (payload) {
    options.payload = JSON.stringify(payload);
  }
  

  if (payload) console.log(`Payload: ${JSON.stringify(payload)}`);
  
  const response = UrlFetchApp.fetch(url, options);
  const responseCode = response.getResponseCode();
  const text = response.getContentText();
  
  let data;
  try {
    data = JSON.parse(text);
  } catch (err) {
    throw new Error(`Resposta não-JSON (${responseCode}): ${text}`);
  }

  if (!data.success) throw new Error(`Erro na API Pipedrive: ${data.error}`);
  return data.data;
}