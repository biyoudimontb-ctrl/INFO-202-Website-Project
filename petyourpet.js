<script>
    const form = document.getElementById("petform");
    form.addEventListener("submit", function(event) {
    event.preventDefault(); //prevent page reload

        const name = document.getElementById("name").value.trim();
        const pet = document.getElementById("pet").value;
        const phonenumber = document.getElementById("phonenumber").value.trim();
        
        if (!name || !pet || !phonenumber) {
            alert("Please fill out all the questions.");
        return;
        }

alert("Thank you. Your new best friend awaits!");
form.reset();
});
</script>