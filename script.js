document.querySelectorAll(".frame").forEach(fr => {    
    fr.innerHTML = "<div>" + fr.innerHTML + "</div";
    console.log(fr.innerHTML);
});