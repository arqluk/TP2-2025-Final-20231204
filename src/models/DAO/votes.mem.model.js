class VotesMemModel {
    constructor() {
        this.votes = [
            { distrito: "zona1", candidato: "candidatoA" },
            { distrito: "zona2", candidato: "candidatoB" },
            { distrito: "zona3", candidato: "candidatoC" },
            { distrito: "zona4", candidato: "enblanco" },
        ];
    }

    getAllVotes = async () => {
        return await this.votes
    };

    getVotesGeneral = async () => {
    const counts = {
        candidatoA: 0,
        candidatoB: 0,
        candidatoC: 0,
        enblanco: 0
    };

    for (const vote of this.votes) {
        if (counts[vote.candidato] !== undefined) {
            counts[vote.candidato]++;
        }
    }

    return { generales: counts };
};


    getVotesByZone = async (identifier) => {
    const result = {
        candidatoA: 0,
        candidatoB: 0,
        candidatoC: 0,
        enblanco: 0
    };

    // Filtrar solo los votos de esa zona
    const votes = this.votes.filter(v => v.distrito === identifier);

    // for (const v of this.votes) {
    for (const v of votes) {
        if (v.distrito === identifier) {
            if (result[v.candidato] !== undefined) {
                result[v.candidato]++;
            }
        }
    }

    return { [identifier]: result };
    };

    getVotesPercentage = async () => {
    const counts = {
        candidatoA: 0,
        candidatoB: 0,
        candidatoC: 0,
        enblanco: 0
    };

    // Contar votos
    for (const vote of this.votes) {
        if (counts[vote.candidato] !== undefined) {
            counts[vote.candidato]++;
        }
    }

    // votos en blanco
    const blancos = counts.enblanco;

    // determinar ganador
    const candidatos = ["candidatoA", "candidatoB", "candidatoC"];
    const ganador = candidatos.reduce((max, c) => 
        counts[c] > counts[max] ? c : max
    );

    // asignar blancos al ganador
    counts[ganador] += blancos;
    delete counts.enblanco; // ya no se consideran como categoría aparte

    // total de votos válidos después de sumar blancos
    const total = Object.values(counts).reduce((acc, v) => acc + v, 0);

    // generar array en formato solicitado
    const result = candidatos.map(c => ({
        [c]: ((counts[c] / total) * 100).toFixed(2) + "%"
    }));

    return result;
};


    // // Reemplaza el voto existente, si la zona ya existe, en vez de agregar un voto, lo actualiza ...
    // postVotes = async (vote) => {
    //     const {distrito, candidato} = vote
    //     const index = this.votes.findIndex((v) => v.distrito == distrito)
    //     if (index === -1) {
    //         this.votes.push({distrito, candidato})
    //     } else {
    //         this.votes[index] = {
    //         ...this.votes[index], // conserva propiedades previas
    //         distrito,
    //         candidato
    //     };
    //     }
    //     return {
    //         vote: {distrito, candidato},
    //     }
    // };

    // Permite agregar más de un voto por distrito, aunque la zona ya exista
    postVotes = async (vote) => {
    const { distrito, candidato } = vote;

    // SIEMPRE agrega un nuevo voto
    this.votes.push({ distrito, candidato });
    return {
        vote: { distrito, candidato }
    };
};


    deleteVotes = async (identifier) => {
        const index = this.votes.findIndex((v) => v.distrito == identifier)
        let msg = ""
        if (index === -1) {
            msg = "Vote inexistent"
        } else {
            this.votes.splice(index, 1)
            msg = "Vote removed ok."
        }
        return msg
    };

}

export default VotesMemModel  