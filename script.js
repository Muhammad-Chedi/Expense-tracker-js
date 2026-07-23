const expenseName = document.getElementById("expenseName");
const expenseAmount = document.getElementById("expenseAmount");
const addBtn = document.getElementById("addBtn");
const expenseList = document.getElementById("expenseList");
const total = document.getElementById("total");
// const dltBtn = document.getElementById("dltbtn");
const expenses  = [
{
name : "launch",
amount: 2500
},
{
name : "Transcorp",
amount : 800
}

];
let totalamount = 0;

addBtn.addEventListener("click", function(){
    const nameE = expenseName.value;
const amountE  = Number(expenseAmount.value);

const expense = {
name:nameE,
amount:amountE
};

expenses.push(expense);
renderExpense();
console.log(expenses);
expenseName.value = "";
expenseAmount.value = "";
    
})



function renderExpense( ){
expenseList.innerHTML = "";
totalamount = 0;
for (let index = 0; index < expenses.length; index++) {
    // console.log(expenses[index].amount);
    expenseList.innerHTML += `
    <li>
        ${expenses[index].name}
        <button onclick="deletefunction(${index})">x</button>
    </li>
`;
    
    console.log(expenses[index].amount);
    
    totalamount += expenses[index].amount;
    // deletefunction(index);
// dltBtn.addEventListener("click", function(){
// expenses.splice(index, 1)

// })
   
    
 }
 total.innerHTML = `total :₦${totalamount}`;
};
function deletefunction(index) {
    expenses.splice(index, 1);
    renderExpense();
}

// addBtn.addEventListener("click", function(){
// expenseName.value = expenses[0].name;   
// })
