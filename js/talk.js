// What the men say. Hindustani lines carry their meaning after them; the English ones use words the Fourteenth Army picked up in India.
const HI = {
  form: { arrow: ['“Teer!” Arrowhead!'], line: ['“Line bana lo!” Make a line!'], file: ['“Do qatar!” Two files!'] },
  kill: ['“Shabash, sahib!” Well done!', '“Ek aur gaya!” Another one down!', '“Kya nishana hai, sahib!” What a shot!', '“Gir gaya!” He’s down!', '“Pukka nishana!” Dead on!'],
  multi: ['“Arre wah, sahib!” Leave some for us!', '“Kamaal hai!” Will you look at that!'],
  near: ['“Neeche raho, sahib!” Stay down!', '“Sir neeche!” Heads down!', '“Goli aa rahi hai!” Rounds coming in!'],
  hurt: ['“Sahib ko lagi hai!” Sahib is hit!', '“Aad lo, sahib, jaldi!” Take cover, quick!'],
  reload: ['“Bhar lo, sahib. Main dekhta hoon.” Load up. I’m watching.', '“Jaldi, sahib, jaldi!” Quick, quick!'],
  wave: ['“Dushman aa raha hai!” Here they come!', '“Khabardar! Samne dekho!” Look out, to the front!', '“Aane do unko.” Let them come.'],
  clear: ['“Bhaag gaye!” They’ve run for it!', '“Sab theek, sahib?” All well?', '“Bas. Ab thodi chai mil jaye.” Enough. Now for some tea.'],
  nade: ['“Grenade! Hato, hato!” Get back!', '“Bomb! Neeche!” Down!'], down: ['“{n} ko goli lagi!” {n} is hit!', '“{n} gir gaya!” {n} is down!'],
  bunker: ['“Ud gaya!” Blown to bits!', '“Khatam!” Finished!'], ack: ['“Ji, sahib!”', '“Theek hai, sahib!” Right, sahib!', '“Abhi jaate hain!” Going now!'],
  idle: ['“Bhookh lagi hai, sahib.” I’m hungry. Rum would also do.', '“Ghar ki yaad aati hai.” I keep thinking of home.', '“Chup! Kuch suna?” Quiet! Did you hear that?', '“Arre yaar, yeh keechad!” This mud, my friend!']
};
const EN = {
  form: { arrow: ['Arrowhead! Spread out!'], line: ['Extended line! Look lively!'], file: ['File, either side! Keep your distance!'] },
  kill: ['Got the blighter, sir!', 'Pukka shot, sir!', 'Bang on, sir!', 'He’s had his chips!', 'That’s him seen to.'],
  multi: ['Blimey, sir, leave some for us!', 'Cor! Where’d you learn that, sir?'],
  near: ['Keep your loaf down, sir!', 'Cor, that was close!', 'They’ve got our number. Heads down!'],
  hurt: ['Officer’s copped one!', 'Get in cover, sir! Jildi!'], reload: ['Load up, sir, I’ve got you.', 'Fresh mag, sir! Jildi!'],
  wave: ['Stand to! Here they come!', 'Take a dekko at that lot!', 'Look lively, lads. Company.'], clear: ['That’s seen them off.', 'Anybody got a brew on?', 'I’d swap my bundook for a mug of char.'],
  nade: ['Grenade! Shift yourselves!', 'Bomb! Get down!'], down: ['{n}’s copped one! Stretcher!', '{n}’s hit! Give us a hand!'], bunker: ['That’s put their lights out!', 'Lovely job!'],
  ack: ['Right you are, sir!', 'Pukka, sir!', 'You heard him. Shift!'], idle: ['This rain’s sending me doolally.', 'Some base wallah’s asleep in a dry bed, you know.', 'Roll on Blighty.', 'No cushy jobs on this hill, are there?', 'Bully and biscuits again. Lovely.']
};
const own = { gurkha: { charge: ['“Ayo Gorkhali!” The Gurkhas are here!', '“Jai Mahakali!”'], idle: [...HI.idle, '“Kaphar hunu bhanda marnu ramro.” Better to die than be a coward. My father says it, sahib. He is a farmer.'] }, assam: { charge: ['“Maro! Maro!” At them!', '“Chalo, jawano!” Come on, lads!'], idle: [...HI.idle, 'Badluram is dead, sahib, but his ration still comes up.'] }, dogra: { charge: ['“Jwala Mata ki Jai!”'] }, norfolk: { charge: ['Up and at ’em!'] }, dorset: { charge: ['Up and at ’em!', 'Come on, you Dorsets!'] } };
export const TALK = { norfolk: { ...EN, ...own.norfolk }, assam: { ...HI, ...own.assam }, dogra: { ...HI, ...own.dogra }, gurkha: { ...HI, ...own.gurkha }, dorset: { ...EN, ...own.dorset } };
export const ORDERS = {
  hi: { Follow: [['Mere peeche aao!', 'Follow me!'], ['Chalo, chalo! Mere saath!', 'Come on, with me!'], ['Jaldi karo, idhar aao!', 'Hurry up, over here!']], Go: [['Wahan jao!', 'Over there!'], ['Aage badho!', 'Move up!'], ['Udhar aad lo!', 'Take cover over there!']], Fire: [['Us par fire karo!', 'Fire on that!'], ['Goli chalao!', 'Open fire!'], ['Uda do usko!', 'Blow it to bits!']], Charge: [['Hamla karo!', 'Charge!'], ['Toot pado!', 'Fall on them!']] },
  en: { Follow: [['Follow me, lads!'], ['With me! Jildi!'], ['On me. Look lively!']], Go: [['Over there, take cover!'], ['Shift yourselves, over there!'], ['Get across there, jildi!']], Fire: [['Rapid fire, on that!'], ['Give that lot what for!'], ['Put some rounds into that!']], Charge: [['At them! Go!'], ['Up and at ’em, Dorsets!']] }
};
