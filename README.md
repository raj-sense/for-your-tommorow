# For Your Tomorrow

A free first-person shooter about the battles of Kohima and Imphal, 1944, the turning point of the Burma campaign in the Second World War. It runs in a browser, with nothing to download or install.

![A patrol climbing a jungle path in For Your Tomorrow](a/card.jpg)

Play: https://raj-sense.github.io/for-your-tommorow/

You play an Allied officer who gives orders to a platoon. There are thirteen chapters, on foot, at the wheel, in a Lee tank and in a Hurricane, and an endless battle on the Kohima ridge. The officers named in each chain of command are real. The one you play is invented. After each chapter a map shows the way you went, what really happened on that ground and what was made up. The history page in the game lists the sources.

Made for a laptop keyboard and trackpad, in a current version of Chrome, Edge or Safari.

## What is in it

- Sangshak, Jessami, the tennis court, Nungshigum, Ningthoukhong, the Karong bridge and Milestone 109
- A patrol with Naga scouts from Khonoma under Mount Pulebadze
- The Assam Regiment, Gurkhas, Dogras, the Dorsets, the Norfolks and No. 1 Squadron, Indian Air Force
- Jeeps, lorries, a Bren carrier, a Lee tank and a Hurricane
- Written in plain JavaScript with three.js and WebGL, with no build step

The public page counts, without names or addresses, how far people get in each chapter. It can be turned off in Settings.

## Run it yourself

    python3 -m http.server 8000

Then open http://localhost:8000. Everything the game needs is in this folder, so it also works offline.

## Credits

- Soldiers and their movement: adapted from Microsoft Rocketbox (MIT)
- Ground and bark: ambientCG (CC0), Babylon.js asset library (CC BY 4.0)
- Shell-stripped trees: EZ-Tree by Daniel Greenheck (MIT). The living trees, uniforms, weapons and vehicles were made for the game
- Rocks: Terrain3D demo project (MIT)
- Sound: Free Firearm Sound Library (CC0), Restrained Freedom by sakkaku (CC BY 4.0), CC0 recordings from OpenGameArt
- Spoken lines in battle and the opening briefing: computer voices made with [ElevenLabs](https://elevenlabs.io), free plan, so not for commercial use
- The other briefings, and the lines in The hill men: computer voices made with Qwen3-TTS, from Kokoro voices (both Apache 2.0)
- Rendering: three.js (MIT)
- Lettering: Saira and Saira Extra Condensed (SIL Open Font License)
