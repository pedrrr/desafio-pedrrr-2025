class AbrigoAnimais {
    encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
        const animais = {
            Rex: {tipo: "cão", brinquedos: ["RATO", "BOLA"]},
            Mimi: {tipo: "gato", brinquedos: ["BOLA", "LASER"]},
            Fofo: {tipo: "gato", brinquedos: ["BOLA", "RATO", "LASER"]},
            Zero: {tipo: "gato", brinquedos: ["RATO", "BOLA"]},
            Bola: {tipo: "cão", brinquedos: ["CAIXA", "NOVELO"]},
            Bebe: {tipo: "cão", brinquedos: ["LASER", "RATO", "BOLA"]},
            Loco: {tipo: "jabuti", brinquedos: ["SKATE", "RATO"]},
        };
        const brinquedosCadastrados = new Set(Object.values(animais).flatMap(a => a.brinquedos));

        const parseInput = (input) => {
            return input
                .trim()
                .split(",")
                .map(item => item.trim());
        };

        const isBrinquedoValido = (brinquedos) => {
            return (brinquedos.length === new Set(brinquedos).size
                && !brinquedos.some(b => !brinquedosCadastrados.has(b)));
        };

        const isAnimalValido = (animaisDesejados) => {
            return (animaisDesejados.length === new Set(animaisDesejados).size
                && !animaisDesejados.some(a => !Object.keys(animais).includes(a)));
        };

        const iniciaAdocao = (brinquedos01, brinquedos02, animaisDesejados) => {
            const pessoa01 = {nome: "pessoa 1", brinquedos: [...parseInput(brinquedos01)]};
            const pessoa02 = {nome: "pessoa 2", brinquedos: [...parseInput(brinquedos02)]};
            animaisDesejados = parseInput(animaisDesejados);

            if (!isBrinquedoValido(pessoa01.brinquedos) || !isBrinquedoValido(pessoa02.brinquedos)) {
                return {erro: "Brinquedo inválido"};
            }
            if (!isAnimalValido(animaisDesejados)) {
                return {erro: "Animal inválido"};
            }

            const resultadoAdocao = direcionaAnimais(pessoa01, pessoa02, animaisDesejados);
            return gerarRelatorio(resultadoAdocao);
        };

        const direcionaAnimais = (pessoa01, pessoa02, animaisDesejados) => {
            let animaisCandidatos = animaisDesejados
                .map(nomeDoAnimal => ({
                    nome: nomeDoAnimal,
                    ...animais[nomeDoAnimal]
                }));

            animaisCandidatos = podeAdotar(pessoa01, animaisCandidatos);
            animaisCandidatos = podeAdotar(pessoa02, animaisCandidatos);
            return animaisCandidatos;
        };

        const podeAdotar = (pessoa, animaisCandidatos) => {
            let brinquedosDisponiveis = [...pessoa.brinquedos];
            let brinquedosDisponiveisComGatos = [...pessoa.brinquedos];

            return animaisCandidatos.map(animal => {
                const adotadosPorPessoa = animaisCandidatos.filter(a => a.adotadoPor === pessoa.nome).length;
                if (adotadosPorPessoa >= 3) {
                    return animal;
                }

                let j = 0;
                let usados = [];

                const adotouAlgum = animaisCandidatos.some(a => a.adotadoPor === pessoa.nome);
                const adotouGato = animaisCandidatos.some(a => a.tipo === "gato" && a.adotadoPor === pessoa.nome);

                let listaBrinquedos = null;
                let modoEspecial = false;

                if (animal.tipo === "jabuti") {
                    if (adotouGato && adotouAlgum) {
                        if (brinquedosDisponiveisComGatos.includes(animal.brinquedos)) {
                            usados.push(animal.brinquedos.filter(Boolean));
                            j = animal.brinquedos.length;
                            modoEspecial = true;
                        } else {
                            listaBrinquedos = brinquedosDisponiveisComGatos;
                        }
                    } else if (!adotouGato && adotouAlgum) {
                        listaBrinquedos = brinquedosDisponiveis;
                        j = animal.brinquedos.length;
                    } else if (adotouGato && !adotouAlgum) {
                        listaBrinquedos = brinquedosDisponiveisComGatos;
                        j = animal.brinquedos.length;
                    }
                } else if (animal.tipo === "gato") {
                    listaBrinquedos = brinquedosDisponiveisComGatos;
                } else {
                    listaBrinquedos = adotouGato ? brinquedosDisponiveisComGatos : brinquedosDisponiveis;
                }

                if (!modoEspecial && listaBrinquedos) {
                    for (let i = 0; i < listaBrinquedos.length; i++) {
                        if (listaBrinquedos[i] === animal.brinquedos[j]) {
                            usados.push(i);
                            j++;
                        }
                    }
                }

                if (j === animal.brinquedos.length) {
                    if (!animal.adotadoPor) {
                        for (let k = usados.length - 1; k >= 0; k--) {
                            brinquedosDisponiveisComGatos.splice(usados[k], 1);
                        }
                        animal.adotadoPor = pessoa.nome;
                    } else {
                        animal.adotadoPor = "abrigo";
                    }
                }
                return animal;
            });
        };

        const gerarRelatorio = (resultadoAdocao) => {
            const resultado = [];
            resultadoAdocao.forEach(animal => {
                resultado.push(`${animal.nome} - ${animal.adotadoPor ? animal.adotadoPor : 'abrigo'}`);
            });
            return {
                lista: resultado.sort(),
            };
        };

        return iniciaAdocao(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais);
    }
}

export {AbrigoAnimais as AbrigoAnimais};