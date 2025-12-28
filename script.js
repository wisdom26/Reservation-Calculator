let chart;

function toggleMode() {
    document.body.classList.toggle("dark-mode");
}

document.getElementById("modeToggle").addEventListener("click", toggleMode);

function calculate() {
    let t = parseInt(document.getElementById("total").value);
    if(isNaN(t)||t<=0){ alert("कृपया सही संख्या दर्ज करें"); return; }

    let obc = Math.floor(t*0.27), sc=Math.floor(t*0.21), st=Math.floor(t*0.02), ews=Math.floor(t*0.10), ur=t-(obc+sc+st+ews);
    let W=x=>Math.floor(x*0.2), D=x=>Math.floor(x*0.04), E=x=>Math.floor(x*0.05);

    function setRow(id,val){
        document.getElementById(id).innerText=val;
        document.getElementById(id+'W').innerText=W(val);
        document.getElementById(id+'D').innerText=D(val);
        document.getElementById(id+'E').innerText=E(val);
    }

    setRow("obc",obc); setRow("sc",sc); setRow("st",st); setRow("ews",ews); setRow("ur",ur);

    drawChart({obc,sc,st,ews,ur,W,D,E});
}

function drawChart(data){
    const ctx=document.getElementById('reservationChart').getContext('2d');
    const labels=['OBC','SC','ST','EWS','UR'];
    const totalSeats=[data.obc,data.sc,data.st,data.ews,data.ur];
    const women=[data.W(data.obc),data.W(data.sc),data.W(data.st),data.W(data.ews),data.W(data.ur)];
    const disabled=[data.D(data.obc),data.D(data.sc),data.D(data.st),data.D(data.ews),data.D(data.ur)];
    const exServiceman=[data.E(data.obc),data.E(data.sc),data.E(data.st),data.E(data.ews),data.E(data.ur)];

    if(chart) chart.destroy();
    chart=new Chart(ctx,{
        type:'bar',
        data:{
            labels:labels,
            datasets:[
                {label:'कुल सीट', data:totalSeats, backgroundColor:'#4e73df'},
                {label:'महिला 20%', data:women, backgroundColor:'#1cc88a'},
                {label:'दिव्यांग 4%', data:disabled, backgroundColor:'#36b9cc'},
                {label:'Ex-Serviceman 5%', data:exServiceman, backgroundColor:'#f6c23e'}
            ]
        },
        options:{ responsive:true, plugins:{legend:{position:'top'}}, scales:{y:{beginAtZero:true, ticks:{stepSize:1}}} }
    });
}

function downloadCSV(){
    let rows=[['श्रेणी','कुल सीट','महिला 20%','दिव्यांग 4%','Ex-Serviceman 5%']];
    let ids=['obc','sc','st','ews','ur'];
    ids.forEach(id=>rows.push([
        document.getElementById(id+'Name').innerText,
        document.getElementById(id).innerText,
        document.getElementById(id+'W').innerText,
        document.getElementById(id+'D').innerText,
        document.getElementById(id+'E').innerText
    ]));
    let csvContent="data:text/csv;charset=utf-8,"+rows.map(e=>e.join(",")).join("\n");
    let encodedUri=encodeURI(csvContent);
    let link=document.createElement("a");
    link.setAttribute("href",encodedUri);
    link.setAttribute("download","reservation_data.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

document.getElementById("calculateBtn").addEventListener("click", calculate);
document.getElementById("downloadBtn").addEventListener("click", downloadCSV);
