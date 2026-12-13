import { initBotId } from "botid/client/core";

// Vercel BotID (https://vercel.com/docs/botid). Runs in the browser before the page is interactive: it
// runs an invisible check and attaches its proof as headers to every request for the routes listed
// below. The route then calls checkBotId() to confirm the proof. A script that calls the route
// directly (curl, a loop) has no proof and is rejected. Any route that calls checkBotId() must be
// listed here, or real visitors are rejected too.
initBotId({
	protect: [{ path: "/api/email", method: "POST" }],
});
