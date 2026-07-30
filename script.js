const display = document.getElementById("display");

function append(value){
display.value += value;
}

function clearDisplay(){
display.value="";
}

function deleteLast(){
display.value=display.value.slice(0,-1);
}

function calculate(){
try{
display.value=eval(display.value);
}
catch{
display.value="Error";
}
}

function sqrt(){
try{
display.value=Math.sqrt(eval(display.value));
}
catch{
display.value="Error";
}
}

function square(){
try{
display.value=Math.pow(eval(display.value),2);
}
catch{
display.value="Error";
}
}

function power(){
display.value+="**";
}

function sin(){
try{
display.value=Math.sin(eval(display.value)*Math.PI/180);
}
catch{
display.value="Error";
}
}

function cos(){
try{
display.value=Math.cos(eval(display.value)*Math.PI/180);
}
catch{
display.value="Error";
}
}

function tan(){
try{
display.value=Math.tan(eval(display.value)*Math.PI/180);
}
catch{
display.value="Error";
}
}

function log(){
try{
display.value=Math.log10(eval(display.value));
}
catch{
display.value="Error";
}
}

function ln(){
try{
display.value=Math.log(eval(display.value));
}
catch{
display.value="Error";
}
}

function factorial(){

let n=parseInt(eval(display.value));

if(n<0){
display.value="Error";
return;
}

let f=1;

for(let i=1;i<=n;i++)
f*=i;

display.value=f;

}