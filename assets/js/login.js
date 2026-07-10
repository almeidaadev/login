const myForm = document.getElementById("loginForm");

myForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(myForm);

    try {
        const response = await fetch("./actions/login.php", {
            method: "POST",
            body: formData,
        });

        const result = await response.json();
        console.log("Success:", result);
        if (result.success) {
            window.location.href = "/login/test.php";
        } else {
            console.log(result.message);
        }
    } catch (error) {
        console.error("Error submitting form:", "error");
    }
});
