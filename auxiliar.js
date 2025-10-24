function activity(dealId, subject, note) {
  try {
    const existActivity = activityExistsBySubject(dealId, subject);

    if(!existActivity){
      console.log("Existe Atividade");
      return;
    } else {
      const now = new Date(
      Utilities.formatDate(new Date(), "America/Sao_Paulo", "yyyy-MM-dd'T'HH:mm:ss")
    );

    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const dueDateUTC = Utilities.formatDate(tomorrow, "UTC", "yyyy-MM-dd");
    const dueTimeUTC = Utilities.formatDate(tomorrow, "UTC", "HH:mm");

    console.log("Hora SP:", Utilities.formatDate(tomorrow, "America/Sao_Paulo", "yyyy-MM-dd HH:mm"));
    console.log("Hora UTC (enviada ao Pipedrive):", dueDateUTC, dueTimeUTC);

    const payload = {
      subject: subject,
      type: "task",
      note: note,
      due_date: dueDateUTC,
      due_time: dueTimeUTC,
      deal_id: dealId,
      done: 0,
      private: false,
      priority: 27
    };

    callPipedrive('activities', 'POST', payload);
    }

  } catch{
    return;
  }



}

function getAllPendingActivities(dealId) {
  let allActivities = [];
  let start = 0;
  const limit = 100;
  let moreItems = true;

  while (moreItems) {
    // Monta a URL com query parameters
    const url = `https://api.pipedrive.com/v1/activities?api_token=${CONFIG_CONNECTION.TOKEN}&deal_id=${dealId}&done=0&start=${start}&limit=${limit}`;

    const response = UrlFetchApp.fetch(url, {
      method: 'get',
      muteHttpExceptions: true
    });

    const data = JSON.parse(response.getContentText());

    if (data && Array.isArray(data.data)) {
      allActivities = allActivities.concat(data.data);

      moreItems = data.additional_data &&
                  data.additional_data.pagination &&
                  data.additional_data.pagination.more_items_in_collection;

      start += limit;
    } else {
      moreItems = false;
    }
  }

  return allActivities;
}

function activityExistsBySubject(dealId, subject) {
  // Busca todas as atividades pendentes do negócio
  const activities = getAllPendingActivities(dealId);

  if (!activities || activities.length === 0) {
    return false;
  }

  const normalizedSubject = subject.trim().toLowerCase();

  const exists = activities.some(activity => {
    const activitySubject = (activity.subject || "").trim().toLowerCase();
    return activitySubject === normalizedSubject;
  });

  if (exists) {
    return false;
  } else {
    return true;
  }
}