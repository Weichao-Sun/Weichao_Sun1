//1.Hamburger Menu Function
function toggleMenu() {
    var x = document.getElementById("nav-links");
    if (x.style.display === "block") {
        x.style.display = "none";
    } else {
        x.style.display = "block";
    }
}

//2.Form Validation Function
function validateForm() {
    var fullName = document.getElementById("fullName").value;
    var email = document.getElementById("email").value;
    var phone = document.getElementById("phone").value;
    var service = document.getElementById("serviceType").value;
    if (fullName == "") {
        alert("Please enter your full name.");
        return false;
    }

    if (email == "") {
        alert("Please enter your email address.");
        return false;
    }

    if (phone == "") {
        alert("Please enter your phone number.");
        return false;
    }

    if (service == "") {
        alert("Please select a service type.");
        return false;
    }

    alert("Thank you! Your appointment request has been submitted. We will contact you shortly.");
    return true; 
}