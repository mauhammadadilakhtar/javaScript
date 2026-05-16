
// Task:01

// var arr=[20,30,40,60];
// var sum=0;
// for(var i=0;i<arr.length;i++)
// {sum+=arr[i];}
// document.write("sum of total number" + "<br>" +sum);

// //Task:2

// var arr=[20,30,40,60];
// var sum=0;
// for(var i=0;i<arr.length;i++)
// {sum+=arr[i];}
// var average=(sum/arr.length);
// document.write("<br>Average of all elements " +average);

//Task:3
var amount=+prompt("Please Enter your bill amount")
var discount=0;
var finalamount=0;
if(amount>5000)
{
    discount=((amount*20)/100)
    finalamount=amount-discount;
    document.write("your discount is " +discount+ " you have to pay "+finalamount)
}
else if(amount>2000)
{
    discount=((amount*10)/100)
    finalamount=amount-discount;
    document.write("your discount is " +discount+ " you have to pay "+finalamount)
}
else if(amount>1000)
{
    discount=((amount*5)/100)
    finalamount=amount-discount;
    document.write("your discount is " +discount+ " you have to pay "+finalamount)
}


else{


    finalamount=amount
    document.write("your discount is " +discount+ " you have to pay "+finalamount)
}