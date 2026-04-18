function changer(categorie, nomFichier) {
  const element = document.getElementById(categorie);
  if (element) {
    element.src = `alpaca/${categorie}/${nomFichier}`;
  }
}
function Randomize() {
  const options = {
    accessories: ["earings.png", "flower.png", "glasses.png", "headphone.png"],

    ears: ["default.png", "tilt-backward.png", "tilt-forward.png"],
    eyes: [
      "angry.png",
      "default.png",
      "naughty.png",
      "panda.png",
      "smart.png",
      "star.png",
    ],
    hair: [
      "bang.png",
      "curls.png",
      "default.png",
      "elegant.png",
      "fancy.png",
      "quiff.png",
      "short.png",
    ],
    leg: [
      "bubble-tea.png",
      "cookie.png",
      "default.png",
      "game-console.png",
      "tilt-backward.png",
      "tilt-forward.png",
    ],
    mouth: [
      "astonished.png",
      "default.png",
      "eating.png",
      "laugh.png",
      "tongue.png",
    ],
    neck: ["bend-backward.png", "bend-forward.png", "default.png", "thick.png"],
    nose: ["nose.png"],
  };

  for (const cat in options) {
    const choix = options[cat];
    const aleatoire = choix[Math.floor(Math.random() * choix.length)];
    changer(cat, aleatoire);
  }
}

function Download() {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = 500;
  canvas.height = 500;

  const categorie = [
    "backgrounds",
    "neck",
    "leg",
    "hair",
    "ears",
    "eyes",
    "mouth",
    "accessories",
    "nose",
  ];

  let loaded = 0;
  const images = [];

  categorie.forEach((id, index) => {
    const img = document.getElementById(id);
    if (!img || !img.src) {
      console.warn("Image manquante : ", id);
      images[index] = null;
      loaded++;
      if (loaded === categorie.length) {
        dessinerEtTelecharger();
      }
      return;
    }

    const temp = new Image();
    temp.crossOrigin = "anonymous";
    temp.src = img.src;

    temp.onload = () => {
      images[index] = temp;
      loaded++;
      if (loaded === categorie.length) {
        dessinerEtTelecharger();
      }
    };

    temp.onerror = () => {
      console.error("error", temp.src);
      images[index] = null;
      loaded++;
      if (loaded === categorie.length) {
        dessinerEtTelecharger();
      }
    };
  });

  function dessinerEtTelecharger() {
    images.forEach((img) => {
      if (img) {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      }
    });

    try {
      const lien = document.createElement("a");
      lien.download = "alpaga.png";
      lien.href = canvas.toDataURL("image/png");
      lien.click();
    } catch (e) {
      alert("error" + e.message);
      console.error(e);
    }
  }
}
