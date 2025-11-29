import VotesService from "../services/votes.service.js";

class VotesController {
    constructor() {
        this.service = new VotesService();
    }

    getAllVotes = async (req, res) => {
        const votes = await this.service.getAllVotes();
        try {
            res.status(200).json({
                status: "Success",
                message: "Ok.",
                data: votes,
            });
        } catch (error) {
            res.status(500).json({
                status: "error",
                data: error,
            });
        }
    };

    // getVotesGeneral = async (req, res) => {
    //     const generales = await this.service.getVotesGeneral();
    //     try {
    //         res.status(200).json({
    //             // status: "Success",
    //             // message: "Ok.",
    //             // data: generalVotes,
    //             generales
    //         });
    //     } catch (error) {
    //         res.status(500).json({
    //             status: "error",
    //             data: error,
    //         });
    //     }
    // };

//     getVotesGeneral = async (req, res) => {
//     try {
//         const { generales } = await this.service.getVotesGeneral(); // destructuring

//         res.status(200).json(generales);

//     } catch (error) {
//         res.status(500).json({
//             status: "error",
//             data: error,
//         });
//     }
// };

getVotesGeneral = async (req, res) => {
    try {
        const generales = await this.service.getVotesGeneral();

        // generales YA es: { generales: {...} }
        res.status(200).json(generales);

    } catch (error) {
        res.status(500).json({
            status: "error",
            data: error,
        });
    }
};

    // getVotesByZone = async (req, res) => {
    //     const votes = await this.service.getVotesByZone();
    //     try {
    //         res.status(200).json({
    //             status: "Success",
    //             message: "Ok.",
    //             data: votes,
    //         });
    //     } catch (error) {
    //         res.status(500).json({
    //             status: "error",
    //             data: error,
    //         });
    //     }
    // };

    getVotesByZone = async (req, res) => {
        const { identifier } = req.params; // /votes/zona1
        console.log("Distrito: ", identifier)

        const votesByZone = await this.service.getVotesByZone(identifier);

        try {
            res.status(200).json(
                votesByZone,
            );
        } catch (error) {
            res.status(500).json({
                status: "error",
                data: error,
            });
        }
    };

    getVotesPercentage = async (req, res) => {
    try {
        const percentages = await this.service.getVotesPercentage();
        res.status(200).json(percentages);
    } catch (error) {
        res.status(500).json({ error });
    }
    };

    postVotes = async (req, res) => {
        const vote = req.body
        const newVote = await this.service.postVotes(vote);
        try {
            // res.status(200).json({
            //     status: "Success",
            //     message: "voto cargado",
            //     data: newVote,
            // });
            res.status(200).json({
                message: "voto cargado",
            });
        } catch (error) {
            res.status(500).json({
                status: "error",
                data: error,
            });
        }
    };

    deleteVotes = async (req, res) => {
        const { identifier } = req.params;
        const removedVote = await this.service.deleteVotes(identifier);
        try {
            res.status(200).json({
                status: "Success",
                message: removedVote,
            });
        } catch (error) {
            res.status(500).json({
                status: "Error",
                data: error,
            });
        }
    };

}

export default VotesController;
