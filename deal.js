
function getDealPipedrive(eDealCode) {

  const dealCode = eDealCode ? eDealCode.toString().trim() : '';
  if (!dealCode) return null;

  console.log(`Buscando Imóvel ${dealCode}`);
  try {
    const searchUrl = `deals/search?term=${encodeURIComponent(dealCode)}&exact_match=true`;
    const searchData = callPipedrive(searchUrl);

    if (!searchData || !searchData.items || searchData.items.length === 0) {
      throw new Error(`Nenhum deal encontrado para o número do imóvel: ${dealCode}`);
    }

    const deal = searchData.items[0].item.id;
    const dealDetails = getDealDetails(deal);

    checkDealChanges(dealDetails, deal)
    dateLower(dealDetails, deal)
    return;

  } catch (error) {
    console.error(`❌ Erro na busca específica: ${error.message}`);
    return null;
  }
}

function getDealDetails(deal) {
  try {
    console.log(`📋 Buscando detalhes do negócio: ${deal}`);
    const dealDetailsFull = callPipedrive(`deals/${deal}`, "GET");

    if (!dealDetailsFull) {
      console.log("❌ Detalhes do negócio não encontrados");
      return null;
    }

    console.log(`✅ Detalhes do negócio ${deal} obtidos`);
    return dealDetailsFull;
  } catch (error) {
    console.error(`❌ Erro ao buscar detalhes do negócio ${deal}: ${error.message}`);
    return null;
  }
}

function dateLower(dealDetails, dealId) {
  FIELD_PAIRS.forEach(item => {
    const startStr = dealDetails[item.id_start_date];
    const endStr = dealDetails[item.id_end_date];

    const startDate = startStr ? new Date(startStr) : null;
    const endDate = endStr ? new Date(endStr) : null;


    if ((startDate && endDate && startDate.getTime() > endDate.getTime()) || 
        (!startDate && endDate)) {
      // Field clean
      const updatePayload = { [item.id_end_date]: null };
      callPipedrive(`deals/${dealId}`, "PUT", updatePayload);
      // Create activity
      activity(dealId, `${createActivity.subject.data} ${item.label}`, createActivity.note.data)
    }
  });
}

function checkDealChanges(dealDetails, dealId) {
  FIELD_PAIRS.forEach(item => {
    try {
      const status = dealDetails[item.id_status];
      const valueStatus = status;
      const valueEndDate = dealDetails[item.id_end_date];

      if (item.value_status.includes(valueStatus)) {
        console.log(`Status ${valueStatus} válido para ${item.label}`);
      } else if (!(item.value_status.includes(valueStatus)) && valueEndDate != null) {
        console.log(`Limpando data de término para ${item.label}`);

        // Field clean
        const updatePayload = { [item.id_end_date]: null };
        callPipedrive(`deals/${dealId}`, "PUT", updatePayload);

        // Create activity
        activity(dealId, `${createActivity.subject.status} ${item.label}`, createActivity.note.status);

      }
    } catch (error) {
      console.error(`❌ Erro ao processar ${item.label}:`, error);
    }
  });
}