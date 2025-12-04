// anonymize.js

function laplaceNoise(scale = 1) {
  const u = Math.random() - 0.5;
  return -scale * Math.sign(u) * Math.log(1 - 2 * Math.abs(u));
}

// ======================
//  Generalização
// ======================

function ageToGroup(age) {
  if (age < 25) return "18-24";
  if (age < 40) return "25-39";
  if (age < 60) return "40-59";
  return "60+";
}

function cityGroup(city) {
  if (city === "SP") return "Região Metropolitana";
  return "Interior";
}

// ======================
//  K-Anonymity simples
// ======================

function kAnonymize(data, k = 2) {
  if (data.length < k) return data;

  const clone = [...data];

  for (let i = 0; i < clone.length; i += k) {
    const group = clone.slice(i, i + k);

    const avgGlic = group.reduce((s, p) => s + p.glicemia, 0) / group.length;
    const avgPress = group.reduce((s, p) => s + p.pressao, 0) / group.length;

    group.forEach(p => {
      p.glicemia = avgGlic;
      p.pressao = avgPress;
      p.idade = ageToGroup(p.idade);
      p.cidade = cityGroup(p.cidade);
    });
  }

  return clone;
}

// ======================
//  Função principal
// ======================

function anonymize(data, technique = "dp") {
  console.log("\n🔍 Dados originais:");
  console.table(data);

  let anon;

  switch (technique) {
    case "generalization":
      anon = data.map(p => ({
        idade: ageToGroup(p.idade),
        sexo: p.sexo,
        cidade: cityGroup(p.cidade),
        glicemia: p.glicemia,
        pressao: p.pressao
      }));
      break;

    case "k-anonymity":
      anon = kAnonymize(data);
      break;

    case "dp":
    default:
      anon = data.map(p => ({
        idade: ageToGroup(p.idade),
        sexo: p.sexo,
        cidade: cityGroup(p.cidade),
        glicemia: p.glicemia + laplaceNoise(5),
        pressao: p.pressao + laplaceNoise(5)
      }));
  }

  console.log("\n🔒 Dados ANONIMIZADOS:");
  console.table(anon);

  return anon;
}

module.exports = anonymize;
