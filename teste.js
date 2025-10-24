function run() {
  const dealId = 8900
  const dealDetails = getDealDetails(dealId);
  checkDealChanges(dealDetails, dealId);
  dateLower(dealDetails, dealId);
}
