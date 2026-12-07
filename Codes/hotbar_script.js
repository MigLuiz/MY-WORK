const starter_btn = document.getElementById("starter_btn")
const starter_frame = document.getElementById("starter_frame")

const projects_btn = document.getElementById("projects_btn");
const projects_frame = document.getElementById("projects_frame");

const info_btn = document.getElementById("info_btn");
const info_frame = document.getElementById("info_frame");

const contact_btn = document.getElementById("contact_btn");
const contact_frame = document.getElementById("contact_frame");

const goals_btn = document.getElementById("goals_btn");
const goals_frame = document.getElementById("goals_frame");

function SelectFrame(selected_btn, selected_frame) {
    const buttons = [starter_btn, projects_btn, info_btn, contact_btn, goals_btn];
    const frames = [starter_frame, projects_frame, info_frame, contact_frame, goals_frame];

    if (selected_btn === goals_btn) {
        buttons.forEach(btn => {
            btn.style.borderColor = btn === selected_btn
                ? "rgb(255, 135, 0)"
                : "rgb(85, 85, 85)";
        
            btn.style.color = btn === selected_btn
                ? "rgb(255, 135, 0)"
                : "rgb(85, 85, 85)";
        });

        frames.forEach(frame => {
            frame.style.display = frame === selected_frame
                ? "block"
                : "none";
        });
    }
    
    else {
        buttons.forEach(btn => {
            btn.style.borderColor = btn === selected_btn
                ? "rgb(0, 0, 0)"
                : "rgb(85, 85, 85)";
        
            btn.style.color = btn === selected_btn
                ? "rgb(0, 0, 0)"
                : "rgb(0, 0, 0)";
        });

        frames.forEach(frame => {
            frame.style.display = frame === selected_frame
                ? "block"
                : "none";
        });
    }
}

starter_btn.addEventListener("click", () => SelectFrame(starter_btn, starter_frame));
projects_btn.addEventListener("click", () => SelectFrame(projects_btn, projects_frame));
info_btn.addEventListener("click", () => SelectFrame(info_btn, info_frame));
contact_btn.addEventListener("click", () => SelectFrame(contact_btn, contact_frame));
goals_btn.addEventListener("click", () => SelectFrame(goals_btn, goals_frame));