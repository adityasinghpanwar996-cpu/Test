 let a=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];
 let p=[100,50,20,30,200,50,90,150,500];
 let c=0,h=0;
 let his=[];
   let output = "";
     let l=["salt","sugar","coffee","tea","burger","milk","cheese","paneer","samosa"]  
function plus(num){

a[num]++;
    document.getElementById("i"+num).innerHTML=a[num];
    c=c+p[num];
    updateResult(); 
}
function minus(num){
   
a[num]--;

    if(a[num]<0){
        a[num]=0
    }
    else{
    document.getElementById("i"+num).innerHTML=a[num];
    c=c-p[num];
}
    updateResult(); 

}
function updateResult(){
    let output = "";

    for(let i = 0; i < l.length; i++){
        if(a[i] > 0){
            output += l[i] + " x " + a[i]+" = $" +(a[i]*p[i])+"<br>";
               
        }
    }
    if(c<0){
        c=0;
    }

    document.getElementById("confirm").innerHTML ="Total Bill = $"+c+" only";
   
    document.getElementById("result").innerHTML = output;
 
  
 
}
function co(){
    
   h++;

  output="";

    for(let i = 0; i < l.length; i++){
        if(a[i] > 0){
            output += l[i] + " x " + a[i] + "<br>";
        }
    }

    if(output === ""){
        document.getElementById("msg").innerHTML = "Cart is empty!";
    } else {
        document.getElementById("msg").innerHTML = 
            "Order Placed!<br><br>" + output;
    }

    document.getElementById("popup").style.display = "block";
    del();
    
}

function closePopup(){
    document.getElementById("popup").style.display = "none";
    document.getElementById("s").style.display = "none";
}
function del(){
c=0;

    document.getElementById("result").innerHTML=" ";
    for(i=0;i<l.length;i++){
        a[i]=0;
       
    document.getElementById("i"+i).innerHTML=0;
    document.getElementById("confirm").innerHTML="Total Bill = $"+c;
    }
 
}
function show(){
    his[h]=output;
    document.getElementById("mes").innerHTML=his.join(" ");

    document.getElementById("s").style.display = "flex";
}
