function makeNavigable(image, target) {
    if (!image) {
        return;
    }

    const navigate = () => {
        window.location.href = target;
    };

    image.addEventListener("click", navigate);
    image.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            navigate();
        }
    });
}

makeNavigable(document.querySelector(".yoga-photo"), "index1.html");
makeNavigable(document.querySelector(".yoga-photo1"), "index.html");
