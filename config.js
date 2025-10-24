const CONFIG_CONNECTION = {
  get TOKEN() {
    return PropertiesService.getScriptProperties().getProperty('PIPEDRIVE_TOKEN');
  },
  get URL() {
    return PropertiesService.getScriptProperties().getProperty('BASE_URL');
  }
};

const CONFIG_SHEET = PropertiesService.getScriptProperties().getProperty('SHEET_ID');

const FIELD_PAIRS = [
  {
    label: "Contrato Escritura",
    id_start_date: "fakeField",
    id_end_date: "fakeField",
    id_status: "fakeField",
    value_status: [87, 420],
  },
  {
    label: "Contrato CVV",
    id_start_date: "fakeField",
    id_end_date: "fakeField",
    id_status: "fakeField",
    value_status: [313, 421],
  },
  {
    label: "Contrato FGTS a Vista",
    id_start_date: "fakeField",
    id_end_date: "fakeField",
    id_status: "fakeField",
    value_status: [161, 431],
  },
  {
    label: "Contrato Financiamento",
    id_start_date: "fakeField",
    id_end_date: "fakeField",
    id_status: "fakeField",
    value_status: [120, 422],
  },
  {
    label: "ITBI",
    id_start_date: "fakeField",
    id_end_date: "fakeField",
    id_status: "fakeField",
    value_status: [139, 423],
  },
  {
    label: "Titularidade",
    id_start_date: "fakeField",
    id_end_date: "fakeField",
    id_status: "fakeField",
    value_status: [205, 427],
  },
  {
    label: "Adverbação de Leilões",
    id_start_date: "fakeField",
    id_end_date: "fakeField",
    id_status: "fakeField",
    value_status: [148, 425],
  },
  {
    label: "Registro",
    id_start_date: "fakeField",
    id_end_date: "fakeField",
    id_status: "fakeField",
    value_status: [206, 428],
  }, {
    label: "IPTU",
    id_start_date: "fakeField",
    id_end_date: "fakeField",
    id_status: "fakeField",
    value_status: [143, 424, 602],
  },
  {
    label: "Condominio",
    id_start_date: "fakeField",
    id_end_date: "fakeField",
    id_status: "fakeField",
    value_status: [155, 426, 603],
  },
  {
    label: "Desocupacao",
    id_start_date: "fakeField",
    id_end_date: "fakeField",
    id_status: "fakeField",
    value_status: [404, 429, 898],
  }

];

const createActivity = {
  subject: {
    data: "Corrigir Data Término",
    status: "Corrigir Status"
  },
  note: {
    data: "Corrigir Status",
    status : 'Não é possível adicionar uma data término em um setor que o "status" não indica uma finalização do processo. Gentileza atualizar os "status" e logo após, tentar adicionar uma data término novamente.'
  }
  
};






















