Question-10:
function counter()
{
    let num=0;
    return function()
    {
        num=num+1;
        return num;
    }
}
const c=counter();
console.log(c());
console.log(c());
console.log(c());


Question-10:
function createWallet(){
    let balance=0;
    function addMoney(amount){
        balance=balance+amount;
    }
    function checkBalance()
    {
        console.log("Balance:"+balance);
    }
    return{
        addMoney,checkBalance
    };
}
const wallet=createwallet();
wallet.addMoney(500);
wallet.addMoney(200);
wallet.checkBalance();