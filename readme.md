
## Library setup instruction

### Here are the source files, suno-js.zip contains the actual library code, suno-cli.zip contains code with some simple examples of the library usage

### How to use:
- ⁠Unzip "suno-js.zip"
- ⁠Open CMD at the unzipped folder
- ⁠Run "npm install" to install dependencies
- ⁠Run "npm run build" to build the library
- ⁠Run "npm link" to locally link the library to be able to access it from other projects. (You will need to run "npm link suno-js" within your projects that want to use the library, or just drag/drop the "lib" folder and rename it to suno-js etc.)

### For the small test cli script:
- ⁠Unzip "suno-cli.zip"
- ⁠Open CMD at the unzipped folder
- ⁠Run "npm install" to install dependencies
- ⁠Run "npm link suno-js" to link to the library
- ⁠Create a ".env" file, add a line: "SUNO_TOKEN=<__client cookie extracted from browser>"
- ⁠Run "npm run start"

The example script should then start, first it will create an authenticated session instance (or log any errors). After that it will start a song generation task and wait for it to complete, once complete it will log out the MP3 download url. (It will occasionally log "SUNO REFRESHED SESSION TOKEN!" as it detects the 1m tokens expire and then renewed it)

***NOTE: I just did a quick update of the files to better support Typescript typing, let me know if there is an issue after following the guide to run the example suno-cli script***

`
I'm using Node v18.20.2, so you might have to use Node versions >=v18.x.x
I just did a test following the instructions I gave above, with the files I attached, and it seems to work fine. Do you know how to find that "__client" cookie I mentioned above? You'd go to the Suno website, make sure you're logged in, then open dev-tools and go to (example from Chrome) "application > cookies > suno" then find the one with the name "__client", copy the value from it and there you have it. You then want to enter this into the ".env" file I told you to create in the guide, so the first line should be: "SUNO_TOKEN=<__client cookie value>"
`