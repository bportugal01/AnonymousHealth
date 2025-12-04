function treinarModelo(nome, dataset) {
  console.log(`\n📦 Treinando modelo: ${nome}`);

  if (!Array.isArray(dataset)) {
    console.log("❌ Dataset inválido:", dataset);
    throw new Error("Dataset deve ser um array");
  }

  const resultados = dataset.map((p, index) => {
    const idadeNum =
      typeof p.idade === "string" ? (index + 1) * 10 : Number(p.idade);

    const score =
      idadeNum * 0.5 +
      Number(p.pressao) * 0.3 +
      Number(p.glicemia) * 0.2;

    return { index, score };
  });

  const max = resultados.reduce((a, b) => (a.score > b.score ? a : b));

  const acuracia = 1 / resultados.length;

  return {
    predictedIndex: max.index,
    acuracia
  };
}

module.exports = treinarModelo;
