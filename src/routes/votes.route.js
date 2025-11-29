import express from "express";
import VotesController from "../controllers/votes.controller.js";
import validationMiddleware from "../middleware/validation.middleware.js";

class VotesRoutes {
    constructor() {
        this.router = express.Router();
        this.controller = new VotesController();
    }

    start() {
        this.router.get("/votes/all", this.controller.getAllVotes);

        this.router.get("/votes/general", this.controller.getVotesGeneral);

        this.router.get("/votes/percent", this.controller.getVotesPercentage);

        this.router.get("/votes/:identifier", this.controller.getVotesByZone);

        this.router.post("/votes", validationMiddleware.validateDistrict, validationMiddleware.validateCandidate, this.controller.postVotes);
        // this.router.post("/votes", this.controller.postVotes);

        this.router.delete("/votes/delete/:identifier", this.controller.deleteVotes);

        return this.router;
    }
}

export default VotesRoutes;