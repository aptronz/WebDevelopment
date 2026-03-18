function calculateBMI(){

    let height = document.getElementById("height").value / 100; 
    let weight = document.getElementById("weight").value;

    if(height=="" || weight==""){
        alert("Please fill all fields");
        return;
    }

    let bmi = weight / (height * height);
    let status = "";

    if(bmi < 18.5)
        status = "Underweight";
    else if(bmi < 24.9 && bmi>18.5)
        status = "Normal weight";
    else if(bmi < 29.9 && bmi>24.9)
        status = "Overweight";
    else
        status = "Obese";

    document.getElementById("bmi").innerHTML = bmi.toFixed(2);
    document.getElementById("status").innerHTML = status;
}
