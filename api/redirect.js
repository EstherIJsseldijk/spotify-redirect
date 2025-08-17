export default function handler(req, res) {
    const url = req.url;

    const targetSpotifyPath = "/playlist/2SCBvyTBBzOGCx7AD9leNa";
    const targetQuery = "si=i0IIMYg0QWWPhLTQRPX6iw&pi=yojrozu2RK2Mw&pt=e1c3ea11cadf110684cfe289297127f0";

    if (url.startsWith(targetSpotifyPath) && url.includes(targetQuery)) {
        res.writeHead(301, { Location: "https://forms.cloud.microsoft/r/fQ3TasHNif" });
        res.end();
    } else {
        res.status(404).send("Pagina niet gevonden");
    }
}
