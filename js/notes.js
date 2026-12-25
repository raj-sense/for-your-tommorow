// Papers to find on the battlefield. Every entry is a documented fact, reworded, with where it comes from.
import { KARONG as K, JOTSOMA as J, BRIDGE as B } from './roads.js';
const WD = 'Diary of a staff captain, 5th Brigade, Worcestershire Regiment website';
const KM = 'Kohima Museum, York', WK = 'Battle of Kohima, Wikipedia', WT = 'Battle of the Tennis Court, Wikipedia', WI = 'Battle of Imphal, Wikipedia';
const PD = 'ParaData, Airborne Assault Museum', WS = 'Battle of Shangshak, Wikipedia', HJ = 'Hermes Journal, Sangshak 80';
const cx = z => 9 * Math.sin(z / 27), rd = z => 10 * Math.sin(z / 46);
const LY = 'Letters of Eric Lambert, published by Robert Lyman', KE = 'Kohima Educational Trust, the Nagas in the Second World War';
export const NOTES = {
  pulebadze: [
    { at: [-46.6, 79.4], t: 'Scouts without a uniform', b: 'Virialie of Khonoma raised a band of scouts from his own village. They worked across the Japvo and Pulebadze range, behind and among the Japanese, and brought back what they saw.', s: LY },
    { at: [-52.6, 35.4], t: 'Out of breath', b: 'Lieutenant Sam Hornor of the Norfolks described the climb: heat, height and slopes that never ended. The Naga porters had the heavier loads, and could not make out why the soldiers were panting.', s: KM },
    { at: [-20.6, 13.4], t: 'Off Jail Hill in the dark', b: 'On 6 April, as the ridge was being cut off, Nagas led 80 walking wounded and 100 non-combatants away from Jail Hill by paths the Japanese did not know.', s: KE },
    { at: [44.6, 6], t: 'Pulled both ways', b: 'The Japanese held women and children hostage in some villages to make the men guide them. Some Nagas, A. Z. Phizo among them, backed the Japanese in the hope of independence. Most helped the Allies, and their villages were shelled and bombed by both.', s: KE + '. ' + LY }],
  sangshak: [
    { at: [-29, 6], t: 'The officer’s map', b: 'By the morning of 23 March, 89 Japanese lay dead in front of the line. One was an officer carrying maps and orders that covered two whole divisions. Brigadier Hope-Thomson had copies taken through the enemy to Imphal.', s: PD + ' and ' + WS },
    { at: [-9, -19], t: 'Half a bottle', b: 'The drinking water was outside the line and under fire. The ration was one bottle a man each day, then half a bottle by 25 March. Men set out their mess tins to catch the rain.', s: HJ + ' and ' + PD },
    { at: [-1, -50], t: 'Lieutenant Cowell', b: 'In the dark on 25 March Alan Cowell cleared snipers out of this church with grenades, set light to the thatch and carried out a dying captain. He received the Military Cross, and Havildar Mohammed Ali the Military Medal.', s: PD },
    { at: [16, 6], t: 'The doctor who offered to stay', b: 'Lieutenant-Colonel Davis of the field ambulance volunteered to remain with the men who could not be moved. The brigadier refused and sent men from every unit to help carry the wounded out.', s: PD }],
  jessami: [
    { at: [-4, -15], t: 'Voices in the dark', b: 'After nightfall Japanese and Indian National Army soldiers called to the trenches in English and Hindustani. They had captured papers and used the men’s own names. Nobody at Jessami is recorded as going over.', s: KM },
    { at: [6, 13], t: 'Burnt hands', b: 'The Brens fired so long that their barrels had to be wrenched off and changed while red hot. Men did it knowing it would burn them.', s: KM },
    { at: [-26, 33], t: 'Strafed by their own side', b: 'The two groups that marched the 78 miles back were attacked by RAF aircraft just short of Kohima. The pilots took them for Japanese.', s: KM }],
  water: [
    { at: [5, 71.4], t: 'One pint', b: 'With the main supply in enemy hands, each man had about one pint of water a day for drinking, washing and everything else.', s: WT },
    { at: [-4, 20], t: 'Waiting to be seen', b: 'There was no safe rear at Kohima. Men already wounded were often hit again while they waited for treatment.', s: WK },
    { at: [9, -50], t: 'The odds', b: 'The garrison was about 2,500 people, some 1,000 of them non-combatants. The division marching on them had between 15,000 and 20,000 men.', s: WK }],
  court: [
    { at: [-24, -3.4], t: 'Rubber shoes', b: 'On the night of 12 April the attackers crossed the court in plimsolls so the West Kents would not hear them. Lieutenant Tom Hogg emptied a 25-round magazine at the man who reached him.', s: WT },
    { at: [-20.6, 13], t: 'Lance Corporal Harman', b: 'Further along the ridge John Harman of the Royal West Kents attacked two machine-gun posts alone, on two nights running. He was killed coming back from the second and was awarded the Victoria Cross.', s: WK },
    { at: [-4, -5], t: 'Dangerously low', b: 'Dakota crews flew far lower than was safe to drop onto a ridge this narrow. Some of the ammunition and water still landed with the Japanese.', s: WK }],
  nungshigum: [
    { at: [cx(68) + 2, 68], t: 'The bridge in the air', b: 'By the end of the battle aircraft had brought in 19,000 tons of supplies and 12,000 men. They took out 13,000 casualties and 43,000 non-combatants, and delivered 40 million cigarettes.', s: WI },
    { at: [cx(20) - 2, 20], t: 'Genghis Khan rations', b: 'General Mutaguchi planned to feed his army on cattle driven along with it. Most of the animals starved on the way, and the meat went bad before it reached the troops.', s: WI },
    { at: [cx(-10) + 2, -10], t: 'Every officer', b: 'Every officer of the Carabiniers’ squadron and of the attacking Dogras was killed or wounded on this hill on 13 April.', s: WI }],
  bungalow: [
    { at: [-30, 8], t: 'Those who held it first', b: 'The first men on this ground were British and Gurkha troops from a reinforcement depot. After them came the Royal West Kents, the 1/1st Punjab, who lost 120 men in four days, and the Royal Berkshires.', s: WT },
    { at: [-9, 5], t: 'Twenty yards', b: 'Sergeant Waterhouse put his 75 mm gun into the bunkers from no more than 20 yards. Guns, bombs and infantry had been failing here for a month.', s: WT },
    { at: [21, 3], t: 'Three weeks of food', b: 'The Japanese set out with food for three weeks. They captured a rice store in Naga Village, but it was bombed. The supply columns that got through carried mostly ammunition.', s: WK }],
  twenty: [
    { at: [-47, 5.6], t: 'Ten seconds, then four', b: 'The Dorsets tried pushing charges with ten-second fuses into the bunkers. Some were thrown back out at them, so the fuses were cut to four seconds.', s: 'War History Online' },
    { at: [-24, 5.2], t: 'Thirty-nine days', b: 'The 2nd Dorsets fought for this one patch of ground for thirty-nine days and lost seventy-five men killed. With the tank it was finished in about eighty minutes.', s: 'Aspects of History' },
    { at: [-8, -9], t: 'On film', b: 'Army cameramen filmed the fighting here. In one shot a man with a revolver and a cigarette waits for a bunker to blow, glances at the camera, and walks off.', s: 'Imperial War Museums, Recapture of Kohima' }],
  ambulance: [
    { at: J.pt(35, 2.6), t: 'Carried down', b: 'On 18 April non-combatants carried 140 men off the ridge on stretchers. Those who could walk made their own way down the steep slope to the road.', s: KM },
    { at: J.pt(70, -2.8), t: 'Eleven o’clock', b: 'At about 11.00 shells landed among the men who had just got away, and many of the walking wounded were killed. Four tanks then knocked out the Japanese gun, and the evacuation went on.', s: KM },
    { at: J.pt(852, 2.8), t: 'Mostly in jeeps', b: 'A staff captain on this road wrote that the wounded who came in before dark arrived mostly in jeeps. The ambulances were kept for the few serious cases.', s: WD }],
  ningthoukhong: [
    { at: [-12, -27], t: 'A clerk’s mistake', b: 'Ganju Lama was born Gyamtso Shangderpa in Sikkim, and was not an ethnic Gurkha. A clerk wrote his name down as Ganju when he enlisted, and it stayed.', s: 'Burma Star Memorial Fund and overlord-wot.blogspot.com' },
    { at: [16, -27.5], t: 'Holding the legs down', b: 'Later that day Sergeant Espey’s crew fired their two-pounder from the roof of a Gurkha dugout while he held its legs. They knocked out one of two light tanks.', s: '57th and 67th Anti-Tank Regiments website' },
    { at: [-7.6, 27], t: 'Two hundred yards', b: 'Two companies with five tanks overran the forward platoons of the 2/5th Royal Gurkhas and pushed them back about 200 yards before the line held.', s: '57th and 67th Anti-Tank Regiments website' }],
  karong: [
    { at: K.pt(60, -3.1), t: 'Milestone 76', b: 'At about four in the afternoon of 18 June the leading tanks halted at Milestone 76. The bridge ahead had been blown. The brigade spent the night in a ring round its vehicles.', s: WD },
    { at: K.pt(327, 2.9), t: 'Six degrees', b: 'A field gun captured near Maram turned out to have a traverse of only six degrees. Its crew could aim at one short stretch of road and very little else.', s: WD },
    { at: K.pt(B.s + 19, -2.4), t: 'Sixty lorries of beer', b: 'On 22 June, with the road just open, it was cleared so that sixty eight-ton lorries could go through to Imphal. They were carrying beer and canteen stores.', s: WD }],
  milestone: [
    { at: [rd(62) + 3.2, 62], t: 'Flying through the monsoon', b: 'In the worst four months of the rains the RAF’s Third Tactical Air Force flew 24,000 sorties, nearly six times the record of the year before.', s: WI },
    { at: [rd(16) - 3.2, 16], t: 'What killed them', b: 'Most Japanese losses came from hunger, disease and exhaustion. At Tamu, at the end of July, Allied troops found 550 bodies that nobody had been left to bury.', s: WI },
    { at: [rd(-18) + 3, -18], t: 'What it cost', b: 'Kohima cost the British and Indian side 4,064 killed, missing and wounded, and the Japanese at least 5,764 in battle. Around Imphal the Allies lost 12,603 and the Japanese 54,879.', s: WK + ' and ' + WI }]
};
// Strengths shown before each chapter: ours, theirs
export const FORCE = {
  pulebadze: ['Two men of the Norfolks and four scouts of Khonoma, ahead of a brigade', 'Patrols and bunkers of the 31st Division, facing the wrong way'],
  sangshak: ['The 50th Indian Parachute Brigade, short of water, wire and grenades', 'The Japanese 58th Regiment, joined by fresh troops of the 60th'],
  tigers: ['Ten Hurricanes, flown by Indian pilots', 'Japanese infantry and transport moving on Imphal'],
  ambulance: ['Some 600 wounded to bring out, with the 1/1st Punjab and tanks holding the road', 'Snipers and guns of the 31st Division, still on the heights'], ningthoukhong: ['Two Gurkha battalions and a pair of two-pounders', 'About two companies, with five or six tanks'], karong: ['The armoured column of the 2nd Division, coming south', 'Rearguards covering the retreat'],
  jessami: ['About 280 men of the 1st Assam Regiment', 'The main thrust of the Japanese 138th Regiment'], water: ['A garrison of about 2,500, some 1,000 of them non-combatants', 'The 31st Division, 15,000 to 20,000 men'], court: ['A garrison of about 2,500, some 1,000 of them non-combatants', 'The 31st Division, 15,000 to 20,000 men'],
  nungshigum: ['About 120,000 on the whole Imphal front', 'About 85,000 on the whole Imphal front'], twenty: ['One Lee tank, and two platoons of the 2nd Dorsets', 'What was left of the 58th Regiment, dug in under the bank'], bungalow: ['By the end, two divisions and two extra brigades', 'What was left of the 31st Division, short of food and shells'], milestone: ['IV Corps from the south, XXXIII Corps from the north', 'Rearguards of an army in retreat']
};
// The fallen from earlier fighting: x, z, kit
export const FALLEN = {
  pulebadze: [],
  sangshak: [[-46, 18, 'japan'], [-49, 4, 'japan'], [-45, -9, 'japan'], [-52, 26, 'japan'], [-9, -31, 'gurkha'], [2, -33, 'gurkha'], [-12, -34, 'japan'], [7, -57, 'japan'], [-10, -60, 'japan']],
  ningthoukhong: [[-9, -8, 'japan'], [6, 2, 'japan'], [15, -9, 'japan'], [2, 30, 'gurkha'], [-14, 34, 'gurkha']], jessami: [[4, -33, 'japan'], [-9, -31, 'japan'], [-2, -37, 'japan'], [13, -28, 'japan'], [27, -14, 'japan']], court: [[-7, 5, 'japan'], [-3, -7, 'japan'], [2, 9, 'japan'], [5, -3, 'japan'], [-9, -10, 'japan'], [-10, 11, 'assam'], [-1, 2, 'japan']],
  nungshigum: [[cx(46) + 3, 46, 'dogra'], [cx(12) - 3, 12, 'japan'], [cx(-2) + 3, -2, 'japan'], [cx(-36), -36, 'japan']], twenty: [[-8, -11, 'dorset'], [-2, 10, 'japan'], [6, -12, 'japan'], [16, 5, 'japan'], [22, -6, 'japan'], [-22, 9, 'dorset']], bungalow: [[-8, -8, 'dorset'], [-2, 9, 'japan'], [5, -11, 'japan'], [16, 5, 'japan'], [22, -6, 'japan'], [-10, 9, 'dorset']],
  milestone: [[rd(48) - 5, 48, 'japan'], [rd(30) + 5.4, 30, 'japan'], [rd(4) - 5, 4, 'japan']], water: []
};
