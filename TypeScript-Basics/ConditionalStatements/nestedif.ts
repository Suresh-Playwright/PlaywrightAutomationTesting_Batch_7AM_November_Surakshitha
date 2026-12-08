
let isLoggedIn : boolean = true;
let purchaseAmount : number= 50000;

if(isLoggedIn)
{
    if(purchaseAmount>=30000)
    {
        console.log("You are eligible for discount.")
    }
    else
    {
        console.log(" You are not eligible for Discount")
    }
}
else{
    console.log("Please login first")
}