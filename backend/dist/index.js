import { WebSocketServer, WebSocket } from "ws";
const wss = new WebSocketServer({ port: 8080 });
let userCount = 0;
let allSockets = [];
wss.on("connection", (socket) => {
    userCount = userCount + 1;
    console.log("use connected #" + userCount);
    socket.on("message", (message) => {
        //@ts-ignore
        const parseMessage = JSON.parse(message.toString());
        if (parseMessage.type === "join") {
            console.log("user joined room " + parseMessage.payload.roomId);
            allSockets.push({
                socket,
                room: parseMessage.payload.roomId,
            });
        }
        if (parseMessage.type === "chat") {
            //
            //or
            let currentUserRoom = null;
            for (let i = 0; i < allSockets.length; i++) {
                //@ts-ignore
                if (allSockets[i].socket === socket) {
                    currentUserRoom = allSockets[i]?.room;
                }
            }
            for (let i = 0; i < allSockets.length; i++) {
                if (allSockets[i]?.room == currentUserRoom) {
                    allSockets[i]?.socket.send(parseMessage.payload.message);
                }
            }
        }
    });
    // socket.on("disconnect", () => {
    //   allSockets = allSockets.filter((x) => x != socket);
    // });
});
//# sourceMappingURL=index.js.map