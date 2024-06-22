import dotenv from "dotenv";
import type { Suno } from "Suno";
dotenv.config();

import SunoSDK, { errors } from "suno-js";

const VERSION = process.env.npm_package_version ?? "x.x";

(async () => {
  const SUNO_TOKEN = process.env.SUNO_TOKEN ?? ""; //"..."; // Extracted from the "__client" cookie in-browser

  // Create new Suno instance (should be wrapped with try/catch)
  let suno: SunoSDK;
  try {
    suno = await SunoSDK.authenticate(SUNO_TOKEN); // You can optionally pass a proxy uri as the last argument for proxy support

    // Listen for session invalidated event
    suno.emitter.once(SunoSDK.events.SESSION_INVALIDATED, (err) => {
      console.error("SUNO SESSION INVALIDATED, ERROR:", err);
    });

    // Listen for session invalidated event
    suno.emitter.on(SunoSDK.events.REFRESHED_SESSION_TOKEN, () => {
      console.info("SUNO REFRESHED SESSION TOKEN!");
    });
  } catch (err) {
    // Check if error is instanceof SessionError
    if (err instanceof errors.SessionError) {
      console.warn("Uh-oh, we got a session error!");
    } else console.warn("We got some other error");
    console.info(err);
    throw err;
  }

  // Start a new song generation task
  const taskResult = await suno.generateSong("my cool song prompt...");
  // Get the song id from the task result
  const taskSongId = taskResult.clips[0].id;

  // Store the task result
  let song: Suno.Clip | undefined;

  // Wait for the task to finish (just an example of how to implement it, there are many ways)
  while (true) {
    try {
      // Get song feed
      const feed = await suno.getFeed(taskSongId);
      console.info("Checking if song generation is complete...");

      // Get song/task status
      song = feed.find((song) => song.id === taskSongId);

      // Check status, break out of while loop if complete!
      if (song?.status === "complete") break;

      // Add some delay to not spam Suno's API
      // Add some delay to not spam Suno's API
      // Add some delay to not spam Suno's API
      await new Promise<void>((resolve) => {
        setTimeout(() => {
          resolve();
        }, 5000);
      });
    } catch (err) {
      // Check if feed error
      if (err instanceof errors.FeedError) {
        console.info("Feed error data:", err.data);

        // Await res!
        const text = await err.data;
        console.info(text);
      }
    }
  }

  // Do something with the song that is now complete
  // Example, log the audio file url!
  console.log("Here is the mp3 url:", song.audio_url);
})();

/*async function main() {
  //#region Welcome message
  console.log(`-= Suno CLI - v${VERSION}=-`);
  //#endregion

  // Suno token
  const token = process.env.SUNO_TOKEN ?? "";

  let suno: Suno;
  try {
    // Authenticate using extracted Suno session/client token
    // and connect to local proxy on port 8888 using username "user" and password "pass"
    suno = await Suno.authenticate(
      token,
      undefined
      //"http://user:pass@127.0.0.1:8888"
    );
    console.info("Suno auth result:", suno);
  } catch (err) {
    // Catch errors, like SunoSessionError and re-throw
    console.error(err);
    throw err;
  }

  // Generate song
  const generateResult = await suno.generateSong(
    "A song about a cat called Geir"
  );
  console.info("Suno generate result:", generateResult);

  // Get all songs
  const feed = await suno.getFeed();
  console.info("Suno feed:", feed);

  // Download song
  const song = feed[0];
  const audioUrl = song.audio_url;
  const downloadRes = await fetch(audioUrl);
  const songData = await downloadRes.arrayBuffer();
  console.log("Song data:", songData);
}
main();*/
