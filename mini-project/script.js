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


  const flows = {
    stress: {
      title: "Try 4-7-8 Box Breathing",
      desc: "Slowing down your exhale signals your nervous system to relax in under two minutes.",
      linkText: "Go to Breathing & meditation →",
      linkUrl: "breathing.html" 
    },
    stiff: {
      title: "Start with Cat-Cow & Child's Pose",
      desc: "Gentle spine movements release tension in your back, neck, and hips without needing flexibility.",
      linkText: "Explore Beginner poses →",
      linkUrl: "beginner-poses.html"
    },
    energy: {
      title: "Wake Up with a Mini Sun Salutation",
      desc: "Linking movement with breath boosts circulation and focus better than an afternoon coffee.",
      linkText: "See all Yoga Benefits →",
      linkUrl: "breathing.html"
    }
  };

  function recommendFlow(choice) {
    const resultBox = document.getElementById("flow-result");
    const data = flows[choice];

    resultBox.innerHTML = `
      <h3 style="margin-top: 0;">${data.title}</h3>
      <p>${data.desc}</p>
      <a href="${data.linkUrl}">${data.linkText}</a>
    `;
    
    resultBox.style.display = "block";
  }
