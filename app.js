document.getElementById("supportForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const message = document.getElementById("message").value;

    const summary = message.split(" ").slice(0, 10).join(" ");

    document.getElementById("summary").innerHTML = `
        <h3>AI Summary</h3>
        <p>${summary}</p>
    `;
});