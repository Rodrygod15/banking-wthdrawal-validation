
function validateWithdrawal() {
    let balance = Number(document.getElementById("balance").value), withdrawAmount = Number(document.getElementById("withdrawAmount").value);
    let status = balance < 0 ? "blocked" : withdrawAmount > balance ? "denied" : "approved";
    document.getElementById("result").textContent = "Status: " + status;
}
