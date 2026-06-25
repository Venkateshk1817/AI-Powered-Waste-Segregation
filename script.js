function classifyWaste(){
let item=document.getElementById('wasteInput').value.toLowerCase();
let result='';
if(item.includes('banana')||item.includes('food')||item.includes('vegetable')){
result='Organic Waste ♻️';
}else if(item.includes('bottle')||item.includes('plastic')){
result='Recyclable Plastic ♻️';
}else if(item.includes('battery')){
result='Hazardous Waste ⚠️';
}else if(item.includes('mobile')||item.includes('laptop')){
result='E-Waste 💻';
}else{
result='Unknown Item';
}
document.getElementById('result').innerHTML=result;
}