function calculateEMI(){
    let P = document.getElementById("amount").value;
    let R = document.getElementById("rate").value / 12 / 100;
    let N = document.getElementById("time").value * 12;

    if(P=="" || R=="" || N==""){
        alert("Please fill all fields");
        return;
    }

    let EMI = (P * R * Math.pow(1+R,N)) / (Math.pow(1+R,N)-1);
    let totalPayment = EMI * N;
    let totalInterest = totalPayment - P;

    document.getElementById("emi").innerHTML =   EMI.toFixed(2);
    document.getElementById("interest").innerHTML =  totalInterest.toFixed(2);
    document.getElementById("total").innerHTML =  totalPayment.toFixed(2);
}
