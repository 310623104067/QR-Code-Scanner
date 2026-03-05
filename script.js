const resultText = document.getElementById("result");
const copyBtn = document.getElementById("copyBtn");
const openBtn = document.getElementById("openBtn");
const historyList = document.getElementById("historyList");
const clearHistory = document.getElementById("clearHistory");
const downloadHistory = document.getElementById("downloadHistory");
const qrImage = document.getElementById("qrImage");

let history = [];

function addToHistory(text)
{
history.push(text);

let li = document.createElement("li");
li.innerText = text;

historyList.appendChild(li);
}

function onScanSuccess(decodedText)
{
resultText.innerHTML = decodedText;

addToHistory(decodedText);

console.log("Scanned:",decodedText);
}

function onScanFailure(error)
{
console.warn(error);
}

let scanner = new Html5QrcodeScanner(
"reader",
{
fps:10,
qrbox:250
}
);

scanner.render(onScanSuccess,onScanFailure);

copyBtn.addEventListener("click",function()
{
navigator.clipboard.writeText(resultText.innerText);

alert("Copied to clipboard");
});

openBtn.addEventListener("click",function()
{
let text = resultText.innerText;

if(text.startsWith("http"))
{
window.open(text,"_blank");
}
else
{
alert("Not a valid URL");
}
});

clearHistory.addEventListener("click",function()
{
history=[];
historyList.innerHTML="";
});

downloadHistory.addEventListener("click",function()
{
let data = history.join("\n");

let blob = new Blob([data],{type:"text/plain"});

let url = URL.createObjectURL(blob);

let a = document.createElement("a");

a.href=url;
a.download="qr_history.txt";

a.click();
});

qrImage.addEventListener("change",function(e)
{

let file = e.target.files[0];

if(!file) return;

let html5QrCode = new Html5Qrcode("reader");

html5QrCode.scanFile(file,true)

.then(decodedText =>{

resultText.innerHTML = decodedText;

addToHistory(decodedText);

})

.catch(err =>{

alert("QR not detected");

});

});