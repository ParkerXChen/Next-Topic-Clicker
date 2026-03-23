function clickNextTopicButtons() {
    const buttons = document.querySelectorAll("button, a");

    buttons.forEach(button => {
        const text = button.innerText || button.textContent;

        if (text && text.toLowerCase().includes("next topic")) {
            console.log("Clicking:", button);
            button.click();
        }
    });
}

// run repeatedly in case new buttons appear
setInterval(clickNextTopicButtons, 2000);