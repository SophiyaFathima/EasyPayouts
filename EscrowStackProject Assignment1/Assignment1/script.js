let companiesData = {};

async function loadData() {
  const res = await fetch("data.json");
  companiesData = await res.json();

  const companySelect = document.getElementById("companySelect");
  Object.keys(companiesData).forEach(company => {
    const opt = document.createElement("option");
    opt.value = company;
    opt.textContent = company;
    companySelect.appendChild(opt);
  });
}

document.getElementById("companySelect").addEventListener("change", function() {
  const company = this.value;
  const accountSelect = document.getElementById("accountSelect");
  accountSelect.innerHTML = `<option value="">Select Account</option>`;

  if (company && companiesData[company]) {
    Object.keys(companiesData[company].accounts).forEach(acc => {
      const opt = document.createElement("option");
      opt.value = acc;
      opt.textContent = acc;
      accountSelect.appendChild(opt);
    });
  }
});

document.getElementById("accountSelect").addEventListener("change", function() {
  const company = document.getElementById("companySelect").value;
  const account = this.value;
  const tbody = document.querySelector("#loadTable tbody");
  tbody.innerHTML = "";

  if (company && account) {
    const accountData = companiesData[company].accounts[account];
    document.getElementById("balance").textContent = `₹ ${accountData.balance}`;

    accountData.loads.forEach(load => {
      const row = `<tr>
        <td>${load.date}</td>
        <td>₹ ${load.credit}</td>
        <td>₹ ${load.acBalance}</td>
        <td>${load.utr}</td>
        <td>${load.acNo}</td>
      </tr>`;
      tbody.insertAdjacentHTML("beforeend", row);
    });
  }
});

loadData();
