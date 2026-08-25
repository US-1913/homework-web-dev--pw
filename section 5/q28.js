// 1. Check Balance
// 2. Deposit Money
// 3. Withdraw Money
// 4. Exit

let balance = 1000.00;
let choice = 3;
let depositAmount = 250.00;
let withdrawAmount = 400.00;

switch (choice) {
  case 1:
    console.log("Current Balance: $" + balance);
    break;

  case 2:
    if (depositAmount > 0) {
      balance += depositAmount;
      console.log("Successfully deposited: $" + depositAmount);
      console.log("Updated Balance: $" + balance);
    } else {
      console.log("Error: Deposit amount must be greater than zero.");
    }
    break;

  case 3:
    if (withdrawAmount > 0) {
      if (withdrawAmount <= balance) {
        balance -= withdrawAmount;
        console.log("Successfully withdrawn: $" + withdrawAmount);
        console.log("Remaining Balance: $" + balance);
      } else {
        console.log("Transaction Failed: Insufficient balance!");
        console.log("Current Balance: $" + balance);
      }
    } else {
      console.log("Error: Withdrawal amount must be greater than zero.");
    }
    break;

  case 4:
    console.log("Thank you for using our banking service. Goodbye!");
    break;

  default:
    console.log("Error: Invalid choice! Please select an option between 1 and 4.");
    break;
}