# For Your Tomorrow

A first-person shooter about the battles of Kohima and Imphal, 1944. It runs in a browser.

Play: https://raj-sense.github.io/for-your-tommorow/

You play an Allied officer who gives orders to a platoon. There are twelve chapters, on foot, at the wheel, in a Lee tank and in a Hurricane, and an endless battle on the Kohima ridge. The officers named in each chain of command are real. The one you play is invented. The history page in the game lists the sources and says what is made up.

Made for a laptop keyboard and trackpad, in a current version of Chrome, Edge or Safari.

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
- The other briefings: computer voice made with Qwen3-TTS, from a Kokoro voice (both Apache 2.0)
- Rendering: three.js (MIT)
- Lettering: Saira and Saira Extra Condensed (SIL Open Font License)
