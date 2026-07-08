const myForm = document.getElementById("passForm");

myForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(myForm);

    try {
        const response = await fetch("./actions/create.php", {
            method: "POST",
            body: formData,
        });

        const result = await response.json();
        console.log("Success:", result);
    } catch (error) {
        console.error("Error submitting form:", error);
    }
});
