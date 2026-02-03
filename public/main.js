const textBox = document.getElementById("text-box");

textBox.addEventListener("keydown", async (event) => {
    if (event.key === "Enter" && !event.shiftKey && textBox.value.trim()) {
        event.preventDefault();

        const response = await fetch("/api", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                html: document.documentElement.outerHTML,
                prompt: textBox.value
            })
        });

        const newHtml = await response.text();

        document.open();
        document.write(newHtml);
        document.close();
    }
});
