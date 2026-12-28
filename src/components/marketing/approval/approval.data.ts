import type { ApprovalPost } from "./approval.types";

import winterGarden from "../../../assets/GrünWerk Gartenpflege_ Wintertipps für den Garten.png";
import winterTips from "../../../assets/Wintergarten_ 3 Pflegetipps von GrünWerk.png";
import springPlanning from "../../../assets/Gartenfrühling planen mit GrünWerk.png";
import moreTime from "../../../assets/Mehr Zeit genießen mit GrünWerk Gartenpflege.png";

export const approvalPosts: ApprovalPost[] = [
    {
        id: "gruenwerk-2027-01-06",
        date: "2027-01-06",
        title: "Auch im Winter braucht der Garten Aufmerksamkeit",
        text:
            "Auch im Winter braucht Ihr Garten etwas Aufmerksamkeit. Mit der richtigen Pflege kommt er gut durch die kalte Jahreszeit.\n\nSie möchten Ihren Garten gut durch den Winter bringen? Schreiben Sie uns!",
        image: winterGarden,
        platforms: ["facebook", "instagram"],
        status: "pending",
        approvalHistory: [],
    },
    {
        id: "gruenwerk-2027-01-13",
        date: "2027-01-13",
        title: "3 Tipps für einen gepflegten Garten im Winter",
        text:
            "Auch im Winter gibt es im Garten einiges zu beachten:\n\n1. Immergrüne Pflanzen regelmäßig kontrollieren.\n2. Wege und Zugänge freihalten.\n3. Die ersten Arbeiten für den Frühling planen.\n\nSpeichern Sie diese Tipps für später!",
        image: winterTips,
        platforms: ["facebook", "instagram"],
        status: "pending",
        approvalHistory: [],
    },
    {
        id: "gruenwerk-2027-01-20",
        date: "2027-01-20",
        title: "Jetzt den Garten für den Frühling planen",
        text:
            "Der Frühling kommt schneller, als man denkt!\n\nJetzt ist ein guter Zeitpunkt, Hecken, Rasenflächen und Beete zu überprüfen und die Gartenpflege rechtzeitig zu planen.\n\nPlanen Sie jetzt Ihre Gartenpflege!",
        image: springPlanning,
        platforms: ["facebook", "instagram"],
        status: "pending",
        approvalHistory: [],
    },
    {
        id: "gruenwerk-2027-01-27",
        date: "2027-01-27",
        title: "Mehr Zeit genießen. Wir kümmern uns um Ihren Garten!",
        text:
            "Ein gepflegter Garten. Ohne Stress. Mit GrünWerk.\n\nGenießen Sie Ihre freie Zeit, während wir uns um die Gartenpflege kümmern.\n\nSchreiben Sie uns!",
        image: moreTime,
        platforms: ["facebook", "instagram"],
        status: "pending",
        approvalHistory: [],
    },
];
