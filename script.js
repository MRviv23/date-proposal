let selectedTime = "";

function showCalendar() {
    document.getElementById("step1").classList.add("hidden");
    document.getElementById("step2").classList.remove("hidden");
}

function showTime() {

    const date = document.getElementById("date").value;

    if(date === ""){
        alert("Please select a date ❤️");
        return;
    }

    document.getElementById("step2").classList.add("hidden");
    document.getElementById("step3").classList.remove("hidden");
}

function selectTime(time){

    selectedTime = time;

    document.getElementById("step3").classList.add("hidden");
    document.getElementById("step4").classList.remove("hidden");
}

function finish(activity){

    const date =
    document.getElementById("date").value;

    document.getElementById("step4").classList.add("hidden");

    document.getElementById("final").classList.remove("hidden");

    document.getElementById("result").innerHTML =
    `
    ❤️ Date : ${date}<br>
    ⏰ Time : ${selectedTime}<br>
    🎉 Plan : ${activity}
    `;
}
const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseover", () => {

    const x = Math.random() * 300;
    const y = Math.random() * 300;

    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});