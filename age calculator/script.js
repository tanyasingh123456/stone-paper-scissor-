function calculateAge() {
    let birthdate = document.getElementById("birthdate").value;

    if (birthdate === "") {
        alert("Please enter your birthdate");
        return;
    }

    let birthDateObj = new Date(birthdate);
    let today = new Date();

 
    if (birthDateObj > today) {
        alert("Birthdate cannot be in the future!");
        return;
    }

    let years = today.getFullYear() - birthDateObj.getFullYear();
    let months = today.getMonth() - birthDateObj.getMonth();
    let days = today.getDate() - birthDateObj.getDate();

    if (days < 0) {
        months--;
        let lastMonth = new Date(today.getFullYear(), today.getMonth(), 0); 
        days += lastMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    document.getElementById("para").innerText = `You are ${years} years, ${months} months, and ${days} days old.`;
}


