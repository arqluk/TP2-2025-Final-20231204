import VotesFactory from "../models/VotesFactory.js";


class VotesService {
    constructor() {
        this.model = VotesFactory.get(process.env.PERSISTENCE);
    }

    getAllVotes = async () => {
        const votes = await this.model.getAllVotes();
        return votes
    };

    getVotesGeneral = async () => {
        const generalVotes = await this.model.getVotesGeneral();
        return generalVotes
    };

    getVotesByZone = async (identifier) => {
        const votesByZone = await this.model.getVotesByZone(identifier);
        return votesByZone
    };

    getVotesPercentage = async () => {
        const percentages = await this.model.getVotesPercentage();
        return percentages
    };

    postVotes = async (vote) => {
        const newVote = await this.model.postVotes(vote);
        return newVote
    };

    deleteVotes = async (identifier) => {
        const removedVote = await this.model.deleteVotes(identifier);
        return removedVote
    };
}

export default VotesService;