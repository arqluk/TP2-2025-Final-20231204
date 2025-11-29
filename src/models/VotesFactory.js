import VotesMemModel from "./DAO/votes.mem.model.js";
import VotesFsModel from "./DAO/votes.fs.model.js";

class VotesFactory {
    static get(persistence) {
        switch (persistence) {
            case "MEM":
                console.log("Persistiendo en la memoria del servidor.");
                return new VotesMemModel();
            case "FS":
                console.log("Persistiendo en File System.");
                return new VotesFsModel();
            default:
                console.log("Persistiendo en la memoria default.");
                return new VotesMemModel();
        }
    }
}

export default VotesFactory;