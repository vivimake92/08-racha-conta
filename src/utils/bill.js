export function addTip(total, percent) {
  const result = total + (total * percent) / 100;

  // console.log(result);

  return result;
}

// addTip(100, 10);

export function formatCurrency(value) {
  const result = "R$ " + value.toFixed(2).replace(".", ",");

  //console.log(result);

  return result;
}

//formatCurrency(99);

export function splitBill(total, people) {
  const result = total / people;

  return result;
}

export function getSummary(total, people, percent) {
  const totalWithTip = addTip(total, percent);

  const individualBill = splitBill(totalWithTip, people);

  return {
    total: totalWithTip,
    share: individualBill,
  };

  //console.log(totalWithTip, individualBill);
}

//getSummary(2000, 4, 10);

export function getBillError(total, people) {
  if (total <= 0) {
    return "Informe o valor da conta";
  }

  if (people < 1) {
    return "Informe pelo menos 1 pessoa";
  }

  return "";
}
