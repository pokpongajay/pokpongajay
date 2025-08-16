function calculate(){
    let numtop = parseInt(document.getElementById("numtop").value)
    let numbottom = parseInt(document.getElementById("numbottom").value)
    let op = document.getElementById("+-*/").value
    let ans
    if (Number.isNaN(numtop) || Number.isNaN(numbottom)) {
    document.getElementById("Result").textContent = "Result = -";
    return;
    }
    if (op == "add") {
        ans = numtop + numbottom
    }else if (op == "subtract" ) {
        ans = numtop - numbottom
    }else if (op == "multiply") {
        ans = numtop * numbottom
    }else {
        ans = numtop / numbottom
    }
    document.getElementById("Result").innerText = "Result : " +ans
}
