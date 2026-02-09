function tambahSkill() {
    const skill = prompt("Masukkan skill baru:");
    if (skill) {
        const ul = document.getElementById("skill-list");
        const li = document.createElement("li");
        li.textContent = skill;
        ul.appendChild(li);
    }
}
