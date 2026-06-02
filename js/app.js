// graphe

let chart;

async function loadData() {
  const espece = document.getElementById("espece").value;
  const hauteur = document.getElementById("hauteur").value;

  const response = await fetch(`api/data.php?gaz=${espece}&hauteur=${hauteur}`);
  const data = await response.json();

  console.log("DATA:", data);
  console.log("JS chargé");
  console.log("Bouton cliqué");

  if (data.length === 0) {
    alert("Aucune donnée trouvée !");
    return;
  }

  const labels = data.map(d => d.date);
  const values = data.map(d => d.valeur);

  if (chart) chart.destroy();

  const ctx = document.getElementById('chart').getContext('2d');

  let unite = "ppm";

  if (espece === "CO2") unite = "ppm";
  if (espece === "CH4") unite = "ppb";
  if (espece === "CO") unite = "ppb";
  if (espece === "Formaldéhyde") unite = "ppb";
  if (espece === "Méthanol") unite = "ppb";
  if (espece === "Propène") unite = "ppb";
  if (espece === "Acétaldéhyde") unite = "ppb";
  if (espece === "Butène") unite = "ppb";
  if (espece === "Acétone") unite = "ppb";
  if (espece === "Acide Acétique") unite = "ppb";
  if (espece === "Isoprène") unite = "ppb";
  if (espece === "Benzène") unite = "ppb";
  if (espece === "Acide Butanoique") unite = "ppb";
  if (espece === "Toluène") unite = "ppb";
  if (espece === "Xylène") unite = "ppb";
  if (espece === "Monoterpène") unite = "ppb";

  chart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: labels,
    datasets: [{
      label: `${espece} à ${hauteur}m`,
      data: values,
      borderWidth: 2,
      borderColor: '#2e7d32',      //couleur de la ligne
      backgroundColor: 'rgba(46, 125, 50, 0.2)', //léger remplissage
      tension: 0.3                 //courbe plus lisse
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        display: true
      }
    },
    scales: {
      x: {
        title: {
          display: true,
          text: "Date"
        },
        ticks: {
          maxTicksLimit: 10
        }
      },
      y: {
        title: {
          display: true,
          text: `Concentration (${unite})`
        }
      }
    }
  }
});
afficherTableExplication(espece);
}

// tableau

function afficherTableExplication(especeSelectionnee) {
  const tbody = document.querySelector("#table-explication tbody");
  tbody.innerHTML = "";

  const filtre = explications.filter(e => e.espece === especeSelectionnee);

  filtre.forEach(e => {
    const row = `
      <tr>
        <td>${e.espece}</td>
        <td><p>${e.caracteristiques}</p></td>
        <td><p>${e.impact}</p></td>
        <td><p>${e.variation}</p></td>
      </tr>
    `;
    tbody.innerHTML += row;
  });
}

const explications = [
  {
    espece: "CO2",
    caracteristiques: "Gaz incolore issu de la respiration et de la combustion",
    impact: "Principal gaz à effet de serre contribuant au réchauffement climatique",
    variation: "Varie avec l’activité biologique, la photosynthèse et les émissions anthropiques"
  },
  {
    espece: "CH4",
    caracteristiques: "Gaz produit par la décomposition organique en milieu anaérobie",
    impact: "Très puissant gaz à effet de serre",
    variation: "Augmente dans les zones humides et avec l’activité microbienne"
  },
  {
    espece: "CO",
    caracteristiques: "Gaz toxique issu de combustion incomplète",
    impact: "Dangereux pour la santé humaine",
    variation: "Augmente avec les sources de combustion (exemple : feux de forêt)"
  },
  {
    espece: "Formaldéhyde",
    caracteristiques: "Composé organique volatil simple, très réactif et présent à l’état de trace dans l’atmosphère",
    impact: "Participe à la formation d’ozone troposphérique et peut être irritant pour les êtres vivants",
    variation: "Produit par l’oxydation d’autres COV et émis par la végétation ; dépend de la lumière et de la température"
  },
  {
    espece: "Méthanol",
    caracteristiques: "Alcool simple émis naturellement par les plantes lors de la croissance des feuilles",
    impact: "Contribue aux réactions photochimiques atmosphériques",
    variation: "Augmente avec l’activité végétale, la croissance et les conditions chaudes et ensoleillées"
  },
  {
    espece: "Propène",
    caracteristiques: "Hydrocarbure insaturé réactif présent en faible concentration dans l’air",
    impact: "Précurseur d’ozone et impliqué dans la chimie atmosphérique",
    variation: "Émis par certaines plantes et par des processus de dégradation organique ; dépend de la température"
  },
  {
    espece: "Acétaldéhyde",
    caracteristiques: "Composé carbonylé issu de l’oxydation de nombreux COV",
    impact: "Participe à la formation d’ozone et influence la qualité de l’air",
    variation: "Varie avec l’activité photochimique et la présence d’autres composés organiques"
  },
  {
    espece: "Butène",
    caracteristiques: "Hydrocarbure volatil de la famille des alcènes",
    impact: "Intervient dans les réactions atmosphériques et la formation d’ozone",
    variation: "Émis par la végétation et la décomposition organique ; dépend des conditions environnementales"
  },
  {
    espece: "Acétone",
    caracteristiques: "COV oxygéné relativement stable et abondant dans l’atmosphère",
    impact: "Joue un rôle dans la chimie de la troposphère et le transport de radicaux libres",
    variation: "Émis par les plantes et produit par oxydation ; dépend de la température et de l’ensoleillement"
  },
  {
    espece: "Acide Acétique",
    caracteristiques: "Acide organique volatil présent naturellement dans l’air",
    impact: "Contribue à l’acidité de l’atmosphère et aux processus chimiques secondaires",
    variation: "Issu de la décomposition de matière organique et des émissions végétales"
  },
  {
    espece: "Isoprène",
    caracteristiques: "COV très abondant émis par de nombreuses espèces végétales",
    impact: "Rôle majeur dans la formation d’ozone et des aérosols secondaires",
    variation: "Fortement dépendant de la température et de la lumière ; pics en journée"
  },
  {
    espece: "Benzène",
    caracteristiques: "Hydrocarbure aromatique stable présent à faible concentration en milieu naturel",
    impact: "Toxique pour les organismes vivants et contribue à la pollution atmosphérique",
    variation: "Principalement d’origine anthropique mais peut être présent via transport atmosphérique"
  },
  {
    espece: "Acide Butanoique",
    caracteristiques: "Acide organique volatil issu de la fermentation et de la décomposition",
    impact: "Participe aux odeurs et aux processus biologiques dans l’air",
    variation: "Dépend de l’activité microbienne et de la décomposition organique"
  },
  {
    espece: "Toluène",
    caracteristiques: "Hydrocarbure aromatique volatil relativement stable",
    impact: "Participe à la formation d’ozone et peut être toxique à forte concentration",
    variation: "Principalement d’origine anthropique mais peut être transporté jusqu’aux zones forestières"
  },
  {
    espece: "Xylène",
    caracteristiques: "Famille d’hydrocarbures aromatiques volatils",
    impact: "Impliqué dans la formation d’ozone et potentiellement nocif",
    variation: "Souvent d’origine humaine, mais présent en fond atmosphérique"
  },
  {
    espece: "Monoterpène",
    caracteristiques: "Famille de COV émis par les arbres (notamment conifères)",
    impact: "Contribue à la formation d’aérosols organiques secondaires et influence le climat",
    variation: "Fortement dépendant de la température, avec des émissions élevées en été"
  }
];

