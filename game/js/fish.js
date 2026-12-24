// 물고기 도감: 종마다의 크기, 사는 곳, 나오는 때. 물속에 비치는 모습도 여기서 점 하나하나를 계산해 그린다.
//
// at      사는 장소 (없으면 호수만)
// when    나오는 때: dawn(새벽) day(낮) dusk(노을) night(밤), 숫자가 클수록 자주
// sky     날씨에 따른 배수 (없으면 1)
// depth   사는 곳 0(얕은 물가) ~ 1(깊은 가운데)
// size    몸길이 cm [작은 것, 큰 것]
// px      몸집 (수면 아래로 비칠 때의 길이는 topLength 가 정한다)
// power   당기는 힘 (0.5 약함 ~ 1.6 아주 셈)
// star    드문 정도 1~4
// hidden  히든 물고기: 처음 잡기 전에는 그림자만 보인다
// leap    폭포를 거슬러 뛰어오르는 물고기
// glow    은은하게 빛나는 색

export const SPECIES = [
  { id: 'songsari', name: '송사리', size: [2.5, 4.5], px: 11, depth: [0.05, 0.3], when: { dawn: 2.5, day: 4, dusk: 2, night: 0.3 }, power: 0.35, star: 1,
    shape: { h: .19, tail: 'soft', scale: .021, top: [.024,.046,.056,.064,.067,.064,.054,.042,.038], bot: [.01,.038,.071,.1,.105,.082,.055,.039,.038], fins: [[-1,.79,.87,.061,.065,.033,.04],[1,.55,.86,.069,.064,.041,.032],[1,.42,.51,.034,.031,.01,.05]] }, col: { back: '#8f8460', side: '#ddd4b2', belly: '#f7f2e0', fin: '#dcd5ba', mark: '#59513a' }, mark: 'line' },
  { id: 'pirami', name: '피라미', at: ['lake', 'valley'], size: [8, 16], px: 17, depth: [0.08, 0.4], when: { dawn: 3, day: 5, dusk: 3, night: 0.5 }, power: 0.45, star: 1,
    shape: { h: 0.2, front: 0.75, tail: 'fork', scale: 0.028, top: [.012,.034,.058,.08,.09,.082,.062,.042,.036], bot: [.01,.028,.052,.075,.085,.078,.055,.038,.034], fins: [[-1,.46,.6,.1,.08,.03,.06],[1,.62,.86,.1,.08,.035,.05],[1,.44,.53,.06,.05,.02,.05]] }, col: { back: '#5b7f86', side: '#b9d3cf', belly: '#eef4ea', fin: '#e6a27a', mark: '#6fb7b0' }, mark: 'bars' },
  { id: 'chambung', name: '참붕어', size: [5, 11], px: 15, depth: [0.1, 0.45], when: { dawn: 2, day: 3, dusk: 2, night: 0.6 }, power: 0.4, star: 1,
    shape: { h: .22, tail: 'fork', scale: .025, top: [.01,.043,.071,.094,.1,.088,.065,.049,.046], bot: [.012,.046,.071,.091,.095,.084,.063,.046,.042], fins: [[-1,.46,.58,.099,.091,.041,.049],[1,.69,.79,.063,.057,.029,.036],[1,.46,.55,.056,.037,.009,.05]] }, col: { back: '#676b52', side: '#b9b99a', belly: '#f0ecda', fin: '#c9c6a6', mark: '#2c3236' }, mark: 'line' },
  { id: 'gaksi', name: '각시붕어', size: [3, 6.5], px: 13, depth: [0.08, 0.4], when: { dawn: 1.4, day: 3, dusk: 1, night: 0 }, power: 0.35, star: 2,
    shape: { h: .35, tail: 'fork', scale: .028, top: [.011,.062,.11,.156,.171,.151,.106,.066,.058], bot: [.016,.054,.094,.134,.15,.133,.092,.056,.05], fins: [[-1,.46,.76,.081,.085,.043,.042],[1,.57,.81,.071,.076,.033,.04],[1,.42,.51,.056,.038,.01,.05]] }, col: { back: '#7c8d88', side: '#d9cfd0', belly: '#f9dcd2', fin: '#f0a850', mark: '#1d86c4' }, mark: 'tail' },
  { id: 'napjaru', name: '납자루', size: [5, 11], px: 15, depth: [0.12, 0.45], when: { dawn: 1.4, day: 2.6, dusk: 1.2, night: 0.1 }, power: 0.4, star: 2,
    shape: { h: .29, tail: 'fork', scale: .023, top: [.01,.052,.09,.127,.139,.124,.091,.062,.054], bot: [.016,.05,.082,.114,.123,.108,.077,.052,.046], fins: [[-1,.44,.72,.085,.089,.044,.044],[1,.58,.8,.073,.074,.034,.042],[1,.42,.52,.057,.039,.01,.05]] }, col: { back: '#3f6c5c', side: '#93b8a4', belly: '#f3cfd0', fin: '#d8606e', mark: '#12b0a0' }, mark: 'tail' },
  { id: 'beodeul', name: '버들붕어', size: [4, 8], px: 14, depth: [0.05, 0.3], when: { dawn: 0.8, day: 2, dusk: 1.6, night: 0.2 }, power: 0.4, star: 2,
    shape: { h: .29, tail: 'veil', scale: .03, top: [.01,.052,.09,.125,.136,.13,.109,.085,.074], bot: [.011,.052,.088,.118,.128,.121,.102,.08,.07], fins: [[-1,.3,.88,.042,.08,.05,.073],[1,.34,.89,.039,.076,.049,.073],[1,.33,.42,.101,.053,.013,.05],[1,.3,.39,.008,.023,.033,.05]] }, col: { back: '#28505a', side: '#4a9a98', belly: '#6fa79c', fin: '#d8745a', mark: '#0f2328' }, mark: 'bars' },
  { id: 'binge', name: '빙어', size: [7, 14], px: 15, depth: [0.15, 0.6], when: { dawn: 1, day: 1, dusk: 1, night: 1 }, sky: { clear: 0.04, cloudy: 0.04, rain: 0, fog: 0.05, snow: 9 }, power: 0.4, star: 2,
    shape: { h: 0.16, front: 0.8, tail: 'fork', scale: 0, adipose: 1, top: [.01,.03,.048,.062,.066,.062,.05,.036,.03], bot: [.014,.032,.05,.064,.068,.06,.044,.033,.028], fins: [[-1,.46,.58,.09,.07,.02,.05],[1,.68,.86,.055,.05,.02,.04],[1,.48,.55,.05,.04,.01,.04]] }, col: { back: '#8fb0c9', side: '#d6e8f2', belly: '#ffffff', fin: '#c5dbe8', mark: '#a7d3ee' }, mark: 'line' },
  { id: 'bluegill', name: '블루길', size: [10, 24], px: 22, depth: [0.15, 0.55], when: { dawn: 2, day: 4, dusk: 2, night: 0.3 }, power: 0.6, star: 1,
    shape: { h: 0.44, front: 0.72, dorsal: 1.2, tail: 'soft', scale: 0.03, top: [.014,.085,.165,.225,.24,.212,.15,.085,.062], bot: [.014,.065,.125,.175,.192,.172,.12,.072,.056], fins: [[-1,.3,.62,.055,.075,.06,.03,1],[-1,.62,.87,.08,.125,.07,.08],[1,.6,.87,.06,.115,.065,.08],[1,.34,.44,.09,.08,.02,.05]] }, col: { back: '#4b6a45', side: '#7f9a58', belly: '#e59a3f', fin: '#5f7d63', mark: '#35563f' }, mark: 'bars' },
  { id: 'mikkuri', name: '미꾸라지', size: [9, 20], px: 20, depth: [0.3, 0.8], when: { dawn: 1.2, day: 0.4, dusk: 1.2, night: 2.4 }, sky: { rain: 2.5 }, power: 0.55, star: 1,
    shape: { h: .12, whisker: 1, tail: 'round', scale: 0, top: [.01,.031,.043,.051,.052,.05,.046,.043,.041], bot: [.013,.035,.048,.056,.057,.053,.046,.041,.038], fins: [[-1,.56,.64,.048,.047,.026,.028],[1,.74,.8,.035,.036,.019,.023],[1,.6,.69,.027,.022,.007,.05]] }, col: { back: '#6a5432', side: '#a88652', belly: '#ecd49a', fin: '#b8985a', mark: '#3a2f1c' }, mark: 'blotch' },
  { id: 'moraemuji', name: '모래무지', at: ['lake', 'valley'], size: [9, 22], px: 20, depth: [0.15, 0.5], when: { dawn: 1.4, day: 2.4, dusk: 1.2, night: 0.5 }, power: 0.5, star: 1,
    shape: { h: .14, tail: 'fork', scale: .019, top: [.01,.026,.051,.069,.067,.054,.042,.034,.033], bot: [.016,.039,.05,.058,.057,.047,.037,.031,.031], fins: [[-1,.36,.47,.1,.081,.031,.046],[1,.72,.78,.049,.043,.023,.027],[1,.41,.51,.039,.027,.006,.05]] }, col: { back: '#8f7446', side: '#cdb07a', belly: '#f6ead0', fin: '#dcc890', mark: '#4d3b22' }, mark: 'row' },
  { id: 'dongsari', name: '동사리', at: ['lake', 'valley'], size: [8, 17], px: 19, depth: [0.3, 0.8], when: { dawn: 0.8, day: 0.4, dusk: 1.4, night: 2.6 }, power: 0.6, star: 2,
    shape: { h: .19, mouth: 2, tail: 'round', scale: .02, top: [.01,.034,.055,.075,.08,.072,.061,.053,.05], bot: [.038,.061,.079,.09,.088,.076,.061,.05,.047], fins: [[-1,.4,.54,.054,.07,.029,.025],[-1,.59,.76,.06,.079,.033,.037],[1,.64,.77,.052,.066,.03,.03]] }, col: { back: '#6f5130', side: '#a67f4e', belly: '#ecd3a0', fin: '#b8925a', mark: '#2b1e10' }, mark: 'saddle' },
  { id: 'kkeokji', name: '꺽지', at: ['lake', 'valley'], size: [9, 24], px: 21, depth: [0.35, 0.85], when: { dawn: 1, day: 0.5, dusk: 1.8, night: 1.4 }, power: 0.75, star: 2,
    shape: { h: .3, mouth: 2, tail: 'round', scale: .013, top: [.01,.055,.098,.141,.15,.13,.095,.069,.066], bot: [.039,.069,.095,.118,.123,.11,.081,.061,.058], fins: [[-1,.3,.64,.054,.062,.049,.02,1],[-1,.63,.83,.08,.109,.043,.048],[1,.65,.8,.069,.097,.039,.044],[1,.35,.44,.024,.05,.063,.05]] }, col: { back: '#4a4028', side: '#7d6a3c', belly: '#cdb87e', fin: '#a08a56', mark: '#1f1a10' }, mark: 'bars' },
  { id: 'euneo', name: '은어', at: ['lake', 'valley'], size: [14, 28], px: 25, depth: [0.1, 0.45], when: { dawn: 5, day: 0.7, dusk: 1, night: 0 }, power: 0.7, star: 2,
    shape: { h: 0.2, front: 0.8, tail: 'fork', scale: 0.02, adipose: 1, top: [.012,.04,.064,.082,.087,.08,.064,.043,.036], bot: [.012,.034,.058,.08,.087,.078,.055,.04,.034], fins: [[-1,.42,.58,.135,.11,.04,.05],[1,.66,.88,.075,.085,.05,.05],[1,.46,.55,.07,.06,.02,.05]] }, col: { back: '#617a4c', side: '#cfd8b4', belly: '#f6f3e4', fin: '#e8c95a', mark: '#f0c64a' }, mark: 'cheek' },
  { id: 'dongja', name: '동자개', size: [12, 30], px: 25, depth: [0.45, 0.95], when: { dawn: 0.8, day: 0.2, dusk: 1.4, night: 4 }, sky: { rain: 1.6 }, power: 0.8, star: 1,
    shape: { h: .21, whisker: 3, tail: 'fork', scale: 0, top: [.01,.042,.074,.098,.094,.074,.055,.043,.042], bot: [.026,.052,.076,.09,.083,.065,.048,.038,.037], fins: [[-1,.3,.4,.103,.082,.031,.044],[-1,.63,.77,.018,.029,.01,.029],[1,.61,.82,.049,.051,.024,.026],[1,.47,.56,.038,.029,.007,.05]] }, col: { back: '#3a341c', side: '#b8902f', belly: '#f6e08e', fin: '#a8903e', mark: '#221d10' }, mark: 'block' },
  { id: 'kkeuri', name: '끄리', size: [14, 34], px: 27, depth: [0.15, 0.6], when: { dawn: 1.8, day: 1.6, dusk: 2.4, night: 0.2 }, power: 0.85, star: 2,
    shape: { h: .21, mouth: 2, tail: 'fork', scale: .02, top: [.018,.046,.069,.088,.091,.079,.06,.045,.042], bot: [.027,.057,.079,.096,.099,.085,.061,.043,.04], fins: [[-1,.48,.58,.084,.075,.033,.046],[1,.66,.82,.062,.094,.027,.053],[1,.46,.55,.047,.031,.007,.05]] }, col: { back: '#3a4c70', side: '#8fa3c4', belly: '#f08a4a', fin: '#f0a070', mark: '#6d7fd0' }, mark: 'none' },
  { id: 'bungeo', name: '붕어', size: [12, 38], px: 27, depth: [0.4, 0.95], when: { dawn: 3, day: 3, dusk: 3, night: 2 }, power: 0.7, star: 1,
    shape: { h: 0.38, front: 0.72, dorsal: 1.1, tail: 'fork', scale: 0.036, top: [.016,.06,.125,.188,.202,.17,.118,.076,.06], bot: [.016,.048,.095,.142,.158,.142,.1,.066,.055], fins: [[-1,.38,.76,.115,.09,.05,.05],[1,.7,.84,.09,.07,.025,.05],[1,.42,.52,.08,.07,.02,.05]] }, col: { back: '#6d6137', side: '#b59a55', belly: '#ecdcae', fin: '#8f7440', mark: '#8c7643' }, mark: 'scales' },
  { id: 'tteok', name: '떡붕어', size: [18, 50], px: 33, depth: [0.35, 0.9], when: { dawn: 2, day: 2, dusk: 2, night: 1 }, power: 0.85, star: 1,
    shape: { h: .41, tail: 'fork', scale: .027, top: [.01,.062,.12,.185,.21,.187,.13,.08,.068], bot: [.021,.054,.091,.137,.158,.144,.099,.068,.066], fins: [[-1,.46,.85,.113,.072,.043,.053],[1,.74,.85,.091,.069,.036,.05],[1,.45,.54,.081,.054,.014,.05]] }, col: { back: '#56604f', side: '#b3b69c', belly: '#f6f5ea', fin: '#9aa392', mark: '#7e8670' }, mark: 'scales' },
  { id: 'trout', name: '무지개송어', at: ['lake', 'valley'], size: [20, 62], px: 35, depth: [0.2, 0.6], when: { dawn: 2.2, day: 1.2, dusk: 1.6, night: 0.2 }, sky: { rain: 1.8 }, leap: true, power: 1.1, star: 2,
    shape: { h: 0.25, front: 0.76, tail: 'soft', scale: 0.016, adipose: 1, top: [.018,.054,.085,.112,.12,.11,.084,.058,.05], bot: [.02,.05,.082,.112,.122,.108,.076,.054,.048], fins: [[-1,.4,.58,.105,.09,.045,.05],[1,.68,.82,.09,.07,.03,.05],[1,.5,.6,.07,.06,.02,.05]] }, col: { back: '#4f6f63', side: '#b7c4b6', belly: '#f3efe6', fin: '#c98a72', mark: '#e0707c' }, mark: 'trout' },
  { id: 'bass', name: '배스', size: [22, 58], px: 36, depth: [0.25, 0.75], when: { dawn: 2, day: 1.5, dusk: 3, night: 0.6 }, power: 1.05, star: 2,
    shape: { h: 0.3, front: 0.74, dorsal: 1, mouth: 2, tail: 'soft', scale: 0.024, top: [.02,.055,.096,.136,.15,.132,.095,.062,.052], bot: [.03,.072,.108,.14,.146,.126,.082,.057,.05], fins: [[-1,.32,.55,.07,.065,.02,.03,1],[-1,.57,.8,.08,.115,.05,.07],[1,.64,.8,.06,.095,.04,.06],[1,.34,.44,.08,.07,.02,.05]] }, col: { back: '#3f5a38', side: '#86a05f', belly: '#eef0d6', fin: '#58724a', mark: '#2f4632' }, mark: 'line' },
  { id: 'nuchi', name: '누치', size: [20, 58], px: 36, depth: [0.3, 0.8], when: { dawn: 1.6, day: 2.2, dusk: 1.4, night: 0.5 }, sky: { rain: 1.8 }, power: 1.05, star: 2,
    shape: { h: .2, tail: 'fork', scale: .02, top: [.01,.036,.066,.09,.097,.084,.062,.045,.041], bot: [.014,.042,.061,.076,.081,.072,.055,.04,.038], fins: [[-1,.41,.55,.116,.07,.031,.046],[1,.72,.8,.071,.053,.026,.034],[1,.46,.55,.057,.04,.01,.05]] }, col: { back: '#505c50', side: '#b3bcb2', belly: '#f5f5ee', fin: '#d8c08c', mark: '#7d897c' }, mark: 'none' },
  { id: 'ssogari', name: '쏘가리', at: ['lake', 'valley'], size: [20, 52], px: 34, depth: [0.5, 0.95], when: { dawn: 1.2, day: 0.4, dusk: 3, night: 1.2 }, power: 1.15, star: 3,
    shape: { h: 0.34, front: 0.7, dorsal: 1.35, mouth: 2, tail: 'round', scale: 0.016, top: [.014,.058,.118,.175,.182,.152,.105,.066,.054], bot: [.032,.07,.1,.132,.142,.128,.09,.06,.05], fins: [[-1,.27,.6,.09,.08,.04,.03,1],[-1,.6,.84,.09,.125,.06,.07],[1,.66,.83,.075,.11,.05,.06],[1,.34,.44,.095,.08,.02,.05]] }, col: { back: '#7a5a24', side: '#d0a03c', belly: '#f3e3b0', fin: '#b98834', mark: '#3f2c17' }, mark: 'leopard' },
  { id: 'gangjunchi', name: '강준치', size: [30, 95], px: 47, depth: [0.35, 0.9], when: { dawn: 1.6, day: 0.6, dusk: 2, night: 0.9 }, power: 1.15, star: 2,
    shape: { h: .18, tail: 'fork', scale: .016, top: [.018,.033,.048,.062,.064,.057,.046,.038,.036], bot: [.026,.053,.076,.094,.095,.081,.057,.04,.036], fins: [[-1,.5,.57,.088,.056,.021,.044],[1,.64,.86,.064,.039,.021,.031],[1,.42,.52,.039,.025,.006,.05]] }, col: { back: '#4b5f6b', side: '#b9c7ce', belly: '#f8fafb', fin: '#a3b0b3', mark: '#7f9aa8' }, mark: 'none' },
  { id: 'carp', name: '잉어', size: [35, 92], px: 46, depth: [0.6, 1], when: { dawn: 2, day: 1.6, dusk: 1.6, night: 1 }, power: 1.3, star: 2,
    shape: { h: 0.31, front: 0.72, dorsal: 1, whisker: 1, tail: 'fork', scale: 0.036, top: [.016,.056,.108,.156,.165,.145,.104,.068,.056], bot: [.02,.048,.084,.122,.135,.122,.086,.06,.052], fins: [[-1,.36,.78,.11,.07,.04,.05],[1,.72,.84,.085,.065,.025,.05],[1,.42,.52,.075,.065,.02,.05]] }, col: { back: '#5d4a2b', side: '#a47c3c', belly: '#e9cf90', fin: '#a65e35', mark: '#7c5c2f' }, mark: 'scales' },
  { id: 'hyangeo', name: '향어', size: [32, 80], px: 44, depth: [0.55, 1], when: { dawn: 1.2, day: 1, dusk: 1.2, night: 0.8 }, power: 1.25, star: 2,
    shape: { h: .33, whisker: 1, tail: 'fork', scale: .06, top: [.01,.053,.098,.145,.166,.15,.108,.072,.063], bot: [.019,.048,.078,.117,.134,.125,.088,.059,.056], fins: [[-1,.42,.81,.101,.062,.04,.049],[1,.74,.83,.084,.067,.033,.045],[1,.45,.54,.076,.05,.013,.05]] }, col: { back: '#4a4320', side: '#9a7a38', belly: '#f0cc85', fin: '#a87838', mark: '#e2bd6c' }, mark: 'plates' },
  { id: 'megi', name: '메기', size: [30, 95], px: 48, depth: [0.75, 1], when: { dawn: 0.6, day: 0.1, dusk: 1, night: 5 }, sky: { rain: 1.8 }, power: 1.35, star: 2,
    shape: { h: 0.24, front: 0.6, dorsal: 0.4, whisker: 3, mouth: 2, tail: 'round', scale: 0, top: [.022,.052,.07,.082,.08,.068,.054,.042,.03], bot: [.026,.06,.09,.118,.11,.076,.055,.042,.03], fins: [[-1,.29,.35,.075,.06,.02,.04],[1,.45,.97,.05,.062,.045,.03],[1,.37,.44,.055,.05,.02,.04]] }, col: { back: '#34392f', side: '#5b6149', belly: '#c9c6a4', fin: '#454b3b', mark: '#454a38' }, mark: 'blotch' },
  { id: 'jangeo', name: '뱀장어', size: [40, 100], px: 52, depth: [0.8, 1], when: { dawn: 0.3, day: 0.05, dusk: 0.6, night: 2 }, sky: { rain: 5 }, power: 1.2, star: 3,
    shape: { h: 0.085, front: 0.45, eel: true, tail: 'none', scale: 0, top: [.01,.02,.026,.03,.031,.03,.027,.02,.005], bot: [.01,.02,.027,.033,.034,.031,.026,.018,.005], fins: [[-1,.32,1,.012,.02,.016,.01],[1,.42,1,.012,.02,.016,.01]] }, col: { back: '#3c4431', side: '#68704a', belly: '#ddd59d', fin: '#4d5539', mark: '#68704a' }, mark: 'none' },
  { id: 'gamulchi', name: '가물치', size: [35, 90], px: 48, depth: [0.2, 0.7], when: { dawn: 0.8, day: 0.9, dusk: 1.4, night: 0.7 }, power: 1.35, star: 3,
    shape: { h: .16, mouth: 2, tail: 'round', scale: .016, top: [.01,.031,.048,.062,.068,.067,.059,.049,.044], bot: [.028,.048,.065,.075,.076,.071,.06,.047,.041], fins: [[-1,.33,.96,.043,.047,.021,.019],[1,.51,.95,.037,.04,.017,.018],[1,.36,.45,.027,.023,.007,.05],[1,.3,.4,.003,.023,.04,.05]] }, col: { back: '#41452c', side: '#7d7b52', belly: '#e2dab8', fin: '#77754c', mark: '#15170d' }, mark: 'spots' },
  { id: 'choeo', name: '초어', size: [45, 110], px: 52, depth: [0.3, 0.85], when: { dawn: 0.8, day: 1.6, dusk: 1, night: 0.2 }, power: 1.45, star: 3,
    shape: { h: .2, tail: 'fork', scale: .032, top: [.01,.046,.072,.091,.097,.087,.069,.053,.051], bot: [.019,.051,.069,.085,.09,.082,.065,.05,.048], fins: [[-1,.47,.57,.097,.081,.036,.046],[1,.77,.84,.067,.057,.029,.035],[1,.49,.58,.059,.04,.01,.05]] }, col: { back: '#555a30', side: '#aba05c', belly: '#f3e9c0', fin: '#94915a', mark: '#474c28' }, mark: 'scales' },
  { id: 'baengnyeon', name: '백련어', size: [45, 105], px: 52, depth: [0.5, 1], when: { dawn: 0.8, day: 1.5, dusk: 0.8, night: 0.3 }, sky: { cloudy: 1.6 }, power: 1.4, star: 3,
    shape: { h: .32, tail: 'fork', scale: .012, top: [.01,.06,.098,.128,.136,.121,.09,.063,.057], bot: [.036,.078,.119,.152,.157,.134,.094,.063,.055], fins: [[-1,.49,.57,.089,.064,.029,.046],[1,.67,.81,.084,.057,.027,.039],[1,.47,.56,.05,.034,.009,.05]] }, col: { back: '#516160', side: '#b6c2c0', belly: '#f7f9f8', fin: '#93a09d', mark: '#7f8f8e' }, mark: 'none' },
  { id: 'cheolgap', name: '철갑상어', size: [50, 130], px: 58, depth: [0.7, 1], when: { dawn: 0.5, day: 0.15, dusk: 0.5, night: 0.6 }, sky: { fog: 5 }, power: 1.5, star: 3,
    shape: { h: .13, tail: 'fork', scale: 0, top: [.01,.017,.038,.062,.065,.057,.039,.024,.018], bot: [.01,.017,.033,.05,.052,.044,.03,.019,.014], fins: [[-1,.73,.83,.062,.04,.016,.038],[1,.8,.86,.038,.032,.013,.028],[1,.66,.74,.029,.024,.007,.05]] }, col: { back: '#434f5b', side: '#7f8990', belly: '#f2efe0', fin: '#87929a', mark: '#f0ead4' }, mark: 'row' },
  { id: 'whitecloud', name: '백운산피라미', at: ['valley'], size: [2, 4], px: 11, depth: [0.05, 0.35], when: { dawn: 2, day: 2.4, dusk: 1.4, night: 0.1 }, sky: { cloudy: 1.8, fog: 1.8 }, power: 0.3, star: 1,
    shape: { h: .22, tail: 'fork', scale: .026, top: [.01,.043,.066,.087,.095,.086,.063,.044,.038], bot: [.017,.044,.068,.093,.102,.09,.06,.041,.037], fins: [[-1,.48,.6,.096,.078,.039,.047],[1,.62,.8,.057,.054,.016,.057],[1,.47,.56,.063,.041,.011,.05]] }, col: { back: '#54442f', side: '#b08a62', belly: '#f8e8d0', fin: '#f0b440', core: '#e23a26' }, mark: 'line' },
  { id: 'zebradanio', name: '제브라다니오', at: ['valley'], size: [2.5, 5], px: 12, depth: [0.05, 0.35], when: { dawn: 2, day: 2.8, dusk: 1.6, night: 0.2 }, power: 0.35, star: 1,
    shape: { h: .21, tail: 'fork', scale: .01, top: [.01,.042,.065,.085,.094,.084,.062,.043,.038], bot: [.016,.043,.067,.091,.1,.088,.059,.04,.037], fins: [[-1,.48,.6,.089,.073,.037,.047],[1,.6,.83,.069,.065,.019,.066],[1,.47,.56,.063,.041,.011,.05]] }, col: { back: '#8f8250', side: '#e6cc80', belly: '#fbf0c4', fin: '#f2e4b0' }, mark: 'stripes' },
  { id: 'guppy', name: '구피', at: ['valley'], size: [2, 5], px: 13, depth: [0.03, 0.3], when: { dawn: 1.6, day: 3, dusk: 1.6, night: 0.1 }, power: 0.3, star: 1,
    shape: { h: .18, tail: 'fan', scale: .021, top: [.022,.043,.055,.065,.068,.063,.053,.041,.037], bot: [.01,.034,.065,.09,.089,.063,.045,.034,.035], fins: [[-1,.56,.67,.116,.123,.062,.091],[1,.6,.68,.055,.051,.033,.038],[1,.42,.51,.034,.031,.01,.05]] }, col: { back: '#5f6050', side: '#a8b89a', belly: '#f2e4c0', fin: '#ff8a26' }, mark: 'tail' },
  { id: 'darter', name: '무지개다터', at: ['valley'], size: [3.5, 7.5], px: 13, depth: [0.2, 0.6], when: { dawn: 1.2, day: 2.2, dusk: 1, night: 0.2 }, power: 0.4, star: 2,
    shape: { h: .18, tail: 'round', scale: .024, top: [.01,.031,.052,.074,.082,.071,.058,.05,.046], bot: [.031,.051,.066,.078,.079,.07,.056,.046,.043], fins: [[-1,.33,.58,.052,.069,.028,.025],[-1,.62,.8,.057,.075,.031,.037],[1,.64,.77,.049,.062,.028,.03],[1,.34,.43,.04,.032,.007,.05],[1,.34,.43,.001,.031,.067,.05]] }, col: { back: '#4f5236', side: '#d8883e', belly: '#f6b468', fin: '#f0803a' }, mark: 'rungs' },
  { id: 'hillstream', name: '힐스트림로치', at: ['valley'], size: [3.5, 7], px: 13, depth: [0.1, 0.5], when: { dawn: 1, day: 1.8, dusk: 1, night: 0.4 }, power: 0.4, star: 2,
    shape: { h: .09, tail: 'round', scale: 0, top: [.01,.033,.048,.052,.049,.041,.033,.027,.023], bot: [.011,.027,.032,.034,.035,.032,.028,.025,.023], fins: [[-1,.4,.52,.068,.067,.037,.036],[1,.72,.78,.035,.036,.019,.023],[1,.4,.49,.04,.039,.011,.05]] }, col: { back: '#221f17', side: '#453b24', belly: '#d8c68a', fin: '#d2bc68' }, mark: 'dots' },
  { id: 'zebrapleco', name: '제브라플레코', at: ['valley'], size: [4, 9], px: 14, depth: [0.5, 1], when: { dawn: 0.3, day: 0.05, dusk: 0.6, night: 1.4 }, power: 0.4, star: 3,
    shape: { h: .15, adipose: 1, tail: 'round', scale: 0, top: [.01,.041,.072,.086,.077,.059,.048,.039,.033], bot: [.023,.037,.046,.047,.042,.036,.033,.029,.028], fins: [[-1,.28,.44,.137,.104,.036,.061],[1,.69,.74,.037,.036,.017,.022],[1,.44,.53,.039,.032,.008,.05]] }, col: { back: '#1c1a20', side: '#2a262e', belly: '#e6e2d8', fin: '#e8e4da' }, mark: 'zebra' },
  { id: 'geumgang', name: '금강모치', at: ['valley'], size: [5, 11], px: 15, depth: [0.15, 0.7], when: { dawn: 2.4, day: 3.2, dusk: 2, night: 0.4 }, power: 0.4, star: 1,
    shape: { h: .19, tail: 'soft', scale: .012, top: [.01,.042,.066,.084,.088,.077,.06,.047,.043], bot: [.014,.045,.066,.082,.085,.073,.057,.044,.041], fins: [[-1,.48,.59,.069,.07,.033,.045],[1,.67,.76,.065,.059,.03,.035],[1,.45,.54,.046,.033,.007,.05]] }, col: { back: '#5f5836', side: '#cfb676', belly: '#fcf7e6', fin: '#f2d28a' }, mark: 'line' },
  { id: 'beodeulchi', name: '버들치', at: ['valley'], size: [6, 14], px: 16, depth: [0.08, 0.5], when: { dawn: 3, day: 5, dusk: 3, night: 1 }, power: 0.45, star: 1,
    shape: { h: .2, tail: 'soft', scale: .012, top: [.01,.043,.068,.086,.09,.079,.062,.049,.045], bot: [.015,.046,.068,.084,.087,.076,.059,.045,.042], fins: [[-1,.48,.59,.069,.07,.033,.045],[1,.67,.76,.065,.059,.03,.035],[1,.45,.54,.046,.033,.007,.05]] }, col: { back: '#6a5836', side: '#b2915a', belly: '#f4e4bc', fin: '#d9bf84', mark: '#4a3b22' }, mark: 'speck' },
  { id: 'swiri', name: '쉬리', at: ['valley'], size: [6, 13], px: 16, depth: [0.15, 0.6], when: { dawn: 2.5, day: 4, dusk: 2, night: 0.2 }, power: 0.45, star: 2,
    shape: { h: .13, tail: 'fork', scale: .016, top: [.01,.029,.05,.061,.061,.052,.042,.034,.033], bot: [.015,.039,.051,.058,.057,.048,.038,.031,.03], fins: [[-1,.4,.51,.078,.071,.033,.045],[1,.67,.74,.052,.047,.023,.031],[1,.44,.53,.038,.027,.006,.05]] }, col: { back: '#4a4238', side: '#a47c4a', belly: '#f7f5ee', fin: '#f4dc9a', mark: '#2f3f9c' }, mark: 'swiri' },
  { id: 'tunggari', name: '퉁가리', at: ['valley'], size: [6, 13], px: 16, depth: [0.35, 0.9], when: { dawn: 0.6, day: 0.15, dusk: 1.4, night: 4 }, power: 0.5, star: 2,
    shape: { h: .12, whisker: 3, tail: 'round', scale: 0, top: [.01,.029,.045,.055,.056,.052,.048,.043,.04], bot: [.027,.044,.054,.058,.055,.049,.044,.04,.038], fins: [[-1,.27,.35,.05,.047,.02,.035],[-1,.56,.9,.014,.026,.014,.033],[1,.63,.79,.042,.045,.021,.025],[1,.44,.53,.029,.023,.006,.05]] }, col: { back: '#7a5220', side: '#c98a2e', belly: '#f9dc8c', fin: '#d89a3a', mark: '#7a4d18' }, mark: 'blotch' },
  { id: 'denison', name: '데니소니바브', at: ['valley'], size: [5, 13], px: 16, depth: [0.1, 0.5], when: { dawn: 0.9, day: 2.2, dusk: 1, night: 0.1 }, power: 0.5, star: 2,
    shape: { h: .23, tail: 'fork', scale: .027, top: [.011,.047,.072,.096,.105,.095,.069,.048,.042], bot: [.017,.045,.07,.094,.104,.092,.061,.042,.038], fins: [[-1,.48,.6,.114,.093,.047,.053],[1,.68,.76,.052,.049,.015,.051],[1,.47,.56,.063,.041,.011,.05]] }, col: { back: '#546a68', side: '#c8d2ce', belly: '#ffffff', fin: '#f0ead6' }, mark: 'line' },
  { id: 'baegasari', name: '배가사리', at: ['valley'], size: [6, 14], px: 17, depth: [0.15, 0.55], when: { dawn: 1.6, day: 2.8, dusk: 1.4, night: 0.3 }, power: 0.45, star: 1,
    shape: { h: .15, tail: 'fork', scale: .019, top: [.01,.028,.057,.076,.074,.06,.046,.037,.036], bot: [.017,.04,.051,.059,.058,.048,.038,.032,.032], fins: [[-1,.36,.52,.172,.14,.054,.052],[1,.72,.78,.049,.043,.023,.027],[1,.41,.51,.039,.027,.006,.05]] }, col: { back: '#5b4527', side: '#b88f54', belly: '#f7e8c6', fin: '#e68a4a' }, mark: 'row' },
  { id: 'swordtail', name: '소드테일', at: ['valley'], size: [5, 14], px: 17, depth: [0.05, 0.4], when: { dawn: 1.4, day: 2.4, dusk: 1.4, night: 0.1 }, power: 0.45, star: 1,
    shape: { h: .2, tail: 'sword', scale: .012, top: [.024,.046,.06,.073,.079,.076,.065,.052,.047], bot: [.01,.037,.07,.098,.103,.08,.059,.046,.047], fins: [[-1,.42,.6,.122,.129,.066,.059],[1,.6,.7,.062,.058,.037,.045],[1,.42,.51,.037,.034,.011,.05]] }, col: { back: '#3f6246', side: '#9cc890', belly: '#e4efc4', fin: '#f6c640' }, mark: 'line' },
  { id: 'susu', name: '수수미꾸리', at: ['valley'], size: [7, 15], px: 18, depth: [0.2, 0.7], when: { dawn: 1.2, day: 1.6, dusk: 1.4, night: 1 }, power: 0.45, star: 2,
    shape: { h: .11, whisker: 1, tail: 'round', scale: 0, top: [.01,.028,.04,.047,.048,.046,.042,.039,.038], bot: [.012,.032,.044,.051,.052,.048,.042,.038,.035], fins: [[-1,.56,.64,.048,.047,.026,.028],[1,.74,.8,.035,.036,.019,.023],[1,.6,.69,.027,.022,.007,.05]] }, col: { back: '#8f5e20', side: '#e2a52e', belly: '#fbdf8c', fin: '#f8d070' }, mark: 'rungs' },
  { id: 'dukjung', name: '둑중개', at: ['valley'], size: [7, 16], px: 18, depth: [0.3, 0.85], when: { dawn: 0.9, day: 0.4, dusk: 1.4, night: 2.6 }, power: 0.5, star: 2,
    shape: { h: .18, mouth: 2, tail: 'round', scale: 0, top: [.01,.036,.06,.078,.076,.063,.05,.041,.037], bot: [.039,.063,.082,.087,.077,.061,.047,.038,.035], fins: [[-1,.4,.54,.042,.055,.022,.025],[-1,.57,.91,.048,.063,.026,.037],[1,.6,.89,.041,.053,.024,.03]] }, col: { back: '#3d3d24', side: '#857d48', belly: '#ece2b4', fin: '#bdb070' }, mark: 'saddle' },
  { id: 'chamgal', name: '참갈겨니', at: ['valley'], size: [9, 20], px: 19, depth: [0.08, 0.5], when: { dawn: 2.6, day: 3.6, dusk: 2.4, night: 0.3 }, power: 0.5, star: 1,
    shape: { h: .21, tail: 'fork', scale: .021, top: [.01,.043,.066,.087,.095,.086,.063,.044,.038], bot: [.016,.042,.066,.089,.098,.087,.058,.039,.036], fins: [[-1,.48,.6,.104,.085,.043,.053],[1,.64,.81,.091,.085,.025,.082],[1,.47,.56,.063,.041,.011,.05]] }, col: { back: '#435a48', side: '#e2cf86', belly: '#f6a35c', fin: '#f4a244' }, mark: 'line' },
  { id: 'nopili', name: '노필리망둑', at: ['valley'], size: [7, 19], px: 19, depth: [0.2, 0.7], when: { dawn: 0.9, day: 1.3, dusk: 0.9, night: 0.2 }, sky: { rain: 3 }, power: 0.55, star: 3,
    shape: { h: .15, tail: 'round', scale: .015, top: [.01,.039,.052,.065,.066,.059,.05,.044,.042], bot: [.035,.053,.063,.071,.07,.061,.05,.041,.04], fins: [[-1,.34,.46,.063,.083,.034,.027],[-1,.51,.87,.055,.072,.03,.037],[1,.53,.86,.04,.051,.023,.03],[1,.34,.43,.036,.029,.006,.05],[1,.34,.43,.001,.028,.06,.05]] }, col: { back: '#334446', side: '#5f8a86', belly: '#dccfae', fin: '#d87850', tail: '#5a9a98' }, mark: 'rungs' },
  { id: 'koaro', name: '코아로', at: ['valley'], size: [9, 28], px: 23, depth: [0.2, 0.8], when: { dawn: 0.6, day: 0.2, dusk: 1.3, night: 2.4 }, sky: { rain: 2 }, power: 0.55, star: 2,
    shape: { h: .11, tail: 'round', scale: 0, top: [.01,.031,.044,.05,.05,.045,.038,.033,.029], bot: [.013,.035,.047,.053,.053,.047,.038,.032,.027], fins: [[-1,.69,.79,.06,.059,.032,.033],[1,.7,.8,.048,.048,.025,.026],[1,.6,.69,.032,.026,.009,.05]] }, col: { back: '#2e2c1f', side: '#5c5234', belly: '#c8b478', fin: '#b89a56' }, mark: 'blotch' },
  { id: 'clownloach', name: '클라운로치', at: ['valley'], size: [9, 30], px: 25, depth: [0.35, 0.9], when: { dawn: 0.7, day: 0.3, dusk: 1.5, night: 2 }, power: 0.7, star: 2,
    shape: { h: .24, whisker: 1, tail: 'fork', scale: .007, top: [.01,.04,.081,.115,.126,.105,.079,.059,.056], bot: [.015,.046,.07,.09,.095,.087,.07,.053,.052], fins: [[-1,.4,.53,.1,.06,.027,.046],[1,.72,.8,.075,.056,.027,.034],[1,.46,.55,.057,.04,.01,.05]] }, col: { back: '#b04f18', side: '#f8962a', belly: '#fcb850', fin: '#ee5a20' }, mark: 'belts' },
  { id: 'sancheoneo', name: '산천어', at: ['valley'], size: [14, 34], px: 26, depth: [0.2, 0.8], when: { dawn: 3, day: 2, dusk: 3, night: 0.5 }, sky: { rain: 1.8 }, leap: true, power: 0.95, star: 2,
    shape: { h: .24, adipose: 1, tail: 'soft', scale: .007, top: [.01,.046,.076,.1,.108,.094,.07,.05,.049], bot: [.021,.05,.077,.102,.108,.093,.066,.047,.046], fins: [[-1,.45,.59,.081,.075,.037,.049],[1,.69,.81,.073,.06,.029,.039],[1,.52,.61,.059,.039,.01,.05]] }, col: { back: '#56654c', side: '#c2b78c', belly: '#f7ecd8', fin: '#e8a468', mark: '#3c5e7e' }, mark: 'parr' },
  { id: 'goldtrout', name: '황금송어', at: ['valley'], size: [13, 42], px: 28, depth: [0.2, 0.7], when: { dawn: 1, day: 1.2, dusk: 0.7, night: 0.1 }, sky: { clear: 1.6 }, power: 0.85, star: 3,
    shape: { h: .24, adipose: 1, tail: 'soft', scale: .007, top: [.01,.044,.073,.097,.105,.093,.07,.052,.05], bot: [.022,.049,.076,.101,.109,.095,.067,.048,.047], fins: [[-1,.46,.6,.079,.074,.036,.049],[1,.7,.81,.07,.057,.027,.039],[1,.53,.62,.059,.039,.01,.05]] }, col: { back: '#7f6c30', side: '#eeb02c', belly: '#fbd560', fin: '#f08a3c', tail: '#e4ac44' }, mark: 'line' },
  { id: 'eoreumchi', name: '어름치', at: ['valley'], size: [15, 42], px: 30, depth: [0.4, 0.95], when: { dawn: 1.4, day: 1, dusk: 1.4, night: 0.4 }, power: 0.8, star: 3,
    shape: { h: .21, tail: 'fork', scale: .02, top: [.01,.038,.07,.096,.103,.089,.066,.048,.043], bot: [.015,.044,.065,.081,.086,.076,.058,.042,.04], fins: [[-1,.41,.55,.116,.07,.031,.046],[1,.72,.8,.071,.053,.026,.034],[1,.46,.55,.057,.04,.01,.05]] }, col: { back: '#565440', side: '#bcb48e', belly: '#f7f3e2', fin: '#ece2b8' }, mark: 'dots' },
  { id: 'brook', name: '브룩송어', at: ['valley'], size: [14, 48], px: 31, depth: [0.2, 0.75], when: { dawn: 1.6, day: 1, dusk: 1.5, night: 0.4 }, power: 0.9, star: 2,
    shape: { h: .24, adipose: 1, tail: 'soft', scale: .007, top: [.01,.045,.074,.098,.106,.094,.07,.052,.05], bot: [.022,.049,.076,.102,.11,.096,.068,.049,.047], fins: [[-1,.46,.6,.079,.074,.036,.049],[1,.7,.81,.07,.057,.027,.039],[1,.53,.62,.059,.039,.01,.05]] }, col: { back: '#31412c', side: '#6f7a48', belly: '#f0a05a', fin: '#ee7a34', tail: '#b09058' }, mark: 'speck' },
  { id: 'hwangeo', name: '황어', at: ['valley'], size: [18, 48], px: 32, depth: [0.2, 0.7], when: { dawn: 1.6, day: 1.2, dusk: 1.6, night: 0.3 }, sky: { rain: 2.2 }, power: 0.85, star: 2,
    shape: { h: .2, tail: 'fork', scale: .013, top: [.01,.035,.065,.089,.095,.082,.061,.044,.04], bot: [.015,.044,.063,.079,.084,.075,.057,.042,.039], fins: [[-1,.41,.55,.107,.064,.029,.046],[1,.72,.8,.082,.061,.03,.034],[1,.46,.55,.057,.04,.01,.05]] }, col: { back: '#2a363e', side: '#8f9ca2', belly: '#ea8a5c', fin: '#f0905a', tail: '#c08a62' }, mark: 'line' },
  { id: 'grayling', name: '북극사루기', at: ['valley'], size: [20, 58], px: 34, depth: [0.25, 0.8], when: { dawn: 1.4, day: 1.2, dusk: 1.4, night: 0.2 }, sky: { snow: 2.2 }, power: 0.95, star: 2,
    shape: { h: .21, adipose: 1, tail: 'soft', scale: .015, top: [.01,.041,.068,.089,.097,.086,.064,.048,.046], bot: [.019,.043,.067,.089,.096,.084,.06,.043,.041], fins: [[-1,.29,.56,.115,.16,.064,.068],[1,.7,.81,.07,.057,.027,.039],[1,.53,.62,.079,.053,.013,.05]] }, col: { back: '#404662', side: '#9c98b8', belly: '#e2dce0', fin: '#a08ac0' }, mark: 'speck' },
  { id: 'brown', name: '브라운송어', at: ['valley'], size: [18, 75], px: 38, depth: [0.3, 0.85], when: { dawn: 1.5, day: 0.6, dusk: 1.7, night: 1 }, sky: { cloudy: 1.6 }, leap: true, power: 1.1, star: 2,
    shape: { h: .23, adipose: 1, tail: 'soft', scale: .007, top: [.01,.044,.072,.095,.103,.091,.068,.051,.049], bot: [.021,.048,.074,.099,.106,.094,.066,.047,.046], fins: [[-1,.46,.6,.079,.074,.036,.049],[1,.7,.81,.07,.057,.027,.039],[1,.53,.62,.059,.039,.01,.05]] }, col: { back: '#645026', side: '#d8a444', belly: '#fae6a4', fin: '#dca04a' }, mark: 'speck' },
  { id: 'yeolmogeo', name: '열목어', at: ['valley'], size: [25, 75], px: 40, depth: [0.45, 1], when: { dawn: 2, day: 0.7, dusk: 1.6, night: 0.8 }, sky: { snow: 2.5, fog: 1.6 }, power: 1.3, star: 3,
    shape: { h: .22, adipose: 1, tail: 'soft', scale: .008, top: [.01,.045,.073,.094,.1,.087,.066,.05,.048], bot: [.014,.049,.074,.094,.099,.086,.063,.046,.045], fins: [[-1,.44,.59,.079,.075,.037,.05],[1,.7,.81,.076,.061,.029,.041],[1,.52,.61,.059,.039,.01,.05]] }, col: { back: '#4f4048', side: '#a07c78', belly: '#f0dccc', fin: '#d07a68', mark: '#1c1418' }, mark: 'speck' },
  { id: 'arcchar', name: '북극곤들매기', at: ['valley'], size: [25, 80], px: 40, depth: [0.4, 1], when: { dawn: 1, day: 0.7, dusk: 1, night: 0.8 }, sky: { snow: 4 }, power: 1.1, star: 3,
    shape: { h: .23, adipose: 1, tail: 'soft', scale: .007, top: [.01,.043,.07,.093,.101,.089,.067,.05,.048], bot: [.021,.047,.073,.097,.104,.092,.065,.046,.045], fins: [[-1,.46,.6,.079,.074,.036,.049],[1,.7,.81,.07,.057,.027,.039],[1,.53,.62,.059,.039,.01,.05]] }, col: { back: '#3a5358', side: '#d8683c', belly: '#ff7a34', fin: '#f05c26', tail: '#8a7a70' }, mark: 'dots' },
  { id: 'hongyeon', name: '홍연어', at: ['valley'], size: [45, 84], px: 42, depth: [0.3, 0.9], when: { dawn: 1, day: 0.9, dusk: 1.2, night: 0.3 }, sky: { rain: 2.6 }, leap: true, power: 1.25, star: 3,
    shape: { h: .27, adipose: 1, mouth: 2, tail: 'soft', scale: .007, top: [.01,.045,.076,.126,.135,.105,.074,.053,.05], bot: [.023,.051,.077,.1,.107,.095,.067,.048,.047], fins: [[-1,.46,.6,.079,.074,.036,.049],[1,.7,.81,.07,.057,.027,.039],[1,.53,.62,.059,.039,.01,.05]] }, col: { back: '#8a161a', side: '#dc3a2c', belly: '#f08a6a', fin: '#b8322c' }, mark: 'hood' },
  { id: 'tigerfish', name: '타이거피시', at: ['valley'], size: [30, 95], px: 46, depth: [0.3, 0.85], when: { dawn: 1, day: 0.7, dusk: 1.2, night: 0.2 }, power: 1.4, star: 3,
    shape: { h: .22, mouth: 2, tail: 'fork', scale: .023, top: [.018,.046,.071,.091,.094,.082,.061,.046,.042], bot: [.027,.057,.08,.098,.101,.086,.063,.044,.041], fins: [[-1,.48,.58,.084,.075,.033,.046],[1,.66,.82,.062,.094,.027,.053],[1,.46,.55,.047,.031,.007,.05]] }, col: { back: '#4a5a64', side: '#b4bfc2', belly: '#f2f4f2', fin: '#f07a2c' }, mark: 'stripes' },
  { id: 'payara', name: '파야라', at: ['valley'], size: [35, 100], px: 47, depth: [0.5, 1], when: { dawn: 0.8, day: 0.2, dusk: 1, night: 0.9 }, power: 1.35, star: 3,
    shape: { h: .18, adipose: 1, mouth: 2, tail: 'fork', scale: .016, top: [.018,.034,.05,.064,.065,.057,.046,.037,.035], bot: [.029,.058,.082,.099,.097,.081,.057,.039,.035], fins: [[-1,.52,.62,.096,.062,.024,.044],[1,.6,.89,.067,.041,.022,.031],[1,.42,.52,.039,.025,.006,.05]] }, col: { back: '#4c5a76', side: '#b2bed0', belly: '#f4f8fb', fin: '#8f98ac' }, mark: 'cheek' },
  { id: 'marble', name: '대리석송어', at: ['valley'], size: [28, 105], px: 48, depth: [0.5, 1], when: { dawn: 0.6, day: 0.2, dusk: 0.9, night: 1.2 }, sky: { rain: 1.6 }, power: 1.3, star: 3,
    shape: { h: .22, adipose: 1, mouth: 2, tail: 'soft', scale: .007, top: [.01,.042,.069,.091,.099,.087,.066,.049,.047], bot: [.02,.046,.071,.095,.102,.09,.064,.045,.044], fins: [[-1,.46,.6,.079,.074,.036,.049],[1,.7,.81,.07,.057,.027,.039],[1,.53,.62,.059,.039,.01,.05]] }, col: { back: '#42442e', side: '#9a9058', belly: '#f0e4b8', fin: '#bcae6e' }, mark: 'marble' },
  { id: 'dorado', name: '골든도라도', at: ['valley'], size: [35, 105], px: 48, depth: [0.35, 0.9], when: { dawn: 0.8, day: 0.8, dusk: 1, night: 0.2 }, leap: true, power: 1.45, star: 3,
    shape: { h: .24, adipose: 1, mouth: 2, tail: 'fork', scale: .017, top: [.01,.039,.07,.1,.11,.098,.072,.052,.051], bot: [.027,.056,.082,.101,.105,.094,.068,.049,.048], fins: [[-1,.42,.55,.101,.065,.025,.044],[1,.66,.86,.07,.042,.024,.031],[1,.42,.52,.039,.025,.006,.05]] }, col: { back: '#8a661c', side: '#f0b02a', belly: '#fcd868', fin: '#ee8428', core: '#15120e' }, mark: 'stripes' },
  { id: 'mahseer', name: '황금마시르', at: ['valley'], size: [35, 130], px: 52, depth: [0.4, 0.95], when: { dawn: 0.9, day: 0.7, dusk: 0.8, night: 0.2 }, sky: { rain: 2 }, power: 1.5, star: 3,
    shape: { h: .24, tail: 'fork', scale: .048, top: [.01,.049,.08,.108,.124,.114,.086,.06,.054], bot: [.018,.043,.065,.085,.097,.093,.069,.049,.049], fins: [[-1,.42,.57,.106,.062,.039,.049],[1,.74,.83,.081,.064,.031,.045],[1,.46,.55,.076,.05,.013,.05]] }, col: { back: '#5f5426', side: '#d89c30', belly: '#fbe08a', fin: '#f0843a' }, mark: 'scales' },
  { id: 'taimen', name: '타이멘', at: ['valley'], size: [60, 155], px: 58, depth: [0.55, 1], when: { dawn: 0.8, day: 0.15, dusk: 0.9, night: 0.8 }, sky: { snow: 1.8 }, power: 1.55, star: 3,
    shape: { h: .18, adipose: 1, mouth: 2, tail: 'soft', scale: .006, top: [.01,.039,.062,.078,.082,.073,.059,.046,.046], bot: [.019,.042,.062,.08,.083,.074,.056,.043,.043], fins: [[-1,.46,.6,.079,.074,.036,.049],[1,.7,.81,.07,.057,.027,.039],[1,.53,.62,.059,.039,.01,.05]] }, col: { back: '#454c4e', side: '#9c9c9a', belly: '#ece4de', fin: '#a89a96', tail: '#cc4236' }, mark: 'speck' },
  { id: 'moon', name: '달빛잉어', size: [70, 120], px: 56, depth: [0.45, 0.85], when: { dawn: 0, day: 0, dusk: 0, night: 0.8 }, sky: { clear: 1, cloudy: 0, rain: 0, fog: 0.5, snow: 0.4 }, power: 1.6, star: 4, hidden: true, glow: '#b9d0ff',
    shape: { h: 0.3, front: 0.72, dorsal: 1.2, whisker: 1, tail: 'veil', scale: 0.036, top: [.016,.056,.106,.15,.158,.138,.1,.066,.054], bot: [.02,.048,.084,.12,.132,.118,.084,.058,.05], fins: [[-1,.34,.78,.16,.12,.08,.08],[1,.7,.84,.13,.11,.05,.1],[1,.42,.52,.12,.1,.03,.09]] }, col: { back: '#e9eefc', side: '#ffffff', belly: '#dfe8ff', fin: '#b9ccff', mark: '#ffb04a' }, mark: 'koi' },
  { id: 'eunha', name: '은하송어', at: ['valley'], size: [45, 80], px: 46, depth: [0.4, 1], when: { dawn: 0, day: 0, dusk: 0, night: 1 }, sky: { clear: 1, cloudy: 0, rain: 0, fog: 0, snow: .6 }, power: 1.5, star: 4, hidden: true, glow: '#8a9cff',
    shape: { h: .23, adipose: 1, tail: 'veil', scale: .007, top: [.01,.043,.07,.093,.101,.089,.067,.05,.048], bot: [.021,.047,.073,.097,.104,.092,.065,.046,.045], fins: [[-1,.44,.61,.118,.096,.044,.06],[1,.69,.81,.098,.073,.033,.047],[1,.53,.61,.079,.05,.013,.05]] }, col: { back: '#151850', side: '#2f3596', belly: '#6f78d8', fin: '#7a86e8', mark: '#f490dc' }, mark: 'star' },
  { id: 'imugi', name: '안개이무기', size: [130, 260], px: 64, depth: [0.6, 1], when: { dawn: 0.4, day: 0.05, dusk: 0.15, night: 0.4 }, sky: { clear: 0, cloudy: 0, rain: 0, snow: 0, fog: 3 }, power: 1.7, star: 4, hidden: true, glow: '#9ff0d8',
    shape: { h: .1, whisker: 1, eel: true, tail: 'none', scale: .012, top: [.01,.034,.036,.043,.044,.039,.029,.016,.007], bot: [.01,.031,.036,.044,.045,.04,.029,.015,.006], fins: [[-1,.11,.98,.039,.033,.009,.018,1],[1,.56,.97,.021,.023,.007,.016]] }, col: { back: '#2f7a7c', side: '#6fbcac', belly: '#f2eecb', fin: '#f0c46a', mark: '#bff4e2' }, mark: 'ridge' },
];

/** 바닥 가까이 사는 종: 물 위로 뛰어오르지 않고, 수족관에서도 아래쪽에 머문다 */
export const LOW = new Set('mikkuri moraemuji dongsari tunggari dongja megi jangeo cheolgap kkeokji susu baegasari dukjung darter hillstream zebrapleco nopili koaro clownloach'.split(' '));
export const byId = Object.fromEntries(SPECIES.map((s) => [s.id, s]));
export const livesIn = (sp, place) => (sp.at || ['lake']).includes(place);

// ---------------------------------------------------------------- 크기와 왕관
const GOLD = 0.97, SILVER = 0.9, MINI = 0.03;     // 그 종의 최소(0) ~ 최대(1) 가운데 어디부터 왕관인가
/** 이번에 만날 한 마리의 크기 0..1. 대부분은 중간이고 아주 크거나 아주 작은 것은 드물다 */
export function rollSize() {
  const r = Math.random(), q = Math.random();
  if (r < 0.03) return q * MINI;
  if (r < 0.06) return GOLD + q * (1 - GOLD);
  if (r < 0.15) return SILVER + q * (GOLD - SILVER);
  return MINI + (SILVER - MINI) * ((q + Math.random() + Math.random()) / 3) ** 1.15;
}
/** 왕관: 'gold' 아주 큰 것, 'silver' 꽤 큰 것, 'mini' 아주 작은 것, 없으면 '' */
export function crownOf(sp, cm) {
  const k = (cm - sp.size[0]) / (sp.size[1] - sp.size[0]);
  return k >= GOLD ? 'gold' : k >= SILVER ? 'silver' : k <= MINI ? 'mini' : '';
}

const num = (hex) => parseInt(hex.slice(1), 16);
const mix = (a, b, t) => {
  const f = (s) => Math.round(((a >> s) & 255) * (1 - t) + ((b >> s) & 255) * t) << s;
  return f(16) | f(8) | f(0);
};
const hash = (x, y) => {
  const h = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return h - Math.floor(h);
};

const clamp01 = (v) => Math.min(1, Math.max(0, v)), smooth = (a, b, v) => { const t = clamp01((v - a) / (b - a)); return t * t * (3 - 2 * t); };
/** 부드러운 얼룩 무늬 0..1 */
const cloud = (x, y) => {
  const i = Math.floor(x), j = Math.floor(y), u = smooth(0, 1, x - i), v = smooth(0, 1, y - j), a = hash(i, j), b = hash(i + 1, j), c = hash(i, j + 1), d = hash(i + 1, j + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};
const tone = (c, k) => { const f = (s) => Math.min(255, Math.max(0, Math.round(((c >> s) & 255) * k))) << s; return f(16) | f(8) | f(0); };
/** 점 아홉 개로 정한 몸의 윤곽을 매끈하게 잇는다 */
const AT = [0, 0.06, 0.15, 0.28, 0.42, 0.58, 0.74, 0.88, 1];
export function curve(p, u) {
  u = clamp01(u);
  let i = 0;
  while (i < 7 && u > AT[i + 1]) i++;
  const w = AT[i + 1] - AT[i], t = (u - AT[i]) / w, m = (k) => (k <= 0 ? (p[1] - p[0]) / AT[1] * 1.6 : k >= 8 ? (p[8] - p[7]) / (AT[8] - AT[7]) : (p[k + 1] - p[k - 1]) / (AT[k + 1] - AT[k - 1])), t2 = t * t, t3 = t2 * t;
  return Math.max(0.004, (2 * t3 - 3 * t2 + 1) * p[i] + (t3 - 2 * t2 + t) * w * m(i) + (3 * t2 - 2 * t3) * p[i + 1] + (t3 - t2) * w * m(i + 1));
}
const wobble = (u, v) => cloud(u * 14 + 3, v * 3 + 9) - 0.5;
/** 몸에 그려진 무늬. u 코~꼬리 0..1, v 등(-1)~배(1) */
function pattern(sp, C, c, u, v, L) {
  switch (sp.mark) {
    case 'bars': return u > 0.2 && v < 0.7 ? mix(c, C.mark, 0.62 * smooth(0.15, 0.75, Math.sin((u * (sp.id === 'pirami' ? 11 : 8.5) + wobble(u, v) * 0.35) * 6.283)) * (1 - smooth(0.1, 0.7, v))) : c;
    case 'line': return u > 0.16 ? mix(c, C.mark, 0.85 * smooth(0.27, 0.1, Math.abs(v - 0.02 + wobble(u, v) * 0.3)) * (sp.id === 'bass' ? smooth(0.25, 0.5, cloud(u * 26, 4) + 0.12) : 0.8)) : c;
    case 'tail': return u > 0.4 ? mix(c, C.mark, 0.95 * smooth(0.36, 0.12, Math.abs(v + 0.05)) * smooth(0.4, 0.55, u)) : c;
    case 'spots':
    case 'leopard': { const q = cloud(u * 21 + 5, v * 3.6 + 20) * 0.65 + cloud(u * 44, v * 7) * 0.35; return v < 0.72 ? mix(c, C.mark, 0.85 * smooth(0.5, 0.57, q) + 0.25 * smooth(0.36, 0.46, q)) : c; }
    case 'speck': return u > 0.12 && hash(Math.floor(u * L * 0.55), Math.floor(v * 6) + 9) > 0.8 ? mix(c, C.mark, 0.75) : c;
    case 'blotch': return mix(c, C.mark, 0.75 * smooth(0.45, 0.68, cloud(u * 17, v * 2.6 + 7)) * (1 - smooth(0.3, 0.8, v)));
    case 'row': return u > 0.24 && u < 0.94 && Math.hypot(((u * 10) % 1) - 0.5, (v + 0.1) * 1.3) < 0.36 ? mix(c, C.mark, 0.8) : c;
    case 'plates': { const row = Math.floor(v * 3.2 + 40), q = u * 15 + (row & 1) * 0.5, f = q - Math.floor(q), h = hash(Math.floor(q), row); return u < 0.2 ? c : f < 0.2 ? mix(c, 0x3a2e12, 0.22) : mix(c, C.mark, 0.12 + 0.34 * h); }                                             // 온몸을 덮은 큰 비늘
    case 'saddle': return v < 0.25 && Math.min(Math.abs(u - 0.4), Math.abs(u - 0.66), Math.abs(u - 0.92)) < 0.075 + wobble(u, v) * 0.05 ? mix(c, C.mark, 0.8) : c;
    case 'block': return u > 0.12 && v < 0.2 && Math.min(Math.abs(u - 0.4), Math.abs(u - 0.67), Math.abs(u - 0.93)) > 0.035 ? mix(c, C.mark, 0.8) : mix(c, 0xe2b843, 0.45);
    case 'parr': return u > 0.24 && u < 0.95 && v > -0.42 && Math.abs(((u * 10) % 1) - 0.5) < 0.24 ? mix(c, C.mark, 0.8) : c;
    case 'swiri': return u < 0.2 ? c : v < -0.2 && v > -0.52 ? mix(c, 0xf28a1e, 0.75) : v >= -0.2 && v < 0.08 ? mix(c, C.mark, 0.8) : c;
    case 'star': c = mix(c, C.mark, 0.7 * smooth(0.5, 0.72, cloud(u * 9 + 4, v * 1.6 + 31))); return hash(Math.floor(u * L * 0.7), Math.floor(v * 7) + 60) > 0.86 ? mix(c, 0xffffff, 0.9) : c;
    case 'ridge': return v < -0.52 ? mix(c, C.fin, 0.85) : v > 0.1 ? mix(c, C.mark, 0.5) : c;
    case 'trout': {
      c = mix(c, C.mark, 0.8 * smooth(0.3, 0.06, Math.abs(v - 0.03)) * smooth(0.1, 0.26, u));
      const gx = u * 34, gy = v * 5.5 + (Math.floor(gx) % 2) * 0.5, r = Math.hypot(gx - Math.floor(gx) - 0.5, (gy - Math.floor(gy) - 0.5) * 0.8);
      return v < 0.25 && r < 0.27 && hash(Math.floor(gx), Math.floor(gy) + 40) > 0.32 ? mix(c, 0x1d2a2a, 0.82) : c;
    }
    case 'cheek': return u > 0.2 && u < 0.29 && Math.abs(v + 0.02) < 0.34 ? mix(c, C.mark, 0.9) : c;
    // 여기부터는 몸길이가 달라도 점과 줄의 굵기가 그대로이도록 화면의 점(L)으로 잰다
    case 'dots': { const x = (u * L) / 3.7, y = (v + 1) * 3.1 + (Math.floor(x) & 1) * 0.5; return u > 0.17 && Math.hypot(x - Math.floor(x) - 0.5, (y - Math.floor(y) - 0.5) * 0.8) < 0.33 ? mix(c, C.mark, 0.85) : c; }
    case 'stripes': return u > 0.2 && Math.abs((((v + 0.72) * 2.3) % 1) - 0.5) < 0.24 ? mix(c, C.mark, 0.78) : c;
    case 'rungs': return u > 0.19 && u < 0.98 && (u * L * 0.84) % 4 < 1.9 ? mix(c, C.mark, 0.85) : c;
    case 'zebra': return (u * L * 0.84 + (v + 0.72) * 5) % 5 < 2.6 ? mix(c, C.mark, 0.92) : c;
    case 'belts': return (u > 0.06 && u < 0.17) || (u > 0.35 && u < 0.52) || (u > 0.74 && u < 0.93) ? mix(c, C.mark, 0.95) : c;
    case 'hood': return u < 0.25 ? mix(c, C.mark, 0.9) : u < 0.29 ? mix(c, C.mark, 0.45) : c;
    case 'marble': return Math.abs(cloud(u * 13 + 3, v * 3.4 + 5) - 0.5) < 0.085 ? mix(c, C.mark, 0.85) : c;
    case 'koi': return mix(c, C.mark, smooth(0.52, 0.57, cloud(u * 6.5 + 2.2, v * 1.2 + 11)) * (1 - smooth(0.35, 0.6, v)));
    default: return c;
  }
}

// ---------------------------------------------------------------- 수면 아래로 비치는 모습 (비스듬히 내려다본 물고기)
export const SQUASH = 0.62;                       // 앞뒤 방향은 비스듬히 보이므로 이만큼 눌러 그린다
const GRID = 128, HALF = GRID / 2, grid = new Int32Array(GRID * GRID).fill(-1);

/** OKLab 의 지느러미 색을 칠할 색으로 */
const finOf = ([L, a, b]) => { const q = [L + 0.3963377774 * a + 0.2158037573 * b, L - 0.1055613458 * a - 0.0638541728 * b, L - 0.0894841775 * a - 1.291485548 * b].map((v) => v ** 3), f = (v) => Math.round(Math.min(1, Math.max(0, v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055)) * 255); return (f(4.0767416621 * q[0] - 3.3077115913 * q[1] + 0.2309699292 * q[2]) << 16) | (f(-1.2684380046 * q[0] + 2.6097574011 * q[1] - 0.3413193965 * q[2]) << 8) | f(-0.0041960863 * q[0] - 0.7034186147 * q[1] + 1.707614701 * q[2]); };

/** 화면에서의 몸길이. k 는 그 종류 안에서 얼마나 큰지 0..1 */
export const topLength = (sp, k) => (13 + sp.px * 0.76) * (0.85 + 0.35 * k);

/**
 * 물고기 한 마리를 가로줄 묶음 [x, y, 길이, 색, ...] 으로 돌려준다 (가운데가 0, 0).
 * heading 가는 방향(라디안), phase 꼬리 젓는 때, bend 몸이 휜 정도, murk 물빛에 묻히는 정도 0..1, water 물빛
 */
export function topFish(sp, L, heading, phase, bend, murk, water, out) {
  const s = sp.shape, C = colorsOf(sp), K = sp.koi;
  const edge = mix(C.back, 0x0b1420, K ? 0.62 : 0.55), ch = Math.cos(heading), sh = Math.sin(heading);
  const W = s.eel ? L * (sp.id === 'imugi' ? 0.045 : 0.032) : Math.max(1.3, L * (s.whisker === 3 ? 0.095 : 0.05 + 0.115 * s.h));
  // 위에 덮이는 것부터 거꾸로 그린다: 이미 칠한 점은 건너뛰므로 점마다 색을 한 번만 구한다
  let ax = 0, bx = 0, x0 = GRID, x1 = -1, y0 = GRID, y1 = -1;
  const cut = (u) => { ax = L / 2 - u * L; bx = Math.sin(u * (s.eel ? 8 : 3.4) - phase) * L * (s.eel ? 0.075 : 0.05) * (0.15 + u * u * 1.5) + bend * u * u * L * 0.32; };      // u 코(0)~꼬리(1) 자리의 한 토막
  /** 토막에서 옆으로 v px 인 점의 자리. 화면 밖이거나 이미 칠했으면 -1 */
  const at = (v) => {
    const b = v + bx, x = Math.round(ax * ch - b * sh) + HALF, y = Math.round((ax * sh + b * ch) * SQUASH) + HALF;
    if (x < 0 || y < 0 || x >= GRID || y >= GRID || grid[y * GRID + x] !== -1) return -1;
    if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
    return y * GRID + x;
  };
  const put = (u, v, c) => { cut(u); const o = at(v); if (o >= 0) grid[o] = mix(c, water, murk); };
  const film = (k, j, rays, col = C.fin) => { const f = (k * rays) % 1; return mix(mix(col, water, 0.18 + 0.3 * j), edge, f < 0.3 ? 0.35 : 0); };
  if (s.whisker) for (const side of [1, -1]) for (let k = Math.ceil((s.whisker === 3 ? L * 0.13 : 2) * 2) - 1; k >= 0; k--) { const i = k * 0.5; put(-0.004 - (i * 0.55) / L, side * (W * 0.35 + i * 0.75 + Math.sin(phase * 0.5 + i * 0.5) * 0.5), edge); }
  if (L > 13) for (const side of [1, -1]) { if (L > 32) put(0.07, side * W * 0.62, 0xd9c98e); put(0.095, side * W * 0.62, 0x0c1016); }
  // 몸통: 등이 어둡고 옆구리로 갈수록 밝다
  const end = s.eel ? 1 : 0.84, steps = Math.ceil(L * 1.8);
  for (let i = Math.floor(steps * end); i >= 0; i--) {
    const u = i / steps, q = u / end;
    const w = s.eel ? W * Math.min(1, 0.55 + q * 6, 1.6 - q * 1.35) : Math.max(W * 0.2, W * (q < 0.3 ? Math.sqrt(1 - ((0.3 - q) / 0.315) ** 2) : 1 - 0.8 * Math.pow((q - 0.3) / 0.7, 1.45)));
    cut(u);
    for (let k = Math.floor(w * 4 + 1e-9); k >= 0; k--) {
      const v = -w + k * 0.5, o = at(v);
      if (o < 0) continue;
      const r = v / Math.max(0.5, w), a = Math.abs(r), near = r * ch;
      let c = mix(C.back, C.side, 0.12 + 0.82 * smooth(0.3, 0.92, a + near * 0.18));
      if (near > 0.72) c = mix(c, C.belly, 0.45);
      if (K) { // 비단잉어: 무늬판에서 색을 가져온다
        c = K.tex[Math.min(48, Math.max(0, Math.round(r * 15.5 + 24))) * 96 + Math.min(95, Math.floor(q * 96))];
        if (K.metal && Math.abs(near + 0.28) < 0.2) c = mix(c, 0xffffff, 0.42);
        if ((K.metal || K.gem) && hash(Math.floor(u * L * 0.6), Math.floor(v * 0.8) + Math.floor(phase * 1.5)) > (K.gem ? 0.88 : 0.95)) c = 0xffffff;
      } else c = pattern(sp, C, c, q, a * 1.05 - 0.72, L);
      if (s.scale > 0.03 && q > 0.26 && q < 0.95 && (Math.floor(u * L) + Math.round(v)) % 3 === 0) c = mix(c, edge, 0.2);
      let lit = 1 + 0.2 * Math.exp(-(((near + 0.28) / 0.2) ** 2)) - 0.16 * smooth(0.45, 1, near);   // 등에 어린 빛
      if (q > 0.225 && q < 0.255 && a > 0.4 && !s.eel) lit *= 0.72;                                  // 아가미
      if (a < 0.16 && q > 0.36 && q < 0.68 && !s.eel) lit *= 0.76;                                   // 등지느러미
      grid[o] = mix(tone(c, Math.round(lit * 10) / 10), water, murk);
    }
  }
  if (!s.eel) {
    // 꼬리지느러미: 위에서 보면 얇고, 저을 때마다 넓게 보인다
    if (s.tail === 'sword') for (let i = Math.ceil(0.75 * L) - 1; i >= 0; i--) { const k = (i * 0.4) / L; put(0.96 + k, W * 0.4 * (1 - k * 2), k > 0.24 ? edge : mix(C.fin, water, 0.1)); }             // 길게 뻗은 칼
    const len = { veil: 0.25, fan: 0.27 }[s.tail] || 0.19, n = Math.ceil(L * len * 1.8), wide = W * ({ round: 0.75, sword: 0.75, fan: 1.25 }[s.tail] || 1) * (0.8 + 0.25 * Math.sin(phase)), fork = s.tail === 'fork' || s.tail === 'veil';
    for (let i = n; i >= 0; i--) {
      const k = i / n, w = W * 0.2 + wide * Math.pow(k, 0.9);
      cut(0.81 + k * len);
      for (let j = Math.floor(w * 4 + 1e-9); j >= 0; j--) {
        const v = -w + j * 0.5;
        if (fork && Math.abs(v) <= (k - 0.5) * w * 1.5) continue;
        const o = at(v);
        if (o >= 0) grid[o] = mix(film((v / w + 1) / 2, k, 6, C.core && Math.abs(v / w) < 0.4 ? C.core : C.tail), water, murk);
      }
    }
    // 부채처럼 펼친 가슴지느러미와 배지느러미
    for (const side of [1, -1]) for (const [u0, len, flap] of PADDLES) {
      const n = Math.ceil(L * len * 1.6), open = 0.55 + flap * Math.sin(phase * 0.8 + side);
      for (let i = n; i >= 0; i--) for (let j = n; j >= 0; j--) { const a = open + (i / n) * 0.75, q = j / n, r = L * len * q * (1 - 0.3 * (i / n)); cut(u0 + (Math.sin(a) * r) / L); const o = at(side * (W * 0.75 + Math.cos(a) * r)); if (o >= 0) grid[o] = mix(film(i / n, q, 4), water, murk); }
    }
  }
  // 어두운 테두리(물빛 위에서 모습이 또렷해진다)를 두르고 가로줄로 묶는다
  const rim = mix(edge, water, 0.3 + murk * 0.6);
  out.length = 0;
  x0 = Math.max(0, x0 - 1); x1 = Math.min(GRID - 1, x1 + 1);
  for (let y = Math.max(0, y0 - 1); y <= Math.min(GRID - 1, y1 + 1); y++) {
    let from = 0, was = -1;
    for (let x = x0, o = y * GRID + x0; x <= x1 + 1; x++, o++) {
      let c = -1;
      if (x <= x1) { c = grid[o]; if (c === -1 && o >= GRID && o < GRID * GRID - GRID && (grid[o - 1] >= 0 || grid[o + 1] >= 0 || grid[o - GRID] >= 0 || grid[o + GRID] >= 0)) c = rim; }
      if (c === was) continue;
      if (was >= 0) out.push(from - HALF, y - HALF, x - from, was);
      from = x;
      was = c;
    }
  }
  for (let y = y0; y <= y1; y++) grid.fill(-1, y * GRID + x0, y * GRID + x1 + 1);
  return out;
}
const PADDLES = [[0.5, 0.08, 0.05], [0.25, 0.15, 0.12]];      // 배지느러미, 가슴지느러미 [자리, 길이, 젓는 폭]
/** 종마다 쓰는 색을 숫자로 바꿔 둔 것 */
const COLORS = new WeakMap();
function colorsOf(sp) {
  let C = COLORS.get(sp);
  if (C) return C;
  C = {};
  for (const k in sp.col) C[k] = num(sp.col[k]);
  if (sp.koi) { C.fin = sp.koi.finC ||= finOf(sp.koi.fin); C.back = sp.koi.tex[24 * 96 + 60]; C.belly = 0xffffff; }
  COLORS.set(sp, C);
  return C;
}
/** 하루를 네 때로 나눈다. */
export const phaseOf = (h) => (h >= 5 && h < 8.5 ? 'dawn' : h >= 8.5 && h < 17 ? 'day' : h >= 17 && h < 20 ? 'dusk' : 'night');

export function weightOf(sp, phase, weather) {
  return (sp.when[phase] ?? 0) * (sp.sky?.[weather] ?? 1);
}

export function pickSpecies(phase, weather, place = 'lake') {
  const list = SPECIES.filter((sp) => livesIn(sp, SPECIES.some((q) => livesIn(q, place)) ? place : 'lake')).map((sp) => [sp, weightOf(sp, phase, weather)]);
  let r = Math.random() * list.reduce((a, b) => a + b[1], 0);
  for (const [sp, wt] of list) if ((r -= wt) <= 0 && wt > 0) return sp;
  return list[0][0];
}
