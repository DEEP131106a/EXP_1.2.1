var messageBox = document.getElementById("message");
var counter = document.getElementById("count");

messageBox.addEventListener("input", function () {
    counter.innerText = messageBox.value.length;
});
