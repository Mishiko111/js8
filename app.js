let clothes ={
    gender : "male",
     age : [
        {
            minAge:6,
            maxAge:12
        },{
            minAge:13,
            maxAge:20
        }
     ],
 
     size : ["s", "m", "l","xl"],
       price : {
        amount :500,
currency : "USD"
    },
       brand : 
       "balenciaga",
       feri :["red","white"],
       instock : true,
style :["Sport"],
convert(rate){
    return this.price.amount * rate
},
limitchange(x){
   if(x==1){
        this.instock =true
    }
    else if(x==0)
{
    this.instock =false
}
}
,
printInfo(){
    for(let in this.size ){
        console.log(`${this.brand}${}`);
        
    }
}


}

clothes.limitchange(0)
console.log(clothes);

//2

function printTitle(obj){
    console.log(obj.title);
    
}
let rameObj ={
    title:"dasaxeleba"
}
printTitle(rameObj)

//3
function sort1 (arr, ascDesc){
    if(aseDesc == "asc"){
        return arr.sort((a,b)= a-b )
    }
else if(ascDesc == "desc"){
return arr.sort
}
}