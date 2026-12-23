/* three.js 와 noxe-pixel-engine 을 함께 담았다. 바닥 그림(art/bed-*.png)은 pixelcore 로 구웠다. 저작권 표시는 vendor 폴더의 LICENSE.txt 에 있다. */
var ty=Object.defineProperty;var Hd=(n,t)=>{for(var e in t)ty(n,e,{get:t[e],enumerable:!0})};var Vd=globalThis.__pack||null,Zh=globalThis.__web||"",pr=!!Vd,Ii=pr||!!Zh,Yi=n=>Vd?.[n]||new URL(n+(Zh&&`?v=${Zh}`),document.baseURI).href;var Ln=[{id:"songsari",name:"송사리",size:[2.5,4.5],px:11,depth:[.05,.3],when:{dawn:2.5,day:4,dusk:2,night:.3},power:.35,star:1,shape:{h:.19,tail:"soft",scale:.021,top:[.024,.046,.056,.064,.067,.064,.054,.042,.038],bot:[.01,.038,.071,.1,.105,.082,.055,.039,.038],fins:[[-1,.79,.87,.061,.065,.033,.04],[1,.55,.86,.069,.064,.041,.032],[1,.42,.51,.034,.031,.01,.05]]},col:{back:"#8f8460",side:"#ddd4b2",belly:"#f7f2e0",fin:"#dcd5ba",mark:"#59513a"},mark:"line"},{id:"pirami",name:"피라미",at:["lake","valley"],size:[8,16],px:17,depth:[.08,.4],when:{dawn:3,day:5,dusk:3,night:.5},power:.45,star:1,shape:{h:.2,front:.75,tail:"fork",scale:.028,top:[.012,.034,.058,.08,.09,.082,.062,.042,.036],bot:[.01,.028,.052,.075,.085,.078,.055,.038,.034],fins:[[-1,.46,.6,.1,.08,.03,.06],[1,.62,.86,.1,.08,.035,.05],[1,.44,.53,.06,.05,.02,.05]]},col:{back:"#5b7f86",side:"#b9d3cf",belly:"#eef4ea",fin:"#e6a27a",mark:"#6fb7b0"},mark:"bars"},{id:"chambung",name:"참붕어",size:[5,11],px:15,depth:[.1,.45],when:{dawn:2,day:3,dusk:2,night:.6},power:.4,star:1,shape:{h:.22,tail:"fork",scale:.025,top:[.01,.043,.071,.094,.1,.088,.065,.049,.046],bot:[.012,.046,.071,.091,.095,.084,.063,.046,.042],fins:[[-1,.46,.58,.099,.091,.041,.049],[1,.69,.79,.063,.057,.029,.036],[1,.46,.55,.056,.037,.009,.05]]},col:{back:"#676b52",side:"#b9b99a",belly:"#f0ecda",fin:"#c9c6a6",mark:"#2c3236"},mark:"line"},{id:"gaksi",name:"각시붕어",size:[3,6.5],px:13,depth:[.08,.4],when:{dawn:1.4,day:3,dusk:1,night:0},power:.35,star:2,shape:{h:.35,tail:"fork",scale:.028,top:[.011,.062,.11,.156,.171,.151,.106,.066,.058],bot:[.016,.054,.094,.134,.15,.133,.092,.056,.05],fins:[[-1,.46,.76,.081,.085,.043,.042],[1,.57,.81,.071,.076,.033,.04],[1,.42,.51,.056,.038,.01,.05]]},col:{back:"#7c8d88",side:"#d9cfd0",belly:"#f9dcd2",fin:"#f0a850",mark:"#1d86c4"},mark:"tail"},{id:"napjaru",name:"납자루",size:[5,11],px:15,depth:[.12,.45],when:{dawn:1.4,day:2.6,dusk:1.2,night:.1},power:.4,star:2,shape:{h:.29,tail:"fork",scale:.023,top:[.01,.052,.09,.127,.139,.124,.091,.062,.054],bot:[.016,.05,.082,.114,.123,.108,.077,.052,.046],fins:[[-1,.44,.72,.085,.089,.044,.044],[1,.58,.8,.073,.074,.034,.042],[1,.42,.52,.057,.039,.01,.05]]},col:{back:"#3f6c5c",side:"#93b8a4",belly:"#f3cfd0",fin:"#d8606e",mark:"#12b0a0"},mark:"tail"},{id:"beodeul",name:"버들붕어",size:[4,8],px:14,depth:[.05,.3],when:{dawn:.8,day:2,dusk:1.6,night:.2},power:.4,star:2,shape:{h:.29,tail:"veil",scale:.03,top:[.01,.052,.09,.125,.136,.13,.109,.085,.074],bot:[.011,.052,.088,.118,.128,.121,.102,.08,.07],fins:[[-1,.3,.88,.042,.08,.05,.073],[1,.34,.89,.039,.076,.049,.073],[1,.33,.42,.101,.053,.013,.05],[1,.3,.39,.008,.023,.033,.05]]},col:{back:"#28505a",side:"#4a9a98",belly:"#6fa79c",fin:"#d8745a",mark:"#0f2328"},mark:"bars"},{id:"binge",name:"빙어",size:[7,14],px:15,depth:[.15,.6],when:{dawn:1,day:1,dusk:1,night:1},sky:{clear:.04,cloudy:.04,rain:0,fog:.05,snow:9},power:.4,star:2,shape:{h:.16,front:.8,tail:"fork",scale:0,adipose:1,top:[.01,.03,.048,.062,.066,.062,.05,.036,.03],bot:[.014,.032,.05,.064,.068,.06,.044,.033,.028],fins:[[-1,.46,.58,.09,.07,.02,.05],[1,.68,.86,.055,.05,.02,.04],[1,.48,.55,.05,.04,.01,.04]]},col:{back:"#8fb0c9",side:"#d6e8f2",belly:"#ffffff",fin:"#c5dbe8",mark:"#a7d3ee"},mark:"line"},{id:"bluegill",name:"블루길",size:[10,24],px:22,depth:[.15,.55],when:{dawn:2,day:4,dusk:2,night:.3},power:.6,star:1,shape:{h:.44,front:.72,dorsal:1.2,tail:"soft",scale:.03,top:[.014,.085,.165,.225,.24,.212,.15,.085,.062],bot:[.014,.065,.125,.175,.192,.172,.12,.072,.056],fins:[[-1,.3,.62,.055,.075,.06,.03,1],[-1,.62,.87,.08,.125,.07,.08],[1,.6,.87,.06,.115,.065,.08],[1,.34,.44,.09,.08,.02,.05]]},col:{back:"#4b6a45",side:"#7f9a58",belly:"#e59a3f",fin:"#5f7d63",mark:"#35563f"},mark:"bars"},{id:"mikkuri",name:"미꾸라지",size:[9,20],px:20,depth:[.3,.8],when:{dawn:1.2,day:.4,dusk:1.2,night:2.4},sky:{rain:2.5},power:.55,star:1,shape:{h:.12,whisker:1,tail:"round",scale:0,top:[.01,.031,.043,.051,.052,.05,.046,.043,.041],bot:[.013,.035,.048,.056,.057,.053,.046,.041,.038],fins:[[-1,.56,.64,.048,.047,.026,.028],[1,.74,.8,.035,.036,.019,.023],[1,.6,.69,.027,.022,.007,.05]]},col:{back:"#6a5432",side:"#a88652",belly:"#ecd49a",fin:"#b8985a",mark:"#3a2f1c"},mark:"blotch"},{id:"moraemuji",name:"모래무지",at:["lake","valley"],size:[9,22],px:20,depth:[.15,.5],when:{dawn:1.4,day:2.4,dusk:1.2,night:.5},power:.5,star:1,shape:{h:.14,tail:"fork",scale:.019,top:[.01,.026,.051,.069,.067,.054,.042,.034,.033],bot:[.016,.039,.05,.058,.057,.047,.037,.031,.031],fins:[[-1,.36,.47,.1,.081,.031,.046],[1,.72,.78,.049,.043,.023,.027],[1,.41,.51,.039,.027,.006,.05]]},col:{back:"#8f7446",side:"#cdb07a",belly:"#f6ead0",fin:"#dcc890",mark:"#4d3b22"},mark:"row"},{id:"dongsari",name:"동사리",at:["lake","valley"],size:[8,17],px:19,depth:[.3,.8],when:{dawn:.8,day:.4,dusk:1.4,night:2.6},power:.6,star:2,shape:{h:.19,mouth:2,tail:"round",scale:.02,top:[.01,.034,.055,.075,.08,.072,.061,.053,.05],bot:[.038,.061,.079,.09,.088,.076,.061,.05,.047],fins:[[-1,.4,.54,.054,.07,.029,.025],[-1,.59,.76,.06,.079,.033,.037],[1,.64,.77,.052,.066,.03,.03]]},col:{back:"#6f5130",side:"#a67f4e",belly:"#ecd3a0",fin:"#b8925a",mark:"#2b1e10"},mark:"saddle"},{id:"kkeokji",name:"꺽지",at:["lake","valley"],size:[9,24],px:21,depth:[.35,.85],when:{dawn:1,day:.5,dusk:1.8,night:1.4},power:.75,star:2,shape:{h:.3,mouth:2,tail:"round",scale:.013,top:[.01,.055,.098,.141,.15,.13,.095,.069,.066],bot:[.039,.069,.095,.118,.123,.11,.081,.061,.058],fins:[[-1,.3,.64,.054,.062,.049,.02,1],[-1,.63,.83,.08,.109,.043,.048],[1,.65,.8,.069,.097,.039,.044],[1,.35,.44,.024,.05,.063,.05]]},col:{back:"#4a4028",side:"#7d6a3c",belly:"#cdb87e",fin:"#a08a56",mark:"#1f1a10"},mark:"bars"},{id:"euneo",name:"은어",at:["lake","valley"],size:[14,28],px:25,depth:[.1,.45],when:{dawn:5,day:.7,dusk:1,night:0},power:.7,star:2,shape:{h:.2,front:.8,tail:"fork",scale:.02,adipose:1,top:[.012,.04,.064,.082,.087,.08,.064,.043,.036],bot:[.012,.034,.058,.08,.087,.078,.055,.04,.034],fins:[[-1,.42,.58,.135,.11,.04,.05],[1,.66,.88,.075,.085,.05,.05],[1,.46,.55,.07,.06,.02,.05]]},col:{back:"#617a4c",side:"#cfd8b4",belly:"#f6f3e4",fin:"#e8c95a",mark:"#f0c64a"},mark:"cheek"},{id:"dongja",name:"동자개",size:[12,30],px:25,depth:[.45,.95],when:{dawn:.8,day:.2,dusk:1.4,night:4},sky:{rain:1.6},power:.8,star:1,shape:{h:.21,whisker:3,tail:"fork",scale:0,top:[.01,.042,.074,.098,.094,.074,.055,.043,.042],bot:[.026,.052,.076,.09,.083,.065,.048,.038,.037],fins:[[-1,.3,.4,.103,.082,.031,.044],[-1,.63,.77,.018,.029,.01,.029],[1,.61,.82,.049,.051,.024,.026],[1,.47,.56,.038,.029,.007,.05]]},col:{back:"#3a341c",side:"#b8902f",belly:"#f6e08e",fin:"#a8903e",mark:"#221d10"},mark:"block"},{id:"kkeuri",name:"끄리",size:[14,34],px:27,depth:[.15,.6],when:{dawn:1.8,day:1.6,dusk:2.4,night:.2},power:.85,star:2,shape:{h:.21,mouth:2,tail:"fork",scale:.02,top:[.018,.046,.069,.088,.091,.079,.06,.045,.042],bot:[.027,.057,.079,.096,.099,.085,.061,.043,.04],fins:[[-1,.48,.58,.084,.075,.033,.046],[1,.66,.82,.062,.094,.027,.053],[1,.46,.55,.047,.031,.007,.05]]},col:{back:"#3a4c70",side:"#8fa3c4",belly:"#f08a4a",fin:"#f0a070",mark:"#6d7fd0"},mark:"none"},{id:"bungeo",name:"붕어",size:[12,38],px:27,depth:[.4,.95],when:{dawn:3,day:3,dusk:3,night:2},power:.7,star:1,shape:{h:.38,front:.72,dorsal:1.1,tail:"fork",scale:.036,top:[.016,.06,.125,.188,.202,.17,.118,.076,.06],bot:[.016,.048,.095,.142,.158,.142,.1,.066,.055],fins:[[-1,.38,.76,.115,.09,.05,.05],[1,.7,.84,.09,.07,.025,.05],[1,.42,.52,.08,.07,.02,.05]]},col:{back:"#6d6137",side:"#b59a55",belly:"#ecdcae",fin:"#8f7440",mark:"#8c7643"},mark:"scales"},{id:"tteok",name:"떡붕어",size:[18,50],px:33,depth:[.35,.9],when:{dawn:2,day:2,dusk:2,night:1},power:.85,star:1,shape:{h:.41,tail:"fork",scale:.027,top:[.01,.062,.12,.185,.21,.187,.13,.08,.068],bot:[.021,.054,.091,.137,.158,.144,.099,.068,.066],fins:[[-1,.46,.85,.113,.072,.043,.053],[1,.74,.85,.091,.069,.036,.05],[1,.45,.54,.081,.054,.014,.05]]},col:{back:"#56604f",side:"#b3b69c",belly:"#f6f5ea",fin:"#9aa392",mark:"#7e8670"},mark:"scales"},{id:"trout",name:"무지개송어",at:["lake","valley"],size:[20,62],px:35,depth:[.2,.6],when:{dawn:2.2,day:1.2,dusk:1.6,night:.2},sky:{rain:1.8},leap:!0,power:1.1,star:2,shape:{h:.25,front:.76,tail:"soft",scale:.016,adipose:1,top:[.018,.054,.085,.112,.12,.11,.084,.058,.05],bot:[.02,.05,.082,.112,.122,.108,.076,.054,.048],fins:[[-1,.4,.58,.105,.09,.045,.05],[1,.68,.82,.09,.07,.03,.05],[1,.5,.6,.07,.06,.02,.05]]},col:{back:"#4f6f63",side:"#b7c4b6",belly:"#f3efe6",fin:"#c98a72",mark:"#e0707c"},mark:"trout"},{id:"bass",name:"배스",size:[22,58],px:36,depth:[.25,.75],when:{dawn:2,day:1.5,dusk:3,night:.6},power:1.05,star:2,shape:{h:.3,front:.74,dorsal:1,mouth:2,tail:"soft",scale:.024,top:[.02,.055,.096,.136,.15,.132,.095,.062,.052],bot:[.03,.072,.108,.14,.146,.126,.082,.057,.05],fins:[[-1,.32,.55,.07,.065,.02,.03,1],[-1,.57,.8,.08,.115,.05,.07],[1,.64,.8,.06,.095,.04,.06],[1,.34,.44,.08,.07,.02,.05]]},col:{back:"#3f5a38",side:"#86a05f",belly:"#eef0d6",fin:"#58724a",mark:"#2f4632"},mark:"line"},{id:"nuchi",name:"누치",size:[20,58],px:36,depth:[.3,.8],when:{dawn:1.6,day:2.2,dusk:1.4,night:.5},sky:{rain:1.8},power:1.05,star:2,shape:{h:.2,tail:"fork",scale:.02,top:[.01,.036,.066,.09,.097,.084,.062,.045,.041],bot:[.014,.042,.061,.076,.081,.072,.055,.04,.038],fins:[[-1,.41,.55,.116,.07,.031,.046],[1,.72,.8,.071,.053,.026,.034],[1,.46,.55,.057,.04,.01,.05]]},col:{back:"#505c50",side:"#b3bcb2",belly:"#f5f5ee",fin:"#d8c08c",mark:"#7d897c"},mark:"none"},{id:"ssogari",name:"쏘가리",at:["lake","valley"],size:[20,52],px:34,depth:[.5,.95],when:{dawn:1.2,day:.4,dusk:3,night:1.2},power:1.15,star:3,shape:{h:.34,front:.7,dorsal:1.35,mouth:2,tail:"round",scale:.016,top:[.014,.058,.118,.175,.182,.152,.105,.066,.054],bot:[.032,.07,.1,.132,.142,.128,.09,.06,.05],fins:[[-1,.27,.6,.09,.08,.04,.03,1],[-1,.6,.84,.09,.125,.06,.07],[1,.66,.83,.075,.11,.05,.06],[1,.34,.44,.095,.08,.02,.05]]},col:{back:"#7a5a24",side:"#d0a03c",belly:"#f3e3b0",fin:"#b98834",mark:"#3f2c17"},mark:"leopard"},{id:"gangjunchi",name:"강준치",size:[30,95],px:47,depth:[.35,.9],when:{dawn:1.6,day:.6,dusk:2,night:.9},power:1.15,star:2,shape:{h:.18,tail:"fork",scale:.016,top:[.018,.033,.048,.062,.064,.057,.046,.038,.036],bot:[.026,.053,.076,.094,.095,.081,.057,.04,.036],fins:[[-1,.5,.57,.088,.056,.021,.044],[1,.64,.86,.064,.039,.021,.031],[1,.42,.52,.039,.025,.006,.05]]},col:{back:"#4b5f6b",side:"#b9c7ce",belly:"#f8fafb",fin:"#a3b0b3",mark:"#7f9aa8"},mark:"none"},{id:"carp",name:"잉어",size:[35,92],px:46,depth:[.6,1],when:{dawn:2,day:1.6,dusk:1.6,night:1},power:1.3,star:2,shape:{h:.31,front:.72,dorsal:1,whisker:1,tail:"fork",scale:.036,top:[.016,.056,.108,.156,.165,.145,.104,.068,.056],bot:[.02,.048,.084,.122,.135,.122,.086,.06,.052],fins:[[-1,.36,.78,.11,.07,.04,.05],[1,.72,.84,.085,.065,.025,.05],[1,.42,.52,.075,.065,.02,.05]]},col:{back:"#5d4a2b",side:"#a47c3c",belly:"#e9cf90",fin:"#a65e35",mark:"#7c5c2f"},mark:"scales"},{id:"hyangeo",name:"향어",size:[32,80],px:44,depth:[.55,1],when:{dawn:1.2,day:1,dusk:1.2,night:.8},power:1.25,star:2,shape:{h:.33,whisker:1,tail:"fork",scale:.06,top:[.01,.053,.098,.145,.166,.15,.108,.072,.063],bot:[.019,.048,.078,.117,.134,.125,.088,.059,.056],fins:[[-1,.42,.81,.101,.062,.04,.049],[1,.74,.83,.084,.067,.033,.045],[1,.45,.54,.076,.05,.013,.05]]},col:{back:"#4a4320",side:"#9a7a38",belly:"#f0cc85",fin:"#a87838",mark:"#e2bd6c"},mark:"plates"},{id:"megi",name:"메기",size:[30,95],px:48,depth:[.75,1],when:{dawn:.6,day:.1,dusk:1,night:5},sky:{rain:1.8},power:1.35,star:2,shape:{h:.24,front:.6,dorsal:.4,whisker:3,mouth:2,tail:"round",scale:0,top:[.022,.052,.07,.082,.08,.068,.054,.042,.03],bot:[.026,.06,.09,.118,.11,.076,.055,.042,.03],fins:[[-1,.29,.35,.075,.06,.02,.04],[1,.45,.97,.05,.062,.045,.03],[1,.37,.44,.055,.05,.02,.04]]},col:{back:"#34392f",side:"#5b6149",belly:"#c9c6a4",fin:"#454b3b",mark:"#454a38"},mark:"blotch"},{id:"jangeo",name:"뱀장어",size:[40,100],px:52,depth:[.8,1],when:{dawn:.3,day:.05,dusk:.6,night:2},sky:{rain:5},power:1.2,star:3,shape:{h:.085,front:.45,eel:!0,tail:"none",scale:0,top:[.01,.02,.026,.03,.031,.03,.027,.02,.005],bot:[.01,.02,.027,.033,.034,.031,.026,.018,.005],fins:[[-1,.32,1,.012,.02,.016,.01],[1,.42,1,.012,.02,.016,.01]]},col:{back:"#3c4431",side:"#68704a",belly:"#ddd59d",fin:"#4d5539",mark:"#68704a"},mark:"none"},{id:"gamulchi",name:"가물치",size:[35,90],px:48,depth:[.2,.7],when:{dawn:.8,day:.9,dusk:1.4,night:.7},power:1.35,star:3,shape:{h:.16,mouth:2,tail:"round",scale:.016,top:[.01,.031,.048,.062,.068,.067,.059,.049,.044],bot:[.028,.048,.065,.075,.076,.071,.06,.047,.041],fins:[[-1,.33,.96,.043,.047,.021,.019],[1,.51,.95,.037,.04,.017,.018],[1,.36,.45,.027,.023,.007,.05],[1,.3,.4,.003,.023,.04,.05]]},col:{back:"#41452c",side:"#7d7b52",belly:"#e2dab8",fin:"#77754c",mark:"#15170d"},mark:"spots"},{id:"choeo",name:"초어",size:[45,110],px:52,depth:[.3,.85],when:{dawn:.8,day:1.6,dusk:1,night:.2},power:1.45,star:3,shape:{h:.2,tail:"fork",scale:.032,top:[.01,.046,.072,.091,.097,.087,.069,.053,.051],bot:[.019,.051,.069,.085,.09,.082,.065,.05,.048],fins:[[-1,.47,.57,.097,.081,.036,.046],[1,.77,.84,.067,.057,.029,.035],[1,.49,.58,.059,.04,.01,.05]]},col:{back:"#555a30",side:"#aba05c",belly:"#f3e9c0",fin:"#94915a",mark:"#474c28"},mark:"scales"},{id:"baengnyeon",name:"백련어",size:[45,105],px:52,depth:[.5,1],when:{dawn:.8,day:1.5,dusk:.8,night:.3},sky:{cloudy:1.6},power:1.4,star:3,shape:{h:.32,tail:"fork",scale:.012,top:[.01,.06,.098,.128,.136,.121,.09,.063,.057],bot:[.036,.078,.119,.152,.157,.134,.094,.063,.055],fins:[[-1,.49,.57,.089,.064,.029,.046],[1,.67,.81,.084,.057,.027,.039],[1,.47,.56,.05,.034,.009,.05]]},col:{back:"#516160",side:"#b6c2c0",belly:"#f7f9f8",fin:"#93a09d",mark:"#7f8f8e"},mark:"none"},{id:"cheolgap",name:"철갑상어",size:[50,130],px:58,depth:[.7,1],when:{dawn:.5,day:.15,dusk:.5,night:.6},sky:{fog:5},power:1.5,star:3,shape:{h:.13,tail:"fork",scale:0,top:[.01,.017,.038,.062,.065,.057,.039,.024,.018],bot:[.01,.017,.033,.05,.052,.044,.03,.019,.014],fins:[[-1,.73,.83,.062,.04,.016,.038],[1,.8,.86,.038,.032,.013,.028],[1,.66,.74,.029,.024,.007,.05]]},col:{back:"#434f5b",side:"#7f8990",belly:"#f2efe0",fin:"#87929a",mark:"#f0ead4"},mark:"row"},{id:"whitecloud",name:"백운산피라미",at:["valley"],size:[2,4],px:11,depth:[.05,.35],when:{dawn:2,day:2.4,dusk:1.4,night:.1},sky:{cloudy:1.8,fog:1.8},power:.3,star:1,shape:{h:.22,tail:"fork",scale:.026,top:[.01,.043,.066,.087,.095,.086,.063,.044,.038],bot:[.017,.044,.068,.093,.102,.09,.06,.041,.037],fins:[[-1,.48,.6,.096,.078,.039,.047],[1,.62,.8,.057,.054,.016,.057],[1,.47,.56,.063,.041,.011,.05]]},col:{back:"#54442f",side:"#b08a62",belly:"#f8e8d0",fin:"#f0b440",core:"#e23a26"},mark:"line"},{id:"zebradanio",name:"제브라다니오",at:["valley"],size:[2.5,5],px:12,depth:[.05,.35],when:{dawn:2,day:2.8,dusk:1.6,night:.2},power:.35,star:1,shape:{h:.21,tail:"fork",scale:.01,top:[.01,.042,.065,.085,.094,.084,.062,.043,.038],bot:[.016,.043,.067,.091,.1,.088,.059,.04,.037],fins:[[-1,.48,.6,.089,.073,.037,.047],[1,.6,.83,.069,.065,.019,.066],[1,.47,.56,.063,.041,.011,.05]]},col:{back:"#8f8250",side:"#e6cc80",belly:"#fbf0c4",fin:"#f2e4b0"},mark:"stripes"},{id:"guppy",name:"구피",at:["valley"],size:[2,5],px:13,depth:[.03,.3],when:{dawn:1.6,day:3,dusk:1.6,night:.1},power:.3,star:1,shape:{h:.18,tail:"fan",scale:.021,top:[.022,.043,.055,.065,.068,.063,.053,.041,.037],bot:[.01,.034,.065,.09,.089,.063,.045,.034,.035],fins:[[-1,.56,.67,.116,.123,.062,.091],[1,.6,.68,.055,.051,.033,.038],[1,.42,.51,.034,.031,.01,.05]]},col:{back:"#5f6050",side:"#a8b89a",belly:"#f2e4c0",fin:"#ff8a26"},mark:"tail"},{id:"darter",name:"무지개다터",at:["valley"],size:[3.5,7.5],px:13,depth:[.2,.6],when:{dawn:1.2,day:2.2,dusk:1,night:.2},power:.4,star:2,shape:{h:.18,tail:"round",scale:.024,top:[.01,.031,.052,.074,.082,.071,.058,.05,.046],bot:[.031,.051,.066,.078,.079,.07,.056,.046,.043],fins:[[-1,.33,.58,.052,.069,.028,.025],[-1,.62,.8,.057,.075,.031,.037],[1,.64,.77,.049,.062,.028,.03],[1,.34,.43,.04,.032,.007,.05],[1,.34,.43,.001,.031,.067,.05]]},col:{back:"#4f5236",side:"#d8883e",belly:"#f6b468",fin:"#f0803a"},mark:"rungs"},{id:"hillstream",name:"힐스트림로치",at:["valley"],size:[3.5,7],px:13,depth:[.1,.5],when:{dawn:1,day:1.8,dusk:1,night:.4},power:.4,star:2,shape:{h:.09,tail:"round",scale:0,top:[.01,.033,.048,.052,.049,.041,.033,.027,.023],bot:[.011,.027,.032,.034,.035,.032,.028,.025,.023],fins:[[-1,.4,.52,.068,.067,.037,.036],[1,.72,.78,.035,.036,.019,.023],[1,.4,.49,.04,.039,.011,.05]]},col:{back:"#221f17",side:"#453b24",belly:"#d8c68a",fin:"#d2bc68"},mark:"dots"},{id:"zebrapleco",name:"제브라플레코",at:["valley"],size:[4,9],px:14,depth:[.5,1],when:{dawn:.3,day:.05,dusk:.6,night:1.4},power:.4,star:3,shape:{h:.15,adipose:1,tail:"round",scale:0,top:[.01,.041,.072,.086,.077,.059,.048,.039,.033],bot:[.023,.037,.046,.047,.042,.036,.033,.029,.028],fins:[[-1,.28,.44,.137,.104,.036,.061],[1,.69,.74,.037,.036,.017,.022],[1,.44,.53,.039,.032,.008,.05]]},col:{back:"#1c1a20",side:"#2a262e",belly:"#e6e2d8",fin:"#e8e4da"},mark:"zebra"},{id:"geumgang",name:"금강모치",at:["valley"],size:[5,11],px:15,depth:[.15,.7],when:{dawn:2.4,day:3.2,dusk:2,night:.4},power:.4,star:1,shape:{h:.19,tail:"soft",scale:.012,top:[.01,.042,.066,.084,.088,.077,.06,.047,.043],bot:[.014,.045,.066,.082,.085,.073,.057,.044,.041],fins:[[-1,.48,.59,.069,.07,.033,.045],[1,.67,.76,.065,.059,.03,.035],[1,.45,.54,.046,.033,.007,.05]]},col:{back:"#5f5836",side:"#cfb676",belly:"#fcf7e6",fin:"#f2d28a"},mark:"line"},{id:"beodeulchi",name:"버들치",at:["valley"],size:[6,14],px:16,depth:[.08,.5],when:{dawn:3,day:5,dusk:3,night:1},power:.45,star:1,shape:{h:.2,tail:"soft",scale:.012,top:[.01,.043,.068,.086,.09,.079,.062,.049,.045],bot:[.015,.046,.068,.084,.087,.076,.059,.045,.042],fins:[[-1,.48,.59,.069,.07,.033,.045],[1,.67,.76,.065,.059,.03,.035],[1,.45,.54,.046,.033,.007,.05]]},col:{back:"#6a5836",side:"#b2915a",belly:"#f4e4bc",fin:"#d9bf84",mark:"#4a3b22"},mark:"speck"},{id:"swiri",name:"쉬리",at:["valley"],size:[6,13],px:16,depth:[.15,.6],when:{dawn:2.5,day:4,dusk:2,night:.2},power:.45,star:2,shape:{h:.13,tail:"fork",scale:.016,top:[.01,.029,.05,.061,.061,.052,.042,.034,.033],bot:[.015,.039,.051,.058,.057,.048,.038,.031,.03],fins:[[-1,.4,.51,.078,.071,.033,.045],[1,.67,.74,.052,.047,.023,.031],[1,.44,.53,.038,.027,.006,.05]]},col:{back:"#4a4238",side:"#a47c4a",belly:"#f7f5ee",fin:"#f4dc9a",mark:"#2f3f9c"},mark:"swiri"},{id:"tunggari",name:"퉁가리",at:["valley"],size:[6,13],px:16,depth:[.35,.9],when:{dawn:.6,day:.15,dusk:1.4,night:4},power:.5,star:2,shape:{h:.12,whisker:3,tail:"round",scale:0,top:[.01,.029,.045,.055,.056,.052,.048,.043,.04],bot:[.027,.044,.054,.058,.055,.049,.044,.04,.038],fins:[[-1,.27,.35,.05,.047,.02,.035],[-1,.56,.9,.014,.026,.014,.033],[1,.63,.79,.042,.045,.021,.025],[1,.44,.53,.029,.023,.006,.05]]},col:{back:"#7a5220",side:"#c98a2e",belly:"#f9dc8c",fin:"#d89a3a",mark:"#7a4d18"},mark:"blotch"},{id:"denison",name:"데니소니바브",at:["valley"],size:[5,13],px:16,depth:[.1,.5],when:{dawn:.9,day:2.2,dusk:1,night:.1},power:.5,star:2,shape:{h:.23,tail:"fork",scale:.027,top:[.011,.047,.072,.096,.105,.095,.069,.048,.042],bot:[.017,.045,.07,.094,.104,.092,.061,.042,.038],fins:[[-1,.48,.6,.114,.093,.047,.053],[1,.68,.76,.052,.049,.015,.051],[1,.47,.56,.063,.041,.011,.05]]},col:{back:"#546a68",side:"#c8d2ce",belly:"#ffffff",fin:"#f0ead6"},mark:"line"},{id:"baegasari",name:"배가사리",at:["valley"],size:[6,14],px:17,depth:[.15,.55],when:{dawn:1.6,day:2.8,dusk:1.4,night:.3},power:.45,star:1,shape:{h:.15,tail:"fork",scale:.019,top:[.01,.028,.057,.076,.074,.06,.046,.037,.036],bot:[.017,.04,.051,.059,.058,.048,.038,.032,.032],fins:[[-1,.36,.52,.172,.14,.054,.052],[1,.72,.78,.049,.043,.023,.027],[1,.41,.51,.039,.027,.006,.05]]},col:{back:"#5b4527",side:"#b88f54",belly:"#f7e8c6",fin:"#e68a4a"},mark:"row"},{id:"swordtail",name:"소드테일",at:["valley"],size:[5,14],px:17,depth:[.05,.4],when:{dawn:1.4,day:2.4,dusk:1.4,night:.1},power:.45,star:1,shape:{h:.2,tail:"sword",scale:.012,top:[.024,.046,.06,.073,.079,.076,.065,.052,.047],bot:[.01,.037,.07,.098,.103,.08,.059,.046,.047],fins:[[-1,.42,.6,.122,.129,.066,.059],[1,.6,.7,.062,.058,.037,.045],[1,.42,.51,.037,.034,.011,.05]]},col:{back:"#3f6246",side:"#9cc890",belly:"#e4efc4",fin:"#f6c640"},mark:"line"},{id:"susu",name:"수수미꾸리",at:["valley"],size:[7,15],px:18,depth:[.2,.7],when:{dawn:1.2,day:1.6,dusk:1.4,night:1},power:.45,star:2,shape:{h:.11,whisker:1,tail:"round",scale:0,top:[.01,.028,.04,.047,.048,.046,.042,.039,.038],bot:[.012,.032,.044,.051,.052,.048,.042,.038,.035],fins:[[-1,.56,.64,.048,.047,.026,.028],[1,.74,.8,.035,.036,.019,.023],[1,.6,.69,.027,.022,.007,.05]]},col:{back:"#8f5e20",side:"#e2a52e",belly:"#fbdf8c",fin:"#f8d070"},mark:"rungs"},{id:"dukjung",name:"둑중개",at:["valley"],size:[7,16],px:18,depth:[.3,.85],when:{dawn:.9,day:.4,dusk:1.4,night:2.6},power:.5,star:2,shape:{h:.18,mouth:2,tail:"round",scale:0,top:[.01,.036,.06,.078,.076,.063,.05,.041,.037],bot:[.039,.063,.082,.087,.077,.061,.047,.038,.035],fins:[[-1,.4,.54,.042,.055,.022,.025],[-1,.57,.91,.048,.063,.026,.037],[1,.6,.89,.041,.053,.024,.03]]},col:{back:"#3d3d24",side:"#857d48",belly:"#ece2b4",fin:"#bdb070"},mark:"saddle"},{id:"chamgal",name:"참갈겨니",at:["valley"],size:[9,20],px:19,depth:[.08,.5],when:{dawn:2.6,day:3.6,dusk:2.4,night:.3},power:.5,star:1,shape:{h:.21,tail:"fork",scale:.021,top:[.01,.043,.066,.087,.095,.086,.063,.044,.038],bot:[.016,.042,.066,.089,.098,.087,.058,.039,.036],fins:[[-1,.48,.6,.104,.085,.043,.053],[1,.64,.81,.091,.085,.025,.082],[1,.47,.56,.063,.041,.011,.05]]},col:{back:"#435a48",side:"#e2cf86",belly:"#f6a35c",fin:"#f4a244"},mark:"line"},{id:"nopili",name:"노필리망둑",at:["valley"],size:[7,19],px:19,depth:[.2,.7],when:{dawn:.9,day:1.3,dusk:.9,night:.2},sky:{rain:3},power:.55,star:3,shape:{h:.15,tail:"round",scale:.015,top:[.01,.039,.052,.065,.066,.059,.05,.044,.042],bot:[.035,.053,.063,.071,.07,.061,.05,.041,.04],fins:[[-1,.34,.46,.063,.083,.034,.027],[-1,.51,.87,.055,.072,.03,.037],[1,.53,.86,.04,.051,.023,.03],[1,.34,.43,.036,.029,.006,.05],[1,.34,.43,.001,.028,.06,.05]]},col:{back:"#334446",side:"#5f8a86",belly:"#dccfae",fin:"#d87850",tail:"#5a9a98"},mark:"rungs"},{id:"koaro",name:"코아로",at:["valley"],size:[9,28],px:23,depth:[.2,.8],when:{dawn:.6,day:.2,dusk:1.3,night:2.4},sky:{rain:2},power:.55,star:2,shape:{h:.11,tail:"round",scale:0,top:[.01,.031,.044,.05,.05,.045,.038,.033,.029],bot:[.013,.035,.047,.053,.053,.047,.038,.032,.027],fins:[[-1,.69,.79,.06,.059,.032,.033],[1,.7,.8,.048,.048,.025,.026],[1,.6,.69,.032,.026,.009,.05]]},col:{back:"#2e2c1f",side:"#5c5234",belly:"#c8b478",fin:"#b89a56"},mark:"blotch"},{id:"clownloach",name:"클라운로치",at:["valley"],size:[9,30],px:25,depth:[.35,.9],when:{dawn:.7,day:.3,dusk:1.5,night:2},power:.7,star:2,shape:{h:.24,whisker:1,tail:"fork",scale:.007,top:[.01,.04,.081,.115,.126,.105,.079,.059,.056],bot:[.015,.046,.07,.09,.095,.087,.07,.053,.052],fins:[[-1,.4,.53,.1,.06,.027,.046],[1,.72,.8,.075,.056,.027,.034],[1,.46,.55,.057,.04,.01,.05]]},col:{back:"#b04f18",side:"#f8962a",belly:"#fcb850",fin:"#ee5a20"},mark:"belts"},{id:"sancheoneo",name:"산천어",at:["valley"],size:[14,34],px:26,depth:[.2,.8],when:{dawn:3,day:2,dusk:3,night:.5},sky:{rain:1.8},leap:!0,power:.95,star:2,shape:{h:.24,adipose:1,tail:"soft",scale:.007,top:[.01,.046,.076,.1,.108,.094,.07,.05,.049],bot:[.021,.05,.077,.102,.108,.093,.066,.047,.046],fins:[[-1,.45,.59,.081,.075,.037,.049],[1,.69,.81,.073,.06,.029,.039],[1,.52,.61,.059,.039,.01,.05]]},col:{back:"#56654c",side:"#c2b78c",belly:"#f7ecd8",fin:"#e8a468",mark:"#3c5e7e"},mark:"parr"},{id:"goldtrout",name:"황금송어",at:["valley"],size:[13,42],px:28,depth:[.2,.7],when:{dawn:1,day:1.2,dusk:.7,night:.1},sky:{clear:1.6},power:.85,star:3,shape:{h:.24,adipose:1,tail:"soft",scale:.007,top:[.01,.044,.073,.097,.105,.093,.07,.052,.05],bot:[.022,.049,.076,.101,.109,.095,.067,.048,.047],fins:[[-1,.46,.6,.079,.074,.036,.049],[1,.7,.81,.07,.057,.027,.039],[1,.53,.62,.059,.039,.01,.05]]},col:{back:"#7f6c30",side:"#eeb02c",belly:"#fbd560",fin:"#f08a3c",tail:"#e4ac44"},mark:"line"},{id:"eoreumchi",name:"어름치",at:["valley"],size:[15,42],px:30,depth:[.4,.95],when:{dawn:1.4,day:1,dusk:1.4,night:.4},power:.8,star:3,shape:{h:.21,tail:"fork",scale:.02,top:[.01,.038,.07,.096,.103,.089,.066,.048,.043],bot:[.015,.044,.065,.081,.086,.076,.058,.042,.04],fins:[[-1,.41,.55,.116,.07,.031,.046],[1,.72,.8,.071,.053,.026,.034],[1,.46,.55,.057,.04,.01,.05]]},col:{back:"#565440",side:"#bcb48e",belly:"#f7f3e2",fin:"#ece2b8"},mark:"dots"},{id:"brook",name:"브룩송어",at:["valley"],size:[14,48],px:31,depth:[.2,.75],when:{dawn:1.6,day:1,dusk:1.5,night:.4},power:.9,star:2,shape:{h:.24,adipose:1,tail:"soft",scale:.007,top:[.01,.045,.074,.098,.106,.094,.07,.052,.05],bot:[.022,.049,.076,.102,.11,.096,.068,.049,.047],fins:[[-1,.46,.6,.079,.074,.036,.049],[1,.7,.81,.07,.057,.027,.039],[1,.53,.62,.059,.039,.01,.05]]},col:{back:"#31412c",side:"#6f7a48",belly:"#f0a05a",fin:"#ee7a34",tail:"#b09058"},mark:"speck"},{id:"hwangeo",name:"황어",at:["valley"],size:[18,48],px:32,depth:[.2,.7],when:{dawn:1.6,day:1.2,dusk:1.6,night:.3},sky:{rain:2.2},power:.85,star:2,shape:{h:.2,tail:"fork",scale:.013,top:[.01,.035,.065,.089,.095,.082,.061,.044,.04],bot:[.015,.044,.063,.079,.084,.075,.057,.042,.039],fins:[[-1,.41,.55,.107,.064,.029,.046],[1,.72,.8,.082,.061,.03,.034],[1,.46,.55,.057,.04,.01,.05]]},col:{back:"#2a363e",side:"#8f9ca2",belly:"#ea8a5c",fin:"#f0905a",tail:"#c08a62"},mark:"line"},{id:"grayling",name:"북극사루기",at:["valley"],size:[20,58],px:34,depth:[.25,.8],when:{dawn:1.4,day:1.2,dusk:1.4,night:.2},sky:{snow:2.2},power:.95,star:2,shape:{h:.21,adipose:1,tail:"soft",scale:.015,top:[.01,.041,.068,.089,.097,.086,.064,.048,.046],bot:[.019,.043,.067,.089,.096,.084,.06,.043,.041],fins:[[-1,.29,.56,.115,.16,.064,.068],[1,.7,.81,.07,.057,.027,.039],[1,.53,.62,.079,.053,.013,.05]]},col:{back:"#404662",side:"#9c98b8",belly:"#e2dce0",fin:"#a08ac0"},mark:"speck"},{id:"brown",name:"브라운송어",at:["valley"],size:[18,75],px:38,depth:[.3,.85],when:{dawn:1.5,day:.6,dusk:1.7,night:1},sky:{cloudy:1.6},leap:!0,power:1.1,star:2,shape:{h:.23,adipose:1,tail:"soft",scale:.007,top:[.01,.044,.072,.095,.103,.091,.068,.051,.049],bot:[.021,.048,.074,.099,.106,.094,.066,.047,.046],fins:[[-1,.46,.6,.079,.074,.036,.049],[1,.7,.81,.07,.057,.027,.039],[1,.53,.62,.059,.039,.01,.05]]},col:{back:"#645026",side:"#d8a444",belly:"#fae6a4",fin:"#dca04a"},mark:"speck"},{id:"yeolmogeo",name:"열목어",at:["valley"],size:[25,75],px:40,depth:[.45,1],when:{dawn:2,day:.7,dusk:1.6,night:.8},sky:{snow:2.5,fog:1.6},power:1.3,star:3,shape:{h:.22,adipose:1,tail:"soft",scale:.008,top:[.01,.045,.073,.094,.1,.087,.066,.05,.048],bot:[.014,.049,.074,.094,.099,.086,.063,.046,.045],fins:[[-1,.44,.59,.079,.075,.037,.05],[1,.7,.81,.076,.061,.029,.041],[1,.52,.61,.059,.039,.01,.05]]},col:{back:"#4f4048",side:"#a07c78",belly:"#f0dccc",fin:"#d07a68",mark:"#1c1418"},mark:"speck"},{id:"arcchar",name:"북극곤들매기",at:["valley"],size:[25,80],px:40,depth:[.4,1],when:{dawn:1,day:.7,dusk:1,night:.8},sky:{snow:4},power:1.1,star:3,shape:{h:.23,adipose:1,tail:"soft",scale:.007,top:[.01,.043,.07,.093,.101,.089,.067,.05,.048],bot:[.021,.047,.073,.097,.104,.092,.065,.046,.045],fins:[[-1,.46,.6,.079,.074,.036,.049],[1,.7,.81,.07,.057,.027,.039],[1,.53,.62,.059,.039,.01,.05]]},col:{back:"#3a5358",side:"#d8683c",belly:"#ff7a34",fin:"#f05c26",tail:"#8a7a70"},mark:"dots"},{id:"hongyeon",name:"홍연어",at:["valley"],size:[45,84],px:42,depth:[.3,.9],when:{dawn:1,day:.9,dusk:1.2,night:.3},sky:{rain:2.6},leap:!0,power:1.25,star:3,shape:{h:.27,adipose:1,mouth:2,tail:"soft",scale:.007,top:[.01,.045,.076,.126,.135,.105,.074,.053,.05],bot:[.023,.051,.077,.1,.107,.095,.067,.048,.047],fins:[[-1,.46,.6,.079,.074,.036,.049],[1,.7,.81,.07,.057,.027,.039],[1,.53,.62,.059,.039,.01,.05]]},col:{back:"#8a161a",side:"#dc3a2c",belly:"#f08a6a",fin:"#b8322c"},mark:"hood"},{id:"tigerfish",name:"타이거피시",at:["valley"],size:[30,95],px:46,depth:[.3,.85],when:{dawn:1,day:.7,dusk:1.2,night:.2},power:1.4,star:3,shape:{h:.22,mouth:2,tail:"fork",scale:.023,top:[.018,.046,.071,.091,.094,.082,.061,.046,.042],bot:[.027,.057,.08,.098,.101,.086,.063,.044,.041],fins:[[-1,.48,.58,.084,.075,.033,.046],[1,.66,.82,.062,.094,.027,.053],[1,.46,.55,.047,.031,.007,.05]]},col:{back:"#4a5a64",side:"#b4bfc2",belly:"#f2f4f2",fin:"#f07a2c"},mark:"stripes"},{id:"payara",name:"파야라",at:["valley"],size:[35,100],px:47,depth:[.5,1],when:{dawn:.8,day:.2,dusk:1,night:.9},power:1.35,star:3,shape:{h:.18,adipose:1,mouth:2,tail:"fork",scale:.016,top:[.018,.034,.05,.064,.065,.057,.046,.037,.035],bot:[.029,.058,.082,.099,.097,.081,.057,.039,.035],fins:[[-1,.52,.62,.096,.062,.024,.044],[1,.6,.89,.067,.041,.022,.031],[1,.42,.52,.039,.025,.006,.05]]},col:{back:"#4c5a76",side:"#b2bed0",belly:"#f4f8fb",fin:"#8f98ac"},mark:"cheek"},{id:"marble",name:"대리석송어",at:["valley"],size:[28,105],px:48,depth:[.5,1],when:{dawn:.6,day:.2,dusk:.9,night:1.2},sky:{rain:1.6},power:1.3,star:3,shape:{h:.22,adipose:1,mouth:2,tail:"soft",scale:.007,top:[.01,.042,.069,.091,.099,.087,.066,.049,.047],bot:[.02,.046,.071,.095,.102,.09,.064,.045,.044],fins:[[-1,.46,.6,.079,.074,.036,.049],[1,.7,.81,.07,.057,.027,.039],[1,.53,.62,.059,.039,.01,.05]]},col:{back:"#42442e",side:"#9a9058",belly:"#f0e4b8",fin:"#bcae6e"},mark:"marble"},{id:"dorado",name:"골든도라도",at:["valley"],size:[35,105],px:48,depth:[.35,.9],when:{dawn:.8,day:.8,dusk:1,night:.2},leap:!0,power:1.45,star:3,shape:{h:.24,adipose:1,mouth:2,tail:"fork",scale:.017,top:[.01,.039,.07,.1,.11,.098,.072,.052,.051],bot:[.027,.056,.082,.101,.105,.094,.068,.049,.048],fins:[[-1,.42,.55,.101,.065,.025,.044],[1,.66,.86,.07,.042,.024,.031],[1,.42,.52,.039,.025,.006,.05]]},col:{back:"#8a661c",side:"#f0b02a",belly:"#fcd868",fin:"#ee8428",core:"#15120e"},mark:"stripes"},{id:"mahseer",name:"황금마시르",at:["valley"],size:[35,130],px:52,depth:[.4,.95],when:{dawn:.9,day:.7,dusk:.8,night:.2},sky:{rain:2},power:1.5,star:3,shape:{h:.24,tail:"fork",scale:.048,top:[.01,.049,.08,.108,.124,.114,.086,.06,.054],bot:[.018,.043,.065,.085,.097,.093,.069,.049,.049],fins:[[-1,.42,.57,.106,.062,.039,.049],[1,.74,.83,.081,.064,.031,.045],[1,.46,.55,.076,.05,.013,.05]]},col:{back:"#5f5426",side:"#d89c30",belly:"#fbe08a",fin:"#f0843a"},mark:"scales"},{id:"taimen",name:"타이멘",at:["valley"],size:[60,155],px:58,depth:[.55,1],when:{dawn:.8,day:.15,dusk:.9,night:.8},sky:{snow:1.8},power:1.55,star:3,shape:{h:.18,adipose:1,mouth:2,tail:"soft",scale:.006,top:[.01,.039,.062,.078,.082,.073,.059,.046,.046],bot:[.019,.042,.062,.08,.083,.074,.056,.043,.043],fins:[[-1,.46,.6,.079,.074,.036,.049],[1,.7,.81,.07,.057,.027,.039],[1,.53,.62,.059,.039,.01,.05]]},col:{back:"#454c4e",side:"#9c9c9a",belly:"#ece4de",fin:"#a89a96",tail:"#cc4236"},mark:"speck"},{id:"moon",name:"달빛잉어",size:[70,120],px:56,depth:[.45,.85],when:{dawn:0,day:0,dusk:0,night:.8},sky:{clear:1,cloudy:0,rain:0,fog:.5,snow:.4},power:1.6,star:4,hidden:!0,glow:"#b9d0ff",shape:{h:.3,front:.72,dorsal:1.2,whisker:1,tail:"veil",scale:.036,top:[.016,.056,.106,.15,.158,.138,.1,.066,.054],bot:[.02,.048,.084,.12,.132,.118,.084,.058,.05],fins:[[-1,.34,.78,.16,.12,.08,.08],[1,.7,.84,.13,.11,.05,.1],[1,.42,.52,.12,.1,.03,.09]]},col:{back:"#e9eefc",side:"#ffffff",belly:"#dfe8ff",fin:"#b9ccff",mark:"#ffb04a"},mark:"koi"},{id:"eunha",name:"은하송어",at:["valley"],size:[45,80],px:46,depth:[.4,1],when:{dawn:0,day:0,dusk:0,night:1},sky:{clear:1,cloudy:0,rain:0,fog:0,snow:.6},power:1.5,star:4,hidden:!0,glow:"#8a9cff",shape:{h:.23,adipose:1,tail:"veil",scale:.007,top:[.01,.043,.07,.093,.101,.089,.067,.05,.048],bot:[.021,.047,.073,.097,.104,.092,.065,.046,.045],fins:[[-1,.44,.61,.118,.096,.044,.06],[1,.69,.81,.098,.073,.033,.047],[1,.53,.61,.079,.05,.013,.05]]},col:{back:"#151850",side:"#2f3596",belly:"#6f78d8",fin:"#7a86e8",mark:"#f490dc"},mark:"star"},{id:"imugi",name:"안개이무기",size:[130,260],px:64,depth:[.6,1],when:{dawn:.4,day:.05,dusk:.15,night:.4},sky:{clear:0,cloudy:0,rain:0,snow:0,fog:3},power:1.7,star:4,hidden:!0,glow:"#9ff0d8",shape:{h:.1,whisker:1,eel:!0,tail:"none",scale:.012,top:[.01,.034,.036,.043,.044,.039,.029,.016,.007],bot:[.01,.031,.036,.044,.045,.04,.029,.015,.006],fins:[[-1,.11,.98,.039,.033,.009,.018,1],[1,.56,.97,.021,.023,.007,.016]]},col:{back:"#2f7a7c",side:"#6fbcac",belly:"#f2eecb",fin:"#f0c46a",mark:"#bff4e2"},mark:"ridge"}],Fs=new Set("mikkuri moraemuji dongsari tunggari dongja megi jangeo cheolgap kkeokji susu baegasari dukjung darter hillstream zebrapleco nopili koaro clownloach".split(" ")),Oe=Object.fromEntries(Ln.map(n=>[n.id,n])),Cl=(n,t)=>(n.at||["lake"]).includes(t),Sl=.97,Tl=.9,Rl=.03;function ma(){let n=Math.random(),t=Math.random();return n<.03?t*Rl:n<.06?Sl+t*(1-Sl):n<.15?Tl+t*(Sl-Tl):Rl+(Tl-Rl)*((t+Math.random()+Math.random())/3)**1.15}function ga(n,t){let e=(t-n.size[0])/(n.size[1]-n.size[0]);return e>=Sl?"gold":e>=Tl?"silver":e<=Rl?"mini":""}var ey=n=>parseInt(n.slice(1),16),le=(n,t,e)=>{let i=s=>Math.round((n>>s&255)*(1-e)+(t>>s&255)*e)<<s;return i(16)|i(8)|i(0)},cs=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Wd=n=>Math.min(1,Math.max(0,n)),hn=(n,t,e)=>{let i=Wd((e-n)/(t-n));return i*i*(3-2*i)},Os=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=hn(0,1,n-e),r=hn(0,1,t-i),o=cs(e,i),a=cs(e+1,i),l=cs(e,i+1),c=cs(e+1,i+1);return o+(a-o)*s+(l-o)*r+(o-a-l+c)*s*r},ny=(n,t)=>{let e=i=>Math.min(255,Math.max(0,Math.round((n>>i&255)*t)))<<i;return e(16)|e(8)|e(0)},ls=[0,.06,.15,.28,.42,.58,.74,.88,1];function $h(n,t){t=Wd(t);let e=0;for(;e<7&&t>ls[e+1];)e++;let i=ls[e+1]-ls[e],s=(t-ls[e])/i,r=l=>l<=0?(n[1]-n[0])/ls[1]*1.6:l>=8?(n[8]-n[7])/(ls[8]-ls[7]):(n[l+1]-n[l-1])/(ls[l+1]-ls[l-1]),o=s*s,a=o*s;return Math.max(.004,(2*a-3*o+1)*n[e]+(a-2*o+s)*i*r(e)+(3*o-2*a)*n[e+1]+(a-o)*i*r(e+1))}var jh=(n,t)=>Os(n*14+3,t*3+9)-.5;function iy(n,t,e,i,s,r){switch(n.mark){case"bars":return i>.2&&s<.7?le(e,t.mark,.62*hn(.15,.75,Math.sin((i*(n.id==="pirami"?11:8.5)+jh(i,s)*.35)*6.283))*(1-hn(.1,.7,s))):e;case"line":return i>.16?le(e,t.mark,.85*hn(.27,.1,Math.abs(s-.02+jh(i,s)*.3))*(n.id==="bass"?hn(.25,.5,Os(i*26,4)+.12):.8)):e;case"tail":return i>.4?le(e,t.mark,.95*hn(.36,.12,Math.abs(s+.05))*hn(.4,.55,i)):e;case"spots":case"leopard":{let o=Os(i*21+5,s*3.6+20)*.65+Os(i*44,s*7)*.35;return s<.72?le(e,t.mark,.85*hn(.5,.57,o)+.25*hn(.36,.46,o)):e}case"speck":return i>.12&&cs(Math.floor(i*r*.55),Math.floor(s*6)+9)>.8?le(e,t.mark,.75):e;case"blotch":return le(e,t.mark,.75*hn(.45,.68,Os(i*17,s*2.6+7))*(1-hn(.3,.8,s)));case"row":return i>.24&&i<.94&&Math.hypot(i*10%1-.5,(s+.1)*1.3)<.36?le(e,t.mark,.8):e;case"plates":{let o=Math.floor(s*3.2+40),a=i*15+(o&1)*.5,l=a-Math.floor(a),c=cs(Math.floor(a),o);return i<.2?e:l<.2?le(e,3812882,.22):le(e,t.mark,.12+.34*c)}case"saddle":return s<.25&&Math.min(Math.abs(i-.4),Math.abs(i-.66),Math.abs(i-.92))<.075+jh(i,s)*.05?le(e,t.mark,.8):e;case"block":return i>.12&&s<.2&&Math.min(Math.abs(i-.4),Math.abs(i-.67),Math.abs(i-.93))>.035?le(e,t.mark,.8):le(e,14858307,.45);case"parr":return i>.24&&i<.95&&s>-.42&&Math.abs(i*10%1-.5)<.24?le(e,t.mark,.8):e;case"swiri":return i<.2?e:s<-.2&&s>-.52?le(e,15895070,.75):s>=-.2&&s<.08?le(e,t.mark,.8):e;case"star":return e=le(e,t.mark,.7*hn(.5,.72,Os(i*9+4,s*1.6+31))),cs(Math.floor(i*r*.7),Math.floor(s*7)+60)>.86?le(e,16777215,.9):e;case"ridge":return s<-.52?le(e,t.fin,.85):s>.1?le(e,t.mark,.5):e;case"trout":{e=le(e,t.mark,.8*hn(.3,.06,Math.abs(s-.03))*hn(.1,.26,i));let o=i*34,a=s*5.5+Math.floor(o)%2*.5,l=Math.hypot(o-Math.floor(o)-.5,(a-Math.floor(a)-.5)*.8);return s<.25&&l<.27&&cs(Math.floor(o),Math.floor(a)+40)>.32?le(e,1911338,.82):e}case"cheek":return i>.2&&i<.29&&Math.abs(s+.02)<.34?le(e,t.mark,.9):e;case"dots":{let o=i*r/3.7,a=(s+1)*3.1+(Math.floor(o)&1)*.5;return i>.17&&Math.hypot(o-Math.floor(o)-.5,(a-Math.floor(a)-.5)*.8)<.33?le(e,t.mark,.85):e}case"stripes":return i>.2&&Math.abs((s+.72)*2.3%1-.5)<.24?le(e,t.mark,.78):e;case"rungs":return i>.19&&i<.98&&i*r*.84%4<1.9?le(e,t.mark,.85):e;case"zebra":return(i*r*.84+(s+.72)*5)%5<2.6?le(e,t.mark,.92):e;case"belts":return i>.06&&i<.17||i>.35&&i<.52||i>.74&&i<.93?le(e,t.mark,.95):e;case"hood":return i<.25?le(e,t.mark,.9):i<.29?le(e,t.mark,.45):e;case"marble":return Math.abs(Os(i*13+3,s*3.4+5)-.5)<.085?le(e,t.mark,.85):e;case"koi":return le(e,t.mark,hn(.52,.57,Os(i*6.5+2.2,s*1.2+11))*(1-hn(.35,.6,s)));default:return e}}var yi=.62,tn=128,El=tn/2,ki=new Int32Array(tn*tn).fill(-1),sy=([n,t,e])=>{let i=[n+.3963377774*t+.2158037573*e,n-.1055613458*t-.0638541728*e,n-.0894841775*t-1.291485548*e].map(r=>r**3),s=r=>Math.round(Math.min(1,Math.max(0,r<=.0031308?r*12.92:1.055*r**(1/2.4)-.055))*255);return s(4.0767416621*i[0]-3.3077115913*i[1]+.2309699292*i[2])<<16|s(-1.2684380046*i[0]+2.6097574011*i[1]-.3413193965*i[2])<<8|s(-.0041960863*i[0]-.7034186147*i[1]+1.707614701*i[2])},Il=(n,t)=>(13+n.px*.76)*(.85+.35*t);function kl(n,t,e,i,s,r,o,a){let l=n.shape,c=oy(n),h=n.koi,u=le(c.back,726048,h?.62:.55),f=Math.cos(e),p=Math.sin(e),g=l.eel?t*(n.id==="imugi"?.045:.032):Math.max(1.3,t*(l.whisker===3?.095:.05+.115*l.h)),y=0,m=0,d=tn,w=-1,x=tn,v=-1,E=N=>{y=t/2-N*t,m=Math.sin(N*(l.eel?8:3.4)-i)*t*(l.eel?.075:.05)*(.15+N*N*1.5)+s*N*N*t*.32},_=N=>{let j=N+m,L=Math.round(y*f-j*p)+El,X=Math.round((y*p+j*f)*yi)+El;return L<0||X<0||L>=tn||X>=tn||ki[X*tn+L]!==-1?-1:(L<d&&(d=L),L>w&&(w=L),X<x&&(x=X),X>v&&(v=X),X*tn+L)},S=(N,j,L)=>{E(N);let X=_(j);X>=0&&(ki[X]=le(L,o,r))},I=(N,j,L,X=c.fin)=>{let F=N*L%1;return le(le(X,o,.18+.3*j),u,F<.3?.35:0)};if(l.whisker)for(let N of[1,-1])for(let j=Math.ceil((l.whisker===3?t*.13:2)*2)-1;j>=0;j--){let L=j*.5;S(-.004-L*.55/t,N*(g*.35+L*.75+Math.sin(i*.5+L*.5)*.5),u)}if(t>13)for(let N of[1,-1])t>32&&S(.07,N*g*.62,14272910),S(.095,N*g*.62,790550);let M=l.eel?1:.84,b=Math.ceil(t*1.8);for(let N=Math.floor(b*M);N>=0;N--){let j=N/b,L=j/M,X=l.eel?g*Math.min(1,.55+L*6,1.6-L*1.35):Math.max(g*.2,g*(L<.3?Math.sqrt(1-((.3-L)/.315)**2):1-.8*Math.pow((L-.3)/.7,1.45)));E(j);for(let F=Math.floor(X*4+1e-9);F>=0;F--){let T=-X+F*.5,A=_(T);if(A<0)continue;let B=T/Math.max(.5,X),H=Math.abs(B),W=B*f,V=le(c.back,c.side,.12+.82*hn(.3,.92,H+W*.18));W>.72&&(V=le(V,c.belly,.45)),h?(V=h.tex[Math.min(48,Math.max(0,Math.round(B*15.5+24)))*96+Math.min(95,Math.floor(L*96))],h.metal&&Math.abs(W+.28)<.2&&(V=le(V,16777215,.42)),(h.metal||h.gem)&&cs(Math.floor(j*t*.6),Math.floor(T*.8)+Math.floor(i*1.5))>(h.gem?.88:.95)&&(V=16777215)):V=iy(n,c,V,L,H*1.05-.72,t),l.scale>.03&&L>.26&&L<.95&&(Math.floor(j*t)+Math.round(T))%3===0&&(V=le(V,u,.2));let K=1+.2*Math.exp(-(((W+.28)/.2)**2))-.16*hn(.45,1,W);L>.225&&L<.255&&H>.4&&!l.eel&&(K*=.72),H<.16&&L>.36&&L<.68&&!l.eel&&(K*=.76),ki[A]=le(ny(V,Math.round(K*10)/10),o,r)}}if(!l.eel){if(l.tail==="sword")for(let F=Math.ceil(.75*t)-1;F>=0;F--){let T=F*.4/t;S(.96+T,g*.4*(1-T*2),T>.24?u:le(c.fin,o,.1))}let N={veil:.25,fan:.27}[l.tail]||.19,j=Math.ceil(t*N*1.8),L=g*({round:.75,sword:.75,fan:1.25}[l.tail]||1)*(.8+.25*Math.sin(i)),X=l.tail==="fork"||l.tail==="veil";for(let F=j;F>=0;F--){let T=F/j,A=g*.2+L*Math.pow(T,.9);E(.81+T*N);for(let B=Math.floor(A*4+1e-9);B>=0;B--){let H=-A+B*.5;if(X&&Math.abs(H)<=(T-.5)*A*1.5)continue;let W=_(H);W>=0&&(ki[W]=le(I((H/A+1)/2,T,6,c.core&&Math.abs(H/A)<.4?c.core:c.tail),o,r))}}for(let F of[1,-1])for(let[T,A,B]of ry){let H=Math.ceil(t*A*1.6),W=.55+B*Math.sin(i*.8+F);for(let V=H;V>=0;V--)for(let K=H;K>=0;K--){let J=W+V/H*.75,k=K/H,G=t*A*k*(1-.3*(V/H));E(T+Math.sin(J)*G/t);let Q=_(F*(g*.75+Math.cos(J)*G));Q>=0&&(ki[Q]=le(I(V/H,k,4),o,r))}}}let D=le(u,o,.3+r*.6);a.length=0,d=Math.max(0,d-1),w=Math.min(tn-1,w+1);for(let N=Math.max(0,x-1);N<=Math.min(tn-1,v+1);N++){let j=0,L=-1;for(let X=d,F=N*tn+d;X<=w+1;X++,F++){let T=-1;X<=w&&(T=ki[F],T===-1&&F>=tn&&F<tn*tn-tn&&(ki[F-1]>=0||ki[F+1]>=0||ki[F-tn]>=0||ki[F+tn]>=0)&&(T=D)),T!==L&&(L>=0&&a.push(j-El,N-El,X-j,L),j=X,L=T)}}for(let N=x;N<=v;N++)ki.fill(-1,N*tn+d,N*tn+w+1);return a}var ry=[[.5,.08,.05],[.25,.15,.12]],Gd=new WeakMap;function oy(n){let t=Gd.get(n);if(t)return t;t={};for(let e in n.col)t[e]=ey(n.col[e]);return n.koi&&(t.fin=n.koi.finC||=sy(n.koi.fin),t.back=n.koi.tex[2364],t.belly=16777215),Gd.set(n,t),t}var Xi=n=>n>=5&&n<8.5?"dawn":n>=8.5&&n<17?"day":n>=17&&n<20?"dusk":"night";function Pl(n,t,e){return(n.when[t]??0)*(n.sky?.[e]??1)}function Dl(n,t,e="lake"){let i=Ln.filter(r=>Cl(r,e)).map(r=>[r,Pl(r,n,t)]),s=Math.random()*i.reduce((r,o)=>r+o[1],0);for(let[r,o]of i)if((s-=o)<=0&&o>0)return r;return i[0][0]}var hs={big:[209,98,"iVBORw0KGgoAAAANSUhEUgAAANEAAABiCAMAAAD5usYGAAAAn1BMVEUAAAAHCQ8/QklKOjhYVVVnTTlyZmR0c3V9foCAY0eNjImShYCajYefn56llo+lpKO1pZ29r6a9r6bBv7vDp5nFuKzFuKzLvbHLvbHUx7fUx7fVzcbe1Mze1Mze1Mze29bj2NHj2NHj2NHn3tbn3tbn3tbr4tvr4tvr4tvv6OLw5+Hw5+Hw5+Hz6uPz6uPz6uP08eb79+379/D89ub89+pK/GhBAAAANXRSTlMA/////////////////////8z////M/8z/zP//nsz//57M/57M/57M//+ezP+ezP///////9MqXj0AAA7USURBVHja3ZwLX+I4F8bdHXfYZZWWZAiZ4hAVURFBm/b7f7b33HIBFYo4v3c1y4RCuZx/n+ecpDTuycn/pQ1PvlIbQvtVfiGm8he28a8vgzQEmCto1dXwyxBdmaubmxt78yWQSsigqytzc3N3d/c1kCCHrkAge3e3XFbLu6vB53fcTwS6U8vlcr02y7vBZ7ccKGTRcUu1xmbWnxypRMeR4ZZri0TVej34xKkENcGi4yo03DqItB587ppgbkAgQzAqEI0+bU2wUhKIA1r03WetCTBJwJIQODKR1p9UoKubO4MCqXUQKSCdfT6ekjPojjIocCTbnX0ukUo0nJUMqnKQTylSqWRaWkGJs0GbTd+ZzyMSqkMFTqHf8gza2PgsIqkh4fAUwUrFVsFu23J9tEiq/A3TgzHioDrVMqG8NB5OWUG/jxWpvLgYlh+KMxzBKSrkzh2Ug6TO9j1MvZdLJlouPxRpOB5dXA7K8sM+Dms1mO0OcyeoYl8iEclSPT4+msePJToZXozGo9ntR0ANy+HVld1Wp9q6h+dFnMdHtVgszGJxtvxYoovLS2PVw0NZDo4sbnz6Y5YvEF6oQ+IAjiD9++FEs9mtsqvVyAyOwKnC6WlutC3DsTqPjwEF75Fo8ZGl4eeYiB4eFEK9w3yEgz+HGBhJld2vTobym0Qa/7SzW0BarRR8rynPDqzVVxVMRBWe+2yjxMfAohSqs9hS5zchXV7ayiDRamWRyXRnGo4s/brD85zXi/Uy1YGMAe91av2sHT8ige1ub01lgAgCsJ11KrG43Sg5M1XqtdxBdZYvnCYYTdO0Td00NfW8DY+OBSvL0YgSaQVQ6xDaWQem4a8q/LQT5zfJaPhBXAdQlU2WuqXYuUcgfJB6JGybI7AglYy5JdcZDg2h9jMNr25MHEk3jJbqAKEwksjCFBR+zVz0gHvhaiLqO6kglWZAgUgQWjze+5jKq7tlFGWjwnGVTkmjgMVS/KBOSwG3dOONCMXeCzeGIxe+Z1AC3yHUOh5v8t7uGlTGlLF5kQZ1Hrfyn48644g0dZY6ZLy2JRdyL1YMdAdLVarxeIa+I79JI+/slmm0fdpD4mTTAUqaLEDSJBBxyuR9ImoDEVNhZh0INbz4aS2m0trmTDAx3ikTDzsbQ2gsA1LN6hRs3fjotDpWObq11G/bsZXsCngHMWEuVcZwAVc50787mWymzqMJZQBpOOQGKRgHe19T+LXnviav1aTMRo+7s+yqg1yHCDWkXKoMm8gyEY6Oy8VOpqDOo8rKQMyYdIj5GfIUBEtErWe8LSK8a7O0yvx3mFA4LmEuVVIZlBBBBV7sRpLUoTJgyWrBKJTxlDgQK2tExkOWlvwGW/Iq3lHnjkw5tsXU7z4uKcqlAEVEGOtumVAdY0JRqyXkLEs83XCDQDBGz6nlSQ7fRtq25mdqSTawqdPNC6qOTDIu2VWeRky0WyYpAxw+R0nBx5rA6dNAyOg130q40XitVO9gtrQN7bnl9h4mziWYg0saUb4vAtJbTP0+DJ9tHGTaYBif1yl6ykeiJvR1zXHTm2k3+ZKKA77I17pN7WAmNWakVYSSPHqTCYe+NrFgfA3G1ErIqA6Zy5MeKJynJPLkLk8Z5YMvGzZlcitYzuumbd+A6sA0LGFYqh6whq8ZKtlu03oyQcbC2mazmyzj063xNNwwiKdIPUlDOUXMrZT1XEXcXdf9YpPocCYQycgsHAveJlE6j4kVqWliyJw+IhAF6yVkCROao91EBw+ob9mR1JOWbeiR6LnZJtqE2sskqYSnFiYUhwQUR8qaRxTPgwzH5zmJOGRH/qPyINvI0jbce8eoPvW5L6knJWvfb+pQOJrXofYxlYIU50KJaFo3qRb5cHj5+FJ+YxgkhX8l5BqfchKy3BxVA0ol/KyYYGJYB3WhECI+1WhZb2rfvn3rxDQcjwydWiSiZUbUhFoUMqFpYnw+Tx8MtkYK2IDH2LuatpnWOXy585mW3gctg22dw8FITqeyKQcB/fXXX9+iTvt9h+OS2hJpykdSbnIw6fhK+gS7kM0wZKDwlEbcO0eHeLMPXmyazJchxzQTpRaJvv3zx/Mf/xyCJHNWnjgwUDBQOIAhfUI0MpRKsI1jiryHHbX0Hp8C0VL6uLznbwKJNLkuUHnPQA0S/cFEZ6f7nBeIVmniIERNVoXCtMBxxlD6OI/BOgrWYeJID0HSU9LX4sjsFW3ssRrgBu3wviiaOiG1QlRnRG0HmeD8r4oVPNluyiGnwGtOXspwuvkYOwWoOUx6ubxJixfpGafxpfQ2R0/lPeYQHKeiFysDu4OJyHb/kER10wFpuFnBxXZTCZkzPh3llq1DITvKeN1isDoEq7OQ0ZGaehd3vEpEO7wrxHVSwQMRjCE11Lq2DWcse5DAd5ntgkiajnX+1VlMrYNc4pBpKqa9h5M+txUyvsfHPjoyWTUo7FFOeMq5HuZm+AEsELWeTk/qNliSifsdakNONG3jUZZjzUTBSeJFespDPPCPvEc7NO+IeSS+FEfWdGQk/zLbOlf0pdowiXPCwPksExEZDFu14+RvjMVbbjgXihq9+F6fMlyHQ+wzEHxIL8f9LLLmVKJI9YsimL2ohnMUqQw8hsNO0oZkpkZK8YBS70B6QyNK9bxI5dJk0WgKk3sYUSg0Kd/09drzG/Oy7knsxKXpRTUSNXUWtsOymlqdNdirOuZRqAzwPXIAKQ6dH+WW4mizaBz3TtQJGkEPO6Ij62BVENbrzSSCLPKF7svwzP9AI3zIOLIhQN6fnu+WyGzXujTSiyX46KeqzF7kJOLhBL2I4csNlNRU1n0s7tGRWsgJkLIQXgTlm4lYAyaqCQSTMkhVQD7N3wYK49FqezxK4cdvpHj5Fg4x79M+pFIUKCiXOdJnWpPx6qC7F7ngwLdcEbnTm7bjZCpgxjI5PW37nbIoFgbKIz7KjENGSZ6SNAgJsOFICZZ3EAWLnDlSE4XLd2ghar1oAvda1xFENrTuO23/1JPerrqAF8jWMltNM1XHmUFn//ilRMZipF57iYYiyxJH+ng8SNXkSLYq7Qii0yyoOG19AKpxjyMOgaH29/zHn7rYCXRLZXv7bIIhHKNo/FTmkmC99BzTdsiIGRwZ9+WO9DpUlKicx8oApcEll8ETtUjEQHj3d6/sF7vGIoMXmVcvz/gQCTHwQzZuSMYgKeQa3Y0PXFA06UcPikzYmhNHDJvvxiuatRiM/rnC+4yGNqa9/sneOd0qrhrLifhTwAm4AT1/IH5X3vsQk9vyZcFEjFokeQsdygluy26WDXb1TqlqMhF8YZ/kFHnoEu73DidHJl7C3Pzl5Lx/jg0+Bfpev4/zFPpsonPRi45iIjHzJCrcRuI4NmVBb2eRiyh9wX1BRMFlVAf6MYE0/2D8ff8limodrl6+9euWNGBDxfCmNUuX7EhhuujIggARCnWgO6ly/ED0o3KAB4Y8AH2/6IXDg61ADHIhHFS5QLLjZ5NxuIzEF2M3gV7/VdUsFgU2R0CE5cSRHJPXsZaExPLJkZRXkShngafO4A4PWa+HzqTP5n+A1Uu1zbx9qhfOXkOhWy73/UpszJIv6ysNBzMIpfNMc8GFtE0hR0dSoSnCtit0cN0Ztqfn5z4aoOj3TpEzfn6xUQp+7KoKl7f0o0n+U/6uX/KheiyVwuUKfPFI9blqFNmNXIcOLHgrdyT37EKnCacoBoPB2eP949Pi6fnpGT+gTx7okeZI1O9vDD0/diaRksvLJv6iuutqC1YPXrQgQNj9iyWDBUq9BCteJGdREQleLHg2AzCDxfz+8R7aAoien1hx6nqnp5A7p6enm0H8ONk5EtHsh+pcvCL2pkBpDQNdwjBhJRZXjPO+1AkyHoP1I2TMNC1mQ5bBdD6fTq+nbj6fA9Di6emJdXb0rhfiSNj7fkzlss2/1S13XLUcqRW/DMBYJ5Eor4PnobRr9mKR7Fhk1hwMzOR6OqE2vXbXAEQaPZmYi5A5hy5rwBx6CDhhAvT2leUSphVhgZZciVWvLMPCccsFHTRXKR3GaO61MrayFmCUmk6BCHjmCITrVFhFHPkOX3dyOYPPpZ8dN+rC8vXrYGp2u1rJZXK+Q+eZV5fR0nCMVS6khIuFHu9UZUAZwLHQw39KXc9ZJMNj6Pn5u9aYjn+OeYmdTcsZ3l51MrzgZZMJSNY6v7mkg+cYMnnJq6HSusJJPsgzmU6dspRHWBpM713ayErIS1kGSSt84jKaN5dnYFXEA1AlIKoQ+xZvyxyKMwNowFi2UgbTB9oEKq1zsAGdm5sj1nqG8ween/LfnuxevTW8wFU3uKAjWxGEd90WG/ZRHRgcFvf36tqCSAahrJqQTtN7Uuj+KCA4f+DVaDyj278aDQsjXt3Egpet2uq6ehJo7rkZO7G2ms9tfIaaujdHAI1GY1oxKKvraMHJvpVocBQsvAlXsJm0WLDb0kmr5in00lYwBKn4lDoaqCzHtKrzgZZ1st9MhxWQwzG8C4U1q7Su7qzD1ykuZNK+n6iJMRaqm8WHloHsfXXkytsZLr2lBYPgt6rLik6Y1EJxgANRrWRc6vTHoCVkDPlLBSCQDFOnssipPsByuFpwXNmwOtqC3c66vnGEl9Vpps6eWw32Gw79BbEnINAIaoKdXl/PxY32SCAYh3gF+wpr3eCAVfm4CtnSG3lc6gAEhwx45somIKwSFVY4o66vLewGLHX84mi67roaDQYHykvDGK1vhRx82E80mRqsapxIZ99T5QOZ0HpYI66vj/ujFP67CbD2w2AwOFhfKOEzSyNtN6DKoAZcGs62CoaiqR2AHaUQp9HIzA7HCQLPFBjPrB5u9//ZewnZYglovgUUxigEOxZoPBpdvg9HjseIKv/D7WWHQjdRzAPt+8lvavhXb4PyCIXpL2Oq29mww/+YADUy7LvfBoQGPv6vLsazyy7/o4XSTKbV/HcDHd3Adxfji07/54gSJgc4N5hP/8tA+AdIP4fd/lcYZTWhCZzqnfzHW1ffljCOwgSu/M8DdSefTNS0Kk9OvhCRmpaDk69EZCdfSSDS6IsBdS8hx7T/AcLSma8KldQ1AAAAAElFTkSuQmCC","iVBORw0KGgoAAAANSUhEUgAAANEAAABiCAIAAABBBqFjAAAgaklEQVR42u2dX4wcx53fPzU7LbUUyVuz/KOm/liruzM8Dg7xGrmHzUNi8gI4RvIiAkFsPySxkCe98THyPcQO4Py5h0QIAsj3EFBIgPgOOYs8JHfOGRZ3jLvAG8S2JmdKHIoUOaQossn9MzXSard3f71Veaiqnp6V5MjSktwlpzFY9Py2qqe76tvf3/f3q6pumGy3eVOTJpg0yN1qVjdpFwAakya4Y/fx5P6eYO4uOI4J7CaYm6iZSQvcN+14P2u7Cc9N7vUJ5iYAmjTXZLt9zXd/etgJz03u+Du9NScdP4HLhOfuL8CpCeYm2wQlkwa8LxrrvgomJjw3uTsnLXm/ttH9Q3WTuHVyO04a9j5ukfuE6iY8N7n5Jk19f1///UB1zard3QRtk+3OtLy6z+6zvQ+1e74Lmh/VJW4CuMl2+3pB3eu33b6D2r1Ndc2P32FuArXJdmd4bt/dgvcG1O5hqmt+sh51E6hNtk/ZU2o/3473KtrcvY25T9lzbgK4X3/7vfe+4xtOHu0D8m6K0wCkgEznpcnBWxCdQyrDAnQsYCD9r+r79x3P3S3k7S+ofbd4AQcuxSGDXDQ4DV/FAVoGPchEd3FzgJguZLis1F2YC5gzOSqTmgW0mI60OpCi0gBWhTySn1an7n2eu/PI28uY+3f2eZzGUa7kuAxS0RqXyWoOc/5foEUvyiDHzQUycxoQfVpMBu3YjrrUi2KANgpfUoIlA41CdAeVQRbAqrKy9aLHn8fi/3j45J5W3vsFeXsKc99zz8uwwGWRzJ7FseE6uDkPLxw41l0PshHmBqdFU8McYjzh5aEYlCNLO15zS8xPRQPt2BAaWFenAwUq7e1lqyMmgwz1sswYD9AzD57cc5jb3e509y7m/tP6C7gUCy6V5VRmCAhzyEoXl5WtHJfhMkBWu/6/EozBn+K06A7MRQ/bjuqth8tKkwcy8xbVFhMKBwttVEAqaGn1IENRmhyATGbwUPNYlJnTMuigUlT6F4dP3puYu63Iu/Ow+375HbnVx2UyY3BfxyFL3Qg1LTMdXCYrEWoOaJV6QVaBUAaU6AUZeHrzlgZo0a/IIBIeM4BMv1J6JwvQgBaKdX4Q9VwLZkT/LxnmEYUK1RL9SmkyVEAqSkurj9Iy6HmjHAi4RP0hCjmQy6D4+cwP72QzNj8UImq3wXE7YOfuCOz+28oL5UwOKU7LTQ3fBJJljUMOdCCrSiYrx3AIeTQqgLegVRUx0OKyx4MvZqAl5hUGGbqKUgdiFhhkaF9FgxPzA1QWo1hgAIp+/eAODJfrFkAlg2dQSOTLZHVeZhYhk9U2KmOQcaD7NwcZCtXkZ4+cvDs8t78I73bA7k/XvrNu+7gMm2KP4jSW8lZHDkQCs8hyF5fJTD7uUudkpoNr+2LlagxFg0tFBiEmDRGoG0WportQCwVcBqrUN+rBAVCFrhI9b3CpIeCdQ1G2ck+QYnoAqi2tHirqP9WSwSmZyVBtFChcEzdlbBOXvGwTXps+edcwd5t6dG8i70/L57EaCzaVG21sJoe72Dks5c2oxg4EPMmtbnSXyEwXNyfLlUXLzGmcLleJek7hWtI6I6sG2pDhFLREn5GBp7E5nAJvfFVM9MXMQKPUPw4W5Z3sjFQW74hVI1p8xKBgpmy9DpmYKvhQMnMO2jLooOZQWmY6qLmpLW0VtoGbin+bxjVftg/imvzyMye5K511m/yX2xuw+1H+PE5jU3lMYzO5nmMzXIYFp+VQp8wZ6TPXwiIHF+RWBtHilMyckeWaBYVjgzMxblW4FrDuXqlhTuH0Oq+AjqzWACXm56IrzDWgVZpXgyWMjc9IZfHCTk0B6/y4hrkDwIb6cZB6SsEMSknrj2Mkq0G5xDlFwFwj/p3CTWGncImxycvuAd5onbwLPXWPwe4vzXewqbT6sgT2695XYjVOrduFGuZaODbsQg1zCqtlaUEOVGGBkuXXcMgMI+Zb7eB0OWOCk/VxK5noXkQYMsiDJ/UuNSRKNMxFSwY+As1Ed6AdfKvpjvIpI5eajTLGinLQDRm7Vo3nBgsoH8lmKNR2yyqcwjacVRFzdc5rYj3tPfCyfQCXcGGXfG7zY4JD3TaOdbsN4g891f/95nPyZIrNsGCPguavOhyptDxyo4PLeMz4LAMgNxdwWdPNlYe6IfWw9Bougzno+IqyvBCoi26wrHY8sJqrWdnK4+9nkCWDTFqd6vj+bzI4Jq1T0A5whMR8SfRCBNwckJjjok9BLiZ458QcEf1aTdVloMCAV3tZ/ImYNBn4s8qhD0Vj41tOLaLaKIdSXtXRcChoxM+U/6vZPEETEvObt3BNLs2cvHMeaR89OcGf6s/dC5BiKS8X2K/KU122M2wmV7u4DJvhkKyDa8s70aU65HAHp7GZBK8KrlUeWsBlcquKGFpy8BROyxKV3sdpmVmQFRNHEY7gKFs+M1K5VA2su4URULzbrZws3slqHBu8EaEzAwrFOq/WyviKr8ZUsPLFNryTVR6FBwCZ+bEMiGWuuuYJS997VaewatoqnIpsp9zIzzYi7U3hmtgmLjH2wZfdA1w5ePL28tztzk3sIuH9Mj+O1bhZbCqkkJVXIltcPYZFnlioMY1Krh+PCY6YXLh5HMu6O1VlaIHmrWMbLIxlRpZ9xYWxn79gmKm+3IAjvEXN4sDIYAFdnYDzmZEELSEPksMRMWdw1IqtiumiQBvIIns5Ma+hTaRqBwMZ/GI8e2Jl8IpP0YCGc9jfQ0KKGAXKwDDue0kZdzztTdVobwqamuIEiXnqbWzKO4dO3l7M3Zm0zSdA3lvmOWyKZd3m2K/HfmolV5FLCzxdT49pfgpPjJwOGLn+GkeqvszAyM0FDtd/YVAudRK0HKxybwNZ7kCbmREIZHUBNFQgoBx4z9uLP4cMeqAT4wUZkIlZiAzXq1m8v44e3HSiSyWmVBDzGmRjhxr8ArKm8ZMDvOWVmPPrh0sRh1qEDGVQGjTKoBh52IC5AUrTAOXGXW0Nees83sc+RP7YydvlW+9Y9v9XwO5G+Rw29ap/3ebYFJdiv4nV8mYHNyfPeC8JFrnUxWbl0zk2etIrXdycPBG8Jw65FoYNJOsG33qjh2vjkMNhp7zVw7UBOdgLuZKlTmBBl8mBLi6TlR7oEDHM9HC6XDXR4mWcFm8JqPWCLIvBhLcsgK7lSlQ5slTusiX6lTDqD3AElOgz0ZL5lErZ+sXo4CqHhrT+DKVZ+7dOLVqOOIUFp7RVyioclasNgUUMaV0ILBpuFNg2sN7VNrEP4B580T7E0pGTtxdCtw95a70XIJfPF5CGiWLnDC4t/3qBTXEnsMgbnQCUz3Vxc1jkfEyhPdPBtnGZvNXBtbHgsvKzXWwmV0ajUvJEB6vlmg8tvW5Tki3IDXA6jlwdkUML5U0qMOGOyMGFkYwD3BFAZhZkhdpkkCPSOlWu6mjxWPEyboQ5HOucgtmRBYB1XhtpRHRpTonWNcxpUOu8UsccsM6ZOOrvLXqj0ogqhwZc2Vb/xIJTPUsWMYdVyqIj2oZWaadMhb8g75RzDW1VRN4UtlEXedgHcOmL9mFWPwby9hbm1nrPw9e9Z5TPL8Cc9KoBzVb5hQVcJq/3YqJf4ZR87oz09CidYVs4Jc+8Im/pmPI4gqN8akGu6Hgo5Sd3rLtTdcyBt8xGzGU4teGBEjCX4ZQsn5IDESguA2/RNcxlsnK6nBm3DDqiTQ1hwc+KNqOhfVOzOAjzStrVcP54GR2d7LhFAVk56ICWlolj/EMZ/LTx6L+xquPIrDriwCrtwCoTwacdyioT8afsB2jPNZxtaI+8sfAiwSXYB7EPv+geYvgrkdf8xO5v12G36V6Q89lIy5//u7igd70aa77xuzgk6J4cjoBL3vxd4Re1wxjQ/BieGdfyf6l5qpY7uHYK4PGqTC43eqPQojLe6jWdLg+bKvUgyz2YhZplxVv6o7TL6ulYJloGHdDJoC2tKNoGMVcXKhLzIFQVPeCAxLR9Qi7m8LyM60VJWrd4HRldf5BxWgY3QFNWrXsDQDnQ1dwn8MJOowx0UQp1NKo9UIqGQyka5so//Dv1Znrsz/8vTZiCAooTPMijfdzDrH3E1JW99MzDH9S/rMKqnH01dkAI8cpzZ2pppxtwQ978RXIhG4n0txbkktfgoWJ5pVdeeS0OqOe16u3knXZU7gRLPh9BkMvNXhTgoaIsLYaR8uVQUVaiZSVUlNVFmAWaq/4cejJYHOXeBm3oy2BxFP8aX9FU09ATczQxX4Lq14EsWka5vcQcg36cyFRZeuVgVDEZHAcDfUhBIyAZZYZkCAiIQQbxM41Ms2XY8v/6MuLY8h/YcmzCJv1xwAE3/94XWYd1eB/egyEsnWD5xMPXnttlzN2GYdM09m4OuZx9DbLkbLuylG+8BllyboQnOV8JcBOzsjHXevloDWQZkFwNFrlW65XrR6EnNxZHlvxZ6MvNfi1R4mFRB0EFu5olwK7mRFbbzUGVcMkjDuY994zBrm/q/AqOKwbMWHtf/kCZsV/LgcQcG69FMvhbXCrClxJKAtrKCnY6fgxiEBc+Hm1CANyWY8td+sd/+8O7bgM2YB3W4D14F1bh1omHLj23yzy3i7Db/OPvQDs5GzILcra6fUle/xL0yjdGhJT0jkFfztcsF44lF78kF8dBcPnoDhAkbx9N3p4bB0GeXG/vtNx8dqcEWZqXJbPzpM9/wHJxJwjKGqVFH9qLNwnh7jKL0RfHhIbpeLKsTknM6XELMjiN22E5JWahOagf6oaYn0IKBXiE5ZQ5ZY7kSE5JhJqJEATpsGUQw1aPrRvIDbb85yM7fOkffTFgbv17vH+CNXgXDNw68eDrzz2QP7dH83PBQZw9Ajtzrcnrx8oxi0t6zwqdukUunuY36/yRS79HX9fyc7m8vQiaJytHlsv1PmiORCFILjf7oBNm5XDfFyuXFoPlYH9UccVEGUeouNqPlnD8crAIs8kAafl/Bb2fGC06Ki3Tj2AynjgrS3PYLqd7QLAoKkUog3AmifHRQxR2Tgdl5g816Ae55v1yWQE9ixquvh8tqhYqjtmzX9V1G9DoMfV1ptps5TQ9QcLmCVea5lXKz57cHT232x42l7On5OxCzS0ir5+SNxbGiKF3Ws53kvO6uqHl4mnQyVuzI7d72bvLmiP2gEMn1wITBMChkxveUtGD76dihyVZDtpLVvo1GWfARMCRrM76Yc1y0K/pqnnoi6ksWWIAE2MC72FJTBv6tdtmsTlsj6jaAYteEYZTUuD6I43o4eWy5gAwI8A5kgHQjzSWRScbhV1JoD3JgzOtOG+r/jf/qG479B9+QgFFzgas91g3vG9YM7xrMIZlza1vTkV5twsxxC7BrgDklxEWZ2dr2k6Dbr4xW3OUuqbuqyy/BpJL7RgEBNnevFKpsQpM/eSd9rjb7SX5PBjJKxD0kltpcqtdLo2BIFmejwePlgC7ausnq0fHRVuvJuNCrRg9fGDrj7esgyuMjRAo6I8zUGUJX3MUTTNfoysDJIO5ALWRpKv72XpgsQNq1Sf/je/+5CO0EWx2arCrhRTvwsCwhLv2TdV/bk/Frfk4LHz00JfXqy7vN8/NQ196I0vyJsmbbbnQGwPBpUrL54Etrj7bvHp0x+8l7+zs8iSfryVcwm0w6vvqcz4N95mLN9zF2r6bxeUhMnUGwLV3WpjFzYrpJaaNM7HurJgezNYt5buLYdlYOKXZKP52WHRiRjKuNEVpFhOjazdDJoMuJZSmBrUYxpae+fLAeRUuyxrhSYYYtpj99h/taLfH/uVPKLoUUGRseNjlrMP7Oe/nvJdjclYghxt7Sc8lZ2ehLWqxxgTzyevzwuKY/DxXt/ixipgtDDnDQvqLVBrJ5aj58u3ToHmykiazcn0RNEeKKksiNzuojMOVsMtkKUctNpktD/XD4tOVArwLM8GyWqAW4zQh4+WUDAzMNgeUuh8tfZhNDKL7YaHhMJ6iKnB90GJM8M7DeZlehNlyGBbOJMOg/8SYKONmxy26hkINaS3gMOCn6+k4uk8t55LXJg1U/zIjIlC1pKVqQwfaT3/rj2w1jAFuq4MiZK1Hn5wGNHKmIMnYyNmALQ1M7eLw/KfZvvXYM3a5tIeKqIK1nDtrl9fsoQLn1wbr8vxZu7JmDxQhsaIOykVjV9emzJPWz1RTqVxeQ2nI7HTuFU959awfzLafyWENtFz3QkdPvX/QPuKbu7Dvl6hs6v2D9q/lUEJq10vULGAfDhXtxpo/5tRGZh/qA3aj9JppqnjSPtSHNRmYqLWzRvGkTc+KyeGgX+Q8VbRtelGGpnoExFTx21ObT9qHztriYLiFeGRq80mbnrWbzUq2+4q2GCHgA5ZsqnjSphfL6udgqjho0xxKW6SA4necNViczbA4CzZ3zu/Er/YR7DVnwWpn19w22DVn17BrbnuN7dRtn8Vec9vX3PY1/F9buO2M7TW3vea21ygfcdtgcds5ZebkESc5m2uueIT13+afPbp3fKsGjSu8+JBzUd2fm0WZ4G4AdHKhrvd1lHHzYKLn0kBydRb6Y5Z32sk787VIE8iSfB5yuTmSaMmto1DI0sjSXD7aXJmXld5YPBFihZplcHRctAE0zQ5/nSfDD5NxV9KdlqtVrRg8XSk+UGtnaoZ+Mf5zJKbNZWr5ubngRsOn7j3zKOlmaxljE/Imox3N1vhnc9aniykIkq5yr+s57+eswXttjOZWj/+zSyNYn/4om197IczVbndQqZwjeocMhbQXy55foZ4FFvxcRy6mcTZOKLZOB5XFwZyQAthg0dNVrdiYRfKOHKE6MiBLfTlc1C3lSh+QgzFaRMtqD1KZievmw6LoVFqEg4fR0lR0UeUjxOTe8YmO2ZNhL1imK0GADPugy+kclYXn6AwNaJmurbIehttSpk209HAp6FJHi/GCUsdp8X3km871rMI5bcGRWbDkDiyZG+33HfOW3GIcWLSDuI8D67zR7PiXBYcOZeolXd9a3NZpl7cbewFwtXEIknNHk3Pz8Wsak8DzI0Xvb+IfVhrfFzNyqZNc9iMZ0XK1I1cX402fQirvLMo7vTFL3qmNZABGbvVBJ0vtylIu+96drc5BVnphNCnmUzwEQScD7am0HAQwJaZdY8RKaVWJmDTKuJDbi2CiOfQVjQwD6SbB0q8AV3FhxO4Hszyzge28RWrxwYjwCGGEz5Xs/Oha6OpTbp7hDJuaTcOmiQznByQMG4aNRdYNa4a1TP7gn2Jg+TTX2vzo+3stJ2zkXBel+UI6svS6oGmPmlIu9FE6uajlczE/d6kb2cWnZAu5UuUwo46+5i1Zcj2TJ3qA3Mj9U2SSPJMsByO3itpigqI2DJoBycqcHOhGTHsP25YDvZqjx8NOWnUPTmKOiu7E5YDBEog5DATrGD104p3mYXcURz2QSoZtQGo5Fe+spZbBaZo2sDGW6vMTBU5TeozORq0ySo+HsUdXXfsizONqacsqKxbiccCH2GYsinfgcsiwsN3ePP215O9/ya2eZuNFll7chbh1V2eXpHJuMcykOId8oQ9t6fk4MWuez8p2r6bhNJBc1PJb9TuepD8nz3SjJQWab8+hKJ/q1uaukVyfl8c7Y8LuZoZCVHfUSUtHUWyoTm22iU5WjqLqIEiT1TmoZrtEth60S7qxUzMwiTkqqlMVACOmW1upbyCTYYdhynSFhqwcdgA+U581k8mwx3Tx0YcC0jJYqjIAXPaHmofeKFx1ozkyEVXeXoyjzYwgFYClx3JGLg34c2ALXMp2vvHn/+LBLz9jB/NszDH8tru8sAuY2UXMbX7tBTkHrqarvtCT3kiZoXT5+UW54OfbZFVYvq56I0tDo5CrizKr4zT/DEX5zqI8VVk0Csm78jgjYae03OpKBsyGYiDL3fKwj5HDInhZ6aJSOVBUEaUMckhlpmYxOaRlq/DhdmVBVbPckKHnFR1XDdYs02GnHOaoFDeyVMKO8MzDeCg/P1mHnXKYe2EXfs7FQV6H6F5z659bes5FvUVmHY7cgnOZpdrPLZl1xqGtM16ZOYclc85YF7864xzW4v9ah7NY23+v80Pgod95xm591a5rt7ZY5gu7MA6xy1PoXjFjig3Dzkf3Gf57PUzLAXmrt9M79xcjcwRhV15bjINg3lLI9e54ZhW52YXZ5GYVFBtZ6oJuLs1GJ2tkuU6WXsYFUZ8M5sL5DAI+mibzFWPc8BHjacO56P3TmqWo++tk6A+VV8IOsmTYjlIvql7zgUONpYW1X4oRAtKyFq6WeS10NUjBVooYtnKkzVY69tk0tSjVRA0H65p1zfs6TC3x2/IcN7Vc/NcV4D4VbG7HVOG1v/E8TqMyyOUcqEy+0Bs9UO1N4xeGyOdN4Kq3TCC234qWK4aGppHJbC9Q4zVfJkMhT/VQbbnRQ2kaGQp5vAdabvnqgRflsZ4s9VGz1YKo8lAftKzE5VJoOdgFZLWa86gBmenKoMad6LLVFUMAQcyvrgd/PYqv1+nWcJnFQfNuFbeGinTra2NHFd2o4obXiDWLTPtz8G6x79Sz1vVDNOp8sGmcq75W+8a6vmVuRGbjxGYtzmm77YkNt43dNrbElQzPvwQ8fOD4+sqpXZ7LtPujEefCEKqci9msng6T587nFf8lb2rI5cJoyDm5pMcH6fPkSju52h5LqcP4JM0cSG60kzyrSbEUSG61d2S5msuzslKn4TRZmePCBy7g0gdmN12mxq8pGBl2a7+VejWWDHUcVvFlOrFYMMqwK8P+WJweypgdh6rXCpZ+fWihKFe/RzlbC0vNztFVIczc3NJsdthM2cxCfLoZia2ADR3HVQ1rhvcMJmclZzX0y4cCjj24Bmez+TzKrPtWq42lbKgiLoNL/QLMdZXT8OvhMr+zrnIaaVgb5xnxWl4+nXou9LXkhpEniQvpQGVysyePUxd/stSTx+rMR7liUFoOmvAsIwo/m0gOmIrV/DwOafVRs2EIxE8kUX7kSqO0mDAEEixBn82ikOmYbxsGv19O91Eap6OG8zKuD7My7NYscSBuGHZK3fdT68LImCNMnQrPWjSN9IRzPQuB5xxRrhkLzumw77Audw5r24HhKkqz2G3cNrbESW43cdssL5+6XeC53csNf92JKm899g25WYTE7Gf9GuBUrhZMQSMtny48TOV64f9FA3kiRhs3o78+Er3zUrQczlEpSnvAoZCDYcWArJoqQS0HetCWwSJqNkQeMwZ0aUbgE90FXcErPiizK8MYg/vs9PQiIMNR2gVFOd0Vo6t0sS8WDuXLOGS6K0NqGRBdBn+q4xQBLbqLQwYFpLhcTT1r6TlnLNo6HVwnJjpQHxMU1qXO5jEyOOoC1HJbYsu+28IK+er3by9+9hrgPvTc/uo3npOrtTXojaz8bC7XqbEg8mQhecWamgaS5bKEx1koczgvV6KlYsGDPVnVtWgamenJoJJ6Pu5mQ/XGRkRgXS1GzPm6xTr9GuaATIaLMj2OOdOV6XHMDf+nTDOyuFqturBzi6B/1HnpK19+IRQbdETHWRHkOKx91rqudWkIY21hHc6l1uFcYS3Wps5ibRHRllrJnRgrvD1YuBNOUu15tH3o9vNHny/fK6Rlgi/2tHezkCdGnpoGcquQIx5hwTvLSl4ermMOFLJq5CAjPClk0Au5kjiJTYwpW2ZshM304so/HQe4DCqOXPkywx7o+iBY+a7BjUa3qiGvaNH1ySYybf7kzEsf2gLHvngcp3F+IC7k22TV4Ix66KvWZc51RwxnU+twNmJuG7uNKwsrfVfqS4NP+yKAPYE5d8cuAIAFjodubiBPBITJrSK43axApTSQ5eCUy8OFB6KsxkzeQRMC1UHwvzKTB7D6WUlKA2V8WnmAhUK0H/mIEq2ScaoSbZWT1eXQoIK7lGlTS855hOXA91/9WKvnj33xuZCzDWk8LYP6pMC+nZq3Fudya3E2tRZnC7uN3U6d5LbElebC2sKudLe63wC3E3/JN2iw3vDhSEYDGloey2U5OmIFDV0eylHIahXW+GeXpDIoKhaUmRyFDCIv+vxOKxdTT2tnorti0tqqUp8E6VU67yNyJT4zkv/nn32Sx9LUMedVnei0hrlCVvulNjgaxVedxZb9cr3r8yhvFOd2t8fVXQTc3UXbB8/hzx79Bo2CRiqDQg7qEeaUpsGGMiEcrpzsIJcD0Rd7IA56MqMj4YHSpcmlFd4NEqBpctFhRmCIOYY5pKKpOdAc0nK6+N7PduExg195+nnRRXwLTxGex61NeBLtah6QZ1NcjmXDmTeGC9y2Te07wN2Z11f8Cd+QwwUNUGm5kga3eyjiZjUPovBAUWHOc57MFNULaMphyPhIK+4MCwDldVVlSYFgARkW//HCbj5O9StPP4/TonMcMkird6TgkNVc/GRmB5afr9yJlzbdhecJ7wV6+7XO5A8fOF5FHjRm5aCRVaqcnxzIUZWT9WFsgaI04/Smcxn6CwgsKLoYWeK1/f6Fl3a3tb8yG14EFcaFQ3jbl9Xc2xc37/TLwdQe7OO9fDL/heOATEcIqlkfIshMUXOyiCnKmZGHDS515GS9Ay1Ej2HutgAuCDg/vyjM/jjz/t18G6LaF/TGXn1ZxR+o4z7IjTGEFjOa8FLGVx/J0IQcSmvcpaqRS/39i7sMuH/QOobzj+vX8hnOvLtXXnao9j697dlT+tDt36fH64QXR+3COwjD5CvCXNHvrrx0+7p2z75yeN+8Y07t5/74V9PHw0DZsECl37Yv3e5f3MvvuN5P79JU+7k/7uQb8fb4S9Wbu94ue/yC7/mXae/x9mffvRtd3aMn6e6PG95vjV05V7dPrnbPAo77BnAjzKl9grY93qwTwH3cVlL77QrVnuyVT9+M6j4AHJ9gPcRecKP7q4k//lV8srbdd63RvE96ek+RnPsY/1X3bqdM/X8vbz+ls/fDybjdO/g+ZQG1r69n75DBPUxLd8K33mPt4iZnsmfjVrd/L+Bu97GaAG7fiqLdvIY9NcY1AVx9a9wD1+D2dh9PAHcP8lz9YvbanJEJ4O5xzN23zn3iWyfbBHC/amtOmmCCtgnPTQA32SbbRBfv6vb/AEVd/oBbQ1RQAAAAAElFTkSuQmCC"],tank:[88,41,"iVBORw0KGgoAAAANSUhEUgAAAFgAAAApCAMAAACGNR5iAAAAnFBMVEUAAAAHCQ9JOjlKOjhSVFhkYmRnTTlvcHJ1dnl5bWuAY0eKiouPjYaUhoKcjoijoqGklY+unJSyo5u3p5+9r6e9r6fBvrjDtqzDtqzHua3Hua3RvrHUzcfd1c3d1c3d1c3e2tXe2tXe2tXo3tbo3tbo3tbr4tvr4tvr4tvw6OHw6OHw6OHz6uPz6uPz6uP08eb79+379/D89ub89+r1HoMQAAAANHRSTlMA/////////////////////////8z//8z/zP///57M/57M/57M/57M/57M/57M////////BcDBYQAAAzhJREFUeNq1lwF3mjAQx+2obSeWCCGURadbKooBViLf/7vtLgRKAJl907vXh+XBj3/+F3JhNvtqhLO7REi3dyGH2/X++HZ7brDdH3lRrG6uN94fZXFzMg1/H1lR3BwcbjnINWTvdmpDxiQQkXw7cBDua7Vcg4v4GjINV9OOURrumS5ZQ5Yyzl7/bd0PTleX2UGgJ1htABxiKVmWxdk15F8Hzrk3NrYwpEdZMxlDAwAKTE2+Avzz/ZTnI2iolzSuxqgWDEBoHNWxNDFRmrdDnsOdhWepoHtpHABXY/nJPNsxQYeZxDS5eO2iqVFrXAUk7/Aqky39gs3ABrCUXbRWK7NYQyOL2IuLbCDnWB8p7XJjpRqliGt1dqllWdbo8wia8nWOpYdBZx3RS1TaoM69/CRn6afsgeZ3mHOFlqxF1xVvrBzSOmfKcmPOnx2I5YCs66fBMJXsYZej2TihIl3EsnKcpycg99DhoSHvqkacQZTVRJZKkRp8dhYfDwsHDLGnM9MzA8H9W6e4lVKiVqwA/ADgqm91qGeGVtylmlBlL9oLhCBgw7kCsLNYOE4Jg2VDL7TiFmZl79/mIhUBGJ4gqgqLp7SH0ThYjaUaPw2K3UqBdlGPC64jSfWtO5XrCQdg9SUyKK4qOIoIniGUEMv147z78p2MYFSshJVNjHLBYxcOihAER5HY+WRQOqbnsUtcF/+IiIQhi0Fi6F/AetZI14WfcNu6v8Ix83607SQmcCFIwBRCqPGMXgl5BL3AnM/RA26tybUR0uLCgomLMCEopebrJ7SxWnme9/ERueTxWbCXl7pY1vt8yrkGS9/vLsfYN3HpAGNIJEzvqJ/g+36SpFma/WHgwovb1su3uFz3StZiZ/TULPPNYkcMXWccp5vdTogkyRicvtDg+QCri2mandULXfQSDOJRtNlwZLPLGwdspoANfHu1g3bFi+HWBIqcpinbJZyn+GOi/QO4j8V6gj/FYP9H4wRxcxhlkkxyURpQg7FtAYeR2GC6S4DszVH4DnygU80/8EewSOaHUz4QDEK91hM6tV8JgwmTet8bARct97+2xP3vGLoR7Ps9vm3oZnUXLmxpr770L/pG+jGXC7eUAAAAAElFTkSuQmCC","iVBORw0KGgoAAAANSUhEUgAAAFgAAAApCAIAAAA+iXkHAAAG1klEQVR42uWZTYwcRxXHf6+61+5gByqJAm0JoSAOWU5EKAdfII5EDtzsA5J9wzf7BDc+hJB8MkcLIS2KhBZOEeJgHxDiYjkoQs7Bh+FDyUgIvNgiW8TErjVEaXveq+LQ3TOz64+d3Z31ruTW6K+n6qmu9/79r1evqmH/XfLUDDqTN/nJDu32rRDk6SRC9lqubp8nhSfGRfkU5sV9pwjZT2SVT7MK9syrnQy226tp+QSW7v0pgY1Oym7SP18K8m6rVeY98C5JYM+I2Mbw86LgJ3fPKZiigiY0YRllRUHBBHWYoIIKv/HL81k18gwlTd5lFt68e84MTahihq4dI3lSJHlyJHtyBA89is8ScR4XT9yorGi0RB22wOVt8VKOX7vMEGTeTDtb4uLX8ZwldIRqZXeOYp4UO2xZyJAgQxaQDhGkRxHkOdzJLJ4iUvhcxNduVLrQWMm7Ly5vmYgZw9iUjk0f8vt4zqwNHr1zHIuoxyKJDlMkBRLkQK5JayDkSAYiCKzBc0jsUDziEIcT3BrOU5yk8HmBV/9RadXoQf76wvKW5SxzylvTz7m6dk4VU/R+paOjpqiihmqwVKsFTZjVmoOmWlOw1NlG0FQrQfMRy0GplaDURlA50iUL2kzxbxPUBXWvmUNd1iJbiZboQfSZC1bxtyPLW6gsZ5T3ptJ4b+206ktm6D30o2MyCoxqNGBgAa1JAYPU/mpSINXkHvN6ZLVDjkCA1q6R0KEIEpAVZIj7Pm4F5ykyRabMLHyXA3zx/UoPNTe/sDxriZ23sgtoubj937M6alSYvPlbJxnBKKA1GtC6j58ufmMSeWpnQSC3M2I90nIRoCavdizImItVEGQVAfkEOYNcRWocOMFJx0X5HRbgIEf+9LodXvzwS0sz7TVm5KL55w81r2pqLJzCAvo5NGA1o4Axid9ahBS6N58GpJrcYx7jei0wVsQAavIAWkaAgNDZLQtEJENGEvIZXELA/QH3CsWPKbj+rSut25+9wvPXztqzrL28tPmma1MuRu+cs5uL8BVSTVrFerVrIIENsBobTMLuUmD//nOvAh4W+dge47QuCMi03eZRkNg5LXcQj0Qk4T6NA7cIHREfvn7l+UsX8qc4dI2PX13a8e7zg160eUO063Ey7Zma81PR8ojIHxr/uF2mWhh2LOCR2OewiLTUROSB84ZbQw7UxDMHL2Ofb/Tl5XL7dcG/mnUBpBr6mKdb2qnePbFXdQaG4Cc6n7678Z/j9voR6GFlootOI2OxtMXHcJ3z/wmUNQtD4rG8Nth8uXzM7dH3fmDUCpox0MyUHRWvRMteiYo3oopv242oeJWo0tpMGpn6Q47Wt0w/SsHaJbM1QIkKRlCicsYYKPSr7IpyVMHk5zruJcdUFtVhDi3QA8EOxR1MjdUGqkdO3cnC1lXEXfFDj873E9t3qmZjEd3Z+WF3N+IKVBDJASKy2M+slV5Qx7vndIVZq8fBvTeXi9O/4vaFcvt7h+BJEV6CgPQoAamRiJtCqXFhghJwdf/P1u8p4niQ1vUx54hMZZDJ7AhkD8Aiedjljgx5CK+QW7sv3hOkwceXLh78xpf1L5e4dr3c/g7qg4a0CAEqZIjUuCGuxq1MsBjbvseIq3ARqTpbmin5PExWj8kOebyaRnIFkH8JxyeJKYdut5Kqrnhri7qRv/vHiwB/P27Xzz8u3pnqiBdOaK6UxgTNqFRaNFaihdei1jJa4bVAi9qKoEWtRdCiNtfWwrW6YM6riyreJKpMJQ7xSjSZyhHitc9E1uUFb0Rtc0fGiJrRPDROalrRjGU0RU1tCb+oFnWE3o/2SaP3uX3j4ubx7nDHIfDes6fVVebQstGFykq09FpGLbwVUVuC2nTVMiK1uqBSqwSTWgkdO+MMOm1vSMa5Voa/fXvpja+f0ozloaZvaxpYQlOl1qhGux/0HnqPm6tXZw155yw8eL1z+KyVjbpGFxpbWNQyaoEWWOHVRXXeXFTXK8KhoK5fFNYtEJ39i3fPPzjKG189qylY9moDNW92VDXqvaHd5/1bV7Z2nL8TFh7T92v/Wxr3+t3hE7iKomGhooTCU0QcuB67Y4ephQaPxJ/+eWkTt+56Urup84w89vbgo6vbOVuTeQth045vHTqlrlFXWdloUanz0+qwNmvgz18/v6lj33zxlFpjqboc39rROatsl4K5dG+vnz1zQovKpFJXaW5+dHfWI6adn+vKLGHs/MByV0+A53K6vckp9lwCyLtGwRzP+Mu9+sS2VR5ll518yJeuPNdg8lz77t4HygkRu/GZLz8RBvfh18ktfxN6lB/7Z2LupR95Lxwo2U9X3ruh/w8Tdr39QXtftQAAAABJRU5ErkJggg=="],small:[58,27,"iVBORw0KGgoAAAANSUhEUgAAADoAAAAbCAMAAAAalWyJAAAAilBMVEUAAAAHCQ8qLjg7PkVJSkhwZGN3a2mAY0eKiouPjYaRhYCajIefn56gkoyllY+lpKOvn5izpJy2p5+8rqa8rqa+sam+sam+vLrBv7zCvrLCvrLFuK3FuK3Z1M3e2tXe2tXm3dbm3dbm3dbr4trr4trr4try6eLy6eLy6eL79+379/D89ub89+r9+OstMb3cAAAALnRSTlMA////////////////////////zP/M////zP/M//+e/57M/57M/57M////////RPQdbgAAAbBJREFUeNqdlAt3giAUx21by8p8JJBrOJZFENr3/3q7gBhqbcv/7XCOxO8+eNwg+EM5DqZpmx9OOJ6EYiqEmIJm+KTRzdNgjg9ECM2unwxockWGfYDmcTxOaItPhAjHSrm6v4cfx8/N2vebZbilYJRIPkSDnFKdUwfjk2hL1NTeamk1Yo9nvdB5zqhLUzO1UWOsrkc4sEKzDqaQZotZ5tpcWzUa720n0WxX0hKwpu5ZAzD8FNADOEcgYG1FbrXRBUzL5K20i2uzevNgbMOWtVvdNzcw8/9itl/cIptyZemv17Ljxc0VDCY0OltA2u509QGJ0i5Ud8yqcL5ApItqE1aXX624qE6vg1oV68yoT6oEUlKMsSIMXxxJYIclnE4YhbsErGBM9U2ZMVSsAC7yzlXczhWukqS7JArDgmlrFW/gpkO4KIqCwcm425SaC2y8QAqRxdO0klxKAjP9JnLWD2C96vz4LzRKdgjRsqwYr8jo1VF69h5OfqR+S0lTxDmiFed8TH5jKMOfgNtx+0aU83mAEGHZvS4xmPg63tpnBvHm1se/2lnupcDi96kt/Jce/AMD8mMETUUvuAAAAABJRU5ErkJggg==","iVBORw0KGgoAAAANSUhEUgAAADoAAAAbCAIAAACiKQvsAAAD0ElEQVR42tWYP2wdRRDGf7N3zzn+hS1ArBuUBuQGgagQVRoQlKaCjnSkoyRlqqSjAMkojUuDaFJQICpLSCgCCbnBeUEoClIkryHBSyTgPHN3S3HvPT9HtvMcOyFs8Wk12jfz7bdzO7MPHvAQkGP19gCJ3jXykX06/lejfDi6PqKe7+kuPwrqysNKBpGjbf0+iObjUldm9ij/0acmB8TOR+b6ydZ57bAW7bC20q7WrjKGSmVSq6usrBWs5KtnlmdVN+/DQO7r4L64fd5a1DCr9PZrNJ420Xq6RPZ0f8LbkBCPJMTjtnLh37yGzVU6qO0E3z+7fO9TlUNm2/T61VvntcW00u3a7LQa2mBt1CZoF60NmqN1QfOm5mA5KvMmKJigzqtL5rwVW1o+rXPYY59ZVf/0/PJBuZv3Z7ynzOt/nDE7pYrVaFxAAxZpAk2kCbSRLtBNYe5xA+YhQ8SRCchVZB53GbeIg3KLwdk8l1/4sdIn+fXFpYPycD/GdTyjGWsqldq20e1atz8wjarBLKoFbaM1aDvKVO2wDu0Y6xotB81oxkDBCDoRWKLJNZPT6lAnVoiW2KDTE8v6+ND8K7deWtr73t1X419O0Z6mizTQgEGzRhNo1mgD7douLfMYc4TxnN4CRAiwBkEEJJIDbgsyLiLgwM1TrFB+ziCx+eHJb87ac/U/Ly/PVCaaS+ea9QW6tRGPdvcpdxECOZIhR2DEsrcwsUyITqvTr1zFVRAhIiAB2RjxLjzF+5x4N29SfDtjVbvOTuwdHJI9DGGCCfGQwCND8OQ0su/Me/uYvfR7WIDh1LH29gXk4qgBdWtsws1qJrrlxQv1O+egQgJEJCBT6CIuIGMUj0u72E/2sCfmHkHiaDL5rjvIY2wgfT1zz/Az4OEGLlDcoJjCsp97ioSrKGoEXBrthPEOJ9jnMWMc5U+CanSB5Iou0UELltDI38hfV9qrGzJ7xbrzxKJJpWVtZVBqLSora52rbIAOvA6wMmgZrQhaRHXBXFTnVZI5ryTDqyTFG0nxlvv7IWn2mpNlb3lVu7e0jdYlbTCNWqN1tXF9ZW96M1aKu5Z9d/KsDmotapurdQ4bBC28lskKry6p8yao0NcFFQw0c+nKhWknb7x6zrqkbVSrTFFl/ebKQWXi/rgCr99Zml7zpV+kTAxqykThceASblRyPx5e2DvGb0PaioYffl+5d2s1e5cjh2mGPn3qPXWVueqjraVjaSnlsAwO9WCcpXc7VBfl9gyfH0xznY/srTzGV/XB0ubdUeRhPV52fpZndn3sWjzq/9/0419C90del7DX5gAAAABJRU5ErkJggg=="]};var va=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),zn=(n,t,e)=>{let i=va((e-n)/(t-n));return i*i*(3-2*i)};function ay(n){let t=n>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Aa=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},qd=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=zn(0,1,n-e),r=zn(0,1,t-i),o=Aa(e,i),a=Aa(e+1,i),l=Aa(e,i+1),c=Aa(e+1,i+1);return o+(a-o)*s+(l-o)*r+(o-a-l+c)*s*r},tu=n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4,ly=n=>n<=.0031308?n*12.92:1.055*n**(1/2.4)-.055,Yd=(n,t,e)=>{n=tu(n/255),t=tu(t/255),e=tu(e/255);let i=Math.cbrt(.4122214708*n+.5363325363*t+.0514459929*e),s=Math.cbrt(.2119034982*n+.6806995451*t+.1073969566*e),r=Math.cbrt(.0883024619*n+.2817188376*t+.6299787005*e);return[.2104542553*i+.793617785*s-.0040720468*r,1.9779984951*i-2.428592205*s+.4505937099*r,.0259040371*i+.7827717662*s-.808675766*r]},eu=n=>Math.round(va(ly(va(n)))*255);function nu([n,t,e]){let i=(n+.3963377774*t+.2158037573*e)**3,s=(n-.1055613458*t-.0638541728*e)**3,r=(n-.0894841775*t-1.291485548*e)**3;return[eu(4.0767416621*i-3.3077115913*s+.2309699292*r),eu(-1.2684380046*i+2.6097574011*s-.3413193965*r),eu(-.0041960863*i-.7034186147*s+1.707614701*r)]}var Ul=n=>Yd(parseInt(n.slice(1,3),16),parseInt(n.slice(3,5),16),parseInt(n.slice(5,7),16)),Fe=(n,t,e)=>[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e,n[2]+(t[2]-n[2])*e],Yt=Object.fromEntries(Object.entries({white:"#fcf8f1",red:"#dc3a22",redD:"#b92a1c",orange:"#f07a26",orangeD:"#d65f1c",yellow:"#f6bf3e",yellowD:"#e3a228",ink:"#26222c",inkL:"#4b4551",gold:"#f0ad1c",goldD:"#b96d08",goldL:"#fff0a4",silver:"#c3cee0",silverD:"#7f8fac",silverL:"#fbfdff",blue:"#8ea4c6",blueD:"#566d95",brown:"#b98b4a",brownD:"#5d4a28",cream:"#f3e0b6",jade:"#1f7f8c",jadeD:"#1c2f66",warm:"#fff4d2"}).map(([n,t])=>[n,Ul(t)])),xa=new Map,iu=n=>[n.s,n.b,Math.round(n.h*99),n.c,Math.round(n.k*99),n.t,n.m,n.r,n.d].join();function Xd(n){let t=iu(n);if(xa.has(t))return xa.get(t);let e=ay(n.s),i=e()*90,s=e()*90,r=(y,m,d)=>d*(qd(y*10+i,m*3+s)-.5)+d*.55*(qd(y*25+s,m*7.5+i)-.5),o=n.m,a=n.m===1?[Yt.orange,Yt.orangeD]:n.m===2?[Yt.gold,Yt.goldD]:[[Yt.red,Yt.redD],[Yt.orange,Yt.orangeD],[Yt.yellow,Yt.yellowD]][n.c||0],l=[],c=[];if(n.t)l.push([.118+e()*.012,0,.062,.3+e()*.06,.12]);else if(n.h>.04&&n.b!==3){let y=Math.min(4,1+Math.floor(e()*3.4)),m=.45+.6*n.h,d=e()<.5?-1:1,w=e();for(let x=0;x<y;x++){let v=.4/y;l.push([.13+(x+.5)*(.78/y)+(e()-.5)*.07,d*(x%2?-1:1)*e()*(y>1?.36:.12),v*m*(.85+e()*.35),.3+.34*n.h+e()*.22,.62])}w<.42&&l.push([.12,(e()-.5)*.1,.07,.34,.2])}if(n.k>.04)if(n.b===2&&!o){let y=6+Math.floor(e()*3);for(let m=0;m<y;m++)c.push([.24+(m+.3+e()*.4)*(.7/y),0,.013+e()*.014+.008*n.k,9,.7,(e()-.5)*.3])}else if(n.k<.55||n.b===1||n.b===2){let y=3+Math.round(n.k*13);for(let m=0;m<y;m++)c.push([.27+e()*.62,(e()-.5)*1.05,.013+e()*e()*.05*(.6+n.k),.08+e()*.2*(.6+n.k),.5])}else{let y=3+Math.floor(e()*3);for(let m=0;m<y;m++)c.push([.1+(m+.35+e()*.4)*(.84/y),0,.03+e()*.045*n.k+.012,9,.95,(e()-.5)*.34]);e()<.7&&c.push([.17,0,.022,9,.5,e()<.5?.22:-.22])}let h=(y,m,d)=>{let w=-9;for(let[x,v,E,_,S,I]of y){let M=I===void 0?1-Math.hypot((m-x)/E,(d-v)/_):1-Math.abs(m-x-I*d)/E;M>-S&&(w=Math.max(w,M+r(m+x,d,S)))}return w},u=n.b===4;function f(y,m){let d=Math.abs(m),w;if(n.d){w=Fe(Yt.jadeD,Yt.jade,zn(.08,.5,d));let v=.6+r(y,m,.1);return d>v&&(w=Fe(Yt.orange,Yt.gold,zn(v,v+.22,d))),y<.2&&d>.3&&(w=Fe(w,Yt.red,.5)),d<.1&&y>.2&&(w=Yt.gold),w}o?w=o===1?Fe(Yt.goldD,Yt.gold,zn(0,.34,d+.06)):Fe(Yt.silverD,Yt.silver,zn(0,.34,d+.06)):n.b===5?w=d>.62?Fe(Yt.brown,Yt.cream,zn(.62,.86,d)):Fe(Yt.brownD,Yt.brown,zn(.02,.5,d)):n.b===3?(w=Fe(Yt.blueD,Yt.blue,zn(.02,.46,d)),y<.235&&(w=Fe(w,Yt.white,.55)),n.h>.04&&d>.6-.16*n.h+r(y,m,.14)?w=Fe(a[0],Yt.white,.08):d>.7&&(w=Fe(w,Yt.white,.75))):u?w=d>.66?Fe(Yt.ink,Yt.inkL,zn(.66,.95,d)):Yt.ink:n.b===1?w=n.c===1?Fe(Yt.orangeD,Yt.orange,zn(0,.4,d+.1)):Fe(Yt.redD,Yt.red,zn(0,.4,d+.1)):n.b===2?w=Fe(Yt.yellowD,Yt.yellow,zn(0,.4,d+.1)):w=Yt.white;let x=n.t||y>.062&&y<.955&&d<(y<.22?.46:.8);return l.length&&x&&h(l,y,m)>0&&(w=Fe(a[1],a[0],zn(0,.36,d+.1))),c.length&&y>.03&&h(c,y,m)>0&&(w=Yt.ink),w}let p=n.d?Fe(Yt.orange,Yt.gold,.55):o===1?Fe(Yt.gold,Yt.goldL,.45):o===2?Yt.silverL:n.b===5?Ul("#c98850"):u?Ul("#57505e"):n.b===1?Fe(Yt.orange,Yt.white,.35):n.b===2?Fe(Yt.yellow,Yt.white,.4):n.b===3?Fe(a[0],Yt.white,n.h>.04?.45:.9):Ul("#fbeee8"),g={at:f,fin:p,metal:o,gem:!!n.r||!!n.d,dragon:!!n.d,dark:u||n.k>.6,tex:null};g.tex=new Int32Array(4704);for(let y=0;y<49;y++)for(let m=0;m<96;m++){let[d,w,x]=nu(f((m+.5)/96,(y-24)/24));g.tex[y*96+m]=d<<16|w<<8|x}return xa.size>160&&xa.clear(),xa.set(t,g),g}var Nl=[{id:"white",name:"백잉어",star:1,note:"티 없이 하얘요",wild:"lake"},{id:"red",name:"홍잉어",star:1,note:"머리부터 꼬리까지 붉어요",wild:"lake"},{id:"crow",name:"까마귀잉어",star:1,note:"밤처럼 까매요",wild:"lake"},{id:"lemon",name:"노랑잉어",star:1,note:"볕을 닮은 노란빛",wild:"valley"},{id:"redwhite",name:"홍백",star:2,note:"흰 몸에 붉은 무늬",from:["white","red"]},{id:"ink",name:"먹점박이",star:2,note:"흰 몸에 먹을 톡톡",from:["white","crow"]},{id:"redink",name:"홍먹",star:2,note:"붉은 몸에 먹무늬",from:["red","crow"]},{id:"orange",name:"감빛잉어",star:2,note:"잘 익은 감 같은 주황빛",from:["red","lemon"]},{id:"yellowwhite",name:"노랑무늬",star:2,note:"흰 몸에 노란 무늬",from:["white","lemon"]},{id:"tiger",name:"호랑잉어",star:2,note:"노란 몸에 검은 줄무늬",from:["lemon","crow"]},{id:"three",name:"삼색",star:3,note:"붉은 무늬 위에 먹점",from:["redwhite","crow"]},{id:"indigo",name:"쪽빛잉어",star:3,note:"푸른 등을 가졌어요",from:["white","crow"]},{id:"sun",name:"단정",star:3,note:"이마에 붉은 해 하나",from:["white","redwhite"]},{id:"blackwhite",name:"흑백",star:3,note:"먹구름 같은 굵은 무늬",from:["ink","crow"]},{id:"inkthree",name:"먹삼색",star:3,note:"굵은 먹이 몸을 감아요",from:["three","crow"]},{id:"silver",name:"백은",star:4,note:"달빛 같은 은빛",from:["white","white"]},{id:"gold",name:"황금",star:4,note:"온몸이 금빛으로 빛나요",from:["lemon","lemon"]},{id:"goldmark",name:"금무늬",star:4,note:"금빛 위에 어린 무늬",from:["gold","redwhite"]},{id:"silvermark",name:"금은",star:4,note:"은빛 위에 어린 무늬",from:["silver","yellowwhite"]},{id:"gem",name:"보석비늘",star:5,note:"비늘마다 반짝여요",gift:"gem"},{id:"dragon",name:"용비늘",star:5,note:"폭포를 오른 잉어의 빛",gift:"dragon"}],ri=Object.fromEntries(Nl.map(n=>[n.id,n]));function yn(n){return n.d?"dragon":n.r?"gem":n.m?(n.m===1?"gold":"silver")+(n.h>.04||n.k>.04?"mark":""):n.t?"sun":n.b===3?"indigo":n.b===4?"crow":n.b===1?n.k>.04?"redink":n.c===1?"orange":"red":n.b===2?n.k>.04?"tiger":"lemon":n.h>.04?n.k>.04?n.k<.55?"three":"inkthree":n.c===2?"yellowwhite":"redwhite":n.k<=.04?"white":n.k<.55?"ink":"blackwhite"}var Ki=n=>ri[yn(n)]?.name||"잉어",cy=()=>Math.floor(Math.random()*4294967296),to=n=>({s:cy(),b:0,h:0,c:0,k:0,t:0,m:0,r:0,d:0,...n});function Kd(n,t=Math.random){let e=t();return to({b:n==="valley"?2:e<.42?0:e<.78?1:4})}var mr={white:()=>to({}),red:()=>to({b:1}),crow:()=>to({b:4}),lemon:()=>to({b:2})};function hy(n){let t=n.m===1?["Y"]:n.m===2?["W"]:n.b===1?[n.c===1?"O":"R"]:n.b===2?["Y"]:n.b===3?["W","K"]:n.b===4?["K"]:["W"];return n.h>.04&&t.push("ROY"[n.c]),n.t&&t.push("R"),n.k>.04&&t.push("K"),[...new Set(t)]}function eo(n,t,e=Math.random,i={},s=0){let r=new Set,o={...to({}),s:Math.floor(e()*4294967296)},a=[n,t];for(let I of a){let M=hy(I),b=M.length===1?M:M.filter(()=>e()<.68);for(let D of b.length?b:[M[Math.floor(e()*M.length)]])r.add(D)}let l=r.has("W"),c=r.has("K"),h=r.has("R")&&r.has("Y")&&!r.has("O"),u=e(),f=e(),p=r.has("O")||h&&u<.72?1:r.has("R")&&(!h||u<.86)?0:r.has("Y")?2:-1,g=(I,M)=>I.length?va(I.reduce((b,D)=>b+D,0)/I.length+(e()-.5)*.4,.08,1):M(),y=()=>g(a.map(I=>I.h).filter(I=>I>.04),()=>.28+e()*.62),m=()=>{let I=a.map(b=>b.k>.04?b.k:0).filter(Boolean),M=a.filter(b=>b.b===4&&!b.m).length;return I.length&&M?va((I[0]+.8)/2+(e()-.5)*.4,.1,1):g(I,()=>.1+e()*.42)},d=()=>{p===2?o.b=2:(o.b=1,o.c=p)};l&&p>=0?(o.c=p,c?f<.14?(o.b=3,o.h=y()):f<.26?o.h=y():f<.34?(o.c=0,o.k=m()):(o.h=y(),o.k=m()):f<.07?o.c=0:f<.14?d():f<.23&&p===0?o.t=1:o.h=y()):l?c&&(f<.08?o.b=0:f<.16?o.b=4:f<.36?o.b=3:o.k=m()):p>=0?c&&f<.12?o.b=4:(d(),c&&f>.24&&(o.k=m())):o.b=4;let w=a.filter(I=>I.m),x=!l&&!c&&p>0,v=l&&p<0&&!c,E=e();if(w.length&&E<.26*w.length?o.m=w[Math.floor(e()*w.length)].m:E>1-(.006+s+(x?.03:v?.024:0))&&(o.m=e()<(x?.92:v?.08:p>0?.6:.35)?1:2),o.m){let I=p>=0&&!(o.m===1&&p===2)&&e()<.62;Object.assign(o,{b:0,t:0,h:I?y():0,k:c&&e()<.5?m():0})}let _=a.filter(I=>I.r).length,S=a.filter(I=>I.d).length;return(_?e()<.22*_:i.gem&&e()<.04)&&(o.r=1),(S?e()<.18*S:i.dragon&&e()<.025)&&(o.d=1),o}var Qd={},Jd=[],su=Object.keys(hs).length;for(let[n,[t,e,i,s]]of Object.entries(hs)){let r=o=>{let a=Object.assign(new Image,{src:"data:image/png;base64,"+o});return a.decode().then(()=>{let l=document.createElement("canvas"),c=l.getContext("2d",{willReadFrequently:!0});return l.width=t,l.height=e,c.drawImage(a,0,0),c.getImageData(0,0,t,e).data})};Promise.all([r(i),r(s)]).then(([o,a])=>{if(Qd[n]={w:t,h:e,a:o,m:a},!--su)for(let l of Jd.splice(0))l()})}function uy(n,t,e){let{w:i,h:s,a:r,m:o}=Qd[e],a=Xd(t),l=n.getContext("2d"),c=l.createImageData(i,s),h=c.data,u=!(t.b===0&&!t.m)||t.d;for(let f=0;f<i*s*4;f+=4){if(!r[f+3])continue;let p=o[f+2],g;if(p){let y=o[f]/255,m=o[f+1]/127.5-1,d=(1-m)/2,w=p-1>>3,x=a.at(y,d),[v,E,_]=x,S=(p-1&7)/5;u&&(v*=1-.13*zn(.02,.52,m));let I=y>.27?Aa(Math.round(y*255),Math.round(m*127)):0;if(a.gem&&I>.74){let M=a.dragon?Yt.goldL:Yt.silverL,b=I>.87?.92:.6;[v,E,_]=Fe([v,E,_],M,b)}if(a.metal){let M=Math.exp(-(((m-.42)/.17)**2))*.62+Math.exp(-(((m+.28)/.13)**2))*.3;[v,E,_]=Fe([v,E,_],a.metal===1?Yt.goldL:Yt.silverL,Math.min(.9,M*(.55+.45*(w/31))+(I>.88?.5:0))),S=Math.min(1,S*1.6)}if(w<16){let M=.2+.8*w/16;v=v*M+.01*(1-M),_-=.016*(1-M)}else{let M=(w-16)/15*.62,b=a.metal===2?Yt.silverL:a.metal||a.dragon?Yt.goldL:Yt.warm;[v,E,_]=Fe([v,E,_],b,M)}if(S>0){let M=a.metal||a.dragon?.6:.12,b=[Math.min(.985,x[0]+.46*(1-x[0])),x[1]*1.45,x[2]*1.45];[v,E,_]=Fe([v,E,_],Fe([.99,0,.012],b,M),S*(a.dark?.55:.9))}g=nu([v,E,_])}else if(o[f]===1){let[y]=Yd(r[f],r[f+1],r[f+2]),m=y/.945;g=nu([Math.min(.985,a.fin[0]*m),a.fin[1]*(.5+.5*m),a.fin[2]*(.5+.5*m)])}else g=[r[f],r[f+1],r[f+2]];h[f]=g[0],h[f+1]=g[1],h[f+2]=g[2],h[f+3]=r[f+3]}l.putImageData(c,0,0)}var Ll=new Map;function oi(n,t="big"){let e=document.createElement("canvas"),i=t+iu(n);[e.width,e.height]=hs[t];let s=()=>{let r=Ll.get(i);r||(r=document.createElement("canvas"),[r.width,r.height]=hs[t],uy(r,n,t),Ll.size>90&&Ll.clear(),Ll.set(i,r)),e.getContext("2d").drawImage(r,0,0)};return su?Jd.push(s):s(),e}var Zd=()=>!su;var ya=new Map,fy=Oe.carp;function Bl(n){let t=iu(n);if(!ya.has(t)){ya.size>200&&ya.clear();let e=ri[yn(n)];ya.set(t,{...fy,id:"koi:"+t,name:Ki(n),at:["lake","valley"],size:[8,95],star:e?Math.min(4,e.star):2,hidden:!1,sky:void 0,mark:"none",power:1.05,glow:n.d?"#8ff0d8":n.m===1?"#ffd76a":n.m===2?"#dfe9ff":void 0,koi:Xd(n),genes:n})}return ya.get(t)}var jd=n=>13+n*.46;var wa=12,au=3,Ol=60,tp=20,dy=6,py=900,my=240,gy=25,ep=9e3,gr=n=>n&&typeof n=="object"&&!Array.isArray(n),no=(n,t)=>n+Math.random()*(t-n),Qi=(n,t,e=0,i=1e12)=>Number.isFinite(n)?Math.min(i,Math.max(e,n)):t,xy=new Set(["yard","tank","box","lake"]),$d={b:4,c:2,t:1,m:2,r:1,d:1},ou=n=>ri[yn(n)]?.star||0,ru=n=>{if(!gr(n))return null;let t={s:Qi(n.s,1,0,4294967295)>>>0,h:Qi(n.h,0,0,1),k:Qi(n.k,0,0,1)};for(let e in $d)t[e]=Math.floor(Qi(n[e],0,0,$d[e]));return t};function np(n){let t={t:0,n:1,list:[],eggs:[],next:0,pair:[],born:0,kinds:{},luck:0,gift:{},...gr(n)?n:{}};for(let e of["t","n","next","born","luck"])t[e]=Qi(t[e],e==="n"?1:0);t.list=(Array.isArray(t.list)?t.list:[]).map(e=>{let i=gr(e)&&ru(e.g);return i&&Number.isInteger(e.i)&&xy.has(e.at)?{i:e.i,g:i,max:Qi(e.max,60,20,99),b:Qi(e.b,0,-1e9),at:e.at,p:Array.isArray(e.p)?e.p.slice(0,2):null,...e.last>0?{last:Qi(e.last,8,8,99)}:{}}:null}).filter(Boolean).slice(0,wa+Ol+tp+32),t.eggs=(Array.isArray(t.eggs)?t.eggs:[]).map(e=>{let i=gr(e)&&ru(e.g);return i?{g:i,r:Qi(e.r,0),p:Array.isArray(e.p)?e.p.slice(0,2):null}:null}).filter(Boolean).slice(0,au),t.pair=(Array.isArray(t.pair)?t.pair:[]).filter(e=>t.list.some(i=>i.i===e&&i.at==="yard")).slice(0,2),t.n=Math.max(t.n,1,...t.list.map(e=>e.i+1)),gr(t.kinds)||(t.kinds={});for(let e in t.kinds){let i=t.kinds[e],s=gr(i)&&ru(i.g);s&&yn(s)===e?t.kinds[e]={n:Qi(i.n,1,1),g:s}:delete t.kinds[e]}return gr(t.gift)||(t.gift={}),["gem","dragon"].includes(t.sure)||(t.sure=""),t}var fs=(n,t)=>Math.round((8+(t.max-8)*(1-Math.exp(-Math.max(0,n.t-t.b)/ep)))*10)/10,xr=(n,t)=>fs(n,t)>=gy,lu=n=>ou(n.g),Un=(n,t)=>n.list.filter(e=>e.at===t),ds=(n,t)=>n.list.find(e=>e.i===t),io=n=>n.eggs.filter(t=>t.r<=n.t).length;function yy(n){let t=Un(n,"yard").filter(i=>xr(n,i)),e=n.pair.map(i=>t.find(s=>s.i===i)).filter(Boolean);if(t.length<2)return null;for(;e.length<2;){let i=t[Math.floor(Math.random()*t.length)];e.includes(i)||e.push(i)}return e}function Fl(n){let t=n.koi;if(!n.own.yard||t.n>1)return!1;for(let e of[mr.white(),mr.red()])t.list.push({i:t.n++,g:e,max:no(56,74),b:t.t-3e4,at:"yard",p:null}),cu(t,e);return t.next=t.t+30,!0}function ip(n,t){let e=n.koi;if(!n.own.yard||e.n<2||!(t>0))return;let i=e.t+t;e.from<=e.next||(e.from=e.t);for(let s=0;s<400&&e.next<=i;s++){e.t=Math.max(e.t,e.next);let r=e.eggs.length<au?yy(e):null,o=e.born+e.eggs.length===0;if(r){let a=eo(r[0].g,r[1].g,Math.random,e.gift,Math.min(.03,e.luck*6e-4));o&&yn(r[0].g)!==yn(r[1].g)&&Object.assign(a,{b:0,h:no(.5,.8),c:0,k:0,t:0,m:0,r:0,d:0}),e.sure&&!o&&(a[e.sure==="gem"?"r":"d"]=1,e.sure==="gem"&&(a.d=0,!a.h&&!a.k&&!a.m&&(a.h=no(.5,.8))),e.sure=""),e.eggs.push({g:a,r:e.t+(o?40:my),p:[r[0].i,r[1].i]})}e.from=e.t,e.next=e.t+(e.born+e.eggs.length<3?200:py*no(.85,1.15))}e.t=i}function zl(n,t){let e=n.koi,i=t==="yard";return[t,wy(n,t),i?e.eggs.map(s=>({ripe:s.r<=e.t})):[],i&&e.pair.length===2?e.pair.map(s=>"k"+s):[]]}var cu=(n,t,e=1)=>{let i=yn(t),s=n.kinds[i];return n.kinds[i]={n:(s?.n||0)+e,g:s?.g||t},!s},sp=n=>{let t=Un(n,"lake").sort((e,i)=>ou(e.g)-ou(i.g));for(;t.length>tp;){let e=t.shift();n.list.splice(n.list.indexOf(e),1)}};function Ay(n,t,e){let i=n.koi,s={i:i.n++,g:t,max:no(48,94),b:i.t,at:us(n,"yard")?"yard":"box",p:e},r=cu(i,t),o=r?5:0;return i.list.push(s),n.coins+=o,sp(i),{koi:s,isNew:r,coins:o}}function rp(n){let t=n.koi,e=t.eggs.findIndex(s=>s.r<=t.t);if(e<0)return null;if(!us(n,"yard")&&!us(n,"box"))return{packed:!0};let[i]=t.eggs.splice(e,1);return t.born++,t.luck=i.g.m||i.g.r||i.g.d?0:t.luck+1,Ay(n,i.g,i.p)}var vy=n=>16-n.fish.tank.length-Un(n.koi,"tank").length,us=(n,t)=>t==="yard"?Un(n.koi,"yard").length<wa:t==="box"?Un(n.koi,"box").length<Ol:t==="tank"?!!n.own.tank&&vy(n)>0:!0;function hu(n,t,e){let i=n.koi,s=ds(i,t);return!s||s.at===e||!us(n,e)?!1:(s.at=e,e==="lake"&&(s.last=fs(i,s)),i.pair=i.pair.filter(r=>r!==t),i.list.push(i.list.splice(i.list.indexOf(s),1)[0]),sp(i),!0)}function op(n,t){n.pair=n.pair.includes(t)?n.pair.filter(e=>e!==t):[...n.pair,t].slice(-2)}function ap(n,t,e){let i=n.koi,s=t.i&&ds(i,t.i);if(n.coins+=2,s){let f=Math.max(0,e-(s.last||e));return s.last=e,{koi:s,again:!0,up:f,isNew:!1,coins:2}}let r=i.list.filter(f=>f.at!=="lake"&&yn(f.g)===yn(t.g)),o=r.filter(f=>f.at==="yard").length,a=no(Math.max(48,e+4),98),l={i:0,g:t.g,max:a,b:i.t+Math.log(1-(e-8)/(a-8))*ep,at:"yard",p:null},c=n.own.yard?r.length>=dy?"same":o<2&&Un(i,"yard").length<wa-1?"":us(n,"box")?"box":"full":"yard";(!c||c==="box")&&(l.i=i.n++,l.at=c||"yard",i.list.push(l));let h=cu(i,t.g),u=h?5:0;return n.coins+=u,{koi:l,why:c,isNew:h,coins:u+2}}function wy(n,t){let e=n.koi,i=t==="yard"?[]:n.fish[t].map(s=>({id:s,cm:n.log[s].best,sp:Oe[s]}));if(t!=="bowl")for(let s of Un(e,t))i.push({id:"k"+s.i,cm:fs(e,s),sp:Bl(s.g),koi:s});return i}function lp(n,t){if(t.wild)return`${t.wild==="lake"?"호숫가":"산골 계곡"}에서 낚여요`;if(t.gift)return n.gift[t.gift]?"알에서 드물게 태어나요":"물의 주인이 품고 있는 무늬예요";let[e,i]=t.from.map(r=>ri[r].name),s=t.star>3?"아주 드물게 ":t.star>2?"가끔 ":"";return e===i?`${e}끼리 두면 ${s}태어나요`:`${e}${cp(e)} ${i} 사이에서 ${s}태어나요`}var cp=n=>(n.charCodeAt(n.length-1)-44032)%28?"과":"와";function hp(n,t){let[e,i]=(t.p||[]).map(s=>ds(n,s)).filter(Boolean).map(s=>Ki(s.g));return xr(n,t)?e&&i?e===i?`${e} 부부의 아이예요`:`${e}${cp(e)} ${i}의 아이예요`:t.p?"우리 연못에서 태어났어요":"물에서 만났어요":"아직 어려요"}var uu=n=>n.eggs.length>=au||Un(n,"yard").filter(t=>xr(n,t)).length<2?null:Math.min(1,Math.max(0,(n.t-n.from)/Math.max(1,n.next-n.from)||0));var zs=(n,t,e=0,i=1e13)=>Number.isFinite(n)?Math.min(i,Math.max(e,n)):t,up=n=>n&&typeof n=="object"&&!Array.isArray(n),fp=(n,t)=>n+Math.random()*(t-n),yr=[{id:"meok",at:"lake",name:"먹구름",title:"호수의 주인",size:[241,330],gift:"gem",note:"등에 풀이 자랄 만큼 오래 산 메기예요",traces:[["끊어진 줄","밧줄만큼 굵은데 단번에 끊겼어요"],["펴진 바늘","쇠바늘이 엿가락처럼 펴졌어요"],["찢어진 통발","안에서 찢고 나갔어요"],["이빨 자국 난 노","한입에 이만큼이에요"],["하얀 수염","팔 길이보다 긴 수염이에요"],["빛바랜 사진","할아버지의 할아버지 때도 이만했대요"]]},{id:"mir",at:"valley",name:"미르",title:"계곡의 주인",size:[178,246],gift:"dragon",note:"폭포를 오르면 용이 된다는 잉어예요",traces:[["금가루 묻은 돌","금빛 몸을 비비고 갔어요"],["손바닥만 한 비늘","물에 담그면 푸르게 빛나요"],["부러진 낚싯대","줄이 끝까지 풀려 나갔어요"],["긁힌 바위","폭포를 오르려다 남긴 자국 같아요"],["오래된 그림 조각","폭포를 오른 잉어는 용이 된대요"],["푸른 구슬","귀를 대면 물소리가 들려요"]]}],so=Object.fromEntries(yr.map(n=>[n.id,n])),Pi=n=>yr.find(t=>t.at===n),Ge=6,ps=3,by=[170,540,900,1200,1500,1500],My=1e3;function dp(n){let t={};for(let e of yr){let i=up(n)&&up(n[e.id])?n[e.id]:{},s=Math.floor(zs(i.n,0,0,9999));t[e.id]={found:s?Ge:Math.floor(zs(i.found,0,0,Ge)),wait:zs(i.wait,0,0,1e6),hp:zs(i.hp,100,0,100),n:s,best:zs(i.best,0,0,999),last:zs(i.last,0,0,999),day:zs(i.day,0),seen:Math.floor(zs(i.seen,0,0,1e6))}}return t}var Ai=n=>n.found<Ge?by[n.found]:n.hp<=ps?25:My,Hl=n=>n.wait>=Ai(n),fu=(n,t)=>{n.wait=Math.min(Ai(n),n.wait+t)};function du(n){return n.wait=0,n.found<Ge?n.found++:-1}function pp(n,t){let e=[];for(n.wait+=t*.3;n.found<Ge&&e.length<2&&n.wait>=Ai(n);){let i=n.wait-Ai(n);e.push(du(n)),n.wait=i}return n.wait=Math.min(n.wait,Ai(n)),e}function mp(n,t){let e=n.lord[t.id],i=!e.n,[s,r]=t.size,o=Math.round(Math.min(r,i?fp(s,s+(r-s)*.3):e.best+fp(-6,13))*10)/10,a=o>e.best,l=i?30:10,c=[];return i&&(e.day=Date.now(),n.koi.gift[t.gift]=1,n.koi.sure=t.gift),i&&t.at==="lake"&&!n.own.valley&&(n.own.valley=1,c.push("산골 계곡으로 가는 길을 알려 주었어요")),i&&c.push(n.own.yard?`다음 알에서 ${t.gift==="gem"?"보석비늘":"용비늘"}이 태어나요`:`마당 연못에 ${t.gift==="gem"?"보석비늘":"용비늘"} 무늬가 열렸어요`),c.push("어탁을 뜨고 다시 놓아주었어요"),Object.assign(e,{n:e.n+1,last:o,best:Math.max(e.best,o),hp:100,wait:0}),n.coins+=l,{cm:o,first:i,isBest:a&&!i,coins:l,lines:c}}var Vl={},Gl={},Ar={},ro={},oo={},pu={},mu={},_y=n=>import(Yi(`js/${n}.js`)),gp=null,_n={ready:!1,load(){return gp||=Promise.all(["fishart","shopart","tankart","lordart","traceart"].map(_y)).then(([n,t,e,i,s])=>{for(let[r,o]of[[Vl,n.ART],[Gl,t.ICON],[Ar,t.PHOTO],[ro,e.TANK],[oo,i.LORDART],[pu,s.TRACEART],[mu,s.INK]])Object.assign(r,o);_n.ready=!0}).catch(n=>{throw gp=null,n})},when(n){_n.ready?n():_n.load().then(n,()=>{})}};var xu=452,yu=184,Ey=84/52,ql={w:452,h:184,art:"",bowl:{x:238,y:119,rx:51,ry:47,water:98,floor:151,k:1},tank:{x:46,y:28,w:361,h:122},pond:{x:240,y:137,rx:139,ry:29,ex:14,ey:8,x0:84,y0:98,w:314,h:80,lamp:[388,120,74],nest:[135,146]}},Sy={w:640,h:360,art:"-wide",bowl:{x:339,y:224,rx:82,ry:76,water:190,floor:275,k:Ey},tank:{x:59,y:63,w:526,h:204},pond:{x:318,y:223,rx:204,ry:50,ex:26,ey:14,x0:80,y0:152,w:496,h:142,lamp:[582,200,112],nest:[161,240]}},un={bowl:{name:"작은 어항",seats:3,max:17},yard:{name:"마당 연못",seats:12,max:120},tank:{name:"거실 수족관",seats:16,max:9999}},ba=(n,t)=>n!=="yard"&&t.size[1]<=un[n].max,xp=n=>6+17*(1-Math.exp(-n/36)),Ty={dawn:"dusk",day:"day",dusk:"dusk",night:"night"},Ry=new Set("songsari gangjunchi binge euneo whitecloud guppy zebradanio swordtail".split(" ")),yp=n=>n*n*(3-2*n),En=(n,t,e)=>Math.min(e,Math.max(t,n)),Ne=(n,t)=>n+Math.random()*(t-n),Ji=Math.PI*2,Jn=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},vi=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=u=>u*u*(3-2*u),r=s(n-e),o=s(t-i),a=Jn(e,i),l=Jn(e+1,i),c=Jn(e,i+1),h=Jn(e+1,i+1);return a+(l-a)*r+(c-a)*o+(a-l-c+h)*r*o},Cy=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],Vs=n=>[parseInt(n.slice(1,3),16),parseInt(n.slice(3,5),16),parseInt(n.slice(5,7),16)],Au=(n,t,e,i)=>n[En(Math.floor(t*(n.length-1)+(Cy[(i&3)*4+(e&3)]+.5)/16),0,n.length-1)],wp=(n,t)=>{let e=document.createElement("canvas");return e.width=n,e.height=t,[e,e.getContext("2d")]};function Yl(n,t,e){let[i,s]=wp(n,t),r=s.createImageData(n,t);for(let o=0;o<t;o++)for(let a=0;a<n;a++){let l=e(a,o);l&&r.data.set([l[0],l[1],l[2],l[3]??255],(o*n+a)*4)}return s.putImageData(r,0,0),i}var bp=n=>{let t=new Image;return t.src=n,t},Iy=n=>bp("data:image/png;base64,"+n),Wl=n=>n.complete&&n.naturalWidth>0,ky={},Py=(n,t,e)=>ky[n+e.art+t]||=bp(Yi(`art/${n}${e.art}-${t}.png`)),ao={};function Dy({id:n,sp:t,art:e},i=1,s=0){e&&(n=e+t.id);let r=i*3+s+1;if(ao[n]?.sets[r])return ao[n].sets[r];if(e&&!Zd())return null;if(e&&!ao[n]){let p=Object.keys(ao).filter(g=>g.includes("koi:"));p.length>40&&delete ao[p[0]]}let o=ao[n]||={im:e?oi(t.genes,e):Iy(ro[n][2]),sets:[]};if(!e&&!Wl(o.im))return null;let[a,l]=e?hs[e]:ro[n],c=Math.max(1,a*.045)*(i?1:.45),h=n==="jangeo"||n==="imugi",u=s*.085,f=4+Math.ceil(a/2*Math.abs(u));return o.sets[r]=Array.from({length:8},(p,g)=>{let[y,m]=wp(a,l+f*2);for(let d=0;d<a;d++){let w=1-d/a;m.drawImage(o.im,d,0,1,l,d,f+Math.round(Math.sin(g/8*Ji-w*(h?6:3.2))*c*(h?.4+w*.7:w*w*1.4)+(a/2-d)*u),1,l)}return y})}var Ly={day:["#b7e3e4","#9ad4da","#7ec3cf","#66b0c1","#519db1","#418a9f"],dusk:["#a3cdc4","#83b9b6","#66a2a6","#4f8b95","#3e7584","#305f70"],night:["#8fc2cc","#6fa9ba","#558fa6","#427891","#33617b","#274c64"]},Uy=["#e9dcc0","#cdbb98","#f4eee0","#b79f7e","#e7a9a0","#8fb7c0"].map(Vs);function Ny(n,t){let{x:e,y:i,rx:s,ry:r,water:o,floor:a}=ql.bowl,l=t.bowl.k,c=y=>Yl(t.w,t.h,(m,d)=>y((m+.5-t.w/2)/l+226,(d+.5-t.h/2)/l+92,m,d)),h=Ly[n].map(Vs),u=n==="day"?1:.82,f=(y,m)=>y.map(d=>d*m),p=c((y,m,d,w)=>{let x=(y-e)/s,v=(m-i)/r,E=Math.hypot(x,v);if(m>=163&&Math.hypot((y-e-5)/50,(m-167)/5)<1)return E<1?null:[28,14,8,95];if(E>=1||m<76)return null;if(m<o)return[235,248,250,E>.95?120:26];if(m>a+(vi(y*.22,3)-.5)*5){let _=Jn(d>>1,(w>>1)+40);return f(Uy[Math.floor(_*6)],u*(.72+.3*Jn(d,w)-(E>.9?.16:0)))}return[...Au(h,En((m-o)/(a-o)+(E>.86?.2:0),0,1),d,w),214]}),g=c((y,m)=>{let d=(y-e)/s,w=(m-i)/r,x=Math.hypot(d,w),v=Math.atan2(w,d),E=Math.hypot((y-e)/25,(m-76.5)/3.6);if(E<1.06&&E>.86)return[240,252,252,m>=76.5?235:130];if(m<76||x>1.012)return null;if(x>.972)return[226,246,248,m<o?130:165];if(m>=o-2&&m<o+2&&x<.97){let _=Math.abs(d)/Math.sqrt(1-((o-i)/r)**2);return m>=o+1&&_<.9||m>=o&&m<o+1&&_>=.9?[240,253,252,210]:m<o-1&&_<.86?[240,253,252,90]:m<o+1?[214,242,243,70]:null}return x>.8&&x<.88&&v>-2.72&&v<-2.2?[255,255,255,165]:x>.82&&x<.86&&v>-2.1&&v<-1.96?[255,255,255,140]:x>.86&&x<.91&&v>.1&&v<.75?[255,255,255,80]:null});return[p,g]}var gu=ql.tank.w,Hs=ql.tank.h,By={day:["#8fdbe0","#6cc8d5","#4fb2c8","#3a9ab8","#2b82a5","#206c90","#19597b"],night:["#6cc0d2","#4aa5bf","#348aaa","#267193","#1c5b7c","#154866","#103a54"]};function Oy(n,t){let e=t.tank,i=By[n==="day"?"day":"night"].map(Vs),s=n==="day"?1:.84,r=["#5a3d2c","#7a5539","#96704a"].map(Vs),o=["#bfa877","#d6c293","#e8d9ae","#a99364"].map(Vs),a=["#48606a","#5d7780","#76919a","#8ea8ad"].map(Vs),l=(h,u)=>h.map(f=>f*u),c=h=>Hs-13-Math.round(vi(h*.018,4)*9+vi(h*.09,9)*3);return Yl(e.w,e.h,(h,u)=>{let f=h/e.w*gu,p=u/e.h*Hs,g=p/Hs,y=c(f);if(p>=y){let w=Jn(h,u),x=(p-y)/16;return Jn(h>>2,(u>>1)+5)>.93?l(a[2+(h>>2&1)],s):l(o[w>.86?3:w>.55?1:w>.25?2:0],s*(1.02-x*.35))}for(let[w,x,v,E]of[[262,38,46,3],[304,26,30,8],[68,24,22,15]]){let _=(f-w)/x,S=(Hs-8-p)/v,I=1+(vi(f*.12+E,p*.12)-.5)*.5;if(S>0&&_*_+S*S<I*I*.98){let M=En(.5-_*.45+S*.35+(vi(f*.3,p*.3+E)-.5)*.9,0,.999);return l(a[Math.floor(M*4)],s*(M>.7&&vi(f*.16,p*.2+E)>.55?.92:1))}}for(let[w,x,v,E,_]of[[118,116,205,62,6],[160,92,178,44,3.4],[186,74,232,70,3],[205,62,222,36,2.6]]){let S=v-w,I=E-x,M=En(((f-w)*S+(p-x)*I)/(S*S+I*I),0,1),b=Math.hypot(f-w-S*M-Math.sin(M*7)*3,p-x-I*M),D=_*(1-M*.45)+(vi(f*.25,p*.25)-.5)*1.8;if(b<D){let N=(x+I*M-p)/D;return l(r[N>.25?2:N>-.4?1:0],s*(.9+.2*vi(f*.5,p*.12)))}}let m=vi(f*.024+9,2)*34+vi(f*.11,7)*9,d=Au(i,En(g*.95+Math.abs(f/gu-.5)*.18,0,1),h,u);return Hs-p<16+m?d.map((w,x)=>w*.86+[16,44,52][x]*.14):d})}var Ap=(()=>{let n=(()=>{let i=5;return()=>(i=i*16807%2147483647)/2147483647})(),t=[],e=(i,s,r,o,a,l,c=1)=>{for(let h=0;h<s;h++)t.push({x:i+(n()-.5)*o,y:Hs-9-n()*4,h:r*(.55+n()*.5),p:n()*6,w:c,c:a[Math.floor(n()*a.length)],layer:l})};return e(28,17,92,34,["#3f8f54","#4fa45c","#357a4b","#69b765"],0,2),e(344,14,84,26,["#3f8f54","#4fa45c","#357a4b"],0,2),e(222,9,60,20,["#a8503f","#c4654a","#8a3f38"],0,2),e(100,9,40,22,["#6fbf6a","#8ed07a","#57a85e"],0),e(150,16,15,34,["#7cc46c","#93d57e","#5fae5d"],1),e(306,20,17,44,["#7cc46c","#93d57e","#5fae5d"],1),e(8,9,34,14,["#57a85e","#6fbf6a"],1,2),t})();function vp(n,t,e,i){let s=i.w/gu,r=i.h/Hs;for(let o of t){n.fillStyle=o.c;let a=o.h*r,l=o.w>1&&r>1.3?3:o.w;for(let c=0;c<a;c+=2){let h=c/a,u=i.x+o.x*s+Math.sin(e*.8+o.p+h*2.4)*h*h*(2+a*.055);n.fillRect(Math.round(u),Math.round(i.y+o.y*r-c-2),h>.9?1:h>.6?Math.min(l,2):l,2)}}}var Mp={day:["#a9ad87","#87a88c","#659b8f","#4a8a88","#3a7a7e","#306c73"],dusk:["#8d8464","#75806c","#5d766f","#47686a","#385a60","#2d4c55"],night:["#4b6470","#3b586a","#2d4b61","#234057","#1b354b","#152b3f"]},Fy=n=>parseInt(Mp[n][3].slice(1),16);function zy(n,t){let e=t.pond,i=Mp[n].map(Vs),s={day:"#b9b7a4",dusk:"#94886e",night:"#5a7386"}[n],r=Vs(s);return Yl(e.w,e.h,(o,a)=>{let l=Math.hypot((o+e.x0-e.x)/(e.rx+e.ex),(a+e.y0-e.y)/(e.ry+e.ey)),c=En((1.08-l)*1.25+(vi(o*.07,a*.13)-.5)*.35,0,1),h=Au(i,c,o,a);return vi(o*.3,a*.52+20)>.72&&c<.8?h.map((f,p)=>f+(r[p]-f)*.42*(1-c*.8)):h})}var Hy={},Vy=(n,t)=>Hy[t.w+"_"+n]||=Yl(t.w/2,t.h/2,(e,i)=>{let s=9,r=9,o=e/11,a=i/5.5;for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++){let h=Math.floor(o)+c,u=Math.floor(a)+l,f=Jn(h,u+90)*Ji,p=Math.hypot(h+.5+Math.cos(f+n/8*Ji)*.36-o,u+.5+Math.sin(f*1.7+n/8*Ji)*.36-a);p<s?(r=s,s=p):p<r&&(r=p)}return r-s<.1?[255,255,230,255]:null});function Xl(n,t=!1){let e=t?Sy:ql,i=e.w,s=e.h,r=e.bowl,o=e.tank,a=e.pond,l=13*(o.h/Hs);n.width=i,n.height=s;let c=n.getContext("2d"),h={};c.imageSmoothingEnabled=!1;let u="bowl",f=[],p=[],g=[],y=null,m=0,d=[],w=null,x=4,v=(A,B,H)=>h[A+B]||=H(B,e);function E(A,B=A.y){let H=A.w/2,W=A.h/2;if(u==="tank")return[o.x+6+H,o.x+o.w-6-H,o.y+9+W,o.y+o.h-l-W];let V=r.water+4*r.k+W,K=r.floor-1-W,J=Math.min(1,Math.max(Math.abs(B-W-r.y),Math.abs(B+W-r.y))/r.ry),k=Math.max(3,r.rx*.93*Math.sqrt(1-J*J)-H);return[r.x-k,r.x+k,V,Math.max(V,K)]}function _(A,B=!1){A.t=Ne(8,20);let H=-1;for(let W=0;W<6;W++){let V,K;if(u==="yard"){let k=Ne(0,Ji),G=Math.sqrt(Math.random())*.92;V=a.x+Math.cos(k)*G*a.rx,K=a.y+Math.sin(k)*G*a.ry}else{let[,,k,G]=E(A,r.y+6),Q=Fs.has(A.id),$=Q?Ne(.86,1.05):Ry.has(A.id)?Ne(0,.32):Ne(.04,.95),ot=k+(G-k)*$;K=En(B||Q?ot:A.y+En(ot-A.y,-Ne(4,26),Ne(4,26)),k,G);let[yt,Mt]=E(A,K),Ct=Math.random()<.24?-A.dir:A.dir;V=B?Ne(yt,Mt):A.x+Ct*Ne(.22,.7)*(Q?.5:1)*(Mt-yt),V>Mt?V=A.dir>0&&Mt-A.x>26?Mt:A.x-Ne(.2,.6)*(Mt-yt):V<yt&&(V=A.dir<0&&A.x-yt>26?yt:A.x+Ne(.2,.6)*(Mt-yt)),V=En(V,yt,Mt)}let J=1e6;for(let k of f)k!==A&&(J=Math.min(J,Math.hypot(V-k.tx,(K-k.ty)*1.8),Math.hypot(V-k.x,(K-k.y)*1.8)*1.2));J>H&&(H=J,A.tx=V,A.ty=K)}}function S(A,B){let H=A.sp||Oe[A.id],W=En((A.cm-H.size[0])/(H.size[1]-H.size[0]),0,1),V=H.koi?A.cm<40?"small":"tank":"",[K,J]=V?hs[V]:ro[A.id],k={id:A.id,sp:H,art:V,cm:A.cm,w:K,h:J,len:H.koi?xp(A.cm):Il(H,W)*.86,dir:Math.random()<.5?-1:1,turn:0,v:0,head:Ne(0,Ji),bend:0,phase:Ne(0,8),z:Jn(B,A.id.length),t:0,x:0,y:0,tx:0,ty:0,vy:0,rest:!1,push:0,kick:Ne(0,2),work:.2,tilt:0},G=En((u==="yard"?k.len:K)/90,.1,1.2);return k.speed=4.6+4.4*Math.sqrt(G),k.beat=1.55-.7*Math.min(1,G),k.slow=1.05+.75*G,_(k,!0),k.x=k.tx,k.y=k.ty,_(k),Math.random()<.45&&(k.rest=!0,k.t=Ne(1,9)),k}let I=A=>u==="yard"?[A.x+Math.cos(A.head)*A.len/2,A.y+Math.sin(A.head)*A.len*.62/2]:[A.x+A.dir*A.w*.46,A.y];function M(A,B,H){(A.kick-=H)<0&&B>.5&&(A.push=Ne(.45,.8),A.kick=Ne(1.7,3.4)*(.75+A.slow*.3)),A.push>0?(A.push-=H,A.v+=(B*1.3-A.v)*Math.min(1,H*1.9)):A.v-=A.v*Math.min(1,H*(B>.5?.34:.9)),A.work+=((A.push>0?1:.12+.38*Math.min(1,A.v/A.speed))-A.work)*Math.min(1,H*2.6)}function b(A,B){A.t-=B;let H=null,W=1e9;for(let Ct of g){let[lt,q]=I(A),Rt=Math.hypot(Ct.x-lt,Ct.y-q);Rt<W&&Rt<170&&(W=Rt,H=Ct)}if(H){if(A.rest=!1,A.tx=u==="yard"?H.x:H.x-A.dir*A.w*.4,A.ty=H.y,W<4.5){g.splice(g.indexOf(H),1);let[Ct,lt]=I(A);p.push({k:"heart",x:Ct,y:lt-5,t:0,life:1.3}),A.t=.8}}else A.rest?A.t<0&&(A.rest=!1,_(A)):(A.t<0||Math.hypot(A.tx-A.x,A.ty-A.y)<7)&&(Math.random()<(Fs.has(A.id)?.85:.5)?(A.rest=!0,A.t=Ne(4,12)*(Fs.has(A.id)?2:1)):_(A));let V=H?2.5:1;if(u==="yard"){let Ct=Math.atan2((A.ty-A.y)/.62,A.tx-A.x),lt=Math.hypot(A.tx-A.x,A.ty-A.y),q=A.rest?0:Math.atan2(Math.sin(Ct-A.head),Math.cos(Ct-A.head)),Rt=(.35+.045*A.v)*V*B,ht=En(q*B*1.6,-Rt,Rt);A.head+=ht,A.bend+=(En(-ht/Math.max(B,1e-4)*.8,-.8,.8)-A.bend)*Math.min(1,B*2.5),M(A,A.rest?0:Math.min(A.speed*V,2+lt*.7)*(.45+.55*Math.max(0,Math.cos(q))),B),A.phase+=B*(.9+5.4*A.beat*A.work*(H?1.4:1)*.62),A.x+=Math.cos(A.head)*A.v*B,A.y+=Math.sin(A.head)*A.v*.62*B;let xt=Math.hypot((A.x-a.x)/a.rx,(A.y-a.y)/a.ry);xt>1&&(A.x=a.x+(A.x-a.x)/xt,A.y=a.y+(A.y-a.y)/xt,!H&&!A.rest&&_(A));return}let K=A.tx-A.x;(!A.rest&&Math.abs(K)>9?Math.sign(K):A.dir)!==A.dir||A.turn>.5?(A.turn+=B/A.slow*(H?1.7:1),A.turn>=1&&(A.dir=-A.dir,A.turn=0)):A.turn=Math.max(0,A.turn-B/A.slow);let k=Math.cos(yp(A.turn)*Math.PI);M(A,A.rest?0:A.turn>0?A.speed*.5:Math.min(A.speed*V,1.5+Math.abs(K)*.6),B),A.phase+=B*8*(.16+A.beat*A.work*(H?1.35:.8)),A.x+=A.dir*k*A.v*B;let G=.9+.42*A.v*(H?1.6:1);if(A.vy+=(En((A.ty-A.y)*.45,-G,G)*(A.rest?.25:1)-A.vy)*Math.min(1,B*1.3),!Fs.has(A.id)){for(let Ct of f)if(Ct!==A){let lt=1-Math.abs(Ct.x-A.x)/((Ct.w+A.w)*.46),q=(A.y-Ct.y)/((Ct.h+A.h)*.62);lt>0&&Math.abs(q)<1&&(A.vy+=(q<0||q===0&&A.z<Ct.z?-1:1)*lt*(1-Math.abs(q))*B*9)}}A.y+=A.vy*B;let Q=A.vy/Math.max(3,A.v);A.tilt=A.turn>0||Math.abs(Q)<.2?0:Math.abs(Q)>.32?-Math.sign(Q):A.tilt;let[$,ot,yt,Mt]=E(A);A.x=En(A.x,$,ot),A.y=En(A.y,yt,Mt)}function D(A,B){if(u==="yard"){let k=[Math.round(A.head*12),Math.floor(A.phase*1.6),Math.round(A.bend*8),B].join();A.pose!==k&&(A.pose=k,A.runs=kl(A.sp,A.len,Math.round(A.head*12)/12,Math.floor(A.phase*1.6)/1.6,Math.round(A.bend*8)/8,B==="night"?.34:.1,Fy(B),A.runs||[]));let G=Math.round(A.x),Q=Math.round(A.y),$=A.runs,ot=A.len>14?2:1,yt=A.len>14?4:3;c.fillStyle="rgba(10,30,36,.26)";for(let Mt=0;Mt<$.length;Mt+=4)c.fillRect(G+$[Mt]+ot,Q+$[Mt+1]+yt,$[Mt+2],1);for(let Mt=0;Mt<$.length;Mt+=4)c.fillStyle="#"+$[Mt+3].toString(16).padStart(6,"0"),c.fillRect(G+$[Mt],Q+$[Mt+1],$[Mt+2],1);return}A.hard=A.work>(A.hard?.34:.5)?1:0;let H=Dy(A,A.hard,A.tilt);if(!H)return;let W=H[Math.floor(A.phase)&7],V=A.dir*Math.cos(yp(A.turn)*Math.PI),K=Math.max(3,Math.round(A.w*Math.max(.2,Math.abs(V)))),J=Fs.has(A.id)?0:Math.sin(m*.55+A.z*9)*.9;c.save(),c.translate(Math.round(A.x),Math.round(A.y+J)),V<0&&c.scale(-1,1),c.drawImage(W,-(K>>1),-(W.height>>1),K,W.height),c.restore()}function N(A){if(!A.sp.glow)return;let B=A.w*.75,H=c.createRadialGradient(A.x,A.y,2,A.x,A.y,B);H.addColorStop(0,A.sp.glow+(A.sp.koi?"24":"55")),H.addColorStop(1,A.sp.glow+"00"),c.save(),c.globalCompositeOperation="lighter",c.fillStyle=H,c.fillRect(A.x-B,A.y-B,B*2,B*2),c.restore()}let j=[];function L(A){if(!d.length)return;let[B,H]=a.nest,W=A==="night"?.62:A==="day"?1:.84,V=(K,J,k)=>`rgb(${Math.round(K*W)},${Math.round(J*W)},${Math.round(k*W)})`;for(let K=-4;K<=5;K++){let J=Math.round((d.length*6+6)*Math.sqrt(Math.max(0,1-(K/5.6)**2)));c.fillStyle=K>3?V(38,74,46):K<-2?V(110,156,78):V(78,124,62),c.fillRect(B+(d.length-1)*5-J,H+3+K,J*2,1)}d.forEach((K,J)=>{let k=K.ripe?Math.round(Math.sin(m*9+J*2)*(Math.sin(m*1.3+J)>.2?1:0)):0,G=B+J*11+k,Q=H-1;if(K.ripe){let $=c.createRadialGradient(G,Q,1,G,Q,13+Math.sin(m*4)*2);$.addColorStop(0,"rgba(255,226,140,.6)"),$.addColorStop(1,"rgba(255,226,140,0)"),c.save(),c.globalCompositeOperation="lighter",c.fillStyle=$,c.fillRect(G-16,Q-16,32,32),c.restore()}for(let[$,ot]of[[-4,3],[-3,5],[-2,7],[-1,7],[0,7],[1,7],[2,7],[3,5],[4,3]])c.fillStyle=$>2?V(214,120,62):$<-2?V(255,214,150):V(247,168,92),c.fillRect(G-(ot>>1),Q+$,ot,1);c.fillStyle=V(120,52,36),c.fillRect(G,Q,2,2),c.fillRect(G-1,Q+1,1,1),c.fillStyle=V(255,246,224),c.fillRect(G-2,Q-2,2,1),c.fillRect(G-2,Q-1,1,1)})}function X(){c.beginPath(),c.ellipse(r.x,r.y,r.rx*.97,r.ry*.97,0,0,Ji),c.clip()}function F(){for(let A of g)c.fillStyle="#7a4a24",c.fillRect(Math.round(A.x),Math.round(A.y),2,2),c.fillStyle="#c98a4a",c.fillRect(Math.round(A.x),Math.round(A.y),1,1);for(let A of p){let B=A.t/A.life,H=Math.round(A.x),W=Math.round(A.y);if(A.k==="heart"){c.globalAlpha=1-B*B,c.fillStyle="#ff7f96";for(let[V,K,J]of[[-2,0,2],[1,0,2],[-2,1,5],[-1,2,3],[0,3,1]])c.fillRect(H+V,Math.round(W-B*9)+K,J,1);c.globalAlpha=1}else if(A.k==="ring"){c.fillStyle=`rgba(235,250,248,${.6*(1-B)})`;let V=2+B*12;for(let K=0;K<24;K++)c.fillRect(Math.round(A.x+Math.cos(K/24*Ji)*V),Math.round(A.y+Math.sin(K/24*Ji)*V*.5),1,1)}else c.fillStyle="rgba(232,250,252,.85)",A.big?(c.fillRect(H,W-1,2,1),c.fillRect(H,W+2,2,1),c.fillRect(H-1,W,1,2),c.fillRect(H+2,W,1,2)):c.fillRect(H,W,1,1)}}function T(A,B,H){p.push({k:"bubble",x:A,y:B,big:H,t:0,life:20,vy:Ne(12,22),p:Ne(0,6)})}return{get kind(){return u},get fish(){return f},get named(){return y?.f||null},set(A,B,H=[],W=[]){A!==u&&(u=A,f=[],g=[],p=[],y=null);let V=new Map(f.map(K=>[K.id,K]));f=[],d=H,x=Math.min(x,4),j=W;for(let[K,J]of B.filter(k=>k.sp?.koi||Oe[k.id]&&ro[k.id]).entries())f.push(V.get(J.id)||S(J,K));for(let K of f)if(K.cm=B.find(J=>J.id===K.id).cm,K.sp.koi){K.len=xp(K.cm);let J=K.cm<40?"small":"tank";J!==K.art&&(K.art=J,[K.w,K.h]=hs[J])}f.sort((K,J)=>K.z-J.z),y&&!f.includes(y.f)&&(y=null)},choose(A){w=A},tap(A,B){if(u==="yard"&&d.some((W,V)=>W.ripe&&Math.hypot(A-a.nest[0]-V*11,B-a.nest[1])<11))return"egg";for(let W=f.length-1;W>=0;W--){let V=f[W],K=u==="yard"?V.len*.45:V.w*.5,J=u==="yard"?V.len*.3:V.h*.55;if(Math.abs(A-V.x)<Math.max(8,K)&&Math.abs(B-V.y)<Math.max(7,J))return y={f:V,t:4},"fish"}if(!(u==="tank"?A>o.x+4&&A<o.x+o.w-4&&B>o.y&&B<o.y+o.h:u==="bowl"?Math.hypot((A-r.x)/r.rx,(B-r.y)/r.ry)<1:Math.hypot((A-a.x)/(a.rx+8),(B-a.y)/(a.ry+5))<1)||g.length>14)return"";for(let W=0;W<5;W++)if(u==="yard"){let V=A+Ne(-9,9),K=B+Ne(-4,4);g.push({x:V,y:K,vy:0,t:0}),W<2&&p.push({k:"ring",x:V,y:K,t:0,life:.9})}else g.push({x:En(A+Ne(-8,8),u==="tank"?o.x+8:r.x-40*r.k,u==="tank"?o.x+o.w-8:r.x+40*r.k),y:(u==="tank"?o.y+5:r.water+3)+Ne(0,5),vy:Ne(5,9),t:0});return"food"},render(A,B){m+=A;let H=Ty[B]||"day",W=Py(u,H,e);for(let V of f)b(V,A);for(let V=g.length-1;V>=0;V--){let K=g[V];K.t+=A,K.y=Math.min(K.y+K.vy*A,u==="tank"?o.y+o.h-l+1:u==="bowl"?r.floor:K.y),K.t>16&&g.splice(V,1)}for(let V=p.length-1;V>=0;V--){let K=p[V];K.t+=A,K.k==="bubble"&&(K.y-=K.vy*A,K.x+=Math.sin(m*5+K.p)*A*5,K.y<(u==="tank"?o.y+4:r.water+2)&&(K.t=K.life)),K.t>=K.life&&p.splice(V,1)}if(c.clearRect(0,0,i,s),u==="bowl"){Wl(W)&&c.drawImage(W,0,0);let[V,K]=v("bowl",H,Ny);c.drawImage(V,0,0),c.save(),X();for(let J=0;J<9;J++){c.fillStyle=["#3f8f54","#5fae5d","#4c9c57"][J%3];let k=r.x+(J<6?-27+J*2.6:20+(J-6)*3)*r.k,G=(J<6?34:20)*(.7+.35*Jn(J,3))*r.k;for(let Q=0;Q<G;Q+=2){let $=Q/G;c.fillRect(Math.round(k+Math.sin(m*.9+J+$*2.4)*$*$*4),Math.round(r.floor+2-Q),$>.85?1:t?3:2,2)}}for(let J of f)D(J,H);if(F(),c.restore(),c.drawImage(K,0,0),f.length&&Math.random()<A*.5){let J=f[Math.floor(Math.random()*f.length)],[k,G]=I(J);T(k,G-1,Math.random()<.3)}}else if(u==="tank"){c.drawImage(v("tank",H,Oy),o.x,o.y),c.save(),c.beginPath(),c.rect(o.x,o.y,o.w,o.h),c.clip();let V=Math.floor(m*9)/9,K=f.slice(0,Math.floor(f.length/2)),J=f.slice(K.length);vp(c,Ap.filter(k=>!k.layer),V,o);for(let k of K)D(k,H);c.fillStyle=H==="day"?"rgba(58,150,184,.16)":"rgba(30,96,130,.18)",c.fillRect(o.x,o.y,o.w,o.h-l-1),c.globalCompositeOperation="lighter";for(let k=0;k<Math.round(o.w/62);k++){let G=o.x+24+k*62+Math.sin(m*.25+k*1.7)*14,Q=12+k%3*7,$=(.05+.025*Math.sin(m*.6+k*2))*(H==="day"?1:.8);for(let ot=0;ot<6;ot++)c.fillStyle=`rgba(190,240,240,${$*(1-ot/6)})`,c.fillRect(Math.round(G-ot*6),o.y+Math.round(ot*o.h*.156),Q+ot*3,Math.round(o.h*.156))}c.globalCompositeOperation="source-over";for(let k of J)N(k),D(k,H);vp(c,Ap.filter(k=>k.layer),V,o),F(),c.fillStyle="rgba(224,250,250,.85)";for(let k=0;k<o.w;k++)c.fillRect(o.x+k,o.y+2+Math.round(Math.sin(k*.09+m*1.3)*.8+Math.sin(k*.031-m*.8)*.8),1,1);c.fillStyle="rgba(214,246,248,.22)",c.fillRect(o.x,o.y,o.w,3),c.fillStyle="rgba(255,255,255,.055)";for(let k=0;k<o.h;k++)c.fillRect(o.x+Math.round(o.w*.81-k*.6),o.y+k,26,1),c.fillRect(o.x+Math.round(o.w*.81-k*.6)+38,o.y+k,7,1);c.restore(),Math.random()<A*7&&T(o.x+o.w*.68+Ne(-2,2),o.y+o.h-l-5,Math.random()<.35),Wl(W)&&c.drawImage(W,0,0)}else{c.drawImage(v("yard",H,zy),a.x0,a.y0),c.save(),c.globalAlpha={day:.17,dusk:.12,night:.05}[H],c.drawImage(Vy(Math.floor(m*3.2)&7,a),a.x0,a.y0,a.w,a.h),c.restore();for(let V of f.slice().sort((K,J)=>K.y-J.y)){if(V.id===w){c.fillStyle="rgba(255,244,196,.85)";for(let K=0;K<30;K++){let J=K/30*Ji+m*.6;K%5<3&&c.fillRect(Math.round(V.x+Math.cos(J)*V.len*.62),Math.round(V.y+Math.sin(J)*V.len*.4),1,1)}}N({...V,w:V.len}),D(V,H)}if((x-=A)<0){x=Ne(5,10);for(let V of f)j.includes(V.id)&&p.push({k:"heart",x:V.x,y:V.y-8,t:0,life:1.5})}L(H),F(),c.fillStyle=H==="night"?"rgba(170,196,255,.5)":"rgba(255,255,255,.42)";for(let V=0;V<(t?48:26);V++){let K=Math.sin(m*(.6+Jn(V,1))+V*2.4);K>.72&&c.fillRect(Math.round(a.x0+12+Jn(V,2)*(a.w-24)),Math.round(a.y0+8+Jn(V,3)*(a.h-16)),2+Math.round(K*2),1)}if(H==="night"){let[V,K,J]=a.lamp,k=c.createRadialGradient(V,K,4,V,K,J);k.addColorStop(0,"rgba(255,176,90,.30)"),k.addColorStop(1,"rgba(255,176,90,0)"),c.fillStyle=k,c.fillRect(a.x0,a.y0,a.w,a.h)}Wl(W)&&c.drawImage(W,0,0)}return y&&(y.t-=A)<0&&(y=null),y&&{name:y.f.sp.name,cm:y.f.cm,x:y.f.x,y:y.f.y-(u==="yard"?y.f.len*.3:y.f.h/2)-4}}}}var _p=[["go","집과 여행"],["prop","자리 꾸미기"],["bob","찌"],["hat","모자"],["cat","고양이"]],wu=[{id:"bowl",tab:"go",name:"작은 어항",price:20,note:"작은 물고기를 3마리까지 데려와요"},{id:"yard",tab:"go",name:"마당 연못",price:60,need:"bowl",note:"비단잉어가 알을 낳는 연못이에요"},{id:"tank",tab:"go",name:"거실 수족관",price:480,need:"yard",note:"아무리 큰 물고기도 16마리까지"},{id:"valley",tab:"go",name:"산골 계곡",price:250,note:"구름 위, 후지산이 보이는 못이에요"},{id:"pinwheel",tab:"prop",name:"바람개비",price:30,note:"바람이 세면 더 빨리 돌아요"},{id:"telescope",tab:"prop",name:"망원경",price:50,note:"맑은 밤하늘을 올려다봐요"},{id:"ducks",tab:"prop",name:"오리 가족",price:80,note:"엄마 뒤를 졸졸 따라다녀요"},{id:"bulbs",tab:"prop",name:"꼬마전구",price:90,note:"해가 지면 물가가 환해져요"},{id:"canoe",tab:"prop",name:"빨간 카누",price:100,note:"물결을 따라 흔들려요"},{id:"fire",tab:"prop",name:"모닥불",price:110,note:"타닥타닥 따뜻해요"},{id:"lantern",tab:"prop",name:"연꽃등",price:130,note:"밤이면 물 위에서 은은하게 빛나요"},{id:"tent",tab:"prop",name:"텐트",price:150,note:"오늘은 여기서 자고 갈까요"},{id:"red",tab:"bob",name:"빨간 찌",price:0,note:"처음부터 쓰던 찌예요"},{id:"acorn",tab:"bob",name:"도토리 찌",price:15,note:"숲에서 주웠어요"},{id:"duck",tab:"bob",name:"오리 찌",price:25,note:"꽥 소리는 안 나요"},{id:"berry",tab:"bob",name:"딸기 찌",price:25,note:"먹으면 안 돼요"},{id:"frog",tab:"bob",name:"개구리 찌",price:35,note:"눈만 내놓고 떠 있어요"},{id:"lotus",tab:"bob",name:"연꽃 찌",price:45,note:"물 위에 핀 꽃 같아요"},{id:"star",tab:"bob",name:"별 찌",price:60,note:"밤에 빛나요"},{id:"straw",tab:"hat",name:"밀짚모자",price:0,note:"낚시꾼의 오랜 친구"},{id:"beanie",tab:"hat",name:"방울 털모자",price:30,note:"빙어 낚는 날에 딱이에요"},{id:"cap",tab:"hat",name:"물고기 모자",price:30,note:"앞에 물고기가 그려져 있어요"},{id:"rain",tab:"hat",name:"노란 우비 모자",price:40,note:"비 오는 날 써 보세요"},{id:"flower",tab:"hat",name:"꽃 밀짚모자",price:50,note:"들꽃을 꽂았어요"},{id:"leaf",tab:"hat",name:"연잎 모자",price:60,note:"연못에서 하나 빌려 왔어요"},{id:"calico",tab:"cat",name:"삼색이",price:0,note:"언제나 옆자리에"},{id:"cheese",tab:"cat",name:"치즈",price:60,note:"햇볕 드는 자리를 좋아해요"},{id:"mackerel",tab:"cat",name:"고등어",price:60,note:"이름만 고등어예요"},{id:"tuxedo",tab:"cat",name:"턱시도",price:60,note:"늘 차려입고 다녀요"},{id:"white",tab:"cat",name:"하양이",price:60,note:"눈 오는 날엔 잘 안 보여요"},{id:"black",tab:"cat",name:"까망이",price:60,note:"밤에는 눈만 반짝여요"},{id:"scarf",tab:"cat",name:"빨간 목도리",price:30,note:"어떤 고양이에게나 어울려요"}],Ql=Object.fromEntries(wu.map(n=>[n.id,n])),Gy=(n,t,e)=>(n.star>=4?10:n.star===3?2:1)+({gold:3,mini:2,silver:1}[t]||0)+(e?2:0),vu="cat-fishing.v1",lo=n=>n&&typeof n=="object"&&!Array.isArray(n);function Ep(){let n={};try{n=JSON.parse(localStorage.getItem(vu)||"{}")}catch{}lo(n)||(n={});let t={log:{},done:{},sound:!0,auto:!0,own:{},place:"lake",view:"",home:"bowl",seen:0,wait:0,moon:0,sights:{},...n};for(let e of["log","done","own","sights"])lo(t[e])||(t[e]={});for(let e in t.log)(!Oe[e]||!lo(t.log[e])||!(t.log[e].n>0))&&delete t.log[e];Number.isFinite(t.coins)||(t.coins=Math.min(60,Object.values(t.log).reduce((e,i)=>e+i.n,0))),t.coins=Math.max(0,Math.floor(t.coins)),t.use={hat:"straw",cat:"calico",bob:"red",scarf:!1,props:[],...lo(n.use)?n.use:{}},t.use.props=(Array.isArray(t.use.props)?t.use.props:[]).filter(e=>Ql[e]?.tab==="prop"),t.fish={bowl:[],yard:[],tank:[],...lo(n.fish)?n.fish:{}};for(let e in un)t.fish[e]=(Array.isArray(t.fish[e])?t.fish[e]:[]).filter(i=>t.log[i]&&ba(e,Oe[i])).slice(0,un[e].seats);t.place!=="lake"&&!t.own[t.place]&&(t.place="lake"),t.own[t.home]||(t.home="bowl"),(!un[t.view]||!t.own[t.view])&&(t.view=""),t.basket=(Array.isArray(t.basket)?t.basket:[]).filter(e=>Array.isArray(e)&&Oe[e[0]]&&e[1]>0).slice(0,30),t.seen>0||(t.seen=0),Kl=t.seen,t.tint>=.2&&t.tint<=1||(t.tint=1),typeof t.music!="boolean"&&(t.music=t.sound!==!1),t.wait>=0&&t.wait<1||(t.wait=0),Number.isInteger(t.moon)&&t.moon>=0&&t.moon<8||(t.moon=0);for(let e in t.sights)lo(t.sights[e])||delete t.sights[e];return t.koi=np(n.koi),t.lord=dp(n.lord),t}var wi={on:!0,lost:()=>{}},Kl=0,Sp=n=>{if(wi.on){try{if((JSON.parse(localStorage.getItem(vu)||"{}")?.seen||0)>Kl)return wi.on=!1,wi.lost()}catch{}n.seen=Kl=Math.max(Date.now(),Kl+1);try{localStorage.setItem(vu,JSON.stringify(n))}catch{}}},Jl=(n,t)=>t.price===0||!!n.own[t.id],bu=(n,t)=>t.tab==="prop"?n.use.props.includes(t.id):t.id==="scarf"?!!n.use.scarf:t.tab==="go"?!1:n.use[t.tab]===t.id,Mu=(n,t)=>t.need&&!n.own[t.need]?"need":n.coins<t.price?"coins":"";function _u(n,t){t.tab==="prop"?n.use.props=n.use.props.includes(t.id)?n.use.props.filter(e=>e!==t.id):[...n.use.props,t.id]:t.id==="scarf"?n.use.scarf=!n.use.scarf:t.tab!=="go"&&(n.use[t.tab]=t.id)}function Tp(n,t){if(Jl(n,t)||Mu(n,t))return!1;if(n.coins-=t.price,n.own[t.id]=1,t.id==="yard")n.home="yard",Fl(n);else if(un[t.id]){n.home=t.id;let e=new Set(Object.values(n.fish).flat());n.fish[t.id]=Object.keys(n.log).filter(i=>ba(t.id,Oe[i])&&!e.has(i)).slice(0,un[t.id].seats)}else _u(n,t);return!0}function Rp(n,t,e){if(n.fish[t].includes(e))return n.fish[t]=n.fish[t].filter(i=>i!==e),!0;if(n.fish[t].length+(t==="tank"?n.koi.list.filter(i=>i.at==="tank").length:0)>=un[t].seats)return!1;for(let i in n.fish)n.fish[i]=n.fish[i].filter(s=>s!==e);return n.fish[t].push(e),!0}function co(n,t,e){let i=n.log[t.id],s=ga(t,e),r=!i,o=!!i&&e>i.best,a=Gy(t,s,r);return n.log[t.id]={n:(i?.n||0)+1,best:Math.max(i?.best||0,e),min:Math.min(i?.min??1/0,e)},n.coins+=a,{crown:s,isNew:r,isBest:o,coins:a}}var Cp=(n,t)=>t.filter(e=>n.log[e.id]).length,Ip=[["호숫가",Ln.filter(n=>!n.hidden&&(n.at||["lake"]).includes("lake"))],["산골 계곡",Ln.filter(n=>!n.hidden&&n.at&&!n.at.includes("lake"))],["히든",Ln.filter(n=>n.hidden)]];var Ma="cat-fishing.",ai=Ma+"v1",Wy=Ma+"photo.",kp=Ma+"before",qy=Ma+"carried",Tu=Ma+"moved",Pp="고양이와 낚시",Dp=(n,t)=>typeof t=="string"&&(n===ai||n.startsWith(Wy)&&t.startsWith("data:image/"));function ms(){let n={};try{for(let t=0;t<localStorage.length;t++){let e=localStorage.key(t),i=localStorage.getItem(e);Dp(e,i)&&(n[e]=i)}}catch{}return{game:Pp,t:Date.now(),keys:n}}function _a(n){try{let t=typeof n=="string"?JSON.parse(n):n;if(t?.game!==Pp||typeof t.keys?.[ai]!="string")return null;let e=JSON.parse(t.keys[ai]);return e&&typeof e=="object"&&!Array.isArray(e)?{...t,t:Number(t.t)||0}:null}catch{return null}}function ho(n,t=!0){let e={};try{e=JSON.parse(n.keys[ai])||{}}catch{}let i=e.seen>0?new Date(e.seen):null;return[`물고기 ${Object.keys(e.log||{}).length}종`,`코인 ${Math.max(0,Math.floor(e.coins)||0)}`,...i&&t?[`${i.getMonth()+1}월 ${i.getDate()}일`]:[]].join(" · ")}var Eu=n=>{try{return Object.values(JSON.parse(n).log||{}).reduce((t,e)=>t+(e?.n||0),0)}catch{return-1}},Su=n=>{try{let t=JSON.parse(n),e=7;for(let i of JSON.stringify([t.log,t.coins,t.koi?.n]))e=Math.imul(e,31)+i.charCodeAt(0)|0;return String(e)}catch{return""}};async function Lp(n){let t=new Blob([JSON.stringify(n)]).stream().pipeThrough(new CompressionStream("deflate-raw")),e=new Uint8Array(await new Response(t).arrayBuffer()),i="";for(let s=0;s<e.length;s+=8192)i+=String.fromCharCode(...e.subarray(s,s+8192));return btoa(i).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function Up(n,t){for(let e in n.keys)if(e!==ai&&Dp(e,n.keys[e])&&(t||!localStorage.getItem(e)))try{localStorage.setItem(e,n.keys[e])}catch{break}}function Ru(n){let t=localStorage.getItem(ai);t&&localStorage.setItem(kp,t),localStorage.setItem(ai,JSON.stringify({...JSON.parse(n.keys[ai]),seen:Date.now()}));try{localStorage.setItem(Tu,Su(n.keys[ai]))}catch{}Cu(n)}async function Np(){let[,n]=/^#r=([\w-]+)$/.exec(location.hash)||[];if((n||location.search)&&history.replaceState(null,"",location.pathname),!n)return"";try{let t=Uint8Array.from(atob(n.replace(/-/g,"+").replace(/_/g,"/")),o=>o.charCodeAt(0)),e=_a(await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text()),i=localStorage.getItem(ai);if(!e)return"broken";Up(e,!1);let s=Su(e.keys[ai]);if(i&&Eu(i)>=Eu(e.keys[ai]))return localStorage.getItem(Tu)===s||Su(i)===s?"moved":(window.__carried=e,"ask");let r=i&&Eu(i)>0;return Ru(e),r?"swapped":"moved"}catch{return"broken"}}function Bp(){let n=localStorage.getItem(kp);n&&(wi.on=!1,Ru({keys:{[ai]:n},t:Date.now()}),localStorage.removeItem(Tu),location.reload())}var Cu=n=>{try{localStorage.setItem(qy,String(n.t))}catch{}};function Op(n){wi.on=!1;try{Ru(n)}catch{return wi.on=!0,!1}return Up(n,!0),location.reload(),!0}var Yy={png:"image/png",webp:"image/webp",mp3:"audio/mpeg",js:"text/javascript",woff2:"font/woff2"},Hp=async n=>{let t=await fetch(new URL(n,document.baseURI));if(!t.ok)throw new Error(`${n} ${t.status}`);return t},Zl=n=>Hp(n).then(t=>t.text()),Iu=async n=>{let t=await Hp(n).then(i=>i.arrayBuffer()),e=new Blob([t],{type:Yy[n.split(".").pop()]});return new Promise((i,s)=>{let r=new FileReader;r.onload=()=>i(r.result),r.onerror=()=>s(r.error),r.readAsDataURL(e)})},Fp=n=>n.replace(/<\/(script)/gi,"<\\/$1").replace(/<!--/g,"<\\!--"),zp=n=>JSON.stringify(n).replace(/</g,"\\u003c");async function ku(){let{shell:n,files:t,notices:e}=JSON.parse(await Zl("widget.json")),[i,s,r,o,a,...l]=await Promise.all([Zl("style.css"),Zl("game.js"),Iu("vendor/galmuri/Galmuri11-game.woff2"),Iu("art/app-icon.png"),Promise.all(e.map(Zl)),...t.map(Iu)]),c={style:i.replace(/@font-face[^}]*Galmuri11\.woff2[^}]*\}\n?/,"").replace("vendor/galmuri/Galmuri11-game.woff2",()=>r).replace(/<\/(style)/gi,"<\\/$1"),icon:o,pack:zp(Object.fromEntries(t.map((h,u)=>[h,l[u]]))),game:Fp(s),notices:Fp(a.map((h,u)=>`${e[u]}
${h}`).join(`

`))};return h=>new Blob([n.replace(/\{\{(\w+)\}\}/g,(u,f)=>f==="record"?zp(h):c[f]??u)],{type:"text/html"})}var Gp="cat-fishing.widget",vr=[320,480,640],Vp=700,Xy="https://oouu112.github.io/cat-fishing/",Ky="고양이와 낚시 위젯.html",Qy={frame:!1,alwaysOnTop:!0,dragHeight:0,resizable:!1,maximizable:!1,fullscreenable:!1,hasShadow:!0,roundedCorners:!0,backgroundColor:"#10202a",minWidth:240,minHeight:135},Nn=()=>{},Ea=Number.isFinite;function Jy(){let n={size:1,at:null,tries:[],told:0};try{let t=JSON.parse(localStorage.getItem(Gp));t&&typeof t=="object"&&(vr[t.size]&&(n.size=t.size),t.told&&(n.told=1),Ea(t.at?.x)&&Ea(t.at?.y)&&(n.at={x:t.at.x,y:t.at.y}),Array.isArray(t.tries)&&(n.tries=t.tries.filter(Ea).slice(-4)))}catch{}return n}function Wp({stage:n,icon:t,sketch:e,change:i,tick:s,say:r,tint:o,sound:a,keep:l,doze:c}){let h=Jy(),u=()=>{try{localStorage.setItem(Gp,JSON.stringify(h))}catch{}},f=!ms().keys["cat-fishing.v1"],p=null,g=null,y="",m=!1,d=!1,w=Ii&&window!==window.parent&&location.hash==="#widget",x=Ii&&!w&&window===window.top&&"documentPictureInPicture"in window,v=document.createElement("div");v.id="invite";for(let nt of["pointerdown","pointerup"])v.addEventListener(nt,it=>it.stopPropagation());function E(nt,it,At){let kt=document.createElement("p"),bt=document.createElement("div");kt.append(nt);for(let Lt of[it].flat())if(Lt){let Wt=document.createElement("small");Wt.textContent=Lt,kt.append(Wt)}for(let[Lt,Wt,Zt=""]of At){let Gt=typeof Wt=="string",ne=document.createElement(Gt?"a":"button");Gt?Object.assign(ne,{href:Wt,target:"_blank",rel:"noopener"}):(ne.type="button",ne.addEventListener("click",()=>Wt(ne))),ne.className=Zt,ne.textContent=Lt,bt.append(ne)}v.className=[it].flat().filter(Boolean).length>1||At.some(Lt=>Lt[2]==="wide")?"tall":"",v.replaceChildren(kt,bt),v.isConnected||n.append(v)}let _=()=>v.remove(),S=document.createElement("div"),I=(nt,it,At)=>{let kt=document.createElement("button");return kt.type="button",kt.title=it,kt.setAttribute("aria-label",it),kt.append(t(nt)),kt.addEventListener("click",()=>{kt.blur(),At()}),S.append(kt),kt};S.id="float",I("grow","크게 하기",()=>w?G(k()):T()),I("size","크기 바꾸기",()=>{h.size=(h.size+1)%vr.length,u(),w?G(vr[h.size]):F()}),I("tint","투명도 설정",()=>o());let M=I("music","음악",()=>{a.flip("music"),D()}),b=I("sound","배경소리",()=>{a.flip("nature"),D()}),D=()=>{M.replaceChildren(t(a.music?"music":"nomusic")),b.replaceChildren(t(a.nature?"sound":"mute"))};w||I("hide","내려 두기",()=>p.window.hide().catch(Nn));for(let nt of["pointerdown","pointerup"])S.addEventListener(nt,it=>it.stopPropagation());let N=document.createElement("div");N.id="grip",N.title="잡고 옮기기";let j=nt=>{m=nt,document.body.classList.toggle("mini",nt),document.body.classList.toggle("float",d&&!nt),D(),i()};async function L(){let nt=await p.window.getBounds(),it=nt.x+nt.width/2-(screen.availLeft||0);return`${nt.y+nt.height/2-(screen.availTop||0)>screen.availHeight/2?"bottom":"top"}_${it>screen.availWidth/2?"right":"left"}`}let X=nt=>({width:Math.round(nt),height:Math.round(nt*9/16)});async function F(){m||j(!0),await p.window.place({pin:await L(),...X(vr[h.size])}),A()}async function T(){let nt=devicePixelRatio||1,it=Math.min(screen.availWidth*.86,screen.availHeight*.86*16/9),At=Math.max(1,Math.floor(it*nt/640));await p.window.place({pin:await L(),...X(Math.min(it,640*At/nt))}),j(!1),p.window.show().catch(Nn)}async function A(){if(!m)return;let nt=await p.window.getBounds().catch(()=>null);nt&&(h.at?.x!==nt.x||h.at?.y!==nt.y)&&(h.at={x:nt.x,y:nt.y},u())}async function B(){let nt=X(vr[h.size]),it=h.at,At=it&&await p.screen.getAllDisplays().catch(()=>[]),kt=it&&[it.x+nt.width/2,it.y+nt.height/2];j(!0),At?.some(({workArea:bt})=>kt[0]>bt.x&&kt[0]<bt.x+bt.width&&kt[1]>bt.y&&kt[1]<bt.y+bt.height)?await p.window.setBounds({...it,...nt}):await p.window.place({anchor:"bottom_right",margin:18,...nt}),p.window.setVisibleOnAllWorkspaces(!0).catch(Nn),W()}let H=0;function W(){if(H)return;H=setInterval(async()=>{if(!m||document.hidden)return;let it=await p.screen.getCursorScreenPoint().catch(()=>null);S.classList.toggle("near",!it||it.x>=screenX&&it.x<screenX+innerWidth&&it.y>=screenY&&it.y<screenY+innerHeight)},220),setInterval(A,3e3);let nt=0;addEventListener("blur",()=>{clearTimeout(nt),nt=setTimeout(()=>{!m&&!document.hasFocus()&&F().catch(Nn)},1500)}),addEventListener("focus",()=>clearTimeout(nt))}async function V(){let nt=(await p.window.getOptions().catch(()=>null))?.applied;if(!(nt?.frame===!1&&nt?.alwaysOnTop)){let it=Date.now();if(h.tries.filter(kt=>it-kt<4e4).length>2)return r("작은 창으로 바꾸지 못했어요","앱을 껐다가 다시 켜 주세요");h.tries=[...h.tries,it].slice(-4),u();let At=await p.window.setOptions(Qy);if(At.reloading)return;if(At.applied==="next_open")return r("다음에 켤 때 작은 창으로 떠요","앱을 껐다가 다시 켜 주세요")}d=!0,await B().catch(()=>addEventListener("focus",()=>B().catch(Nn),{once:!0}))}let K=()=>E("화면 구석에 작게 띄워 둘까요?","",[["띄우기",()=>J().catch(Nn)],["나중에",_,"no"]]);async function J(){_();let nt=await p.permissions.request(["overlay"]).then(At=>At.overlay,()=>"prompt");if(!(nt==="granted"||nt==="denied"&&(await p.permissions.manage().catch(Nn),await p.permissions.state("overlay").catch(()=>"")==="granted")))return r("아직 띄울 수 없어요","떠 있는 창을 허락해 주세요");await V().catch(()=>r("작은 창으로 바꾸지 못했어요","Claude 앱에서 먼저 앱으로 설치해 주세요"))}let k=()=>{let nt=devicePixelRatio||1,it=Math.min(screen.availWidth*.78,screen.availHeight*.74*16/9),At=Math.floor(it*nt/640)/nt;return 640*At>=Vp+60?640*At:it},G=nt=>parent.postMessage({fishing:"size",...X(nt)},"*");async function Q(){let nt=null;try{nt=await documentPictureInPicture.requestWindow(X(vr[h.size]))}catch(At){return r("작은 창을 띄우지 못했어요",`한 번 더 눌러 주세요 (${At.name})`)}c();let it=nt.document.createElement("iframe");nt.document.title=document.title,nt.document.body.style.cssText="margin:0;background:#10202a;overflow:hidden",it.style.cssText="position:fixed;inset:0;width:100%;height:100%;border:0",it.allow="autoplay",it.title=document.title,it.src=`${location.href.split("#")[0]}#widget`,nt.document.body.append(it),nt.addEventListener("message",At=>{let kt=At.data;if(!(At.source!==it.contentWindow||kt?.fishing!=="size"||!Ea(kt.width)||!Ea(kt.height)))try{nt.resizeTo(kt.width+nt.outerWidth-nt.innerWidth,kt.height+nt.outerHeight-nt.innerHeight)}catch{}}),nt.addEventListener("pagehide",()=>setTimeout(()=>location.reload(),60)),document.title="낚시 중 (닫지 마세요)",document.body.classList.add("doze"),E("작은 창에서 낚시하고 있어요","이 탭을 닫으면 작은 창도 같이 닫혀요. 그대로 두고 다른 일을 하세요.",[["여기로 되돌리기",()=>nt.close()]])}let $=!1,ot=()=>E("화면 구석에 작게 띄워 둘까요?",[x?"작은 창에서도 눌러서 낚을 수 있어요.":"작은 창에서 알아서 낚시해요.",f&&"다른 곳에서 하던 기록은 Ctrl+V로 옮겨 올 수 있어요."],[["띄우기",()=>x?Q():wt()],["여기서 하기",_,"no"],$?["바꾸기 전 기록으로",Bp,"no"]:["기록 복사하기",Mt,"no"]]);function yt(){y="nest",n.append(S),document.body.classList.add("nest");let nt=!0,it=()=>{let At=innerWidth<Vp;(nt||At!==m)&&(nt=!1,j(At))};addEventListener("resize",it),queueMicrotask(it)}async function Mt(){l();let nt=JSON.stringify(ms());try{await navigator.clipboard.writeText(nt)}catch{return r("기록을 복사하지 못했어요","한 번 더 눌러 주세요")}r("기록을 복사했어요","옮겨 갈 게임 화면을 한 번 누르고 Ctrl+V를 누르세요")}function Ct(nt,it){l();let At=()=>{Cu(nt),_(),(pr||Ii&&O)&&ot()},kt=()=>{Op(nt)||r("기록을 옮기지 못했어요","저장할 자리가 모자라요")};if(!it)return E("이 기록으로 바꿀까요?",[`가져온 기록  ${ho(nt)}`,`지금 기록  ${ho(ms())}`],[["그만두기",At,"no"],["바꾸기",kt]]);E("기록이 두 개예요. 이어서 할 것을 고르세요","",[[`여기서 하던 것: ${ho(ms(),!1)}`,At,"wide"],[`${pr?"파일에 담긴 것":"링크에서 온 것"}: ${ho(nt,!1)}`,kt,"wide"]])}addEventListener("paste",nt=>{let it=_a(nt.clipboardData?.getData("text")||"");it&&(nt.preventDefault(),Ct(it,!1))});let lt=Ii?Promise.resolve(null):Promise.resolve(window.claude?.use?.("downloads")).catch(()=>null),q=null;async function Rt(nt){l();let it=await Lp(ms()).catch(()=>""),At=await Promise.race([lt,new Promise(kt=>setTimeout(kt,1200,null))]);E(nt,[`1. 아래 초록 단추로 홈페이지를 열어요${it?" (하던 기록도 같이 가요)":""}`,"2. 열린 화면에서 띄우기를 눌러요"],[["홈페이지 열기",Xy+(it&&`#r=${it}`)],...At?[["파일로 받기",kt=>ht(At,kt),"no"]]:[],["닫기",_,"no"]])}async function ht(nt,it){it.disabled=!0,it.textContent="담는 중…";let At=await(q||=ku().catch(()=>q=null));if(!At)return _(),r("파일을 만들지 못했어요","잠시 뒤에 다시 눌러 주세요");l();try{await nt.save({filename:Ky,data:At(ms())})}catch(kt){return _(),kt?.code==="declined"?void 0:r("파일을 받지 못했어요",`다시 눌러 주세요 (${kt?.code||kt?.name||"?"})`)}E("위젯 파일을 받았어요",["브라우저 오른쪽 위에 뜬 파일을 눌러 열고, 띄우기를 누르세요.","파일을 바탕화면에 옮겨 두면 언제든 켤 수 있어요."],[["알겠어요",_]])}function xt(){return"documentPictureInPicture"in window||HTMLVideoElement.prototype.requestPictureInPicture?Ii?r("작은 창을 띄우지 못했어요","한 번 더 눌러 주세요"):Rt("위젯은 게임 홈페이지에서 바로 띄워요"):r("이 브라우저에는 작은 창 기능이 없어요","크롬이나 엣지로 열어 주세요")}function _t(){h.told||(h.told=1,u(),Rt("지금 뜬 창은 보기만 돼요. 눌러서 낚는 위젯은 홈페이지에 있어요"))}let Dt={on:!1,video:null,send:Nn,ready:null,c:null,g:null,tag:null,until:0},dt=()=>!!document.pictureInPictureEnabled&&!!HTMLVideoElement.prototype.requestPictureInPicture,O=!/android|iphone|ipad|mobile/i.test(navigator.userAgent);function P(){if(Dt.until=performance.now()+5e3,Dt.video)return Dt.ready;let nt=Dt.c=document.createElement("canvas"),it=Dt.video=document.createElement("video");if(nt.width=1280,nt.height=720,Dt.g=nt.getContext("2d",{alpha:!1}),Dt.g.imageSmoothingEnabled=!1,Object.assign(it,{muted:!0,playsInline:!0,autoplay:!0}),it.id="pip",window.MediaStreamTrackGenerator&&window.VideoFrame){let kt=new MediaStreamTrackGenerator({kind:"video"}),bt=kt.writable.getWriter();it.srcObject=new MediaStream([kt]),Dt.send=()=>{if(bt.desiredSize>0){let Lt=new VideoFrame(nt,{timestamp:Math.round(performance.now()*1e3)});bt.write(Lt).catch(()=>Lt.close())}}}else it.srcObject=nt.captureStream(30);it.addEventListener("enterpictureinpicture",()=>{Dt.on=!0,mt(33),i(),Ii||_t()}),it.addEventListener("leavepictureinpicture",()=>{Dt.on=!1,mt(0),i()}),document.body.append(it),Dt.g.fillStyle="#10202a",Dt.g.fillRect(0,0,1280,720);let At=setInterval(()=>{it.readyState>1?clearInterval(At):Dt.send()},60);return Dt.ready=it.play().catch(Nn)}let et=null;function mt(nt){if(!et){if(!nt)return;try{et=new Worker(URL.createObjectURL(new Blob(["let t=0;onmessage=(e)=>{clearInterval(t);if(e.data)t=setInterval(()=>postMessage(0),e.data)}"],{type:"text/javascript"})))}catch{return}et.onmessage=()=>{document.hidden&&Dt.on&&s(performance.now())}}et.postMessage(nt)}async function wt(){if(document.pictureInPictureElement)return document.exitPictureInPicture().catch(Nn);if(!dt())return xt();P();try{await Dt.ready,await Dt.video.requestPictureInPicture()}catch{await xt()}}function pt(){let nt=Dt.tag,it=Dt.g,At=(performance.now()-nt.t)/1e3;if(At>5){Dt.tag=null;return}it.save(),it.globalAlpha=Math.min(1,At*5,(5-At)*2.5),it.font="24px Galmuri11, 'Galmuri11 Full', sans-serif";let kt=nt.pic,bt=kt?kt.width*2:0,Lt=Math.max(it.measureText(nt.title).width,it.measureText(nt.sub).width),Wt=24+(bt?bt+16:0)+Lt+12;it.fillStyle="rgba(23,32,44,.78)",it.fillRect(16,16,Wt,92),kt&&it.drawImage(kt,28,62-kt.height,bt,kt.height*2),it.textBaseline="middle",it.fillStyle="#fbf1d8",it.fillText(nt.title,28+(bt?bt+16:0),46),it.fillStyle="#d9cfb4",it.fillText(nt.sub,28+(bt?bt+16:0),80),it.restore()}return w?yt():Ii||(async()=>{let nt=await Promise.resolve(window.claude?.use?.("desktop")).catch(()=>null);if(g=nt?.install||null,nt?.window){p=nt,n.append(S,N),e().then(At=>p.app.dock.setIcon(At)).catch(Nn),y="app",i();let it="";for(let At=0;At<8&&!["granted","prompt","denied"].includes(it);At++)At&&await new Promise(kt=>setTimeout(kt,1e3)),it=await p.permissions.state("overlay").catch(()=>"");it==="granted"?await V().catch(Nn):it!=="denied"&&K()}else if(g){let it=await g.state().catch(()=>"");(it==="available"||it==="installed"&&g.open)&&(y=it,i())}})().catch(Nn),{get button(){let[nt,it]=y==="app"||w?["작게","구석에 작게 두기"]:y==="available"?["위젯 설치","바탕화면 위젯으로 설치하기"]:y==="installed"?["위젯 열기","바탕화면 위젯 열기"]:Dt.on?["위젯 끄기","작은 창 닫기"]:O?["위젯","작은 창으로 띄우기"]:["",""];return{word:nt,about:it,floating:m||Dt.on}},get small(){return m||Dt.on},get mini(){return m},get handy(){return w},get fresh(){return y==="app"&&!d},arm(){!y&&!x&&O&&dt()&&P()},begin(nt=""){if(w||!Ii)return;if($=nt==="swapped",(nt==="moved"||nt==="swapped")&&r("하던 기록으로 이어졌어요",ho(ms(),!1)),nt==="broken"&&r("기록을 읽지 못했어요","안내 화면에서 다시 한 번 눌러 주세요"),nt==="ask")return Ct(_a(window.__carried),!0);if(!pr&&!O)return;let it=_a(window.__carried||"");it?Ct(it,!0):x||dt()?ot():E("작은 창은 크롬이나 엣지에서 띄울 수 있어요","크롬이나 엣지로 열어 주세요.",[["알겠어요",_]])},away(){document.body.classList.add("doze"),E("다른 창에서 이어서 하고 있어요","두 곳에서 같이 하면 기록이 섞여서, 여기는 잠시 멈췄어요.",[["여기서 이어서 하기",()=>location.reload()]])},paper:()=>ku().then(nt=>nt(ms())),press(){return w?G(vr[h.size]):x?Q():y==="app"?(d?F():J()).catch(Nn):y==="available"?g.request().then(nt=>{nt==="installed"?r("앱으로 설치하고 있어요","끝나면 고양이와 낚시 앱을 열어 주세요"):nt!=="cancelled"&&r("지금은 설치할 수 없어요","잠시 뒤에 다시 눌러 주세요")},Nn):y==="installed"?g.open().catch(Nn):wt()},paint(nt){if(!(!Dt.on&&!(performance.now()<Dt.until))){for(let it of nt)Dt.g.drawImage(it,0,0,1280,720);Dt.tag&&pt(),Dt.send()}},tell(nt,it,At){Dt.on&&(Dt.tag={pic:nt,title:it,sub:At||"",t:performance.now()})}}}var Zy=0,qp=1,jy=2;var sg=0,rg=1,$y=2,ws=3,Bi=0,jn=1,Tn=2,Js=0,Zs=1,ts=2,Yp=3,Xp=4,t2=5,Rr=100,e2=101,n2=102,i2=103,s2=104,r2=200,o2=201,a2=202,l2=203,hf=204,uf=205,c2=206,h2=207,u2=208,f2=209,d2=210,p2=211,m2=212,g2=213,x2=214,ff=0,df=1,pf=2,Po=3,mf=4,gf=5,xf=6,yf=7,og=0,y2=1,A2=2,$i=0,v2=1,w2=2,b2=3,M2=4,_2=5,E2=6,S2=7;var ag=300,Do=301,Lo=302,Af=303,vf=304,Jc=306,wf=1e3,kr=1001,bf=1002,Be=1003,T2=1004;var jl=1005;var hi=1006,Pu=1007;var Pr=1008;var _s=1009,lg=1010,cg=1011,Fa=1012,I0=1013,Dr=1014,ji=1015,Is=1016,k0=1017,P0=1018,Uo=1020,hg=35902,ug=1021,fg=1022,ui=1023,dg=1024,pg=1025,Co=1026,No=1027,D0=1028,L0=1029,mg=1030,U0=1031;var N0=1033,Ec=33776,Sc=33777,Tc=33778,Rc=33779,Mf=35840,_f=35841,Ef=35842,Sf=35843,Tf=36196,Rf=37492,Cf=37496,If=37808,kf=37809,Pf=37810,Df=37811,Lf=37812,Uf=37813,Nf=37814,Bf=37815,Of=37816,Ff=37817,zf=37818,Hf=37819,Vf=37820,Gf=37821,Cc=36492,Wf=36494,qf=36495,gg=36283,Yf=36284,Xf=36285,Kf=36286;var Ic=2300,Qf=2301,Du=2302,Kp=2400,Qp=2401,Jp=2402;var R2=3200,C2=3201;var xg=0,I2=1,Qs="",Sn="srgb",qo="srgb-linear",Zc="linear",Ue="srgb";var uo=7680;var Zp=519,k2=512,P2=513,D2=514,yg=515,L2=516,U2=517,N2=518,B2=519,jp=35044;var $p="300 es",bs=2e3,kc=2001,js=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tm=1234567,Na=Math.PI/180,za=180/Math.PI;function Yo(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]+"-"+Bn[t&255]+Bn[t>>8&255]+"-"+Bn[t>>16&15|64]+Bn[t>>24&255]+"-"+Bn[e&63|128]+Bn[e>>8&255]+"-"+Bn[e>>16&255]+Bn[e>>24&255]+Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]).toLowerCase()}function Gn(n,t,e){return Math.max(t,Math.min(e,n))}function B0(n,t){return(n%t+t)%t}function O2(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function F2(n,t,e){return n!==t?(e-n)/(t-n):0}function Ba(n,t,e){return(1-e)*n+e*t}function z2(n,t,e,i){return Ba(n,t,1-Math.exp(-e*i))}function H2(n,t=1){return t-Math.abs(B0(n,t*2)-t)}function V2(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function G2(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function W2(n,t){return n+Math.floor(Math.random()*(t-n+1))}function q2(n,t){return n+Math.random()*(t-n)}function Y2(n){return n*(.5-Math.random())}function X2(n){n!==void 0&&(tm=n);let t=tm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function K2(n){return n*Na}function Q2(n){return n*za}function J2(n){return(n&n-1)===0&&n!==0}function Z2(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function j2(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function $2(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),p=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function To(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Hn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ei={DEG2RAD:Na,RAD2DEG:za,generateUUID:Yo,clamp:Gn,euclideanModulo:B0,mapLinear:O2,inverseLerp:F2,lerp:Ba,damp:z2,pingpong:H2,smoothstep:V2,smootherstep:G2,randInt:W2,randFloat:q2,randFloatSpread:Y2,seededRandom:X2,degToRad:K2,radToDeg:Q2,isPowerOfTwo:J2,ceilPowerOfTwo:Z2,floorPowerOfTwo:j2,setQuaternionFromProperEuler:$2,normalize:Hn,denormalize:To},Qt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Gn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pe=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],g=i[8],y=s[0],m=s[3],d=s[6],w=s[1],x=s[4],v=s[7],E=s[2],_=s[5],S=s[8];return r[0]=o*y+a*w+l*E,r[3]=o*m+a*x+l*_,r[6]=o*d+a*v+l*S,r[1]=c*y+h*w+u*E,r[4]=c*m+h*x+u*_,r[7]=c*d+h*v+u*S,r[2]=f*y+p*w+g*E,r[5]=f*m+p*x+g*_,r[8]=f*d+p*v+g*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,g=e*u+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(s*c-h*i)*y,t[2]=(a*i-s*o)*y,t[3]=f*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=p*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Lu.makeScale(t,e)),this}rotate(t){return this.premultiply(Lu.makeRotation(-t)),this}translate(t,e){return this.premultiply(Lu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Lu=new pe;function Ag(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Pc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function tA(){let n=Pc("canvas");return n.style.display="block",n}var em={};function La(n){n in em||(em[n]=!0,console.warn(n))}function eA(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function nA(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function iA(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ee={enabled:!0,workingColorSpace:qo,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ue&&(n.r=Ms(n.r),n.g=Ms(n.g),n.b=Ms(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ue&&(n.r=Io(n.r),n.g=Io(n.g),n.b=Io(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Qs?Zc:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ms(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Io(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var nm=[.64,.33,.3,.6,.15,.06],im=[.2126,.7152,.0722],sm=[.3127,.329],rm=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),om=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ee.define({[qo]:{primaries:nm,whitePoint:sm,transfer:Zc,toXYZ:rm,fromXYZ:om,luminanceCoefficients:im,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:nm,whitePoint:sm,transfer:Ue,toXYZ:rm,fromXYZ:om,luminanceCoefficients:im,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}});var fo,Jf=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{fo===void 0&&(fo=Pc("canvas")),fo.width=t.width,fo.height=t.height;let i=fo.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=fo}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Pc("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ms(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ms(e[i]/255)*255):e[i]=Ms(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},sA=0,Dc=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sA++}),this.uuid=Yo(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Uu(s[o].image)):r.push(Uu(s[o]))}else r=Uu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Uu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Jf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var rA=0,vn=class n extends js{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=kr,s=kr,r=hi,o=Pr,a=ui,l=_s,c=n.DEFAULT_ANISOTROPY,h=Qs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rA++}),this.uuid=Yo(),this.name="",this.source=new Dc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ag)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wf:t.x=t.x-Math.floor(t.x);break;case kr:t.x=t.x<0?0:1;break;case bf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wf:t.y=t.y-Math.floor(t.y);break;case kr:t.y=t.y<0?0:1;break;case bf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=ag;vn.DEFAULT_ANISOTROPY=1;var ke=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],y=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,v=(p+1)/2,E=(d+1)/2,_=(h+f)/4,S=(u+y)/4,I=(g+m)/4;return x>v&&x>E?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=_/i,r=S/i):v>E?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=_/s,r=I/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=S/r,s=I/r),this.set(i,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-y)/w,this.z=(f-h)/w,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zf=class extends js{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new vn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Dc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends Zf{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Lc=class extends vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var jf=class extends vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var es=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],p=r[o+1],g=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=y;return}if(u!==y||l!==f||c!==p||h!==g){let m=1-a,d=l*f+c*p+h*g+u*y,w=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){let E=Math.sqrt(x),_=Math.atan2(E,d*w);m=Math.sin(m*_)/E,a=Math.sin(a*_)/E}let v=a*w;if(l=l*m+f*v,c=c*m+p*v,h=h*m+g*v,u=u*m+y*v,m===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*p-c*f,t[e+1]=l*g+h*f+c*u-a*p,t[e+2]=c*g+h*p+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Gn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},tt=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(am.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(am.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Nu.copy(this).projectOnVector(t),this.sub(Nu)}reflect(t){return this.sub(Nu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Gn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nu=new tt,am=new es,Es=class{constructor(t=new tt(1/0,1/0,1/0),e=new tt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Di):Di.fromBufferAttribute(r,o),Di.applyMatrix4(t.matrixWorld),this.expandByPoint(Di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$l.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$l.copy(i.boundingBox)),$l.applyMatrix4(t.matrixWorld),this.union($l)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Di),Di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Sa),tc.subVectors(this.max,Sa),po.subVectors(t.a,Sa),mo.subVectors(t.b,Sa),go.subVectors(t.c,Sa),Gs.subVectors(mo,po),Ws.subVectors(go,mo),wr.subVectors(po,go);let e=[0,-Gs.z,Gs.y,0,-Ws.z,Ws.y,0,-wr.z,wr.y,Gs.z,0,-Gs.x,Ws.z,0,-Ws.x,wr.z,0,-wr.x,-Gs.y,Gs.x,0,-Ws.y,Ws.x,0,-wr.y,wr.x,0];return!Bu(e,po,mo,go,tc)||(e=[1,0,0,0,1,0,0,0,1],!Bu(e,po,mo,go,tc))?!1:(ec.crossVectors(Gs,Ws),e=[ec.x,ec.y,ec.z],Bu(e,po,mo,go,tc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},gs=[new tt,new tt,new tt,new tt,new tt,new tt,new tt,new tt],Di=new tt,$l=new Es,po=new tt,mo=new tt,go=new tt,Gs=new tt,Ws=new tt,wr=new tt,Sa=new tt,tc=new tt,ec=new tt,br=new tt;function Bu(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){br.fromArray(n,r);let a=s.x*Math.abs(br.x)+s.y*Math.abs(br.y)+s.z*Math.abs(br.z),l=t.dot(br),c=e.dot(br),h=i.dot(br);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var oA=new Es,Ta=new tt,Ou=new tt,Ss=class{constructor(t=new tt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):oA.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ta.subVectors(t,this.center);let e=Ta.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ta,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ou.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ta.copy(t.center).add(Ou)),this.expandByPoint(Ta.copy(t.center).sub(Ou))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},xs=new tt,Fu=new tt,nc=new tt,qs=new tt,zu=new tt,ic=new tt,Hu=new tt,Bo=class{constructor(t=new tt,e=new tt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xs.copy(this.origin).addScaledVector(this.direction,e),xs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Fu.copy(t).add(e).multiplyScalar(.5),nc.copy(e).sub(t).normalize(),qs.copy(this.origin).sub(Fu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(nc),a=qs.dot(this.direction),l=-qs.dot(nc),c=qs.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let y=1/h;u*=y,f*=y,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fu).addScaledVector(nc,f),p}intersectSphere(t,e){xs.subVectors(t.center,this.origin);let i=xs.dot(this.direction),s=xs.dot(xs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,xs)!==null}intersectTriangle(t,e,i,s,r){zu.subVectors(e,t),ic.subVectors(i,t),Hu.crossVectors(zu,ic);let o=this.direction.dot(Hu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;qs.subVectors(this.origin,t);let l=a*this.direction.dot(ic.crossVectors(qs,ic));if(l<0)return null;let c=a*this.direction.dot(zu.cross(qs));if(c<0||l+c>o)return null;let h=-a*qs.dot(Hu);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Se=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,f,p,g,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,p,g,y,m)}set(t,e,i,s,r,o,a,l,c,h,u,f,p,g,y,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=y,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/xo.setFromMatrixColumn(t,0).length(),r=1/xo.setFromMatrixColumn(t,1).length(),o=1/xo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,g=a*h,y=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=f-y*c,e[9]=-a*l,e[2]=y-f*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,g=c*h,y=c*u;e[0]=f+y*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=y+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,g=c*h,y=c*u;e[0]=f-y*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=y-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,p=o*u,g=a*h,y=a*u;e[0]=l*h,e[4]=g*c-p,e[8]=f*c+y,e[1]=l*u,e[5]=y*c+f,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=y-f*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+g,e[10]=f-y*u}else if(t.order==="XZY"){let f=o*l,p=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+y,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(aA,t,lA)}lookAt(t,e,i){let s=this.elements;return li.subVectors(t,e),li.lengthSq()===0&&(li.z=1),li.normalize(),Ys.crossVectors(i,li),Ys.lengthSq()===0&&(Math.abs(i.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),Ys.crossVectors(i,li)),Ys.normalize(),sc.crossVectors(li,Ys),s[0]=Ys.x,s[4]=sc.x,s[8]=li.x,s[1]=Ys.y,s[5]=sc.y,s[9]=li.y,s[2]=Ys.z,s[6]=sc.z,s[10]=li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],g=i[2],y=i[6],m=i[10],d=i[14],w=i[3],x=i[7],v=i[11],E=i[15],_=s[0],S=s[4],I=s[8],M=s[12],b=s[1],D=s[5],N=s[9],j=s[13],L=s[2],X=s[6],F=s[10],T=s[14],A=s[3],B=s[7],H=s[11],W=s[15];return r[0]=o*_+a*b+l*L+c*A,r[4]=o*S+a*D+l*X+c*B,r[8]=o*I+a*N+l*F+c*H,r[12]=o*M+a*j+l*T+c*W,r[1]=h*_+u*b+f*L+p*A,r[5]=h*S+u*D+f*X+p*B,r[9]=h*I+u*N+f*F+p*H,r[13]=h*M+u*j+f*T+p*W,r[2]=g*_+y*b+m*L+d*A,r[6]=g*S+y*D+m*X+d*B,r[10]=g*I+y*N+m*F+d*H,r[14]=g*M+y*j+m*T+d*W,r[3]=w*_+x*b+v*L+E*A,r[7]=w*S+x*D+v*X+E*B,r[11]=w*I+x*N+v*F+E*H,r[15]=w*M+x*j+v*T+E*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],y=t[7],m=t[11],d=t[15];return g*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*p-i*l*p)+y*(+e*l*p-e*c*f+r*o*f-s*o*p+s*c*h-r*l*h)+m*(+e*c*u-e*a*p-r*o*u+i*o*p+r*a*h-i*c*h)+d*(-s*a*h-e*l*u+e*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],y=t[13],m=t[14],d=t[15],w=u*m*c-y*f*c+y*l*p-a*m*p-u*l*d+a*f*d,x=g*f*c-h*m*c-g*l*p+o*m*p+h*l*d-o*f*d,v=h*y*c-g*u*c+g*a*p-o*y*p-h*a*d+o*u*d,E=g*u*l-h*y*l-g*a*f+o*y*f+h*a*m-o*u*m,_=e*w+i*x+s*v+r*E;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/_;return t[0]=w*S,t[1]=(y*f*r-u*m*r-y*s*p+i*m*p+u*s*d-i*f*d)*S,t[2]=(a*m*r-y*l*r+y*s*c-i*m*c-a*s*d+i*l*d)*S,t[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*p-i*l*p)*S,t[4]=x*S,t[5]=(h*m*r-g*f*r+g*s*p-e*m*p-h*s*d+e*f*d)*S,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*d-e*l*d)*S,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*p+e*l*p)*S,t[8]=v*S,t[9]=(g*u*r-h*y*r-g*i*p+e*y*p+h*i*d-e*u*d)*S,t[10]=(o*y*r-g*a*r+g*i*c-e*y*c-o*i*d+e*a*d)*S,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*p-e*a*p)*S,t[12]=E*S,t[13]=(h*y*s-g*u*s+g*i*f-e*y*f-h*i*m+e*u*m)*S,t[14]=(g*a*s-o*y*s-g*i*l+e*y*l+o*i*m-e*a*m)*S,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*f+e*a*f)*S,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,g=r*u,y=o*h,m=o*u,d=a*u,w=l*c,x=l*h,v=l*u,E=i.x,_=i.y,S=i.z;return s[0]=(1-(y+d))*E,s[1]=(p+v)*E,s[2]=(g-x)*E,s[3]=0,s[4]=(p-v)*_,s[5]=(1-(f+d))*_,s[6]=(m+w)*_,s[7]=0,s[8]=(g+x)*S,s[9]=(m-w)*S,s[10]=(1-(f+y))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=xo.set(s[0],s[1],s[2]).length(),o=xo.set(s[4],s[5],s[6]).length(),a=xo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Li.copy(this);let c=1/r,h=1/o,u=1/a;return Li.elements[0]*=c,Li.elements[1]*=c,Li.elements[2]*=c,Li.elements[4]*=h,Li.elements[5]*=h,Li.elements[6]*=h,Li.elements[8]*=u,Li.elements[9]*=u,Li.elements[10]*=u,e.setFromRotationMatrix(Li),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=bs){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),p,g;if(a===bs)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===kc)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=bs){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),f=(e+t)*c,p=(i+s)*h,g,y;if(a===bs)g=(o+r)*u,y=-2*u;else if(a===kc)g=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},xo=new tt,Li=new Se,aA=new tt(0,0,0),lA=new tt(1,1,1),Ys=new tt,sc=new tt,li=new tt,lm=new Se,cm=new es,Ts=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Gn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Gn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Gn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Gn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Gn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return lm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lm,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cm.setFromEuler(this),this.setFromQuaternion(cm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ts.DEFAULT_ORDER="XYZ";var Ha=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cA=0,hm=new tt,yo=new es,ys=new Se,rc=new tt,Ra=new tt,hA=new tt,uA=new es,um=new tt(1,0,0),fm=new tt(0,1,0),dm=new tt(0,0,1),pm={type:"added"},fA={type:"removed"},Ao={type:"childadded",child:null},Vu={type:"childremoved",child:null},ze=class n extends js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cA++}),this.uuid=Yo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new tt,e=new Ts,i=new es,s=new tt(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new pe}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yo.setFromAxisAngle(t,e),this.quaternion.multiply(yo),this}rotateOnWorldAxis(t,e){return yo.setFromAxisAngle(t,e),this.quaternion.premultiply(yo),this}rotateX(t){return this.rotateOnAxis(um,t)}rotateY(t){return this.rotateOnAxis(fm,t)}rotateZ(t){return this.rotateOnAxis(dm,t)}translateOnAxis(t,e){return hm.copy(t).applyQuaternion(this.quaternion),this.position.add(hm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(um,t)}translateY(t){return this.translateOnAxis(fm,t)}translateZ(t){return this.translateOnAxis(dm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ys.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?rc.copy(t):rc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ys.lookAt(Ra,rc,this.up):ys.lookAt(rc,Ra,this.up),this.quaternion.setFromRotationMatrix(ys),s&&(ys.extractRotation(s.matrixWorld),yo.setFromRotationMatrix(ys),this.quaternion.premultiply(yo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pm),Ao.child=t,this.dispatchEvent(Ao),Ao.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fA),Vu.child=t,this.dispatchEvent(Vu),Vu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ys.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ys.multiply(t.parent.matrixWorld)),t.applyMatrix4(ys),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pm),Ao.child=t,this.dispatchEvent(Ao),Ao.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,t,hA),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,uA,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};ze.DEFAULT_UP=new tt(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ui=new tt,As=new tt,Gu=new tt,vs=new tt,vo=new tt,wo=new tt,mm=new tt,Wu=new tt,qu=new tt,Yu=new tt,Xu=new ke,Ku=new ke,Qu=new ke,Cr=class n{constructor(t=new tt,e=new tt,i=new tt){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ui.subVectors(t,e),s.cross(Ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ui.subVectors(s,e),As.subVectors(i,e),Gu.subVectors(t,e);let o=Ui.dot(Ui),a=Ui.dot(As),l=Ui.dot(Gu),c=As.dot(As),h=As.dot(Gu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,vs)===null?!1:vs.x>=0&&vs.y>=0&&vs.x+vs.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,vs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vs.x),l.addScaledVector(o,vs.y),l.addScaledVector(a,vs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Xu.setScalar(0),Ku.setScalar(0),Qu.setScalar(0),Xu.fromBufferAttribute(t,e),Ku.fromBufferAttribute(t,i),Qu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Xu,r.x),o.addScaledVector(Ku,r.y),o.addScaledVector(Qu,r.z),o}static isFrontFacing(t,e,i,s){return Ui.subVectors(i,e),As.subVectors(t,e),Ui.cross(As).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ui.subVectors(this.c,this.b),As.subVectors(this.a,this.b),Ui.cross(As).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;vo.subVectors(s,i),wo.subVectors(r,i),Wu.subVectors(t,i);let l=vo.dot(Wu),c=wo.dot(Wu);if(l<=0&&c<=0)return e.copy(i);qu.subVectors(t,s);let h=vo.dot(qu),u=wo.dot(qu);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(vo,o);Yu.subVectors(t,r);let p=vo.dot(Yu),g=wo.dot(Yu);if(g>=0&&p<=g)return e.copy(r);let y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(wo,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return mm.subVectors(r,s),a=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(mm,a);let d=1/(m+y+f);return o=y*d,a=f*d,e.copy(i).addScaledVector(vo,o).addScaledVector(wo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xs={h:0,s:0,l:0},oc={h:0,s:0,l:0};function Ju(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Et=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ee.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Ee.workingColorSpace){if(t=B0(t,1),e=Gn(e,0,1),i=Gn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ju(o,r,t+1/3),this.g=Ju(o,r,t),this.b=Ju(o,r,t-1/3)}return Ee.toWorkingColorSpace(this,s),this}setStyle(t,e=Sn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){let i=vg[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}copyLinearToSRGB(t){return this.r=Io(t.r),this.g=Io(t.g),this.b=Io(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return Ee.fromWorkingColorSpace(On.copy(this),t),Math.round(Gn(On.r*255,0,255))*65536+Math.round(Gn(On.g*255,0,255))*256+Math.round(Gn(On.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.fromWorkingColorSpace(On.copy(this),e);let i=On.r,s=On.g,r=On.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ee.workingColorSpace){return Ee.fromWorkingColorSpace(On.copy(this),e),t.r=On.r,t.g=On.g,t.b=On.b,t}getStyle(t=Sn){Ee.fromWorkingColorSpace(On.copy(this),t);let e=On.r,i=On.g,s=On.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Xs),this.setHSL(Xs.h+t,Xs.s+e,Xs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Xs),t.getHSL(oc);let i=Ba(Xs.h,oc.h,e),s=Ba(Xs.s,oc.s,e),r=Ba(Xs.l,oc.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new Et;Et.NAMES=vg;var dA=0,Rs=class extends js{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dA++}),this.uuid=Yo(),this.name="",this.blending=Zs,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hf,this.blendDst=uf,this.blendEquation=Rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=Po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uo,this.stencilZFail=uo,this.stencilZPass=uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Zs&&(i.blending=this.blending),this.side!==Bi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==hf&&(i.blendSrc=this.blendSrc),this.blendDst!==uf&&(i.blendDst=this.blendDst),this.blendEquation!==Rr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Po&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==uo&&(i.stencilFail=this.stencilFail),this.stencilZFail!==uo&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==uo&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Uc=class extends Rs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ts,this.combine=og,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var en=new tt,ac=new Qt,ie=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=jp,this.updateRanges=[],this.gpuType=ji,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ac.fromBufferAttribute(this,e),ac.applyMatrix3(t),this.setXY(e,ac.x,ac.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=To(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Hn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=To(e,this.array)),e}setX(t,e){return this.normalized&&(e=Hn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=To(e,this.array)),e}setY(t,e){return this.normalized&&(e=Hn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=To(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Hn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=To(e,this.array)),e}setW(t,e){return this.normalized&&(e=Hn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Hn(e,this.array),i=Hn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Hn(e,this.array),i=Hn(i,this.array),s=Hn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Hn(e,this.array),i=Hn(i,this.array),s=Hn(s,this.array),r=Hn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==jp&&(t.usage=this.usage),t}};var Nc=class extends ie{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Bc=class extends ie{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var jt=class extends ie{constructor(t,e,i){super(new Float32Array(t),e,i)}},pA=0,bi=new Se,Zu=new ze,bo=new tt,ci=new Es,Ca=new Es,An=new tt,fe=class n extends js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pA++}),this.uuid=Yo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ag(t)?Bc:Nc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new pe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bi.makeRotationFromQuaternion(t),this.applyMatrix4(bi),this}rotateX(t){return bi.makeRotationX(t),this.applyMatrix4(bi),this}rotateY(t){return bi.makeRotationY(t),this.applyMatrix4(bi),this}rotateZ(t){return bi.makeRotationZ(t),this.applyMatrix4(bi),this}translate(t,e,i){return bi.makeTranslation(t,e,i),this.applyMatrix4(bi),this}scale(t,e,i){return bi.makeScale(t,e,i),this.applyMatrix4(bi),this}lookAt(t){return Zu.lookAt(t),Zu.updateMatrix(),this.applyMatrix4(Zu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bo).negate(),this.translate(bo.x,bo.y,bo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new tt(-1/0,-1/0,-1/0),new tt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ci.setFromBufferAttribute(r),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new tt,1/0);return}if(t){let i=this.boundingSphere.center;if(ci.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ca.setFromBufferAttribute(a),this.morphTargetsRelative?(An.addVectors(ci.min,Ca.min),ci.expandByPoint(An),An.addVectors(ci.max,Ca.max),ci.expandByPoint(An)):(ci.expandByPoint(Ca.min),ci.expandByPoint(Ca.max))}ci.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)An.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(An));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)An.fromBufferAttribute(a,c),l&&(bo.fromBufferAttribute(t,c),An.add(bo)),s=Math.max(s,i.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ie(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new tt,l[I]=new tt;let c=new tt,h=new tt,u=new tt,f=new Qt,p=new Qt,g=new Qt,y=new tt,m=new tt;function d(I,M,b){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,b),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),p.sub(f),g.sub(f);let D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(D),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(D),a[I].add(y),a[M].add(y),a[b].add(y),l[I].add(m),l[M].add(m),l[b].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,M=w.length;I<M;++I){let b=w[I],D=b.start,N=b.count;for(let j=D,L=D+N;j<L;j+=3)d(t.getX(j+0),t.getX(j+1),t.getX(j+2))}let x=new tt,v=new tt,E=new tt,_=new tt;function S(I){E.fromBufferAttribute(s,I),_.copy(E);let M=a[I];x.copy(M),x.sub(E.multiplyScalar(E.dot(M))).normalize(),v.crossVectors(_,M);let D=v.dot(l[I])<0?-1:1;o.setXYZW(I,x.x,x.y,x.z,D)}for(let I=0,M=w.length;I<M;++I){let b=w[I],D=b.start,N=b.count;for(let j=D,L=D+N;j<L;j+=3)S(t.getX(j+0)),S(t.getX(j+1)),S(t.getX(j+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ie(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new tt,r=new tt,o=new tt,a=new tt,l=new tt,c=new tt,h=new tt,u=new tt;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),y=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)An.fromBufferAttribute(t,e),An.normalize(),t.setXYZ(e,An.x,An.y,An.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new ie(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gm=new Se,Mr=new Bo,lc=new Ss,xm=new tt,cc=new tt,hc=new tt,uc=new tt,ju=new tt,fc=new tt,ym=new tt,dc=new tt,Pe=class extends ze{constructor(t=new fe,e=new Uc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){fc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(ju.fromBufferAttribute(u,t),o?fc.addScaledVector(ju,h):fc.addScaledVector(ju.sub(e),h))}e.add(fc)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),lc.copy(i.boundingSphere),lc.applyMatrix4(r),Mr.copy(t.ray).recast(t.near),!(lc.containsPoint(Mr.origin)===!1&&(Mr.intersectSphere(lc,xm)===null||Mr.origin.distanceToSquared(xm)>(t.far-t.near)**2))&&(gm.copy(r).invert(),Mr.copy(t.ray).applyMatrix4(gm),!(i.boundingBox!==null&&Mr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Mr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],d=o[m.materialIndex],w=Math.max(m.start,p.start),x=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=w,E=x;v<E;v+=3){let _=a.getX(v),S=a.getX(v+1),I=a.getX(v+2);s=pc(this,d,t,i,c,h,u,_,S,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=g,d=y;m<d;m+=3){let w=a.getX(m),x=a.getX(m+1),v=a.getX(m+2);s=pc(this,o,t,i,c,h,u,w,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],d=o[m.materialIndex],w=Math.max(m.start,p.start),x=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=w,E=x;v<E;v+=3){let _=v,S=v+1,I=v+2;s=pc(this,d,t,i,c,h,u,_,S,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=g,d=y;m<d;m+=3){let w=m,x=m+1,v=m+2;s=pc(this,o,t,i,c,h,u,w,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function mA(n,t,e,i,s,r,o,a){let l;if(t.side===jn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Bi,a),l===null)return null;dc.copy(a),dc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(dc);return c<e.near||c>e.far?null:{distance:c,point:dc.clone(),object:n}}function pc(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,cc),n.getVertexPosition(l,hc),n.getVertexPosition(c,uc);let h=mA(n,t,e,i,cc,hc,uc,ym);if(h){let u=new tt;Cr.getBarycoord(ym,cc,hc,uc,u),s&&(h.uv=Cr.getInterpolatedAttribute(s,a,l,c,u,new Qt)),r&&(h.uv1=Cr.getInterpolatedAttribute(r,a,l,c,u,new Qt)),o&&(h.normal=Cr.getInterpolatedAttribute(o,a,l,c,u,new tt),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new tt,materialIndex:0};Cr.getNormal(cc,hc,uc,f.normal),h.face=f,h.barycoord=u}return h}var Ae=class n extends fe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(u,2));function g(y,m,d,w,x,v,E,_,S,I,M){let b=v/S,D=E/I,N=v/2,j=E/2,L=_/2,X=S+1,F=I+1,T=0,A=0,B=new tt;for(let H=0;H<F;H++){let W=H*D-j;for(let V=0;V<X;V++){let K=V*b-N;B[y]=K*w,B[m]=W*x,B[d]=L,c.push(B.x,B.y,B.z),B[y]=0,B[m]=0,B[d]=_>0?1:-1,h.push(B.x,B.y,B.z),u.push(V/S),u.push(1-H/I),T+=1}}for(let H=0;H<I;H++)for(let W=0;W<S;W++){let V=f+W+X*H,K=f+W+X*(H+1),J=f+(W+1)+X*(H+1),k=f+(W+1)+X*H;l.push(V,K,k),l.push(K,J,k),A+=6}a.addGroup(p,A,M),p+=A,f+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Oo(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Vn(n){let t={};for(let e=0;e<n.length;e++){let i=Oo(n[e]);for(let s in i)t[s]=i[s]}return t}function gA(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function wg(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}var xA={clone:Oo,merge:Vn},yA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,AA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$n=class extends Rs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yA,this.fragmentShader=AA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Oo(t.uniforms),this.uniformsGroups=gA(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Oc=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=bs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ks=new tt,Am=new Qt,vm=new Qt,Zn=class extends Oc{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=za*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Na*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return za*2*Math.atan(Math.tan(Na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ks.x,Ks.y).multiplyScalar(-t/Ks.z),Ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ks.x,Ks.y).multiplyScalar(-t/Ks.z)}getViewSize(t,e){return this.getViewBounds(t,Am,vm),e.subVectors(vm,Am)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Na*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Mo=-90,_o=1,$f=class extends ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zn(Mo,_o,t,e);s.layers=this.layers,this.add(s);let r=new Zn(Mo,_o,t,e);r.layers=this.layers,this.add(r);let o=new Zn(Mo,_o,t,e);o.layers=this.layers,this.add(o);let a=new Zn(Mo,_o,t,e);a.layers=this.layers,this.add(a);let l=new Zn(Mo,_o,t,e);l.layers=this.layers,this.add(l);let c=new Zn(Mo,_o,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===bs)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===kc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Fc=class extends vn{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Do,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},t0=class extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Fc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:hi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ae(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:Oo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:jn,blending:Js});r.uniforms.tEquirect.value=e;let o=new Pe(s,r),a=e.minFilter;return e.minFilter===Pr&&(e.minFilter=hi),new $f(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},$u=new tt,vA=new tt,wA=new pe,Ni=class{constructor(t=new tt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=$u.subVectors(i,e).cross(vA.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta($u),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||wA.getNormalMatrix(t),s=this.coplanarPoint($u).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},_r=new Ss,mc=new tt,Va=class{constructor(t=new Ni,e=new Ni,i=new Ni,s=new Ni,r=new Ni,o=new Ni){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=bs){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],g=s[9],y=s[10],m=s[11],d=s[12],w=s[13],x=s[14],v=s[15];if(i[0].setComponents(l-r,f-c,m-p,v-d).normalize(),i[1].setComponents(l+r,f+c,m+p,v+d).normalize(),i[2].setComponents(l+o,f+h,m+g,v+w).normalize(),i[3].setComponents(l-o,f-h,m-g,v-w).normalize(),i[4].setComponents(l-a,f-u,m-y,v-x).normalize(),e===bs)i[5].setComponents(l+a,f+u,m+y,v+x).normalize();else if(e===kc)i[5].setComponents(a,u,y,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_r.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_r.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_r)}intersectsSprite(t){return _r.center.set(0,0,0),_r.radius=.7071067811865476,_r.applyMatrix4(t.matrixWorld),this.intersectsSphere(_r)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(mc.x=s.normal.x>0?t.max.x:t.min.x,mc.y=s.normal.y>0?t.max.y:t.min.y,mc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(mc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function bg(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function bA(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],y=u[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,u[f]=y)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let y=u[p];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Wn=class n extends fe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,p=[],g=[],y=[],m=[];for(let d=0;d<h;d++){let w=d*f-o;for(let x=0;x<c;x++){let v=x*u-r;g.push(v,-w,0),y.push(0,0,1),m.push(x/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let w=0;w<a;w++){let x=w+c*d,v=w+c*(d+1),E=w+1+c*(d+1),_=w+1+c*d;p.push(x,v,_),p.push(v,E,_)}this.setIndex(p),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(y,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},MA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_A=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,EA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,SA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,TA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,RA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,CA=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,IA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kA=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,PA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,DA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,LA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,UA=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,NA=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,BA=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,OA=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,FA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,HA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,VA=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,GA=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,WA=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qA=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,YA=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,XA=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,KA=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,QA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,JA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ZA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$A="gl_FragColor = linearToOutputTexel( gl_FragColor );",tv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ev=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,nv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,iv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,sv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ov=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,av=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,uv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,mv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,gv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Av=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,wv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,bv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Mv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_v=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ev=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Iv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Pv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Uv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ov=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Fv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Hv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Vv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Yv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,jv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$v=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ew=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sw=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,rw=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ow=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,aw=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,lw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cw=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,hw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uw=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,fw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mw=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,gw=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,xw=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,yw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Aw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,vw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ww=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mw=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_w=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ew=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rw=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Cw=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Iw=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,kw=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Pw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lw=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Uw=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Nw=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Bw=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ow=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fw=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zw=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Hw=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vw=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Gw=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ww=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qw=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yw=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Xw=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kw=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qw=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jw=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Zw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,jw=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$w=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,tb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,eb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,xe={alphahash_fragment:MA,alphahash_pars_fragment:_A,alphamap_fragment:EA,alphamap_pars_fragment:SA,alphatest_fragment:TA,alphatest_pars_fragment:RA,aomap_fragment:CA,aomap_pars_fragment:IA,batching_pars_vertex:kA,batching_vertex:PA,begin_vertex:DA,beginnormal_vertex:LA,bsdfs:UA,iridescence_fragment:NA,bumpmap_pars_fragment:BA,clipping_planes_fragment:OA,clipping_planes_pars_fragment:FA,clipping_planes_pars_vertex:zA,clipping_planes_vertex:HA,color_fragment:VA,color_pars_fragment:GA,color_pars_vertex:WA,color_vertex:qA,common:YA,cube_uv_reflection_fragment:XA,defaultnormal_vertex:KA,displacementmap_pars_vertex:QA,displacementmap_vertex:JA,emissivemap_fragment:ZA,emissivemap_pars_fragment:jA,colorspace_fragment:$A,colorspace_pars_fragment:tv,envmap_fragment:ev,envmap_common_pars_fragment:nv,envmap_pars_fragment:iv,envmap_pars_vertex:sv,envmap_physical_pars_fragment:mv,envmap_vertex:rv,fog_vertex:ov,fog_pars_vertex:av,fog_fragment:lv,fog_pars_fragment:cv,gradientmap_pars_fragment:hv,lightmap_pars_fragment:uv,lights_lambert_fragment:fv,lights_lambert_pars_fragment:dv,lights_pars_begin:pv,lights_toon_fragment:gv,lights_toon_pars_fragment:xv,lights_phong_fragment:yv,lights_phong_pars_fragment:Av,lights_physical_fragment:vv,lights_physical_pars_fragment:wv,lights_fragment_begin:bv,lights_fragment_maps:Mv,lights_fragment_end:_v,logdepthbuf_fragment:Ev,logdepthbuf_pars_fragment:Sv,logdepthbuf_pars_vertex:Tv,logdepthbuf_vertex:Rv,map_fragment:Cv,map_pars_fragment:Iv,map_particle_fragment:kv,map_particle_pars_fragment:Pv,metalnessmap_fragment:Dv,metalnessmap_pars_fragment:Lv,morphinstance_vertex:Uv,morphcolor_vertex:Nv,morphnormal_vertex:Bv,morphtarget_pars_vertex:Ov,morphtarget_vertex:Fv,normal_fragment_begin:zv,normal_fragment_maps:Hv,normal_pars_fragment:Vv,normal_pars_vertex:Gv,normal_vertex:Wv,normalmap_pars_fragment:qv,clearcoat_normal_fragment_begin:Yv,clearcoat_normal_fragment_maps:Xv,clearcoat_pars_fragment:Kv,iridescence_pars_fragment:Qv,opaque_fragment:Jv,packing:Zv,premultiplied_alpha_fragment:jv,project_vertex:$v,dithering_fragment:tw,dithering_pars_fragment:ew,roughnessmap_fragment:nw,roughnessmap_pars_fragment:iw,shadowmap_pars_fragment:sw,shadowmap_pars_vertex:rw,shadowmap_vertex:ow,shadowmask_pars_fragment:aw,skinbase_vertex:lw,skinning_pars_vertex:cw,skinning_vertex:hw,skinnormal_vertex:uw,specularmap_fragment:fw,specularmap_pars_fragment:dw,tonemapping_fragment:pw,tonemapping_pars_fragment:mw,transmission_fragment:gw,transmission_pars_fragment:xw,uv_pars_fragment:yw,uv_pars_vertex:Aw,uv_vertex:vw,worldpos_vertex:ww,background_vert:bw,background_frag:Mw,backgroundCube_vert:_w,backgroundCube_frag:Ew,cube_vert:Sw,cube_frag:Tw,depth_vert:Rw,depth_frag:Cw,distanceRGBA_vert:Iw,distanceRGBA_frag:kw,equirect_vert:Pw,equirect_frag:Dw,linedashed_vert:Lw,linedashed_frag:Uw,meshbasic_vert:Nw,meshbasic_frag:Bw,meshlambert_vert:Ow,meshlambert_frag:Fw,meshmatcap_vert:zw,meshmatcap_frag:Hw,meshnormal_vert:Vw,meshnormal_frag:Gw,meshphong_vert:Ww,meshphong_frag:qw,meshphysical_vert:Yw,meshphysical_frag:Xw,meshtoon_vert:Kw,meshtoon_frag:Qw,points_vert:Jw,points_frag:Zw,shadow_vert:jw,shadow_frag:$w,sprite_vert:tb,sprite_frag:eb},Ot={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Zi={basic:{uniforms:Vn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:Vn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Et(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:Vn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:Vn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:Vn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new Et(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:Vn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:Vn([Ot.points,Ot.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:Vn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:Vn([Ot.common,Ot.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:Vn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:Vn([Ot.sprite,Ot.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:Vn([Ot.common,Ot.displacementmap,{referencePosition:{value:new tt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:Vn([Ot.lights,Ot.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};Zi.physical={uniforms:Vn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var gc={r:0,b:0,g:0},Er=new Ts,nb=new Se;function ib(n,t,e,i,s,r,o){let a=new Et(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function g(w){let x=w.isScene===!0?w.background:null;return x&&x.isTexture&&(x=(w.backgroundBlurriness>0?e:t).get(x)),x}function y(w){let x=!1,v=g(w);v===null?d(a,l):v&&v.isColor&&(d(v,1),x=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(w,x){let v=g(x);v&&(v.isCubeTexture||v.mapping===Jc)?(h===void 0&&(h=new Pe(new Ae(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:Oo(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,_,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Er.copy(x.backgroundRotation),Er.x*=-1,Er.y*=-1,Er.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Er.y*=-1,Er.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(nb.makeRotationFromEuler(Er)),h.material.toneMapped=Ee.getTransfer(v.colorSpace)!==Ue,(u!==v||f!==v.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,p=n.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Pe(new Wn(2,2),new $n({name:"BackgroundMaterial",uniforms:Oo(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Ee.getTransfer(v.colorSpace)!==Ue,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,p=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function d(w,x){w.getRGB(gc,wg(n)),i.buffers.color.setClear(gc.r,gc.g,gc.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(w,x=1){a.set(w),l=x,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,d(a,l)},render:y,addToRenderList:m}}function sb(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(b,D,N,j,L){let X=!1,F=u(j,N,D);r!==F&&(r=F,c(r.object)),X=p(b,j,N,L),X&&g(b,j,N,L),L!==null&&t.update(L,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,v(b,D,N,j),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,D,N){let j=N.wireframe===!0,L=i[b.id];L===void 0&&(L={},i[b.id]=L);let X=L[D.id];X===void 0&&(X={},L[D.id]=X);let F=X[j];return F===void 0&&(F=f(l()),X[j]=F),F}function f(b){let D=[],N=[],j=[];for(let L=0;L<e;L++)D[L]=0,N[L]=0,j[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:j,object:b,attributes:{},index:null}}function p(b,D,N,j){let L=r.attributes,X=D.attributes,F=0,T=N.getAttributes();for(let A in T)if(T[A].location>=0){let H=L[A],W=X[A];if(W===void 0&&(A==="instanceMatrix"&&b.instanceMatrix&&(W=b.instanceMatrix),A==="instanceColor"&&b.instanceColor&&(W=b.instanceColor)),H===void 0||H.attribute!==W||W&&H.data!==W.data)return!0;F++}return r.attributesNum!==F||r.index!==j}function g(b,D,N,j){let L={},X=D.attributes,F=0,T=N.getAttributes();for(let A in T)if(T[A].location>=0){let H=X[A];H===void 0&&(A==="instanceMatrix"&&b.instanceMatrix&&(H=b.instanceMatrix),A==="instanceColor"&&b.instanceColor&&(H=b.instanceColor));let W={};W.attribute=H,H&&H.data&&(W.data=H.data),L[A]=W,F++}r.attributes=L,r.attributesNum=F,r.index=j}function y(){let b=r.newAttributes;for(let D=0,N=b.length;D<N;D++)b[D]=0}function m(b){d(b,0)}function d(b,D){let N=r.newAttributes,j=r.enabledAttributes,L=r.attributeDivisors;N[b]=1,j[b]===0&&(n.enableVertexAttribArray(b),j[b]=1),L[b]!==D&&(n.vertexAttribDivisor(b,D),L[b]=D)}function w(){let b=r.newAttributes,D=r.enabledAttributes;for(let N=0,j=D.length;N<j;N++)D[N]!==b[N]&&(n.disableVertexAttribArray(N),D[N]=0)}function x(b,D,N,j,L,X,F){F===!0?n.vertexAttribIPointer(b,D,N,L,X):n.vertexAttribPointer(b,D,N,j,L,X)}function v(b,D,N,j){y();let L=j.attributes,X=N.getAttributes(),F=D.defaultAttributeValues;for(let T in X){let A=X[T];if(A.location>=0){let B=L[T];if(B===void 0&&(T==="instanceMatrix"&&b.instanceMatrix&&(B=b.instanceMatrix),T==="instanceColor"&&b.instanceColor&&(B=b.instanceColor)),B!==void 0){let H=B.normalized,W=B.itemSize,V=t.get(B);if(V===void 0)continue;let K=V.buffer,J=V.type,k=V.bytesPerElement,G=J===n.INT||J===n.UNSIGNED_INT||B.gpuType===I0;if(B.isInterleavedBufferAttribute){let Q=B.data,$=Q.stride,ot=B.offset;if(Q.isInstancedInterleavedBuffer){for(let yt=0;yt<A.locationSize;yt++)d(A.location+yt,Q.meshPerAttribute);b.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let yt=0;yt<A.locationSize;yt++)m(A.location+yt);n.bindBuffer(n.ARRAY_BUFFER,K);for(let yt=0;yt<A.locationSize;yt++)x(A.location+yt,W/A.locationSize,J,H,$*k,(ot+W/A.locationSize*yt)*k,G)}else{if(B.isInstancedBufferAttribute){for(let Q=0;Q<A.locationSize;Q++)d(A.location+Q,B.meshPerAttribute);b.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let Q=0;Q<A.locationSize;Q++)m(A.location+Q);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Q=0;Q<A.locationSize;Q++)x(A.location+Q,W/A.locationSize,J,H,W*k,W/A.locationSize*Q*k,G)}}else if(F!==void 0){let H=F[T];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(A.location,H);break;case 3:n.vertexAttrib3fv(A.location,H);break;case 4:n.vertexAttrib4fv(A.location,H);break;default:n.vertexAttrib1fv(A.location,H)}}}}w()}function E(){I();for(let b in i){let D=i[b];for(let N in D){let j=D[N];for(let L in j)h(j[L].object),delete j[L];delete D[N]}delete i[b]}}function _(b){if(i[b.id]===void 0)return;let D=i[b.id];for(let N in D){let j=D[N];for(let L in j)h(j[L].object),delete j[L];delete D[N]}delete i[b.id]}function S(b){for(let D in i){let N=i[D];if(N[b.id]===void 0)continue;let j=N[b.id];for(let L in j)h(j[L].object),delete j[L];delete N[b.id]}}function I(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:_,releaseStatesOfProgram:S,initAttributes:y,enableAttribute:m,disableUnusedAttributes:w}}function rb(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,i,1)}function l(c,h,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let y=0;y<u;y++)g+=h[y]*f[y];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ob(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==ui&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let I=S===Is&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==_s&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==ji&&!I)}function l(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,_=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:w,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:E,maxSamples:_}}function ab(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Ni,a=new pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,d=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let w=r?0:i,x=w*4,v=d.clippingState||null;l.value=v,v=h(g,f,x,p);for(let E=0;E!==x;++E)v[E]=e[E];d.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let d=p+y*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<d)&&(m=new Float32Array(d));for(let x=0,v=p;x!==y;++x,v+=4)o.copy(u[x]).applyMatrix4(w,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function lb(n){let t=new WeakMap;function e(o,a){return a===Af?o.mapping=Do:a===vf&&(o.mapping=Lo),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Af||a===vf)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new t0(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var $s=class extends Oc{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ro=4,wm=[.125,.215,.35,.446,.526,.582],Ir=20,tf=new $s,bm=new Et,ef=null,nf=0,sf=0,rf=!1,Tr=(1+Math.sqrt(5))/2,Eo=1/Tr,Mm=[new tt(-Tr,Eo,0),new tt(Tr,Eo,0),new tt(-Eo,0,Tr),new tt(Eo,0,Tr),new tt(0,Tr,-Eo),new tt(0,Tr,Eo),new tt(-1,1,-1),new tt(1,1,-1),new tt(-1,1,1),new tt(1,1,1)],zc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){ef=this._renderer.getRenderTarget(),nf=this._renderer.getActiveCubeFace(),sf=this._renderer.getActiveMipmapLevel(),rf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Em(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ef,nf,sf),this._renderer.xr.enabled=rf,t.scissorTest=!1,xc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Do||t.mapping===Lo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ef=this._renderer.getRenderTarget(),nf=this._renderer.getActiveCubeFace(),sf=this._renderer.getActiveMipmapLevel(),rf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:hi,minFilter:hi,generateMipmaps:!1,type:Is,format:ui,colorSpace:qo,depthBuffer:!1},s=_m(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_m(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cb(r)),this._blurMaterial=hb(r,t,e)}return s}_compileMaterial(t){let e=new Pe(this._lodPlanes[0],t);this._renderer.compile(e,tf)}_sceneToCubeUV(t,e,i,s){let a=new Zn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(bm),h.toneMapping=$i,h.autoClear=!1;let p=new Uc({name:"PMREM.Background",side:jn,depthWrite:!1,depthTest:!1}),g=new Pe(new Ae,p),y=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,y=!0):(p.color.copy(bm),y=!0);for(let d=0;d<6;d++){let w=d%3;w===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):w===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));let x=this._cubeSize;xc(s,w*x,d>2?x:0,x,x),h.setRenderTarget(s),y&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Do||t.mapping===Lo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Em());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Pe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;xc(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,tf)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Mm[(s-r-1)%Mm.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Pe(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ir-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):Ir;m>Ir&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ir}`);let d=[],w=0;for(let S=0;S<Ir;++S){let I=S/y,M=Math.exp(-I*I/2);d.push(M),S===0?w+=M:S<m&&(w+=2*M)}for(let S=0;S<d.length;S++)d[S]=d[S]/w;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-i;let v=this._sizeLods[s],E=3*v*(s>x-Ro?s-x+Ro:0),_=4*(this._cubeSize-v);xc(e,E,_,3*v,2*v),l.setRenderTarget(e),l.render(u,tf)}};function cb(n){let t=[],e=[],i=[],s=n,r=n-Ro+1+wm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Ro?l=wm[o-n+Ro-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,y=3,m=2,d=1,w=new Float32Array(y*g*p),x=new Float32Array(m*g*p),v=new Float32Array(d*g*p);for(let _=0;_<p;_++){let S=_%3*2/3-1,I=_>2?0:-1,M=[S,I,0,S+2/3,I,0,S+2/3,I+1,0,S,I,0,S+2/3,I+1,0,S,I+1,0];w.set(M,y*g*_),x.set(f,m*g*_);let b=[_,_,_,_,_,_];v.set(b,d*g*_)}let E=new fe;E.setAttribute("position",new ie(w,y)),E.setAttribute("uv",new ie(x,m)),E.setAttribute("faceIndex",new ie(v,d)),t.push(E),s>Ro&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function _m(n,t,e){let i=new Rn(n,t,e);return i.texture.mapping=Jc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function hb(n,t,e){let i=new Float32Array(Ir),s=new tt(0,1,0);return new $n({name:"SphericalGaussianBlur",defines:{n:Ir,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:O0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Js,depthTest:!1,depthWrite:!1})}function Em(){return new $n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:O0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Js,depthTest:!1,depthWrite:!1})}function Sm(){return new $n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:O0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Js,depthTest:!1,depthWrite:!1})}function O0(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ub(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Af||l===vf,h=l===Do||l===Lo;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new zc(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new zc(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function fb(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&La("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function db(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let y=f.morphAttributes[g];for(let m=0,d=y.length;m<d;m++)t.remove(y[m])}f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],n.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let y=p[g];for(let m=0,d=y.length;m<d;m++)t.update(y[m],n.ARRAY_BUFFER)}}function c(u){let f=[],p=u.index,g=u.attributes.position,y=0;if(p!==null){let w=p.array;y=p.version;for(let x=0,v=w.length;x<v;x+=3){let E=w[x+0],_=w[x+1],S=w[x+2];f.push(E,_,_,S,S,E)}}else if(g!==void 0){let w=g.array;y=g.version;for(let x=0,v=w.length/3-1;x<v;x+=3){let E=x+0,_=x+1,S=x+2;f.push(E,_,_,S,S,E)}}else return;let m=new(Ag(f)?Bc:Nc)(f,1);m.version=y;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function pb(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){n.drawElements(i,p,r,f*o),e.update(p,i,1)}function c(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,f*o,g),e.update(p,i,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,i,1)}function u(f,p,g,y){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],y[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,y,0,g);let d=0;for(let w=0;w<g;w++)d+=p[w]*y[w];e.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function mb(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function gb(n,t,e){let i=new WeakMap,s=new ke;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let M=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],x=0;p===!0&&(x=1),g===!0&&(x=2),y===!0&&(x=3);let v=a.attributes.position.count*x,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let _=new Float32Array(v*E*4*u),S=new Lc(_,v,E,u);S.type=ji,S.needsUpdate=!0;let I=x*4;for(let b=0;b<u;b++){let D=m[b],N=d[b],j=w[b],L=v*E*4*b;for(let X=0;X<D.count;X++){let F=X*I;p===!0&&(s.fromBufferAttribute(D,X),_[L+F+0]=s.x,_[L+F+1]=s.y,_[L+F+2]=s.z,_[L+F+3]=0),g===!0&&(s.fromBufferAttribute(N,X),_[L+F+4]=s.x,_[L+F+5]=s.y,_[L+F+6]=s.z,_[L+F+7]=0),y===!0&&(s.fromBufferAttribute(j,X),_[L+F+8]=s.x,_[L+F+9]=s.y,_[L+F+10]=s.z,_[L+F+11]=j.itemSize===4?s.w:1)}}f={count:u,texture:S,size:new Qt(v,E)},i.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function xb(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Fo=class extends vn{constructor(t,e,i,s,r,o,a,l,c,h=Co){if(h!==Co&&h!==No)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Co&&(i=Dr),i===void 0&&h===No&&(i=Uo),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Be,this.minFilter=l!==void 0?l:Be,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Mg=new vn,Tm=new Fo(1,1),_g=new Lc,Eg=new jf,Sg=new Fc,Rm=[],Cm=[],Im=new Float32Array(16),km=new Float32Array(9),Pm=new Float32Array(4);function Xo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Rm[s];if(r===void 0&&(r=new Float32Array(s),Rm[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function fn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function dn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function jc(n,t){let e=Cm[t];e===void 0&&(e=new Int32Array(t),Cm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function yb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ab(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;n.uniform2fv(this.addr,t),dn(e,t)}}function vb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;n.uniform3fv(this.addr,t),dn(e,t)}}function wb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;n.uniform4fv(this.addr,t),dn(e,t)}}function bb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,i))return;Pm.set(i),n.uniformMatrix2fv(this.addr,!1,Pm),dn(e,i)}}function Mb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,i))return;km.set(i),n.uniformMatrix3fv(this.addr,!1,km),dn(e,i)}}function _b(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,i))return;Im.set(i),n.uniformMatrix4fv(this.addr,!1,Im),dn(e,i)}}function Eb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Sb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;n.uniform2iv(this.addr,t),dn(e,t)}}function Tb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;n.uniform3iv(this.addr,t),dn(e,t)}}function Rb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;n.uniform4iv(this.addr,t),dn(e,t)}}function Cb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ib(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;n.uniform2uiv(this.addr,t),dn(e,t)}}function kb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;n.uniform3uiv(this.addr,t),dn(e,t)}}function Pb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;n.uniform4uiv(this.addr,t),dn(e,t)}}function Db(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Tm.compareFunction=yg,r=Tm):r=Mg,e.setTexture2D(t||r,s)}function Lb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Eg,s)}function Ub(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Sg,s)}function Nb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||_g,s)}function Bb(n){switch(n){case 5126:return yb;case 35664:return Ab;case 35665:return vb;case 35666:return wb;case 35674:return bb;case 35675:return Mb;case 35676:return _b;case 5124:case 35670:return Eb;case 35667:case 35671:return Sb;case 35668:case 35672:return Tb;case 35669:case 35673:return Rb;case 5125:return Cb;case 36294:return Ib;case 36295:return kb;case 36296:return Pb;case 35678:case 36198:case 36298:case 36306:case 35682:return Db;case 35679:case 36299:case 36307:return Lb;case 35680:case 36300:case 36308:case 36293:return Ub;case 36289:case 36303:case 36311:case 36292:return Nb}}function Ob(n,t){n.uniform1fv(this.addr,t)}function Fb(n,t){let e=Xo(t,this.size,2);n.uniform2fv(this.addr,e)}function zb(n,t){let e=Xo(t,this.size,3);n.uniform3fv(this.addr,e)}function Hb(n,t){let e=Xo(t,this.size,4);n.uniform4fv(this.addr,e)}function Vb(n,t){let e=Xo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Gb(n,t){let e=Xo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Wb(n,t){let e=Xo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function qb(n,t){n.uniform1iv(this.addr,t)}function Yb(n,t){n.uniform2iv(this.addr,t)}function Xb(n,t){n.uniform3iv(this.addr,t)}function Kb(n,t){n.uniform4iv(this.addr,t)}function Qb(n,t){n.uniform1uiv(this.addr,t)}function Jb(n,t){n.uniform2uiv(this.addr,t)}function Zb(n,t){n.uniform3uiv(this.addr,t)}function jb(n,t){n.uniform4uiv(this.addr,t)}function $b(n,t,e){let i=this.cache,s=t.length,r=jc(e,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Mg,r[o])}function tM(n,t,e){let i=this.cache,s=t.length,r=jc(e,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Eg,r[o])}function eM(n,t,e){let i=this.cache,s=t.length,r=jc(e,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Sg,r[o])}function nM(n,t,e){let i=this.cache,s=t.length,r=jc(e,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||_g,r[o])}function iM(n){switch(n){case 5126:return Ob;case 35664:return Fb;case 35665:return zb;case 35666:return Hb;case 35674:return Vb;case 35675:return Gb;case 35676:return Wb;case 5124:case 35670:return qb;case 35667:case 35671:return Yb;case 35668:case 35672:return Xb;case 35669:case 35673:return Kb;case 5125:return Qb;case 36294:return Jb;case 36295:return Zb;case 36296:return jb;case 35678:case 36198:case 36298:case 36306:case 35682:return $b;case 35679:case 36299:case 36307:return tM;case 35680:case 36300:case 36308:case 36293:return eM;case 36289:case 36303:case 36311:case 36292:return nM}}var e0=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Bb(e.type)}},n0=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=iM(e.type)}},i0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},of=/(\w+)(\])?(\[|\.)?/g;function Dm(n,t){n.seq.push(t),n.map[t.id]=t}function sM(n,t,e){let i=n.name,s=i.length;for(of.lastIndex=0;;){let r=of.exec(i),o=of.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Dm(e,c===void 0?new e0(a,n,t):new n0(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new i0(a),Dm(e,u)),e=u}}}var ko=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);sM(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Lm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var rM=37297,oM=0;function aM(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Um=new pe;function lM(n){Ee._getMatrix(Um,Ee.workingColorSpace,n);let t=`mat3( ${Um.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(n)){case Zc:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Nm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+aM(n.getShaderSource(t),o)}else return s}function cM(n,t){let e=lM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function hM(n,t){let e;switch(t){case v2:e="Linear";break;case w2:e="Reinhard";break;case b2:e="Cineon";break;case M2:e="ACESFilmic";break;case E2:e="AgX";break;case S2:e="Neutral";break;case _2:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var yc=new tt;function uM(){Ee.getLuminanceCoefficients(yc);let n=yc.x.toFixed(4),t=yc.y.toFixed(4),e=yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ua).join(`
`)}function dM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function pM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ua(n){return n!==""}function Bm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Om(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mM=/^[ \t]*#include +<([\w\d./]+)>/gm;function s0(n){return n.replace(mM,xM)}var gM=new Map;function xM(n,t){let e=xe[t];if(e===void 0){let i=gM.get(t);if(i!==void 0)e=xe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return s0(e)}var yM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fm(n){return n.replace(yM,AM)}function AM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zm(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function vM(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===rg?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===$y?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ws&&(t="SHADOWMAP_TYPE_VSM"),t}function wM(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Do:case Lo:t="ENVMAP_TYPE_CUBE";break;case Jc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function bM(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Lo&&(t="ENVMAP_MODE_REFRACTION"),t}function MM(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case og:t="ENVMAP_BLENDING_MULTIPLY";break;case y2:t="ENVMAP_BLENDING_MIX";break;case A2:t="ENVMAP_BLENDING_ADD";break}return t}function _M(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function EM(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=vM(e),c=wM(e),h=bM(e),u=MM(e),f=_M(e),p=fM(e),g=dM(r),y=s.createProgram(),m,d,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ua).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ua).join(`
`),d.length>0&&(d+=`
`)):(m=[zm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ua).join(`
`),d=[zm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$i?"#define TONE_MAPPING":"",e.toneMapping!==$i?xe.tonemapping_pars_fragment:"",e.toneMapping!==$i?hM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,cM("linearToOutputTexel",e.outputColorSpace),uM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ua).join(`
`)),o=s0(o),o=Bm(o,e),o=Om(o,e),a=s0(a),a=Bm(a,e),a=Om(a,e),o=Fm(o),a=Fm(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===$p?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$p?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let x=w+m+o,v=w+d+a,E=Lm(s,s.VERTEX_SHADER,x),_=Lm(s,s.FRAGMENT_SHADER,v);s.attachShader(y,E),s.attachShader(y,_),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function S(D){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(y).trim(),j=s.getShaderInfoLog(E).trim(),L=s.getShaderInfoLog(_).trim(),X=!0,F=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,E,_);else{let T=Nm(s,E,"vertex"),A=Nm(s,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+N+`
`+T+`
`+A)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(j===""||L==="")&&(F=!1);F&&(D.diagnostics={runnable:X,programLog:N,vertexShader:{log:j,prefix:m},fragmentShader:{log:L,prefix:d}})}s.deleteShader(E),s.deleteShader(_),I=new ko(s,y),M=pM(s,y)}let I;this.getUniforms=function(){return I===void 0&&S(this),I};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(y,rM)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=oM++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=E,this.fragmentShader=_,this}var SM=0,r0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new o0(t),e.set(t,i)),i}},o0=class{constructor(t){this.id=SM++,this.code=t,this.usedTimes=0}};function TM(n,t,e,i,s,r,o){let a=new Ha,l=new r0,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,b,D,N,j){let L=N.fog,X=j.geometry,F=M.isMeshStandardMaterial?N.environment:null,T=(M.isMeshStandardMaterial?e:t).get(M.envMap||F),A=T&&T.mapping===Jc?T.image.height:null,B=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let H=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,W=H!==void 0?H.length:0,V=0;X.morphAttributes.position!==void 0&&(V=1),X.morphAttributes.normal!==void 0&&(V=2),X.morphAttributes.color!==void 0&&(V=3);let K,J,k,G;if(B){let Re=Zi[B];K=Re.vertexShader,J=Re.fragmentShader}else K=M.vertexShader,J=M.fragmentShader,l.update(M),k=l.getVertexShaderID(M),G=l.getFragmentShaderID(M);let Q=n.getRenderTarget(),$=n.state.buffers.depth.getReversed(),ot=j.isInstancedMesh===!0,yt=j.isBatchedMesh===!0,Mt=!!M.map,Ct=!!M.matcap,lt=!!T,q=!!M.aoMap,Rt=!!M.lightMap,ht=!!M.bumpMap,xt=!!M.normalMap,_t=!!M.displacementMap,Dt=!!M.emissiveMap,dt=!!M.metalnessMap,O=!!M.roughnessMap,P=M.anisotropy>0,et=M.clearcoat>0,mt=M.dispersion>0,wt=M.iridescence>0,pt=M.sheen>0,nt=M.transmission>0,it=P&&!!M.anisotropyMap,At=et&&!!M.clearcoatMap,kt=et&&!!M.clearcoatNormalMap,bt=et&&!!M.clearcoatRoughnessMap,Lt=wt&&!!M.iridescenceMap,Wt=wt&&!!M.iridescenceThicknessMap,Zt=pt&&!!M.sheenColorMap,Gt=pt&&!!M.sheenRoughnessMap,ne=!!M.specularMap,ue=!!M.specularColorMap,De=!!M.specularIntensityMap,st=nt&&!!M.transmissionMap,Bt=nt&&!!M.thicknessMap,gt=!!M.gradientMap,St=!!M.alphaMap,Ft=M.alphaTest>0,Nt=!!M.alphaHash,re=!!M.extensions,Le=$i;M.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Le=n.toneMapping);let Xe={shaderID:B,shaderType:M.type,shaderName:M.name,vertexShader:K,fragmentShader:J,defines:M.defines,customVertexShaderID:k,customFragmentShaderID:G,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:yt,batchingColor:yt&&j._colorsTexture!==null,instancing:ot,instancingColor:ot&&j.instanceColor!==null,instancingMorph:ot&&j.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:qo,alphaToCoverage:!!M.alphaToCoverage,map:Mt,matcap:Ct,envMap:lt,envMapMode:lt&&T.mapping,envMapCubeUVHeight:A,aoMap:q,lightMap:Rt,bumpMap:ht,normalMap:xt,displacementMap:f&&_t,emissiveMap:Dt,normalMapObjectSpace:xt&&M.normalMapType===I2,normalMapTangentSpace:xt&&M.normalMapType===xg,metalnessMap:dt,roughnessMap:O,anisotropy:P,anisotropyMap:it,clearcoat:et,clearcoatMap:At,clearcoatNormalMap:kt,clearcoatRoughnessMap:bt,dispersion:mt,iridescence:wt,iridescenceMap:Lt,iridescenceThicknessMap:Wt,sheen:pt,sheenColorMap:Zt,sheenRoughnessMap:Gt,specularMap:ne,specularColorMap:ue,specularIntensityMap:De,transmission:nt,transmissionMap:st,thicknessMap:Bt,gradientMap:gt,opaque:M.transparent===!1&&M.blending===Zs&&M.alphaToCoverage===!1,alphaMap:St,alphaTest:Ft,alphaHash:Nt,combine:M.combine,mapUv:Mt&&y(M.map.channel),aoMapUv:q&&y(M.aoMap.channel),lightMapUv:Rt&&y(M.lightMap.channel),bumpMapUv:ht&&y(M.bumpMap.channel),normalMapUv:xt&&y(M.normalMap.channel),displacementMapUv:_t&&y(M.displacementMap.channel),emissiveMapUv:Dt&&y(M.emissiveMap.channel),metalnessMapUv:dt&&y(M.metalnessMap.channel),roughnessMapUv:O&&y(M.roughnessMap.channel),anisotropyMapUv:it&&y(M.anisotropyMap.channel),clearcoatMapUv:At&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:kt&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:Zt&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&y(M.sheenRoughnessMap.channel),specularMapUv:ne&&y(M.specularMap.channel),specularColorMapUv:ue&&y(M.specularColorMap.channel),specularIntensityMapUv:De&&y(M.specularIntensityMap.channel),transmissionMapUv:st&&y(M.transmissionMap.channel),thicknessMapUv:Bt&&y(M.thicknessMap.channel),alphaMapUv:St&&y(M.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(xt||P),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!X.attributes.uv&&(Mt||St),fog:!!L,useFog:M.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:$,skinning:j.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:V,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Le,decodeVideoTexture:Mt&&M.map.isVideoTexture===!0&&Ee.getTransfer(M.map.colorSpace)===Ue,decodeVideoTextureEmissive:Dt&&M.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(M.emissiveMap.colorSpace)===Ue,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Tn,flipSided:M.side===jn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:re&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&M.extensions.multiDraw===!0||yt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function d(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let D in M.defines)b.push(D),b.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(w(b,M),x(b,M),b.push(n.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function w(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function x(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let b=g[M.type],D;if(b){let N=Zi[b];D=xA.clone(N.uniforms)}else D=M.uniforms;return D}function E(M,b){let D;for(let N=0,j=h.length;N<j;N++){let L=h[N];if(L.cacheKey===b){D=L,++D.usedTimes;break}}return D===void 0&&(D=new EM(n,b,M,r),h.push(D)),D}function _(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function S(M){l.remove(M)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:E,releaseProgram:_,releaseShaderCache:S,programs:h,dispose:I}}function RM(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function CM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Hm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Vm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,p,g,y,m){let d=n[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:y,group:m},n[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=y,d.group=m),t++,d}function a(u,f,p,g,y,m){let d=o(u,f,p,g,y,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(u,f,p,g,y,m){let d=o(u,f,p,g,y,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||CM),i.length>1&&i.sort(f||Hm),s.length>1&&s.sort(f||Hm)}function h(){for(let u=t,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function IM(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Vm,n.set(i,[o])):s>=r.length?(o=new Vm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function kM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new tt,color:new Et};break;case"SpotLight":e={position:new tt,direction:new tt,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new tt,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new tt,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new tt,halfWidth:new tt,halfHeight:new tt};break}return n[t.id]=e,e}}}function PM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var DM=0;function LM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function UM(n){let t=new kM,e=PM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new tt);let s=new tt,r=new Se,o=new Se;function a(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let p=0,g=0,y=0,m=0,d=0,w=0,x=0,v=0,E=0,_=0,S=0;c.sort(LM);for(let M=0,b=c.length;M<b;M++){let D=c[M],N=D.color,j=D.intensity,L=D.distance,X=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=N.r*j,u+=N.g*j,f+=N.b*j;else if(D.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(D.sh.coefficients[F],j);S++}else if(D.isDirectionalLight){let F=t.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let T=D.shadow,A=e.get(D);A.shadowIntensity=T.intensity,A.shadowBias=T.bias,A.shadowNormalBias=T.normalBias,A.shadowRadius=T.radius,A.shadowMapSize=T.mapSize,i.directionalShadow[p]=A,i.directionalShadowMap[p]=X,i.directionalShadowMatrix[p]=D.shadow.matrix,w++}i.directional[p]=F,p++}else if(D.isSpotLight){let F=t.get(D);F.position.setFromMatrixPosition(D.matrixWorld),F.color.copy(N).multiplyScalar(j),F.distance=L,F.coneCos=Math.cos(D.angle),F.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),F.decay=D.decay,i.spot[y]=F;let T=D.shadow;if(D.map&&(i.spotLightMap[E]=D.map,E++,T.updateMatrices(D),D.castShadow&&_++),i.spotLightMatrix[y]=T.matrix,D.castShadow){let A=e.get(D);A.shadowIntensity=T.intensity,A.shadowBias=T.bias,A.shadowNormalBias=T.normalBias,A.shadowRadius=T.radius,A.shadowMapSize=T.mapSize,i.spotShadow[y]=A,i.spotShadowMap[y]=X,v++}y++}else if(D.isRectAreaLight){let F=t.get(D);F.color.copy(N).multiplyScalar(j),F.halfWidth.set(D.width*.5,0,0),F.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=F,m++}else if(D.isPointLight){let F=t.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),F.distance=D.distance,F.decay=D.decay,D.castShadow){let T=D.shadow,A=e.get(D);A.shadowIntensity=T.intensity,A.shadowBias=T.bias,A.shadowNormalBias=T.normalBias,A.shadowRadius=T.radius,A.shadowMapSize=T.mapSize,A.shadowCameraNear=T.camera.near,A.shadowCameraFar=T.camera.far,i.pointShadow[g]=A,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=D.shadow.matrix,x++}i.point[g]=F,g++}else if(D.isHemisphereLight){let F=t.get(D);F.skyColor.copy(D.color).multiplyScalar(j),F.groundColor.copy(D.groundColor).multiplyScalar(j),i.hemi[d]=F,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ot.LTC_FLOAT_1,i.rectAreaLTC2=Ot.LTC_FLOAT_2):(i.rectAreaLTC1=Ot.LTC_HALF_1,i.rectAreaLTC2=Ot.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let I=i.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==y||I.rectAreaLength!==m||I.hemiLength!==d||I.numDirectionalShadows!==w||I.numPointShadows!==x||I.numSpotShadows!==v||I.numSpotMaps!==E||I.numLightProbes!==S)&&(i.directional.length=p,i.spot.length=y,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=v+E-_,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=S,I.directionalLength=p,I.pointLength=g,I.spotLength=y,I.rectAreaLength=m,I.hemiLength=d,I.numDirectionalShadows=w,I.numPointShadows=x,I.numSpotShadows=v,I.numSpotMaps=E,I.numLightProbes=S,i.version=DM++)}function l(c,h){let u=0,f=0,p=0,g=0,y=0,m=h.matrixWorldInverse;for(let d=0,w=c.length;d<w;d++){let x=c[d];if(x.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(x.isSpotLight){let v=i.spot[p];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(x.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){let v=i.hemi[y];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:i}}function Gm(n){let t=new UM(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function NM(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Gm(n),t.set(s,[a])):r>=o.length?(a=new Gm(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var a0=class extends Rs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=R2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},l0=class extends Rs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},BM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,OM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function FM(n,t,e){let i=new Va,s=new Qt,r=new Qt,o=new ke,a=new a0({depthPacking:C2}),l=new l0,c={},h=e.maxTextureSize,u={[Bi]:jn,[jn]:Bi,[Tn]:Tn},f=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:BM,fragmentShader:OM}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new fe;g.setAttribute("position",new ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Pe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rg;let d=this.type;this.render=function(_,S,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;let M=n.getRenderTarget(),b=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Js),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let j=d!==ws&&this.type===ws,L=d===ws&&this.type!==ws;for(let X=0,F=_.length;X<F;X++){let T=_[X],A=T.shadow;if(A===void 0){console.warn("THREE.WebGLShadowMap:",T,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);let B=A.getFrameExtents();if(s.multiply(B),r.copy(A.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,A.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,A.mapSize.y=r.y)),A.map===null||j===!0||L===!0){let W=this.type!==ws?{minFilter:Be,magFilter:Be}:{};A.map!==null&&A.map.dispose(),A.map=new Rn(s.x,s.y,W),A.map.texture.name=T.name+".shadowMap",A.camera.updateProjectionMatrix()}n.setRenderTarget(A.map),n.clear();let H=A.getViewportCount();for(let W=0;W<H;W++){let V=A.getViewport(W);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),N.viewport(o),A.updateMatrices(T,W),i=A.getFrustum(),v(S,I,A.camera,T,this.type)}A.isPointLightShadow!==!0&&this.type===ws&&w(A,I),A.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(M,b,D)};function w(_,S){let I=t.update(y);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Rn(s.x,s.y)),f.uniforms.shadow_pass.value=_.map.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(S,null,I,f,y,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value=_.mapSize,p.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(S,null,I,p,y,null)}function x(_,S,I,M){let b=null,D=I.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(D!==void 0)b=D;else if(b=I.isPointLight===!0?l:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let N=b.uuid,j=S.uuid,L=c[N];L===void 0&&(L={},c[N]=L);let X=L[j];X===void 0&&(X=b.clone(),L[j]=X,S.addEventListener("dispose",E)),b=X}if(b.visible=S.visible,b.wireframe=S.wireframe,M===ws?b.side=S.shadowSide!==null?S.shadowSide:S.side:b.side=S.shadowSide!==null?S.shadowSide:u[S.side],b.alphaMap=S.alphaMap,b.alphaTest=S.alphaTest,b.map=S.map,b.clipShadows=S.clipShadows,b.clippingPlanes=S.clippingPlanes,b.clipIntersection=S.clipIntersection,b.displacementMap=S.displacementMap,b.displacementScale=S.displacementScale,b.displacementBias=S.displacementBias,b.wireframeLinewidth=S.wireframeLinewidth,b.linewidth=S.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let N=n.properties.get(b);N.light=I}return b}function v(_,S,I,M,b){if(_.visible===!1)return;if(_.layers.test(S.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&b===ws)&&(!_.frustumCulled||i.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,_.matrixWorld);let j=t.update(_),L=_.material;if(Array.isArray(L)){let X=j.groups;for(let F=0,T=X.length;F<T;F++){let A=X[F],B=L[A.materialIndex];if(B&&B.visible){let H=x(_,B,M,b);_.onBeforeShadow(n,_,S,I,j,H,A),n.renderBufferDirect(I,null,j,H,_,A),_.onAfterShadow(n,_,S,I,j,H,A)}}}else if(L.visible){let X=x(_,L,M,b);_.onBeforeShadow(n,_,S,I,j,X,null),n.renderBufferDirect(I,null,j,X,_,null),_.onAfterShadow(n,_,S,I,j,X,null)}}let N=_.children;for(let j=0,L=N.length;j<L;j++)v(N[j],S,I,M,b)}function E(_){_.target.removeEventListener("dispose",E);for(let I in c){let M=c[I],b=_.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var zM={[ff]:df,[pf]:xf,[mf]:yf,[Po]:gf,[df]:ff,[xf]:pf,[yf]:mf,[gf]:Po};function HM(n,t){function e(){let st=!1,Bt=new ke,gt=null,St=new ke(0,0,0,0);return{setMask:function(Ft){gt!==Ft&&!st&&(n.colorMask(Ft,Ft,Ft,Ft),gt=Ft)},setLocked:function(Ft){st=Ft},setClear:function(Ft,Nt,re,Le,Xe){Xe===!0&&(Ft*=Le,Nt*=Le,re*=Le),Bt.set(Ft,Nt,re,Le),St.equals(Bt)===!1&&(n.clearColor(Ft,Nt,re,Le),St.copy(Bt))},reset:function(){st=!1,gt=null,St.set(-1,0,0,0)}}}function i(){let st=!1,Bt=!1,gt=null,St=null,Ft=null;return{setReversed:function(Nt){if(Bt!==Nt){let re=t.get("EXT_clip_control");Bt?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT);let Le=Ft;Ft=null,this.setClear(Le)}Bt=Nt},getReversed:function(){return Bt},setTest:function(Nt){Nt?Q(n.DEPTH_TEST):$(n.DEPTH_TEST)},setMask:function(Nt){gt!==Nt&&!st&&(n.depthMask(Nt),gt=Nt)},setFunc:function(Nt){if(Bt&&(Nt=zM[Nt]),St!==Nt){switch(Nt){case ff:n.depthFunc(n.NEVER);break;case df:n.depthFunc(n.ALWAYS);break;case pf:n.depthFunc(n.LESS);break;case Po:n.depthFunc(n.LEQUAL);break;case mf:n.depthFunc(n.EQUAL);break;case gf:n.depthFunc(n.GEQUAL);break;case xf:n.depthFunc(n.GREATER);break;case yf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}St=Nt}},setLocked:function(Nt){st=Nt},setClear:function(Nt){Ft!==Nt&&(Bt&&(Nt=1-Nt),n.clearDepth(Nt),Ft=Nt)},reset:function(){st=!1,gt=null,St=null,Ft=null,Bt=!1}}}function s(){let st=!1,Bt=null,gt=null,St=null,Ft=null,Nt=null,re=null,Le=null,Xe=null;return{setTest:function(Re){st||(Re?Q(n.STENCIL_TEST):$(n.STENCIL_TEST))},setMask:function(Re){Bt!==Re&&!st&&(n.stencilMask(Re),Bt=Re)},setFunc:function(Re,$e,Ke){(gt!==Re||St!==$e||Ft!==Ke)&&(n.stencilFunc(Re,$e,Ke),gt=Re,St=$e,Ft=Ke)},setOp:function(Re,$e,Ke){(Nt!==Re||re!==$e||Le!==Ke)&&(n.stencilOp(Re,$e,Ke),Nt=Re,re=$e,Le=Ke)},setLocked:function(Re){st=Re},setClear:function(Re){Xe!==Re&&(n.clearStencil(Re),Xe=Re)},reset:function(){st=!1,Bt=null,gt=null,St=null,Ft=null,Nt=null,re=null,Le=null,Xe=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,y=!1,m=null,d=null,w=null,x=null,v=null,E=null,_=null,S=new Et(0,0,0),I=0,M=!1,b=null,D=null,N=null,j=null,L=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,T=0,A=n.getParameter(n.VERSION);A.indexOf("WebGL")!==-1?(T=parseFloat(/^WebGL (\d)/.exec(A)[1]),F=T>=1):A.indexOf("OpenGL ES")!==-1&&(T=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),F=T>=2);let B=null,H={},W=n.getParameter(n.SCISSOR_BOX),V=n.getParameter(n.VIEWPORT),K=new ke().fromArray(W),J=new ke().fromArray(V);function k(st,Bt,gt,St){let Ft=new Uint8Array(4),Nt=n.createTexture();n.bindTexture(st,Nt),n.texParameteri(st,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(st,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let re=0;re<gt;re++)st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?n.texImage3D(Bt,0,n.RGBA,1,1,St,0,n.RGBA,n.UNSIGNED_BYTE,Ft):n.texImage2D(Bt+re,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ft);return Nt}let G={};G[n.TEXTURE_2D]=k(n.TEXTURE_2D,n.TEXTURE_2D,1),G[n.TEXTURE_CUBE_MAP]=k(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[n.TEXTURE_2D_ARRAY]=k(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),G[n.TEXTURE_3D]=k(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(n.DEPTH_TEST),o.setFunc(Po),ht(!1),xt(qp),Q(n.CULL_FACE),q(Js);function Q(st){h[st]!==!0&&(n.enable(st),h[st]=!0)}function $(st){h[st]!==!1&&(n.disable(st),h[st]=!1)}function ot(st,Bt){return u[st]!==Bt?(n.bindFramebuffer(st,Bt),u[st]=Bt,st===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Bt),st===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Bt),!0):!1}function yt(st,Bt){let gt=p,St=!1;if(st){gt=f.get(Bt),gt===void 0&&(gt=[],f.set(Bt,gt));let Ft=st.textures;if(gt.length!==Ft.length||gt[0]!==n.COLOR_ATTACHMENT0){for(let Nt=0,re=Ft.length;Nt<re;Nt++)gt[Nt]=n.COLOR_ATTACHMENT0+Nt;gt.length=Ft.length,St=!0}}else gt[0]!==n.BACK&&(gt[0]=n.BACK,St=!0);St&&n.drawBuffers(gt)}function Mt(st){return g!==st?(n.useProgram(st),g=st,!0):!1}let Ct={[Rr]:n.FUNC_ADD,[e2]:n.FUNC_SUBTRACT,[n2]:n.FUNC_REVERSE_SUBTRACT};Ct[i2]=n.MIN,Ct[s2]=n.MAX;let lt={[r2]:n.ZERO,[o2]:n.ONE,[a2]:n.SRC_COLOR,[hf]:n.SRC_ALPHA,[d2]:n.SRC_ALPHA_SATURATE,[u2]:n.DST_COLOR,[c2]:n.DST_ALPHA,[l2]:n.ONE_MINUS_SRC_COLOR,[uf]:n.ONE_MINUS_SRC_ALPHA,[f2]:n.ONE_MINUS_DST_COLOR,[h2]:n.ONE_MINUS_DST_ALPHA,[p2]:n.CONSTANT_COLOR,[m2]:n.ONE_MINUS_CONSTANT_COLOR,[g2]:n.CONSTANT_ALPHA,[x2]:n.ONE_MINUS_CONSTANT_ALPHA};function q(st,Bt,gt,St,Ft,Nt,re,Le,Xe,Re){if(st===Js){y===!0&&($(n.BLEND),y=!1);return}if(y===!1&&(Q(n.BLEND),y=!0),st!==t2){if(st!==m||Re!==M){if((d!==Rr||v!==Rr)&&(n.blendEquation(n.FUNC_ADD),d=Rr,v=Rr),Re)switch(st){case Zs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ts:n.blendFunc(n.ONE,n.ONE);break;case Yp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xp:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",st);break}else switch(st){case Zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ts:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Yp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xp:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",st);break}w=null,x=null,E=null,_=null,S.set(0,0,0),I=0,m=st,M=Re}return}Ft=Ft||Bt,Nt=Nt||gt,re=re||St,(Bt!==d||Ft!==v)&&(n.blendEquationSeparate(Ct[Bt],Ct[Ft]),d=Bt,v=Ft),(gt!==w||St!==x||Nt!==E||re!==_)&&(n.blendFuncSeparate(lt[gt],lt[St],lt[Nt],lt[re]),w=gt,x=St,E=Nt,_=re),(Le.equals(S)===!1||Xe!==I)&&(n.blendColor(Le.r,Le.g,Le.b,Xe),S.copy(Le),I=Xe),m=st,M=!1}function Rt(st,Bt){st.side===Tn?$(n.CULL_FACE):Q(n.CULL_FACE);let gt=st.side===jn;Bt&&(gt=!gt),ht(gt),st.blending===Zs&&st.transparent===!1?q(Js):q(st.blending,st.blendEquation,st.blendSrc,st.blendDst,st.blendEquationAlpha,st.blendSrcAlpha,st.blendDstAlpha,st.blendColor,st.blendAlpha,st.premultipliedAlpha),o.setFunc(st.depthFunc),o.setTest(st.depthTest),o.setMask(st.depthWrite),r.setMask(st.colorWrite);let St=st.stencilWrite;a.setTest(St),St&&(a.setMask(st.stencilWriteMask),a.setFunc(st.stencilFunc,st.stencilRef,st.stencilFuncMask),a.setOp(st.stencilFail,st.stencilZFail,st.stencilZPass)),Dt(st.polygonOffset,st.polygonOffsetFactor,st.polygonOffsetUnits),st.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):$(n.SAMPLE_ALPHA_TO_COVERAGE)}function ht(st){b!==st&&(st?n.frontFace(n.CW):n.frontFace(n.CCW),b=st)}function xt(st){st!==Zy?(Q(n.CULL_FACE),st!==D&&(st===qp?n.cullFace(n.BACK):st===jy?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$(n.CULL_FACE),D=st}function _t(st){st!==N&&(F&&n.lineWidth(st),N=st)}function Dt(st,Bt,gt){st?(Q(n.POLYGON_OFFSET_FILL),(j!==Bt||L!==gt)&&(n.polygonOffset(Bt,gt),j=Bt,L=gt)):$(n.POLYGON_OFFSET_FILL)}function dt(st){st?Q(n.SCISSOR_TEST):$(n.SCISSOR_TEST)}function O(st){st===void 0&&(st=n.TEXTURE0+X-1),B!==st&&(n.activeTexture(st),B=st)}function P(st,Bt,gt){gt===void 0&&(B===null?gt=n.TEXTURE0+X-1:gt=B);let St=H[gt];St===void 0&&(St={type:void 0,texture:void 0},H[gt]=St),(St.type!==st||St.texture!==Bt)&&(B!==gt&&(n.activeTexture(gt),B=gt),n.bindTexture(st,Bt||G[st]),St.type=st,St.texture=Bt)}function et(){let st=H[B];st!==void 0&&st.type!==void 0&&(n.bindTexture(st.type,null),st.type=void 0,st.texture=void 0)}function mt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function wt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function pt(){try{n.texSubImage2D.apply(n,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function nt(){try{n.texSubImage3D.apply(n,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function it(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function At(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function kt(){try{n.texStorage2D.apply(n,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function bt(){try{n.texStorage3D.apply(n,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function Lt(){try{n.texImage2D.apply(n,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function Wt(){try{n.texImage3D.apply(n,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function Zt(st){K.equals(st)===!1&&(n.scissor(st.x,st.y,st.z,st.w),K.copy(st))}function Gt(st){J.equals(st)===!1&&(n.viewport(st.x,st.y,st.z,st.w),J.copy(st))}function ne(st,Bt){let gt=c.get(Bt);gt===void 0&&(gt=new WeakMap,c.set(Bt,gt));let St=gt.get(st);St===void 0&&(St=n.getUniformBlockIndex(Bt,st.name),gt.set(st,St))}function ue(st,Bt){let St=c.get(Bt).get(st);l.get(Bt)!==St&&(n.uniformBlockBinding(Bt,St,st.__bindingPointIndex),l.set(Bt,St))}function De(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},B=null,H={},u={},f=new WeakMap,p=[],g=null,y=!1,m=null,d=null,w=null,x=null,v=null,E=null,_=null,S=new Et(0,0,0),I=0,M=!1,b=null,D=null,N=null,j=null,L=null,K.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:$,bindFramebuffer:ot,drawBuffers:yt,useProgram:Mt,setBlending:q,setMaterial:Rt,setFlipSided:ht,setCullFace:xt,setLineWidth:_t,setPolygonOffset:Dt,setScissorTest:dt,activeTexture:O,bindTexture:P,unbindTexture:et,compressedTexImage2D:mt,compressedTexImage3D:wt,texImage2D:Lt,texImage3D:Wt,updateUBOMapping:ne,uniformBlockBinding:ue,texStorage2D:kt,texStorage3D:bt,texSubImage2D:pt,texSubImage3D:nt,compressedTexSubImage2D:it,compressedTexSubImage3D:At,scissor:Zt,viewport:Gt,reset:De}}function Wm(n,t,e,i){let s=VM(i);switch(e){case ug:return n*t;case dg:return n*t;case pg:return n*t*2;case D0:return n*t/s.components*s.byteLength;case L0:return n*t/s.components*s.byteLength;case mg:return n*t*2/s.components*s.byteLength;case U0:return n*t*2/s.components*s.byteLength;case fg:return n*t*3/s.components*s.byteLength;case ui:return n*t*4/s.components*s.byteLength;case N0:return n*t*4/s.components*s.byteLength;case Ec:case Sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Tc:case Rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _f:case Sf:return Math.max(n,16)*Math.max(t,8)/4;case Mf:case Ef:return Math.max(n,8)*Math.max(t,8)/2;case Tf:case Rf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Cf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case If:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case kf:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Pf:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Df:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Lf:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Uf:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Nf:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Bf:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Of:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ff:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case zf:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Hf:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Vf:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Gf:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Cc:case Wf:case qf:return Math.ceil(n/4)*Math.ceil(t/4)*16;case gg:case Yf:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Xf:case Kf:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function VM(n){switch(n){case _s:case lg:return{byteLength:1,components:1};case Fa:case cg:case Is:return{byteLength:2,components:1};case k0:case P0:return{byteLength:2,components:4};case Dr:case I0:case ji:return{byteLength:4,components:1};case hg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function GM(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qt,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(O,P){return p?new OffscreenCanvas(O,P):Pc("canvas")}function y(O,P,et){let mt=1,wt=dt(O);if((wt.width>et||wt.height>et)&&(mt=et/Math.max(wt.width,wt.height)),mt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let pt=Math.floor(mt*wt.width),nt=Math.floor(mt*wt.height);u===void 0&&(u=g(pt,nt));let it=P?g(pt,nt):u;return it.width=pt,it.height=nt,it.getContext("2d").drawImage(O,0,0,pt,nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+wt.width+"x"+wt.height+") to ("+pt+"x"+nt+")."),it}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+wt.width+"x"+wt.height+")."),O;return O}function m(O){return O.generateMipmaps}function d(O){n.generateMipmap(O)}function w(O){return O.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?n.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(O,P,et,mt,wt=!1){if(O!==null){if(n[O]!==void 0)return n[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let pt=P;if(P===n.RED&&(et===n.FLOAT&&(pt=n.R32F),et===n.HALF_FLOAT&&(pt=n.R16F),et===n.UNSIGNED_BYTE&&(pt=n.R8)),P===n.RED_INTEGER&&(et===n.UNSIGNED_BYTE&&(pt=n.R8UI),et===n.UNSIGNED_SHORT&&(pt=n.R16UI),et===n.UNSIGNED_INT&&(pt=n.R32UI),et===n.BYTE&&(pt=n.R8I),et===n.SHORT&&(pt=n.R16I),et===n.INT&&(pt=n.R32I)),P===n.RG&&(et===n.FLOAT&&(pt=n.RG32F),et===n.HALF_FLOAT&&(pt=n.RG16F),et===n.UNSIGNED_BYTE&&(pt=n.RG8)),P===n.RG_INTEGER&&(et===n.UNSIGNED_BYTE&&(pt=n.RG8UI),et===n.UNSIGNED_SHORT&&(pt=n.RG16UI),et===n.UNSIGNED_INT&&(pt=n.RG32UI),et===n.BYTE&&(pt=n.RG8I),et===n.SHORT&&(pt=n.RG16I),et===n.INT&&(pt=n.RG32I)),P===n.RGB_INTEGER&&(et===n.UNSIGNED_BYTE&&(pt=n.RGB8UI),et===n.UNSIGNED_SHORT&&(pt=n.RGB16UI),et===n.UNSIGNED_INT&&(pt=n.RGB32UI),et===n.BYTE&&(pt=n.RGB8I),et===n.SHORT&&(pt=n.RGB16I),et===n.INT&&(pt=n.RGB32I)),P===n.RGBA_INTEGER&&(et===n.UNSIGNED_BYTE&&(pt=n.RGBA8UI),et===n.UNSIGNED_SHORT&&(pt=n.RGBA16UI),et===n.UNSIGNED_INT&&(pt=n.RGBA32UI),et===n.BYTE&&(pt=n.RGBA8I),et===n.SHORT&&(pt=n.RGBA16I),et===n.INT&&(pt=n.RGBA32I)),P===n.RGB&&et===n.UNSIGNED_INT_5_9_9_9_REV&&(pt=n.RGB9_E5),P===n.RGBA){let nt=wt?Zc:Ee.getTransfer(mt);et===n.FLOAT&&(pt=n.RGBA32F),et===n.HALF_FLOAT&&(pt=n.RGBA16F),et===n.UNSIGNED_BYTE&&(pt=nt===Ue?n.SRGB8_ALPHA8:n.RGBA8),et===n.UNSIGNED_SHORT_4_4_4_4&&(pt=n.RGBA4),et===n.UNSIGNED_SHORT_5_5_5_1&&(pt=n.RGB5_A1)}return(pt===n.R16F||pt===n.R32F||pt===n.RG16F||pt===n.RG32F||pt===n.RGBA16F||pt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function v(O,P){let et;return O?P===null||P===Dr||P===Uo?et=n.DEPTH24_STENCIL8:P===ji?et=n.DEPTH32F_STENCIL8:P===Fa&&(et=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Dr||P===Uo?et=n.DEPTH_COMPONENT24:P===ji?et=n.DEPTH_COMPONENT32F:P===Fa&&(et=n.DEPTH_COMPONENT16),et}function E(O,P){return m(O)===!0||O.isFramebufferTexture&&O.minFilter!==Be&&O.minFilter!==hi?Math.log2(Math.max(P.width,P.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?P.mipmaps.length:1}function _(O){let P=O.target;P.removeEventListener("dispose",_),I(P),P.isVideoTexture&&h.delete(P)}function S(O){let P=O.target;P.removeEventListener("dispose",S),b(P)}function I(O){let P=i.get(O);if(P.__webglInit===void 0)return;let et=O.source,mt=f.get(et);if(mt){let wt=mt[P.__cacheKey];wt.usedTimes--,wt.usedTimes===0&&M(O),Object.keys(mt).length===0&&f.delete(et)}i.remove(O)}function M(O){let P=i.get(O);n.deleteTexture(P.__webglTexture);let et=O.source,mt=f.get(et);delete mt[P.__cacheKey],o.memory.textures--}function b(O){let P=i.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),i.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(P.__webglFramebuffer[mt]))for(let wt=0;wt<P.__webglFramebuffer[mt].length;wt++)n.deleteFramebuffer(P.__webglFramebuffer[mt][wt]);else n.deleteFramebuffer(P.__webglFramebuffer[mt]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[mt])}else{if(Array.isArray(P.__webglFramebuffer))for(let mt=0;mt<P.__webglFramebuffer.length;mt++)n.deleteFramebuffer(P.__webglFramebuffer[mt]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let mt=0;mt<P.__webglColorRenderbuffer.length;mt++)P.__webglColorRenderbuffer[mt]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[mt]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let et=O.textures;for(let mt=0,wt=et.length;mt<wt;mt++){let pt=i.get(et[mt]);pt.__webglTexture&&(n.deleteTexture(pt.__webglTexture),o.memory.textures--),i.remove(et[mt])}i.remove(O)}let D=0;function N(){D=0}function j(){let O=D;return O>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+s.maxTextures),D+=1,O}function L(O){let P=[];return P.push(O.wrapS),P.push(O.wrapT),P.push(O.wrapR||0),P.push(O.magFilter),P.push(O.minFilter),P.push(O.anisotropy),P.push(O.internalFormat),P.push(O.format),P.push(O.type),P.push(O.generateMipmaps),P.push(O.premultiplyAlpha),P.push(O.flipY),P.push(O.unpackAlignment),P.push(O.colorSpace),P.join()}function X(O,P){let et=i.get(O);if(O.isVideoTexture&&_t(O),O.isRenderTargetTexture===!1&&O.version>0&&et.__version!==O.version){let mt=O.image;if(mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(et,O,P);return}}e.bindTexture(n.TEXTURE_2D,et.__webglTexture,n.TEXTURE0+P)}function F(O,P){let et=i.get(O);if(O.version>0&&et.__version!==O.version){J(et,O,P);return}e.bindTexture(n.TEXTURE_2D_ARRAY,et.__webglTexture,n.TEXTURE0+P)}function T(O,P){let et=i.get(O);if(O.version>0&&et.__version!==O.version){J(et,O,P);return}e.bindTexture(n.TEXTURE_3D,et.__webglTexture,n.TEXTURE0+P)}function A(O,P){let et=i.get(O);if(O.version>0&&et.__version!==O.version){k(et,O,P);return}e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture,n.TEXTURE0+P)}let B={[wf]:n.REPEAT,[kr]:n.CLAMP_TO_EDGE,[bf]:n.MIRRORED_REPEAT},H={[Be]:n.NEAREST,[T2]:n.NEAREST_MIPMAP_NEAREST,[jl]:n.NEAREST_MIPMAP_LINEAR,[hi]:n.LINEAR,[Pu]:n.LINEAR_MIPMAP_NEAREST,[Pr]:n.LINEAR_MIPMAP_LINEAR},W={[k2]:n.NEVER,[B2]:n.ALWAYS,[P2]:n.LESS,[yg]:n.LEQUAL,[D2]:n.EQUAL,[N2]:n.GEQUAL,[L2]:n.GREATER,[U2]:n.NOTEQUAL};function V(O,P){if(P.type===ji&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===hi||P.magFilter===Pu||P.magFilter===jl||P.magFilter===Pr||P.minFilter===hi||P.minFilter===Pu||P.minFilter===jl||P.minFilter===Pr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(O,n.TEXTURE_WRAP_S,B[P.wrapS]),n.texParameteri(O,n.TEXTURE_WRAP_T,B[P.wrapT]),(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)&&n.texParameteri(O,n.TEXTURE_WRAP_R,B[P.wrapR]),n.texParameteri(O,n.TEXTURE_MAG_FILTER,H[P.magFilter]),n.texParameteri(O,n.TEXTURE_MIN_FILTER,H[P.minFilter]),P.compareFunction&&(n.texParameteri(O,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(O,n.TEXTURE_COMPARE_FUNC,W[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Be||P.minFilter!==jl&&P.minFilter!==Pr||P.type===ji&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");n.texParameterf(O,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function K(O,P){let et=!1;O.__webglInit===void 0&&(O.__webglInit=!0,P.addEventListener("dispose",_));let mt=P.source,wt=f.get(mt);wt===void 0&&(wt={},f.set(mt,wt));let pt=L(P);if(pt!==O.__cacheKey){wt[pt]===void 0&&(wt[pt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,et=!0),wt[pt].usedTimes++;let nt=wt[O.__cacheKey];nt!==void 0&&(wt[O.__cacheKey].usedTimes--,nt.usedTimes===0&&M(P)),O.__cacheKey=pt,O.__webglTexture=wt[pt].texture}return et}function J(O,P,et){let mt=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(mt=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(mt=n.TEXTURE_3D);let wt=K(O,P),pt=P.source;e.bindTexture(mt,O.__webglTexture,n.TEXTURE0+et);let nt=i.get(pt);if(pt.version!==nt.__version||wt===!0){e.activeTexture(n.TEXTURE0+et);let it=Ee.getPrimaries(Ee.workingColorSpace),At=P.colorSpace===Qs?null:Ee.getPrimaries(P.colorSpace),kt=P.colorSpace===Qs||it===At?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let bt=y(P.image,!1,s.maxTextureSize);bt=Dt(P,bt);let Lt=r.convert(P.format,P.colorSpace),Wt=r.convert(P.type),Zt=x(P.internalFormat,Lt,Wt,P.colorSpace,P.isVideoTexture);V(mt,P);let Gt,ne=P.mipmaps,ue=P.isVideoTexture!==!0,De=nt.__version===void 0||wt===!0,st=pt.dataReady,Bt=E(P,bt);if(P.isDepthTexture)Zt=v(P.format===No,P.type),De&&(ue?e.texStorage2D(n.TEXTURE_2D,1,Zt,bt.width,bt.height):e.texImage2D(n.TEXTURE_2D,0,Zt,bt.width,bt.height,0,Lt,Wt,null));else if(P.isDataTexture)if(ne.length>0){ue&&De&&e.texStorage2D(n.TEXTURE_2D,Bt,Zt,ne[0].width,ne[0].height);for(let gt=0,St=ne.length;gt<St;gt++)Gt=ne[gt],ue?st&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,Gt.width,Gt.height,Lt,Wt,Gt.data):e.texImage2D(n.TEXTURE_2D,gt,Zt,Gt.width,Gt.height,0,Lt,Wt,Gt.data);P.generateMipmaps=!1}else ue?(De&&e.texStorage2D(n.TEXTURE_2D,Bt,Zt,bt.width,bt.height),st&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,bt.width,bt.height,Lt,Wt,bt.data)):e.texImage2D(n.TEXTURE_2D,0,Zt,bt.width,bt.height,0,Lt,Wt,bt.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){ue&&De&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Bt,Zt,ne[0].width,ne[0].height,bt.depth);for(let gt=0,St=ne.length;gt<St;gt++)if(Gt=ne[gt],P.format!==ui)if(Lt!==null)if(ue){if(st)if(P.layerUpdates.size>0){let Ft=Wm(Gt.width,Gt.height,P.format,P.type);for(let Nt of P.layerUpdates){let re=Gt.data.subarray(Nt*Ft/Gt.data.BYTES_PER_ELEMENT,(Nt+1)*Ft/Gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,Nt,Gt.width,Gt.height,1,Lt,re)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,0,Gt.width,Gt.height,bt.depth,Lt,Gt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,gt,Zt,Gt.width,Gt.height,bt.depth,0,Gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?st&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,0,Gt.width,Gt.height,bt.depth,Lt,Wt,Gt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,gt,Zt,Gt.width,Gt.height,bt.depth,0,Lt,Wt,Gt.data)}else{ue&&De&&e.texStorage2D(n.TEXTURE_2D,Bt,Zt,ne[0].width,ne[0].height);for(let gt=0,St=ne.length;gt<St;gt++)Gt=ne[gt],P.format!==ui?Lt!==null?ue?st&&e.compressedTexSubImage2D(n.TEXTURE_2D,gt,0,0,Gt.width,Gt.height,Lt,Gt.data):e.compressedTexImage2D(n.TEXTURE_2D,gt,Zt,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?st&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,Gt.width,Gt.height,Lt,Wt,Gt.data):e.texImage2D(n.TEXTURE_2D,gt,Zt,Gt.width,Gt.height,0,Lt,Wt,Gt.data)}else if(P.isDataArrayTexture)if(ue){if(De&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Bt,Zt,bt.width,bt.height,bt.depth),st)if(P.layerUpdates.size>0){let gt=Wm(bt.width,bt.height,P.format,P.type);for(let St of P.layerUpdates){let Ft=bt.data.subarray(St*gt/bt.data.BYTES_PER_ELEMENT,(St+1)*gt/bt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,St,bt.width,bt.height,1,Lt,Wt,Ft)}P.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,Lt,Wt,bt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Zt,bt.width,bt.height,bt.depth,0,Lt,Wt,bt.data);else if(P.isData3DTexture)ue?(De&&e.texStorage3D(n.TEXTURE_3D,Bt,Zt,bt.width,bt.height,bt.depth),st&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,Lt,Wt,bt.data)):e.texImage3D(n.TEXTURE_3D,0,Zt,bt.width,bt.height,bt.depth,0,Lt,Wt,bt.data);else if(P.isFramebufferTexture){if(De)if(ue)e.texStorage2D(n.TEXTURE_2D,Bt,Zt,bt.width,bt.height);else{let gt=bt.width,St=bt.height;for(let Ft=0;Ft<Bt;Ft++)e.texImage2D(n.TEXTURE_2D,Ft,Zt,gt,St,0,Lt,Wt,null),gt>>=1,St>>=1}}else if(ne.length>0){if(ue&&De){let gt=dt(ne[0]);e.texStorage2D(n.TEXTURE_2D,Bt,Zt,gt.width,gt.height)}for(let gt=0,St=ne.length;gt<St;gt++)Gt=ne[gt],ue?st&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,Lt,Wt,Gt):e.texImage2D(n.TEXTURE_2D,gt,Zt,Lt,Wt,Gt);P.generateMipmaps=!1}else if(ue){if(De){let gt=dt(bt);e.texStorage2D(n.TEXTURE_2D,Bt,Zt,gt.width,gt.height)}st&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Lt,Wt,bt)}else e.texImage2D(n.TEXTURE_2D,0,Zt,Lt,Wt,bt);m(P)&&d(mt),nt.__version=pt.version,P.onUpdate&&P.onUpdate(P)}O.__version=P.version}function k(O,P,et){if(P.image.length!==6)return;let mt=K(O,P),wt=P.source;e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+et);let pt=i.get(wt);if(wt.version!==pt.__version||mt===!0){e.activeTexture(n.TEXTURE0+et);let nt=Ee.getPrimaries(Ee.workingColorSpace),it=P.colorSpace===Qs?null:Ee.getPrimaries(P.colorSpace),At=P.colorSpace===Qs||nt===it?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let kt=P.isCompressedTexture||P.image[0].isCompressedTexture,bt=P.image[0]&&P.image[0].isDataTexture,Lt=[];for(let St=0;St<6;St++)!kt&&!bt?Lt[St]=y(P.image[St],!0,s.maxCubemapSize):Lt[St]=bt?P.image[St].image:P.image[St],Lt[St]=Dt(P,Lt[St]);let Wt=Lt[0],Zt=r.convert(P.format,P.colorSpace),Gt=r.convert(P.type),ne=x(P.internalFormat,Zt,Gt,P.colorSpace),ue=P.isVideoTexture!==!0,De=pt.__version===void 0||mt===!0,st=wt.dataReady,Bt=E(P,Wt);V(n.TEXTURE_CUBE_MAP,P);let gt;if(kt){ue&&De&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Bt,ne,Wt.width,Wt.height);for(let St=0;St<6;St++){gt=Lt[St].mipmaps;for(let Ft=0;Ft<gt.length;Ft++){let Nt=gt[Ft];P.format!==ui?Zt!==null?ue?st&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ft,0,0,Nt.width,Nt.height,Zt,Nt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ft,ne,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ft,0,0,Nt.width,Nt.height,Zt,Gt,Nt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ft,ne,Nt.width,Nt.height,0,Zt,Gt,Nt.data)}}}else{if(gt=P.mipmaps,ue&&De){gt.length>0&&Bt++;let St=dt(Lt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Bt,ne,St.width,St.height)}for(let St=0;St<6;St++)if(bt){ue?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Lt[St].width,Lt[St].height,Zt,Gt,Lt[St].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ne,Lt[St].width,Lt[St].height,0,Zt,Gt,Lt[St].data);for(let Ft=0;Ft<gt.length;Ft++){let re=gt[Ft].image[St].image;ue?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ft+1,0,0,re.width,re.height,Zt,Gt,re.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ft+1,ne,re.width,re.height,0,Zt,Gt,re.data)}}else{ue?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Zt,Gt,Lt[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ne,Zt,Gt,Lt[St]);for(let Ft=0;Ft<gt.length;Ft++){let Nt=gt[Ft];ue?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ft+1,0,0,Zt,Gt,Nt.image[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ft+1,ne,Zt,Gt,Nt.image[St])}}}m(P)&&d(n.TEXTURE_CUBE_MAP),pt.__version=wt.version,P.onUpdate&&P.onUpdate(P)}O.__version=P.version}function G(O,P,et,mt,wt,pt){let nt=r.convert(et.format,et.colorSpace),it=r.convert(et.type),At=x(et.internalFormat,nt,it,et.colorSpace),kt=i.get(P),bt=i.get(et);if(bt.__renderTarget=P,!kt.__hasExternalTextures){let Lt=Math.max(1,P.width>>pt),Wt=Math.max(1,P.height>>pt);wt===n.TEXTURE_3D||wt===n.TEXTURE_2D_ARRAY?e.texImage3D(wt,pt,At,Lt,Wt,P.depth,0,nt,it,null):e.texImage2D(wt,pt,At,Lt,Wt,0,nt,it,null)}e.bindFramebuffer(n.FRAMEBUFFER,O),xt(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,wt,bt.__webglTexture,0,ht(P)):(wt===n.TEXTURE_2D||wt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&wt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,mt,wt,bt.__webglTexture,pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Q(O,P,et){if(n.bindRenderbuffer(n.RENDERBUFFER,O),P.depthBuffer){let mt=P.depthTexture,wt=mt&&mt.isDepthTexture?mt.type:null,pt=v(P.stencilBuffer,wt),nt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=ht(P);xt(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,it,pt,P.width,P.height):et?n.renderbufferStorageMultisample(n.RENDERBUFFER,it,pt,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,pt,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,O)}else{let mt=P.textures;for(let wt=0;wt<mt.length;wt++){let pt=mt[wt],nt=r.convert(pt.format,pt.colorSpace),it=r.convert(pt.type),At=x(pt.internalFormat,nt,it,pt.colorSpace),kt=ht(P);et&&xt(P)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,kt,At,P.width,P.height):xt(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,kt,At,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,At,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $(O,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,O),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let mt=i.get(P.depthTexture);mt.__renderTarget=P,(!mt.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),X(P.depthTexture,0);let wt=mt.__webglTexture,pt=ht(P);if(P.depthTexture.format===Co)xt(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,wt,0,pt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,wt,0);else if(P.depthTexture.format===No)xt(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,wt,0,pt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,wt,0);else throw new Error("Unknown depthTexture format")}function ot(O){let P=i.get(O),et=O.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==O.depthTexture){let mt=O.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),mt){let wt=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,mt.removeEventListener("dispose",wt)};mt.addEventListener("dispose",wt),P.__depthDisposeCallback=wt}P.__boundDepthTexture=mt}if(O.depthTexture&&!P.__autoAllocateDepthBuffer){if(et)throw new Error("target.depthTexture not supported in Cube render targets");$(P.__webglFramebuffer,O)}else if(et){P.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[mt]),P.__webglDepthbuffer[mt]===void 0)P.__webglDepthbuffer[mt]=n.createRenderbuffer(),Q(P.__webglDepthbuffer[mt],O,!1);else{let wt=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=P.__webglDepthbuffer[mt];n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,pt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),Q(P.__webglDepthbuffer,O,!1);else{let mt=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,wt),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,wt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function yt(O,P,et){let mt=i.get(O);P!==void 0&&G(mt.__webglFramebuffer,O,O.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),et!==void 0&&ot(O)}function Mt(O){let P=O.texture,et=i.get(O),mt=i.get(P);O.addEventListener("dispose",S);let wt=O.textures,pt=O.isWebGLCubeRenderTarget===!0,nt=wt.length>1;if(nt||(mt.__webglTexture===void 0&&(mt.__webglTexture=n.createTexture()),mt.__version=P.version,o.memory.textures++),pt){et.__webglFramebuffer=[];for(let it=0;it<6;it++)if(P.mipmaps&&P.mipmaps.length>0){et.__webglFramebuffer[it]=[];for(let At=0;At<P.mipmaps.length;At++)et.__webglFramebuffer[it][At]=n.createFramebuffer()}else et.__webglFramebuffer[it]=n.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){et.__webglFramebuffer=[];for(let it=0;it<P.mipmaps.length;it++)et.__webglFramebuffer[it]=n.createFramebuffer()}else et.__webglFramebuffer=n.createFramebuffer();if(nt)for(let it=0,At=wt.length;it<At;it++){let kt=i.get(wt[it]);kt.__webglTexture===void 0&&(kt.__webglTexture=n.createTexture(),o.memory.textures++)}if(O.samples>0&&xt(O)===!1){et.__webglMultisampledFramebuffer=n.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let it=0;it<wt.length;it++){let At=wt[it];et.__webglColorRenderbuffer[it]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,et.__webglColorRenderbuffer[it]);let kt=r.convert(At.format,At.colorSpace),bt=r.convert(At.type),Lt=x(At.internalFormat,kt,bt,At.colorSpace,O.isXRRenderTarget===!0),Wt=ht(O);n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt,Lt,O.width,O.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.RENDERBUFFER,et.__webglColorRenderbuffer[it])}n.bindRenderbuffer(n.RENDERBUFFER,null),O.depthBuffer&&(et.__webglDepthRenderbuffer=n.createRenderbuffer(),Q(et.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pt){e.bindTexture(n.TEXTURE_CUBE_MAP,mt.__webglTexture),V(n.TEXTURE_CUBE_MAP,P);for(let it=0;it<6;it++)if(P.mipmaps&&P.mipmaps.length>0)for(let At=0;At<P.mipmaps.length;At++)G(et.__webglFramebuffer[it][At],O,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,At);else G(et.__webglFramebuffer[it],O,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);m(P)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(nt){for(let it=0,At=wt.length;it<At;it++){let kt=wt[it],bt=i.get(kt);e.bindTexture(n.TEXTURE_2D,bt.__webglTexture),V(n.TEXTURE_2D,kt),G(et.__webglFramebuffer,O,kt,n.COLOR_ATTACHMENT0+it,n.TEXTURE_2D,0),m(kt)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let it=n.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(it=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(it,mt.__webglTexture),V(it,P),P.mipmaps&&P.mipmaps.length>0)for(let At=0;At<P.mipmaps.length;At++)G(et.__webglFramebuffer[At],O,P,n.COLOR_ATTACHMENT0,it,At);else G(et.__webglFramebuffer,O,P,n.COLOR_ATTACHMENT0,it,0);m(P)&&d(it),e.unbindTexture()}O.depthBuffer&&ot(O)}function Ct(O){let P=O.textures;for(let et=0,mt=P.length;et<mt;et++){let wt=P[et];if(m(wt)){let pt=w(O),nt=i.get(wt).__webglTexture;e.bindTexture(pt,nt),d(pt),e.unbindTexture()}}}let lt=[],q=[];function Rt(O){if(O.samples>0){if(xt(O)===!1){let P=O.textures,et=O.width,mt=O.height,wt=n.COLOR_BUFFER_BIT,pt=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=i.get(O),it=P.length>1;if(it)for(let At=0;At<P.length;At++)e.bindFramebuffer(n.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,nt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,nt.__webglFramebuffer);for(let At=0;At<P.length;At++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(wt|=n.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(wt|=n.STENCIL_BUFFER_BIT)),it){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,nt.__webglColorRenderbuffer[At]);let kt=i.get(P[At]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,kt,0)}n.blitFramebuffer(0,0,et,mt,0,0,et,mt,wt,n.NEAREST),l===!0&&(lt.length=0,q.length=0,lt.push(n.COLOR_ATTACHMENT0+At),O.depthBuffer&&O.resolveDepthBuffer===!1&&(lt.push(pt),q.push(pt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,q)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,lt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),it)for(let At=0;At<P.length;At++){e.bindFramebuffer(n.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,nt.__webglColorRenderbuffer[At]);let kt=i.get(P[At]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,kt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,nt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&l){let P=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function ht(O){return Math.min(s.maxSamples,O.samples)}function xt(O){let P=i.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function _t(O){let P=o.render.frame;h.get(O)!==P&&(h.set(O,P),O.update())}function Dt(O,P){let et=O.colorSpace,mt=O.format,wt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||et!==qo&&et!==Qs&&(Ee.getTransfer(et)===Ue?(mt!==ui||wt!==_s)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",et)),P}function dt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=N,this.setTexture2D=X,this.setTexture2DArray=F,this.setTexture3D=T,this.setTextureCube=A,this.rebindTextures=yt,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=Ct,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=G,this.useMultisampledRTT=xt}function WM(n,t){function e(i,s=Qs){let r,o=Ee.getTransfer(s);if(i===_s)return n.UNSIGNED_BYTE;if(i===k0)return n.UNSIGNED_SHORT_4_4_4_4;if(i===P0)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hg)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===lg)return n.BYTE;if(i===cg)return n.SHORT;if(i===Fa)return n.UNSIGNED_SHORT;if(i===I0)return n.INT;if(i===Dr)return n.UNSIGNED_INT;if(i===ji)return n.FLOAT;if(i===Is)return n.HALF_FLOAT;if(i===ug)return n.ALPHA;if(i===fg)return n.RGB;if(i===ui)return n.RGBA;if(i===dg)return n.LUMINANCE;if(i===pg)return n.LUMINANCE_ALPHA;if(i===Co)return n.DEPTH_COMPONENT;if(i===No)return n.DEPTH_STENCIL;if(i===D0)return n.RED;if(i===L0)return n.RED_INTEGER;if(i===mg)return n.RG;if(i===U0)return n.RG_INTEGER;if(i===N0)return n.RGBA_INTEGER;if(i===Ec||i===Sc||i===Tc||i===Rc)if(o===Ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ec)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Rc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ec)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Sc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Tc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Rc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mf||i===_f||i===Ef||i===Sf)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Mf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_f)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ef)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Tf||i===Rf||i===Cf)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Tf||i===Rf)return o===Ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Cf)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===If||i===kf||i===Pf||i===Df||i===Lf||i===Uf||i===Nf||i===Bf||i===Of||i===Ff||i===zf||i===Hf||i===Vf||i===Gf)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===If)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===kf)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pf)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Df)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lf)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Uf)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nf)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bf)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Of)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ff)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zf)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hf)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vf)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gf)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Cc||i===Wf||i===qf)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Cc)return o===Ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===qf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gg||i===Yf||i===Xf||i===Kf)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Cc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Yf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xf)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Kf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Uo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var c0=class extends Zn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ae=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},qM={type:"move"},Oa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new tt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new tt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new tt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new tt),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),d=this._getHandJoint(c,y);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qM)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ae;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},YM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,XM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,h0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new vn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new $n({vertexShader:YM,fragmentShader:XM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pe(new Wn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},u0=class extends js{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,y=new h0,m=e.getContextAttributes(),d=null,w=null,x=[],v=[],E=new Qt,_=null,S=new Zn;S.viewport=new ke;let I=new Zn;I.viewport=new ke;let M=[S,I],b=new c0,D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let k=x[J];return k===void 0&&(k=new Oa,x[J]=k),k.getTargetRaySpace()},this.getControllerGrip=function(J){let k=x[J];return k===void 0&&(k=new Oa,x[J]=k),k.getGripSpace()},this.getHand=function(J){let k=x[J];return k===void 0&&(k=new Oa,x[J]=k),k.getHandSpace()};function j(J){let k=v.indexOf(J.inputSource);if(k===-1)return;let G=x[k];G!==void 0&&(G.update(J.inputSource,J.frame,c||o),G.dispatchEvent({type:J.type,data:J.inputSource}))}function L(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",X);for(let J=0;J<x.length;J++){let k=v[J];k!==null&&(v[J]=null,x[J].disconnect(k))}D=null,N=null,y.reset(),t.setRenderTarget(d),p=null,f=null,u=null,s=null,w=null,K.stop(),i.isPresenting=!1,t.setPixelRatio(_),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",L),s.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0){let k={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,k),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Rn(p.framebufferWidth,p.framebufferHeight,{format:ui,type:_s,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let k=null,G=null,Q=null;m.depth&&(Q=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,k=m.stencil?No:Co,G=m.stencil?Uo:Dr);let $={colorFormat:e.RGBA8,depthFormat:Q,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer($),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new Rn(f.textureWidth,f.textureHeight,{format:ui,type:_s,depthTexture:new Fo(f.textureWidth,f.textureHeight,G,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),K.setContext(s),K.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function X(J){for(let k=0;k<J.removed.length;k++){let G=J.removed[k],Q=v.indexOf(G);Q>=0&&(v[Q]=null,x[Q].disconnect(G))}for(let k=0;k<J.added.length;k++){let G=J.added[k],Q=v.indexOf(G);if(Q===-1){for(let ot=0;ot<x.length;ot++)if(ot>=v.length){v.push(G),Q=ot;break}else if(v[ot]===null){v[ot]=G,Q=ot;break}if(Q===-1)break}let $=x[Q];$&&$.connect(G)}}let F=new tt,T=new tt;function A(J,k,G){F.setFromMatrixPosition(k.matrixWorld),T.setFromMatrixPosition(G.matrixWorld);let Q=F.distanceTo(T),$=k.projectionMatrix.elements,ot=G.projectionMatrix.elements,yt=$[14]/($[10]-1),Mt=$[14]/($[10]+1),Ct=($[9]+1)/$[5],lt=($[9]-1)/$[5],q=($[8]-1)/$[0],Rt=(ot[8]+1)/ot[0],ht=yt*q,xt=yt*Rt,_t=Q/(-q+Rt),Dt=_t*-q;if(k.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Dt),J.translateZ(_t),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),$[10]===-1)J.projectionMatrix.copy(k.projectionMatrix),J.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{let dt=yt+_t,O=Mt+_t,P=ht-Dt,et=xt+(Q-Dt),mt=Ct*Mt/O*dt,wt=lt*Mt/O*dt;J.projectionMatrix.makePerspective(P,et,mt,wt,dt,O),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function B(J,k){k===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(k.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let k=J.near,G=J.far;y.texture!==null&&(y.depthNear>0&&(k=y.depthNear),y.depthFar>0&&(G=y.depthFar)),b.near=I.near=S.near=k,b.far=I.far=S.far=G,(D!==b.near||N!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),D=b.near,N=b.far),S.layers.mask=J.layers.mask|2,I.layers.mask=J.layers.mask|4,b.layers.mask=S.layers.mask|I.layers.mask;let Q=J.parent,$=b.cameras;B(b,Q);for(let ot=0;ot<$.length;ot++)B($[ot],Q);$.length===2?A(b,S,I):b.projectionMatrix.copy(S.projectionMatrix),H(J,b,Q)};function H(J,k,G){G===null?J.matrix.copy(k.matrixWorld):(J.matrix.copy(G.matrixWorld),J.matrix.invert(),J.matrix.multiply(k.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(k.projectionMatrix),J.projectionMatrixInverse.copy(k.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=za*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(b)};let W=null;function V(J,k){if(h=k.getViewerPose(c||o),g=k,h!==null){let G=h.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let Q=!1;G.length!==b.cameras.length&&(b.cameras.length=0,Q=!0);for(let ot=0;ot<G.length;ot++){let yt=G[ot],Mt=null;if(p!==null)Mt=p.getViewport(yt);else{let lt=u.getViewSubImage(f,yt);Mt=lt.viewport,ot===0&&(t.setRenderTargetTextures(w,lt.colorTexture,f.ignoreDepthValues?void 0:lt.depthStencilTexture),t.setRenderTarget(w))}let Ct=M[ot];Ct===void 0&&(Ct=new Zn,Ct.layers.enable(ot),Ct.viewport=new ke,M[ot]=Ct),Ct.matrix.fromArray(yt.transform.matrix),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.projectionMatrix.fromArray(yt.projectionMatrix),Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert(),Ct.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),ot===0&&(b.matrix.copy(Ct.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Q===!0&&b.cameras.push(Ct)}let $=s.enabledFeatures;if($&&$.includes("depth-sensing")){let ot=u.getDepthInformation(G[0]);ot&&ot.isValid&&ot.texture&&y.init(t,ot,s.renderState)}}for(let G=0;G<x.length;G++){let Q=v[G],$=x[G];Q!==null&&$!==void 0&&$.update(Q,k,c||o)}W&&W(J,k),k.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:k}),g=null}let K=new bg;K.setAnimationLoop(V),this.setAnimationLoop=function(J){W=J},this.dispose=function(){}}},Sr=new Ts,KM=new Se;function QM(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,wg(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,w,x,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),y(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,w,x):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===jn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===jn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let w=t.get(d),x=w.envMap,v=w.envMapRotation;x&&(m.envMap.value=x,Sr.copy(v),Sr.x*=-1,Sr.y*=-1,Sr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Sr.y*=-1,Sr.z*=-1),m.envMapRotation.value.setFromMatrix4(KM.makeRotationFromEuler(Sr)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,w,x){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*w,m.scale.value=x*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,w){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===jn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function y(m,d){let w=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function JM(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,x){let v=x.program;i.uniformBlockBinding(w,v)}function c(w,x){let v=s[w.id];v===void 0&&(g(w),v=h(w),s[w.id]=v,w.addEventListener("dispose",m));let E=x.program;i.updateUBOMapping(w,E);let _=t.render.frame;r[w.id]!==_&&(f(w),r[w.id]=_)}function h(w){let x=u();w.__bindingPointIndex=x;let v=n.createBuffer(),E=w.__size,_=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,E,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,v),v}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let x=s[w.id],v=w.uniforms,E=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let _=0,S=v.length;_<S;_++){let I=Array.isArray(v[_])?v[_]:[v[_]];for(let M=0,b=I.length;M<b;M++){let D=I[M];if(p(D,_,M,E)===!0){let N=D.__offset,j=Array.isArray(D.value)?D.value:[D.value],L=0;for(let X=0;X<j.length;X++){let F=j[X],T=y(F);typeof F=="number"||typeof F=="boolean"?(D.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,N+L,D.__data)):F.isMatrix3?(D.__data[0]=F.elements[0],D.__data[1]=F.elements[1],D.__data[2]=F.elements[2],D.__data[3]=0,D.__data[4]=F.elements[3],D.__data[5]=F.elements[4],D.__data[6]=F.elements[5],D.__data[7]=0,D.__data[8]=F.elements[6],D.__data[9]=F.elements[7],D.__data[10]=F.elements[8],D.__data[11]=0):(F.toArray(D.__data,L),L+=T.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(w,x,v,E){let _=w.value,S=x+"_"+v;if(E[S]===void 0)return typeof _=="number"||typeof _=="boolean"?E[S]=_:E[S]=_.clone(),!0;{let I=E[S];if(typeof _=="number"||typeof _=="boolean"){if(I!==_)return E[S]=_,!0}else if(I.equals(_)===!1)return I.copy(_),!0}return!1}function g(w){let x=w.uniforms,v=0,E=16;for(let S=0,I=x.length;S<I;S++){let M=Array.isArray(x[S])?x[S]:[x[S]];for(let b=0,D=M.length;b<D;b++){let N=M[b],j=Array.isArray(N.value)?N.value:[N.value];for(let L=0,X=j.length;L<X;L++){let F=j[L],T=y(F),A=v%E,B=A%T.boundary,H=A+B;v+=B,H!==0&&E-H<T.storage&&(v+=E-H),N.__data=new Float32Array(T.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=T.storage}}}let _=v%E;return _>0&&(v+=E-_),w.__size=v,w.__cache={},this}function y(w){let x={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(x.boundary=4,x.storage=4):w.isVector2?(x.boundary=8,x.storage=8):w.isVector3||w.isColor?(x.boundary=16,x.storage=12):w.isVector4?(x.boundary=16,x.storage=16):w.isMatrix3?(x.boundary=48,x.storage=48):w.isMatrix4?(x.boundary=64,x.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),x}function m(w){let x=w.target;x.removeEventListener("dispose",m);let v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function d(){for(let w in s)n.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Hc=class{constructor(t={}){let{canvas:e=tA(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,d=null,w=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Sn,this.toneMapping=$i,this.toneMappingExposure=1;let v=this,E=!1,_=0,S=0,I=null,M=-1,b=null,D=new ke,N=new ke,j=null,L=new Et(0),X=0,F=e.width,T=e.height,A=1,B=null,H=null,W=new ke(0,0,F,T),V=new ke(0,0,F,T),K=!1,J=new Va,k=!1,G=!1,Q=new Se,$=new Se,ot=new tt,yt=new ke,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ct=!1;function lt(){return I===null?A:1}let q=i;function Rt(U,R){return e.getContext(U,R)}try{let U={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),q===null){let R="webgl2";if(q=Rt(R,U),q===null)throw Rt(R)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let ht,xt,_t,Dt,dt,O,P,et,mt,wt,pt,nt,it,At,kt,bt,Lt,Wt,Zt,Gt,ne,ue,De,st;function Bt(){ht=new fb(q),ht.init(),ue=new WM(q,ht),xt=new ob(q,ht,t,ue),_t=new HM(q,ht),xt.reverseDepthBuffer&&f&&_t.buffers.depth.setReversed(!0),Dt=new mb(q),dt=new RM,O=new GM(q,ht,_t,dt,xt,ue,Dt),P=new lb(v),et=new ub(v),mt=new bA(q),De=new sb(q,mt),wt=new db(q,mt,Dt,De),pt=new xb(q,wt,mt,Dt),Zt=new gb(q,xt,O),bt=new ab(dt),nt=new TM(v,P,et,ht,xt,De,bt),it=new QM(v,dt),At=new IM,kt=new NM(ht),Wt=new ib(v,P,et,_t,pt,p,l),Lt=new FM(v,pt,xt),st=new JM(q,Dt,xt,_t),Gt=new rb(q,ht,Dt),ne=new pb(q,ht,Dt),Dt.programs=nt.programs,v.capabilities=xt,v.extensions=ht,v.properties=dt,v.renderLists=At,v.shadowMap=Lt,v.state=_t,v.info=Dt}Bt();let gt=new u0(v,q);this.xr=gt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let U=ht.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=ht.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return A},this.setPixelRatio=function(U){U!==void 0&&(A=U,this.setSize(F,T,!1))},this.getSize=function(U){return U.set(F,T)},this.setSize=function(U,R,z=!0){if(gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=U,T=R,e.width=Math.floor(U*A),e.height=Math.floor(R*A),z===!0&&(e.style.width=U+"px",e.style.height=R+"px"),this.setViewport(0,0,U,R)},this.getDrawingBufferSize=function(U){return U.set(F*A,T*A).floor()},this.setDrawingBufferSize=function(U,R,z){F=U,T=R,A=z,e.width=Math.floor(U*z),e.height=Math.floor(R*z),this.setViewport(0,0,U,R)},this.getCurrentViewport=function(U){return U.copy(D)},this.getViewport=function(U){return U.copy(W)},this.setViewport=function(U,R,z,Y){U.isVector4?W.set(U.x,U.y,U.z,U.w):W.set(U,R,z,Y),_t.viewport(D.copy(W).multiplyScalar(A).round())},this.getScissor=function(U){return U.copy(V)},this.setScissor=function(U,R,z,Y){U.isVector4?V.set(U.x,U.y,U.z,U.w):V.set(U,R,z,Y),_t.scissor(N.copy(V).multiplyScalar(A).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(U){_t.setScissorTest(K=U)},this.setOpaqueSort=function(U){B=U},this.setTransparentSort=function(U){H=U},this.getClearColor=function(U){return U.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor.apply(Wt,arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha.apply(Wt,arguments)},this.clear=function(U=!0,R=!0,z=!0){let Y=0;if(U){let Z=!1;if(I!==null){let at=I.texture.format;Z=at===N0||at===U0||at===L0}if(Z){let at=I.texture.type,ft=at===_s||at===Dr||at===Fa||at===Uo||at===k0||at===P0,ut=Wt.getClearColor(),ct=Wt.getClearAlpha(),vt=ut.r,Tt=ut.g,It=ut.b;ft?(g[0]=vt,g[1]=Tt,g[2]=It,g[3]=ct,q.clearBufferuiv(q.COLOR,0,g)):(y[0]=vt,y[1]=Tt,y[2]=It,y[3]=ct,q.clearBufferiv(q.COLOR,0,y))}else Y|=q.COLOR_BUFFER_BIT}R&&(Y|=q.DEPTH_BUFFER_BIT),z&&(Y|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),At.dispose(),kt.dispose(),dt.dispose(),P.dispose(),et.dispose(),pt.dispose(),De.dispose(),st.dispose(),nt.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",Dn),gt.removeEventListener("sessionend",Ti),Gi.stop()};function St(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Ft(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let U=Dt.autoReset,R=Lt.enabled,z=Lt.autoUpdate,Y=Lt.needsUpdate,Z=Lt.type;Bt(),Dt.autoReset=U,Lt.enabled=R,Lt.autoUpdate=z,Lt.needsUpdate=Y,Lt.type=Z}function Nt(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function re(U){let R=U.target;R.removeEventListener("dispose",re),Le(R)}function Le(U){Xe(U),dt.remove(U)}function Xe(U){let R=dt.get(U).programs;R!==void 0&&(R.forEach(function(z){nt.releaseProgram(z)}),U.isShaderMaterial&&nt.releaseShaderCache(U))}this.renderBufferDirect=function(U,R,z,Y,Z,at){R===null&&(R=Mt);let ft=Z.isMesh&&Z.matrixWorld.determinant()<0,ut=_l(U,R,z,Y,Z);_t.setMaterial(Y,ft);let ct=z.index,vt=1;if(Y.wireframe===!0){if(ct=wt.getWireframeAttribute(z),ct===void 0)return;vt=2}let Tt=z.drawRange,It=z.attributes.position,zt=Tt.start*vt,Ut=(Tt.start+Tt.count)*vt;at!==null&&(zt=Math.max(zt,at.start*vt),Ut=Math.min(Ut,(at.start+at.count)*vt)),ct!==null?(zt=Math.max(zt,0),Ut=Math.min(Ut,ct.count)):It!=null&&(zt=Math.max(zt,0),Ut=Math.min(Ut,It.count));let te=Ut-zt;if(te<0||te===1/0)return;De.setup(Z,Y,ut,z,ct);let de,ge=Gt;if(ct!==null&&(de=mt.get(ct),ge=ne,ge.setIndex(de)),Z.isMesh)Y.wireframe===!0?(_t.setLineWidth(Y.wireframeLinewidth*lt()),ge.setMode(q.LINES)):ge.setMode(q.TRIANGLES);else if(Z.isLine){let Kt=Y.linewidth;Kt===void 0&&(Kt=1),_t.setLineWidth(Kt*lt()),Z.isLineSegments?ge.setMode(q.LINES):Z.isLineLoop?ge.setMode(q.LINE_LOOP):ge.setMode(q.LINE_STRIP)}else Z.isPoints?ge.setMode(q.POINTS):Z.isSprite&&ge.setMode(q.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)ge.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))ge.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Kt=Z._multiDrawStarts,as=Z._multiDrawCounts,Ie=Z._multiDrawCount,Ci=ct?mt.get(ct).bytesPerElement:1,$r=dt.get(Y).currentProgram.getUniforms();for(let si=0;si<Ie;si++)$r.setValue(q,"_gl_DrawID",si),ge.render(Kt[si]/Ci,as[si])}else if(Z.isInstancedMesh)ge.renderInstances(zt,te,Z.count);else if(z.isInstancedBufferGeometry){let Kt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,as=Math.min(z.instanceCount,Kt);ge.renderInstances(zt,te,as)}else ge.render(zt,te)};function Re(U,R,z){U.transparent===!0&&U.side===Tn&&U.forceSinglePass===!1?(U.side=jn,U.needsUpdate=!0,Ri(U,R,z),U.side=Bi,U.needsUpdate=!0,Ri(U,R,z),U.side=Tn):Ri(U,R,z)}this.compile=function(U,R,z=null){z===null&&(z=U),d=kt.get(z),d.init(R),x.push(d),z.traverseVisible(function(Z){Z.isLight&&Z.layers.test(R.layers)&&(d.pushLight(Z),Z.castShadow&&d.pushShadow(Z))}),U!==z&&U.traverseVisible(function(Z){Z.isLight&&Z.layers.test(R.layers)&&(d.pushLight(Z),Z.castShadow&&d.pushShadow(Z))}),d.setupLights();let Y=new Set;return U.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let at=Z.material;if(at)if(Array.isArray(at))for(let ft=0;ft<at.length;ft++){let ut=at[ft];Re(ut,z,Z),Y.add(ut)}else Re(at,z,Z),Y.add(at)}),x.pop(),d=null,Y},this.compileAsync=function(U,R,z=null){let Y=this.compile(U,R,z);return new Promise(Z=>{function at(){if(Y.forEach(function(ft){dt.get(ft).currentProgram.isReady()&&Y.delete(ft)}),Y.size===0){Z(U);return}setTimeout(at,10)}ht.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let $e=null;function Ke(U){$e&&$e(U)}function Dn(){Gi.stop()}function Ti(){Gi.start()}let Gi=new bg;Gi.setAnimationLoop(Ke),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(U){$e=U,gt.setAnimationLoop(U),U===null?Gi.stop():Gi.start()},gt.addEventListener("sessionstart",Dn),gt.addEventListener("sessionend",Ti),this.render=function(U,R){if(R!==void 0&&R.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(R),R=gt.getCamera()),U.isScene===!0&&U.onBeforeRender(v,U,R,I),d=kt.get(U,x.length),d.init(R),x.push(d),$.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),J.setFromProjectionMatrix($),G=this.localClippingEnabled,k=bt.init(this.clippingPlanes,G),m=At.get(U,w.length),m.init(),w.push(m),gt.enabled===!0&&gt.isPresenting===!0){let at=v.xr.getDepthSensingMesh();at!==null&&Wi(at,R,-1/0,v.sortObjects)}Wi(U,R,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(B,H),Ct=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,Ct&&Wt.addToRenderList(m,U),this.info.render.frame++,k===!0&&bt.beginShadows();let z=d.state.shadowsArray;Lt.render(z,U,R),k===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,Z=m.transmissive;if(d.setupLights(),R.isArrayCamera){let at=R.cameras;if(Z.length>0)for(let ft=0,ut=at.length;ft<ut;ft++){let ct=at[ft];bl(Y,Z,U,ct)}Ct&&Wt.render(U);for(let ft=0,ut=at.length;ft<ut;ft++){let ct=at[ft];wl(m,U,ct,ct.viewport)}}else Z.length>0&&bl(Y,Z,U,R),Ct&&Wt.render(U),wl(m,U,R);I!==null&&(O.updateMultisampleRenderTarget(I),O.updateRenderTargetMipmap(I)),U.isScene===!0&&U.onAfterRender(v,U,R),De.resetDefaultState(),M=-1,b=null,x.pop(),x.length>0?(d=x[x.length-1],k===!0&&bt.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Wi(U,R,z,Y){if(U.visible===!1)return;if(U.layers.test(R.layers)){if(U.isGroup)z=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(R);else if(U.isLight)d.pushLight(U),U.castShadow&&d.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||J.intersectsSprite(U)){Y&&yt.setFromMatrixPosition(U.matrixWorld).applyMatrix4($);let ft=pt.update(U),ut=U.material;ut.visible&&m.push(U,ft,ut,z,yt.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||J.intersectsObject(U))){let ft=pt.update(U),ut=U.material;if(Y&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),yt.copy(U.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),yt.copy(ft.boundingSphere.center)),yt.applyMatrix4(U.matrixWorld).applyMatrix4($)),Array.isArray(ut)){let ct=ft.groups;for(let vt=0,Tt=ct.length;vt<Tt;vt++){let It=ct[vt],zt=ut[It.materialIndex];zt&&zt.visible&&m.push(U,ft,zt,z,yt.z,It)}}else ut.visible&&m.push(U,ft,ut,z,yt.z,null)}}let at=U.children;for(let ft=0,ut=at.length;ft<ut;ft++)Wi(at[ft],R,z,Y)}function wl(U,R,z,Y){let Z=U.opaque,at=U.transmissive,ft=U.transparent;d.setupLightsView(z),k===!0&&bt.setGlobalState(v.clippingPlanes,z),Y&&_t.viewport(D.copy(Y)),Z.length>0&&dr(Z,R,z),at.length>0&&dr(at,R,z),ft.length>0&&dr(ft,R,z),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function bl(U,R,z,Y){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Y.id]===void 0&&(d.state.transmissionRenderTarget[Y.id]=new Rn(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?Is:_s,minFilter:Pr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ee.workingColorSpace}));let at=d.state.transmissionRenderTarget[Y.id],ft=Y.viewport||D;at.setSize(ft.z,ft.w);let ut=v.getRenderTarget();v.setRenderTarget(at),v.getClearColor(L),X=v.getClearAlpha(),X<1&&v.setClearColor(16777215,.5),v.clear(),Ct&&Wt.render(z);let ct=v.toneMapping;v.toneMapping=$i;let vt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),d.setupLightsView(Y),k===!0&&bt.setGlobalState(v.clippingPlanes,Y),dr(U,z,Y),O.updateMultisampleRenderTarget(at),O.updateRenderTargetMipmap(at),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let It=0,zt=R.length;It<zt;It++){let Ut=R[It],te=Ut.object,de=Ut.geometry,ge=Ut.material,Kt=Ut.group;if(ge.side===Tn&&te.layers.test(Y.layers)){let as=ge.side;ge.side=jn,ge.needsUpdate=!0,gi(te,z,Y,de,ge,Kt),ge.side=as,ge.needsUpdate=!0,Tt=!0}}Tt===!0&&(O.updateMultisampleRenderTarget(at),O.updateRenderTargetMipmap(at))}v.setRenderTarget(ut),v.setClearColor(L,X),vt!==void 0&&(Y.viewport=vt),v.toneMapping=ct}function dr(U,R,z){let Y=R.isScene===!0?R.overrideMaterial:null;for(let Z=0,at=U.length;Z<at;Z++){let ft=U[Z],ut=ft.object,ct=ft.geometry,vt=Y===null?ft.material:Y,Tt=ft.group;ut.layers.test(z.layers)&&gi(ut,R,z,ct,vt,Tt)}}function gi(U,R,z,Y,Z,at){U.onBeforeRender(v,R,z,Y,Z,at),U.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),Z.onBeforeRender(v,R,z,Y,U,at),Z.transparent===!0&&Z.side===Tn&&Z.forceSinglePass===!1?(Z.side=jn,Z.needsUpdate=!0,v.renderBufferDirect(z,R,Y,Z,U,at),Z.side=Bi,Z.needsUpdate=!0,v.renderBufferDirect(z,R,Y,Z,U,at),Z.side=Tn):v.renderBufferDirect(z,R,Y,Z,U,at),U.onAfterRender(v,R,z,Y,Z,at)}function Ri(U,R,z){R.isScene!==!0&&(R=Mt);let Y=dt.get(U),Z=d.state.lights,at=d.state.shadowsArray,ft=Z.state.version,ut=nt.getParameters(U,Z.state,at,R,z),ct=nt.getProgramCacheKey(ut),vt=Y.programs;Y.environment=U.isMeshStandardMaterial?R.environment:null,Y.fog=R.fog,Y.envMap=(U.isMeshStandardMaterial?et:P).get(U.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&U.envMap===null?R.environmentRotation:U.envMapRotation,vt===void 0&&(U.addEventListener("dispose",re),vt=new Map,Y.programs=vt);let Tt=vt.get(ct);if(Tt!==void 0){if(Y.currentProgram===Tt&&Y.lightsStateVersion===ft)return jr(U,ut),Tt}else ut.uniforms=nt.getUniforms(U),U.onBeforeCompile(ut,v),Tt=nt.acquireProgram(ut,ct),vt.set(ct,Tt),Y.uniforms=ut.uniforms;let It=Y.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(It.clippingPlanes=bt.uniform),jr(U,ut),Y.needsLights=Jh(U),Y.lightsStateVersion=ft,Y.needsLights&&(It.ambientLightColor.value=Z.state.ambient,It.lightProbe.value=Z.state.probe,It.directionalLights.value=Z.state.directional,It.directionalLightShadows.value=Z.state.directionalShadow,It.spotLights.value=Z.state.spot,It.spotLightShadows.value=Z.state.spotShadow,It.rectAreaLights.value=Z.state.rectArea,It.ltc_1.value=Z.state.rectAreaLTC1,It.ltc_2.value=Z.state.rectAreaLTC2,It.pointLights.value=Z.state.point,It.pointLightShadows.value=Z.state.pointShadow,It.hemisphereLights.value=Z.state.hemi,It.directionalShadowMap.value=Z.state.directionalShadowMap,It.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,It.spotShadowMap.value=Z.state.spotShadowMap,It.spotLightMatrix.value=Z.state.spotLightMatrix,It.spotLightMap.value=Z.state.spotLightMap,It.pointShadowMap.value=Z.state.pointShadowMap,It.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.currentProgram=Tt,Y.uniformsList=null,Tt}function Ml(U){if(U.uniformsList===null){let R=U.currentProgram.getUniforms();U.uniformsList=ko.seqWithValue(R.seq,U.uniforms)}return U.uniformsList}function jr(U,R){let z=dt.get(U);z.outputColorSpace=R.outputColorSpace,z.batching=R.batching,z.batchingColor=R.batchingColor,z.instancing=R.instancing,z.instancingColor=R.instancingColor,z.instancingMorph=R.instancingMorph,z.skinning=R.skinning,z.morphTargets=R.morphTargets,z.morphNormals=R.morphNormals,z.morphColors=R.morphColors,z.morphTargetsCount=R.morphTargetsCount,z.numClippingPlanes=R.numClippingPlanes,z.numIntersection=R.numClipIntersection,z.vertexAlphas=R.vertexAlphas,z.vertexTangents=R.vertexTangents,z.toneMapping=R.toneMapping}function _l(U,R,z,Y,Z){R.isScene!==!0&&(R=Mt),O.resetTextureUnits();let at=R.fog,ft=Y.isMeshStandardMaterial?R.environment:null,ut=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:qo,ct=(Y.isMeshStandardMaterial?et:P).get(Y.envMap||ft),vt=Y.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Tt=!!z.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),It=!!z.morphAttributes.position,zt=!!z.morphAttributes.normal,Ut=!!z.morphAttributes.color,te=$i;Y.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(te=v.toneMapping);let de=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ge=de!==void 0?de.length:0,Kt=dt.get(Y),as=d.state.lights;if(k===!0&&(G===!0||U!==b)){let xi=U===b&&Y.id===M;bt.setState(Y,U,xi)}let Ie=!1;Y.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==as.state.version||Kt.outputColorSpace!==ut||Z.isBatchedMesh&&Kt.batching===!1||!Z.isBatchedMesh&&Kt.batching===!0||Z.isBatchedMesh&&Kt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Kt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Kt.instancing===!1||!Z.isInstancedMesh&&Kt.instancing===!0||Z.isSkinnedMesh&&Kt.skinning===!1||!Z.isSkinnedMesh&&Kt.skinning===!0||Z.isInstancedMesh&&Kt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Kt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Kt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Kt.instancingMorph===!1&&Z.morphTexture!==null||Kt.envMap!==ct||Y.fog===!0&&Kt.fog!==at||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==bt.numPlanes||Kt.numIntersection!==bt.numIntersection)||Kt.vertexAlphas!==vt||Kt.vertexTangents!==Tt||Kt.morphTargets!==It||Kt.morphNormals!==zt||Kt.morphColors!==Ut||Kt.toneMapping!==te||Kt.morphTargetsCount!==ge)&&(Ie=!0):(Ie=!0,Kt.__version=Y.version);let Ci=Kt.currentProgram;Ie===!0&&(Ci=Ri(Y,R,Z));let $r=!1,si=!1,da=!1,Ve=Ci.getUniforms(),qi=Kt.uniforms;if(_t.useProgram(Ci.program)&&($r=!0,si=!0,da=!0),Y.id!==M&&(M=Y.id,si=!0),$r||b!==U){_t.buffers.depth.getReversed()?(Q.copy(U.projectionMatrix),nA(Q),iA(Q),Ve.setValue(q,"projectionMatrix",Q)):Ve.setValue(q,"projectionMatrix",U.projectionMatrix),Ve.setValue(q,"viewMatrix",U.matrixWorldInverse);let Ns=Ve.map.cameraPosition;Ns!==void 0&&Ns.setValue(q,ot.setFromMatrixPosition(U.matrixWorld)),xt.logarithmicDepthBuffer&&Ve.setValue(q,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ve.setValue(q,"isOrthographic",U.isOrthographicCamera===!0),b!==U&&(b=U,si=!0,da=!0)}if(Z.isSkinnedMesh){Ve.setOptional(q,Z,"bindMatrix"),Ve.setOptional(q,Z,"bindMatrixInverse");let xi=Z.skeleton;xi&&(xi.boneTexture===null&&xi.computeBoneTexture(),Ve.setValue(q,"boneTexture",xi.boneTexture,O))}Z.isBatchedMesh&&(Ve.setOptional(q,Z,"batchingTexture"),Ve.setValue(q,"batchingTexture",Z._matricesTexture,O),Ve.setOptional(q,Z,"batchingIdTexture"),Ve.setValue(q,"batchingIdTexture",Z._indirectTexture,O),Ve.setOptional(q,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ve.setValue(q,"batchingColorTexture",Z._colorsTexture,O));let pa=z.morphAttributes;if((pa.position!==void 0||pa.normal!==void 0||pa.color!==void 0)&&Zt.update(Z,z,Ci),(si||Kt.receiveShadow!==Z.receiveShadow)&&(Kt.receiveShadow=Z.receiveShadow,Ve.setValue(q,"receiveShadow",Z.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(qi.envMap.value=ct,qi.flipEnvMap.value=ct.isCubeTexture&&ct.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&R.environment!==null&&(qi.envMapIntensity.value=R.environmentIntensity),si&&(Ve.setValue(q,"toneMappingExposure",v.toneMappingExposure),Kt.needsLights&&fa(qi,da),at&&Y.fog===!0&&it.refreshFogUniforms(qi,at),it.refreshMaterialUniforms(qi,Y,A,T,d.state.transmissionRenderTarget[U.id]),ko.upload(q,Ml(Kt),qi,O)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ko.upload(q,Ml(Kt),qi,O),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ve.setValue(q,"center",Z.center),Ve.setValue(q,"modelViewMatrix",Z.modelViewMatrix),Ve.setValue(q,"normalMatrix",Z.normalMatrix),Ve.setValue(q,"modelMatrix",Z.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let xi=Y.uniformsGroups;for(let Ns=0,Bs=xi.length;Ns<Bs;Ns++){let zd=xi[Ns];st.update(zd,Ci),st.bind(zd,Ci)}}return Ci}function fa(U,R){U.ambientLightColor.needsUpdate=R,U.lightProbe.needsUpdate=R,U.directionalLights.needsUpdate=R,U.directionalLightShadows.needsUpdate=R,U.pointLights.needsUpdate=R,U.pointLightShadows.needsUpdate=R,U.spotLights.needsUpdate=R,U.spotLightShadows.needsUpdate=R,U.rectAreaLights.needsUpdate=R,U.hemisphereLights.needsUpdate=R}function Jh(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(U,R,z){dt.get(U.texture).__webglTexture=R,dt.get(U.depthTexture).__webglTexture=z;let Y=dt.get(U);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=z===void 0,Y.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(U,R){let z=dt.get(U);z.__webglFramebuffer=R,z.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(U,R=0,z=0){I=U,_=R,S=z;let Y=!0,Z=null,at=!1,ft=!1;if(U){let ct=dt.get(U);if(ct.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(q.FRAMEBUFFER,null),Y=!1;else if(ct.__webglFramebuffer===void 0)O.setupRenderTarget(U);else if(ct.__hasExternalTextures)O.rebindTextures(U,dt.get(U.texture).__webglTexture,dt.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let It=U.depthTexture;if(ct.__boundDepthTexture!==It){if(It!==null&&dt.has(It)&&(U.width!==It.image.width||U.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(U)}}let vt=U.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(ft=!0);let Tt=dt.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(Tt[R])?Z=Tt[R][z]:Z=Tt[R],at=!0):U.samples>0&&O.useMultisampledRTT(U)===!1?Z=dt.get(U).__webglMultisampledFramebuffer:Array.isArray(Tt)?Z=Tt[z]:Z=Tt,D.copy(U.viewport),N.copy(U.scissor),j=U.scissorTest}else D.copy(W).multiplyScalar(A).floor(),N.copy(V).multiplyScalar(A).floor(),j=K;if(_t.bindFramebuffer(q.FRAMEBUFFER,Z)&&Y&&_t.drawBuffers(U,Z),_t.viewport(D),_t.scissor(N),_t.setScissorTest(j),at){let ct=dt.get(U.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+R,ct.__webglTexture,z)}else if(ft){let ct=dt.get(U.texture),vt=R||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,ct.__webglTexture,z||0,vt)}M=-1},this.readRenderTargetPixels=function(U,R,z,Y,Z,at,ft){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ut=dt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&ft!==void 0&&(ut=ut[ft]),ut){_t.bindFramebuffer(q.FRAMEBUFFER,ut);try{let ct=U.texture,vt=ct.format,Tt=ct.type;if(!xt.textureFormatReadable(vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=U.width-Y&&z>=0&&z<=U.height-Z&&q.readPixels(R,z,Y,Z,ue.convert(vt),ue.convert(Tt),at)}finally{let ct=I!==null?dt.get(I).__webglFramebuffer:null;_t.bindFramebuffer(q.FRAMEBUFFER,ct)}}},this.readRenderTargetPixelsAsync=async function(U,R,z,Y,Z,at,ft){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ut=dt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&ft!==void 0&&(ut=ut[ft]),ut){let ct=U.texture,vt=ct.format,Tt=ct.type;if(!xt.textureFormatReadable(vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(R>=0&&R<=U.width-Y&&z>=0&&z<=U.height-Z){_t.bindFramebuffer(q.FRAMEBUFFER,ut);let It=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,It),q.bufferData(q.PIXEL_PACK_BUFFER,at.byteLength,q.STREAM_READ),q.readPixels(R,z,Y,Z,ue.convert(vt),ue.convert(Tt),0);let zt=I!==null?dt.get(I).__webglFramebuffer:null;_t.bindFramebuffer(q.FRAMEBUFFER,zt);let Ut=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await eA(q,Ut,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,It),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,at),q.deleteBuffer(It),q.deleteSync(Ut),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(U,R=null,z=0){U.isTexture!==!0&&(La("WebGLRenderer: copyFramebufferToTexture function signature has changed."),R=arguments[0]||null,U=arguments[1]);let Y=Math.pow(2,-z),Z=Math.floor(U.image.width*Y),at=Math.floor(U.image.height*Y),ft=R!==null?R.x:0,ut=R!==null?R.y:0;O.setTexture2D(U,0),q.copyTexSubImage2D(q.TEXTURE_2D,z,0,0,ft,ut,Z,at),_t.unbindTexture()},this.copyTextureToTexture=function(U,R,z=null,Y=null,Z=0){U.isTexture!==!0&&(La("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,U=arguments[1],R=arguments[2],Z=arguments[3]||0,z=null);let at,ft,ut,ct,vt,Tt,It,zt,Ut,te=U.isCompressedTexture?U.mipmaps[Z]:U.image;z!==null?(at=z.max.x-z.min.x,ft=z.max.y-z.min.y,ut=z.isBox3?z.max.z-z.min.z:1,ct=z.min.x,vt=z.min.y,Tt=z.isBox3?z.min.z:0):(at=te.width,ft=te.height,ut=te.depth||1,ct=0,vt=0,Tt=0),Y!==null?(It=Y.x,zt=Y.y,Ut=Y.z):(It=0,zt=0,Ut=0);let de=ue.convert(R.format),ge=ue.convert(R.type),Kt;R.isData3DTexture?(O.setTexture3D(R,0),Kt=q.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(O.setTexture2DArray(R,0),Kt=q.TEXTURE_2D_ARRAY):(O.setTexture2D(R,0),Kt=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,R.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,R.unpackAlignment);let as=q.getParameter(q.UNPACK_ROW_LENGTH),Ie=q.getParameter(q.UNPACK_IMAGE_HEIGHT),Ci=q.getParameter(q.UNPACK_SKIP_PIXELS),$r=q.getParameter(q.UNPACK_SKIP_ROWS),si=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,te.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,te.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,ct),q.pixelStorei(q.UNPACK_SKIP_ROWS,vt),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Tt);let da=U.isDataArrayTexture||U.isData3DTexture,Ve=R.isDataArrayTexture||R.isData3DTexture;if(U.isRenderTargetTexture||U.isDepthTexture){let qi=dt.get(U),pa=dt.get(R),xi=dt.get(qi.__renderTarget),Ns=dt.get(pa.__renderTarget);_t.bindFramebuffer(q.READ_FRAMEBUFFER,xi.__webglFramebuffer),_t.bindFramebuffer(q.DRAW_FRAMEBUFFER,Ns.__webglFramebuffer);for(let Bs=0;Bs<ut;Bs++)da&&q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,dt.get(U).__webglTexture,Z,Tt+Bs),U.isDepthTexture?(Ve&&q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,dt.get(R).__webglTexture,Z,Ut+Bs),q.blitFramebuffer(ct,vt,at,ft,It,zt,at,ft,q.DEPTH_BUFFER_BIT,q.NEAREST)):Ve?q.copyTexSubImage3D(Kt,Z,It,zt,Ut+Bs,ct,vt,at,ft):q.copyTexSubImage2D(Kt,Z,It,zt,Ut+Bs,ct,vt,at,ft);_t.bindFramebuffer(q.READ_FRAMEBUFFER,null),_t.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Ve?U.isDataTexture||U.isData3DTexture?q.texSubImage3D(Kt,Z,It,zt,Ut,at,ft,ut,de,ge,te.data):R.isCompressedArrayTexture?q.compressedTexSubImage3D(Kt,Z,It,zt,Ut,at,ft,ut,de,te.data):q.texSubImage3D(Kt,Z,It,zt,Ut,at,ft,ut,de,ge,te):U.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Z,It,zt,at,ft,de,ge,te.data):U.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Z,It,zt,te.width,te.height,de,te.data):q.texSubImage2D(q.TEXTURE_2D,Z,It,zt,at,ft,de,ge,te);q.pixelStorei(q.UNPACK_ROW_LENGTH,as),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ie),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Ci),q.pixelStorei(q.UNPACK_SKIP_ROWS,$r),q.pixelStorei(q.UNPACK_SKIP_IMAGES,si),Z===0&&R.generateMipmaps&&q.generateMipmap(Kt),_t.unbindTexture()},this.copyTextureToTexture3D=function(U,R,z=null,Y=null,Z=0){return U.isTexture!==!0&&(La("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,Y=arguments[1]||null,U=arguments[2],R=arguments[3],Z=arguments[4]||0),La('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(U,R,z,Y,Z)},this.initRenderTarget=function(U){dt.get(U).__webglFramebuffer===void 0&&O.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?O.setTextureCube(U,0):U.isData3DTexture?O.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?O.setTexture2DArray(U,0):O.setTexture2D(U,0),_t.unbindTexture()},this.resetState=function(){_=0,S=0,I=null,_t.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}};var zo=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ts,this.environmentIntensity=1,this.environmentRotation=new Ts,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Lr=class extends vn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Be,h=Be,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ur=class extends ie{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},So=new Se,qm=new Se,Ac=[],Ym=new Es,ZM=new Se,Ia=new Pe,ka=new Ss,Oi=class extends Pe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ur(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ZM)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Es),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,So),Ym.copy(t.boundingBox).applyMatrix4(So),this.boundingBox.union(Ym)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,So),ka.copy(t.boundingSphere).applyMatrix4(So),this.boundingSphere.union(ka)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ia.geometry=this.geometry,Ia.material=this.material,Ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ka.copy(this.boundingSphere),ka.applyMatrix4(i),t.ray.intersectsSphere(ka)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,So),qm.multiplyMatrices(i,So),Ia.matrixWorld=qm,Ia.raycast(t,Ac);for(let o=0,a=Ac.length;o<a;o++){let l=Ac[o];l.instanceId=r,l.object=this,e.push(l)}Ac.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ur(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Lr(new Float32Array(s*this.count),s,this.count,D0,ji));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var f0=class extends Rs{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Vc=new tt,Gc=new tt,Xm=new Se,Pa=new Bo,vc=new Ss,af=new tt,Km=new tt,d0=class extends ze{constructor(t=new fe,e=new f0){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Vc.fromBufferAttribute(e,s-1),Gc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Vc.distanceTo(Gc);t.setAttribute("lineDistance",new jt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),vc.copy(i.boundingSphere),vc.applyMatrix4(s),vc.radius+=r,t.ray.intersectsSphere(vc)===!1)return;Xm.copy(s).invert(),Pa.copy(t.ray).applyMatrix4(Xm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let y=p,m=g-1;y<m;y+=c){let d=h.getX(y),w=h.getX(y+1),x=wc(this,t,Pa,l,d,w);x&&e.push(x)}if(this.isLineLoop){let y=h.getX(g-1),m=h.getX(p),d=wc(this,t,Pa,l,y,m);d&&e.push(d)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let y=p,m=g-1;y<m;y+=c){let d=wc(this,t,Pa,l,y,y+1);d&&e.push(d)}if(this.isLineLoop){let y=wc(this,t,Pa,l,g-1,p);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wc(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(Vc.fromBufferAttribute(o,s),Gc.fromBufferAttribute(o,r),e.distanceSqToSegment(Vc,Gc,af,Km)>i)return;af.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(af);if(!(l<t.near||l>t.far))return{distance:l,point:Km.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Qm=new tt,Jm=new tt,Ga=class extends d0{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Qm.fromBufferAttribute(e,s),Jm.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Qm.distanceTo(Jm);t.setAttribute("lineDistance",new jt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var p0=class extends Rs{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zm=new Se,m0=new Bo,bc=new Ss,Mc=new tt,ti=class extends ze{constructor(t=new fe,e=new p0){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bc.copy(i.boundingSphere),bc.applyMatrix4(s),bc.radius+=r,t.ray.intersectsSphere(bc)===!1)return;Zm.copy(s).invert(),m0.copy(t.ray).applyMatrix4(Zm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=f,y=p;g<y;g++){let m=c.getX(g);Mc.fromBufferAttribute(u,m),jm(Mc,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=f,y=p;g<y;g++)Mc.fromBufferAttribute(u,g),jm(Mc,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jm(n,t,e,i,s,r,o){let a=m0.distanceSqToPoint(n);if(a<e){let l=new tt;m0.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ho=class extends vn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qe=class n extends fe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,y=[],m=i/2,d=0;w(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(f,3)),this.setAttribute("uv",new jt(p,2));function w(){let v=new tt,E=new tt,_=0,S=(e-t)/i;for(let I=0;I<=r;I++){let M=[],b=I/r,D=b*(e-t)+t;for(let N=0;N<=s;N++){let j=N/s,L=j*l+a,X=Math.sin(L),F=Math.cos(L);E.x=D*X,E.y=-b*i+m,E.z=D*F,u.push(E.x,E.y,E.z),v.set(X,S,F).normalize(),f.push(v.x,v.y,v.z),p.push(j,1-b),M.push(g++)}y.push(M)}for(let I=0;I<s;I++)for(let M=0;M<r;M++){let b=y[M][I],D=y[M+1][I],N=y[M+1][I+1],j=y[M][I+1];(t>0||M!==0)&&(h.push(b,D,j),_+=3),(e>0||M!==r-1)&&(h.push(D,N,j),_+=3)}c.addGroup(d,_,0),d+=_}function x(v){let E=g,_=new Qt,S=new tt,I=0,M=v===!0?t:e,b=v===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*b,0),f.push(0,b,0),p.push(.5,.5),g++;let D=g;for(let N=0;N<=s;N++){let L=N/s*l+a,X=Math.cos(L),F=Math.sin(L);S.x=M*F,S.y=m*b,S.z=M*X,u.push(S.x,S.y,S.z),f.push(0,b,0),_.x=X*.5+.5,_.y=F*.5*b+.5,p.push(_.x,_.y),g++}for(let N=0;N<s;N++){let j=E+N,L=D+N;v===!0?h.push(L,L+1,j):h.push(L+1,L,j),I+=3}c.addGroup(d,I,v===!0?1:2),d+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cs=class n extends qe{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},g0=class n extends fe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let x=new tt,v=new tt,E=new tt;for(let _=0;_<e.length;_+=3)p(e[_+0],x),p(e[_+1],v),p(e[_+2],E),l(x,v,E,w)}function l(w,x,v,E){let _=E+1,S=[];for(let I=0;I<=_;I++){S[I]=[];let M=w.clone().lerp(v,I/_),b=x.clone().lerp(v,I/_),D=_-I;for(let N=0;N<=D;N++)N===0&&I===_?S[I][N]=M:S[I][N]=M.clone().lerp(b,N/D)}for(let I=0;I<_;I++)for(let M=0;M<2*(_-I)-1;M++){let b=Math.floor(M/2);M%2===0?(f(S[I][b+1]),f(S[I+1][b]),f(S[I][b])):(f(S[I][b+1]),f(S[I+1][b+1]),f(S[I+1][b]))}}function c(w){let x=new tt;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(w),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){let w=new tt;for(let x=0;x<r.length;x+=3){w.x=r[x+0],w.y=r[x+1],w.z=r[x+2];let v=m(w)/2/Math.PI+.5,E=d(w)/Math.PI+.5;o.push(v,1-E)}g(),u()}function u(){for(let w=0;w<o.length;w+=6){let x=o[w+0],v=o[w+2],E=o[w+4],_=Math.max(x,v,E),S=Math.min(x,v,E);_>.9&&S<.1&&(x<.2&&(o[w+0]+=1),v<.2&&(o[w+2]+=1),E<.2&&(o[w+4]+=1))}}function f(w){r.push(w.x,w.y,w.z)}function p(w,x){let v=w*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function g(){let w=new tt,x=new tt,v=new tt,E=new tt,_=new Qt,S=new Qt,I=new Qt;for(let M=0,b=0;M<r.length;M+=9,b+=6){w.set(r[M+0],r[M+1],r[M+2]),x.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),_.set(o[b+0],o[b+1]),S.set(o[b+2],o[b+3]),I.set(o[b+4],o[b+5]),E.copy(w).add(x).add(v).divideScalar(3);let D=m(E);y(_,b+0,w,D),y(S,b+2,x,D),y(I,b+4,v,D)}}function y(w,x,v,E){E<0&&w.x===1&&(o[x]=w.x-1),v.x===0&&v.z===0&&(o[x]=E/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function d(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var nn=class n extends g0{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Wc=class n extends fe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new tt,f=new tt,p=[],g=[],y=[],m=[];for(let d=0;d<=i;d++){let w=[],x=d/i,v=0;d===0&&o===0?v=.5/e:d===i&&l===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){let _=E/e;u.x=-t*Math.cos(s+_*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(s+_*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),m.push(_+v,1-x),w.push(c++)}h.push(w)}for(let d=0;d<i;d++)for(let w=0;w<e;w++){let x=h[d][w+1],v=h[d][w],E=h[d+1][w],_=h[d+1][w+1];(d!==0||o>0)&&p.push(x,v,_),(d!==i-1||l<Math.PI)&&p.push(v,E,_)}this.setIndex(p),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(y,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var qc=class extends Rs{static get type(){return"MeshToonMaterial"}constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new Et(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xg,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};function _c(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function jM(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Vo=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},x0=class extends Vo{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kp,endingEnd:Kp}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qp:r=t,a=2*e-i;break;case Jp:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Qp:o=t,l=2*i-e;break;case Jp:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(i-e)/(s-e),y=g*g,m=y*g,d=-f*m+2*f*y-f*g,w=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,x=(-1-p)*m+(1.5+p)*y+.5*g,v=p*m-p*y;for(let E=0;E!==a;++E)r[E]=d*o[h+E]+w*o[c+E]+x*o[l+E]+v*o[u+E];return r}},y0=class extends Vo{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},A0=class extends Vo{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_c(e,this.TimeBufferType),this.values=_c(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:_c(t.times,Array),values:_c(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new A0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new y0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new x0(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ic:e=this.InterpolantFactoryMethodDiscrete;break;case Qf:e=this.InterpolantFactoryMethodLinear;break;case Du:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ic;case this.InterpolantFactoryMethodLinear:return Qf;case this.InterpolantFactoryMethodSmooth:return Du}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&jM(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Du,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,p=u+i;for(let g=0;g!==i;++g){let y=e[u+g];if(y!==e[f+g]||y!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let p=0;p!==i;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Fi.prototype.TimeBufferType=Float32Array;Fi.prototype.ValueBufferType=Float32Array;Fi.prototype.DefaultInterpolation=Qf;var Nr=class extends Fi{constructor(t,e,i){super(t,e,i)}};Nr.prototype.ValueTypeName="bool";Nr.prototype.ValueBufferType=Array;Nr.prototype.DefaultInterpolation=Ic;Nr.prototype.InterpolantFactoryMethodLinear=void 0;Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var v0=class extends Fi{};v0.prototype.ValueTypeName="color";var w0=class extends Fi{};w0.prototype.ValueTypeName="number";var b0=class extends Vo{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)es.slerpFlat(r,0,o,c-a,o,c,l);return r}},Yc=class extends Fi{InterpolantFactoryMethodLinear(t){return new b0(this.times,this.values,this.getValueSize(),t)}};Yc.prototype.ValueTypeName="quaternion";Yc.prototype.InterpolantFactoryMethodSmooth=void 0;var Br=class extends Fi{constructor(t,e,i){super(t,e,i)}};Br.prototype.ValueTypeName="string";Br.prototype.ValueBufferType=Array;Br.prototype.DefaultInterpolation=Ic;Br.prototype.InterpolantFactoryMethodLinear=void 0;Br.prototype.InterpolantFactoryMethodSmooth=void 0;var M0=class extends Fi{};M0.prototype.ValueTypeName="vector";var _0=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},$M=new _0,E0=class{constructor(t){this.manager=t!==void 0?t:$M,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};E0.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wa=class extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Xc=class extends Wa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},lf=new Se,$m=new tt,tg=new tt,Kc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qt(512,512),this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Va,this._frameExtents=new Qt(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;$m.setFromMatrixPosition(t.matrixWorld),e.position.copy($m),tg.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tg),e.updateMatrixWorld(),lf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lf),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(lf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var eg=new Se,Da=new tt,cf=new tt,S0=class extends Kc{constructor(){super(new Zn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Qt(4,2),this._viewportCount=6,this._viewports=[new ke(2,1,1,1),new ke(0,1,1,1),new ke(3,1,1,1),new ke(1,1,1,1),new ke(3,0,1,1),new ke(1,0,1,1)],this._cubeDirections=[new tt(1,0,0),new tt(-1,0,0),new tt(0,0,1),new tt(0,0,-1),new tt(0,1,0),new tt(0,-1,0)],this._cubeUps=[new tt(0,1,0),new tt(0,1,0),new tt(0,1,0),new tt(0,1,0),new tt(0,0,1),new tt(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Da.setFromMatrixPosition(t.matrixWorld),i.position.copy(Da),cf.copy(i.position),cf.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(cf),i.updateMatrixWorld(),s.makeTranslation(-Da.x,-Da.y,-Da.z),eg.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(eg)}},Go=class extends Wa{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new S0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},T0=class extends Kc{constructor(){super(new $s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wo=class extends Wa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new T0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var F0="\\[\\]\\.:\\/",t_=new RegExp("["+F0+"]","g"),z0="[^"+F0+"]",e_="[^"+F0.replace("\\.","")+"]",n_=/((?:WC+[\/:])*)/.source.replace("WC",z0),i_=/(WCOD+)?/.source.replace("WCOD",e_),s_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",z0),r_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",z0),o_=new RegExp("^"+n_+i_+s_+r_+"$"),a_=["material","materials","bones","map"],R0=class{constructor(t,e,i){let s=i||We.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},We=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(t_,"")}static parseTrackName(t){let e=o_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);a_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};We.Composite=R0;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nS=new Float32Array(1);var ng=new Se,Qc=class{constructor(t,e,i=0,s=1/0){this.ray=new Bo(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ha,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ng.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ng),this}intersectObject(t,e=!0,i=[]){return C0(t,this,i,e),i.sort(ig),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)C0(t[s],this,i,e);return i.sort(ig),i}};function ig(n,t){return n.distance-t.distance}function C0(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)C0(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Tg=`
void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
`,Rg=`
uniform sampler2D tColor;
uniform vec2 uSrc;
uniform float uThreshold;
void main() {
  ivec2 m = ivec2(uSrc) - 1;
  ivec2 p = ivec2(gl_FragCoord.xy) * 2;
  vec3 c = texelFetch(tColor, min(p, m), 0).rgb
         + texelFetch(tColor, min(p + ivec2(1, 0), m), 0).rgb
         + texelFetch(tColor, min(p + ivec2(0, 1), m), 0).rgb
         + texelFetch(tColor, min(p + ivec2(1, 1), m), 0).rgb;
  c *= 0.25;
  float l = max(c.r, max(c.g, c.b));
  c *= max(l - uThreshold, 0.0) / max(l, 1e-4);
  gl_FragColor = vec4(c, 1.0);
}
`,Cg=`
uniform sampler2D tSrc;
uniform vec2 uDir;
uniform vec2 uSize;
void main() {
  vec2 uv = gl_FragCoord.xy / uSize;
  vec2 px = uDir / uSize;
  vec3 c = texture(tSrc, uv).rgb * 0.2270270270;
  c += texture(tSrc, uv + px * 1.3846153846).rgb * 0.3162162162;
  c += texture(tSrc, uv - px * 1.3846153846).rgb * 0.3162162162;
  c += texture(tSrc, uv + px * 3.2307692308).rgb * 0.0702702703;
  c += texture(tSrc, uv - px * 3.2307692308).rgb * 0.0702702703;
  gl_FragColor = vec4(c, 1.0);
}
`,Ig=`
uniform sampler2D tSrc;
uniform vec2 uSize;
void main() { gl_FragColor = vec4(texture(tSrc, gl_FragCoord.xy / uSize).rgb, 1.0); }
`,kg=`
uniform sampler2D tColor;
uniform sampler2D tNormal;
uniform sampler2D tDepth;
uniform sampler2D tBloomA;
uniform sampler2D tBloomB;
uniform vec2 uRes;
uniform float uDepthRange;
uniform float uOutline;
uniform float uHighlight;
uniform float uEdge;
uniform float uBloom;
uniform vec3 uSkyTop;
uniform vec3 uSkyBottom;
uniform float uStars;
uniform float uTime;
uniform float uFog;
uniform vec3 uFogColor;
uniform float uFlash;
uniform float uExposure;
uniform float uContrast;
uniform float uSaturation;
uniform vec3 uTint;
uniform float uVignette;
uniform int uMode;
uniform float uLevels;
uniform float uDither;
uniform vec3 uPalLab[48];
uniform vec3 uPalRgb[48];
uniform int uPalSize;
uniform float uMilky;
uniform float uAurora;
uniform float uMoon;
uniform vec2 uMoonPos;
uniform float uMoonPhase;   // 0 new, 0.5 full (added for cat-fishing)
uniform float uMoonLow;     // 1 near the horizon: bigger and golden (added for cat-fishing)

float h2(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float n2(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h2(i), h2(i + vec2(1.0, 0.0)), f.x), mix(h2(i + vec2(0.0, 1.0)), h2(i + vec2(1.0, 1.0)), f.x), f.y);
}

float depthAt(ivec2 p) { return texelFetch(tDepth, clamp(p, ivec2(0), ivec2(uRes) - 1), 0).r; }
vec4 normalAt(ivec2 p) {
  vec4 n = texelFetch(tNormal, clamp(p, ivec2(0), ivec2(uRes) - 1), 0);
  return vec4(n.xyz * 2.0 - 1.0, n.a);
}
float bayer(ivec2 p) {
  const float m[16] = float[16](0.0, 8.0, 2.0, 10.0, 12.0, 4.0, 14.0, 6.0, 3.0, 11.0, 1.0, 9.0, 15.0, 7.0, 13.0, 5.0);
  return (m[(p.y & 3) * 4 + (p.x & 3)] + 0.5) / 16.0;
}
// Outline on the nearer pixel wherever a neighbour is much farther away.
float depthEdge(ivec2 p, float d) {
  float s = max(depthAt(p + ivec2(1, 0)) - d, 0.0) + max(depthAt(p - ivec2(1, 0)) - d, 0.0)
          + max(depthAt(p + ivec2(0, 1)) - d, 0.0) + max(depthAt(p - ivec2(0, 1)) - d, 0.0);
  s *= uDepthRange;
  return floor(smoothstep(uEdge, uEdge * 2.0, s) * 2.0) / 2.0;
}
// Highlight on convex creases (roof ridges, terrace lips), only on the shallower side.
float normalEdgeOne(ivec2 q, float d, vec3 n) {
  vec4 m = normalAt(q);
  if (m.a < 0.5) return 0.0;
  float dd = (depthAt(q) - d) * uDepthRange;
  float ni = smoothstep(-0.01, 0.01, dot(n - m.xyz, vec3(1.0)));
  float di = step(-0.02, dd);
  return (1.0 - dot(n, m.xyz)) * di * ni;
}
float normalEdge(ivec2 p, float d, vec3 n) {
  float s = normalEdgeOne(p + ivec2(1, 0), d, n) + normalEdgeOne(p - ivec2(1, 0), d, n)
          + normalEdgeOne(p + ivec2(0, 1), d, n) + normalEdgeOne(p - ivec2(0, 1), d, n);
  return step(0.1, s);
}
vec3 toSRGB(vec3 c) { return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
vec3 toLinear(vec3 c) { return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c)); }
vec3 toOklab(vec3 srgb) {
  vec3 c = toLinear(srgb);
  float l = 0.4122214708 * c.r + 0.5363325363 * c.g + 0.0514459929 * c.b;
  float m = 0.2119034982 * c.r + 0.6806995451 * c.g + 0.1073969566 * c.b;
  float s = 0.0883024619 * c.r + 0.2817188376 * c.g + 0.6299787005 * c.b;
  l = pow(max(l, 0.0), 1.0 / 3.0); m = pow(max(m, 0.0), 1.0 / 3.0); s = pow(max(s, 0.0), 1.0 / 3.0);
  return vec3(0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
              1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
              0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s);
}
vec3 paletteMap(vec3 c, float b) {
  vec3 lab = toOklab(c);
  float d1 = 1e9; float d2 = 1e9; int i1 = 0; int i2 = 0;
  for (int i = 0; i < 48; i++) {
    if (i >= uPalSize) break;
    vec3 e = lab - uPalLab[i];
    e.x *= 1.5;
    float dd = dot(e, e);
    if (dd < d1) { d2 = d1; i2 = i1; d1 = dd; i1 = i; }
    else if (dd < d2) { d2 = dd; i2 = i; }
  }
  float a = sqrt(d1);
  float r = a / (a + sqrt(d2) + 1e-6);
  return (b < r * uDither) ? uPalRgb[i2] : uPalRgb[i1];
}
vec3 sky(vec2 uv, ivec2 p) {
  vec3 c = mix(uSkyBottom, uSkyTop, smoothstep(0.0, 1.0, uv.y));
  vec2 fp = vec2(p);
  vec2 q = uv - 0.5;
  q.x *= uRes.x / uRes.y;
  // Milky Way: a soft dithered band of dust and extra stars, lower left to upper right
  float band = 0.0;
  if (uMilky > 0.0) {
    float d = abs(dot(q, normalize(vec2(-0.6, 1.0))) - 0.06 + 0.03 * sin(q.x * 4.0));
    band = exp(-d * d / 0.014) * uMilky;
    float dust = n2(fp * 0.05) * 0.6 + n2(fp * 0.13 + 7.0) * 0.4;
    float lane = smoothstep(0.35, 0.65, n2(fp * 0.035 + 21.0));
    c += mix(vec3(0.22, 0.18, 0.42), vec3(0.45, 0.32, 0.5), dust) * band * dust * (0.55 + 0.45 * lane) * 0.5;
  }
  vec3 p3 = fract(fp.xyx * 0.1031);                       // evenly scattered stars (changed for cat-fishing)
  p3 += dot(p3, p3.yzx + 33.33);
  float h = fract((p3.x + p3.y) * p3.z);
  float starCut = 0.9955 - band * 0.02;
  if (h > starCut) {
    float tw = 0.55 + 0.45 * sin(uTime * (1.3 + fract(h * 91.0) * 3.0) + h * 300.0);
    c += vec3(0.85, 0.9, 1.0) * uStars * tw * smoothstep(0.15, 0.75, uv.y) * 1.4;
  }
  // aurora: wavy curtains with vertical rays, green into violet
  if (uAurora > 0.0) {
    float base = 0.70 + 0.045 * sin(uv.x * 5.0 + uTime * 0.22) + 0.02 * sin(uv.x * 13.0 - uTime * 0.55);   // above the mountains (changed for cat-fishing)
    float hh = uv.y - base;
    float rays = 0.45 + 0.55 * n2(vec2(uv.x * 70.0 + uTime * 0.9, uTime * 0.2));
    float curtain = smoothstep(-0.015, 0.0, hh) * (1.0 - smoothstep(0.0, 0.27, hh)) * rays;
    curtain *= 0.6 + 0.4 * sin(uv.x * 9.0 - uTime * 0.4);
    vec3 ac = mix(vec3(0.12, 1.0, 0.5), vec3(0.55, 0.22, 0.95), smoothstep(0.03, 0.2, hh));
    c += ac * curtain * uAurora * 1.25;
  }
  // moon: a cratered disc with a halo
  if (uMoon > 0.0) {
    vec2 mp = floor(uMoonPos * uRes + 0.5);
    float r = floor(max(5.0, uRes.y * 0.03) * (1.0 + 0.2 * uMoonLow) * 2.0) / 2.0;
    vec2 q = (fp + 0.5 - mp) / r;
    float d = length(q) * r;
    float full = 0.5 - 0.5 * cos(6.28318 * uMoonPhase);
    vec3 face = mix(vec3(1.0, 0.96, 0.86), vec3(1.6, 0.92, 0.27), uMoonLow * 0.9);
    if (d < r) {
      float crater = step(0.7, h2(floor((fp - mp) / 2.0) + 11.0)) * step(d, r - 1.5);
      float limb = smoothstep(r - 2.0, r, d);
      q = mat2(0.94, 0.34, -0.34, 0.94) * q;                 // the crescent leans a little
      float edge = cos(6.28318 * uMoonPhase) * sqrt(max(0.0, 1.0 - q.y * q.y));
      float lit = uMoonPhase < 0.5 ? smoothstep(-0.07, 0.07, q.x - edge) : smoothstep(-0.07, 0.07, -edge - q.x);
      c = mix(c, mix(c * 0.6 + vec3(0.045, 0.055, 0.1), face * (1.35 - crater * 0.3 - limb * 0.2), lit), uMoon);
    } else {
      c += mix(vec3(0.45, 0.5, 0.75), vec3(1.0, 0.5, 0.16), uMoonLow * 0.85) * uMoon * 0.3 * (0.3 + 0.7 * full) * exp(-(d - r) / (r * 0.8));
    }
  }
  return c;
}
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  vec2 uv = (vec2(p) + 0.5) / uRes;
  vec4 sc = texelFetch(tColor, p, 0);
  vec3 c = sc.rgb;
  float d = depthAt(p);
  bool bg = d >= 0.99999;
  if (bg) {
    // effects (snow, smoke, sparks, fireworks) drawn over empty sky keep their colour
    c = sky(uv, p) * (1.0 - clamp(sc.a, 0.0, 1.0)) + sc.rgb;
  } else {
    vec4 n = normalAt(p);
    float de = uOutline > 0.0 ? depthEdge(p, d) : 0.0;
    float ne = (uHighlight > 0.0 && n.a > 0.5) ? normalEdge(p, d, n.xyz) : 0.0;
    c *= de > 0.0 ? (1.0 - uOutline * de) : (1.0 + uHighlight * ne);
  }
  c += uBloom * (texture(tBloomA, uv).rgb + texture(tBloomB, uv).rgb * 0.85);
  c = mix(c, uFogColor, uFog * (bg ? 0.85 : (0.16 + 0.62 * uv.y)));
  c += uFlash * (bg ? vec3(0.9, 0.95, 1.1) : vec3(0.35, 0.38, 0.45));
  c = 1.0 - exp(-max(c, 0.0) * uExposure);
  c = toSRGB(c) * uTint;
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = mix(vec3(l), c, uSaturation);
  c = (c - 0.5) * uContrast + 0.5;
  vec2 q = uv - 0.5;
  q.x *= uRes.x / uRes.y;
  c *= 1.0 - uVignette * smoothstep(0.45, 1.05, length(q));
  c = clamp(c, 0.0, 1.0);
  float b = bayer(p);
  if (uMode == 1) {
    float L = uLevels - 1.0;
    c = floor(c * L + 0.5 + (b - 0.5) * uDither) / L;
  } else if (uMode == 2) {
    c = paletteMap(c, b);
  }
  gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
}
`,Pg=`
uniform sampler2D tPix;
uniform float uPixel;
uniform vec2 uLow;
void main() {
  ivec2 p = min(ivec2(floor(gl_FragCoord.xy / uPixel)), ivec2(uLow) - 1);
  gl_FragColor = vec4(texelFetch(tPix, p, 0).rgb, 1.0);
}
`;var Jt={uTime:{value:0},uWind:{value:new tt(.85,0,.53)},uWindStrength:{value:.3},uSnow:{value:0},uWet:{value:0},uRain:{value:0},uCloudShadow:{value:0},uCloudOffset:{value:new Qt},uCloudScale:{value:.085},uLamps:{value:0},uDaylight:{value:1},uGlint:{value:new Et(0,0,0)},uSnowColor:{value:new Et("#eef2f8")},uTexture:{value:1},uMirror:{value:null},uMirrorMatrix:{value:new Se},uMirrorOn:{value:0},uSkyRefl:{value:new Et("#8fb4e8")},uClipOn:{value:0},uClipY:{value:0}};function $c(n){let t=new Uint8Array(n.length*4);n.forEach((i,s)=>t.set([i,i,i,255],s*4));let e=new Lr(t,n.length,1,ui);return e.minFilter=e.magFilter=Be,e.generateMipmaps=!1,e.needsUpdate=!0,e}var l_={soft:$c([0,0,0,150,205,255]),hard:$c([0,0,0,190,255,255]),foliage:$c([0,0,0,135,196,255]),flat:$c([0,0,0,220,240,255])},c_=`
uniform float uTime;
uniform vec3 uWind;
uniform float uWindStrength;
uniform float uWindAmt;
varying vec3 vNxWorld;
varying vec3 vNxWorldNormal;
#ifdef NX_WATER
attribute float aDepth;
varying float vNxDepth;
#endif
`,h_=`
{
  vec3 nxN = objectNormal;
  #ifdef USE_INSTANCING
    nxN = mat3(instanceMatrix) * nxN;
  #endif
  vNxWorldNormal = normalize(mat3(modelMatrix) * nxN);
}
`,u_=`
vec4 mvPosition = vec4(transformed, 1.0);
#ifdef USE_BATCHING
  mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
  mvPosition = instanceMatrix * mvPosition;
#endif
#ifdef NX_WIND
{
  vec3 nxRoot = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  #ifdef USE_INSTANCING
    nxRoot = (modelMatrix * vec4(instanceMatrix[3].xyz, 1.0)).xyz;
  #endif
  float nxPhase = dot(nxRoot.xz, vec2(0.71, 0.53));
  float nxGust = 0.55 + 0.45 * sin(uTime * 0.9 + nxPhase * 0.35);
  float nxWave = sin(uTime * 2.3 + nxPhase) * 0.6 + sin(uTime * 4.1 + nxPhase * 1.9) * 0.25;
  float nxBend = uWindAmt * max(position.y, 0.0) * (0.25 + uWindStrength * 1.4) * (nxGust + nxWave * 0.5);
  mvPosition.xz += normalize(uWind.xz + 1e-4) * nxBend;
}
#endif
#ifdef NX_WATER
  mvPosition.y += (sin(uTime * 1.1 + mvPosition.x * 0.9 + mvPosition.z * 0.5) + sin(uTime * 1.7 - mvPosition.z * 1.3)) * 0.0175;
  vNxDepth = aDepth;
#endif
vNxWorld = (modelMatrix * mvPosition).xyz;
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;
`,f_=`
uniform float uTime;
uniform float uSnow;
uniform float uWet;
uniform float uRain;
uniform float uCloudShadow;
uniform vec2 uCloudOffset;
uniform float uCloudScale;
uniform float uLamps;
uniform float uLampOnly;
uniform vec3 uGlint;
uniform vec3 uSnowColor;
uniform float uTexture;
uniform float uNoiseAmt;
uniform float uNoiseScale;
uniform float uSnowAffect;
uniform float uWetAffect;
uniform float uGlow;
uniform float uClipOn;
uniform float uClipY;
varying vec3 vNxWorld;
varying vec3 vNxWorldNormal;
layout(location = 1) out highp vec4 gNormal;
#ifdef NX_WATER
uniform vec3 uShallow;
uniform vec3 uDeep;
uniform vec3 uFoam;
uniform float uDeepAt;
varying float vNxDepth;
#endif
#ifdef NX_MIRROR
uniform sampler2D uMirror;
uniform mat4 uMirrorMatrix;
uniform float uMirrorOn;
uniform vec3 uSkyRefl;
uniform float uReflect;
uniform float uReflectWet;
uniform float uPuddles;
#endif
#ifdef NX_WINDOWS
uniform vec2 uWinSize;
uniform vec2 uWinOffset;
uniform vec2 uWinFrac;
uniform float uWinBase;
uniform float uWinTop;
uniform float uWinLit;
uniform vec3 uWinWarm;
uniform vec3 uWinCool;
uniform vec3 uWinGlass;
float nxWinOn = 0.0;
vec3 nxWinCol = vec3(0.0);
#endif
float nxHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float nxNoise(vec3 x) {
  vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(nxHash(i), nxHash(i + vec3(1, 0, 0)), f.x), mix(nxHash(i + vec3(0, 1, 0)), nxHash(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(nxHash(i + vec3(0, 0, 1)), nxHash(i + vec3(1, 0, 1)), f.x), mix(nxHash(i + vec3(0, 1, 1)), nxHash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
float nxFbm(vec2 p) { return nxNoise(vec3(p, 1.7)) * 0.55 + nxNoise(vec3(p * 2.1, 4.3)) * 0.3 + nxNoise(vec3(p * 4.3, 9.1)) * 0.15; }
`,d_=`
if (uClipOn > 0.5 && vNxWorld.y < uClipY) discard;
{
  float nxA = nxNoise(vNxWorld * uNoiseScale);
  float nxB = nxNoise(vNxWorld * uNoiseScale * 2.9 + 7.3);
  diffuseColor.rgb *= 1.0 + ((nxA * 0.6 + nxB * 0.4) - 0.5) * uNoiseAmt * uTexture;
#ifdef NX_WATER
  float nxD = clamp(vNxDepth / uDeepAt, 0.0, 1.0);
  vec3 nxW = mix(uShallow, uDeep, smoothstep(0.0, 1.0, nxD));
  float nxWave = nxNoise(vec3(vNxWorld.xz * vec2(0.8, 1.6) + vec2(uTime * 0.18, uTime * 0.05), uTime * 0.12));
  nxW *= 1.0 + step(0.66, nxWave) * 0.16 - step(nxWave, 0.3) * 0.08;
  float nxShore = 0.16 + 0.06 * sin(uTime * 1.4 + vNxWorld.x * 2.1 + vNxWorld.z * 1.3);
  float nxFoam = 1.0 - smoothstep(nxShore * 0.45, nxShore, vNxDepth);
  vec2 nxCell = floor(vNxWorld.xz * 1.6);
  vec2 nxLocal = fract(vNxWorld.xz * 1.6) - 0.5;
  float nxSeed = nxHash(vec3(nxCell, 3.1));
  float nxT = fract(uTime * 0.9 + nxSeed);
  vec2 nxC = (vec2(nxHash(vec3(nxCell, 5.0)), nxHash(vec3(nxCell, 8.0))) - 0.5) * 0.4;
  float nxR = abs(length(nxLocal - nxC) - nxT * 0.4);
  float nxRing = (1.0 - smoothstep(0.0, 0.05, nxR)) * (1.0 - nxT) * step(nxSeed, uRain * 1.2) * uRain;
  nxW = mix(nxW, uFoam, clamp(nxFoam * 0.9 + nxRing * 0.7, 0.0, 1.0));
  diffuseColor.rgb = nxW;
  diffuseColor.a *= mix(0.7, 0.94, smoothstep(0.0, 0.7, vNxDepth));
#endif
#ifdef NX_WINDOWS
  {
    vec3 wn = vNxWorldNormal;
    if (abs(wn.y) < 0.4 && vNxWorld.y > uWinBase && vNxWorld.y < uWinTop) {
      float hc = abs(wn.x) > abs(wn.z) ? vNxWorld.z - uWinOffset.y : vNxWorld.x - uWinOffset.x;
      vec2 g = vec2(hc, vNxWorld.y - uWinBase) / uWinSize;
      vec2 cell = floor(g);
      vec2 f = fract(g) - 0.5;
      if (abs(f.x) < uWinFrac.x * 0.5 && abs(f.y) < uWinFrac.y * 0.5) {
        float face = floor(dot(wn, vec3(1.0, 0.0, 2.0)) + 0.5);
        float id = nxHash(vec3(cell, face + 17.0));
        float id2 = nxHash(vec3(cell.yx, face + 31.0));
        diffuseColor.rgb = uWinGlass;
        nxWinOn = step(id, uWinLit) * smoothstep(id * 0.95, id * 0.95 + 0.05, uLamps * uWinLit + 0.001);
        nxWinCol = id2 < 0.16 ? uWinCool * (0.7 + 0.3 * sin(uTime * (6.0 + id * 9.0) + id * 40.0)) : uWinWarm * (0.8 + 0.35 * id2);
      }
    }
  }
#endif
  float nxWet = uWet * uWetAffect;
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * diffuseColor.rgb * 1.5, nxWet * 0.3);
  diffuseColor.rgb *= 1.0 - 0.25 * nxWet;
  float nxUp = clamp(vNxWorldNormal.y, 0.0, 1.0) * (0.45 + 0.55 * nxA);
  float nxCover = uSnow * uSnowAffect;
  float nxSnowMask = smoothstep(1.0 - nxCover, 1.05 - nxCover, nxUp);
  diffuseColor.rgb = mix(diffuseColor.rgb, uSnowColor * (0.93 + 0.1 * nxB), nxSnowMask);
}
`,p_=`
  totalEmissiveRadiance *= mix(1.0, uLamps, uLampOnly);      // (changed for cat-fishing) a uniform, not a define: one shader for lamps and everything else
#ifdef NX_WINDOWS
  totalEmissiveRadiance += nxWinCol * nxWinOn;
#endif
#ifdef NX_WATER
  {
    float nxG = nxNoise(vec3(vNxWorld.xz * vec2(2.2, 4.4), uTime * 0.9));
    totalEmissiveRadiance += uGlint * step(0.955, nxG) * 0.32 * smoothstep(0.1, 0.5, vNxDepth);
  }
#endif
  totalEmissiveRadiance *= uGlow;
`,m_=`
{
  float nxCl = nxFbm(vNxWorld.xz * uCloudScale + uCloudOffset);
  outgoingLight -= reflectedLight.directDiffuse * smoothstep(0.5, 0.62, nxCl) * uCloudShadow;
}
#ifdef NX_MIRROR
{
  vec4 nxRp = uMirrorMatrix * vec4(vNxWorld, 1.0);
  vec2 nxRuv = nxRp.xy / nxRp.w * 0.5 + 0.5;
  #ifdef NX_WATER
  nxRuv.x += (nxNoise(vec3(vNxWorld.xz * vec2(1.5, 3.0), uTime * 0.7)) - 0.5) * 0.012;
  #endif
  vec4 nxRc = texture2D(uMirror, nxRuv);
  if (uPuddles > 0.0) {
    // wet asphalt: smear the reflection vertically into streaks
    vec2 nxSt = vec2(0.0, 0.0065);
    nxRc = nxRc * 0.34 + texture2D(uMirror, nxRuv + nxSt) * 0.26 + texture2D(uMirror, nxRuv + nxSt * 2.0) * 0.22 + texture2D(uMirror, nxRuv + nxSt * 3.2) * 0.18;
  }
  vec3 nxRefl = mix(uSkyRefl, nxRc.rgb, clamp(nxRc.a, 0.0, 1.0));
  float nxPud = mix(1.0, smoothstep(0.42, 0.56, nxFbm(vNxWorld.xz * 0.8 + 3.0)), uPuddles);
  float nxRk = clamp((uReflect + uReflectWet * uWet * nxPud) * uMirrorOn, 0.0, 0.95);
  outgoingLight = mix(outgoingLight, nxRefl, nxRk);
}
#endif
`,g_=`
gNormal = vec4(normalize(normal) * 0.5 + 0.5, 1.0);
`;function x_(n){let t=this.userData.nx;Object.assign(n.uniforms,Jt,t.uniforms),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+c_).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
`+h_).replace("#include <project_vertex>",u_),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+f_).replace("#include <color_fragment>",`#include <color_fragment>
`+d_).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+p_).replace("#include <opaque_fragment>",m_+`
#include <opaque_fragment>`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
`+g_)}var Ko=(n,t)=>new Et(n??t);function me(n="#ffffff",t={}){let e=new qc({color:n,gradientMap:l_[t.ramp||"soft"],vertexColors:!!t.vertexColors,emissive:t.emissive||"#000000",emissiveIntensity:t.emissiveIntensity??1,transparent:!!t.transparent,opacity:t.opacity??1,side:t.side??Bi,depthWrite:t.depthWrite??!0}),i=t.windows||{};return e.userData.nx={uniforms:{uNoiseAmt:{value:t.noise??.14},uNoiseScale:{value:t.noiseScale??2.4},uSnowAffect:{value:t.snow??1},uWetAffect:{value:t.wet??1},uWindAmt:{value:t.wind??0},uGlow:{value:t.glow??1},uLampOnly:{value:t.lamp?1:0},uShallow:{value:Ko(t.shallow,"#58c7c4")},uDeep:{value:Ko(t.deep,"#1f548f")},uFoam:{value:Ko(t.foam,"#e9f7ff")},uDeepAt:{value:t.deepAt??1.1},uReflect:{value:t.reflect??.35},uReflectWet:{value:t.reflectWet??0},uPuddles:{value:t.puddles??0},uWinSize:{value:new Qt(...i.size||[.55,.62])},uWinOffset:{value:new Qt(...i.offset||[0,0])},uWinFrac:{value:new Qt(...i.frac||[.5,.52])},uWinBase:{value:i.base??0},uWinTop:{value:i.top??100},uWinLit:{value:i.lit??.72},uWinWarm:{value:Ko(i.warm,"#ffbf6a").multiplyScalar(i.power??3.2)},uWinCool:{value:Ko(i.cool,"#8fb8ff").multiplyScalar((i.power??3.2)*.8)},uWinGlass:{value:Ko(i.glass,"#2a3247")}}},t.wind&&(e.defines.NX_WIND=""),t.water&&(e.defines.NX_WATER=""),t.mirror&&(e.defines.NX_MIRROR="",e.userData.mirror=!0),t.windows&&(e.defines.NX_WINDOWS=""),e.onBeforeCompile=x_,e.customProgramCacheKey=()=>"nx-toon-2",e}function Dg(n){if(!(!n.isMesh||!n.geometry))for(let t of Array.isArray(n.material)?n.material:[n.material]){if(!t?.userData?.nx||"NX_WATER"in t.defines)continue;t.vertexColors=!0,t.defines.NX_WIND="";let e=n.geometry;e.attributes.color||e.setAttribute("color",new ie(new Uint8Array(e.attributes.position.count*3).fill(255),3,!0)),n.isInstancedMesh&&!n.instanceColor&&(n.instanceColor=new Ur(new Uint8Array(n.instanceMatrix.count*3).fill(255),3,!0))}}function Qe({vertexShader:n,fragmentShader:t,uniforms:e={},blending:i=Zs,side:s=Bi,depthTest:r=!0}){return new $n({vertexShader:n,fragmentShader:`layout(location = 1) out highp vec4 gNormal;
`+t,uniforms:e,transparent:!0,depthWrite:!1,depthTest:r,blending:i,side:s})}var H0=n=>n<=.04045?n/12.92:Math.pow((n+.055)/1.055,2.4),V0=n=>n<=.0031308?n*12.92:1.055*Math.pow(n,.4166666666666667)-.055,qa=(n,t,e)=>Math.min(e,Math.max(t,n));function eh(n){let t=parseInt(n.replace("#",""),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]}function y_(n){return"#"+n.map(t=>Math.round(qa(t,0,1)*255).toString(16).padStart(2,"0")).join("")}function G0([n,t,e]){let i=H0(n),s=H0(t),r=H0(e),o=Math.cbrt(.4122214708*i+.5363325363*s+.0514459929*r),a=Math.cbrt(.2119034982*i+.6806995451*s+.1073969566*r),l=Math.cbrt(.0883024619*i+.2817188376*s+.6299787005*r);return[.2104542553*o+.793617785*a-.0040720468*l,1.9779984951*o-2.428592205*a+.4505937099*l,.0259040371*o+.7827717662*a-.808675766*l]}function Lg([n,t,e]){let i=(n+.3963377774*t+.2158037573*e)**3,s=(n-.1055613458*t-.0638541728*e)**3,r=(n-.0894841775*t-1.291485548*e)**3;return[V0(4.0767416621*i-3.3077115913*s+.2309699292*r),V0(-1.2684380046*i+2.6097574011*s-.3413193965*r),V0(-.0041960863*i-.7034186147*s+1.707614701*r)]}function A_(n,t,e){for(let i=t;i>=0;i-=.005){let s=e*Math.PI/180,r=Lg([n,i*Math.cos(s),i*Math.sin(s)]);if(r.every(o=>o>=-.001&&o<=1.001))return r.map(o=>qa(o,0,1))}return Lg([n,0,0]).map(i=>qa(i,0,1))}function Ug(n,t,e){let i=(t-n+540)%360-180;return n+qa(i,-Math.abs(e),Math.abs(e))}function th(n,{steps:t=5,shift:e=22,extras:i=["#0f111a","#f6f3ea"]}={}){let s=[];for(let o of n){let[a,l,c]=G0(eh(o)),h=Math.hypot(l,c),u=Math.atan2(c,l)*180/Math.PI;for(let f=0;f<t;f++){let p=t===1?.5:f/(t-1),g=qa(a+(p-.58)*.6,.1,.97),y=p<.5?Ug(u,268,e*(.5-p)*2):Ug(u,88,e*(p-.5)*2),m=h*(.82+.32*(1-Math.abs(p-.45)*2));s.push(y_(A_(g,m,y)))}}s.push(...i);let r=[];for(let o of s){let a=G0(eh(o));r.some(l=>Math.hypot(l.lab[0]-a[0],l.lab[1]-a[1],l.lab[2]-a[2])<.018)||r.push({hex:o,lab:a})}return r.slice(0,48).map(o=>o.hex)}var W0={Harbour:th(["#68ad52","#3d7a4b","#e3c690","#8d919c","#9a6a46","#c9533f","#3f8fc2","#86b8e8","#ffc66e","#27305f"]),Autumn:th(["#c8752f","#a8402f","#e7b44c","#6f7d3a","#7a5a43","#8e8a96","#4b7fa6","#f2d2a0","#2c2a4a"]),Winter:th(["#e7eef8","#9fb7d4","#5f7fa8","#3b4f7a","#7e5b48","#2f5d4f","#d8a35c","#a83f3f","#1c2240"]),Neon:th(["#ff3d8b","#7b3dff","#2ee6d6","#ffd23d","#3d5bff","#24263d","#8a8fa8","#ff8a3d"])};function Ng(n){let t=[],e=[];for(let i of n.slice(0,48))t.push(G0(eh(i))),e.push(eh(i));return{lab:t,rgb:e,size:t.length}}var v_={none:0,levels:1,palette:2},w_=()=>({pixelSize:4,quantize:"levels",levels:14,palette:"Harbour",dither:.55,outline:.5,highlight:.3,edge:.3,bloom:.9,bloomThreshold:2.4,exposure:1,contrast:1.06,saturation:1.12,vignette:.22,texture:1});var nh=class{constructor(t){this.canvas=t;let e=this.renderer=new Hc({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"});e.setPixelRatio(1),e.debug.checkShaderErrors=!1,e.shadowMap.enabled=!0,e.shadowMap.type=sg,e.shadowMap.autoUpdate=!1,e.localClippingEnabled=!0,e.toneMapping=$i,this.look=w_(),this.out={w:1920,h:1080},this.low={w:0,h:0,ps:0},this.camera=new $s(-1,1,1,-1,.5,160),this.camera.layers.enableAll(),this.view={target:new tt,size:16,azimuth:45,elevation:30,zoom:1,snap:!0},this.depthRange=159.5,this.mirror=null,this.mirrorCam=new $s(-1,1,1,-1,.5,160),this.mirrorCam.layers.set(0),this._clip=[new Ni(new tt(0,1,0),0)],this._quadScene=new zo,this._quadCam=new $s(-1,1,1,-1,0,1),this._quad=new Pe(new Wn(2,2)),this._quad.frustumCulled=!1,this._quadScene.add(this._quad);let i=(o,a)=>new $n({vertexShader:Tg,fragmentShader:o,uniforms:a,depthTest:!1,depthWrite:!1}),s=()=>({value:new Qt}),r=()=>({value:new Et});this.mBright=i(Rg,{tColor:{value:null},uSrc:s(),uThreshold:{value:2.4}}),this.mBlur=i(Cg,{tSrc:{value:null},uDir:s(),uSize:s()}),this.mDown=i(Ig,{tSrc:{value:null},uSize:s()}),this.mComposite=i(kg,{tColor:{value:null},tNormal:{value:null},tDepth:{value:null},tBloomA:{value:null},tBloomB:{value:null},uRes:s(),uDepthRange:{value:1},uOutline:{value:.5},uHighlight:{value:.3},uEdge:{value:.3},uBloom:{value:1},uSkyTop:r(),uSkyBottom:r(),uStars:{value:0},uTime:{value:0},uFog:{value:0},uFogColor:r(),uFlash:{value:0},uExposure:{value:1},uContrast:{value:1},uSaturation:{value:1},uTint:{value:new Et(1,1,1)},uVignette:{value:0},uMode:{value:1},uLevels:{value:14},uDither:{value:.5},uPalLab:{value:Array.from({length:48},()=>new tt)},uPalRgb:{value:Array.from({length:48},()=>new tt)},uPalSize:{value:0},uMilky:{value:0},uAurora:{value:0},uMoon:{value:0},uMoonPos:{value:new Qt(.82,.8)},uMoonPhase:{value:.5},uMoonLow:{value:0}}),this.mUpscale=i(Pg,{tPix:{value:null},uPixel:{value:4},uLow:s()}),this.setOutput(1920,1080),this.applyLook()}setOutput(t,e){this.out={w:t,h:e},this.renderer.setSize(t,e,!1),this._alloc()}applyLook(){let t=this.look;Math.round(t.pixelSize)!==this.low.ps&&this._alloc(),Jt.uTexture.value=t.texture;let e=Ng(W0[t.palette]||W0.Harbour),i=this.mComposite.uniforms;e.lab.forEach((s,r)=>i.uPalLab.value[r].set(s[0],s[1],s[2])),e.rgb.forEach((s,r)=>i.uPalRgb.value[r].set(s[0],s[1],s[2])),i.uPalSize.value=e.size}_alloc(){let t=Math.max(1,Math.round(this.look.pixelSize)),e=Math.ceil(this.out.w/t),i=Math.ceil(this.out.h/t);this.low={w:e,h:i,ps:t},[this.rtScene,this.rtHalfA,this.rtHalfB,this.rtQA,this.rtQB,this.rtPix,this.rtMirror].forEach(h=>h&&h.dispose()),this.rtMirror=new Rn(e,i,{minFilter:Be,magFilter:Be,generateMipmaps:!1,type:Is,depthBuffer:!0}),Jt.uMirror.value=this.rtMirror.texture;let s={minFilter:Be,magFilter:Be,generateMipmaps:!1};this.rtScene=new Rn(e,i,{...s,type:Is,count:2,depthBuffer:!0}),this.rtScene.depthTexture=new Fo(e,i);let r={minFilter:hi,magFilter:hi,generateMipmaps:!1,type:Is,depthBuffer:!1},o=Math.max(1,Math.ceil(e/2)),a=Math.max(1,Math.ceil(i/2)),l=Math.max(1,Math.ceil(o/2)),c=Math.max(1,Math.ceil(a/2));this.rtHalfA=new Rn(o,a,r),this.rtHalfB=new Rn(o,a,r),this.rtQA=new Rn(l,c,r),this.rtQB=new Rn(l,c,r),this.rtPix=new Rn(e,i,{...s,depthBuffer:!1}),this.mComposite.uniforms.uRes.value.set(e,i),this.mUpscale.uniforms.uLow.value.set(e,i),this.mUpscale.uniforms.uPixel.value=t}_updateCamera(){let t=this.view,e=this.camera,i=this.low,s=t.size/t.zoom,r=s*i.w/i.h;e.left=-r/2,e.right=r/2,e.top=s/2,e.bottom=-s/2,e.near=.5,e.far=160,e.updateProjectionMatrix();let o=ei.degToRad(t.azimuth),a=ei.degToRad(t.elevation),l=new tt(Math.sin(o)*Math.cos(a),Math.sin(a),Math.cos(o)*Math.cos(a));if(e.position.copy(t.target).addScaledVector(l,70),e.up.set(0,1,0),e.lookAt(t.target),e.updateMatrixWorld(),t.snap){let c=s/i.h,h=new tt().setFromMatrixColumn(e.matrixWorld,0),u=new tt().setFromMatrixColumn(e.matrixWorld,1),f=e.position.dot(h),p=e.position.dot(u);e.position.addScaledVector(h,Math.round(f/c)*c-f).addScaledVector(u,Math.round(p/c)*c-p),e.updateMatrixWorld()}this.depthRange=e.far-e.near}_pass(t,e){this._quad.material=t,this.renderer.setRenderTarget(e),this.renderer.render(this._quadScene,this._quadCam)}_blur(t,e,i){let s=this.mBlur.uniforms;s.uSize.value.set(t.width,t.height),s.tSrc.value=t.texture,s.uDir.value.set(i,0),this._pass(this.mBlur,e),s.tSrc.value=e.texture,s.uDir.value.set(0,i),this._pass(this.mBlur,t)}raycaster(t,e){let i=new Qc;return i.setFromCamera(new Qt(t*2-1,-(e*2-1)),this.camera),i}prepareScene(t){t.updateMatrixWorld(!0);let e=new tt,i=s=>{for(let r=s;r;r=r.parent)if(r.userData?.noMirror)return!0;return!1};t.traverse(s=>{if(!s.material)return;Dg(s);let r=Array.isArray(s.material)?s.material:[s.material];if(r.some(l=>l?.userData?.mirror)){s.layers.set(1);return}if(!s.isMesh||s.isInstancedMesh||!s.geometry)return;s.geometry.boundingSphere||s.geometry.computeBoundingSphere(),s.getWorldScale(e);let o=(s.geometry.boundingSphere?.radius??1)*Math.max(e.x,e.y,e.z),a=r.some(l=>l?.emissive&&l.emissive.getHex()!==0&&(l.emissiveIntensity??0)>.5);o<.12&&!a&&(s.castShadow=!1),s.layers.mask===1&&!a&&(o<.2||i(s))&&s.layers.set(2)})}async prepare(t,e=!1){let i=this.renderer,s=new Set,r=[];this._updateCamera(),i.setRenderTarget(this.rtScene);let o=a=>{if(!(a.isMesh||a.isPoints||a.isLine||a.isSprite)||!a.layers.test(this.camera.layers))return;let l=a.material.uuid+!!a.isInstancedMesh+!!a.instanceColor;s.has(l)||(s.add(l),r.push(i.compileAsync(a,this.camera,t)))};if(e?t.traverse(o):t.traverseVisible(o),!e)for(let[a,l]of[[this.mBright,this.rtHalfA],[this.mBlur,this.rtHalfB],[this.mDown,this.rtQA],[this.mComposite,this.rtPix],[this.mUpscale,null]])this._quad.material=a,i.setRenderTarget(l),r.push(i.compileAsync(this._quadScene,this._quadCam));if(i.setRenderTarget(null),await Promise.all(r),!i.extensions.has("KHR_parallel_shader_compile"))for(let a of i.info.programs)a.tried||(a.tried=!0,a.getUniforms(),await new Promise(l=>setTimeout(l)))}keep(){let t=this.renderer.info.programs;if(t.length!==this._kept){for(let e of t)e.kept||(e.kept=!0,e.usedTimes++);this._kept=t.length}}_renderMirror(t){let e=this.renderer,i=this.camera,s=this.mirrorCam,r=this.mirror.y;s.left=i.left,s.right=i.right,s.top=i.top,s.bottom=i.bottom,s.near=i.near,s.far=i.far,s.updateProjectionMatrix();let o=i.getWorldDirection(new tt);o.y=-o.y,s.position.set(i.position.x,2*r-i.position.y,i.position.z),s.up.set(0,-1,0),s.lookAt(s.position.clone().add(o)),s.updateMatrixWorld(),Jt.uMirrorMatrix.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Jt.uClipOn.value=1,Jt.uClipY.value=r+.02,e.setRenderTarget(this.rtMirror),e.setClearColor(0,0),e.clear(),e.render(t,s),Jt.uClipOn.value=0}render(t,e){let i=this.renderer,s=this.look;if(this._updateCamera(),this._frame=(this._frame||0)+1,i.shadowMap.needsUpdate=this._frame%4===1,this.mirror){let l=e?.hemi,c=l?l.intensity:0;l&&(l.intensity=c*1.5),this._renderMirror(t),l&&(l.intensity=c),Jt.uMirrorOn.value=1}else Jt.uMirrorOn.value=0;i.setRenderTarget(this.rtScene),i.setClearColor(0,0),i.clear(),i.render(t,this.camera);let r=s.bloom>.001;if(r){let l=this.mBright.uniforms;l.tColor.value=this.rtScene.textures[0],l.uSrc.value.set(this.low.w,this.low.h),l.uThreshold.value=s.bloomThreshold,this._pass(this.mBright,this.rtHalfA),this._blur(this.rtHalfA,this.rtHalfB,1),this.mDown.uniforms.tSrc.value=this.rtHalfA.texture,this.mDown.uniforms.uSize.value.set(this.rtQA.width,this.rtQA.height),this._pass(this.mDown,this.rtQA),this._blur(this.rtQA,this.rtQB,1),this._blur(this.rtQA,this.rtQB,2)}let o=this.mComposite.uniforms,a=e.post;o.tColor.value=this.rtScene.textures[0],o.tNormal.value=this.rtScene.textures[1],o.tDepth.value=this.rtScene.depthTexture,o.tBloomA.value=this.rtHalfA.texture,o.tBloomB.value=this.rtQA.texture,o.uDepthRange.value=this.depthRange,o.uOutline.value=s.outline,o.uHighlight.value=s.highlight,o.uEdge.value=s.edge,o.uBloom.value=r?s.bloom:0,o.uSkyTop.value.copy(a.skyTop),o.uSkyBottom.value.copy(a.skyBottom),o.uStars.value=a.stars,o.uTime.value=e.time,o.uFog.value=a.fog,o.uFogColor.value.copy(a.fogColor),o.uFlash.value=a.flash,o.uExposure.value=s.exposure*a.exposure,o.uContrast.value=s.contrast,o.uSaturation.value=s.saturation,o.uTint.value.copy(a.tint).convertLinearToSRGB(),o.uVignette.value=s.vignette,o.uMode.value=v_[s.quantize]??1,o.uLevels.value=s.levels,o.uDither.value=s.dither,o.uMilky.value=a.milky??0,o.uAurora.value=a.aurora??0,o.uMoon.value=a.moon??0,a.moonPos&&o.uMoonPos.value.copy(a.moonPos),o.uMoonPhase.value=a.moonPhase??.5,o.uMoonLow.value=a.moonLow??0,this._pass(this.mComposite,this.rtPix),this.mUpscale.uniforms.tPix.value=this.rtPix.texture,this._pass(this.mUpscale,null)}};function Ya(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new fe,c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let p=n[f].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Bg(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let y=0;y<o[h].length;++y)p.push(o[h][y][f]);let g=Bg(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Bg(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ie(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,p=h.count;f<p;f++)for(let g=0;g<e;g++){let y=h.getComponent(f,g);a.setComponent(f+u,g,y)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var ih={clear:{clouds:.08,rain:0,snow:0,fog:0,wind:.25,storm:0},cloudy:{clouds:.8,rain:0,snow:0,fog:.06,wind:.45,storm:0},rain:{clouds:.92,rain:.7,snow:0,fog:.1,wind:.55,storm:0},storm:{clouds:1,rain:1,snow:0,fog:.14,wind:1,storm:1},snow:{clouds:.85,rain:0,snow:.85,fog:.12,wind:.3,storm:0},fog:{clouds:.45,rain:0,snow:0,fog:.5,wind:.08,storm:0}},b_=[{h:0,sun:"#000000",sunI:0,sky:"#3a4a86",gnd:"#1c2033",amb:.68,top:"#060815",bot:"#162050",tint:"#9fb2ff",exp:1.35,stars:1,night:1},{h:4.6,sun:"#000000",sunI:0,sky:"#3a4a86",gnd:"#1c2033",amb:.68,top:"#070a1a",bot:"#1b2558",tint:"#a4b4ff",exp:1.3,stars:1,night:1},{h:5.6,sun:"#ff8a5c",sunI:0,sky:"#6a6aa8",gnd:"#3b3040",amb:.6,top:"#1e2558",bot:"#e9876c",tint:"#ffc9b8",exp:1.15,stars:.35,night:.6},{h:6.6,sun:"#ffa86e",sunI:1.3,sky:"#a9b8e8",gnd:"#5e5048",amb:.62,top:"#4c74c8",bot:"#ffc39a",tint:"#fff0e2",exp:1,stars:0,night:.12},{h:8.5,sun:"#fff0d4",sunI:2,sky:"#bcd6ff",gnd:"#6a6650",amb:.68,top:"#4f8fe6",bot:"#cde6ff",tint:"#ffffff",exp:1,stars:0,night:0},{h:12,sun:"#fffaf0",sunI:2.25,sky:"#c4dbff",gnd:"#6e6a52",amb:.72,top:"#4489e8",bot:"#d2eaff",tint:"#ffffff",exp:1,stars:0,night:0},{h:16,sun:"#ffeccc",sunI:2.1,sky:"#c2d6f6",gnd:"#6e6450",amb:.68,top:"#4a86e0",bot:"#d8e6f8",tint:"#fffaf2",exp:1,stars:0,night:0},{h:18.1,sun:"#ffb46a",sunI:1.7,sky:"#c4a9c6",gnd:"#6a4c3c",amb:.6,top:"#5a72c2",bot:"#ffb98c",tint:"#ffe6cc",exp:1,stars:0,night:.05},{h:19.1,sun:"#ff7444",sunI:.5,sky:"#7c6a9e",gnd:"#3c2c35",amb:.55,top:"#2d3678",bot:"#ff8c68",tint:"#ffc4b4",exp:1.08,stars:.15,night:.45},{h:20.3,sun:"#000000",sunI:0,sky:"#3e4884",gnd:"#20233a",amb:.62,top:"#0d1232",bot:"#373c78",tint:"#a0b0ff",exp:1.25,stars:.8,night:.92},{h:24,sun:"#000000",sunI:0,sky:"#3a4a86",gnd:"#1c2033",amb:.68,top:"#060815",bot:"#162050",tint:"#9fb2ff",exp:1.35,stars:1,night:1}],Og=["sun","sky","gnd","top","bot","tint"],Fg=["sunI","amb","exp","stars","night"],sh=b_.map(n=>{let t={h:n.h};return Og.forEach(e=>t[e]=new Et(n[e])),Fg.forEach(e=>t[e]=n[e]),t}),qn=n=>new Et(n),Cn={moon:qn("#9fb4ff"),overTopDay:qn("#7f8a9c"),overBotDay:qn("#b8c0cc"),overTopNight:qn("#0c0e16"),overBotNight:qn("#20242f"),overSkyDay:qn("#9aa4b4"),overSkyNight:qn("#2a3040"),fogDay:qn("#d3d8df"),fogNight:qn("#2a3042"),grade:qn("#dfe5ee"),white:qn("#f4f6fb"),rainGrey:qn("#a3abba"),stormGrey:qn("#5f6676"),rainDay:qn("#c3d0e2"),rainNight:qn("#4a5778")},M_=new tt(Math.sin(-.35)*Math.cos(.87),Math.sin(.87),Math.cos(-.35)*Math.cos(.87)).normalize(),rh=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function __(n,t){n=(n%24+24)%24;let e=0;for(;e<sh.length-2&&n>=sh[e+1].h;)e++;let i=sh[e],s=sh[e+1],r=(n-i.h)/(s.h-i.h);return r=r*r*(3-2*r),Og.forEach(o=>t[o].lerpColors(i[o],s[o],r)),Fg.forEach(o=>t[o]=i[o]+(s[o]-i[o])*r),t}function E_(n,t){let e=ei.clamp((n-6)/13.399999999999999,0,1),i=ei.degToRad(5+Math.sin(Math.PI*e)*50),s=ei.degToRad(-50+190*e);return t.set(Math.sin(s)*Math.cos(i),Math.sin(i),Math.cos(s)*Math.cos(i))}var oh=class{constructor(){this.hour=10,this.cycle=!1,this.dayLength=150,this.tween=null,this.weather="clear",this.target={...ih.clear},this.cur={...ih.clear},this.wet=0,this.snowCover=0,this.lamps=0,this.lampsOverride=null,this.flash=0,this._flash2=0,this.fireflies=0,this.night=0,this.daylight=1,this.time=0,this.nextBolt=2,this.onThunder=null,this.windDir=new Qt(.85,.53).normalize(),this.center=new tt,this.k={sun:new Et,sky:new Et,gnd:new Et,top:new Et,bot:new Et,tint:new Et,sunI:0,amb:0,exp:1,stars:0,night:0},this.post={skyTop:new Et,skyBottom:new Et,stars:0,fog:0,fogColor:new Et,flash:0,tint:new Et(1,1,1),exposure:1,milky:0,aurora:0,moon:0,moonPos:new Qt(.82,.8)},this.sky={milky:0,aurora:0,moon:.9,moonPos:[.82,.8]},this.auroraOn=!1,this._aurora=0,this.key=new Wo("#ffffff",2),this.key.castShadow=!0,this.key.shadow.mapSize.set(2048,2048),this.key.shadow.bias=-6e-4,this.key.shadow.normalBias=.04,this.hemi=new Xc("#c4dbff","#6e6a52",.7),this.group=new ae,this.group.add(this.key,this.key.target,this.hemi),this.fx=null,this._v=new tt,this._c1=new Et,this._c2=new Et}attach(t,e){this.info=e,t.add(this.group),this.fx&&(this.group.remove(this.fx.group),this.fx.dispose()),this.fx=B_(e),this.group.add(this.fx.group);let i=e.size*.8;Object.assign(this.key.shadow.camera,{left:-i,right:i,top:i,bottom:-i,near:1,far:90}),this.key.shadow.camera.updateProjectionMatrix()}setWeather(t,e=!1){ih[t]&&(this.weather=t,this.target={...ih[t]},e&&(this._snap=!0,this.cur={...this.target},this.wet=this.cur.rain>.15?1:0,this.snowCover=this.cur.snow>.2?1:0))}setHour(t){this.tween=null,this.hour=(t%24+24)%24,this._snap=!0}goToHour(t,e=2.8){let i=this.hour,s=((t-i)%24+24)%24;s<.02||(this.tween={from:i,dist:s,t:0,dur:Math.max(.4,e*(.45+s/24))})}update(t){if(this.time+=t,this.tween){let m=this.tween;m.t=Math.min(1,m.t+t/m.dur);let d=m.t<.5?4*m.t**3:1-(-2*m.t+2)**3/2;this.hour=(m.from+m.dist*d)%24,m.t>=1&&(this.tween=null)}else this.cycle&&(this.hour=(this.hour+t*24/this.dayLength)%24);let e=this.cur,i=this.target,s=1-Math.exp(-t*.9);for(let m in i)e[m]+=(i[m]-e[m])*s;let r=e.rain>.15;this.wet+=((r?1:0)-this.wet)*(1-Math.exp(-t*(r?.6:.12))),e.snow>.2?this.snowCover=Math.min(1,this.snowCover+t*.11*e.snow):this.snowCover=Math.max(0,this.snowCover-t*.05);let o=__(this.hour,this.k);this.night=o.night,this.daylight=1-o.night;let a=(.55+.3*e.rain+.1*e.storm)*e.clouds,l=o.sunI*(1-a)*(1-.35*e.fog),c=.65*rh(.55,.95,o.night)*(1-.85*e.clouds),h=o.sunI>.02,u=h?E_(this.hour,this._v):this._v.copy(M_);this.key.position.copy(this.center).addScaledVector(u,40),this.key.target.position.copy(this.center),this.key.color.copy(h?o.sun:Cn.moon),this.key.intensity=h?l:c,this._c1.lerpColors(Cn.overSkyDay,Cn.overSkyNight,o.night),this.hemi.color.copy(o.sky).lerp(this._c1,e.clouds*.6),this.hemi.groundColor.copy(o.gnd),this.hemi.intensity=o.amb*(1+.35*e.clouds+.25*e.snow)*(1-.3*e.storm)+this.flash*1.6,e.storm>.6&&(this.nextBolt-=t,this.nextBolt<=0&&(this.flash=1,this._flash2=.12+Math.random()*.1,this.nextBolt=3.5+Math.random()*7,this.onThunder?.(.35+Math.random()*1.4,.6+Math.random()*.4),this.fx?.bolt())),this._flash2>0&&(this._flash2-=t,this._flash2<=0&&(this.flash=Math.max(this.flash,.75))),this.flash*=Math.exp(-t*10);let f=o.night+e.clouds*.22+e.storm*.2+e.fog*.15,p=this.lampsOverride??rh(.3,.6,f);this.lamps=this._snap?p:this.lamps+(p-this.lamps)*(1-Math.exp(-t*2.2)),this._snap=!1,this.fireflies=o.night*(1-e.rain)*(1-e.snow)*(1-e.storm)*(1-.6*e.fog);let g=this.post;this._c1.lerpColors(Cn.overTopDay,Cn.overTopNight,o.night),this._c2.lerpColors(Cn.overBotDay,Cn.overBotNight,o.night),g.skyTop.copy(o.top).lerp(this._c1,e.clouds*.85).multiplyScalar(1-.35*e.storm),g.skyBottom.copy(o.bot).lerp(this._c2,e.clouds*.85).multiplyScalar(1-.3*e.storm),g.stars=o.stars*(1-e.clouds)*(1-e.fog),g.fog=e.fog*.8,this._c1.lerpColors(Cn.fogDay,Cn.fogNight,o.night),g.fogColor.copy(g.skyBottom).lerp(this._c1,.75),g.flash=this.flash,g.tint.copy(o.tint).lerp(Cn.grade,e.clouds*.45),g.exposure=o.exp;let y=(1-e.clouds*.9)*(1-e.fog);g.milky=(this.sky.milky||0)*o.stars*y,this._aurora+=((this.auroraOn||this.sky.aurora>0?1:0)-this._aurora)*(1-Math.exp(-t*.8)),g.aurora=this._aurora*Math.max(this.sky.aurora||0,this.auroraOn?1:0)*rh(.5,.9,o.night)*y,g.moon=(this.sky.moon??0)*rh(.45,.85,o.night)*(1-e.clouds*.95)*(1-e.fog*.8),g.moonPos.fromArray(this.sky.moonPos||[.82,.8]),Jt.uSkyRefl.value.copy(g.skyBottom).lerp(g.skyTop,.35),Jt.uTime.value=this.time,Jt.uWind.value.set(this.windDir.x,0,this.windDir.y),Jt.uWindStrength.value=e.wind,Jt.uSnow.value=this.snowCover,Jt.uWet.value=this.wet,Jt.uRain.value=e.rain,Jt.uCloudShadow.value=e.clouds*(1-o.night)*.6,Jt.uCloudOffset.value.x-=this.windDir.x*t*(.02+e.wind*.06),Jt.uCloudOffset.value.y-=this.windDir.y*t*(.02+e.wind*.06),Jt.uLamps.value=this.lamps,Jt.uDaylight.value=this.daylight,Jt.uGlint.value.copy(o.sun).multiplyScalar(o.sunI*(1-e.clouds)*.9),this.fx?.update(this,t)}},S_=`
uniform float uTime;
uniform vec3 uWind;
uniform float uWindStrength;
uniform float uAmount;
uniform vec2 uArea;
uniform vec2 uCenter;
uniform float uTop;
uniform float uBottom;
uniform float uLen;
attribute vec4 aSeed;
attribute float aEnd;
varying float vOn;
void main() {
  float span = uTop - uBottom;
  float speed = 10.0 + aSeed.z * 5.0;
  float y = uTop - mod(uTime * speed + aSeed.w * 131.7, span);
  vec2 slant = uWind.xz * (0.15 + uWindStrength * 0.55);
  vec3 p = vec3(uCenter.x + (aSeed.x - 0.5) * uArea.x, y, uCenter.y + (aSeed.y - 0.5) * uArea.y);
  p.xz += slant * ((uTop - y) - span * 0.5) * 0.25;
  vec3 v = normalize(vec3(slant.x * 0.25, -1.0, slant.y * 0.25));
  p -= v * uLen * aEnd;
  vOn = step(fract(aSeed.w * 7.31), uAmount);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`,T_=`
uniform vec3 uColor;
varying float vOn;
void main() {
  if (vOn < 0.5) discard;
  gl_FragColor = vec4(uColor, 0.36);
  gNormal = vec4(0.0);
}
`,R_=`
uniform float uTime;
uniform float uAmount;
attribute vec3 aSeed;
varying float vOn;
varying float vT;
void main() {
  float t = fract(uTime * (1.2 + aSeed.y * 1.3) + aSeed.x);
  vT = t;
  vOn = step(aSeed.z, uAmount) * step(t, 0.16);
  gl_PointSize = t < 0.08 ? 1.0 : 2.0;
  gl_Position = projectionMatrix * viewMatrix * vec4(position + vec3(0.0, t * 0.12, 0.0), 1.0);
}
`,C_=`
uniform vec3 uColor;
varying float vOn;
varying float vT;
void main() {
  if (vOn < 0.5) discard;
  gl_FragColor = vec4(uColor, 0.8 - vT * 2.5);
  gNormal = vec4(0.0);
}
`,I_=`
uniform float uTime;
uniform vec3 uWind;
uniform float uWindStrength;
uniform float uAmount;
uniform vec2 uArea;
uniform vec2 uCenter;
uniform float uTop;
uniform float uBottom;
attribute vec4 aSeed;
varying float vOn;
void main() {
  float span = uTop - uBottom;
  float speed = 0.8 + aSeed.z * 0.7;
  float y = uTop - mod(uTime * speed + aSeed.w * 53.0, span);
  float fall = uTop - y;
  vec3 p = vec3(uCenter.x + (aSeed.x - 0.5) * uArea.x, y, uCenter.y + (aSeed.y - 0.5) * uArea.y);
  p.x += sin(uTime * (0.7 + aSeed.z) + aSeed.x * 40.0) * 0.35 + uWind.x * uWindStrength * (fall - span * 0.5) * 0.2;
  p.z += cos(uTime * (0.6 + aSeed.w) + aSeed.y * 40.0) * 0.35 + uWind.z * uWindStrength * (fall - span * 0.5) * 0.2;
  vOn = step(fract(aSeed.w * 7.13), uAmount);
  gl_PointSize = aSeed.z > 0.82 ? 2.0 : 1.0;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`,k_=`
uniform vec3 uColor;
varying float vOn;
void main() {
  if (vOn < 0.5) discard;
  gl_FragColor = vec4(uColor, 0.95);
  gNormal = vec4(0.0);
}
`,P_=`
uniform float uTime;
uniform float uAmount;
attribute vec4 aSeed;
varying float vA;
void main() {
  vec3 p = position;
  p.x += sin(uTime * 0.5 + aSeed.x * 30.0) * 0.6 + sin(uTime * 1.3 + aSeed.y * 20.0) * 0.2;
  p.y += sin(uTime * 0.8 + aSeed.z * 25.0) * 0.35;
  p.z += cos(uTime * 0.45 + aSeed.y * 30.0) * 0.6;
  float blink = smoothstep(0.1, 1.0, sin(uTime * (1.4 + aSeed.w * 2.0) + aSeed.x * 50.0));
  vA = blink * uAmount;
  gl_PointSize = 1.0;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`,D_=`
varying float vA;
void main() {
  if (vA < 0.02) discard;
  gl_FragColor = vec4(vec3(1.0, 0.92, 0.45) * 7.0 * vA, 1.0);
  gNormal = vec4(0.0);
}
`,L_=`
void main() { gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }
`,U_=`
uniform float uOn;
void main() {
  if (uOn < 0.05) discard;
  gl_FragColor = vec4(vec3(0.85, 0.82, 1.0) * 9.0 * uOn, 1.0);
  gNormal = vec4(0.0);
}
`;function q0(n,t,e){let i=new fe,s=new Float32Array(n*3),r=new Float32Array(n*t);for(let o=0;o<n;o++){e&&s.set(e(o),o*3);for(let a=0;a<t;a++)r[o*t+a]=Math.random()}return i.setAttribute("position",new ie(s,3)),i.setAttribute("aSeed",new ie(r,t)),i}function N_(n){let t=[],e=4+Math.floor(n()*4);for(let r=0;r<e;r++){let o=.45+n()*.55,a=new nn(o,1);a.scale(1,.72,1),a.translate((r-e/2)*.58+(n()-.5)*.3,(n()-.3)*.25+o*.2,(n()-.5)*.6),t.push(a)}let i=Ya(t,!1),s=i.attributes.position;for(let r=0;r<s.count;r++)s.getY(r)<0&&s.setY(r,s.getY(r)*.3);return i}function B_(n){let t=new ae,e=n.size,i={cx:0,cz:0,w:e,d:e,top:n.top+7,bottom:n.bottom,snowScale:1.7,splash:!0,...n.weather||{}},s=[],r=A=>(A.frustumCulled=!1,t.add(A),s.push(A.geometry,A.material),A),o={uTime:Jt.uTime,uWind:Jt.uWind,uWindStrength:Jt.uWindStrength},a=2200,l=new fe;l.setAttribute("position",new ie(new Float32Array(a*6),3));let c=new Float32Array(a*8),h=new Float32Array(a*2);for(let A=0;A<a;A++){let B=[Math.random(),Math.random(),Math.random(),Math.random()];c.set(B,A*8),c.set(B,A*8+4),h[A*2+1]=1}l.setAttribute("aSeed",new ie(c,4)),l.setAttribute("aEnd",new ie(h,1));let u=Qe({vertexShader:S_,fragmentShader:T_,uniforms:{...o,uAmount:{value:0},uColor:{value:new Et},uArea:{value:new Qt(i.w,i.d)},uCenter:{value:new Qt(i.cx,i.cz)},uTop:{value:i.top},uBottom:{value:i.bottom},uLen:{value:.2}}}),f=r(new Ga(l,u)),p=i.splash?520:1,g=q0(p,3,()=>{let A=i.cx+(Math.random()-.5)*i.w*.98,B=i.cz+(Math.random()-.5)*i.d*.98;return i.splash?[A,n.surfaceAt(A,B)+.03,B]:[0,-999,0]}),y=Qe({vertexShader:R_,fragmentShader:C_,uniforms:{uTime:Jt.uTime,uAmount:{value:0},uColor:{value:new Et}}}),m=r(new ti(g,y)),d=q0(2200,4),w=Qe({vertexShader:I_,fragmentShader:k_,uniforms:{...o,uAmount:{value:0},uColor:{value:new Et},uArea:{value:new Qt(i.w*i.snowScale,i.d*i.snowScale)},uCenter:{value:new Qt(i.cx,i.cz)},uTop:{value:i.top+(n.weather?0:1)},uBottom:{value:i.bottom-(n.weather?0:3)}}}),x=r(new ti(d,w)),v=q0(70,4,()=>{for(let A=0;A<40;A++){let B=(Math.random()-.5)*e*.9,H=(Math.random()-.5)*e*.9;if(!n.isLand||n.isLand(B,H))return[B,n.surfaceAt(B,H)+.3+Math.random()*1.3,H]}return[0,-999,0]}),E=Qe({vertexShader:P_,fragmentShader:D_,uniforms:{uTime:Jt.uTime,uAmount:{value:0}},blending:ts}),_=r(new ti(v,E)),S=new Float32Array(360),I=new fe;I.setAttribute("position",new ie(S,3));let M=Qe({vertexShader:L_,fragmentShader:U_,uniforms:{uOn:{value:0}},blending:ts}),b=r(new Ga(I,M));b.visible=!1;let D=0,N=()=>{let A=0,B=(ot,yt)=>{A>=60||(S.set([ot.x,ot.y,ot.z,yt.x,yt.y,yt.z],A*6),A++)},H=Math.random()*Math.PI*2,W=e*(.15+Math.random()*.35),V=i.cx+Math.cos(H)*W*(i.w/e),K=i.cz+Math.sin(H)*W*(i.d/e),J=n.surfaceAt(V,K),k=new tt(V+(Math.random()-.5)*3,n.top+9,K+(Math.random()-.5)*3),G=16,Q=k.clone(),$=[];for(let ot=1;ot<=G;ot++){let yt=ot/G,Mt=new tt(k.x+(V-k.x)*yt+(Math.random()-.5)*.9*(1-yt*.6),k.y+(J-k.y)*yt,k.z+(K-k.z)*yt+(Math.random()-.5)*.9*(1-yt*.6));B(Q,Mt),$.push(Mt),Q=Mt}for(let ot=0;ot<3;ot++){let yt=$[2+Math.floor(Math.random()*8)].clone(),Mt=new tt((Math.random()-.5)*1.2,-.7-Math.random()*.4,(Math.random()-.5)*1.2);for(let Ct=0;Ct<4;Ct++){let lt=yt.clone().addScaledVector(Mt,.55).add(new tt((Math.random()-.5)*.4,0,(Math.random()-.5)*.4));B(yt,lt),yt=lt}}S.fill(0,A*6),I.attributes.position.needsUpdate=!0,I.setDrawRange(0,A*2),D=.32},j=7,L=()=>(j=j*16807%2147483647)/2147483647,X=me("#f4f6fb",{noise:.04,snow:0,wet:0});s.push(X);let F=[],T=9;for(let A=0;A<T;A++){let B=N_(L);s.push(B);let H=new Pe(B,X);H.castShadow=!1,H.receiveShadow=!1,t.add(H),F.push({mesh:H,a:ei.degToRad(225+(A/(T-1)-.5)*200+(L()-.5)*12),r:e*(.66+L()*.24),y:n.top+1.5+L()*2.8,size:.9+L()*.8,th:.04+A*5%T/T*.75,ph:L()*10,s:0})}return{group:t,bolt:N,dispose(){s.forEach(A=>A.dispose())},update(A,B){let H=A.cur;D=Math.max(0,D-B),b.visible=D>0,M.uniforms.uOn.value=D>0?Math.min(1,A.flash*1.3)*(.6+.4*Math.sin(D*90)):0,f.visible=H.rain>.01,u.uniforms.uAmount.value=H.rain,u.uniforms.uColor.value.lerpColors(Cn.rainNight,Cn.rainDay,A.daylight),m.visible=H.rain>.01,y.uniforms.uAmount.value=H.rain,y.uniforms.uColor.value.lerpColors(Cn.rainNight,Cn.rainDay,A.daylight),x.visible=H.snow>.01,w.uniforms.uAmount.value=H.snow,w.uniforms.uColor.value.setScalar(.35+.65*A.daylight).add(A.post.skyBottom.clone().multiplyScalar(.1)),_.visible=A.fireflies>.01,E.uniforms.uAmount.value=A.fireflies,X.color.copy(Cn.white).lerp(Cn.rainGrey,Math.min(1,H.rain*.8+H.snow*.3)).lerp(Cn.stormGrey,H.storm*.8);for(let W of F){let V=H.clouds>W.th?1:0;W.s+=(V-W.s)*(1-Math.exp(-B*1.2)),W.mesh.visible=W.s>.02,W.mesh.scale.setScalar(W.size*Math.max(W.s,.001));let K=W.a+Math.sin(A.time*.04+W.ph)*.18;W.mesh.position.set(Math.cos(K)*W.r,W.y+Math.sin(A.time*.3+W.ph)*.05,Math.sin(K)*W.r)}}}}function Je(n=1){let t=n>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Yn(n=0){let t=(e,i)=>{let s=Math.imul(e,374761393)+Math.imul(i,668265263)+Math.imul(n,1442695041)|0;return s=Math.imul(s^s>>>13,1274126177),s^=s>>>16,(s>>>0)/4294967296};return(e,i)=>{let s=Math.floor(e),r=Math.floor(i),o=e-s,a=i-r,l=o*o*(3-2*o),c=a*a*(3-2*a),h=t(s,r),u=t(s+1,r),f=t(s,r+1),p=t(s+1,r+1);return h+(u-h)*l+(f-h)*c+(h-u-f+p)*l*c}}var ce=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function Ye(n,t){let e=new Et(t),i=n.attributes.position.count,s=new Float32Array(i*3);for(let r=0;r<i;r++)s.set([e.r,e.g,e.b],r*3);return n.setAttribute("color",new ie(s,3)),n}function O_(n){let t=n.index?n.toNonIndexed():n;for(let e of Object.keys(t.attributes))e!=="position"&&e!=="normal"&&e!=="color"&&t.deleteAttribute(e);return t}function In(n){return Ya(n.map(O_),!1)}function Xa(n,t,e=1){let i=n.attributes.position,s=Yn(e);for(let r=0;r<i.count;r++){let o=i.getX(r),a=i.getY(r),l=i.getZ(r),c=o*12.9898+a*78.233+l*37.719;i.setXYZ(r,o+(s(c,1.3)-.5)*t,a+(s(c,7.1)-.5)*t,l+(s(c,3.7)-.5)*t)}return n}function oe(n,t,{cast:e=!0,receive:i=!0}={}){let s=new Pe(n,t);return s.castShadow=e,s.receiveShadow=i,s}function ns(n,t,{color:e="#ffbe6b",power:i=2.6,distance:s=4.5}={}){let r=new Go(e,0,s,2);return r.position.copy(t),r.userData.power=i,r.userData.phase=Math.random()*10,n.add(r),r}function zg(n,t){for(let e of n){let i=1+Math.sin(t.time*9+e.userData.phase)*.04+Math.sin(t.time*23+e.userData.phase*3)*.03;e.intensity=e.userData.power*t.lamps*i}}function Hg({size:n,level:t=0,heightAt:e,segments:i=64,edgeCells:s=40,base:r=-3,shallow:o,deep:a,foam:l,deepAt:c=1.1,wall:h=["#4aa6d6","#1d4c86"],reflect:u=.32}){let f=n/2,p=i,g=[],y=[],m=[];for(let N=0;N<=p;N++)for(let j=0;j<=p;j++){let L=-f+n*N/p,X=-f+n*j/p;g.push(L,t,X),y.push(t-e(Math.min(f-.001,Math.max(-f+.001,L)),Math.min(f-.001,Math.max(-f+.001,X))))}for(let N=0;N<p;N++)for(let j=0;j<p;j++){let L=N*(p+1)+j,X=L+1,F=L+p+1,T=F+1;m.push(L,X,T,L,T,F)}let d=new fe;d.setAttribute("position",new jt(g,3)),d.setAttribute("aDepth",new jt(y,1)),d.setIndex(m),d.computeVertexNormals();let w=oe(d,me("#ffffff",{water:!0,transparent:!0,shallow:o,deep:a,foam:l,deepAt:c,noise:0,snow:0,wet:0,mirror:u>0,reflect:u}),{cast:!1,receive:!0});w.renderOrder=1;let x=[],v=[],E=[],_=new Et(h[0]),S=new Et(h[1]),I=s,M=n/I,b=(N,j,L,X,F)=>{let T=(N+L)/2,A=(j+X)/2,B=.02,H=e(T-F[0]*B,A-F[2]*B);if(H>=t-.001)return;let W=F[0]*.004,V=F[2]*.004,K=Math.min(1,(t-H)/(t-r)),J=_.clone().lerp(S,K),k=[[N+W,H,j+V,J],[N+W,t,j+V,_],[L+W,t,X+V,_],[L+W,H,X+V,J]];for(let G of[0,1,2,0,2,3])x.push(k[G][0],k[G][1],k[G][2]),v.push(F[0],F[1],F[2]),E.push(k[G][3].r,k[G][3].g,k[G][3].b)};for(let N=0;N<I;N++){let j=-f+N*M,L=j+M;b(f,j,f,L,[1,0,0]),b(-f,L,-f,j,[-1,0,0]),b(L,f,j,f,[0,0,1]),b(j,-f,L,-f,[0,0,-1])}let D=new ae;if(D.add(w),x.length){let N=new fe;N.setAttribute("position",new jt(x,3)),N.setAttribute("normal",new jt(v,3)),N.setAttribute("color",new jt(E,3));let j=oe(N,me("#ffffff",{vertexColors:!0,transparent:!0,opacity:.82,noise:.05,snow:0,wet:0}),{cast:!1,receive:!1});j.renderOrder=2,D.add(j)}return D}function ah(n,t=.5,e="#8d909b"){let i=new nn(t,0);return Xa(i,t*.45,Math.floor(n()*1e3)),i.scale(1,.62+n()*.35,1),i.computeVertexNormals(),Ye(i,e)}function lh(n,t,e,i=["#78bb5b","#68a94f","#8bc865","#5c9a47"]){let s=[];for(let h=0;h<3;h++){let u=new Cs(.035,.26+h*.04,3,1);u.translate(0,(.26+h*.04)/2,0),u.rotateZ((h-1)*.35),u.rotateY(h*2.1),s.push(u)}let r=In(s),o=new Oi(r,me("#ffffff",{wind:1.1,noise:0,snow:.5,ramp:"foliage"}),t);o.castShadow=!1,o.receiveShadow=!0;let a=new ze,l=new Et,c=0;for(let h=0;h<t*4&&c<t;h++){let u=e(n);u&&(a.position.set(u[0],u[1],u[2]),a.rotation.set(0,n()*Math.PI*2,0),a.scale.setScalar(.7+n()*.7),a.updateMatrix(),o.setMatrixAt(c,a.matrix),o.setColorAt(c,l.set(i[Math.floor(n()*i.length)])),c++)}return o.count=c,o}function ch(n,t,e,i=["#f4f1ea","#ffd85c","#ff8fb1","#b58cff"]){let s=new Ae(.07,.07,.07);s.translate(0,.14,0);let r=new Oi(s,me("#ffffff",{wind:.8,noise:0,snow:.3}),t);r.castShadow=!1;let o=new ze,a=new Et,l=0;for(let c=0;c<t*4&&l<t;c++){let h=e(n);h&&(o.position.set(h[0],h[1],h[2]),o.updateMatrix(),r.setMatrixAt(l,o.matrix),r.setColorAt(l,a.set(i[Math.floor(n()*i.length)])),l++)}return r.count=l,r}function tr(n="#ffc36b",t=5,e="#2a3247"){return me(e,{emissive:n,emissiveIntensity:t,lamp:!0,noise:0,snow:0,wet:0})}function Vg({w:n=2,d:t=1.6,h:e=1.05,wall:i="#efe5d2",roof:s="#b8483a",trim:r="#5e3f2b",stone:o="#8b8d96",glow:a="#ffc36b"}={}){let l=new ae,c=me(i,{noise:.1}),h=me(s,{noise:.16,noiseScale:4}),u=me(r,{noise:.1}),f=me(o,{noise:.25,noiseScale:5}),p=tr(a),g=oe(new Ae(n+.14,.16,t+.14),f);g.position.y=.08;let y=oe(new Ae(n,e,t),c);y.position.y=e/2+.08,l.add(g,y);let m=e+.08,d=.62,w=.2,x=t/2*Math.tan(d),v=(t/2+w)/Math.cos(d);for(let A of[-1,1]){let B=oe(new Ae(n+w*2,.1,v),h);B.rotation.x=A*d;let H=(t/2+w)/2;B.position.set(0,m+x-H*Math.tan(d)+.05,A*H),l.add(B)}let E=[],_=[],S=n/2,I=t/2,M=m,b=m+x;E.push(S,M,I,S,M,-I,S,b,0,-S,M,-I,-S,M,I,-S,b,0),_.push(1,0,0,1,0,0,1,0,0,-1,0,0,-1,0,0,-1,0,0);let D=new fe;D.setAttribute("position",new jt(E,3)),D.setAttribute("normal",new jt(_,3)),l.add(oe(D,c));let N=oe(new Ae(.06,.62,.34),u);N.position.set(n/2+.02,.39,t*.18),l.add(N);let j=(A,B,H,W)=>{let V=oe(new Ae(.36,.36,.05),u),K=oe(new Ae(.26,.26,.06),p,{cast:!1});V.position.set(A,B,H),K.position.set(A,B,H),V.rotation.y=K.rotation.y=W,l.add(V,K)};j(n/2+.02,.62,-t*.2,Math.PI/2),j(-n*.22,.62,t/2+.02,0),j(n*.22,.62,t/2+.02,0);let L=[new tt(n/2+.5,.7,-t*.2),new tt(0,.6,t/2+.55)],X=oe(new Ae(.26,.7,.26),f);X.position.set(-n*.28,m+x*.65,-t*.2),l.add(X);let F=new tt(-n*.28,m+x*.65+.4,-t*.2),T=oe(new Ae(.1,.12,.1),p,{cast:!1});return T.position.set(n/2+.08,.8,t*.18+.3),l.add(T),L.push(new tt(n/2+.35,.85,t*.18+.3)),{group:l,smoke:F,lights:L}}function Y0({x0:n,x1:t,z:e,deck:i=.42,width:s=.95,bottom:r=-1.4}){let o=[],l=["#a77c52","#9a7049","#b0865a"];for(let c=n,h=0;c<t-.001;c+=.2,h++){let u=new Ae(.18400000000000002,.07,s);u.translate(c+.2/2,i,e),o.push(Ye(u,l[h%3]))}for(let c=n+.1;c<=t;c+=.9)for(let h of[-1,1]){let u=new qe(.06,.07,i-r+.15,6);u.translate(c,(i+r)/2+.07,e+h*(s/2-.05)),o.push(Ye(u,"#6b4a33"))}return oe(In(o),me("#ffffff",{vertexColors:!0,noise:.12,noiseScale:5}))}function Gg(n,{count:t=34,color:e="#d2d5dc"}={}){let i=new fe;i.setAttribute("position",new ie(new Float32Array(t*3),3));let s=new Float32Array(t*2);for(let a=0;a<t;a++)s.set([a/t,Math.random()],a*2);i.setAttribute("aSeed",new ie(s,2));let r=Qe({vertexShader:`
      uniform float uTime;
      uniform vec3 uWind;
      uniform float uWindStrength;
      uniform vec3 uOrigin;
      attribute vec2 aSeed;
      varying float vA;
      void main() {
        float t = fract(uTime / 4.5 + aSeed.x);
        vec3 p = uOrigin;
        p.y += t * 2.3;
        p.xz += uWind.xz * (0.3 + uWindStrength) * t * 1.8;
        p.x += sin(t * 6.0 + aSeed.y * 20.0) * 0.12 * t;
        vA = (1.0 - t) * smoothstep(0.0, 0.08, t);
        gl_PointSize = t < 0.3 ? 1.0 : (t < 0.65 ? 2.0 : 3.0);
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,fragmentShader:`
      uniform vec3 uColor;
      uniform float uDaylight;
      uniform float uOn;
      varying float vA;
      void main() {
        if (vA * uOn < 0.05) discard;
        gl_FragColor = vec4(uColor * (0.22 + 0.78 * uDaylight), vA * uOn * 0.8);
        gNormal = vec4(0.0);
      }`,uniforms:{uTime:Jt.uTime,uWind:Jt.uWind,uWindStrength:Jt.uWindStrength,uDaylight:Jt.uDaylight,uOrigin:{value:n.clone()},uColor:{value:new Et(e)},uOn:{value:1}}}),o=new ti(i,r);return o.frustumCulled=!1,o}function Wg(n){n.updateMatrixWorld(!0);let t=new Se().copy(n.matrixWorld).invert(),e=new Map,i=[];n.traverse(s=>{if(s===n||!s.isMesh||s.isInstancedMesh||Array.isArray(s.material))return;for(let a=s;a&&a!==n;a=a.parent)if(a.userData.keep)return;let r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();r.applyMatrix4(new Se().multiplyMatrices(t,s.matrixWorld)),e.has(s.material)||e.set(s.material,{geos:[],cast:!1,receive:!1});let o=e.get(s.material);o.geos.push(r),o.cast||=s.castShadow,o.receive||=s.receiveShadow,i.push(s)});for(let s of i)s.parent.remove(s);for(let[s,r]of e){let o=!!s.vertexColors,a=r.geos.map(h=>{for(let u of Object.keys(h.attributes))u!=="position"&&u!=="normal"&&!(o&&u==="color")&&h.deleteAttribute(u);if(h.attributes.normal||h.computeVertexNormals(),o&&!h.attributes.color){let u=new Float32Array(h.attributes.position.count*3).fill(1);h.setAttribute("color",new ie(u,3))}return h}),l=a.length===1?a[0]:Ya(a,!1);if(!l)continue;let c=new Pe(l,s);c.castShadow=r.cast,c.receiveShadow=r.receive,n.add(c)}return n}function qg(n){n.traverse(t=>{t.geometry?.dispose?.();let e=t.material;Array.isArray(e)?e.forEach(i=>i.dispose()):e?.dispose?.()})}var Or=tt,F_=new Or(0,1,0);function kn(n,t,e,i,s,r=6){let o=new Or().subVectors(t,n),a=o.length(),l=new qe(i,e,a,r,1);return l.translate(0,a/2,0),l.applyQuaternion(new es().setFromUnitVectors(F_,o.normalize())),l.translate(n.x,n.y,n.z),Ye(l,s)}function Yg({L:n=1.3,W:t=1.04,H:e=.7,fabric:i="#dba640",fly:s="#c98f2c",trim:r="#4a3a2e",glow:o="#ffb45c"}={}){let a=new ae,l=me(i,{noise:.06,emissive:o,emissiveIntensity:.75,lamp:!0}),c=me(s,{noise:.06,emissive:o,emissiveIntensity:.55,lamp:!0}),h=me("#3a2a1c",{noise:0,emissive:"#ffb25e",emissiveIntensity:2.9,lamp:!0,snow:0,wet:0}),u=me(r,{noise:.05}),f=Math.atan2(e,t/2),p=Math.hypot(e,t/2);for(let x of[-1,1]){let v=oe(new Ae(n+.1,.045,p+.05),x>0?c:l);v.rotation.x=x*f,v.position.set(0,e/2+.01,x*t/4),a.add(v)}let g=oe(new Ae(n+.16,.06,.07),u);g.position.y=e+.03,a.add(g);let y=(x,v,E,_=0)=>{let S=new fe,I=Math.sign(x),M=I>0?[x,_,v,x,_,-v,x,_+E,0]:[x,_,-v,x,_,v,x,_+E,0];return S.setAttribute("position",new jt(M,3)),S.setAttribute("normal",new jt([I,0,0,I,0,0,I,0,0],3)),S};a.add(oe(y(-n/2,t/2-.01,e-.01),l)),a.add(oe(y(n/2,t/2-.01,e-.01),l));let m=oe(y(n/2+.012,t*.3,e*.78),h,{cast:!1});a.add(m);for(let x of[-1,1]){let v=oe(new Ae(.05,e*.42,.1),c);v.position.set(n/2+.03,e*.24,x*t*.31),v.rotation.x=x*.5,a.add(v)}let d=oe(new Ae(n+.02,.06,t+.02),u);d.position.y=.03,a.add(d);let w=oe(new Ae(.06,.12,.06),u);return w.position.set(n/2+.03,e+.05,0),a.add(w),{group:a,light:new Or(n/2+.35,.35,0),mats:[l,c,h]}}function Xg({L:n=1.85,B:t=.44,D:e=.2,hull:i="#c63a2b",inner:s="#a8302a",rim:r="#3a2a22",wood:o="#c08d55"}={}){let c=(f,p,g)=>{let y=[],m=[];for(let w=0;w<=20;w++){let x=-1+2*w/20,v=Math.abs(x),E=t/2*f*Math.pow(Math.max(0,1-Math.pow(v,2.3)),.55),_=e+.085*Math.pow(v,4),S=.012+p+.06*Math.pow(v,6);for(let I=0;I<=8;I++){let M=I/8*Math.PI;y.push(x*n/2,_-(_-S)*Math.pow(Math.sin(M),.7),E*Math.cos(M))}}for(let w=0;w<20;w++)for(let x=0;x<8;x++){let v=w*9+x,E=v+8+1,_=v+1,S=E+1;g?m.push(v,E,_,E,S,_):m.push(v,_,E,E,_,S)}let d=new fe;return d.setAttribute("position",new jt(y,3)),d.setIndex(m),d.computeVertexNormals(),d},h=[Ye(c(1,0,!1),i),Ye(c(.84,.03,!0),s)];for(let f of[-1,1])for(let p=0;p<20;p++){let g=-1+2*p/20,y=-1+2*(p+1)/20,m=x=>{let v=Math.abs(x),E=t/2*.93*Math.pow(Math.max(0,1-Math.pow(v,2.3)),.55);return new Or(x*n/2,e+.085*Math.pow(v,4)+.012,f*E)},d=m(g),w=m(y);d.distanceTo(w)<.001||h.push(kn(d,w,.032,.032,r,4))}let u=f=>t/2*.84*Math.pow(Math.max(0,1-Math.pow(Math.abs(2*f/n),2.3)),.55);for(let[f,p,g]of[[0,.07,e-.01],[.34,.05,e-.02],[-.34,.05,e-.02],[.62,.15,e-.05],[-.6,.15,e-.05]]){let y=u(f)*2,m=new Ae(p,.035,y);m.translate(f,g,0),h.push(Ye(m,o))}return In(h)}function Kg(n,{len:t=.8,r:e=.11,bark:i="#5f4331",cut:s="#cfa673"}={}){let r=[],o=new qe(e,e*1.05,t,7,1,!1);o.rotateZ(Math.PI/2),r.push(Ye(o,i));for(let a of[-1,1]){let l=new qe(e*.86,e*.86,.02,7);l.rotateZ(Math.PI/2),l.translate(a*t/2+a*.005,0,0),r.push(Ye(l,s))}return In(r)}function Qg(n,{r:t=.34}={}){let e=[],i=["#8f8a8a","#a59f9c","#b4887a","#7d7878"];for(let a=0;a<10;a++){let l=a/10*Math.PI*2+n()*.2,c=.085+n()*.035,h=new nn(c,0);Xa(h,c*.4,Math.floor(n()*1e4)),h.scale(1.15,.8,1),h.rotateY(-l),h.translate(Math.cos(l)*t,c*.5,Math.sin(l)*t),e.push(Ye(h,i[a%i.length]))}let r=new qe(t*.82,t*.86,.04,9);r.translate(0,.02,0),e.push(Ye(r,"#3b3634"));let o=[];for(let a=0;a<4;a++){let l=a/4*Math.PI*2+.4,c=new Or(Math.cos(l)*t*.85,.04,Math.sin(l)*t*.85),h=new Or(Math.cos(l)*.04,.2,Math.sin(l)*.04);o.push(kn(c,h,.05,.04,a%2?"#4f3828":"#5d4230",5))}return e.push(...o),In(e)}function Jg(){let n=new ae,t=new ae;n.add(t);let e=new Wc(1,10,6).toNonIndexed();e.scale(.26,.1,.11),e.computeVertexNormals();let i=e.attributes.position,s=new Float32Array(i.count*3),r=new Et("#1b2022"),o=new Et("#e9e8e2"),a=new Et("#cfd2d0");for(let x=0;x<i.count;x+=3){let v=(i.getY(x)+i.getY(x+1)+i.getY(x+2))/3,E=(i.getX(x)+i.getX(x+1)+i.getX(x+2))/3,_=(i.getZ(x)+i.getZ(x+1)+i.getZ(x+2))/3,S=r;v<-.01?S=o:v>.03&&Math.abs(_)>.035&&Math.floor(E*30)+Math.floor(_*30)&1&&(S=a);for(let I=0;I<3;I++)s.set([S.r,S.g,S.b],(x+I)*3)}e.setAttribute("color",new ie(s,3));let l=me("#ffffff",{vertexColors:!0,noise:0,snow:.2}),c=oe(e,l);c.position.y=.03,t.add(c);let h=oe(Ye(new Ae(.08,.05,.08),"#1b2022"),l);h.position.set(-.26,.06,0),t.add(h);let u=new ae;u.position.set(.18,.06,0),t.add(u);let f=[],p=new qe(.045,.055,.14,6);p.translate(0,.07,0),f.push(Ye(p,"#16201f"));let g=new qe(.05,.05,.035,6);g.translate(0,.075,0),f.push(Ye(g,"#d8dad6"));let y=new nn(.07,1);y.scale(1.25,.95,.9),y.translate(.03,.16,0),f.push(Ye(y,"#142321"));let m=new Cs(.03,.13,5);m.rotateZ(-Math.PI/2),m.translate(.15,.15,0),f.push(Ye(m,"#2f3438"));let d=new Ae(.03,.03,.13);d.translate(.06,.18,0),f.push(Ye(d,"#b8231f")),u.add(oe(In(f),l));let w=[];for(let x of[-1,1]){let v=new ae;v.position.set(.02,.08,x*.08);let E=oe(Ye(new Ae(.2,.025,.3),"#202628"),l);E.position.z=x*.15;let _=oe(Ye(new Ae(.14,.026,.1),"#e0e0da"),l);_.position.set(-.02,0,x*.27),v.add(E,_),v.scale.setScalar(.001),t.add(v),w.push({pivot:v,s:x})}return{group:n,body:t,head:u,wings:w}}var X0=`
float cHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float cNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(cHash(i), cHash(i + vec2(1.0, 0.0)), f.x), mix(cHash(i + vec2(0.0, 1.0)), cHash(i + vec2(1.0, 1.0)), f.x), f.y);
}
`;function Zg({width:n=.62,height:t=.8,seed:e=0}={}){let i=new Wn(1,1);i.translate(0,.5,0);let s=Qe({vertexShader:`
      uniform vec3 uOrigin;
      uniform float uW;
      uniform float uH;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 right = normalize(vec3(viewMatrix[0][0], 0.0, viewMatrix[2][0]) + vec3(1e-5));
        vec3 p = uOrigin + right * position.x * uW + vec3(0.0, position.y * uH, 0.0);
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,fragmentShader:X0+`
      uniform float uTime;
      uniform float uBright;
      uniform float uSeed;
      varying vec2 vUv;
      void main() {
        float x = vUv.x * 2.0 - 1.0, y = vUv.y;
        float t = uTime + uSeed;
        float turb = cNoise(vec2(x * 2.3, y * 2.8 - t * 2.5)) * 0.62 + cNoise(vec2(x * 5.0 + 5.0, y * 5.5 - t * 3.9)) * 0.38 - 0.5;
        float f = -1.0;
        for (int k = 0; k < 3; k++) {
          float fk = float(k);
          float cx = (fk - 1.0) * 0.4 + sin(t * (1.3 + fk * 0.45) + fk * 2.0) * 0.08 * y;
          float hk = k == 1 ? 1.0 : 0.6 + 0.14 * sin(t * 2.3 + fk * 3.1);
          float yy = y / hk;
          float w = (1.0 - yy) * (k == 1 ? 0.64 : 0.5) * smoothstep(-0.1, 0.22, yy);
          f = max(f, w - abs(x - cx + turb * 0.5 * yy) + turb * 0.16);
        }
        if (f < 0.015) discard;
        vec3 c = f > 0.32 ? vec3(1.0, 0.74, 0.3) * 4.6 : f > 0.13 ? vec3(1.0, 0.42, 0.07) * 3.6 : vec3(0.9, 0.17, 0.03) * 2.9;
        gl_FragColor = vec4(c * uBright, 1.0);
        gNormal = vec4(0.0);
      }`,uniforms:{uTime:Jt.uTime,uOrigin:{value:new Or},uW:{value:n},uH:{value:t},uBright:{value:1},uSeed:{value:e}},side:Tn}),r=new Pe(i,s);return r.frustumCulled=!1,r}function jg(n,{count:t=110,burst:e=340}={}){let i=t+e,s=new fe;s.setAttribute("position",new ie(new Float32Array(i*3),3));let r=new Float32Array(i*4),o=new Float32Array(i);for(let c=0;c<i;c++)r.set([Math.random(),Math.random(),Math.random(),Math.random()],c*4),o[c]=c<t?0:1;s.setAttribute("aSeed",new ie(r,4)),s.setAttribute("aKind",new ie(o,1));let a=Qe({vertexShader:`
      uniform float uTime;
      uniform vec3 uWind;
      uniform float uWindStrength;
      uniform vec3 uOrigin;
      uniform float uRate;
      uniform float uBurst;
      uniform float uLift;
      attribute vec4 aSeed;
      attribute float aKind;
      varying float vA;
      varying float vHot;
      void main() {
        vec3 p = uOrigin;
        float a = 0.0;
        float age = 0.0;
        if (aKind < 0.5) {
          float life = 1.1 + aSeed.y * 1.5;
          float t = fract(uTime / life + aSeed.x);
          age = t;
          float rise = t * life * (0.5 + aSeed.z * 0.55) * uLift;
          p.y += rise;
          p.x += sin(uTime * 3.1 + aSeed.x * 40.0) * 0.07 * t + (aSeed.z - 0.5) * 0.25 * t;
          p.z += cos(uTime * 2.7 + aSeed.y * 30.0) * 0.07 * t + (aSeed.w - 0.5) * 0.25 * t;
          p.xz += uWind.xz * (0.15 + uWindStrength * 0.8) * rise * 0.45;
          a = step(aSeed.w, uRate) * (1.0 - t);
        } else {
          float delay = aSeed.x * aSeed.x * 0.9;
          float life = 1.6 + aSeed.y * 2.6;
          float tau = uTime - uBurst - delay;
          float t = tau / life;
          age = t;
          float v = 1.8 + aSeed.z * 2.8;
          float ang = aSeed.w * 6.2832;
          float spread = 0.4 + aSeed.y * 0.85;
          p.y += v * tau - 0.32 * tau * tau;
          p.x += cos(ang + tau * 1.7) * spread * tau * 0.55;
          p.z += sin(ang + tau * 1.7) * spread * tau * 0.55;
          p.xz += uWind.xz * (0.2 + uWindStrength) * tau * 0.5;
          a = step(0.0, tau) * step(t, 1.0) * (1.0 - t);
        }
        float tw = 0.55 + 0.45 * sin(uTime * 23.0 + aSeed.w * 60.0);
        vA = a * tw;
        vHot = 1.0 - age;
        gl_PointSize = (aKind > 0.5 && age < 0.22 && aSeed.z > 0.6) ? 2.0 : 1.0;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,fragmentShader:`
      varying float vA;
      varying float vHot;
      void main() {
        if (vA < 0.12) discard;
        vec3 c = mix(vec3(1.0, 0.32, 0.08), vec3(1.0, 0.8, 0.35), vHot);
        gl_FragColor = vec4(c * 5.5 * vA, 1.0);
        gNormal = vec4(0.0);
      }`,uniforms:{uTime:Jt.uTime,uWind:Jt.uWind,uWindStrength:Jt.uWindStrength,uOrigin:{value:n.clone()},uRate:{value:.4},uBurst:{value:-100},uLift:{value:1}},blending:ts}),l=new ti(s,a);return l.frustumCulled=!1,l}function $g(n,{count:t=40}={}){let e=new fe;e.setAttribute("position",new ie(new Float32Array(t*3),3));let i=new Float32Array(t*2);for(let o=0;o<t;o++)i.set([o/t,Math.random()],o*2);e.setAttribute("aSeed",new ie(i,2));let s=Qe({vertexShader:`
      uniform float uTime;
      uniform vec3 uWind;
      uniform float uWindStrength;
      uniform vec3 uOrigin;
      uniform float uRise;
      attribute vec2 aSeed;
      varying float vA;
      varying float vT;
      void main() {
        float t = fract(uTime / 5.0 + aSeed.x);
        vec3 p = uOrigin;
        p.y += t * uRise;
        p.xz += uWind.xz * (0.35 + uWindStrength * 1.2) * t * t * 2.4;
        p.x += sin(t * 5.0 + aSeed.y * 20.0) * 0.24 * t + (aSeed.y - 0.5) * 0.3 * t;
        p.z += cos(t * 4.0 + aSeed.y * 13.0) * 0.24 * t + (fract(aSeed.y * 7.3) - 0.5) * 0.3 * t;
        vA = (1.0 - t) * smoothstep(0.0, 0.1, t);
        vT = t;
        gl_PointSize = t < 0.25 ? 1.0 : (t < 0.6 ? 2.0 : 3.0);
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,fragmentShader:`
      uniform vec3 uColor;
      uniform vec3 uGlow;
      uniform float uOn;
      varying float vA;
      varying float vT;
      void main() {
        float a = vA * uOn;
        if (a < 0.06) discard;
        vec3 c = uColor + uGlow * (1.0 - smoothstep(0.0, 0.45, vT));
        gl_FragColor = vec4(c, a * 0.5);
        gNormal = vec4(0.0);
      }`,uniforms:{uTime:Jt.uTime,uWind:Jt.uWind,uWindStrength:Jt.uWindStrength,uOrigin:{value:n.clone()},uRise:{value:2.4},uColor:{value:new Et("#bfc0c4")},uGlow:{value:new Et(0,0,0)},uOn:{value:1}}}),r=new ti(e,s);return r.frustumCulled=!1,r}function t1({size:n=16,y:t=.04}={}){let e=new Wn(n,n);e.rotateX(-Math.PI/2);let i=Qe({vertexShader:`
      varying vec4 vClip;
      varying vec3 vW;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vW = w.xyz;
        vClip = projectionMatrix * viewMatrix * w;
        gl_Position = vClip;
      }`,fragmentShader:X0+`
      uniform float uTime;
      uniform float uMoon;
      uniform float uStars;
      uniform float uAurora;
      uniform vec2 uMoonPos;
      varying vec4 vClip;
      varying vec3 vW;
      // same hash and noise as the engine sky, so the reflected rays line up with the curtains above
      float eH(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      float eN(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(eH(i), eH(i + vec2(1.0, 0.0)), f.x), mix(eH(i + vec2(0.0, 1.0)), eH(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      void main() {
        vec2 s = vClip.xy / vClip.w * 0.5 + 0.5;
        float dy = uMoonPos.y - s.y;
        float width = 0.006 + 0.05 * clamp(dy, 0.0, 1.0);
        float path = (1.0 - smoothstep(width * 0.2, width, abs(s.x - uMoonPos.x))) * step(0.05, dy);
        vec2 cell = floor(gl_FragCoord.xy / vec2(3.0, 1.0));
        float h = cHash(cell + floor(uTime * 2.2 + cHash(cell * 0.7) * 5.0) * 0.37);
        float glit = step(0.88 - path * 0.05, h) * step(0.1, path) * uMoon * (0.55 + 0.45 * fract(h * 13.7));
        vec2 sc = floor(vW.xz * 14.0);
        float sh = cHash(sc + 3.7);
        float star = step(0.9965, sh) * uStars * (0.45 + 0.55 * sin(uTime * (0.8 + fract(sh * 91.0) * 2.5) + sh * 50.0));
        float a = max(glit, star * 0.5);
        vec3 c = glit > 0.0 ? vec3(0.8, 0.88, 1.0) * 2.6 : vec3(0.75, 0.82, 1.0) * 1.4;
        c *= a;
        if (uAurora > 0.01) {
          float rays = 0.45 + 0.55 * eN(vec2(s.x * 70.0 + uTime * 0.9, uTime * 0.2));
          float curtain = rays * (0.6 + 0.4 * sin(s.x * 9.0 - uTime * 0.4));
          float rip = cNoise(vec2(s.x * 55.0, gl_FragCoord.y * 0.55 - uTime * 1.3));
          float streak = smoothstep(0.62, 1.0, curtain * (0.7 + 0.5 * rip)) * step(0.45, rip);
          vec3 ac = mix(vec3(0.12, 1.0, 0.5), vec3(0.55, 0.22, 0.95), smoothstep(0.7, 0.95, rip) * 0.6);
          c += ac * streak * uAurora * 0.32 * smoothstep(0.08, 0.45, s.y);
        }
        if (max(c.r, max(c.g, c.b)) < 0.03) discard;
        gl_FragColor = vec4(c, 1.0);
        gNormal = vec4(0.0);
      }`,uniforms:{uTime:Jt.uTime,uMoon:{value:0},uStars:{value:0},uAurora:{value:0},uMoonPos:{value:new Qt(.8,.8)}},blending:ts}),s=new Pe(e,i);return s.position.y=t,s.renderOrder=2,s.frustumCulled=!1,s.layers.set(1),s}function e1({size:n=16,layers:t=[.07,.2,.36]}={}){let e=new ae,i=[];return t.forEach((s,r)=>{let o=new Wn(n,n,1,1);o.rotateX(-Math.PI/2);let a=Qe({vertexShader:`
        varying vec3 vW;
        void main() {
          vec4 w = modelMatrix * vec4(position, 1.0);
          vW = w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,fragmentShader:X0+`
        uniform float uTime;
        uniform float uAmount;
        uniform float uLayer;
        uniform float uHalf;
        uniform vec3 uColor;
        uniform vec3 uWind;
        varying vec3 vW;
        void main() {
          vec2 dir = normalize(uWind.xz + 1e-4);
          vec2 p = vec2(dot(vW.xz, dir), dot(vW.xz, vec2(-dir.y, dir.x)));
          vec2 q = p * vec2(0.3, 1.1) - vec2(uTime * (0.07 + uLayer * 0.035), 0.0) + uLayer * 7.3;
          float n = cNoise(q) * 0.65 + cNoise(q * 2.7 + 4.1) * 0.35;
          float edge = smoothstep(uHalf, uHalf - 1.4, max(abs(vW.x), abs(vW.z)));
          float breakup = smoothstep(0.3, 0.62, cNoise(p * 0.42 + uLayer * 3.1 + vec2(uTime * 0.025, 0.0)));
          float a = smoothstep(0.62 - uAmount * 0.14, 0.86, n) * breakup * uAmount * edge * (1.0 - uLayer * 0.3);
          if (a < 0.04) discard;
          gl_FragColor = vec4(uColor, min(a, 0.55));
          gNormal = vec4(0.0);
        }`,uniforms:{uTime:Jt.uTime,uWind:Jt.uWind,uAmount:{value:0},uLayer:{value:r},uHalf:{value:n/2},uColor:{value:new Et(1,1,1)}},side:Tn}),l=new Pe(o,a);l.position.y=s,l.renderOrder=3+r,l.frustumCulled=!1,l.layers.set(1),i.push(a),e.add(l)}),{group:e,set(s,r){e.visible=s>.01;for(let o of i)o.uniforms.uAmount.value=s,o.uniforms.uColor.value.copy(r)}}}function n1(n=6){let t=new ae,e=[];for(let s=0;s<n;s++){let r=new Wn(1,1);r.rotateX(-Math.PI/2);let o=Qe({vertexShader:`
        varying vec2 vUv;
        void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
        uniform float uT;
        uniform vec3 uColor;
        varying vec2 vUv;
        void main() {
          float d = length(vUv - 0.5) * 2.0;
          float r1 = abs(d - uT);
          float r2 = abs(d - uT * 0.62);
          float ring = max(1.0 - step(0.075, r1), (1.0 - step(0.075, r2)) * step(0.15, uT));
          float a = ring * (1.0 - uT) * step(uT, 0.999);
          if (a < 0.05) discard;
          gl_FragColor = vec4(uColor, a * 0.9);
          gNormal = vec4(0.0);
        }`,uniforms:{uT:{value:1},uColor:{value:new Et("#dfeceb")}}}),a=new Pe(r,o);a.visible=!1,a.layers.set(1),a.renderOrder=2,t.add(a),e.push({m:a,mat:o,t0:-100,dur:2,size:1})}let i=0;return{group:t,ring(s,r,o,a=1.1,l=2.2){let c=e[i++%e.length];c.m.position.set(s,.035,r),c.m.scale.setScalar(a),Object.assign(c,{t0:o,dur:l,size:a})},update(s,r){for(let o of e){let a=(s-o.t0)/o.dur;o.m.visible=a>=0&&a<1,o.mat.uniforms.uT.value=Math.min(Math.max(a,0),1),o.mat.uniforms.uColor.value.copy(r)}}}}function i1(n,t,e,i=.045){let s=new qe(.13,.13,.025,7),r=new Oi(s,me("#ffffff",{noise:.1,noiseScale:9,snow:.6,wet:.2}),t);r.castShadow=!1,r.receiveShadow=!0;let o=[],a=new ze,l=new Et,c=["#4f8d3c","#5f9c45","#6ba64c","#3f7b36","#7aa84e"],h=0;for(let p=0;p<t*6&&h<t;p++){let g=e(n);g&&(a.position.set(g[0],i,g[1]),a.rotation.set(0,n()*Math.PI,0),a.scale.set(.75+n()*.7,1,.75+n()*.7),a.updateMatrix(),r.setMatrixAt(h,a.matrix),r.setColorAt(h,l.set(c[Math.floor(n()*c.length)])),n()<.16&&o.push([g[0],g[1]]),h++)}r.count=h;let u=[];for(let[p,g]of o){let y=new Ae(.1,.06,.1);y.translate(p,i+.04,g),u.push(Ye(y,"#f4f1ea"));let m=new Ae(.05,.03,.05);m.translate(p,i+.08,g),u.push(Ye(m,"#f2c94c"))}let f=u.length?oe(In(u),me("#ffffff",{vertexColors:!0,noise:0,snow:.5}),{cast:!1}):null;return{pads:r,flowers:f}}function s1(n){let t=n.length,e=new fe,i=new Float32Array(t*3),s=new Float32Array(t*4);n.forEach((a,l)=>{i.set(a,l*3),s.set([Math.random(),Math.random(),Math.random(),Math.random()],l*4)}),e.setAttribute("position",new ie(i,3)),e.setAttribute("aSeed",new ie(s,4));let r=Qe({vertexShader:`
      uniform float uTime;
      uniform float uAmount;
      attribute vec4 aSeed;
      varying float vA;
      void main() {
        vec3 p = position;
        float t = uTime * (0.25 + aSeed.z * 0.2) + aSeed.x * 40.0;
        p.x += sin(t) * 0.45 + sin(t * 2.3 + aSeed.y * 9.0) * 0.12;
        p.z += cos(t * 0.8 + aSeed.w * 7.0) * 0.45;
        p.y += sin(t * 1.4 + aSeed.y * 20.0) * 0.18;
        float cyc = fract(uTime * (0.18 + aSeed.w * 0.22) + aSeed.y);
        float blink = smoothstep(0.0, 0.08, cyc) * (1.0 - smoothstep(0.16, 0.42, cyc));
        vA = blink * uAmount;
        gl_PointSize = 1.0;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,fragmentShader:`
      varying float vA;
      void main() {
        if (vA < 0.05) discard;
        gl_FragColor = vec4(vec3(0.55, 1.0, 0.42) * 6.0 * vA, 1.0);
        gNormal = vec4(0.0);
      }`,uniforms:{uTime:Jt.uTime,uAmount:{value:0}},blending:ts}),o=new ti(e,r);return o.frustumCulled=!1,o}var Me=(n,t,e)=>new tt(n,t,e),Pn=n=>new Et(n);function uh(){let n=[],t=[],e=[],i=(s,r,o,a,l)=>{for(let c of[s,r,o])n.push(c.x,c.y,c.z),t.push(a.x,a.y,a.z),e.push(l.r,l.g,l.b)};return{tri:i,both(s,r,o,a,l){i(s,r,o,a,l),i(s,o,r,a,l)},leaf(s,r,o,a,l){let c=[0,1,2,3].map(h=>{let u=h*2.1+l()*1.5,f=h===3?.9:-.35;return Me(s.x+Math.cos(u)*r*(h===3?.2:1),s.y+f*r,s.z+Math.sin(u)*r*(h===3?.2:1))});i(c[1],c[0],c[3],o,a),i(c[2],c[1],c[3],o,a),i(c[0],c[2],c[3],o,a)},limb(s,r,o,a,l){let c=Me(0,0,0).subVectors(r,s).normalize(),h=Me(c.y,-c.x,.01).normalize(),u=Me(0,0,0).crossVectors(c,h),f=Pn(l);for(let p=0;p<5;p++){let g=(v,E)=>Me(0,0,0).addScaledVector(h,Math.cos(v*1.2566)*E).addScaledVector(u,Math.sin(v*1.2566)*E),y=g(p+.5,1),m=g(p,o).add(s),d=g(p+1,o).add(s),w=g(p,a).add(r),x=g(p+1,a).add(r);this.both(m,d,w,y,f),this.both(d,x,w,y,f)}},done(){let s=new fe;return s.setAttribute("position",new jt(n,3)),s.setAttribute("normal",new jt(t,3)),s.setAttribute("color",new jt(e,3)),s}}}function Ka(n,{h:t=2.6,w:e=.55,levels:i=15,arms:s=9,tone:r=["#29482f","#345a38","#426b3e"]}={}){let o=uh(),a=(n()-.5)*.08;o.limb(Me(0,0,0),Me(a,t*.92,0),.05,.012,"#4a382c");for(let l=0;l<i;l++){let c=l/(i-1),h=t*(.1+.86*c),u=e*Math.pow(1-c,.82)+.035,f=n()*6;for(let p=0;p<s;p++){let g=f+(p+(n()-.5)*.7)/s*Math.PI*2,y=u*(.62+n()*.55),m=Math.cos(g),d=Math.sin(g),w=y*.3+.025,x=y*(.32+n()*.3),v=a*c,E=Me(v,h+.09,0),_=b=>Me(v+m*y*.55-d*w*b,h-x*.35,d*y*.55+m*w*b),S=Me(v+m*y,h-x,d*y),I=Me(m,.75,d).normalize(),M=Pn(r[Math.floor(n()*r.length)]).multiplyScalar(.78+.4*c+n()*.12);o.both(E,_(-1),_(1),I,M.clone().multiplyScalar(.74)),o.both(_(-1),S,_(1),I,M)}}return o.done()}function nr(n,{h:t=2.3,leaves:e=["#c98a35"],bits:i=210,bark:s="#8f8678",spread:r=.5}={}){let o=uh(),a=Me((n()-.5)*.2,t*.62,(n()-.5)*.2),l=Me(a.x*.3,t*.34,a.z*.3),c=[];o.limb(Me(0,0,0),l,.055,.042,s),o.limb(l,a,.042,.022,s);for(let u=0;u<8;u++){let f=u*2.4+n(),p=u/7,g=r*(1-Math.abs(p-.35)*.95)*(.65+n()*.5),y=Me(a.x*p+Math.cos(f)*g,t*(.42+.46*p)+n()*.1,a.z*p+Math.sin(f)*g);o.limb(l.clone().lerp(a,p*.8),y,.02,.009,s),c.push([y,.25+n()*.15])}let h=Me(0,t*.6,0);for(let u=0;u<i;u++){let[f,p]=c[u%c.length],g=n()*2-1,y=n()*6.283,m=Math.sqrt(1-g*g),d=Me(Math.cos(y)*m,g*.8,Math.sin(y)*m),w=Math.pow(n(),.4),x=f.clone().addScaledVector(d,p*w*1.15),v=x.clone().sub(h).normalize().addScaledVector(d,.8).add(Me(0,.35,0)).normalize(),E=.62+.3*w+.22*ei.clamp((x.y-t*.4)/(t*.5),0,1);o.leaf(x,.045+n()*.04,v,Pn(e[Math.floor(n()*e.length)]).multiplyScalar(E),n)}return o.done()}function r1(n,{h:t=2.2,wide:e=1,tones:i,bits:s=470,bark:r="#5b4542"}={}){let o=uh(),a=i.map(Pn),l=(n()-.5)*.3,c=Me(l*.3,t*.18,0),h=Me(l*.6,t*.34,0),u=[];o.limb(Me(0,0,0),c,.082,.062,r),o.limb(c,h,.062,.05,r);let f=n()*6;for(let[d,w,x,v]of[[8,.4,.55,.125],[6,.27,.68,.135],[4,.15,.8,.13],[1,.03,.9,.12]])for(let E=0;E<d;E++){let _=f+(E+(n()-.5)*.5)/d*6.283+x*3,S=w*t*e*(.72+n()*.5),I=Me(h.x+Math.cos(_)*S,t*(x+(n()-.5)*.12),Math.sin(_)*S);d>1&&E%2===0&&o.limb(h.clone().lerp(I,.04),I,d>6?.036:.03,.012,r),u.push([I,v*t*(.8+n()*.5)])}let p=Me(h.x,t*.55,0),g=new nn(1,0).attributes.position,y=d=>{let w=Math.min(2.999,Math.max(0,d*3)),x=Math.floor(w);return a[x].clone().lerp(a[x+1],w-x)},m=d=>(d/t-.45)/.55;for(let[d,w]of u)for(let x=0;x<g.count;x+=3){let v=[0,1,2].map(S=>Me(0,0,0).fromBufferAttribute(g,x+S).multiplyScalar(w*.92).multiply(Me(1,.8,1)).add(d)),E=v[0].clone().add(v[1]).add(v[2]).divideScalar(3),_=E.clone().sub(d).normalize().add(E.clone().sub(p).normalize()).add(Me(0,.3,0)).normalize();o.tri(v[0],v[1],v[2],_,y(.24*m(E.y)+.16*_.y))}for(let d=0,w=0;d<s&&w<s*6;w++){let[x,v]=u[Math.floor(n()*u.length)],E=n()*1.75-.75,_=n()*6.283,S=Math.sqrt(Math.max(0,1-E*E)),I=Me(Math.cos(_)*S,E,Math.sin(_)*S),M=x.clone().addScaledVector(Me(I.x,I.y*.82,I.z),v*(.8+n()*.42));if(u.some(([D,N])=>D!==x&&M.distanceTo(D)<N*.72))continue;let b=M.clone().sub(p).normalize().add(I).add(Me(0,.45,0)).normalize();o.leaf(M,.036+n()*.034,b,y(.24+.3*m(M.y)+.24*I.y+n()*.5).multiplyScalar(1.16),n),d++}return o.done()}function o1(n,t=5.6){let e=uh(),i=s=>Me(Math.sin(s*2.6)*.22+s*.25,t*s,Math.sin(s*4)*.08);for(let s=0;s<8;s++)e.limb(i(s/8),i((s+1)/8),.13*(1-s/9),.13*(1-(s+1)/9),s<3?"#5e4436":"#7b5238");for(let s=0;s<17;s++){let r=.4+.6*(s/16),o=i(r),a=s*2.4+n()*.6,l=(1.3-r*.75)*(.75+n()*.45),c=o.clone().add(Me(Math.cos(a)*l,.1+n()*.2,Math.sin(a)*l));e.limb(o,c,.035,.013,"#5e4436");for(let h=0;h<3;h++){let u=o.clone().lerp(c,.5+h*.27).add(Me((n()-.5)*.15,.06,(n()-.5)*.15)),f=.24+n()*.14;for(let p=0;p<34;p++){let g=n()*6.283,y=Math.sqrt(n()),m=n(),d=Me(Math.cos(g)*y,(m-.35)*(1-y*.6)*.75,Math.sin(g)*y);e.leaf(u.clone().addScaledVector(d,f*1.25),.05+n()*.035,Me(d.x,.7+d.y,d.z).normalize(),Pn(["#31543a","#3c6440","#4c7445"][Math.floor(n()*3)]).multiplyScalar(.62+m*.5),n)}}}return e.done()}function fh({x0:n,x1:t,z0:e,z1:i,nx:s,nz:r,h:o,paint:a,noise:l=.16,ramp:c="soft",snow:h=1,steep:u=!1}){let f=[],p=[],g=[],y=new Et,m=(t-n)/s,d=(i-e)/r;for(let x=0;x<=r;x++)for(let v=0;v<=s;v++){let E=n+v*m,_=e+x*d,S=o(E,_),I=u?Math.hypot(o(E+.08,_)-S,o(E,_+.08)-S)/.08:0;a(E,_,S,I,y),f.push(E,S,_),p.push(y.r,y.g,y.b)}for(let x=0;x<r;x++)for(let v=0;v<s;v++){let E=x*(s+1)+v,_=E+1,S=E+s+1,I=S+1;g.push(E,S,_,_,S,I)}let w=new fe;return w.setAttribute("position",new jt(f,3)),w.setAttribute("color",new jt(p,3)),w.setIndex(g),w.computeVertexNormals(),oe(w,me("#ffffff",{vertexColors:!0,noise:l,noiseScale:5,ramp:c,snow:h}),{cast:!1})}var Qo=Yn(3),Fr=Yn(58),z_=(n,t)=>{let e=0,i=.55,s=.55,r=n+(Fr(n*.5,t*.5)-.5)*1.7,o=t+(Fr(n*.5+40,t*.5)-.5)*1.2;for(let a=0;a<5;a++){let l=1-Math.abs(Qo(r*s+a*17,o*s*.62+a*9)*2-1);e+=i*l*l,i*=.5,s*=2.05}return e},H_=-17.2;function V_(n,t){let e=1.55+3*Math.pow(Qo(n*.17+5.3,2),1.25)+.5*Qo(n*.5,7),i=(Fr(n*.28,3)-.5)*1.6,s=Math.max(0,1-Math.abs(t-H_-i)/4.6);return e*Math.pow(s,.95)*(.6+.6*z_(n,t))-.12}function a1(){let n=[Pn("#6f7385"),Pn("#878799"),Pn("#5d6277")],t=Pn("#eef0f6"),e=Pn("#4d6a63"),i=Pn("#94a5be");return fh({x0:-16,x1:16,z0:-21.5,z1:-12.6,nx:300,nz:96,noise:.1,steep:!0,h:V_,paint(s,r,o,a,l){let c=Qo(s*2.2,r*2.2+o),h=Fr(s*6,o*9);l.copy(n[c<.4?0:c<.65?1:2]).multiplyScalar(.92+h*.16);let u=ce(2.05,2.75,o+(Fr(s*1.6,r*1.6)-.5)*1.5-Math.max(0,a-1.6)*.5);l.lerp(e,ce(1.35,.55,o+(Fr(s*2.6,r*2.6)-.5)*.9)),l.lerp(t,u>.5?.92:u>.25&&h>.5?.6:0),l.lerp(i,.2+.22*ce(1.6,0,o))}})}var K0=(n,t)=>(.35+1.25*Fr(n*.22+9,4))*Math.max(0,1-((t+13.3)/1.9)**2)+(Qo(n*1.4,t*1.4)-.5)*.16;function l1(){let n=[Pn("#3f5f4c"),Pn("#4b6b50"),Pn("#5a7452")];return fh({x0:-16,x1:16,z0:-15.2,z1:-11.4,nx:200,nz:24,h:K0,paint(t,e,i,s,r){let o=Qo(t*3,e*3);r.copy(n[o<.4?0:o<.7?1:2])}})}function c1(){let n={uTime:Jt.uTime,uAmt:{value:0},uLight:{value:Pn("#ffffff")},uDark:{value:Pn("#99a5b8")}},t=new Pe(new Wn(36,11),Qe({uniforms:n,vertexShader:"varying vec2 vP; void main() { vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform float uTime, uAmt; uniform vec3 uLight, uDark; varying vec2 vP;
      float h(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 7.13 + p.y * 3.7); }
      float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      float fbm(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * n(p); p = p * 2.03 + 17.1; a *= 0.5; } return s; }
      float cloud(vec2 p) { vec2 q = vec2(p.x * 0.2 + uTime * 0.012, p.y * 0.62); q.x += fbm(q * 1.3 + 4.0) * 0.5; return fbm(q + vec2(uTime * 0.003, 0.0)); }
      void main() {
        float d = cloud(vP), cut = mix(0.66, 0.24, uAmt), a = smoothstep(cut, cut + 0.17, d);
        if (a < 0.03) discard;
        float up = clamp(0.5 + (d - cloud(vP + vec2(-0.25, 0.4))) * 4.5, 0.0, 1.0);
        gl_FragColor = vec4(mix(uDark, uLight, up), a * mix(0.75, 0.95, uAmt));
        gNormal = vec4(0.0);
      }`}));return t.position.set(0,2,-23),t.frustumCulled=!1,{mesh:t,u:n}}function Q0({x0:n,x1:t,z0:e,z1:i,nx:s,rows:r,h:o,rough:a,paint:l,cuts:c=420}){let h=[],u=[],f=[],p=new Et,g=c,y=typeof e=="function"?e:()=>e,m=typeof i=="function"?i:()=>i,d=new Float32Array(g+1),w=new Float32Array(g+1),x=new Float32Array(g+1);for(let E=0;E<=s;E++){let _=n+(t-n)*E/s,S=y(_),I=m(_);for(let M=0;M<=g;M++)d[M]=S+(I-S)*M/g,w[M]=o(_,d[M]),x[M]=M?x[M-1]+Math.hypot(d[M]-d[M-1],w[M]-w[M-1]):0;for(let M=0,b=0;M<=r;M++){let D=x[g]*M/r;for(;b<g-1&&x[b+1]<D;)b++;let N=Math.min(1,Math.max(0,(D-x[b])/Math.max(1e-6,x[b+1]-x[b]))),j=w[b]+(w[b+1]-w[b])*N,L=Math.min(1,Math.abs(w[b+1]-w[b])/Math.max(1e-6,d[b+1]-d[b])/2.5),X=d[b]+(d[b+1]-d[b])*N+a(_,j)*L;l(_,X,j,L,p),h.push(_,j,X),u.push(p.r,p.g,p.b)}}for(let E=0;E<s;E++)for(let _=0;_<r;_++){let S=E*(r+1)+_,I=S+1,M=S+r+1,b=M+1;f.push(S,I,M,I,b,M)}let v=new fe;return v.setAttribute("position",new jt(h,3)),v.setAttribute("color",new jt(u,3)),v.setIndex(f),v.computeVertexNormals(),oe(v,me("#ffffff",{vertexColors:!0,noise:.1,noiseScale:6,ramp:"soft",snow:1}))}function h1(n,{s:t=.5,flat:e=.66,moss:i=.5,stone:s=["#8c8f8a","#7d8380","#9a9a90"],green:r=["#6d8f3e","#7fa049","#5c7f3a"]}={}){let o=new nn(t,3),a=o.attributes.position,l=n()*90,c=Yn(Math.floor(n()*900)),h=new Float32Array(a.count*3),u=new Et,f=Me(0,0,0);for(let g=0;g<a.count;g++){f.fromBufferAttribute(a,g).divideScalar(t);let y=.72+.42*c(f.x*1.2+l,f.y*1.2+f.z*1.7)+.16*(c(f.x*3.4+l,f.z*3.4+f.y*2)-.5)-Math.max(0,f.y-.45)*.35;a.setXYZ(g,f.x*y*t,Math.max(-.35*t,f.y*y*t*e),f.z*y*t*.92)}o.computeVertexNormals();let p=o.attributes.normal;for(let g=0;g<a.count;g++){let y=a.getX(g)/t,m=a.getY(g)/t,d=a.getZ(g)/t,w=c(y*4+l,d*4+11),x=p.getY(g)+(w-.5)*.7;u.set(s[Math.floor(c(y*5+3,m*7+d*3)*2.99)]).multiplyScalar(.72+.42*Math.min(1,Math.max(0,m+.55))),x>1-i&&u.lerp(Pn(r[Math.floor(w*2.99)]),.88),h.set([u.r,u.g,u.b],g*3)}return o.setAttribute("color",new ie(h,3)),o.deleteAttribute("uv"),o}var G_=`
float aHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float aNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(aHash(i), aHash(i + vec2(1.0, 0.0)), f.x), mix(aHash(i + vec2(0.0, 1.0)), aHash(i + vec2(1.0, 1.0)), f.x), f.y); }
`;function u1({x0:n,x1:t,lip:e,drop:i=3,run:s=1.5,gaps:r}){let l=[],c=[],h=[];for(let y=0;y<=28;y++)for(let m=0;m<=66;m++){let d=n+(t-n)*m/66,w=e(d),x=y<=8?0:((y-8)/20)**1.3,v=y<=8?(y/8-1)*s:x*i;if(l.push(d+.1*x,y<=8?.05:.05-v,y<=8?w+v+.2:w+.2+.52*Math.sqrt(Math.min(1,x*2))),c.push(d,v),m<66&&y<28){let E=y*67+m;h.push(E,E+66+1,E+1,E+1,E+66+1,E+66+2)}}let f=new fe;f.setAttribute("position",new jt(l,3)),f.setAttribute("uv",new jt(c,2)),f.setIndex(h);let p={uTime:Jt.uTime,uEnds:{value:new Qt(n,t)},uRun:{value:s},uDrop:{value:i},uGap:{value:r.map(y=>new Qt(...y))},uPoolA:{value:new Et},uPoolB:{value:new Et},uLight:{value:new Et(1,1,1)}},g=new Pe(f,Qe({uniforms:p,side:Tn,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:G_+`
      uniform float uTime, uRun, uDrop; uniform vec2 uEnds, uGap[3]; uniform vec3 uLight, uPoolA, uPoolB; varying vec2 vUv;
      void main() {
        float x = vUv.x, s = vUv.y, on = clamp(1.0 + s / uRun, 0.0, 1.0);                             // on 0 잔잔한 물 ~ 1 턱
        float flow = s > 0.0 ? s * 1.25 - uTime * 2.4 : s * 1.1 - uTime * 1.2;
        float a = aNoise(vec2(x * 7.0, flow)) * 0.58 + aNoise(vec2(x * 15.0 + 4.0, flow * 1.9 + 1.7)) * 0.42;
        vec3 uPool = mix(uPoolA, uPoolB, smoothstep(0.35, 0.95, (x - uEnds.x) / (uEnds.y - uEnds.x)));
        float side = min(x - uEnds.x, uEnds.y - x);                                                    // 물줄기 가장자리까지의 거리
        for (int i = 0; i < 3; i++) side = min(side, abs(x - uGap[i].x - 0.05 * s) - uGap[i].y * (0.75 + 0.35 * smoothstep(0.0, 0.7, s)));
        side += (aNoise(vec2(x * 5.0, s * 1.6 - uTime * 1.1)) - 0.5) * 0.16;                           // 가장자리는 들쭉날쭉하다
        if (side < 0.0) discard;
        if (s < 0.0) { // 턱으로 밀려가는 물살: 잔물결이 턱 쪽으로 미끄러진다
          float w = aNoise(vec2(x * 1.7 + 2.0, s * 9.0 - uTime * 2.6));
          bool lit = w > mix(0.95, 0.78, on * on);
          if (!lit && s < -0.34 - 0.12 * a) discard;                                                   // 턱에 닿은 물은 못의 물빛 그대로 이어진다
          gl_FragColor = vec4(lit ? mix(uPool * 1.5, uLight, 0.55) : a > 0.6 ? uPool * 1.22 : uPool, 1.0);
        } else {
          float thin = smoothstep(0.52, 0.30, aNoise(vec2(x * 1.3 + 7.0, 3.0))) * smoothstep(0.15, 0.6, s);    // 물이 성긴 자리에는 젖은 바위가 비친다
          if (a < thin * 0.52) discard;
          float foam = smoothstep(0.0, 0.75, s) * 0.30 + smoothstep(0.55, 0.95, s / uDrop) * 0.25 + smoothstep(0.10, 0.0, side) * 0.16;      // 떨어질수록 하얗게 부서진다
          float w = a + foam;
          vec3 c = w > 0.78 ? uLight : w > 0.62 ? vec3(0.80, 0.94, 0.95) * uLight : w > 0.46 ? mix(uPool * 1.28, vec3(0.58, 0.82, 0.86) * uLight, smoothstep(0.1, 0.8, s)) : mix(uPool, vec3(0.42, 0.68, 0.75) * uLight, smoothstep(0.1, 0.9, s));
          gl_FragColor = vec4(c, 1.0);
        }
        gNormal = vec4(0.0);
      }`}));return g.frustumCulled=!1,g.renderOrder=3,{mesh:g,u:p}}function f1(n,{count:t=160,spread:e=.9,rise:i=.8}={}){let s=new fe,r=new Float32Array(t*4).map(()=>Math.random());s.setAttribute("position",new ie(new Float32Array(t*3),3)),s.setAttribute("aSeed",new ie(r,4));let o={uTime:Jt.uTime,uWind:Jt.uWind,uWindStrength:Jt.uWindStrength,uOrigin:{value:n.clone()},uSpread:{value:e},uRise:{value:i},uColor:{value:new Et(1,1,1)}},a=new ti(s,Qe({uniforms:o,vertexShader:`
      uniform float uTime, uSpread, uRise, uWindStrength; uniform vec3 uOrigin, uWind; attribute vec4 aSeed; varying float vA;
      void main() {
        float life = 0.8 + aSeed.y * 1.1, t = fract(uTime / life + aSeed.x), ang = aSeed.z * 6.2832, sp = uSpread * (0.25 + aSeed.w * 0.9);
        vec3 p = uOrigin + vec3(cos(ang) * sp * t, uRise * (0.4 + aSeed.w) * (t * 2.2 - t * t * 1.7), sin(ang) * sp * t * 0.6);
        p.xz += uWind.xz * (0.1 + uWindStrength) * t * 0.5;
        vA = (1.0 - t) * step(-0.02, p.y - uOrigin.y);
        gl_PointSize = (aSeed.w > 0.8 && t < 0.35) ? 2.0 : 1.0;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,fragmentShader:"uniform vec3 uColor; varying float vA; void main() { if (vA < 0.3) discard; gl_FragColor = vec4(uColor, 0.9); gNormal = vec4(0.0); }"}));return a.frustumCulled=!1,{mesh:a,u:o}}var dh=Yn(31),zr=Yn(404),p1=Yn(91),W_=(n,t,e)=>Math.min(e,Math.max(t,n));function q_(n,t){let e=(dh(n*.17+3,t*.17+8)-.5)*2.6+(dh(n*.42+20,t*.42)-.5)*1.3+(dh(n*1.3,t*1.3+9)-.5)*.45,i=-9.7-t+e*.6+Math.max(0,Math.abs(n)-8.5)*.42,s=t-7.9+e*.45+Math.max(0,Math.abs(n)-8)*.3,r=-12.1-n+e*.6,o=n-12.1+e*.6,a=1.7-Math.hypot(n+12.6,(t-5.4)*.8)+e*.12,l=.62-Math.hypot((n-8.4)*.62,t+5.9)+e*.1,c=Math.max(i,s,r,o,a,l);if(c<0)return Math.max(-.07+c*.27,-1.3);let h=.05+Math.min(c,.9)*.34+Math.max(0,c-.9)*.13+(dh(n*.8,t*.8+3)-.5)*.26*ce(.2,.9,c);return h+(.02-h)*ce(-13.2,-15,t)}var J0=[[-5.6,-6.7,.75],[8.9,-4.6,.95],[10.6,1.2,.7],[-9.9,-3.2,.8],[6.2,-8,.7]],He={x:[5,10.3]},Xn=n=>(n>4.2?5.55-.5*(n-4.2):5.55+1.9*(4.2-n))+(zr(n*.8+4,11)-.5)*.6+(zr(n*.42+2,31)-.5)*.9,Ja=n=>.95+(p1(n*.33+2.2,5)-.5)*.7+.75*Math.exp(-(((n-7.4)/2.2)**2))+.35*ce(8,12,Math.abs(n-1));function Y_(n,t){let e=(zr(n*.21+5,t*.21+2)-.5)*2.4+(zr(n*.6+9,t*.6)-.5)*1.2+(zr(n*1.7,t*1.7+4)-.5)*.5,i=t<-3?-9:t-Xn(n);if(i>0)return d1(n)-5.2*ce(.02,.55,i)-i*.4;let s=-8.7-t+e*.45+Math.max(0,Math.abs(n-1)-8)*.55,r=t-7.7+e*.5+Math.max(0,Math.abs(n)-8)*.35,o=-11.9-n+e*.6,a=n-11.9+e*.6,l=1.7-Math.hypot(n+12.6,(t-5.4)*.8)+e*.12,c=-9;for(let[f,p,g]of J0){let y=n-f,m=(t-p)*1.25,d=y*y+m*m;d<25&&(c=Math.max(c,g*.8-Math.sqrt(d)))}let h=Math.max(s,r,o,a,l,c),u;return h<0?u=Math.max(-.07+h*.31,-1.3):(u=.05+Math.min(h,.9)*.34+(zr(n*.8,t*.8+3)-.5)*.24*ce(.2,.9,h),u+=Math.min(1.1,Math.max(0,Math.max(o,a)-.7)*.45),s>0&&(u=Math.max(u,.05+J_(n,s))),u+=(.02-u)*ce(-11.9,-13.1,t)),i>-5?Math.max(u,d1(n)+i*(.24+.9*ce(He.x[0]+1.6,He.x[0]-2.2,n)+.9*ce(He.x[1]-.6,He.x[1]+1.4,n))):u}var Za=(n,t)=>t>Z0(n),Z0=n=>Jo==="valley"?Xn(n)+(m1(n)>.3?-.12:.2):99,m1=n=>Math.max(ce(He.x[0],He.x[0]-.7,n),ce(He.x[1],He.x[1]+.7,n)),d1=n=>-.13+m1(n)*(.42+(zr(n*2.1,5)-.5)*.3),Qa=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function X_(n,t,e){let i=n/e+(p1(n*.9+t*13,7)-.5)*.5+t*3.7,s=Math.floor(i),r=Qa(s,t+50)*.36;i-s<r&&s--;let o=s+Qa(s,t+50)*.36,a=s+1+Qa(s+1,t+50)*.36;return[Qa(s,t),Qa(s,t+20),Math.min(i-o,a-i)*e]}var K_=[[1,2.3,1.45,.86],[2,1.7,.78,.54],[3,1.25,.14,.25]],g1=[0,0,0],x1=[0,0,0],y1=NaN,A1=0;function Q_(n){let t=Ja(n);K_.forEach(([e,i,s,r],o)=>{let[a,l,c]=X_(n,e,i);g1[o]=s+(a-.5)*.62+(c<.07?.16:0),x1[o]=t*(r+(l-.5)*.34)}),A1=t*.94,y1=n}function J_(n,t){n!==y1&&Q_(n);let e=0;for(let i=0;i<3;i++){let s=t-g1[i];s>0&&(e=Math.max(e,x1[i]*ce(0,.1,s)*(1-.07*Math.exp(-s*7))))}return e+(Math.max(e,A1+(t-2.2)*.12)-e)*ce(1.75,2.35,t)}var is={lake:{name:"호숫가",height:q_,water:{shallow:"#8fae93",deep:"#2f6a78",foam:"#e4efe6"},bed:[12760195,11907201,10988671,10004609,8889220,7773830,6789255,5804680,5213320,4621959,4227205,3832705,3569022,3305594,3042166],weeds:30,leaf:["#d98f3a","#c4632f","#e0b04a","#a8502e"]},valley:{name:"산골 계곡",height:Y_,water:{shallow:"#a3cdb0",deep:"#1f7476",foam:"#f2fbf6"},bed:[11646628,10991009,10335135,9614493,8894365,7976347,6663832,5219989,4431249,3642508,3116168,2721154,2391421,2127480,1863283],weeds:7,leaf:["#ffc6d8","#f9a0be","#ffe1ea","#f48bae"]}},Jo="lake",ja=n=>{Jo=is[n]?n:"lake"},we=()=>Jo,Hr=()=>is[Jo],he=(n,t)=>is[Jo].height(n,t),pn=(n,t)=>Jo==="valley"&&t>Xn(n)-.1?0:W_(-he(n,t)/1.3,0,1);var ee=(n,t,e=0,i=0,s=0)=>(n.translate(e,i,s),Ye(n,t)),sn=(n,t=.05)=>oe(In(n),me("#ffffff",{vertexColors:!0,noise:t,snow:.35})),ss=(n,t,e,i=10)=>new qe(n,t,e,i),Vr=(n,t=1)=>new nn(n,t),v1=(n,t=.27)=>[ee(ss(t,t+.02,.04),"#c9ad72",0,.09),ee(ss(.12,.15,.12,8),"#d4ba80",0,.16),ee(ss(.153,.155,.045,8),n,0,.125)],w1={straw:()=>v1("#a33f33"),beanie:()=>[ee(Vr(.155).scale(1,.95,1),"#b8392f",-.01,.08),ee(ss(.162,.162,.07,9),"#f0e2c4",-.01,.06),ee(Vr(.065,0),"#f6ecd6",-.01,.27)],cap:()=>[ee(Vr(.155).scale(1,.85,1),"#2f6fae",-.01,.08),ee(new Ae(.2,.03,.23),"#f0ead8",.19,.075),ee(Vr(.03,0),"#f0ead8",-.01,.215)],rain:()=>[ee(ss(.2,.3,.05),"#d99a1c",-.05,.07),ee(Vr(.165).scale(1,.9,1),"#f5c12e",-.01,.1)],flower:()=>[...v1("#5f8a4a"),...[[.12,.09],[.15,-.02],[.08,-.13],[-.03,.15],[-.13,.08]].map(([n,t],e)=>ee(Vr(.05,0),["#f58fb0","#ffe07a","#ffffff"][e%3],n,.145,t))],leaf:()=>[ee(ss(.36,.33,.035,11),"#5fa04a",-.02,.13),ee(ss(.2,.3,.05,9),"#74b558",-.02,.165),ee(ss(.015,.025,.14,5),"#4a7f3a",-.02,.25)]};function b1(n="straw"){let t=new ae,e="#7c7350",i="#665e42",s="#e6b38b",r=(c,h,u)=>new Ae(c,h,u);t.add(sn([ee(r(.36,.13,.12),"#38455e",.13,.07,.08),ee(r(.36,.13,.12),"#2f3a50",.13,.07,-.08),ee(r(.11,.26,.11),"#38455e",.32,-.08,.08),ee(r(.11,.26,.11),"#2f3a50",.32,-.08,-.08)]));let o=new ae,a=new ae,l=new ae;return o.add(sn([ee(ss(.13,.17,.4,7),e,0,.27,0),ee(ss(.105,.12,.07,7),"#f0d9a8",.01,.48,0)])),a.position.set(.02,.6,0),a.add(sn([ee(Vr(.13),s,.01,0,0),ee(r(.17,.12,.23),"#3b2a22",-.055,.01,0),...(w1[n]||w1.straw)()])),l.position.set(.03,.4,.13),l.add(sn([ee(r(.3,.09,.09),i,.13,0,0),ee(r(.08,.08,.08),s,.31,0,0)])),o.add(a,l),t.add(o),{group:t,body:o,head:a,arm:l}}function M1({root:n,env:t,geo:e}){let{project:i,PPU:s,SE:r,CE:o,BOTTOM:a,VIEW_W:l,VIEW_H:c}=e,h=new Et,u=new Et;function f({order:g=4,mirror:y=!0}={}){let m={uMap:{value:null},uLight:{value:new Et(1,1,1)},uAlpha:{value:1},uExp:{value:1}},d=new Pe(new Wn(1,1),Qe({uniforms:m,side:Tn,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
        uniform sampler2D uMap; uniform vec3 uLight; uniform float uAlpha, uExp; varying vec2 vUv;
        void main() { vec4 t = texture2D(uMap, vUv); float a = t.a * uAlpha; if (a < 0.02) discard; gl_FragColor = vec4(-log(1.0 - min(t.rgb * uLight, vec3(0.94))) / uExp, a); gNormal = vec4(0.0); }`}));return d.frustumCulled=!1,d.renderOrder=g,d.visible=!1,n.add(d),y||d.layers.set(2),{mesh:d,u:m,put(w,x,v,E,_,S,I=!1){let M=v/(s*o);m.uMap.value=w,d.position.set((E+x/2-l/2)/s,((c-_)/s+a+S*r)/o-M/2,S),d.scale.set((I?-x:x)/s,M,1),d.visible=!0},stand(w,x,v,E,_=!1,S=0){let[I,M]=i(x,v,E);return w.ready?this.put(w.tex,w.w,w.h,Math.round(I)-(_?w.w-1-w.fx:w.fx),Math.round(M)-w.fy,E+S,_):d.visible=!1,[I,M-w.h*.45]},hide(){d.visible=!1}}}function p(g,{lamp:y=0,floor:m=.1}={}){let d=t.hemi,w=t.key;h.setRGB(d.color.r*d.intensity+w.color.r*w.intensity*.4,d.color.g*d.intensity+w.color.g*w.intensity*.4,d.color.b*d.intensity+w.color.b*w.intensity*.4).multiplyScalar(.74);let x=h.r*.3+h.g*.55+h.b*.15;u.setRGB(x,x,x),h.lerp(u,.4),h.setRGB(h.r+m*t.night+y*t.lamps*.95,h.g+m*t.night+y*t.lamps*.7,h.b+m*1.3*t.night+y*t.lamps*.42),g.u.uLight.value.copy(h),g.u.uExp.value=t.post.exposure}return{board:f,lit:p}}var j0={};function _1(n,[t,e],[i,s],r,o=0){if(j0[n])return j0[n];let a=document.createElement("canvas"),l=a.getContext("2d"),c=new Ho(a),h=j0[n]={tex:c,w:t,h:e+2,fx:i,fy:s,ready:!1},u=r.map(f=>Object.assign(new Image,{src:"data:image/png;base64,"+f}));return a.width=t,a.height=e+2,c.magFilter=c.minFilter=Be,c.generateMipmaps=!1,c.colorSpace=Sn,Promise.all(u.map(f=>f.decode())).then(()=>{if(o){l.fillStyle="rgba(16,10,14,.34)";for(let f=-1;f<=1;f++){let p=Math.round(o*(f?.86:1));l.fillRect(i-p,s+f,p*2,1)}}for(let f of u)l.drawImage(f,0,0);c.needsUpdate=!0,h.ready=!0}),h}var $a={dockSit:{size:[9,9],foot:[4,9],scarf:"iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAIElEQVR42mNgGHyAEV3gkYf9fxhbbsdBRpw6kRUOAAAAtugGaiWeO20AAAAASUVORK5CYII=",calico:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAhElEQVR42mNgQANRftH/GRgYGN7N9/kPE2NhwAL+fnkGUciQ9l8ocQsjVgV/vzz7b6tj8B+mGAPcv3D4P0zh6+VzMBW9m+8DV3D/wmG4AiZkBcga5FSUGVAUoStgYGBguH/9OgOGSQwMDAy3bz+DSypqaiIUeTl4wk1RVZVieLu+FCMoABs7S+zfrWsrAAAAAElFTkSuQmCC","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAhElEQVR42mNgQANRftH/GRgYGN7N9/kPE2NhwAL+fnkGUciQ9l8ocQsjVgV/vzz735WV8B+mGAPcv3D4P0zh6+VzMBW9m+8DV3D/wmG4AiZkBcga5FSUGVAUoStgYGBguH/9OgOGSQwMDAy3bz+DSypqaiIUeTl4wk1RVZVieLu+FCMoAMWLTKdqj0KvAAAAAElFTkSuQmCC","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAhUlEQVR42mNgQANRftH/GRgYGN7N9/kPE2NhwAL+fnkGUciQ9l8ocQsjVgV/vzz7b6tj8B+mGAPcv3D4P0zh6+VzMBW9m+8DV3D/wmG4AiZkBcga5FSUGVAUoStgYGBguH/9OkKRl4MnXMHt28/gkoqamghF2w5sh3tRVVWK4e36UoygAACq3E4afmE8CAAAAABJRU5ErkJggg=="],cheese:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAoklEQVR42mNgQAN3e23+MzAwMHzZkvwfJsbEgAV83531n5mdHa4QQ5GUnh4DAwMDg1vhMQZmdnbsJr28/4iBgYGBYVe/FcPLc0KY1nxYHvD/75uz//++Ofv/wSwfTDd9WB7wH1mDbFAjA4oidAUMDAwML2+fZ8Dqu5vn78MlxVUNEYpOlun///HhPQMDAwODuqEiw+P1k+GSf9+c/c/AwMAAAJl2O3DkUXYuAAAAAElFTkSuQmCC","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAoklEQVR42mNgQAN3e23+MzAwMHzZkvwfJsbEgAV83531n5mdHa4QQ5GUnh4DAwMDw9y5hxiY2dmxm/Ty/iMGBgYGhuRkO4aX54QwrfmwPOD/3zdn//99c/b/g1k+mG76sDzgP7IG2aBGBhRF6AoYGBgYXt4+z4DVdzfP34dLiqsaIhSdLNP//+PDewYGBgYGdUNFhsfrJ8Ml/745+5+BgYEBAKvRO3DmEIlVAAAAAElFTkSuQmCC","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAApUlEQVR42mNgQAN3e23+MzAwMHzZkvwfJsbEgAV83531n5mdHa4QQ5GUnh4DAwMDg1vhMQZmdnbsJr28/4iBgYGBYVe/FcPLc0KY1nxYHvD/75uz//++Ofv/wSwfTDd9WB7wH1mDbFAjA4oidAUMDAwML2+fRyg6WaYPV3Dz/H24pLiqIUKReddFxh8f3jMwMDAwqBsqMjxePxku+ffN2f8MDAwMACnDPQMIabMeAAAAAElFTkSuQmCC"],mackerel:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAl0lEQVR42mNgQAP9XV3/GRgYGHZu3fAfJsbEgAUc2rfzPycnJ1whhiJjE30GBgYGhsLccgZOTk7sJj24/whi7eROBrlH9zGtWbdq2f/vH57+//7h6f9Fc2djumndqmX/kTWEBnsxoChCV8DAwMBw+/otBqy+O3vmIlxSVVMNoSg/K+f/m9fv4D5buX4HXPL7h6f/GRgYGABM+Dw31vFebQAAAABJRU5ErkJggg==","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAnElEQVR42mNgQAP9XV3/GRgYGHZu3fAfJsbEgAUc2rfzPycnJ1whhiJjE30GBgYGhhVL1jBwcnJiN+nB/UcMDAwMDBExIQxyj+5jWrNu1bL/3z88/f/9w9P/i+bOxnTTulXL/iNrCA32YkBRhK6AgYGB4fb1WwxYfXf2zEW4pKqmGkJRflbO/zev38F9tnL9Drjk9w9P/zMwMDAAAGSHPDfHICwzAAAAAElFTkSuQmCC","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAm0lEQVR42mNgQAP9XV3/GRgYGHZu3fAfJsbEgAUc2rfzPycnJ1whhiJjE30GBgYGhsLccgZOTk7sJj24/whi7eROBrlH9zGtWbdq2f/vH57+//7h6f9Fc2djumndqmX/kTWEBnsxoChCV8DAwMBw+/othKL8rBy4grNnLsIlVTXVEIomTpvC+Ob1O7jPVq7fAZf8/uHpfwYGBgYA3Xs988/vbYoAAAAASUVORK5CYII="],tuxedo:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAkElEQVR42mNgQAMhXhH/GRgYGNJjsv7DxJgYsIDYoIT/3759gyvEUMTJwcHAwMDA0Fn4j+Hbt2/YTZo2vYaBgYGBobyfiaEtyAbTmhCviP+/v7z4//vLi/+fX97BdBPMwTDAwc3DgKIIXQEDAwPD7Wu3GLD67tmLF3BJVS01hKLfX17ATZGSkGBIyaiDS8LkADJGNubVHw8wAAAAAElFTkSuQmCC","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAkUlEQVR42mNgQAMhXhH/GRgYGNJjsv7DxJgYsIDYoIT/3759gyvEUMTJwcHAwMDAEBOsx/Dt2zfsJk2bXsPAwMDAsGTtJYa2IBtMa0K8Iv7//vLi/+8vL/5/fnkH000wB8MABzcPA4oidAUMDAwMt6/dYsDqu2cvXsAlVbXUEIp+f3kBN0VKQoIhJaMOLgmTAwAJXzbmWAp95wAAAABJRU5ErkJggg==","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAlUlEQVR42mNgQAMhXhH/GRgYGNJjsv7DxJgYsIDYoIT/3759gyvEUMTJwcHAwMDA0Fn4j+Hbt2/YTZo2vYaBgYGBobyfiaEtyAbTmhCviP+/v7z4//vLi/+fX97BdBPMwTDAwc3DgKIIXQEDAwPD7Wu3EIp+f3kBV/DsxQu4pKqWGkIRK48EI4wjJSHBkJJRB5eEGQAAxd03ELN5ufIAAAAASUVORK5CYII="],white:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAkklEQVR42nXQPQ7CMAyG4TcM/BQJ2JgQLIWBo3AaLsIJ2LlM1g6BhapSFoZKGWgJg5kStQS+xZL12LIMX6mrQgDEOwm9AT8SQKgJWixXAByOJ/7GGi3inYh38ricJQFtXUVgjY5AdQHAaDqPQ2o4U/GmALopTUFvU0D325XxJGO92/c3WaPl/WoA2ORb2uaZvOIDSSVNtqW/j/QAAAAASUVORK5CYII=","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAiElEQVR42nXQLQ7CQBCG4XcR/CbtEcAAguvhuQfB9zJrKxYMpMkaRJMKWooY1Gy2Xfjk5Jkvk4FR6qoUAOkb0dmEH1EQwwRI38j5dJS/yDsrCp/FJUVdXQXgnQ3AxABgtsrDkplmJhyuIM7DlQyaFN1vV+aLJev9YdjknZXPuwVgs93Rta/kFV/0tVpwIy+9jgAAAABJRU5ErkJggg==","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAmUlEQVR42nXQPQrCQBCG4Xct/AUVCwOCaKMpbL2Fp/EinsDey2ybYmOjBNJYBFKYuBZjtWt09WsGhmeGYeArRZYIgNhSXK/FjzjgaoDG0RyA3f7A3+RGi9hSxJZyOx0lAHWReZAb7YFqAoDOYOSHVHuo/E0ONHM1yRvnRstkGgFwOad0e30W8eZz0yzequejAmC5WlNX9+AVL+1KSqIiwHqJAAAAAElFTkSuQmCC"],black:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAk0lEQVR42m3QMQ6CUAzG8T+Oz0RJIHgNRicTFwYXGJgcdHdw0WPoXZxcPY8Ekj4YMamTT8HXsf3la1oY1WZdKMBhf9RPb4KntsVOxYqDfyiczwC4nECs+JPEtgCcr5DGBoDgF+RZqVNjHL4/bsEgKc9K9a11aAwA6qbBe92zqtwwjqIvWqYr7fsXAIskoe26wSsA3pLHMIbCdaN+AAAAAElFTkSuQmCC","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAlklEQVR42m3QMQ6CQBCF4R/LNVETCF5jSysTGwoaKLCxkN7CO1nbWNlyBa8hgWQXSkzGylVwp5z58iYzMKl0lwvAqTzLpzfDU4f8KMYaB//QarkAoNxrjDX+JGM7AC7XBzpSAAS/IEsKmSvl8L26BaOkLCnEt9ahKQBo2hbvdc+6dsMoDL9oo7cyDC8A1nFM1/ejVwC8AVHvMYYLK0nJAAAAAElFTkSuQmCC","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAmklEQVR42m3QIQ7CQBCF4X+RSwIkbco1KlEkmApMK6oQ4BEYOAbcBYUlQSG5Bg1NdltZkkGxpWWfnPnyJhnoZbnIBGC72cl3NsCTVbYWY42Df2gyHgFw3IOxxt9kbAXA4QRxqAFQvyBNchlq7fDleladpjTJxXfWoT4AeJVli2bx3IFnUbhlGAQtuj9uqmneAEyjiKquO68A+AAiJDLhNewg8QAAAABJRU5ErkJggg=="]},dockLook:{size:[9,9],foot:[4,9],scarf:"iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAH0lEQVR42mNgGHyAEZvgIw/7/zC23I6DWNWgKBoAAACm6AZqt8AqLAAAAABJRU5ErkJggg==",calico:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAlUlEQVR42mNgwAKi/KL/MzAwMLyb7/OfgYGBgYUBB/j75RlEIUPaf5wK/n559t9Wx+D/3y/P/jNiU3T/wuH/cirKDAwMDAzvNm/DVPBuvs9/mEn3Lxz+z8DAwMCILMnAwMDAHzoLroGZR4qRgYGBgQlZAYqV16/D2UzIErdvP4NLKmpqIhR5OXjCTVFVlWJ4u74UIxgAZGxDaiwOIBgAAAAASUVORK5CYII=","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAlUlEQVR42mNgwAKi/KL/MzAwMLyb7/OfgYGBgYUBB/j75RlEIUPaf5wK/n559r8rK+H/3y/P/jNiU3T/wuH/cirKDAwMDAzvNm/DVPBuvs9/mEn3Lxz+z8DAwMCILMnAwMDAHzoLroGZR4qRgYGBgQlZAYqV16/D2UzIErdvP4NLKmpqIhR5OXjCTVFVlWJ4u74UIxgAC99EJRIheRIAAAAASUVORK5CYII="],cheese:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAqklEQVR42mNgwALu9tr8Z2BgYPiyJfk/AwMDAyMuRVJ6egwMDAwMf3/+ZGDCpgimwK3wGAMzOzt2kx7M8vkvrijHwMDAwPDynBCmgg/LA/7/fXP2/983Z/8/mOWD6qYPywP+MzAwMPC61sI1MIsYMzIwMEDcBFOADF7ePg9nozj85vn7cElxVUOEopNl+v9/fHjPwMDAwKBuqMjweP1kuOTfN2f/MzAwMAAAPYQ6Wa1BAN0AAAAASUVORK5CYII=","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAqElEQVR42nWOoQrCYBRGz1xYsogwMAgLYpsMq9W2sHfwHWw+gsk2WF60+AQ2w1wWEQemwcAFgws/1yD7dTi/dOE73+VASy7rmQA8dgsBMP5BA9cFQFUVnTaoBqJoj2lZ7Z+y0BfbGQKQH3u/QBkHoopEVJFIFvpNpzIOBKA7X+mB2Z8awNupBr6Tn1N9N8RP6VWX9sj7QIflRJ7lHYCx53DbbnSpikQAXq96OtildLMQAAAAAElFTkSuQmCC"],mackerel:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAp0lEQVR42nWPoQrCUBSGvw3LbXZhaFAwGbTbBF9FFDH5Dis+wFhZGGxhWgRXDGYNJkGDICwpctvisd1NnF868H/ncH6oYOW6ApBuNwJQ4w+HfWpEu0roD3oALGZLlFJYVVLge9JsOQA4j/uvkMSh5DqTXGcS+J4AxaUkDgVgPBqaBVVvWAB2WShzu1zN/PX46Xg2YbvbKaT5ZCqv59u0itY7E+Y6E4AP6l47GYvjGNoAAAAASUVORK5CYII=","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAApUlEQVR42mNgwAL6u7r+MzAwMOzcuuE/AwMDAwsDDnBo3064QiZsCoxN9BkYGBgYVixZw8DJycmAVdGD+48YGBgYGCJiQhjkHt3HVLBu1bL/3z88/f/9w9P/i+bO/s/AwMDAiCzJwMDA4OlmD9fAKSDNyMDAALEOpgAZ3L5+C85GcdPZMxfhkqqaaghF+Vk5/9+8fgf31cr1O+CS3z88/c/AwMAAANCXPC7+bdopAAAAAElFTkSuQmCC"],tuxedo:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAkUlEQVR42mNgwAJCvCL+MzAwMKTHZP1nYGBgYMSliJODg4GBgYGBi4uLgQmbIpiCzsJ/DN++fcNu0ueXd/5nZbYwMDAwMLQF2WC36veXF/9/f3nx//PLO6hugjl2+aoJcA2sPBKMDAwMEDfBFCCD29duwdkoDn/24gVcUlVLDaHo95cXcFOkJCQYUjLq4JIwOQBs0jY8g0TeiAAAAABJRU5ErkJggg==","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAkUlEQVR42mNgwAJCvCL+MzAwMKTHZP1nYGBgYMSliJODg4GBgYGBi4uLgQmbIpiCmGA9hm/fvmE36fPLO/+zMlsYGBgYGNqCbLBb9fvLi/+/v7z4//nlHVQ3wRy7fNUEuAZWHglGBgYGiJtgCpDB7Wu34GwUhz978QIuqaqlhlD0+8sLuClSEhIMKRl1cEmYHABwPzUhGo4BvAAAAABJRU5ErkJggg=="],white:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAkElEQVR42nXQKw7CQBRG4VMEzwRwKAIGECyF1bARVoBnM7UVAwbSZAyiyQhaBvGjOgxpe+z97s1koKUizwQg7wTQo6MayDu1ovliCcDheKIza1LJO8k7PS9nNUBV5AFYkwogiYcAg8ksLCT9aRIeXoO4h8l+OEb325XhaMxqt/+/ZE2qz7sEYL3ZUpWvxjd8AY6GTbajNf6rAAAAAElFTkSuQmCC","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAiElEQVR42nXQLQ7CQBCG4XcR/CZwBDCA4Hp47kHwXGZtxYKBNFlT0aSCliI+1C5L2n5mxDwzmQz0pMwzAaitBDBiIAGE2gvUVjqfjhpE3lkFWFwvXdSUeQTeWQGYtAkwWazigBkvTTw8gDRPl/1wih73G9PZnPX+8L/JO6vPuwZgs93R1K/OG74HNVpwhk3GhQAAAABJRU5ErkJggg=="],black:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAlUlEQVR42oXOMQrCQBSE4X/FagWzkBCvkdJKsLGwMYWVhfYWNl7Dw6RKm/MkGNgkZYRnIbtGjDjVg/l4DIxku04F4Hy6CID6hUwwB8AEhskYcuB2BdvY/5+SSH+j3WYvM60BsE1LXmRqOiwBHADIi0wBr00ODHOva39/DC+rypdRGL7RMllJ3z8AWMQxbdf58pAeBeAJxjwr+UPaudIAAAAASUVORK5CYII=","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAk0lEQVR42oXOMQuCQBjG8f+F0wV5oNjXuLEpaGlwyaGWhtwb+mxOrn4eJeHU0eAa4i4jo2d64fnx8sBM0l1mAa75zQKIX0iFKwBUqFjMIQfyk8Z05v8nHctvdNgf7VJKAEzXU1aFCKYlgAMAZVUI4LXJgWnubevvj+F10/gyjqI32uitHccHAOskoR8GX56ziwV4Aq24K97O1Wh0AAAAAElFTkSuQmCC"]},dockHappy:{size:[9,9],foot:[4,9],scarf:"iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAIElEQVR42mNgGHyAEV3gkYf9fxhbbsdBRpw6kRUOAAAAtugGaiWeO20AAAAASUVORK5CYII=",calico:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAhElEQVR42mNgQANRftH/GRgYGN7N9/kPE2NhwAL+fnkGUciQ9l8ocQsjVgV/vzz735WV8B+mmMHLwfM/sqL7Fw7/hyl8vXwORA7Z7nfzfeAK7l84DBdnQlcIA3IqynA2E8xh6ArvX7/OgGISDNy+/QwuqaipiaoIZpqqqhTD2/WlGEEBAL4tUc+LxN4eAAAAAElFTkSuQmCC"],cheese:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAqUlEQVR42mNgQAN3e23+MzAwMHzZkvwfJsbEgAV83531n5mdHa4QQ5GUnh4DAwMDw9y5hxiY2dkhJp0s0/+PrOjl/UcMDAwMDMnJdgwvzwlBBF9Mt4cr+rA84P/fN2f//31z9v+DWT6obvqwPOA/urWyQY1wNpNE5kFGbApf3j7PgNV3N8/fh0uKqxqiKhKI3MDIwMDAoG6oyPB4/WS45N83Z/8zMDAwAACy5j2zpgQ8LQAAAABJRU5ErkJggg=="],mackerel:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAo0lEQVR42mNgQAP9XV3/GRgYGHZu3fAfJsbEgAUc2rfzPycnJ1whhiJjE30GBgYGhhVL1jBwcnJCTMrPyvmPrOjB/UcMDAwMDBExIQxyj+5DBGdNnQJXtG7Vsv/fPzz9//3D0/+L5s5GddO6Vcv+o1sbGuwFZzOlZecwYlN4+/otBqy+O3vmIlxSVVMNVVFQWBQjzGcr1++AS37/8PQ/AwMDAwBPdT51MbU4/wAAAABJRU5ErkJggg=="],tuxedo:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAlklEQVR42mNgQAMhXhH/GRgYGNJjsv7DxJgYsIDYoIT/3759gyvEUMTJwcHAwMDAEBOsx/Dt2zeISb+/vPiPrGja9BoGBgYGhiVrLzG0BdmgugHG/v3lxf/fX178//zyDqqbkBXCAAc3D5zNtGbbCkZsCm9fu8WA1XfPXryAS6pqqcHFGdHD59mLFwwHD62AK2DlkWAEAGFePHtVQvVaAAAAAElFTkSuQmCC"],white:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAiklEQVR42mNgQAPvH1/9z8DAwPD/16f/MDEmBiwApgBZIYaC/78+/Z9VX/IfrujZzTMoqp/dPPMfpvD18jkQuc8vbsEV/Xj/GK4AWTMTTBLdWklFNTibiVdCjRGbwoc3r8LZKAoe3L7FwMHJxSCvrg2RZONjhFvHISjLyMDAwKCgqsbw4/s3jKAAAAdiW+bTKXTbAAAAAElFTkSuQmCC"],black:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAoklEQVR42nXQPQ6CQBCG4XeJ1Zr4AwSvsaWViQ2FDRTYWEhvYel9sNUCGwsbr+A1JJIscIC1MG5E8StnnsxkBr6ymMcGYJNuzbvm0JFVvDa60hb+oNFwAEC6VOhKvyZN1cx8Il3VAGSHG8qXAPTcsWtBFCamL6XFu3wv7LooTMy/tQDO+ZqLLvgoSzqvuxeFbfqe10any1EATIKAumlarwB4AkGnMq3wSL3EAAAAAElFTkSuQmCC"]},dockNap:{size:[9,5],foot:[4,5],scarf:"iVBORw0KGgoAAAANSUhEUgAAAAkAAAAFCAYAAACXU8ZrAAAAF0lEQVR42mNgGHjwyMP+/yMP+/8kaQIA7qME0URMkU0AAAAASUVORK5CYII=",calico:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAFCAYAAACXU8ZrAAAAZklEQVR42mNgwAKi/KL/MzAwMLyb7/OfgYGBgQUmARNgYGBgyFnPwPD3yzOIQoa0/4zoChgYGBj4Q2ehmMwEU3D79jMUid6yKobesioGBgYGBkYvB8//S+KZ4Sbcv36dQVFTE0UDABXwIhl5rnIdAAAAAElFTkSuQmCC","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAFCAYAAACXU8ZrAAAAWElEQVR42mNggIJ3833+w3CUX/R/mBgDAwMDCzIHGfz98gyikCHtPyM2Bfyhs1D4TDDG7dvPUCR6y6oYesuqGBgYGBgYvRw8/y+JZ4abcP/6dQZFTU0UDQCEliaulo3FKwAAAABJRU5ErkJggg=="],cheese:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAFCAYAAACXU8ZrAAAAcklEQVR42mNgwALu9tr8Z2BgYPiyJfk/AwMDAyNM4sPygP8w9ttnbxik9PQYGBgYGP7+/AlRhKyAgYGBgV1ECsVkJpiCm+fvo0jMnXuIYe7cQwwMDAwMjCfL9P/LKwowMDAwMIiG9jG8vH2eQVzVEEUDAAi4IfRms5+ZAAAAAElFTkSuQmCC","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAFCAYAAACXU8ZrAAAAb0lEQVR42mNkgIIPywP+w9hvn71hUC4+wvhlS/J/Hp+5jIzoCmCKpPT0GBgYGBj+/vzJwIiugIGBgYFdRAqFzwRj3Dx/H0Vi7txDDHPnHmJgYGBgYDxZpv9fXlGAgYGBgUE0tI/h5e3zDOKqhigaAMSeJGBTYuFYAAAAAElFTkSuQmCC"],mackerel:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAFCAYAAACXU8ZrAAAAcklEQVR42mNgwAL6u7r+MzAwMOzcuuE/AwMDAyNMYt2qZf9h7IcPnjAYm+gzMDAwMHz//h2iCFkBAwMDg4iIMIrJTDAFZ89cRJFYsWQNw4olaxgYGBgYGPOzcv5ra2swMDAwMMRGBzLcvn6LQVVTDUUDACTDIjwRpYdOAAAAAElFTkSuQmCC","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAFCAYAAACXU8ZrAAAAb0lEQVR42mNkgIJ1q5b9h7EfPnjCUFhWxrhz64b/7t4BjIzoCmCKjE30GRgYGBi+f//OwIiugIGBgUFERBiFzwRjnD1zEUVixZI1DCuWrGFgYGBgYMzPyvmvra3BwMDAwBAbHchw+/otBlVNNRQNANRhJIHa1CJKAAAAAElFTkSuQmCC"],tuxedo:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAFCAYAAACXU8ZrAAAAX0lEQVR42nWLMQ5AMAAAr6bqPxgMfYi1Ipp0l5g8xS8kHmRglz7AZqhBOlS49e7gg6buAkDvhgAg3iKSSwmAUuqJ/oJIFoPD+0Q4o3FGAyCu0wfbjgDMy8S+bhRVmQw3GakYnHfxe/AAAAAASUVORK5CYII=","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAFCAYAAACXU8ZrAAAAZklEQVR42mNkgIIQr4j/DEhgzbYVjOkxWf9nLpnGyIhNAQMDAwMnBwcDAwMDAxcXFwMjPgUwwARjPHvxAkUiJliPISZYj4GBgYGB8feXF/8jwwoYGBgYGJavmsBw+9otBlUtNRQNAA+iGodQMpSOAAAAAElFTkSuQmCC"],white:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAFCAYAAACXU8ZrAAAAZ0lEQVR42m2MrQqAQBgERxEM/oHJZjT4lgc+xb2S1aAW5cAqHIJi+UwnnLhpYWYXfrKbQQDktgIQOXDtRlw/D/sKclsJvgJAnBTec+iEZZ48oDuF7hQAwTb2khU5AGlZsY4DddN6gwdYHyqJfP4NdQAAAABJRU5ErkJggg==","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAFCAYAAACXU8ZrAAAAZUlEQVR42mNkgIIf7x//h7G/f/nEICirzfj/16f/jGx8jEzoCmDg/69P/2E0IzYF7Nz8KHwmGOPB7VsoErNbmxhmtzYxMDAwMDA+u3nmPy8/HwMDAwMDj5AEw8ObVxnk1bVRNAAAWa8nUhKR1w0AAAAASUVORK5CYII="],black:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAFCAYAAACXU8ZrAAAAZklEQVR42m2MsQ5AMABEX40kWuVDOpokFoOFgbm7wX8TvqCSGmiiiZsuuXcPftK3owdY7OoBRBiGbvKhO3ehZA6AkuqBvgBAlqaROQnAtu/RYGeDnQ0AojaN14V+1TnHeVKVZXS4Afm0Fsd8JRYtAAAAAElFTkSuQmCC","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAFCAYAAACXU8ZrAAAAaUlEQVR42mNkgAJ/t5D/MPbv338Ytu3fwJgVn/d/2sJJjIzoCmCKBPj5GBgYGBgE+AUYGNEVMDAwMHBzcaHwmWCMl69eoUjEhxowxIcaMDAwMDAwWhjY/RcSFIIazcfw5u1bBhFhYRQNAOZSG9DSYGkhAAAAAElFTkSuQmCC"]}};var Mi=(n,t,e)=>new tt(n,t,e),ph=(n,t=.12)=>oe(n,me("#ffffff",{vertexColors:!0,noise:t,noiseScale:6,snow:.6})),Gr=(n,t,e,i=7)=>new qe(n,t,e,i),Zo=(n,t=1,e=1,i=1)=>new nn(n,1).scale(t,e,i),E1=(n,t,e)=>new Ae(n,t,e);function Z_(){let n=new ae,t=[];for(let i=0;i<2;i++)for(let s=0;s<7;s++){let r=s/7*6.283+i*.45,o=new Cs(.07,.2-i*.03,4);o.scale(1,1,.4),o.rotateX(.85-i*.42),o.translate(0,.075+i*.035,.13-i*.045),o.rotateY(r),t.push(ee(o,i?"#ffd3e0":"#f58fb4"))}t.push(ee(Gr(.17,.13,.03,9),"#4f8a4a",0,.015)),n.add(sn(t));let e=oe(Zo(.055,1,1.35,1),tr("#ffc65e",6,"#ffdb84"),{cast:!1});return e.position.y=.17,n.add(e),n}function mh(n){let t=new ae,e=n?"#f4d35a":"#f7f3e8",i=n?"#e0b83c":"#dfd8c6";return t.add(sn([ee(Zo(.15,1.35,.72,.9),e,0,.08),ee(Zo(.1,1.2,.5,.75),i,-.09,.15),ee(Gr(.05,.075,.17,6),e,.14,.2),ee(Zo(.082),e,.17,.31),ee(E1(.09,.03,.06),"#e8842c",.27,.3),ee(E1(.02,.03,.17),"#23202a",.2,.33),ee(new Cs(.05,.12,4).rotateZ(1.1),i,-.24,.13)])),t.scale.setScalar(n?.55:1),t}var S1={pinwheel({height:n}){let t=new ae,e=[];return[[-3.3,8.45,.72,"#e8544a","#ffe9c9"],[-2.75,8.7,.58,"#3f8fd0","#fff3d6"],[-2.2,8.4,.8,"#f0b53a","#fff3d6"]].forEach(([i,s,r,o,a],l)=>{let c=n(i,s),h=new ae,u=[];t.add(sn([ee(Gr(.02,.025,r,5),"#8a6a4a",i,c+r/2,s)]));for(let f=0;f<4;f++){let p=new fe;p.setAttribute("position",new jt([0,0,0,.25,.02,.05,.13,.2,0,0,0,0,.13,.2,0,.25,.02,.05],3)),p.computeVertexNormals(),p.rotateZ(f*Math.PI/2),u.push(ee(p,f%2?o:a))}u.push(ee(Zo(.035),"#fffbe8",0,0,.05).deleteAttribute("uv")),h.add(ph(In(u.map(f=>f.index?f.toNonIndexed():f)))),h.position.set(i,c+r,s+.05),t.add(h),e.push([h,1.2+l*.35])}),{group:t,update(i,s,r){for(let[o,a]of e)o.rotation.z-=s*a*(.8+r.cur.wind*9)}}},bulbs({height:n}){let t=new ae,e=[[-8.1,8.55],[-4.9,8.85],[-1.7,8.55]].map(([l,c])=>Mi(l,n(l,c),c)),i=1.42,s=[],r=[],o=[],a=["#ffcf7a","#ff9d6a","#ffe9a8","#ffb35a"];for(let l of e)s.push(kn(l,Mi(l.x,l.y+i+.05,l.z),.035,.028,"#5f4735",5));for(let l=0;l<2;l++){let c=e[l].clone().setY(e[l].y+i),h=e[l+1].clone().setY(e[l+1].y+i),u=f=>c.clone().lerp(h,f).add(Mi(0,-.34*4*f*(1-f),0));for(let f=0;f<12;f++)r.push(kn(u(f/12),u((f+1)/12),.011,.011,"#3a322e",3));for(let f=1;f<8;f++){let p=u(f/8),g=oe(Zo(.052,1,1.25,1),tr(a[(f+l)%4],6,["#ffd98a","#ffb98a","#fff0b8","#ffcf7a"][(f+l)%4]),{cast:!1});g.position.copy(p).y-=.07,o.push(g)}}return t.add(sn(s),sn(r),...o),{group:t,lights:[ns(t,Mi(-6.4,1.3,9),{color:"#ffc670",power:2.4,distance:4.2}),ns(t,Mi(-3.2,1.3,9),{color:"#ffc670",power:2.4,distance:4.2})]}},fire({height:n,toWorld:t}){let e=new ae,i=new ae,s=Je(5),r=-4.6,o=8.75,a=n(r,o),l=t(r,a,o),c=ph(Qg(s,{r:.34}),.15);c.position.set(r,a,o);let h=ph(Kg(s,{len:.8,r:.1}),.15);h.position.set(r+.85,a+.08,o+.1),h.rotation.y=1.2,e.add(c,h);let u=Zg({width:.8,height:.85}),f=$g(l.clone().add(Mi(0,.75,0)),{count:22}),p=jg(l.clone().add(Mi(0,.35,0)),{count:40,burst:1});u.material.uniforms.uOrigin.value.copy(l).add(Mi(0,.05,0)),i.add(u,f,p);let g=new Go("#ff9a4a",2,4.6,2);return g.position.set(r,a+.5,o+.35),e.add(g),{group:e,fx:i,update(y,m,d){let w=1-.55*d.cur.rain;g.intensity=(.7+2.6*d.lamps)*w*(1+Math.sin(y*11)*.08+Math.sin(y*27)*.05),u.material.uniforms.uBright.value=.6+.4*d.lamps,u.material.uniforms.uH.value=.85*w;let x=f.material.uniforms;x.uOn.value=.2+.4*d.daylight,x.uColor.value.setRGB(.52,.53,.56).multiplyScalar(.25+.75*d.daylight),x.uGlow.value.setRGB(.36,.16,.05).multiplyScalar(d.night),p.material.uniforms.uRate.value=.3*w}}},tent({height:n}){let t=Yg({L:1.45,W:1.1,H:.82}),e=-6.75,i=8.72;t.group.position.set(e,n(e,i)-.02,i),t.group.rotation.y=-.35;let s=ns(t.group,Mi(.2,.35,0),{color:"#ffb85e",power:1.7,distance:2.6});return{group:t.group,lights:[s]}},canoe(){let n=new ae,t=ph(Xg({L:2.05,B:.5,D:.22}),.06);return n.add(t),n.position.set(.9,.02,6.7),{group:n,update(e){n.position.y=.015+Math.sin(e*1.1)*.012,n.rotation.set(Math.sin(e*.9)*.03,-.12+Math.sin(e*.23)*.05,Math.sin(e*.7)*.012)}}},ducks({rip:n}){let t=new ae,e=[mh(!1),mh(!0),mh(!0),mh(!0)];t.add(...e);let i=r=>[3.4+Math.cos(r)*4.4+Math.sin(r*2.3)*.7,1.2+Math.sin(r)*2.9],s=0;return{group:t,update(r,o){e.forEach((a,l)=>{let c=r*.05-(l?.12+l*.1:0),[h,u]=i(c),[f,p]=i(c+.02);a.position.set(h,-.015+Math.sin(r*2.2+l*1.7)*.012,u),a.rotation.y=-Math.atan2(p-u,f-h)+Math.sin(r*1.3+l*2)*.12}),(s-=o)<0&&(s=1.6,n.ring(e[0].position.x,e[0].position.z,r,.45,1.8))}}},lantern(){let n=new ae,t=[[-3.2,-1.2],[-.6,2.6],[1.6,-3.4],[3.9,.6],[6.4,3.4],[7,-2],[-1.8,5.2]].map(([i,s],r)=>{let o=Z_();return o.position.set(i,0,s),o.scale.setScalar(1.2+r%3*.15),n.add(o),[o,i,s,r*1.9]}),e=[[-1.6,1.6],[4.6,.2]].map(([i,s])=>ns(n,Mi(i,.7,s),{color:"#ffb877",power:2,distance:5.2}));return{group:n,lights:e,update(i){for(let[s,r,o,a]of t)s.position.set(r+Math.sin(i*.07+a)*.5,Math.sin(i*1.4+a)*.01,o+Math.cos(i*.06+a)*.35),s.rotation.y=i*.08+a}}},telescope({height:n}){let t=new ae,e=-9,i=8.5,s=n(e,i),r=[[.2,.12],[-.2,.12],[0,-.22]].map(([a,l])=>kn(Mi(a,0,l),Mi(0,.62,0),.02,.018,"#6b4d34",4)),o=new ae;return t.add(sn(r)),o.add(sn([ee(Gr(.085,.07,.62,8),"#e9e4d6",0,.12),ee(Gr(.1,.1,.09,8),"#c0453a",0,.42),ee(Gr(.045,.045,.14,7),"#3b3f4c",0,-.24),ee(Gr(.02,.02,.24,5),"#3b3f4c",.1,.12)])),o.position.y=.66,o.rotation.z=-.72,t.add(o),t.position.set(e,s,i),{group:t,update(a){t.rotation.y=.5+Math.sin(a*.03)*.25}}}};function T1(n){let{root:t,scene:e,lights:i,prepare:s}=n,r={},o=[];return{make(a){let l=!1;for(let c of a)if(!r[c]&&S1[c]){let h=r[c]=S1[c](n);t.add(h.group),h.fx&&e.add(h.fx),s(h.group),h.fx&&s(h.fx);for(let u of h.lights||[])i.push(u);h.group.visible=!1,h.fx&&(h.fx.visible=!1),l=!0}return l},show(a){this.make(a);for(let l in r)r[l].group.visible=a.has(l),r[l].fx&&(r[l].fx.visible=a.has(l));o=Object.keys(r).filter(l=>a.has(l)).map(l=>r[l])},update(a,l,c){for(let h of o)h.update?.(a,l,c)}}}var $0={deer:{stand:[34,32,15,31,"iVBORw0KGgoAAAANSUhEUgAAACIAAAAgCAMAAABAUVr7AAAARVBMVEUAAAAJBQsXEQ8oISJOLRBXOBxbQChcRzBtX09yUTF1Vzd5X0GGcVSSaD6YcUihd0ytflC2iFm8kWTCmm/Vt5Hfw5rgx6bAunhXAAAAF3RSTlMA/////////////////////////////7CLc98AAADMSURBVHjarZPrDsIgDEZR2RiXQS/M939UcYtmA2Y18fxampO2wDelTrBeSQQOkuKzkxSLg6hEclZQiK80CoMQo7992pYRJ6Mv54ZjhmaK2y9XjOZAzjOztdZtMFPSTd+KuklrEBybhJzXMtHbwGrONN3XMiJtIMKs62ctZQDAFxC9bq8b45xgpSipafJcmOIcY0pFo/I9tM8cFjYvXGbTy9iyu9vQzWTIRlS8EhX3D0XtFd/P/j7J1nSVQ7Wf6lH/pvR/snEQFfWFcs4DTxwOjAy2dbgAAAAASUVORK5CYII="],drink:[34,32,15,31,"iVBORw0KGgoAAAANSUhEUgAAACIAAAAgCAMAAABAUVr7AAAASFBMVEUAAAAIBQsXEQ8ZERFPNB9cRy9hOhRjQiRqUjhxXkdyTip1VjZ4YkiJcVOXb0WceFGneUqng1qwgVG4ilu/lmnCnHHLp33avpggepVaAAAAGHRSTlMA///////////////////////////////p3EQ2AAAA20lEQVR42u2T3Q7CIAyFUXEwChtr+Xn/NxUimwU1xnjryS56ytexliHEX78KwHwAbAwBDNz1CoaYYlVoAqNGIrTVeAfLQ1NHuJyP+ibCHrFzRaiorRMhjjvZkkaPSE2I6KeBMYTL4gtUVegSjQiksLhlLdq2EGndQhgZl+N1l65xTFS/xnJEMzMLoROVvvkQXb4yU2s1VmQesr1R3qjE3w1PiJiQ+HB6BNrB9U1xxOo2KyJ+5prHzUx05juxhoTajfWSp5lRR62UlzeIe5jTG0TKl3+v5KH88m7cAIWSD7+zRspFAAAAAElFTkSuQmCC"],walk1:[34,32,15,31,"iVBORw0KGgoAAAANSUhEUgAAACIAAAAgCAMAAABAUVr7AAAASFBMVEUAAAAQCw0XEQ8oISJPLxRaOyFdRS1pTC9uXEd0VDR7XT2Da06NaEGTfF6YbUOgd02mhmKsfU2yg1O3iVq8kWPAmW3Ho3rZvJZlY9YiAAAAGHRSTlMA///////////////////////////////p3EQ2AAAA+ElEQVR42o2SgZLEEAyGe3eo0CoivP+bnmpva7Ht/WOmSfpJiEzTB4GanqRJPyEqwhMCnj8hsyH1kAcCfYf7RIDojfq5Oy2hlYJ93d2HXFcFoDocRELe9TISwUsxho01RIwZqdUmAWoV3HuSNaUSDheBTR0pUwkjhkOIzrD2WXPUO+/xlDOqRSQFb8zmdmXQbwsbtMoui9myrEWijfevo9O6ilM2pnk4YyReVW0aDKVK1RjqeYRoqStk0oOx1WVVTn8YVUWVzE4/kvvvvyiIyrmIPTrzC+8RUXp53rqQgg+Ro6OHPbUIr/efNhsjrLKbNKz6svdt/9Mv+Q4QgQTht7QAAAAASUVORK5CYII="],walk2:[34,32,15,31,"iVBORw0KGgoAAAANSUhEUgAAACIAAAAgCAMAAABAUVr7AAAASFBMVEUAAAAXEQ8XEhRMLBBUNBtWSj9XPipbNxRbPSNdRi1oTC9zUzN1WTx8Xj+CaUuKclOdc0iihWOrfE2zhle6jl/BmW3HpXzXupNuxdY8AAAAGHRSTlMA///////////////////////////////p3EQ2AAAA/UlEQVR42o2SiXaEIAxFmWpbhLAIBP7/TwuoBQGHeUcFwj2JWQh5EBdkJolyhggPM4Tb3xnCNAKfeEF8uZ9JIGu1+Hr3t+h2+F5ezwR4NF0U4PxGuDYhEB6RZ0UWvHdmaf36iNRqqwLYypn1RqgQstkVwup7HAEhE0XWNEhsazbbrIMQS9eR6FprkxQhq+XSNy2WSqpI6d3GdBSl/QCFsG+HWNoOehZ8YP8J+p2NRsyXMVQoB3MrmaoQTtQAyU85qD4SJEfXPh26kWTp+rJCfShIqgI/S5G9sXZatlzLE6HVt4geSO7/to6RajkLS9dnhN5tl662rudLqvUj/QEPrBIKxCu1+wAAAABJRU5ErkJggg=="]},otter:{swim1:[44,15,21,12,"iVBORw0KGgoAAAANSUhEUgAAACwAAAAPCAMAAACoYt2rAAAARVBMVEUAAAASDQ4vGxY9JBhFKRpOMSFWOihaQC5cSTlnTjlrVUJ4VD1+XUWIZ06RcVeYeF+fgGWhhW6qi26uk3i1mHy2nYfCqZGntb5YAAAAF3RSTlMA/////////////////////////////7CLc98AAACCSURBVHja5ZHRDsIgDABxg0IZpaMt/v+nCiYaXTTZky9e+ni9pKlzfw2kiKflSCQYz7lYSxNm+C68sNfKdCFePps5m5nKRM1apUJi/SjjXe3XiYmqaO/KtGHRjOl5Q8LRywYOeO8TbbU1Zh7ZDWFN71UfAoAfew9gDEAIfl2W3/zoBjApByWdD6QAAAAAAElFTkSuQmCC"],swim2:[44,15,21,12,"iVBORw0KGgoAAAANSUhEUgAAACwAAAAPCAMAAACoYt2rAAAARVBMVEUAAAASDQ4wGhM4Ixo/IxZCNy9HKhxPMyNTNydWOihZSzpcPyxjSTZpTzpsVEB3VD2BXkaKaVGRcVedfmWoiW6wlHy9pYucTezxAAAAF3RSTlMA/////////////////////////////7CLc98AAACHSURBVHja3ZHLEsIgDEUREQg0FfLg/z/VYEddtIu6ceFZZZIzN5mJc3/H8oULXHGpJ+XaSITg3BHUmS5E1+Mxrga+YKLeiNgfq2OiMtExpLd7t8btvWqG4YqzlLHJbKgq94YVSymfuBAzsSi4ZAtFzKMNi0Xwu3tDTBCdy7CRn6QUg/c/+ucDR+AJGBCoMMMAAAAASUVORK5CYII="],lie1:[44,19,21,15,"iVBORw0KGgoAAAANSUhEUgAAACwAAAATCAMAAADcdh9LAAAASFBMVEUAAAASDQ4kGhw6HxNCTVdILB5PMyNWOilYbnldRTReUkNpSzdpfIZ/X0iRdl2sl3+tkXa2nYG7p47IrpHQtZLW5OffyKXn07ETpaL5AAAAGHRSTlMA///////////////////////////////p3EQ2AAAAqUlEQVR42uWS3Q7CIAyFUYTCoF2B2b3/m1okmiySLN6Z+N3w09ND22DM/xG+EeccshLCyIon1jnfOzmYqJyXEphu6spMaCfxCIejJ28clQthmqgjPS/pRSmRSl115z7FoO9pZO+IyMbCJNdd6jIpwyccyiEWQmxrLctBm9Lo1wLJU9ha5dJkI8YVj7NwDnQ8mqHG6sfvmpu0NOvNeQCwzvel4wfO2p/8Yg92VQqfPj91kQAAAABJRU5ErkJggg=="],lie2:[44,19,21,15,"iVBORw0KGgoAAAANSUhEUgAAACwAAAATCAMAAADcdh9LAAAAS1BMVEUAAAASDQ4kGhwzHBRBPkFJLR5SNiZZcHtaPy5cUEFjSTZme4ZugIl8XEWJdluQcFeZe2GhhGmwlnrCrpXJ2dvdxaPlzqro07Pr2r/54HIvAAAAGXRSTlMA////////////////////////////////MFNJ3QAAAKhJREFUeNrlktEOwiAMAFEs67rVdq1s+/8vFVAflpDMRxPvhQCXAxJC+D/mIYSh8p09zY/K1HQ8sYdiu9c0EuJ5/SZVQrOFobNNxwRICqB2EabYkaUt3t+oGam5LSqdNHKs5voiZ8uL5uuWfexcA4jv69Zotgp7KY8Hl4jaGFHztu8l5W7m2cXY+JgFSFh8QmbJ5XBVlUbRqfc2SAlThDZ8KDOI8Se/2BPs4ArXM9hQkQAAAABJRU5ErkJggg=="]},bear:{walk1:[40,28,18,27,"iVBORw0KGgoAAAANSUhEUgAAACgAAAAcCAMAAAAkyw3kAAAARVBMVEUAAAAXFSIjICoqJi8uKjIzLjY3Mjk7NTs+OT9EP0NJQ0ZPSUxTTk9XUVJaVVRcS0FhWlpoYV9sSy9tZ2R/eHG8lG7p3MQZ5uVvAAAAF3RSTlMA/////////////////////////////7CLc98AAAFKSURBVHja3ZNrcsMgDIQD4iEJREVIev+jVjjYTe32At0f9sj6ZsWK8e3231VEWhOmv/p19qcem8bA9Cu2+ofG6JJvBc/TztToqiqkBfmN46N9qDcxdYplUPgGx0ldRWop0jhpb7BzsWnfia4WZ5oVImJ7N/n8+FgglJVXdlXDckqZq1Tm53ORnnRmtI/V5jHTNMMYACJijvn53AP5/nh0oSVELE1KAu89gD3v9/sCgx1R2WaZYowBpWuJ3r30th4aKpwAwpSZ5GpZkrteC/dGcU5agjxP4K/c0O1Ea5QzMhkZ3dVQEDwc38ESo1leQeXoU877LKwI0SzPs6nX5B1ygfc6XUkzDM62XmrYa5j1FZTstvupJWy7qulVn0jqZctnwypbh5S3FA7PoNIrnks8rWJZq56W78ED7wtb13Vcmsefq3Tur//tu/MFHSgVrTJh1fMAAAAASUVORK5CYII="],walk2:[40,28,18,27,"iVBORw0KGgoAAAANSUhEUgAAACgAAAAcCAMAAAAkyw3kAAAARVBMVEUAAAASEB4WFCEaFyMfHCclIiwsKDE1MDc9OD5DPkNJQ0ZPSkxUTlBYUlNcS0FgWlpqZGFsSy9zbGh/eHK4j2nIpH7p3MTQ49SkAAAAF3RSTlMA/////////////////////////////7CLc98AAAE/SURBVHja3ZNrksIgEISjAeYFDibu3v+o2yQkxqgX2P5jhfmqmx7KYfjvslwglW/zZdw0L5oq02dsftVUa+HB+JT2ik1QdfcibqIHTrfpqtq03KIKWZX0BNfZQV5KVkMl8lp2kIo/Ce+VTEQUv15+b7cOJmvfR2VTYSLWDGN9/HQyiE+TFxzmbKaq8FKmlBIxM/HjsRWKdZ5rkS4MEWEUIcAx3O/3LbtiG/DoSlyqA7xcFx3Wgzbol3ZJ65Kub68ihZGIjLgooFzmFN9B9QYiasm6XKj543rjBxAk7Q7kzZA5nJNrJgK4G0hrkhASzoaaAjan21NpQZMAMJ7AwuMQWUsnFQm4RjxbSrV2HsRyB31ZTeCTJc7H9SHN0tOwHbxakvW+QbKGVkV6rXjYRNO4fa2DpNt4HK9f/l/r4NP4D7+qFjf4Ix6qAAAAAElFTkSuQmCC"],sniff:[40,28,18,27,"iVBORw0KGgoAAAANSUhEUgAAACgAAAAcCAMAAAAkyw3kAAAARVBMVEUAAAASEB4XFSIhHScnIy0tKTE0LzY5NDs/Oj9FP0RMR0pQS01VT1BYU1NhWlpnRy5rZGF1bWh/eHKnf1q1jWfGoXvp3MSEodVPAAAAF3RSTlMA/////////////////////////////7CLc98AAAEdSURBVHja3ZJhYsMgCEatEQQRq123+x91WLM0tkkPsPfPfC8gJM79dySrkfgsz4/cuD1olfBQW/ONVouE926z1lqrtWh6E9OartSOqjAtLyLXV0r3mGmuiVqeRhkT5cQdmMQgqmuuT43IRJ0mX6i0VlSyIWmUYkKMnJpONUO93WrmFSJKtvCIyFKYmJ4iVNuaJTFaigiktkQEsOaQatkVJVuaBYMQomQhWAJaeS15NzopYwhLGCxgF8BwuWDqg/20uhfBAj+4+C565zyJJOL7N2+LzAR+Nx0M0S12aYhf9+v6PKrEcCR6329yvW6fJkvcew7SELs6B8zT9wdboz/6G/9abed8IgbmOYgnopV8EeVEDHNrexGPRef9x/MvRiUSv2XjWFwAAAAASUVORK5CYII="],stand:[24,36,12,35,"iVBORw0KGgoAAAANSUhEUgAAABgAAAAkCAMAAACkEQocAAAASFBMVEUAAAAYFiIjICoqJi8xLDQ2MTg8Nz1EP0NJREdOSEtUTlBXUlNhW1plTT1rZGJ6Xkh8dW+HZkmjjnnArJPFvrHm28bp3MT37tk5ay7aAAAAGHRSTlMA///////////////////////////////p3EQ2AAABFklEQVR42p3Q22KDIAwGYDnkRChz1JX3f9MFrVOxV8tlPhJ+mKZ/l0pSFRIa+pjnXiWhG2WFLH5cBcUq3wcmyDm/6vy6gSfWZ+V6gwARa/36HkFKFn48HnEA3SLhWtd+D6XKhHxKTBa0U3/6DOROkHVuz6yJaovkL1Bae9W0tCVQOIEmLUuzWjDQ8XoDVtX5p1WMgY5LuIhkW6czkcER6w/SCumATKK9hGwVajgAqfdtAGIA5fclWHLEDtw3eUg7ROUAsvZtwHvv9ljOeWAhshsMLv9r4T/2J0y89W3TWWJPBGs/hMsIKr/P30Bw68cREvagATDeoae2J97A4jhMH8BtnwAjwAZyhZh4XREYr6nc/nFu/8BfZrgOWqZ7wzAAAAAASUVORK5CYII="]},owl:{open:[14,19,7,18,"iVBORw0KGgoAAAANSUhEUgAAAA4AAAATCAMAAACX3symAAAAPFBMVEUAAAAwHA44IRE/KBVSOSNfRy5gNABsVj16YUV7SgCLajuMcFGXe1qhhmarknLDqYPTuZHjzafosErypSxMsGl1AAAAFHRSTlMA/////////////////////////7rhY6kAAABzSURBVHjabY9ZDsMgDAUhwcEBL7i9/11rPuxUakcI6Wm8QCk/AOy7t8h9A5nMVG2FRXubH3iso2GbKr9kntHcJk08cpEuh8MCswhlcZNtKapBhPnLskudNaN3Uo4+py7lXnMvIWK+ohw0xqjPj+/russfPuaWBPqECkSiAAAAAElFTkSuQmCC"],blink:[14,19,7,18,"iVBORw0KGgoAAAANSUhEUgAAAA4AAAATCAMAAACX3symAAAAP1BMVEUAAAAyHg89JhNJMh5XPylcQjBgNABjSzJvWUB7SgB+Y0ONb06Xe1qhhmanjm+wl3bApX/Ms43YvI7kzqjosEqVSu9JAAAAFXRSTlMA//////////////////////////9QsPovAAAAeElEQVR42m2P2w7EIAgFbdVqBRSw//+ttd3APuxOiMlhxEsIP5TyrDVZrotP7006haeYbTPPVabrfHAbWejqsNtwBIS2WcqsIkpmM9EY6JvT0AV67J3oayOJKoOdlagjYDO7AwtT8ZsStlqj/3Bbr/DRxXkcZ/jDDQUXBSnHMsWSAAAAAElFTkSuQmCC"],side:[14,19,7,18,"iVBORw0KGgoAAAANSUhEUgAAAA4AAAATCAMAAACX3symAAAAPFBMVEUAAAAyHg89JhNPNR9XPylgNABjSjJwWkB7SgCIa0iSeFmghGOmjG2zmXfCqIPRt47bxJ7n0arosErypSxbL6FDAAAAFHRSTlMA/////////////////////////7rhY6kAAAB1SURBVHjabY5bDsMgDARNIBA/MCa5/11LVNmJ1M4H0rBarQF+qPV+W3Fvi+/fDZmaKWXXOec1+XrpNNy8KjwUT1fIRNhSDHUbY7CnhaV3im7pZu9URPhJM6+qYgoVoifdSIdyjaWyZltcAYkQo7o49v2AP3wAvO8EnWKDE+4AAAAASUVORK5CYII="],fly1:[30,26,14,13,"iVBORw0KGgoAAAANSUhEUgAAAB4AAAAaCAMAAACXfxyGAAAAOVBMVEUAAAA0Hw9IMB9PNiJWRStaPydeQidjTTVkRiptVz56XUGDaEqZe1iliGWwlHK7oX3Wv5rkzafypSxGgsDoAAAAE3RSTlMA////////////////////////Pj/cLQAAAHVJREFUeNrtkEEOQjEIRPsLLYVCsd7/sJK40lQ2Jq58S16GTKaU38C5JqZMd1vZgypi8FlfrQm1xMOAJF6uXgcwnyvGuddO5n6bB+lrhgaxve9veSYLdIRm3dvxdREitbVshlZ1p8NmHohMIkQ8VMMn5c+3PADdowPj2GVXcgAAAABJRU5ErkJggg=="],fly2:[30,26,14,13,"iVBORw0KGgoAAAANSUhEUgAAAB4AAAAaCAMAAACXfxyGAAAAOVBMVEUAAAAtGQ44IhFGLxxSOCNXRCxhSjFmUThvWT+BZ0uWeVmgg2OmiWisjWixlXK5n3zDrYnhyqTypSyRjMsIAAAAE3RSTlMA////////////////////////Pj/cLQAAAGNJREFUeNrtkUkKw1AMQ9Pf2vIUO+79DxvILhPkAHlLPYQMnqaXR4gIbnIBOKtaTxJSlemhGt3/Qx9wD/cyY7HuhXaWwTZnRKr8zKvO44xKM2JlJqKL02CMcWk2vuMz3r8+YgVz7wNXLvsAxgAAAABJRU5ErkJggg=="]},king:{perch:[18,17,7,15,"iVBORw0KGgoAAAANSUhEUgAAABIAAAARCAMAAADnhAzLAAAAPFBMVEUAAAAAOWsAda0SDQ4WYYoZFh8wjcBDlcVYQTZmpsx2iZJ3JACEt9CUAQSoqKS4WwDYdyHZnG3rkkjw49PQPECDAAAAFHRSTlMA/////////////////////////7rhY6kAAABYSURBVHjahc9JEoAgDARAwJgYQJb4/7+qJ2Uoyzl2ZXXuM0SEkrMSki7s3xIPMwnrnYdaK0Mjabe6waRiLY2kajZRn6okIjFzgkNDIFgo3uM31yf7JD85AfWvAroNcwUfAAAAAElFTkSuQmCC"],fish:[18,17,7,15,"iVBORw0KGgoAAAANSUhEUgAAABIAAAARCAMAAADnhAzLAAAAPFBMVEUAAAAAOnUAWIoAdawPFCYSDQ4YExkfZo0iNEU4kMJOanpSREBwrM13JACSmJmUAgXBYwDgfirm49nnmVtmQzr9AAAAFHRSTlMA/////////////////////////7rhY6kAAABdSURBVHjahc/RDoAgCAVQxNJQQ5H//9dam21hLZ7gbFwGwGelGI3EUgpOtNJ2NjyEuyr5JYTc00jqInwN6V5Tadkkscpuwy3hGxE3Q0T0FEDv0Rwk5+w3DqBO8lMHfNEDZdJ+j4IAAAAASUVORK5CYII="],fly1:[26,26,12,13,"iVBORw0KGgoAAAANSUhEUgAAABoAAAAaCAMAAACelLz8AAAANlBMVEUAAAAAPHYAUIIOER4SDQ4ZbKUvZogxT2syLDFLaIV0IAB1j6V2qsqELwCyk3/IbBrPwLHa5OOAB5vuAAAAEnRSTlMA//////////////////////9ewYY+AAAAXklEQVR42u2OWw6AMAgECxX6oq3e/7IWjYnRcgAT55PJLuvcd2A0FYAh0AGBlSE6HE8cqWOW909URUVkoahc4waiBmmTkry/JUIorbWEoa8tx0dfrX2QB5ONxvnnZAeGnAKDC6jBBwAAAABJRU5ErkJggg=="],fly2:[26,26,12,13,"iVBORw0KGgoAAAANSUhEUgAAABoAAAAaCAMAAACelLz8AAAANlBMVEUAAAAAHUkAMWwASnkAV4wQDBISDQ4sKzMwaI0yTWdJMChKh7NqosZ2IwB3iJmamJi8fU/EysqOzX9cAAAAEnRSTlMA//////////////////////9ewYY+AAAAXklEQVR42u2RXQ6AIAyD+Zla6CZw/8uKTySCFzD28VvWtKlzv7CmEEAhM4cSVN153BoYqiSFrZ3w2/iIKZXSL5DaquWHn9XuJtnM5gwJYFiHjp7xpU9wMbyWDV9a7gLh3ALSfVtesQAAAABJRU5ErkJggg=="],dive:[26,26,12,13,"iVBORw0KGgoAAAANSUhEUgAAABoAAAAaCAMAAACelLz8AAAANlBMVEUAAAAAJEoAPXsAUYkEZJsSDQ4WEho2fK9SlsRTUlqJNgCbTgCbgnedsb7Yeijok071rnb79uiImC8XAAAAEnRSTlMA//////////////////////9ewYY+AAAAVklEQVR42s3RMRKAMAhE0SgokQSj97+spven0MZt3+wAQ0r/ijKJIG02sExWmlGvE1o1m7mmz+atKlA3oWm+R6YLyhlEfsQC05I7LXJnWvkDI3pX+5gLt/4CGENQKv0AAAAASUVORK5CYII="],back1:[26,26,12,13,"iVBORw0KGgoAAAANSUhEUgAAABoAAAAaCAMAAACelLz8AAAANlBMVEUAAAAAPHYAUIIQZ6ASDQ4aGiQkdKwrQ1s6ZYNdncZwIwB4iJOELwCmlYyousPHaAjHhFPa5OMz5VPYAAAAEnRSTlMA//////////////////////9ewYY+AAAAYElEQVR42u3OYQ6AIAiAUQFFUDO7/2WjWmurOEBb30/fBEL4ToIuATiAARi8P0S7yYsZMYj0504kM1LVyDklqedxlrIZ8tKrpHjNxZwnS1BGH6Xc5rU2W6U8YMt5/jtaAYtjAoZl+yHEAAAAAElFTkSuQmCC"],back2:[26,26,12,13,"iVBORw0KGgoAAAANSUhEUgAAABoAAAAaCAMAAACelLz8AAAANlBMVEUAAAAAHl0AMGwAT4AOER4SDQ4vaI4yTWc3LjFKh7NUYGpln8R2IwCJkJanbkiousPHhFLa5OMLzGeWAAAAEnRSTlMA//////////////////////9ewYY+AAAAYUlEQVR42u2RXQqAMAyD6zqzxnZu3v+y7kEQ/LmAmMcvEBIi8gvPFAo06J3DCbrPNLOlnhjuJJVbq8hZZDksLaXW4UB762GXvFhHGiwi7h0KwPRcWifqy54kml7Hpi89twN9mwKJ8hCyYwAAAABJRU5ErkJggg=="]},goose:{up:[24,18,11,10,"iVBORw0KGgoAAAANSUhEUgAAABgAAAASCAMAAAB2Mu6sAAAAM1BMVEUAAAAqIyQ2Ixo7Mi5RSEFaUUhcPythV0toXVFuY1ZxbWiFd2iQgnOQjoaaXR6ai3momoZFRDyLAAAAEXRSTlMA/////////////////////xAVQKEAAABYSURBVHjazZBBDsAgCAS1KwWkVv7/Wq3emnDorXNkliUhpU1JAYhMVo6MUbRSgzYwovuEL0JVjQjCZXHez7C1Ju7emaibIE+OHa+Vp/BLrCC/qmgRPuYvDPc0AiVUJxH4AAAAAElFTkSuQmCC"],mid:[24,18,11,10,"iVBORw0KGgoAAAANSUhEUgAAABgAAAASCAMAAAB2Mu6sAAAAM1BMVEUAAAAuJCM2Li1FPjhTSUFXUUhcPytgVUtmW09taGN+dGmQjoaShHKaXR6fkH6ll4WtnojvCK5KAAAAEXRSTlMA/////////////////////xAVQKEAAABKSURBVHjazczBEcAgCERREQgrkmj/1UbNLWMBvuNfhpROlhnYDmQRopvBipmCYbJc94y1VvQeGOFxZJq+8+JorY3owvR7pYukw72MKwHTp7nE2QAAAABJRU5ErkJggg=="],down:[24,18,11,10,"iVBORw0KGgoAAAANSUhEUgAAABgAAAASCAMAAAB2Mu6sAAAAM1BMVEUAAAAsJSU2Ixo2LCo9NjNEPjpSQzhTS0NkWU1tY1Rva2d/c2aFdmeSh3mZkICaXR6pmobhHbYoAAAAEXRSTlMA/////////////////////xAVQKEAAABTSURBVHja1Y5BEoAwCAOLrUCpYP7/Wtvxphy9uMclk1DKf9HE9YmCu8qC+VzSIxRAwDUOrZWItjtuNg+O6CY7ParEA6NJMtLgNXuIBqe+vLo/5ALhwAJpx9TmZQAAAABJRU5ErkJggg=="]},balloon:{fly:[34,54,17,53,"iVBORw0KGgoAAAANSUhEUgAAACIAAAA2CAMAAACV3rt9AAAAUVBMVEUAAAAAO1QcZX8+GgxBh6BPLRtglaZlPSVpWkp+XSuHqrGPFQSeblCfiWendQCnno2pKRS3PibBrZPHwa/NTzTYnyDo1bvpeVnymHfzwF788NVV9yzYAAAAG3RSTlMA///////////////////////////////////EaXI1AAABeklEQVR42t3U63KDIBAFYBqNkJSVKIYo7/+gPbuoaLzkX6fTM8Rk9JtdJIpSb7GkzkK2sTFSTUeMqO/7iAzDsIuIYp/JEMluRBQRmAQxkTYizETK4Jd9E1JE+iSCMiszFVmSdau5yJqEeNsWSVNJ8x1CyJ1ykRWBCfoT8cEsyEtyRsKKxIn4kVzKKqcs+ZNyQb4Sib68Y2oAgb+gQvAQdweTiL8zwcnSg5RMPJOqmqqoS5WL5xaX3Gdvuk9J65zJ97y5oycP731auxtm0HeSIPH+WXPIOTcur8HpRFpcx2hF1G5uhDI+vIT0TPyCTP+RMjgr5OUlNPXR+YGB6ZoOQ8RcxCyeOtO2ruHgum/dThEY5zomWAqMsYhevwIwD8Riio62bUZjl4S2gk0Dw0SKmL132nArSmRfwJB0Qh8yR5uHwcq0TA6F0vRouA/p4z3oei0QXZxsU9ciHw+rfCT2m4/17WxDTET9N3J6z1g7pDgl2iL6N4hE/dn8AJ7TNvKeYQZ8AAAAAElFTkSuQmCC"]}};var R1=Math.PI*2,rs=(n,t,e)=>Math.min(e,Math.max(t,n)),$t=(n,t)=>n+Math.random()*(t-n);var ii=n=>(n=rs(n,0,1),n*n*(3-2*n)),td=n=>n.daylight>.75,nd=n=>n.night>.85,C1=n=>n.night>.12&&n.night<.8,I1=n=>n.weather==="clear"&&n.cur.clouds<.3,Wr=n=>n.cur.rain<.1&&n.cur.snow<.1&&n.cur.fog<.3,ir=[{id:"rainbow",name:"무지개",hint:"비가 막 그친 낮",at:["lake","valley"],rare:0,when:()=>!1},{id:"meteor",name:"별똥별",hint:"구름 없는 밤",at:["lake","valley"],rare:1,when:n=>nd(n)&&I1(n)},{id:"geese",name:"기러기 떼",hint:"새벽이나 노을 진 하늘",at:["lake","valley"],rare:1.1,when:n=>C1(n)&&Wr(n)},{id:"king",name:"물총새",hint:"낮에 등불 위를 보세요",at:["lake","valley"],rare:1.2,when:n=>td(n)&&Wr(n)},{id:"deer",name:"고라니",hint:"새벽이나 저녁의 물가",at:["lake","valley"],rare:1.1,when:n=>(C1(n)||n.hour<10||n.hour>16&&n.night<.8)&&n.cur.rain<.3},{id:"otter",name:"수달",hint:"물결이 저 혼자 갈라지면",at:["lake","valley"],rare:.9,when:()=>!0},{id:"school",name:"은빛 물고기 떼",hint:"물속이 반짝일 때",at:["lake","valley"],rare:.9,when:n=>n.night<.6},{id:"owl",name:"부엉이",by:["울음소리 녹음 felix.blume · CC0","https://freesound.org/people/felix.blume/sounds/612651/"],hint:"밤에 등불 위를 보세요",at:["lake","valley"],rare:1,when:n=>nd(n)&&n.cur.rain<.2},{id:"firefly",name:"반딧불이",hint:"맑은 밤의 물가 풀숲",at:["lake","valley"],rare:0,when:()=>!1},{id:"balloon",name:"열기구",hint:"맑은 낮, 산 위의 하늘",at:["lake"],rare:.9,when:n=>td(n)&&I1(n)},{id:"dragonfly",name:"고추잠자리",hint:"볕 좋은 낮의 물 위",at:["lake"],rare:1,when:n=>n.daylight>.5&&Wr(n)},{id:"leaves",name:"낙엽비",hint:"숲에 바람이 불 때",at:["lake"],rare:.9,when:n=>n.night<.7&&Wr(n)},{id:"aurora",name:"오로라",hint:"눈이 그친 깊은 밤",at:["lake"],rare:.35,when:n=>n.night>.95&&n.cur.clouds<.35&&(n.snowCover>.05||Math.random()<.3)},{id:"bear",name:"반달가슴곰",hint:"못 뒤의 등성이",at:["valley"],rare:.6,when:n=>n.night<.75&&n.cur.rain<.3},{id:"butterfly",name:"나비 떼",hint:"볕 좋은 낮의 꽃밭",at:["valley"],rare:1,when:n=>td(n)&&Wr(n)},{id:"petals",name:"꽃보라",hint:"벚나무에 바람이 불 때",at:["valley"],rare:.9,when:n=>n.night<.7&&Wr(n)}],tl=Object.fromEntries(ir.map(n=>[n.id,n])),ed={};function gh(n,t){let e=n+t;if(ed[e])return ed[e];let[i,s,r,o,a]=$0[n][t],l=new vn,c=new Image;l.magFilter=l.minFilter=Be,l.generateMipmaps=!1,l.colorSpace=Sn,c.onload=()=>{l.image=c,l.needsUpdate=!0,h.ready=!0},c.src="data:image/png;base64,"+a;let h=ed[e]={tex:l,w:i,h:s,fx:r,fy:o,im:c,ready:!1};return h}function k1({env:n,geo:t,boards:e,lampAt:i,ripple:s,splash:r,sound:o}){let{project:a,VIEW_W:l,DOCK:c}=t,{board:h,lit:u}=e,f=i||[c.x,c.y+1,c.z],p=(T,A,B,...H)=>T.stand(gh(A,B),...H),g=230;function y(T,A=0,B=g){let H=document.createElement("canvas"),W=new Ho(H),V=h({order:A});H.width=l,H.height=B,W.magFilter=W.minFilter=Be,W.generateMipmaps=!1,W.colorSpace=Sn;let K=H.getContext("2d");return V.put(W,l,B,0,0,T),{b:V,g:K,tex:W,w:l,h:B,begin(){K.clearRect(0,0,l,B)},end(){W.needsUpdate=!0},free(){V.hide(),W.dispose()}}}let m=()=>{let[T,A]=a(...f);return[T,A]},d=[[255,84,74],[255,150,62],[255,226,96],[110,214,118],[86,176,240],[96,112,226],[166,104,214]],w={rainbow(){let T=we()==="valley",[A,B]=a(5.2,0,-10.2),H=T?Math.round(A)-6:322,W=T?Math.round(B)+6:232,V=T?118:206,K=T?17:24,J=y(T?-8:-14.7,T?5:0),k=J.g.createImageData(J.w,J.h);for(let Q=0;Q<J.h;Q++)for(let $=0;$<J.w;$++){let ot=Math.hypot($+.5-H,Q+.5-W),yt=(V-ot)/K,Mt=(ot-V-K*1.1)/(K*1.3),Ct=(Q*J.w+$)*4;if(yt>=0&&yt<1){let lt=rs(yt*7-.5,0,5.999),q=Math.floor(lt),Rt=d[q].map((xt,_t)=>xt+(d[q+1][_t]-xt)*(lt-q)),ht=Math.sin(rs(yt,0,1)*Math.PI)**.7;k.data.set([Rt[0],Rt[1],Rt[2],104*ht],Ct)}else if(Mt>=0&&Mt<1){let lt=d[Math.floor(Mt*7)];k.data.set([lt[0],lt[1],lt[2],20*Math.sin(Mt*Math.PI)],Ct)}else yt>=1&&k.data.set([255,255,240,18*(ot/V)**3],Ct)}J.g.putImageData(k,0,0),J.end();let G=44;return{life:G,shot:11,focus:()=>T?[H,W-66,1]:[H-70,104,.5],update(Q){J.b.u.uAlpha.value=ii(Q/7)*ii((G-Q)/9)*(.55+.45*n.daylight)*(1-n.cur.clouds*.35),u(J.b,{floor:.2}),J.b.u.uLight.value.setRGB(1,1,1)},end:J.free}},meteor(){let T=y(-22.4),A=[],B=22,H=.6,W=0,V=null;return{life:B,shot:null,focus:()=>[V?V[0]:320,V?V[1]:60,1],update(K,J){if((H-=J)<0&&K<B-2){H=W++%4===3?.25:$t(.8,2.3);let k=$t(.36,.62);A.push({x:$t(120,690),y:$t(-14,26),dx:-Math.cos(k),dy:Math.sin(k),v:$t(230,330),len:$t(34,74),t:0,life:$t(.55,.95)})}T.begin();for(let k=A.length-1;k>=0;k--){let G=A[k],Q=(G.t+=J)/G.life,$=G.x+G.dx*G.v*G.t,ot=G.y+G.dy*G.v*G.t,yt=Math.sin(rs(Q,0,1)*Math.PI)**.6;if(Q>=1){A.splice(k,1);continue}for(let Mt=0;Mt<G.len;Mt++){let Ct=1-Mt/G.len;T.g.fillStyle=`rgba(${Mt<3?"255,255,255":"190,220,255"},${yt*Ct*Ct})`,T.g.fillRect(Math.round($-G.dx*Mt),Math.round(ot-G.dy*Mt),1,1)}T.g.fillStyle=`rgba(255,255,255,${yt})`,T.g.fillRect(Math.round($)-1,Math.round(ot),2,1),Q>.35&&Q<.6&&$>110&&$<530&&this.shot===null&&K>1.5&&(V=[$+14,ot+34],this.shot=K)}T.end(),T.b.u.uLight.value.setRGB(1,1,1),T.b.u.uExp.value=.62},end:T.free}},geese(){let T=y(-14.7),A=Math.random()<.5,B=A?1:-1,H=9+Math.floor(Math.random()*4),W=we()==="valley",V=W?26:$t(42,62),K=25,J=["up","mid","down","mid"].map(ot=>gh("goose",ot)),k=[];for(let ot=0;ot<H;ot++){let yt=Math.ceil(ot/2),Mt=ot%2?1:-1;k.push([yt*15.5+$t(-1.5,1.5),yt*Mt*(W?2.6:5.2)+$t(-1,1),$t(0,4)])}let G=Math.ceil(H/2)*15.5+40,Q=(l+G)/K,$=ot=>A?-20+K*ot:l+20-K*ot;return{life:Q,shot:(l*.5+20+G*.3)/K,focus:()=>[rs($(v.t)-B*G*.35,60,580),V+(W?24:12),1],update(ot){v.t=ot,T.begin();for(let[yt,Mt,Ct]of k){let lt=J[Math.floor(ot*6.5+Ct)&3];if(!lt.ready)continue;let q=Math.round($(ot)-B*yt),Rt=Math.round(V+Mt+Math.sin(ot*.7)*3+Math.sin(ot*3+Ct)*.8);T.g.save(),T.g.translate(q,Rt),A||T.g.scale(-1,1),T.g.drawImage(lt.im,-lt.fx,-lt.fy),T.g.restore()}T.end(),u(T.b,{floor:.05})},end:T.free}},balloon(){let T=h({order:0}),A=Math.random()<.5,B=84,H=gh("balloon","fly"),W=K=>A?-34+K/B*(l+40):l-K/B*(l+40),V=K=>Math.round(27+Math.sin(K*.13+1)*7);return{life:B,shot:34,focus:()=>[W(v.t)+17,V(v.t)+40,1],update(K){v.t=K,H.ready&&T.put(H.tex,H.w,H.h,Math.round(W(K)),V(K),-14.7),u(T,{floor:.1})},end:T.hide}},aurora(){return{life:52,shot:17,focus:()=>[300,96,.5],update(A){n.sky.aurora=.9*ii(A/11)*ii((52-A)/13)},end(){n.sky.aurora=0}}},deer(){let T=h(),A=we()==="valley",B=A?-10.9:8.2,H=A?4.4:5.4,W=14.2,V=.82,K=(W-H)/V,J=K*2+21,k=[560,320];return{life:J,shot:K+6,focus:()=>[k[0],k[1]-6,2],update(G){let Q=H,$="stand",ot=!0;if(G<K)Q=W-V*G,$=["walk1","stand","walk2","stand"][Math.floor(G*5.2)&3];else if(G<K+21){let yt=G-K;$=yt<3?"stand":yt<11?"drink":yt<14?"stand":yt<18.5?"drink":"stand"}else Q=H+V*(G-K-21),$=["walk1","stand","walk2","stand"][Math.floor(G*5.2)&3],ot=!1;k=p(T,"deer",$,Q,Math.max(.03,he(Q,B))-.02,B,ot,1),$==="drink"&&!A&&Math.random()<.02&&s(Q-1.1,B-.9,.3),u(T,{floor:.12})},end:T.hide}},otter(){let T=h({order:4}),A=[11.2,-1.6],B=[1.4,1.2],H=1.15,W=Math.hypot(B[0]-A[0],B[1]-A[1])/H,V=W+19,K=0,J=[400,250],k=!1;return{life:V,shot:W+5,focus:()=>[J[0],J[1],2],update(G,Q){let $=Math.min(1,G/W),ot=G-W,yt=Math.sin(G*.9)*.35,Mt=A[0]+(B[0]-A[0])*$,Ct=A[1]+(B[1]-A[1])*$+yt*Math.sin($*Math.PI);if(ot>0&&(Mt-=ot*.06),pn(Mt,Ct)<.05){T.hide();return}if(ot>16){k||(k=!0,r(Mt,Ct,.7),o.plop(.45)),T.hide();return}let lt=Math.floor(G*(ot>0?1.6:4))&1;J=p(T,"otter",(ot>0?"lie":"swim")+(lt+1),Mt,0,Ct,!0),(K-=Q)<0&&(K=ot>0?1.5:.34,s(Mt+(ot>0?0:.35),Ct,ot>0?.55:.6)),u(T,{floor:.14})},end:T.hide}},school(){let A=Oe.binge,B=[],H=[-9.5,-6.2],W=[3.5,.6],V=[10.8,5.8],K=25;for(let k=0;k<52;k++){let G=$t(0,R1),Q=Math.sqrt(Math.random());B.push({sp:A,len:$t(12.5,16),a:Math.cos(G)*Q*2.3,b:Math.sin(G)*Q*1.35,p:$t(0,6),lag:$t(0,.03),x:-99,z:-99,d:.25,head:0,swim:$t(0,6),bend:0,fade:0,up:!0,hidden:!1})}let J=k=>{let G=1-k;return[G*G*H[0]+2*G*k*W[0]+k*k*V[0],G*G*H[1]+2*G*k*W[1]+k*k*V[1]]};return{life:K,fish:B,shot:12,focus:()=>{let[k,G]=J(v.t/K),[Q,$]=a(k,0,G);return[Q,$,1]},update(k,G){v.t=k;for(let Q of B){let $=rs(k/K-Q.lag,0,1),[ot,yt]=J($),[Mt,Ct]=J(Math.min(1,$+.02)),lt=Math.atan2(Ct-yt,Mt-ot),q=Math.sin(k*1.1+Q.a)*.35;Q.x=ot+Math.cos(lt)*Q.a-Math.sin(lt)*(Q.b+q),Q.z=yt+Math.sin(lt)*Q.a+Math.cos(lt)*(Q.b+q),Q.head=lt+Math.cos(k*1.1+Q.a)*.18,Q.swim+=G*13,Q.bend=Math.sin(k*5+Q.p)*.25,Q.d=.15+.1*Math.sin(Q.p),Q.hidden=pn(Q.x,Q.z)<.08,Q.fade=rs(Math.min(k/2.5,(K-k)/2.5),0,1)*(.75+.25*Math.sin(k*3+Q.p*2))}},end(){}}},king(){let T=h({order:6}),[A,B,H]=f,W=[c.x+3.4,0,c.z-2.3],V=[A+12,B+5.6,H-3],K=2.4,J=9.4,k=10.2,G=10.9,Q=12.3,$=18.8,ot=21.4,yt=(ht,xt,_t)=>ht.map((Dt,dt)=>Dt+(xt[dt]-Dt)*_t),Mt=[A,B,H],Ct=m(),lt=!1,q=!1,Rt=ht=>Math.floor(ht*12)&1?"1":"2";return{life:ot,shot:5,near:!0,focus:()=>[Ct[0]+3,Ct[1]-1,3],update(ht){if(ht<K){let xt=ii(ht/K),_t=yt(V,Mt,xt);_t[1]-=Math.sin(xt*Math.PI)*1.1,p(T,"king","fly"+Rt(ht),..._t,!0)}else if(ht<J)Ct=p(T,"king","perch",A,B,H,Math.floor(ht*.7)%4===3);else if(ht<k){let xt=((ht-J)/(k-J))**1.5;p(T,"king","dive",...yt(Mt,W,xt))}else if(ht<G)T.hide(),lt||(lt=!0,r(W[0],W[2],.55),o.plop(.4));else if(ht<Q){let xt=(ht-G)/(Q-G),_t=yt(W,Mt,ii(xt));_t[1]+=Math.sin(xt*Math.PI)*.6,q||(q=!0,r(W[0],W[2],.3)),p(T,"king","back"+Rt(ht),..._t,!0)}else if(ht<$)Ct=p(T,"king","fish",A,B,H,!1);else{let xt=(ht-$)/(ot-$),_t=yt(Mt,[A+11,B+6.5,H-4],xt*xt);p(T,"king","back"+Rt(ht),..._t,!1)}u(T,{floor:.1})},end:T.hide}},owl(){let T=h({order:6}),[A,B,H]=f,W=[A+10.5,B+4.6,H-5],V=3.4,K=30,J=K-3.2,k=($,ot,yt)=>$.map((Mt,Ct)=>Mt+(ot[Ct]-Mt)*yt),G=m(),Q=1.8;return o.fetchOwl?.(),{life:K,shot:6,near:!0,focus:()=>[G[0],G[1],3],update($,ot){let yt=Math.floor($*5)%3?"fly2":"fly1";if($<V){let Mt=ii($/V),Ct=k(W,[A,B+.2,H],Mt);Ct[1]-=Math.sin(Mt*Math.PI)*1.3,p(T,"owl",yt,...Ct,!0)}else if($<J){let Mt=$-V;G=p(T,"owl",Mt%5.2<.18?"blink":Math.floor(Mt/4)%2?"side":"open",A,B,H,Math.floor(Mt/8)%2===1),(Q-=ot)<0&&(Q=1/0,o.hoot())}else{let Mt=($-J)/(K-J),Ct=k([A,B+.2,H],[A-6,B+6,H-6],Mt*Mt);p(T,"owl",yt,...Ct,!0)}u(T,{lamp:.55,floor:.16})},end:T.hide}},bear(){let T=h({order:4}),A=-11.02,B=-14.2,H=-7,W=.95,V=(H-B)/W,K=V*2+14,J=[150,90];return{life:K,shot:V+5.5,focus:()=>[J[0],J[1],2],update(k){let G=H,Q="walk1",$=!1;if(k<V)G=B+W*k,Q=Math.floor(k*3.4)&1?"walk1":"walk2";else if(k<V+14){let ot=k-V;Q=ot<3.2?"sniff":ot<10.5?"stand":"sniff"}else G=H-W*(k-V-14),Q=Math.floor(k*3.4)&1?"walk1":"walk2",$=!0;J=p(T,"bear",Q,G,he(G,A)-.03,A,$),u(T,{floor:.14})},end:T.hide}},leaves:()=>x(18),petals:()=>x(20),dragonfly(){let A=Array.from({length:11},(B,H)=>({x:$t(-60,700),y:$t(120,300),hx:$t(150,420),hy:$t(215,300),t:$t(0,2),dir:1,v:0,p:$t(0,6),i:H}));return{life:40,shot:13,focus:()=>[v.c?.[0]??280,v.c?.[1]??255,2],update(B,H){for(let W of A){(W.t-=H)<0&&(W.t=$t(.5,2.6),W.hx=B>34?W.i%2?720:-60:$t(130,440),W.hy=$t(205,305));let V=W.hx-W.x,K=W.hy-W.y,J=Math.hypot(V,K),k=Math.min(150,J*3.2);J>1&&(W.x+=V/J*k*H,W.y+=K/J*k*H,Math.abs(V)>4&&(W.dir=Math.sign(V)))}v.c=[rs(A[0].x,90,550),rs(A[0].y,60,300)]},over(B,H){for(let W of A){let V=Math.round(W.x),K=Math.round(W.y+Math.sin(v.time*5+W.p)*1.2),J=W.dir;B.globalAlpha=.5*H,B.fillStyle="#eef8fa",Math.floor(v.time*22+W.i)&1?(B.fillRect(V-1,K-3,1,3),B.fillRect(V+1,K-3,1,3),B.fillRect(V-2,K-3,1,1),B.fillRect(V+2,K-3,1,1)):(B.fillRect(V-2,K-1,5,1),B.fillRect(V-1,K+1,1,2),B.fillRect(V+1,K+1,1,2)),B.globalAlpha=H,B.fillStyle="#d63a2a",B.fillRect(J>0?V-5:V,K,6,1),B.fillStyle="#f0684a",B.fillRect(V-(J>0?1:0),K,2,1),B.fillStyle="#5a1a16",B.fillRect(V+J*2,K,1,1)}B.globalAlpha=1},end(){}}},butterfly(){let A=[$t(220,420),$t(266,300)],B=[["#ffffff","#f3e8c8"],["#ffd84a","#f0a830"],["#ffffff","#f3e8c8"],["#8fc4ff","#4f8ee0"],["#ffb0cc","#ee7dab"]],H=Array.from({length:13},(W,V)=>({x:V%2?$t(660,760):$t(-90,-20),y:$t(240,330),hx:$t(140,520),hy:$t(255,330),t:$t(0,2),p:$t(0,6),c:B[V%5],i:V}));return{life:40,shot:15,focus:()=>[v.c?.[0]??320,v.c?.[1]??290,2],update(W,V){for(let K of H){(K.t-=V)<0&&(K.t=$t(1.2,3.5),K.hx=W>31?K.i%2?740:-70:A[0]+$t(-52,52),K.hy=rs(A[1]+$t(-27,27),236,332));let J=K.hx-K.x,k=K.hy-K.y,G=Math.hypot(J,k)||1,Q=Math.min(46,G*1.4);K.x+=J/G*Q*V+Math.sin(v.time*7+K.p)*10*V,K.y+=k/G*Q*V+Math.cos(v.time*9+K.p)*22*V}A[0]+=Math.sin(W*.21)*5*V,v.c=A},over(W,V){W.globalAlpha=V;for(let K of H){let J=Math.round(K.x),k=Math.round(K.y),G=Math.floor(v.time*9+K.p)%3,[Q,$]=K.c;W.fillStyle=Q,G===0?(W.fillRect(J-3,k-2,2,3),W.fillRect(J,k-2,2,3),W.fillStyle=$,W.fillRect(J-2,k+1,1,2),W.fillRect(J,k+1,1,2)):G===1?(W.fillRect(J-2,k-3,1,3),W.fillRect(J,k-3,1,3),W.fillStyle=$,W.fillRect(J-2,k,1,1),W.fillRect(J,k,1,1)):(W.fillRect(J-1,k-3,2,3),W.fillStyle=$,W.fillRect(J-1,k-1,2,1)),W.fillStyle="#3a2a2a",W.fillRect(J-1,k-1,1,3)}W.globalAlpha=1},end(){}}}},x=T=>({life:T,shot:8.5,focus:()=>[300,170,1],gust:0,update(A){this.gust=ii(A/3)*ii((T-A)/5),n.cur.wind=Math.max(n.cur.wind,.95*this.gust)},end(){}}),v={t:0,time:0,c:null},E={list:[],t:0,life:0,amount:0,wait:$t(4,14),taken:!1};function _(){let T=[[c.x+2.2,c.z-.9,3,1.4,11],[-11.4,2.6,1.5,3,8],[$t(-6,-1),6.6,4.4,.8,12],[$t(4,8),6.5,4.2,.9,12],[10.6,2.2,1.9,3,12],[$t(-8,-2),-6.6,4.4,1,10],[$t(3,8),-6.2,4,1,10]];E.list=T.flatMap(([A,B,H,W,V])=>Array.from({length:V},()=>{let K=$t(0,R1),J=Math.sqrt(Math.random());return{x:A+Math.cos(K)*J*H,z:B+Math.sin(K)*J*W,y:$t(.4,2.3),p:$t(0,40),q:$t(0,40),s:$t(.22,.42),beat:$t(2.6,5.2)}})),Object.assign(E,{t:0,life:$t(55,85),taken:!1})}let S=(T,A)=>{let B=(A+T.q)%T.beat/T.beat;return[T.x+Math.sin(A*T.s+T.p)*1.1+Math.sin(A*T.s*2.7+T.q)*.35,Math.max(.2,T.y+Math.sin(A*T.s*1.9+T.q)*.45),T.z+Math.cos(A*T.s*.8+T.p)*.9,ii(B/.14)*(1-ii((B-.42)/.34))]};function I(T,A){if(E.life>0){if(E.t+=T,E.amount=ii(E.t/7)*ii((E.life-E.t)/9)*ii((n.night-.45)/.35)*(1-Math.min(1,n.cur.rain*2))*(1-n.cur.snow),!E.taken&&E.t>16&&E.amount>.8){E.taken=!0;let[B,H]=a(c.x+1.6,1,c.z-1);A("firefly",[B,H-8,1])}E.t>=E.life&&Object.assign(E,{life:0,amount:0,list:[],wait:$t(110,320)})}else nd(n)&&Wr(n)&&n.cur.fog<.6&&(E.wait-=T)<0&&_()}let M={};function b(T){if(M[T])return M[T];let A=document.createElement("canvas"),B=A.getContext("2d");A.width=A.height=T*2+1;for(let H=-T;H<=T;H++)for(let W=-T;W<=T;W++){let V=Math.hypot(W,H)/(T+.4);V>=1||(B.globalAlpha=V<(T>3?.2:.01)?1:(1-V)**1.7*.78,B.fillStyle=V<.3?"#f6ffbe":"#b4ea3c",B.fillRect(W+T,H+T,1,1))}return M[T]=A}function D(T){if(!(E.amount<.02)){T.save(),T.globalCompositeOperation="lighter";for(let A of E.list){let[B,H,W,V]=S(A,v.time),K=V*E.amount;if(K<.04)continue;let[J,k]=a(B,H,W).map(Math.round),G=b(W>.5?5:3);if(T.globalAlpha=K,T.drawImage(G,J-(G.width>>1),k-(G.height>>1)),pn(B,W)>.08){let[,Q]=a(B,-H,W);T.fillStyle="#c8ec60";for(let $=-1;$<=2;$++)T.globalAlpha=K*($<1?.3:.14),T.fillRect(J+Math.round(Math.sin(v.time*3+$*1.7+A.p)*.9),Math.round(Q)+$,1,1)}}T.restore()}}let N=null,j="",L=$t(50,95),X=!1,F={get now(){return N?.id||null},get fish(){return N?.fish||null},get gust(){return N?.gust||0},get glow(){return E.amount},get near(){return!!N?.near&&N.t>1.5},start(T){if(T==="firefly")return _();if(N&&F.stop(),!!w[T]){for(let A of Object.keys($0[T]||{}))gh(T,A);j=T,v.t=0,v.c=null,N=Object.assign(w[T](),{id:T,t:0,taken:!1})}},stop(){N?.end(),N=null},update(T,A,B){if(v.time+=T,I(T,B),N){N.t+=T,N.update(N.t,T),!N.taken&&N.shot!==null&&N.t>=N.shot&&(N.taken=!0,B(N.id,N.focus())),N.t>=N.life&&F.stop();return}if(n.cur.rain>.3)X=!0;else if(X&&n.cur.rain<.14&&(X=!1,n.daylight>.45&&n.cur.snow<.1&&(!A("rainbow")||Math.random()<.6))){F.start("rainbow"),L=$t(200,360);return}if((L-=T)>0)return;let H=ir.filter(V=>V.rare&&V.at.includes(we())&&V.when(n)).map(V=>[V,V.rare*(A(V.id)?1:3)*(V.id===j?.1:1)]),W=Math.random()*H.reduce((V,K)=>V+K[1],0);L=H.length?$t(210,390):20;for(let[V,K]of H)if((W-=K)<=0){F.start(V.id);return}},over(T){N?.over?.(T,.45+.55*n.daylight),D(T)}};return F}var id={};Hd(id,{LILIES:()=>L1,dress:()=>e3,paint:()=>t3});var jo=Yn(31),j_=Yn(7),$_=["#8f7d5e","#a3906c","#7f7155"].map(n=>new Et(n)),P1=["#526f3a","#62803f","#7a8f48","#95984f","#a98f4c"].map(n=>new Et(n)),D1=new Et,L1=[[8.8,4.6],[10.2,1.2],[-10.2,-2.6],[-1.5,-8.4]];function t3(n,t,e,i,s){let r=jo(n*.35+40,t*.35),o=jo(n*1.7,t*1.7+30),a=j_(n*11,t*11);s.copy($_[a<.4?0:a<.75?1:2]);let l=Math.min(3.99,Math.max(0,(r*.55+o*.3+a*.25-.18)*4.6)),c=Math.floor(l);D1.copy(P1[c]).lerp(P1[c+1],l-c),s.lerp(D1,ce(.03,.2,e+(o-.5)*.14))}function e3({root:n,scene:t,rand:e,foliage:i,instanced:s,lights:r,toWorld:o,dock:a,DOCK:l}){let c=[a1(),l1()];n.add(...c);let h={x:4.6,z:-11,s:.6},u=[],f=[],p=[],g=[],y=(F,T,A)=>![...u,...f,...p].some(B=>Math.hypot(B[0]-F,(B[1]-T)*.7)<A),m=(F,T,A)=>{let B=e()+(jo(F*.5,60)-.5)*.5;(B<.2?f:B<.36?p:u).push([F,T,A,e()*6])};for(let F=0;F<6e3&&u.length+f.length+p.length<105;F++){let T=(e()-.5)*29,A=-12.7+e()*2.9;he(T,A)<.2||Math.abs(T-h.x)<1.3&&A>-12.2||jo(T*.45+70,A*.3)<.3||!y(T,A,.42)||m(T,A,.46+e()*.36)}for(let F=0;F<1500;F++){let T=e()<.5?-1:1,A=T*(11.4+e()*3),B=-9+e()*15;he(A,B)<.2||!y(A,B,.9)||T<0&&B>.6||m(A,B,.62+e()*.34)}u.push([8.4,-6,.5,0],[8.95,-5.8,.36,2]),f.push([12.9,5.6,1.25,1],[12.3,7.6,.95,3]);for(let F=0;F<260;F++){let T=(e()-.5)*31,A=-14.3+e()*2;g.push([T,A,.24+e()*.17,e()*6,K0(T,A)])}s([0,1,2,3,4].map(F=>Ka(Je(200+F),{h:2.3+F*.24,w:.5+F%3*.08})),i(.025),u),s([0,1,2].map(F=>Ka(Je(260+F),{h:2.4,w:.62,levels:8,arms:6,tone:["#3a5b4a","#446650","#4f7054"]})),i(0),g,!0),s([["#b9813a","#c99343","#a56d33","#d0a24c"],["#b89a48","#c9ab55","#9d8a43"],["#a05a3a","#b46a3f","#8a4c36","#bd7c45"]].map((F,T)=>nr(Je(300+T),{h:2.3+T*.15,leaves:F})),i(.04),f),s([0,1].map(F=>nr(Je(330+F),{h:2.2+F*.3,leaves:["#58763d","#688445","#7b904b","#4b6838"],bark:"#6b5a49"})),i(.04),p);let w=oe(o1(Je(77)),i(.012));w.position.set(-12.75,he(-12.75,3.4)-.03,3.4),n.add(w);let x=lh(e,3e3,F=>{let T=(F()-.5)*29,A=F()<.6?6.6+F()*3.4:-12+F()*19,B=he(T,A);return B<.09||jo(T*1.1,A*1.1+50)<.3?null:[T,B-.02,A]},["#7f9447","#6a843f","#a3924c","#93a052","#5d7739"]);n.add(x),n.add(ch(e,110,F=>{let T=(F()-.5)*27,A=7+F()*2.8,B=he(T,A);return B<.18?null:[T,B+.03,A]}));let v=[];for(let F=0;F<2500&&v.length<60;F++){let T=e()<.35,A=(e()-.5)*28,B=T?8+e()*1.8:-11+e()*1.6;he(A,B)>.12&&!(T&&Math.abs(A)<7)&&v.push([A,B,.3+e()*.22,e()*6])}s([["#5f7a3f","#71893f","#4f6a38"],["#7f8a45","#93924c","#66793f"],["#8a5f3c","#a0713f","#74563a"]].map((F,T)=>nr(Je(400+T),{h:1.2,leaves:F,bits:150,spread:.55,bark:"#5d4a3b"})),i(.05),v,!0);let E=[];for(let F=0;F<9e3&&E.length<170;F++){let T=(e()-.5)*26,A=-10.5+e()*19,B=he(T,A),H=jo(T*.8+5,A*.8+70);B>-.2&&B<.1&&H>.56&&!(Math.abs(T)<6&&A>0)&&!(T<-6&&A>2)&&E.push([T,A,.85+e()*.6,e()*6])}let _=In([0,1,2].flatMap(F=>{let T=new tt((F-1)*.05,0,F%2*.05),A=new tt((F-1)*.13,.52+F*.08,0);return[kn(T,A,.022,.018,"#a99a55",3),kn(A,A.clone().add(new tt(.01,.14,0)),.036,.03,"#7a4a2b",4)]}));s([_],i(.12),E);let S=[];for(let F=0;F<2e3&&S.length<46;F++){let T=(e()-.5)*26,A=-10.5+e()*19,B=he(T,A);B>-.12&&B<.14&&S.push([T,A,.5+e()*.9,e()*6])}s([0,1,2].map(F=>ah(Je(500+F),.24,["#8d909b","#a39d95","#7d8590"][F])),me("#ffffff",{vertexColors:!0,noise:.22,noiseScale:5}),S);let I=i1(e,92,F=>{let[T,A]=L1[Math.floor(F()*4)],B=T+(F()-.5)*2.6,H=A+(F()-.5)*2.8;return he(B,H)>-.08?null:[B,H]});n.add(I.pads),I.flowers&&n.add(I.flowers);let M=Vg({w:2.1,d:1.5,h:1,wall:"#9b6a45",roof:"#5d6b78",trim:"#e8d6b0"}),b=Math.max(.15,he(h.x,h.z));M.group.scale.setScalar(h.s),M.group.position.set(h.x,b,h.z),Wg(M.group),n.add(M.group),r.push(ns(n,new tt(h.x,b+.4,h.z+.95),{power:1.8,distance:3.4})),t.add(Gg(o(h.x+M.smoke.x*h.s,b+M.smoke.y*h.s,h.z+M.smoke.z*h.s),{count:22})),n.add(Y0({x0:h.x-2.6,x1:h.x-1.2,z:-9.3,deck:.18,width:.4,bottom:-.5})),a.add(Y0({x0:l.x-3.4,x1:l.x,z:l.z,deck:l.y-.035,width:.85,bottom:-.9}));let D=l.x-1.35,N=l.z-.36,j=(F,T,A)=>new tt(F,T,A);a.add(sn([kn(j(D,l.y,N),j(D,l.y+.95,N),.035,.03,"#4a3528",5),kn(j(D,l.y+.93,N),j(D+.22,l.y+.93,N),.028,.028,"#4a3528",4)]));let L=oe(new Ae(.13,.17,.13),tr("#ffb95c",5,"#c9b48a"),{cast:!1});L.position.set(D+.22,l.y+.78,N),a.add(L),r.push(ns(a,j(D+.3,l.y+.8,N+.4),{color:"#ffb35a",power:3,distance:4.4}));let X=Jg();return X.group.scale.setScalar(.95),n.add(X.group),{perch:[D+.16,l.y+.965,N],far:[...c,x],update(F){let T=F*.045;X.group.position.set(2.6+Math.cos(T)*4.2,-.012+Math.sin(F*1.4)*.01,-5.8+Math.sin(T)*1.5),X.group.rotation.y=Math.atan2(-Math.cos(T)*1.5,-Math.sin(T)*4.2)}}}var od={};Hd(od,{dress:()=>m3,paint:()=>xh,under:()=>i3});var Fn=Yn(52),fi=Yn(8),_i=(n,t,e)=>new tt(n,t,e),$o=n=>n.map(t=>new Et(t)),U1=new Et,n3=$o(["#a9a294","#8f8c84","#c0b8a4","#7c7f7c"]),N1=$o(["#4f7a37","#649041","#7da84d","#93b659","#b0c468"]),F1=$o(["#8a8984","#a3a097","#b6b1a4","#979388"]),rd=$o(["#5c8a3a","#74a046","#4b7434"]),sd=new Et("#4a4d4c");function xh(n,t,e,i,s){let r=Fn(n*.35+40,t*.35),o=Fn(n*1.7,t*1.7+30),a=fi(n*11,t*11),l=fi(n*5.3+9,t*5.3);s.copy(n3[Math.floor(l*3.99)]).multiplyScalar(.86+a*.28);let c=Math.min(3.99,Math.max(0,(r*.5+o*.35+a*.25-.18)*4.6)),h=Math.floor(c);U1.copy(N1[h]).lerp(N1[h+1],c-h),s.lerp(U1,ce(.12,.34,e+(o-.5)*.3))}var i3=(n,t)=>1.8*ce(-8,-8.5,t)+2.4*ce(-.8,-.3,t-Xn(n)),B1=(n,t)=>(Fn(n*1.5+11,t*1.7)-.5)*.34+(fi(n*4.2,t*4.6)-.5)*.16-.08*ce(.8,.9,fi(n*.8+3,t*3.1));function s3(n,t,e,i,s){let r=fi(n*.8+3,e*3.1),o=Fn(n*7.5,e*7.5+t*4),a=Fn(n*.9+4,e*1.1);s.copy(F1[Math.floor(Math.min(.999,a*.65+o*.35)*4)]).multiplyScalar(.86+.26*o),r>.8&&s.lerp(sd,.45),fi(n*5.5,e*1.1+20)>.78&&s.lerp(sd,.4);let l=ce(.42,.16,i+(o-.5)*.3),c=ce(.74,.84,Fn(n*1.4+30,e*.6+5))*(.35+.5*o);s.lerp(rd[Math.floor(o*2.99)],Math.min(.94,Math.max(l,c))),l>.5&&e>Ja(n)*.72&&xh(n,t,1,0,s)}var r3=new Et("#3f4a4c"),o3=new Et(1.02,1.08,1.2);function a3(n,t,e,i,s){let r=Fn(n*7.5,e*7.5+t*4),o=Fn(n*.9+4,e*1.1),a=ce(He.x[0]-.4,He.x[0]+.3,n)*ce(He.x[1]+.4,He.x[1]-.3,n);if(i<.4&&e>.16)return xh(n,t,e,0,s);s.copy(F1[Math.floor(Math.min(.999,o*.65+r*.35)*4)]).multiplyScalar(.8+.3*r),(fi(n*.8+3,e*3.1)>.8||fi(n*5.5,e*1.1+20)>.78)&&s.lerp(sd,.45),s.lerp(r3,a*.6),r>.66&&e>-.9&&s.lerp(rd[Math.floor(o*2.99)],.7-a*.3),s.lerp(o3,.85*ce(-.7,-2,e))}var wn={span:20,z0:-19.2,z1:-11.9};function l3(){let n=Je(77),t=34+wn.span,e=-17-wn.span,i=290,s=40,r=t/i,o=(wn.z1-wn.z0)/s,a=new Float32Array((i+1)*(s+1)),l=g=>.3+.42*((wn.z1-g)/(wn.z1-wn.z0));for(let g=0;g<=s;g++)for(let y=0;y<=i;y++)a[g*(i+1)+y]=l(wn.z0+g*o);for(let g=0;g<190;g++){let y=.4+n()**1.7*1.15,m=n()*wn.span,d=wn.z0+.2+n()*(wn.z1-wn.z0-.9),w=y*(.36+n()*.24),x=y*.7,v=l(d)-y*.08;for(let E=e+m;E<e+t+y;E+=wn.span)for(let _=Math.max(0,Math.ceil((d-x-wn.z0)/o));_<=Math.min(s,(d+x-wn.z0)/o);_++)for(let S=Math.max(0,Math.ceil((E-y-e)/r));S<=Math.min(i,(E+y-e)/r);S++){let I=((e+S*r-E)/y)**2+((wn.z0+_*o-d)/x)**2,M=_*(i+1)+S;I<1&&(a[M]=Math.max(a[M],v+w*Math.sqrt(1-I)))}}let c=new Float32Array(a.length*3),h=new Float32Array(a.length*3),u=[];for(let g=0;g<=s;g++)for(let y=0;y<=i;y++){let m=g*(i+1)+y,d=wn.z0+g*o,w=Math.min(1,Math.max(0,(a[m]-l(d))/.42));c.set([e+y*r,a[m],d],m*3),h.set([.6+.54*w,.72+.44*w,1+.26*w],m*3),y<i&&g<s&&u.push(m,m+i+1,m+1,m+1,m+i+1,m+i+2)}let f=new fe;f.setAttribute("position",new ie(c,3)),f.setAttribute("color",new ie(h,3)),f.setIndex(u),f.computeVertexNormals();let p=oe(f,me("#ffffff",{vertexColors:!0,noise:.03,noiseScale:2,ramp:"flat",snow:0,wet:0}),{cast:!1,receive:!1});return p.frustumCulled=!1,p}function c3(){let n=Je(41),t=74,e=new nn(1,3),i=new Oi(e,me("#ffffff",{vertexColors:!0,noise:.03,noiseScale:2,ramp:"flat",snow:0,wet:0}),t),s=new ze,r=new Et,o=new Float32Array(e.attributes.position.count*3);for(let a=0;a<o.length/3;a++){let l=ce(-.25,.8,e.attributes.position.getY(a));o.set([.6+.56*l,.72+.46*l,1.02+.26*l],a*3)}e.setAttribute("color",new ie(o,3));for(let a=0;a<t;a++){let l=2.7+n()*14,c=n(),h=.42+n()**1.5*.75;s.position.set(l,-1.5+c*.12-Math.max(0,l-7)*.05-h*.16,Xn(l)+.62+h*.4+(1-c)*1.3),s.scale.set(h*1.25,h*.62,h*.75),s.updateMatrix(),i.setMatrixAt(a,s.matrix),i.setColorAt(a,r.setScalar(.93+n()*.12))}return i.userData.plain=!0,i.frustumCulled=!1,i}var Kn={x:-4.1,z:-19.3,tall:5.06,wide:7.6,top:.5,deep:4.4},h3=(n,t)=>{let e=t*9+(Fn(n*.5,t*3)-.5)*1.6;return Fn(e,4)*.62+fi(e*2.3+5,n*.35)*.38};function u3(n,t,e){let i=Kn.tall*(1.07*Math.exp(-Math.max(0,n-Kn.top)/Kn.wide)-.07);return n<Kn.top?i+(Fn(t*2.2+9,2)-.5)*.16-.1*(1-n/Kn.top):i-e*.3*Math.min(1,(n-Kn.top)/2.4)+(Fn(t*2.2+9,2)-.5)*.16*Math.max(0,1-(n-Kn.top)/.5)}function O1(n=!0,t=null){let e=[[.115,.185,.46],[.15,.23,.54],[.085,.145,.38]],i=[.27,.4,.72],s=[1.38,1.32,1.56],r=[.8,.9,1.4],o=[.8,.93,1.2],a=n?220:80,l=n?68:26,c=[],h=[],u=[],f=[0,0,0],p=(m,d=1)=>{f[0]=m[0]*d,f[1]=m[1]*d,f[2]=m[2]*d},g=(m,d)=>{if(d>0)for(let w=0;w<3;w++)f[w]+=(m[w]-f[w])*d};for(let m=0;m<=l;m++){let d=Kn.tall*(1-Math.max(0,m-3)/(l-3)*.94),w=m<3?Kn.top*m/3:Kn.top-Kn.wide*Math.log((d/Kn.tall+.07)/1.07);for(let x=0;x<=a;x++){let v=-.4+(Math.PI+.8)*(x/a),E=Kn.x+Math.cos(v)*w,_=Kn.z+Math.sin(v)*w/Kn.deep,S=h3(w,v),I=u3(w,v,S),M=fi(v*40,I*5),b=3.12+(.5-S)*2.5+(M-.5)*.2;if(I>b?(p(s),g(r,S>.56?.7:S>.46?.3:0)):(p(e[S<.42?1:S<.6?0:2],.93+M*.14),g(i,ce(2.9,1.4,I)*.75)),g(o,.9*ce(1.45,.7,I)),c.push(E,I,_),h.push(f[0],f[1],f[2]),x<a&&m<l){let D=m*(a+1)+x;u.push(D,D+1,D+a+1,D+1,D+a+2,D+a+1)}}}let y=new fe;return y.setAttribute("position",new jt(c,3)),y.setAttribute("color",new jt(h,3)),y.setIndex(u),y.computeVertexNormals(),oe(y,t||me("#ffffff",{vertexColors:!0,noise:.05,noiseScale:5,ramp:"soft",snow:.4,wet:0}),{cast:!1,receive:!1})}function f3(){let n=new ae,t="#fbfaf4",e=(s,r,o,a,l,c,h,u=0)=>ee(new nn(s,1).scale(r,o,a),l,c,h,u);n.add(sn([e(.16,1.45,.85,.75,t,0,.5),e(.1,1.5,.5,.6,"#e8e6dc",-.2,.46),kn(_i(.02,.4,.03),_i(.03,-.1,.03),.014,.012,"#3a3a3a",4),kn(_i(-.02,.4,-.03),_i(-.04,-.1,-.03),.014,.012,"#3a3a3a",4)]));let i=new ae;return i.position.set(.17,.55,0),i.add(sn([kn(_i(0,0,0),_i(.09,.16,0),.045,.034,t,5),kn(_i(.09,.16,0),_i(.04,.33,0),.034,.028,t,5),e(.05,1.3,.9,.9,t,.06,.36),kn(_i(.1,.36,0),_i(.27,.33,0),.016,.004,"#e0a52e",4)])),n.add(i),{group:n,neck:i}}function d3(n,t){let e=[],i=[],s=[],r=new Et;for(let[l,c,h]of t)for(let u=0;u<30*h;u++){let f=n()*6.283,p=Math.sqrt(n())*1.35*h,g=l+Math.cos(f)*p+.2,y=c+Math.sin(f)*p*1.2,m=he(g,y)+.03,d=n()<.3?.045:.024;if(!(m<.12)){r.set(["#f9d0dc","#f3b4c8","#ffeef3"][Math.floor(n()*3)]);for(let[w,x]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]])e.push(g+w*d,m+x*.048,y),i.push(0,1,0),s.push(r.r,r.g,r.b)}}let o=new fe;o.setAttribute("position",new jt(e,3)),o.setAttribute("normal",new jt(i,3)),o.setAttribute("color",new jt(s,3));let a=oe(o,me("#ffffff",{vertexColors:!0,noise:0}),{cast:!1});return a.userData.plain=!0,a}function p3(n,t){let e=[],i=0,s=.27;for(let r=0;r<t;r++){let o=.085+n()*.06,a=new nn(s,1);Xa(a,s*.22,Math.floor(n()*900)),a.scale(1,o*.75/s,.9),e.push(ee(a,["#c4c0b2","#aca99e","#d6d0bf","#98988f"][Math.floor(n()*4)],(n()-.5)*.09,i+o*.6,(n()-.5)*.05)),i+=o*1.12,s*=.7+n()*.24}return In(e)}function m3({root:n,rand:t,foliage:e,instanced:i,lights:s,dock:r,DOCK:o}){let a=l3(),l=O1(),c=[l,a],h=O1(!1,l.material);h.layers.set(3),n.add(...c,h);let u=Q0({x0:-15.4,x1:15.4,z0:-12.9,z1:-7.7,nx:300,rows:68,cuts:170,rough:(k,G)=>G>.1?B1(k,G):0,h:(k,G)=>he(k,G)+(G<-8.6?.02:-.03),paint(k,G,Q,$,ot){Q>.3?s3(k,G,Q,$,ot):xh(k,G,Q,$,ot)}});u.castShadow=!0,n.add(u);let f=Q0({x0:2.2,x1:15.6,z0:k=>Xn(k)-.95,z1:k=>Xn(k)+1.2,nx:160,rows:50,cuts:100,rough:(k,G)=>G<.2?B1(k,G)*(k>He.x[0]-.2&&k<He.x[1]+.2?.3:1.3):0,h:(k,G)=>he(k,G)+.01,paint:a3}),p=u1({x0:He.x[0],x1:He.x[1],lip:Xn,drop:2.4,run:1.9,gaps:[[6.55,.26],[8.5,.2],[9.75,.13]]}),g=c3(),y=(He.x[0]+He.x[1])/2,m=f1(n.localToWorld(_i(y,-1.15,Xn(y)+.75)),{count:260,spread:2.5,rise:1.25});n.add(f,p.mesh,g),n.parent.add(m.mesh);let d=[],w=[],x=[],v=(k,G,Q)=>![...d,...w,...x].some($=>Math.hypot($[0]-k,($[1]-G)*.7)<Q),E=(k,G,Q)=>{let $=t();($<.88?w:$<.95?x:d).push([k,G,Q,t()*6])};w.push([7.7,-10.9,1.2,1],[-12.9,2.6,1.4,2],[-13.4,-3.4,1.5,3],[13,-2.6,1.45,5],[-13,7.9,.95,4],[-11.6,-7.6,1.05,1],[11.6,-8.3,1.05,5],[12.7,.4,1.15,2]),x.push([-14.6,-8.6,.85,0],[14.4,-8.6,.95,0],[9.7,-11.2,.6,2]);for(let k=0;k<4e3&&w.length+x.length+d.length<40;k++){let G=(t()-.5)*30,Q=-11.7+t()*.9;he(G,Q)<Ja(G)*.8||G>-9.6&&G<.2&&t()<.93||!v(G,Q,1)||E(G,Q,G>-9.6&&G<.2?.34+t()*.12:.55+t()*.36)}for(let k=0;k<1500;k++){let G=t()<.5?-1:1,Q=G*(12+t()*3),$=-8.4+t()*14;he(Q,$)<.25||!v(Q,$,1.25)||G<0&&$>1.2||E(Q,$,.72+t()*.42)}let _=e(.03),S=[["#d987a8","#f6b4ca","#ffdbe6","#fff6f9"],["#d2759b","#f29dbb","#ffc6d8","#ffeaf1"],["#e096b2","#fac4d5","#ffe6ee","#ffffff"]];i([["#7fae47","#94c155","#6a9a3e","#a9cd62"],["#5f9544","#77aa4c","#8dbb58"],["#93b74c","#aecb63","#7fa544"]].map((k,G)=>nr(Je(610+G),{h:2.3+G*.2,leaves:k,bits:230})),e(.04),d),i(S.map((k,G)=>r1(Je(640+G),{h:2.2+G*.1,wide:1+G*.08,tones:k})),_,w),n.add(d3(t,w)),i([0,1,2].map(k=>Ka(Je(660+k),{h:2.5+k*.3,w:.52,tone:["#2f5a3c","#3b6c44","#4b7d4c"]})),e(.025),x);let I=[],M=[];for(let k=0;k<9e3&&I.length<20;k++){let G=(t()-.5)*27,Q=-11.6+t()*3,$=he(G,Q);$<.3||$>Ja(G)*.7||Math.abs(he(G,Q+.09)-$)>.1||Math.abs(he(G+.12,Q)-$)>.12||(t()<.6?I:M).push([G,Q,.24+t()*.2,t()*6])}for(let k=0;k<1200&&M.length<70;k++){let G=t()<.4,Q=(t()-.5)*28,$=G?8.3+t()*1.4:-9+t()*13;he(Q,$)>.2&&Math.abs(Q)>(G?8:11.4)&&(t()<.25?I:M).push([Q,$,.3+t()*.24,t()*6])}for(let k=0;k<400&&M.length<92;k++){let G=k%2?1:-1,Q=G*(9.4+t()*3),$=-9.6+t()*2.6;he(Q,$)>.2&&M.push([Q,$,.3+t()*.3,t()*6])}i([["#e0558f","#ee7dab","#c93f7c","#f7a9c6"],["#e8689c","#f493b8","#d14d86"]].map((k,G)=>nr(Je(700+G),{h:1.1,leaves:k,bits:110,spread:.55,bark:"#5d4a3b"})),e(.05),I,!0),i([["#5f8f3f","#79a94a","#4d7a38"],["#86a94a","#9dbb58","#6a9240"]].map((k,G)=>nr(Je(720+G),{h:1.1,leaves:k,bits:95,spread:.55,bark:"#5d4a3b"})),e(.05),M,!0);let b=lh(t,2600,k=>{let G=k(),Q=(k()-.5)*29,$=G<.62?7.4+k()*2.6:-9+k()*16,ot=he(Q,$);return ot<.17||Fn(Q*1.1,$*1.1+50)<.34?null:[Q,ot-.02,$]},["#86b34c","#6f9f42","#a4c65c","#5c8a3a","#97bd58"]);n.add(b,ch(t,90,k=>{let G=(k()-.5)*27,Q=7.8+k()*2,$=he(G,Q);return $<.22?null:[G,$+.03,Q]},["#ffffff","#ffe27a","#f7a9c6","#c9b0ff"]));let D=J0.map(([k,G,Q])=>[k,G,Q*1.75,t()*6,-.02]),N=[];for(let[k,G,Q]of[[4.5,.25,1.15],[3.9,.05,.8],[5.15,.5,.6],[6.55,.1,.78],[8.5,.12,.62],[10.55,.3,1.05],[11.2,.1,.8],[10.1,.75,.5]])D.push([k,Xn(k)-G,Q,t()*6,-.1]);for(let k=0;k<3e3&&D.length<34;k++){let G=t()<.55,Q=(t()-.5)*27,$=G?-9.4+t()*1.5:-8+t()*16.5,ot=he(Q,$);ot<-.2||ot>.45||Math.abs($-Xn(Q))<.9&&Q>He.x[0]-.2&&Q<He.x[1]+.2||Q<-7&&$>3||D.some(yt=>Math.hypot(yt[0]-Q,yt[1]-$)<.7)||D.push([Q,$,.4+t()**2*.95,t()*6,Math.max(-.08,ot-.04)])}i([0,1,2,3].map(k=>h1(Je(800+k),{s:.62,flat:.74+k%2*.16,moss:.06+k*.09})),me("#ffffff",{vertexColors:!0,noise:.2,noiseScale:6}),D);for(let k=0;k<6e3&&N.length<210;k++){let G=(t()-.5)*27,Q=-9+t()*18,$=he(G,Q);$>-.1&&$<.24&&N.push([G,Q,.24+t()*.55,t()*6])}i([0,1,2,3].map(k=>ah(Je(830+k),.24,["#a5a398","#8c8d88","#bbb5a5","#767b7b"][k])),me("#ffffff",{vertexColors:!0,noise:.22,noiseScale:5}),N);let j=[[1.5,8.3,7],[2.3,8.65,5],[.4,8.75,9],[-1.6,8.7,6]].map(([k,G,Q])=>{let $=p3(t,Q);return $.translate(k,he(k,G)-.02,G),$});n.add(oe(In(j),me("#ffffff",{vertexColors:!0,noise:.16,noiseScale:6})));let L=new Ae(3.7,.95,1.25,26,7,9),X=L.attributes.position;for(let k=0;k<X.count;k++){let G=X.getX(k),Q=X.getY(k),$=X.getZ(k),ot=Math.min(1,Math.max(0,(Math.abs(G)-1.25)/.6)),yt=1-.32*ot*ot,Mt=(.475-Q)/.95;$*=yt+Mt*.2+(Fn(G*1.6+7,Q*2)-.5)*.22,G*=1+Mt*.07+(fi($*2.2,Q*2+4)-.5)*.06,Q>.46?Q+=(Fn(G*2.2,$*2.2)-.5)*.03-(Math.abs($)>.5?.05:0)-(Math.abs(G)>1.75?.05:0):Q+=(fi(G*2,$*3)-.5)*.06,X.setXYZ(k,G,Q,$)}L.computeVertexNormals(),L.deleteAttribute("uv");{let k=L.attributes.normal,G=new Float32Array(X.count*3),Q=new Et;for(let $=0;$<X.count;$++){let ot=fi(X.getX($)*5,X.getZ($)*5+X.getY($)*4);Q.set(["#9b988d","#86867f","#aca799"][Math.floor(ot*2.99)]).multiplyScalar(.7+.32*(X.getY($)+.5)),k.getY($)>.6&&Fn(X.getX($)*2.4+5,X.getZ($)*3)>.6&&Q.lerp(rd[1],.75),G.set([Q.r,Q.g,Q.b],$*3)}L.setAttribute("color",new ie(G,3))}L.translate(o.x-1.72,o.y-.485,o.z),r.add(oe(L,me("#ffffff",{vertexColors:!0,noise:.2,noiseScale:6})));let F=o.x-1.5,T=o.z-.32;r.add(sn([ee(new qe(.09,.1,.035,8),"#3a3230",F,o.y+.02,T),ee(new qe(.03,.09,.07,8),"#3a3230",F,o.y+.27,T)]));let A=oe(new qe(.065,.065,.19,7),tr("#ffb95c",5,"#cdbb8c"),{cast:!1});A.position.set(F,o.y+.13,T),r.add(A),s.push(ns(r,_i(F+.15,o.y+.35,T+.45),{color:"#ffb35a",power:2.8,distance:4.4}));let B=f3();B.group.position.set(9.4,Math.max(-.12,he(9.4,.4))+.02,.4),B.group.rotation.y=Math.PI*.86,n.add(B.group);let H=new Et,W=$o(["#55b7a2","#93ceb1"]),V=$o(["#1a6379","#3a7e95"]),K=new Et(.2,.27,.5),J=(k,G,Q)=>k.color.setRGB(1,1+G*Math.max(0,Q.r/Math.max(.05,Q.g)-1),1+G*Math.max(0,Q.r/Math.max(.05,Q.b)-1));return{far:[...c,b],crowns:w.map(([k,G,Q])=>[k,he(k,G)+1.5*Q,G,.75*Q]),perch:[F,o.y+.31,T],update(k,G,Q){a.position.x=k*.045%wn.span,H.setRGB(1,1,1).lerp(Q.post.skyBottom,.22).multiplyScalar(.24+.82*Q.daylight),m.u.uColor.value.copy(H),H.lerp(K,Q.night*.9),p.u.uLight.value.copy(H),p.u.uPoolA.value.copy(W[0]).multiply(H).lerp(V[0],Q.night*.9),p.u.uPoolB.value.copy(W[1]).multiply(H).lerp(V[1],Q.night*.9);let $=Q.key.color;J(_,.34,$),J(l.material,.3,$),J(a.material,.26,$),J(g.material,.26,$),g.position.x=Math.sin(k*.06)*.35;let ot=Math.max(0,Math.sin(k*.21+1))**12;B.neck.rotation.z=-ot*1.5+Math.sin(k*.7)*.03,B.group.rotation.y=Math.PI*(.86+.08*Math.sin(k*.09))}}}var rn=640,di=360,ks=24,z1=ei.degToRad(20),nl=Math.sin(z1),cd=Math.cos(z1),g3=9.6,yh=-g3*nl,sr=36,Ah=nl,il=ks,ve={x:-9.3,z:5.2,y:.34},x3={lake:{x:[.17,.85],y:[.66,.93],clear:[.77,.84]},valley:{x:[.55,.92],y:[.67,.895],clear:[.76,.82]}},y3=18.8,A3=10.8,el=8,Qn={x:ve.x-1.95,z:ve.z+.24},Ce=(n,t,e)=>[rn/2+n*ks,di-(t*cd-e*nl-yh)*ks],Ps=(n,t)=>[(n-rn/2)/ks,-((di-t)/ks+yh)/nl];function v3(n,t){let e=n.onBeforeCompile;n.onBeforeCompile=function(i,s){e.call(this,i,s),Object.assign(i.uniforms,t.uniforms);let r=(o,a)=>{if(!i.fragmentShader.includes(o))throw new Error("물 셰이더에서 찾지 못함: "+o);i.fragmentShader=i.fragmentShader.replace(o,a)};r("uniform sampler2D uMirror;",`uniform sampler2D uMirror;
`+t.glsl),r("vec4 nxRp = uMirrorMatrix",`
      if (vNxDepth > 1.5) discard;                                                   // 벼랑 너머에는 물이 없다
      float pdZ = dot(vNxWorld.xz, vec2(0.70711));                                  // 앞(+) ~ 뒤(-)
      float pdFar = smoothstep(1.0, -6.0, pdZ);
      float pdA = nxNoise(vec3(vNxWorld.xz * 1.5, uTime * 0.7)), pdB = nxNoise(vec3(vNxWorld.zx * 1.9 + 7.0, uTime * 0.8));
      vec3 pdC = pondAt(ivec2(gl_FragCoord.xy) + ivec2(floor(vec2((pdA - 0.5) * 3.2, (pdB - 0.5) * 1.9) + 0.5))); // 점 단위로 일렁임
      pdC = -log(1.0 - min(pdC, vec3(0.94)));
      vec2 pdG = vNxWorld.xz * 1.5, pdCell = floor(pdG);                             // 빗방울 동그라미
      float pdS = nxHash(vec3(pdCell, 3.1)), pdT = fract(uTime * 0.9 + pdS);
      float pdR = abs(length(fract(pdG) - 0.5 - (vec2(nxHash(vec3(pdCell, 5.0)), nxHash(vec3(pdCell, 8.0))) - 0.5) * 0.4) - pdT * 0.4);
      pdC += vec3(0.35, 0.42, 0.45) * (1.0 - smoothstep(0.0, 0.06, pdR)) * (1.0 - pdT) * step(pdS, uRain * 1.2) * uRain;
      float pdEdge = smoothstep(0.05, 0.13, vNxDepth);
      outgoingLight = mix(outgoingLight, pdC + totalEmissiveRadiance, pdEdge);
      diffuseColor.a = mix(diffuseColor.a, 1.0, pdEdge);
      vec4 nxRp = uMirrorMatrix`),r("outgoingLight = mix(outgoingLight, nxRefl, nxRk);","outgoingLight = mix(outgoingLight, nxRefl, nxRk * mix(0.05, 0.42, pdFar));")},n.customProgramCacheKey=()=>"nx-toon-pond"}var ad={lake:id,valley:od},ld=new Et(1,1,1);function H1(n,t,e){let i=new nh(n);Object.assign(i.look,{pixelSize:1,levels:18,dither:.4,outline:.2,highlight:.06,edge:.1,bloom:.95,bloomThreshold:2.3,contrast:1.07,saturation:1.16,vignette:0,texture:1.05}),i.setOutput(rn,di),i.applyLook(),Object.assign(i.view,{size:di/ks,azimuth:45,elevation:20,zoom:1,snap:!1}),i.view.target.set(0,(yh+di/ks/2)/cd,0),i.mirror={y:0},i.mirrorCam.layers.enable(3);let s=new oh;s.sky={milky:.9,aurora:0,moon:.95,moonPos:[.7,.93]},s.windDir.set(Math.SQRT1_2,-Math.SQRT1_2);let r=new Et("#8ea4e6"),o=new Et("#e0a59a"),a=new Et("#ffc09a"),l=new Et,c=new Et,h=(L,X)=>[(L-X)*Math.SQRT1_2,(L+X)*Math.SQRT1_2],u={hat:"straw",cat:"calico",scarf:!1},f=new Set,p={night:2,last:12},g=null,y=()=>{};function m(L){ja(L);let X=Hr(),F=new zo,T=new ae,A=Je(2026),B=[];T.rotation.y=Math.PI/4,F.add(T),T.updateMatrixWorld(!0);let H=(dt,O,P)=>T.localToWorld(new tt(dt,O,P)),W=L==="valley"?150:190;T.add(fh({x0:-sr/2,x1:sr/2,z0:-sr/2,z1:sr/2,nx:W,nz:W,h:(dt,O)=>he(dt,O)-(ad[L].under?.(dt,O)||0),noise:.26,paint:ad[L].paint}));let V=Hg({size:sr,level:0,heightAt:(dt,O)=>Za(dt,O)?-60:he(dt,O),segments:L==="valley"?144:180,base:-1.5,edgeCells:50,...X.water,deepAt:1,reflect:.95});v3(V.children[0].material,t),T.add(V);let K=c1();T.add(K.mesh);let J=dt=>me("#ffffff",{vertexColors:!0,ramp:"foliage",wind:dt,noise:.16,noiseScale:4.5,snow:.9}),k=(dt,O,P,et=!1)=>dt.forEach((mt,wt)=>{let pt=P.filter((At,kt)=>kt%dt.length===wt);if(!pt.length)return;let nt=new Oi(mt,O,pt.length),it=new ze;pt.forEach(([At,kt,bt,Lt,Wt],Zt)=>{it.position.set(At,(Wt??he(At,kt))-.02,kt),it.rotation.set(0,Lt,0),it.scale.setScalar(bt),it.updateMatrix(),nt.setMatrixAt(Zt,it.matrix)}),nt.castShadow=nt.receiveShadow=!et,et&&(nt.userData.plain=!0),nt.frustumCulled=!1,T.add(nt)}),G=new ae,Q=ad[L].dress({root:T,scene:F,rand:A,foliage:J,instanced:k,lights:B,toWorld:H,dock:G,DOCK:ve,env:s}),$=new ae;G.add($),G.add(sn([ee(new qe(.12,.1,.19,8),"#7f97a6",Qn.x,ve.y+.1,Qn.z),ee(new qe(.1,.1,.02,8),"#3d6c86",Qn.x,ve.y+.19,Qn.z)])),T.add(G);let ot=n1(18),yt=t1({size:sr}),Mt=e1({size:44});{let dt=[],O=sr/2,P=et=>Math.min(O,Z0(et)-.1);for(let et=-O;et<O;et+=.5){let mt=P(et),wt=P(et+.5);dt.push(et,.04,-O,et,.04,mt,et+.5,.04,-O,et+.5,.04,-O,et,.04,mt,et+.5,.04,wt)}yt.geometry.dispose(),yt.geometry=new fe().setAttribute("position",new jt(dt,3))}T.add(ot.group,yt),F.add(Mt.group);let Ct=[];for(let dt=0;dt<3e3&&Ct.length<60;dt++){let O=(A()-.5)*26,P=-10+A()*18,et=he(O,P);et>-.25&&et<.5&&Ct.push(H(O,.3+A()*.9,P).toArray())}let lt=s1(Ct);F.add(lt);let q=new Wo("#8ea4e6",0);q.position.set(6,9,10),F.add(q),s.sky.milky=L==="valley"?1.25:.9,s.attach(F,{size:sr,top:-1.7,bottom:-1.5,weather:{w:40,d:40,top:14,bottom:0,snowScale:1},surfaceAt:(dt,O)=>Za(...h(dt,O))?-30:Math.max(0,he(...h(dt,O))),isLand:(dt,O)=>he(...h(dt,O))>.1});let Rt=T1({root:T,scene:F,height:he,toWorld:H,lights:B,rip:ot,prepare:dt=>i.prepareScene(dt)});i.prepareScene(F),K.mesh.layers.set(2);for(let dt of Q.far)dt.layers.set(2);T.traverse(dt=>{dt.userData.plain&&dt.layers.set(2)});for(let dt of s.fx.group.children)dt.isMesh&&dt.layers.disableAll();let ht={project:Ce,PPU:ks,SE:nl,CE:cd,BOTTOM:yh,VIEW_W:rn,VIEW_H:di,DOCK:ve},xt=M1({root:T,env:s,geo:ht}),_t=xt.board({order:5}),Dt=k1({env:s,geo:ht,boards:xt,lampAt:Q.perch,ripple:(dt,O,P)=>ot.ring(dt,O,s.time,P,1.9),splash:(dt,O,P)=>y(dt,O,P),sound:e});return{id:L,scene:F,root:T,place:Q,dock:G,seat:$,rip:ot,sparkle:yt,fog:Mt,flies:lt,fill:q,clouds:K,lights:B,props:Rt,sights:Dt,boards:xt,kitty:_t}}function d(){g.seat.clear();let L=b1(u.hat);L.group.scale.setScalar(.86),L.group.position.set(ve.x-.2,ve.y,ve.z),g.seat.add(L.group),i.prepareScene(g.seat),g.man=L;for(let X of["dockSit","dockLook","dockHappy","dockNap"])for(let F=0;F<$a[X].calico.length;F++)w(X,F)}function w(L,X){let F=$a[L],T=F[u.cat]?u.cat:"calico";return _1([L,T,X,!!u.scarf].join(),F.size,F.foot,u.scarf?[F[T][X],F.scarf]:[F[T][X]],4)}let x={calm:0,nap:0,blink:3,tail:5};function v(L,X){x.calm=M.look>.3||M.happy>0?0:x.calm+X,x.calm===0?x.nap=0:x.nap>0?x.nap-=X:x.calm>24&&Math.random()<X*.035&&(x.nap=25+Math.random()*45),(x.blink-=X)<-.15&&(x.blink=1.8+Math.random()*4),(x.tail-=X)<-1.1&&(x.tail=3+Math.random()*6);let F=M.happy>0?Math.abs(Math.sin(L*9))*.13*M.happy:0,[T,A]=M.happy>0?["dockHappy",0]:x.nap>0?["dockNap",Math.floor(L/1.6)&1]:M.look>.3?["dockLook",x.blink<0?1:0]:["dockSit",x.blink<0?1:x.tail<0?2:0],B=w(T,A);B.ready&&(x.pic=B),x.pic&&g.kitty.stand(x.pic,ve.x-1.02,ve.y+F,ve.z+.24,M.back),g.boards.lit(g.kitty,{lamp:.5,floor:.12})}function E(L){L.scene.traverse(X=>{X.isInstancedMesh&&X.dispose()}),qg(L.scene)}function _(L){let X=g;X?.sights.stop(),g=m(L),d(),g.props.show(f),X&&E(X)}let S={rest:3,t:0,len:1,top:0,now:0};function I(L){(S.rest-=L)<0&&(S.len=4+Math.random()*4,S.top=.55+.45*Math.random(),S.t=0,S.rest=S.len+5+Math.random()*10),S.now=(S.t+=L)<S.len?S.top*Math.sin(Math.PI*S.t/S.len)**2:0,Jt.uWindStrength.value=Math.min(1.1,s.cur.wind+.4*S.now)}let M={arm:0,lean:0,look:0,happy:0,yaw:0,back:!1},b=0,D=null,N=new tt;function j(){let L=s.hour,X=x3[g.id],F=s.post,T=ei.clamp(((L-y3)%24+24)%24/A3,0,1);p.last<12&&L>=12&&L-p.last<4&&(p.night=(p.night+1)%el),p.last=L;let A=Math.sin(Math.PI*T),B=X.y[0]+(X.y[1]-X.y[0])*A**.75,H=X.x[0]+(X.x[1]-X.x[0])*T,W=.08+.84*((p.night+(L+12)%24/24)/el),V=.5-.5*Math.cos(W*Math.PI*2);if(F.moonPos.set(H,B),F.moonPhase=W,F.moonLow=1-ce(.35,.8,A),p.shine=F.moon*ce(X.clear[0],X.clear[1],B)*(.35+.65*V),s.k.sunI>.02)return;let K=-.62+1.24*T,J=.55+.3*A,k=.34;s.key.position.copy(s.center).add(N.set((K+k)*Math.SQRT1_2,J,(k-K)*Math.SQRT1_2).normalize().multiplyScalar(40)),s.key.intensity*=.72+.4*V*ce(0,.5,A)}return{env:s,engine:i,enter:_,async ready(L=!1){await i.prepare(g.scene,L),i.keep()},get night(){return p.night},set night(L){p.night=(L%el+el)%el,p.last=s.hour},dress(L){let X=JSON.stringify(u);Object.assign(u,L),g&&JSON.stringify(u)!==X&&d()},get sights(){return g.sights},set onSplash(L){y=L},get wind(){return Jt.uWindStrength.value},get crowns(){return g.place.crowns?.map(([L,X,F,T])=>[...Ce(L,X,F),T*ks])||null},async place(L){let X=g,F=new Set(f);f.clear();for(let T of L)f.add(T);if(X?.props.make(f)){X.props.show(f);let T=i.prepare(X.scene);X.props.show(F),await T}X&&X===g&&(X.props.show(f),i.keep())},changeSky(L,X=30){s.setWeather(L),D={from:{...s.cur},to:{...s.target},t:0,secs:X}},ripple(L,X,F=1){g.rip.ring(L,X,s.time,F,1.9)},splash(L,X,F=.7){g.rip.ring(L,X,s.time,.7+F*.8,2.2)},hand(){return g.man.arm.updateWorldMatrix(!0,!1),g.root.worldToLocal(g.man.arm.localToWorld(N.set(.32,0,0))),[N.x,N.y,N.z]},get yaw(){return b},pose(L){Object.assign(M,L)},update(L){if(D){D.t=Math.min(1,D.t+L/D.secs);let $=D.t*D.t*(3-2*D.t);for(let ot in D.to)s.cur[ot]=s.target[ot]=D.from[ot]+(D.to[ot]-D.from[ot])*$;D.t>=1&&(D=null)}s.update(L),I(L),j();let X=s.time,F=s.cur,T=s.hour,{man:A,sparkle:B,flies:H,fill:W,clouds:V}=g;zg(g.lights,s),b+=(M.yaw-b)*(1-Math.exp(-L*7)),A.group.rotation.y=b,A.body.rotation.z=-M.lean*.2+Math.sin(X*1.5)*.01,A.arm.rotation.z=.2+M.arm,A.head.rotation.z=Math.sin(X*.37)*.05-M.lean*.05,v(X,L),g.place.update(X,L,s),g.props.update(X,L,s),c.setRGB(.85,.92,.92).multiplyScalar(.25+.75*s.daylight),g.rip.update(X,c);let K=s.fireflies*g.sights.glow;H.material.uniforms.uAmount.value=K,H.visible=K>.01;let J=B.material.uniforms;J.uMoon.value=p.shine*.55,J.uStars.value=s.post.stars*.6,J.uMoonPos.value.copy(s.post.moonPos);let k=ce(4.6,5.8,T)*(1-ce(7.8,9.4,T)),G=ei.clamp(Math.max(F.fog*1.1,k*.6)*(1-F.rain*.7),0,1);l.copy(s.post.fogColor).lerp(ld,.35).lerp(a,k*.3*s.daylight).multiplyScalar(.45+.75*s.daylight),g.fog.set(G,l);let Q=Math.max(ce(17.9,19,T)*(1-ce(20.2,21.4,T)),ce(4.8,5.6,T)*(1-ce(6.8,7.9,T)));W.intensity=Math.max(ce(.15,.9,s.night)*.55,Q*.6)*(1-.4*F.clouds),W.color.copy(o).lerp(r,ce(.45,.95,s.night)),s.post.tint.lerp(ld,.4*s.night),V.u.uAmt.value=Math.min(1,F.clouds*.95+.08),V.u.uLight.value.copy(ld).multiplyScalar(.12+.95*s.daylight*(1-F.rain*.4)).lerp(s.post.skyBottom,.35+Q*.35),V.u.uDark.value.copy(s.post.skyTop).lerp(s.post.skyBottom,.5).lerp(V.u.uLight.value,.28)},render(){i.render(g.scene,s),i.keep()}}}var bh=178,qr=di-bh-12,Ei=di-qr,ta=6,w3=[[0,0,.17],[-3,0,.09],[3,0,.09],[-6,1,.06],[6,1,.06],[0,-2,.09],[0,2,.09],[0,4,.06],[0,-4,.05],[2,2,.07],[-2,-2,.07]],b3=729128,M3=[2910799,3965012,5740117,8105308],sl=(n,t,e)=>{let i=s=>Math.round((n>>s&255)*(1-e)+(t>>s&255)*e)<<s;return i(16)|i(8)|i(0)},ea=n=>[16,8,0].map(t=>{let e=(n>>t&255)/255;return e<=.04045?e/12.92:((e+.055)/1.055)**2.4}),vh=n=>(255<<24|(n&255)<<16|n&65280|n>>16)>>>0,ud=(n,t)=>{let[e,i]=Ps(n,t);return pn(e,i)},wh=n=>{let t=Hr().bed;return t[Math.max(0,Math.min(t.length-1,Math.floor(n*t.length)))]},zi={day:{amb:[.62,.66,.62],sun:.62,sunC:[1,1,.88],net:ea(15925208),netA:.085},dusk:{amb:[.5,.45,.45],sun:.45,sunC:[1,.72,.5],net:ea(16768174),netA:.06},night:{amb:[.36,.44,.52],sun:.2,sunC:[.6,.76,1],net:ea(11455487),netA:.025}},hd=[.087,.109,.11],_3=`
uniform sampler2D uBed;      // 위 ${Ei}줄은 바닥의 색, 아래 ${Ei}줄은 햇빛을 받는 정도
uniform sampler2D uLife;     // 물풀과 물고기. a: 1 몸, 0.996 빛나는 몸, 그보다 작으면 바닥에 진 그림자
uniform vec3 uPdAmb;
uniform vec3 uPdSun;
uniform vec3 uPdNet;
uniform float uPdNetT;
uniform int uPdLamps;
uniform vec4 uPdLamp[${ta}];
uniform vec3 uPdGlow[${ta}];
vec3 pdLin(vec3 c) { return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(vec3(0.04045), c)); }
float pdHash(ivec2 p) {
  uint h = (uint(p.x) * 0x27D4EB2Du) ^ (uint(p.y) * 0x165667B1u);
  h = (h ^ (h >> 15)) * 0x2C1B3C6Du;
  h = (h ^ (h >> 12)) * 0x297A2D39u;
  return float(h ^ (h >> 15)) / 4294967296.0;
}
float pdNoise(vec2 p) {
  vec2 i = floor(p), f = p - i;
  ivec2 c = ivec2(i);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(pdHash(c), pdHash(c + ivec2(1, 0)), f.x), mix(pdHash(c + ivec2(0, 1)), pdHash(c + ivec2(1, 1)), f.x), f.y);
}
vec2 pdWarp(vec2 p) { return p / vec2(30.0, 11.0) + (vec2(pdNoise(p / vec2(81.0, 29.7)), pdNoise(p / vec2(81.0, 29.7) + 19.7)) - 0.5) * 0.7; }
// 바닥에 어른거리는 빛 그물: 천천히 도는 점들 사이의 경계선과 매듭
float pdNet(vec2 p) {
  vec2 hs = vec2(${(rn/2).toFixed(1)}, ${(bh/2).toFixed(1)}), dd = hs - abs(p + 0.5 - vec2(${(rn/2).toFixed(1)}, ${(di-bh/2).toFixed(1)}));
  float rim = min(dd.x, dd.y) / (0.25 * hs.y);
  if (rim <= 0.0) return 0.0;
  vec2 a = pdWarp(p), b = pdWarp(p + vec2(1.0, 0.0)), c = pdWarp(p + vec2(0.0, 1.0));
  ivec2 at = ivec2(floor(a));
  vec3 f1 = vec3(9.0), f2 = f1, f3 = f1;
  for (int k = 0; k < 9; k++) {
    ivec2 q = at + ivec2(k % 3 - 1, k / 3 - 1);
    float h1 = pdHash(q + ivec2(93, 0)), h2 = pdHash(q + ivec2(0, 8012)), g = 6.2831853 * (uPdNetT + h1);
    vec2 s = vec2(q) + 0.5 + 0.22 * vec2(h1 - 0.5, h2 - 0.5) + 0.3 * vec2(cos(g), sin(g + 6.2831853 * h2));
    vec3 d = vec3(length(s - a), length(s - b), length(s - c)), r = max(f1, d), t = max(f2, r);
    f1 = min(f1, d);
    f2 = min(f2, r);
    f3 = min(f3, t);
  }
  vec3 F = f2 - f1, K = f3 - f1;
  bool knot = K.x < 1.1 * max(length(vec2(K.y - K.x, K.z - K.x)), 1.0e-4);
  if (!knot && (F.x >= 0.5 * max(length(vec2(F.y - F.x, F.z - F.x)), 1.0e-4) || pdNoise(p / vec2(39.0, 14.3) + vec2(9.3, 5.0)) < 0.3)) return 0.0;
  if (rim < 0.999 && rim <= pdNoise(p / vec2(18.0, 6.6) + 31.7)) return 0.0;
  return knot ? 1.0 : 0.55;
}
vec3 pdLampAt(vec2 p) {
  vec3 sum = vec3(0.0);
  for (int i = 0; i < ${ta}; i++) {
    if (i >= uPdLamps) break;
    float d = distance(uPdLamp[i].xy, p);
    if (d >= uPdLamp[i].w) continue;
    float u = exp(-d / uPdLamp[i].z);
    sum += uPdGlow[i] * (u >= 0.635 ? 3.3 : u >= 0.32 ? mix(1.26, 3.3, (u - 0.32) / 0.315) : u >= 0.15 ? mix(0.45, 1.26, (u - 0.15) / 0.17) : 0.45 * clamp((u - 0.06) / 0.09, 0.0, 1.0));
  }
  return sum;
}
vec3 pondAt(ivec2 f) {
  ivec2 q = ivec2(clamp(f.x, 0, ${rn-1}), clamp(${di-1} - f.y, ${qr}, ${di-1})), r = q - ivec2(0, ${qr});
  vec4 life = texelFetch(uLife, r, 0);
  vec3 bed = pdLin(texelFetch(uBed, r, 0).rgb), own = pdLin(life.rgb);
  bool body = life.a > 0.99;
  float sun = body ? 0.8 : texelFetch(uBed, r + ivec2(0, ${Ei}), 0).r * 2.0;
  vec3 c = (body ? own : bed) * (uPdAmb + uPdSun * sun + pdLampAt(vec2(q) + 0.5));
  c /= max(1.0, max(c.r, max(c.g, c.b)));
  if (!body) c = mix(c, own, life.a);
  else if (life.a < 0.998) c += own * 0.62;
  if (uPdNet.g > 0.0005) c += uPdNet * pdNet(vec2(q));
  return mix(c, 0.6 + 0.4 * (1.0 - exp((0.6 - c) / 0.4)), step(vec3(0.6), c));      // 아주 밝은 곳은 눌러 준다
}
`,V1={},E3=n=>V1[n]||=new Promise(t=>{let e=new Image;e.onload=()=>e.decode?e.decode().then(()=>t(e),()=>t(e)):t(e),e.onerror=()=>{delete V1[n],t(null)},e.src=Yi(`art/bed-${n}.png`)});function S3(){let n=document.createElement("canvas"),t=n.getContext("2d");n.width=rn,n.height=Ei*2;for(let e=0;e<Ei;e+=2)for(let i=0;i<rn;i+=2)t.fillStyle="#"+wh(ud(i,e+qr)).toString(16).padStart(6,"0"),t.fillRect(i,e,2,2);return t.fillStyle="#666",t.fillRect(0,Ei,rn,Ei),n}function G1(){let n=new Uint8Array(rn*Ei*4),t=new Uint32Array(n.buffer),e=new Lr(n,rn,Ei),i=new vn;i.minFilter=i.magFilter=Be,i.generateMipmaps=i.flipY=!1;let s={uBed:{value:i},uLife:{value:e},uPdAmb:{value:new tt},uPdSun:{value:new tt},uPdNet:{value:new tt},uPdNetT:{value:0},uPdLamps:{value:0},uPdLamp:{value:Array.from({length:ta},()=>new ke)},uPdGlow:{value:Array.from({length:ta},()=>new tt)}};function r(x,v,E,_){if(v-=qr,!(v<0||v>=Ei)){x<0&&(E+=x,x=0);for(let S=v*rn+x,I=S+Math.min(E,rn-x);S<I;S++)t[S]=_}}function o(x,v,E,_,S){if(v-=qr,v<0||v>=Ei)return;x<0&&(E+=x,x=0);let I=vh(_)&16777215;for(let M=v*rn+x,b=M+Math.min(E,rn-x);M<b;M++){let D=t[M],N=D>>>24;if(!N)t[M]=(I|Math.round(S*255)<<24)>>>0;else if(N>252)t[M]=(sl(D&16777215,I,S)|N<<24)>>>0;else{let j=N/255,L=S+j*(1-S);t[M]=(((D&16777215)===I?I:sl(D&16777215,I,S/L))|Math.min(250,Math.round(L*255))<<24)>>>0}}}let a=0;function l(x,v,E,_,S){a>=ta||_<=0||(s.uPdLamp.value[a].set(x,v,S*.33,S*1.2),s.uPdGlow.value[a++].fromArray(E).multiplyScalar(_))}let c=[],h=[],u=-1;function f(x){let v=(()=>{let E=77;return()=>(E=E*16807%2147483647)/2147483647})();c=[],u=-1;for(let E=0;E<x;E++){let _=0,S=0,I=0;for(let M=0;M<80&&(_=v()*rn,S=di-bh+8+v()*135,I=ud(_,S),!(I>.14&&I<.8));M++);for(let M=0;M<9;M++){let b=_+(v()-.5)*26,D=S+(v()-.5)*9,N=ud(b,D);N>.08&&c.push({x:b,y:D,h:5+v()*8,ph:v()*6+b*.02,c:vh(sl(M3[Math.floor(v()*4)],wh(N),.2+N*.5))})}}c.sort((E,_)=>E.y-_.y)}function p(x){h=[];for(let v of c){let E=0,_=0;for(let S=0;S<5;S++){let I=S/4,M=Math.floor(v.x+Math.round(Math.sin(x*.9+v.ph+I*1.8)*I*2.4+I*3)),b=Math.floor(v.y-v.h*I);if(S){let D=Math.max(Math.abs(M-E),Math.abs(b-_),1);for(let N=S>1?1:0;N<=D;N++){let j=Math.round(E+(M-E)*N/D),L=Math.round(_+(b-_)*N/D)-qr;j>=0&&j<rn&&L>=0&&L<Ei&&h.push(L*rn+j,v.c)}}E=M,_=b}}}let g=[0,0,0],y=[0,0,0],m=(x,v,E,_)=>{for(let S=0;S<3;S++){let I=zi.day[v][S]+(zi.dusk[v][S]-zi.day[v][S])*E;x[S]=I+(zi.night[v][S]-I)*_}return x},d=(x,v,E)=>{let _=zi.day[x]+(zi.dusk[x]-zi.day[x])*v;return _+(zi.night[x]-_)*E},w=Promise.resolve();return{uniforms:s,glsl:_3,enter(){let x=we();return f(Hr().weeds),w=E3(x).then(v=>{we()===x&&(i.image=v||S3(),i.needsUpdate=!0)})},get ready(){return w},render({t:x,env:v,fish:E,extra:_=null,giant:S=null}){let I=v.hour,M=v.night,b=v.cur.clouds,D=Math.max(0,1-Math.abs(I-18.6)/1.5,1-Math.abs(I-6.1)/1.2),N=1-b*.3;m(g,"amb",D,M),m(y,"sunC",D,M),s.uPdAmb.value.set(g[0]*N+hd[0],g[1]*N+hd[1],g[2]*N+hd[2]),s.uPdSun.value.fromArray(y).multiplyScalar(d("sun",D,M)*(1-b*.6));let j=d("netA",D,M)*(1-b*.8);s.uPdNet.value.fromArray((M>.6?zi.night:D>.5?zi.dusk:zi.day).net).multiplyScalar(j>.01?j:0),s.uPdNetT.value=x*.09%1,a=0,t.fill(0),Math.floor(x*10)!==u&&p((u=Math.floor(x*10))/10);for(let T=0;T<h.length;T+=2)t[h[T]]=h[T+1];let L=_?[..._,...E]:E;for(let T of L){if(T.hidden)continue;let[A,B]=Ce(T.x,0,T.z),H=T.px=Math.round(A),W=T.py=Math.round(B),V=pn(T.x,T.z),K=wh(Math.min(1,V+.12)),J=1-(1-(T.up?0:.02+.13*T.d))*T.fade,k=[Math.round(T.head*12),Math.floor(T.swim*4),Math.round(T.bend*8),Math.round(J*20),K].join();T.pose!==k&&(T.pose=k,T.runs=kl(T.sp,T.len,Math.round(T.head*12)/12,Math.floor(T.swim*4)/4,Math.round(T.bend*8)/8,J,K,T.runs||[]));let G=T.runs,Q=Math.round(2+5*V);for(let $=0;$<G.length;$+=4)o(H+G[$]+2,W+G[$+1]+Q,G[$+2],731701,.26*T.fade)}let X=S&&S.fade>.01?S:null,F=X&&X.rise>.03;if(X){let T=X.body.shade,A=Math.round(4+X.rise*13);for(let[B,H,W]of F?[[-3,A,.1],[3,A,.1],[0,A-2,.12],[0,A+2,.12]]:w3)for(let V=0;V<T.length;V+=3)o(T[V]+B,T[V+1]+H,T[V+2],332829,W*X.fade)}for(let T of L){if(T.hidden)continue;let{runs:A,px:B,py:H}=T,W=T.sp.glow?T.sp.koi?.3*M:1:0,V=W>.12&&!T.veil?4278190079:4294967295;for(let K=0;K<A.length;K+=4)r(B+A[K],H+A[K+1],A[K+2],(vh(T.veil?b3:A[K+3])&V)>>>0);W>.02&&l(B,H,ea(parseInt(T.sp.glow.slice(1),16)),(T.veil?.22+.12*Math.sin(x*1.7):.45*W)*T.fade,T.veil?52:40)}if(F){let T=X.body.runs,A=sl(wh(.95),332829,.6),B=(1-X.rise)**1.6*.96,H=new Map;for(let W=0;W<T.length;W+=4){let V=H.get(T[W+3]);V===void 0&&H.set(T[W+3],V=vh(sl(T[W+3],A,B))),r(T[W],T[W+1],T[W+2],V)}}else if(X?.eyes){let[T,A]=X.body.at(.05);l(T,A,ea(16757575),(.16+.2*M)*X.fade,20)}if(v.lamps>.05){let[T,A]=Ce(ve.x+.3,0,ve.z+.3);l(T,A,ea(16757594),.52*v.lamps,58)}s.uPdLamps.value=a,e.needsUpdate=!0}}}var rl=()=>new Promise(n=>{let t=!1,e=()=>{t||(t=!0,setTimeout(n))};requestAnimationFrame(e),setTimeout(e,120)}),fd=[],Mh=!1,T3=n=>window.requestIdleCallback?requestIdleCallback(n,{timeout:1500}):setTimeout(n,60);function _h(...n){if(fd.push(...n),Mh)return;Mh=!0;let t=()=>T3(async()=>{let e=fd.shift();if(!e){Mh=!1;return}try{await e()}catch(i){console.info("나중 준비를 건너뛰었어요",i)}setTimeout(t,40)});t()}var W1=()=>fd.length+(Mh?1:0);var K1=n=>parseInt(n.slice(1),16),bn=(n,t,e)=>{let i=s=>Math.round((n>>s&255)*(1-e)+(t>>s&255)*e)<<s;return i(16)|i(8)|i(0)},ar=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Eh=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=u=>u*u*(3-2*u),r=s(n-e),o=s(t-i),a=ar(e,i),l=ar(e+1,i),c=ar(e,i+1),h=ar(e+1,i+1);return a+(l-a)*r+(c-a)*o+(a-l-c+h)*r*o},or=1317936,Sh=16774095,rr=3,q1=1,Th=2,Y1=3,X1=4,Rh={};function R3(n){if(Rh[n.id])return Rh[n.id];if(n.koi){let i=n.koi.finC||16180958,s=n.koi.tex[2354],r=bn(s,or,.72);return Rh[n.id]={line:r,back:s,mid:i,side:16777215,light:16775920,belly:16777215,under:15260888,shine:16777215,mark:s,markD:s,fin:i,finD:bn(i,or,.3),finL:bn(i,16777215,.5)}}let t=Object.fromEntries(Object.entries(n.col).map(([i,s])=>[i,K1(s)])),e=n.id==="moon";return Rh[n.id]={line:e?5926568:bn(t.back,or,.68),back:bn(t.back,or,e?.05:.18),mid:bn(t.back,t.side,.5),side:t.side,light:bn(t.side,Sh,.42),belly:bn(t.belly,Sh,.25),under:bn(t.belly,t.side,.55),shine:bn(t.side,16777215,.8),mark:t.mark,markD:bn(t.mark,or,.3),fin:t.fin,finD:bn(t.fin,or,e?.25:.42),finL:bn(t.fin,Sh,.45),core:t.core,...t.tail===void 0?{}:{tail:t.tail,tailD:bn(t.tail,or,.42),tailL:bn(t.tail,Sh,.45)}}}function C3(n,t,e,i,s,r){switch(n.mark){case"bars":{let o=n.id==="pirami"?8:6;return t>.27&&t<.95&&e>-.75&&e<.35-.3*ar(Math.floor(t*o),5)&&(t*o+e*.12)%1<.42}case"line":return t>.27&&Math.abs(e+.02)<(n.id==="bass"?.1+.16*ar(Math.floor(i/Math.max(3,r*.05)),3):.12);case"spots":case"leopard":return t>.03&&e<.55&&Eh(t*15+5,e*2.7+20)>.56;case"blotch":return t>.22&&e<.35&&Eh(t*11,e*2+7)>.58;case"tail":return t>.48&&Math.abs(e+.02)<.08+.2*(t-.48);case"speck":return t>.08&&e<.35&&ar(Math.floor(i/2),Math.floor(s/2)+7)>.86;case"row":return t>.27&&t<.95&&Math.abs(e)<.24&&t*10%1<.55;case"saddle":return e<.15&&Math.min(Math.abs(t-.4),Math.abs(t-.66),Math.abs(t-.92))<.065;case"block":return t>.14&&t<.97&&(e<-.1||e>.06&&e<.42)&&Math.min(Math.abs(t-.4),Math.abs(t-.67),Math.abs(t-.93))>.03;case"parr":return t>.27&&t<.95&&e>-.42&&e<.36&&t*10%1<.46;case"swiri":return t<.24||e<-.55||e>.14?!1:e<-.28?15895070:e<0?!0:16765500;case"star":return t>.1&&ar(Math.floor(i),Math.floor(s)+31)>.955?16777215:Math.abs(e+.1)<.5&&Eh(t*8+2,e*1.6+9)>.6;case"ridge":return e<-.7;case"cheek":return t>.26&&t<.33&&e>-.35&&e<.2;case"dots":{let o=Math.floor(s/2+40),a=i/4+(o&1)*.5;return t>.25&&e>-.92&&e<.6&&a-Math.floor(a)<.3&&(s/2+40)%1<.55}case"stripes":return t>.25&&t<.98&&e>-.85&&e<.5&&(s+60)%3<1.1;case"rungs":return t>.2&&t<.98&&e>-.95&&e<.75&&i/Math.max(4,r*.062)%1<.48;case"zebra":return e<.86&&((i+s*1.4)/Math.max(5,r*.1)%1+1)%1<.52;case"belts":return t>.06&&t<.17||t>.35&&t<.52||t>.74&&t<.93;case"hood":return t<.235;case"marble":return e<.7&&Math.abs(Eh(t*13+3,e*3.2+5)-.5)<.075;case"koi":return e<.4&&(t<.2?e<.05&&t>.05:t>.34&&t<.56&&e<.25-Math.abs(t-.45)*3||t>.72&&t<.88&&e<.05);default:return!1}}function Q1(n,t,{angle:e=0,flex:i=0,wag:s=0,flip:r=!1,flat:o=null}={}){let a=n.shape,l=R3(n),c=t*(a.eel?.97:.8),h=Math.ceil(t*.72)+4,u=h*2,f=u*rr,p=new Uint8Array(f*f),g=new Float32Array(f*f),y=new Float32Array(f*f);a.eel&&(i=i*1.5);let m=48,d=[];{let lt=0,q=0;for(let Rt=0;Rt<=m;Rt++){let ht=Rt/m,xt=i*(ht-.45)*(.5+ht)+(a.eel?Math.sin(ht*7+s*2)*.42:s*Math.max(0,ht-.55)*1.1);d.push([lt,q,xt]),lt-=Math.cos(xt)*c/m,q-=Math.sin(xt)*c/m}}let w=d[Math.round(m*.45)],x=Math.cos(e),v=Math.sin(e),E=r?-1:1,_=(lt,q,Rt)=>{let ht=Math.min(1,Math.max(0,lt))*m,xt=Math.min(m-1,Math.floor(ht)),_t=ht-xt,Dt=d[xt],dt=d[xt+1],O=Dt[2]+(dt[2]-Dt[2])*_t,P=Math.cos(O),et=Math.sin(O),mt=Dt[0]+(dt[0]-Dt[0])*_t-P*q-et*Rt-w[0],wt=Dt[1]+(dt[1]-Dt[1])*_t-et*q+P*Rt-w[1];return[(mt*x-wt*v)*E+h,mt*v+wt*x+h]},S=(lt,q,Rt,ht,xt,_t,Dt)=>{let[dt,O]=_(q,ht,xt),P=Math.floor(dt*rr),et=Math.floor(O*rr);if(P>=0&&et>=0&&P<f&&et<f){let mt=et*f+P;p[mt]=lt,g[mt]=_t,y[mt]=Dt}},I=lt=>$h(a.top,lt)*t,M=lt=>$h(a.bot,lt)*t,b=.6/rr;if(a.tail!=="none"){let lt=t*({veil:.28,fan:.3}[a.tail]||.21),q=(I(1)+M(1))/2,Rt=t*{fork:.15,soft:.13,round:.105,veil:.18,fan:.19,sword:.12}[a.tail],ht=(M(1)-I(1))/2;for(let xt=-1;xt<=1;xt+=b/Rt){let _t=lt*{fork:.42+.58*Math.abs(xt)**1.2,soft:.8+.2*xt*xt,round:1-.28*xt*xt,veil:.5+.5*Math.abs(xt),fan:1-.14*xt*xt,sword:.8}[a.tail];for(let Dt=-1;Dt<=_t;Dt+=b){let dt=Math.max(0,Dt/_t);S(Y1,1,0,Dt,ht+xt*(q+(Rt-q)*dt**.8)+s*Dt*.25,xt,dt)}}if(a.tail==="sword")for(let xt=0;xt<=t*.3;xt+=b)for(let _t=-.95+xt/t;_t<=.95-xt/t;_t+=b)S(Th,1,0,lt*.4+xt,ht+Rt*.86+xt*(.12+s*.25)+_t,.6,.3)}if(a.fins.forEach(([lt,q,Rt,ht,xt,_t,Dt,dt],O)=>{let P=(Rt-q)*c,et=Math.max(3,Math.round(P/3));for(let mt=0;mt<=P;mt+=b){let wt=mt/P,pt=q+(Rt-q)*wt,nt=wt<.5?wt*2:wt*2-1,it=nt*nt*(3-2*nt),At=Math.max(a.eel?1:1.6,(wt<.5?ht+(xt-ht)*it:xt+(_t-xt)*it)*t*1.12);dt&&(At*=wt*et%1<.5?1:.78);for(let kt=-1.5;kt<=At;kt+=b){let bt=Math.max(0,kt/At);S(Th,pt,0,Dt*t*bt*(.6+bt*.6),lt<0?-I(pt)-kt:M(pt)+kt,wt*et+O*10,bt)}}}),a.adipose)for(let lt=0;lt<t*.035;lt+=b)for(let q=-1;q<t*.03;q+=b)S(Th,.8+lt/c,0,q*.7,-I(.8)-q,.2,.5);for(let lt=0;lt<=c;lt+=b){let q=lt/c,Rt=I(q),ht=M(q);for(let xt=-Rt;xt<=ht;xt+=b)S(q1,q,0,0,xt,q,xt<0?xt/Rt:xt/ht)}{let lt=a.eel?.14:.3,q=t*(a.eel?.03:.115),Rt=M(lt)*.35;for(let ht=.1;ht<.85;ht+=b/q)for(let xt=0;xt<q*(1-(ht-.1)*.35);xt+=b)S(X1,lt,0,Math.cos(ht)*xt,Rt+Math.sin(ht)*xt,ht,xt/q)}let D=new Uint8Array(u*u),N=new Float32Array(u*u),j=new Float32Array(u*u),L=new Int32Array(u*u).fill(-1);for(let lt=0;lt<u;lt++)for(let q=0;q<u;q++){let Rt=[0,0,0,0,0],ht=[0,0,0,0,0],xt=[0,0,0,0,0];for(let dt=0;dt<rr;dt++)for(let O=0;O<rr;O++){let P=(lt*rr+dt)*f+q*rr+O,et=p[P];Rt[et]++,ht[et]+=g[P],xt[et]+=y[P]}if(Rt[0]>5)continue;let _t=q1;for(let dt=2;dt<5;dt++)Rt[dt]>Rt[_t]&&(_t=dt);let Dt=lt*u+q;D[Dt]=_t,N[Dt]=ht[_t]/Rt[_t],j[Dt]=xt[_t]/Rt[_t]}let X=.235,F=Math.max(3,Math.round(t*.042));for(let lt=0;lt<u*u;lt++){let q=D[lt],Rt=N[lt],ht=j[lt];if(q)if(q===Y1)L[lt]=ht<.1?l.mid:l.core&&Math.abs(Rt)<.42?l.core:ht>.86?l.tailL??l.finL:Math.floor((Rt+1)*Math.max(3,t*.045))%2?l.tailD??l.finD:l.tail??l.fin;else if(q===Th)L[lt]=ht>.8?l.finL:Rt%1<.45?l.finD:l.fin;else if(q===X1)L[lt]=ht>.8?l.finL:Rt>.62?l.finD:l.fin;else{let xt=Rt*c,_t=ht*(ht<0?I(Rt):M(Rt)),Dt=Math.floor(xt/2)&1?.05:-.05,dt=ht<-.52+Dt?l.back:ht<-.14+Dt?l.mid:ht<.34+Dt?l.side:ht<.84?l.belly:l.under,O=n.koi?!1:C3(n,Rt,ht,xt,_t,t);if(n.koi){let P=n.koi,et=P.tex[Math.min(48,Math.round((ht+1)/2*24+24))*96+Math.min(95,Math.floor(Rt*96))];dt=ht<-.55+Dt?bn(et,or,.22):ht>.62+Dt?bn(et,16777215,P.dark?.12:.3):ht>-.42&&ht<-.2?bn(et,16777215,P.metal?.6:.22):et,O=!0}else O&&(dt=O!==!0?O:ht<-.45?l.markD:l.mark);if(n.mark==="trout"&&(Math.abs(ht-.06)<.17&&Rt>.12?dt=l.mark:ht<0&&Rt>.05&&t>40&&Math.floor(xt)%5===(Math.floor(_t/2)&1?1:3)&&Math.floor(_t)%3===0&&(dt=l.line)),!O&&t>60&&a.scale>.018&&Rt>X+.06&&Rt<.94&&ht>-.8&&ht<.62){let P=Math.floor(_t/F+50),et=((xt+(P&1)*F*.5)%F+F)%F,mt=(_t%F+F)%F;et<1.05&&mt<F*.62&&(dt=ht<-.5?l.line:ht<-.1?l.back:ht<.34?l.mid:l.under)}ht>-.5&&ht<-.5+Math.max(.12,2.1/I(Rt))&&Rt>.3&&Rt<.76&&Math.floor(xt/Math.max(2,t*.035))%4!==3&&(dt=O?l.light:t>60?l.shine:l.light),Rt<X&&ht<.3&&ht>-.2&&!O&&(dt=Rt<.09?l.side:l.light),!a.eel&&Math.abs(xt-(X+.025*(1-ht*ht))*c)<.62&&ht>-.6&&ht<.75&&(dt=l.back),L[lt]=dt}}let T=[];for(let lt=1;lt<u-1;lt++)for(let q=1;q<u-1;q++){let Rt=lt*u+q;D[Rt]||(D[Rt-1]||D[Rt+1]||D[Rt-u]||D[Rt+u])&&T.push(Rt)}for(let lt of T)L[lt]=l.line;let A=(lt,q,Rt)=>{lt=Math.floor(lt),q=Math.floor(q),lt>=0&&q>=0&&lt<u&&q<u&&(L[q*u+lt]=Rt)},B=a.whisker===3,H=a.eel?.05:B?.1:.125,[W,V]=_(H,0,-I(H)*(B?.45:.22)),K=a.eel||B?t>70?1:0:t>84?2:t>40?1:0;if(K===2){for(let lt=-2;lt<=2;lt++)for(let q=-2;q<=2;q++)Math.abs(q)+Math.abs(lt)<4&&A(W+q,V+lt,Math.abs(q)===2||Math.abs(lt)===2?l.line:15781730);for(let[lt,q]of[[0,0],[1,0],[0,1],[1,1]])A(W+lt,V+q,790296);A(W,V,16777215)}else if(K===1){for(let lt=-1;lt<=1;lt++)for(let q=-1;q<=1;q++)A(W+q,V+lt,q&&lt?15256946:790296);A(W,V-1,16777215)}else A(W,V,790296),A(W,V-1,16777215);let J=t*(a.mouth?.095:.04);if(t>30)for(let lt=0;lt<J;lt+=.5){let[q,Rt]=_(lt/c,0,t*.008+lt*(a.mouth?.32:.12));A(q,Rt,l.line)}if(a.whisker)for(let[lt,q,Rt]of B?[[.7,-.55,.13],[.35,1,.12],[-.2,1,.08]]:[[.25,1,.045],[-.3,1,.035]])for(let ht=0;ht<t*Rt;ht+=.5){let[xt,_t]=_(.02,-lt*ht,M(.02)+q*ht*(1-ht/(t*Rt)*.4));A(xt,_t,l.line)}let k=document.createElement("canvas"),G=k.getContext("2d"),Q=u,$=0,ot=u,yt=0;for(let lt=0;lt<u;lt++)for(let q=0;q<u;q++)L[lt*u+q]>=0&&(Q=Math.min(Q,q),$=Math.max($,q),ot=Math.min(ot,lt),yt=Math.max(yt,lt));k.width=$-Q+1,k.height=yt-ot+1;let Mt=G.createImageData(k.width,k.height),Ct=o&&K1(o);for(let lt=ot;lt<=yt;lt++)for(let q=Q;q<=$;q++){let Rt=L[lt*u+q];if(Rt>=0){let ht=Ct||Rt;Mt.data.set([ht>>16&255,ht>>8&255,ht&255,255],((lt-ot)*k.width+q-Q)*4)}}return G.putImageData(Mt,0,0),k.cx=h-Q,k.cy=h-ot,k}var qt=(n,t)=>n+Math.random()*(t-n),J1=["#ffffff","#e4f8f8","#b9e6ea","#8ccbd6","#69abc0"],Z1=["#d98f3a","#c4632f","#e0b04a","#a8502e"],I3=["#ffffff","#fff0a8","#ffd45e","#f5a93c"];function j1(n,t){let e=[],i=[],s=[],r=[],o=[],a=Z1,l=null,c=0,h=p=>{e.length<2600&&e.push(p)},u=(p,g,y,m,d,w,x=!0)=>h({k:0,x:p,y:g,vx:y,vy:m,floor:d,c:w,foam:x,t:0,life:3});for(let p=0;p<26;p++)i.push({x:qt(0,n),y:qt(100,t),p:qt(0,6),v:qt(5,11),c:Z1[p%4],land:qt(190,t)});for(let p=0;p<70;p++)s.push({x:qt(0,n),y:qt(110,t-10),p:qt(0,6),s:qt(.4,1.3)});function f(p,g,y){let m=Math.max(0,1-g.cur.rain*.9-g.cur.snow*.8),d=m*(.22+.78*g.daylight)*(6+20*Math.min(1.4,Math.max(0,y-.27)/.38));for(c+=d*p;c>=1;c--){if(o.length>=260)continue;let[w,x,v]=Math.random()<.22?[-20,qt(110,280),14]:l.crowns[Math.floor(qt(0,l.crowns.length))],E=qt(0,6.283),_=Math.sqrt(Math.random()),S=x+Math.sin(E)*v*_*.7;o.push({x:w+Math.cos(E)*v*_,y:S,p:qt(0,6),w:qt(0,6),s:qt(10,22),v:qt(6,11)*(.8+S/600),c:a[Math.floor(qt(0,a.length))],big:S+qt(-60,60)>180,land:S+qt(40,135),on:0,t:0,life:30})}for(let w=o.length-1;w>=0;w--){let x=o[w];if(x.t+=p,x.p+=p,x.on===1){let v=l.lip(x.x),E=v===null?999:v-x.y,_=E<120?90/(E+14):0;x.x+=(1.1+Math.sin(x.p*.7+x.w)*.8+_*.25)*p,x.y+=(Math.cos(x.p*.9+x.w)*.35+_)*p,_&&(x.life=Math.max(x.life,x.t+2)),E<.5&&Object.assign(x,{on:2,v:16,land:v+qt(30,44),t:1,life:9})}else if(x.on===2)x.v+=105*p,x.y+=x.v*p,x.y>x.land&&(x.t=x.life);else if(x.x+=(x.s*(.3+y*1.5)+Math.sin(x.p*1.9+x.w)*7)*p,x.y+=x.v*(.8+.55*Math.sin(x.p*1.3+x.w*2))*p,x.y>x.land){let v=l.under(x.x,x.y);v===1?Object.assign(x,{on:1,t:.4,life:qt(6,16)}):v===0?x.life=Math.min(x.life,x.t+.5):x.land+=20}(x.t>=x.life||x.x>n+5||x.y>t+3)&&(o[w]=o[o.length-1],o.pop())}}return{list:e,petals:o,season(p,g=null){a=p,l=g,o.length=0,i.forEach((y,m)=>{y.c=a[m%a.length]})},gust(p,g){for(let y=p*120*g;y>0;y--)Math.random()<y&&r.push({x:qt(-60,n*.75),y:qt(-20,t*.45),p:qt(0,6),v:qt(16,40),s:qt(46,118),c:a[Math.floor(qt(0,a.length))],big:Math.random()<.45,land:qt(170,t+10)})},splash(p,g,y=.6){let m=Math.round(35+y*130);for(let d=0;d<m;d++){let w=qt(0,Math.PI*2),x=d<m*.65,v=x?qt(14,34)*(.5+y):qt(0,12),E=(x?qt(22,62):qt(50,112))*(.45+y*.65);u(p+Math.cos(w)*3*y,g+Math.sin(w)*1.3,Math.cos(w)*v,-E,g+Math.sin(w)*v*.16+qt(-1,2),J1[Math.floor(Math.random()**1.4*5)])}for(let d=0;d<26*y+8;d++){let w=qt(0,6.283),x=qt(3,12)*(.5+y);h({k:1,x:p+Math.cos(w)*x,y:g+Math.sin(w)*x*.38,vx:Math.cos(w)*9,vy:Math.sin(w)*3-2,c:d%3?"#d9f0f0":"#ffffff",t:-qt(0,.12),life:qt(.5,1.3)})}},drip(p,g,y,m,d,w=1){for(let x=0;x<w;x++)u(p+qt(-2,2),g+qt(-2,2),y+qt(-13,13),m+qt(-14,8),d+qt(-2,3),J1[Math.floor(qt(0,4))])},bubbles(p,g,y=4){for(let m=0;m<y;m++)h({k:1,x:p+qt(-5,5),y:g+qt(-2,2),vx:qt(-1,1),vy:qt(-2,0),c:"#e4f8f8",t:-qt(0,.3),life:qt(.3,.8)})},glitter(p,g,y=60){for(let m=0;m<y;m++){let d=qt(0,6.283),w=qt(8,62);h({k:2,x:p,y:g,vx:Math.cos(d)*w,vy:Math.sin(d)*w-22,c:I3[Math.floor(qt(0,4))],t:-qt(0,.25),life:qt(.6,1.7),big:Math.random()<.14})}},update(p,g,y){for(let m=e.length-1;m>=0;m--){let d=e[m];(d.t+=p)<0||(d.x+=d.vx*p,d.y+=d.vy*p,d.k===0?(d.vy+=165*p,d.vy>0&&d.y>=d.floor&&(d.foam&&Math.random()<.4?Object.assign(d,{k:1,y:d.floor,vx:0,vy:0,c:"#cfeaec",t:0,life:qt(.15,.5)}):d.t=d.life)):d.k===1?(d.vx*=1-p*2.5,d.vy*=1-p*2.5):(d.vx*=1-p*1.8,d.vy=d.vy*(1-p*1.8)+16*p),d.t>=d.life&&(e[m]=e[e.length-1],e.pop()))}if(l)f(p,g,y);else for(let m of i)m.p+=p,m.x+=(4+y*22+Math.sin(m.p*1.7)*9)*p,m.y+=m.v*p*(.6+.4*Math.sin(m.p*2.3)),(m.y>m.land||m.x>n+4)&&(m.x=Math.random()<.6?qt(-10,n*.8):qt(n*.85,n),m.y=qt(105,175),m.land=qt(200,t-20));for(let m=r.length-1;m>=0;m--){let d=r[m];d.p+=p*3,d.x+=d.s*(.75+.45*Math.sin(d.p*.9))*p,d.y+=(d.v+Math.sin(d.p*1.7)*30)*p,(d.x>n+6||d.y>d.land)&&(r[m]=r[r.length-1],r.pop())}for(let m of s)m.p+=p*m.s,m.x=(m.x+(1.5+y*6)*p+n)%n,m.y+=Math.sin(m.p)*3*p},draw(p,g){let y=g.daylight,m=.4+.6*y,d=Math.max(0,1-g.cur.rain*2-g.cur.snow*2),w=(x,v,E,_)=>{_<=.02||(p.globalAlpha=Math.min(1,_),p.fillStyle=E,p.fillRect(Math.round(x),Math.round(v),1,1))};for(let x of s)w(x.x,x.y,"#fff2c4",d*y*.55*Math.max(0,Math.sin(x.p*1.3))**2);if(!l)for(let x of i)w(x.x,x.y,x.c,m),Math.sin(x.p*5)>0&&w(x.x+1,x.y,x.c,m*.8);for(let x of o){let v=x.on===1?.6:Math.sin(x.p*2.3+x.w),E=m*Math.min(1,x.t*3,x.life-x.t);w(x.x,x.y,x.c,E),v>-.35&&w(x.x+1,x.y,x.c,E*.95),x.big&&x.on!==1&&(v>-.1&&w(x.x+(v>.6?1:0),x.y+1,x.c,E*.85),v>.55&&w(x.x+2,x.y,x.c,E*.8)),x.on===1&&w(x.x,x.y+1,"#1d5a66",E*.35)}for(let x of r){let v=Math.sin(x.p*2.6);w(x.x,x.y,x.c,m),v>-.5&&w(x.x+1,x.y,x.c,m),x.big&&v>-.1&&(w(x.x,x.y+1,x.c,m*.85),w(x.x+1,x.y+1,x.c,m*.7),v>.5&&w(x.x+2,x.y,x.c,m*.8))}for(let x of e){if(x.t<0)continue;let v=x.t/x.life;if(x.k===0)w(x.x,x.y,x.c,m),Math.abs(x.vy)>55&&w(x.x-x.vx*.012,x.y-Math.sign(x.vy),x.c,m*.45);else if(x.k===1)w(x.x,x.y,x.c,m*.85*(1-v));else{let E=Math.sin(x.t*17+x.x)>-.45?1-v*v:.15;if(w(x.x,x.y,x.c,E),x.big&&v<.7)for(let[_,S]of[[1,0],[-1,0],[0,1],[0,-1]])w(x.x+_,x.y+S,"#ffd45e",E*.7)}}p.globalAlpha=1}}}var k3={},ol=(n,t)=>k3[n]||=(()=>{let e=Object.assign(new Image,{src:"data:image/png;base64,"+t});return e.decode().then(()=>e)})(),Yr=(n,t)=>{let e=document.createElement("canvas");return e.width=n,e.height=t,e},pi=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function na(n,t,e=!0){let i=Yr(30,30),s=i.getContext("2d");return ol(n+t,pu[n][t]).then(r=>{s.drawImage(r,0,0),e||(s.globalCompositeOperation="source-in",s.fillStyle="#a58e68",s.fillRect(0,0,30,30))}),i}function Ch(n,t=6,e="card"){let[i,s,r]=oo[n][e],o=Yr(i,s),a=o.getContext("2d",{willReadFrequently:!0});return ol(n+e,r).then(l=>{if(a.drawImage(l,0,0),t>=6)return;let c=a.getImageData(0,0,i,s),h=c.data;for(let u=0;u<s;u++)for(let f=0;f<i;f++){let p=(u*i+f)*4;h[p+3]&&f/i*6+(pi(f>>1,u>>1)-.5)*.9>t-(t?0:1)&&(h[p]=34,h[p+1]=30,h[p+2]=40,h[p+3]=255)}a.putImageData(c,0,0)}),o}var P3={};function dd(n,t){if(!oo[n])return null;let e=P3[n]||=oo[n].leap.map(([i,s,r,o,a],l)=>{let c={im:null,x:r,y:o,w:i,h:s,tail:i/2};return ol(n+"leap"+l,a).then(h=>{let u=Yr(i,s),f=u.getContext("2d",{willReadFrequently:!0});f.drawImage(h,0,0);let p=f.getImageData(0,14,i,1).data,g=0,y=0;for(let m=0;m<i;m++)p[m*4+3]&&(g++,y+=m);g&&(c.tail=y/g),c.im=h}),c});return e[t].im?e[t]:null}var pd=7;function D3(n,t,e){for(let i=0;i<15;i++)for(let s=0;s<15;s++)!((s%14===0||i%14===0)&&pi(s+3,i)>.8)&&pi(s,i+9)>.06&&(n.fillStyle=pi(s,i)>.75?"#c9412c":"#b32f22",n.fillRect(t+s,e+i,1,1));n.fillStyle="#f0e2c2";for(let[i,s,r,o]of[[5,7,5,4],[4,9,7,2],[6,6,3,1],[3,5,2,3],[5,3,2,3],[8,3,2,3],[10,5,2,3]])n.fillRect(t+i,e+s,r,o)}function $1(n){let[t,e,i]=oo[n].small,s=Yr(62,44),r=s.getContext("2d");for(let o=0;o<44;o++)for(let a=0;a<62;a++)r.fillStyle=pi(a>>1,o)>.8?"#e4d6b2":"#f0e6ca",r.fillRect(a,o,1,1);return ol(n+"small",i).then(o=>{let a=Yr(t,e),l=a.getContext("2d",{willReadFrequently:!0});l.drawImage(o,0,0);let c=l.getImageData(0,0,t,e).data,h=Math.round((56-t)/2),u=Math.round((44-e)/2);for(let f=0;f<t*e;f++)if(c[f*4+3]){let p=c[f*4]*.3+c[f*4+1]*.59+c[f*4+2]*.11,g=p+(pi(f%t,f/t|0)-.5)*46;r.fillStyle=g<70?"#23252f":g<115?"#4a4c55":g<165?"#7f7c76":"#b9b09b",r.fillRect(h+f%t,u+(f/t|0),1,1)}r.fillStyle="#b32f22",r.fillRect(53,32,6,6),r.fillStyle="#f0e2c2",r.fillRect(55,34,2,2)}),s}function md(n,t){let e=Yr(216,116),i=e.getContext("2d");for(let u=0;u<116;u++)for(let f=0;f<216;f++){let p=pi(f>>1,u)*.5+pi(f*.3,u*2.1)*.5;i.fillStyle=p>.86?"#e2d3ae":p>.7?"#ebdfbf":"#f0e6ca",i.fillRect(f,u,1,1)}for(let u=0;u<46;u++){let f=pi(u,1)*3.2,p=pi(u,2)*216,g=pi(u,3)*116,y=5+pi(u,4)*13;i.fillStyle=u%3?"#d9c79c":"#faf3de";for(let m=0;m<y;m++)i.fillRect(Math.round(p+Math.cos(f+m*.04)*m),Math.round(g+Math.sin(f+m*.04)*m),1,1)}let[s,r,o]=mu[n.id],a=8,l=Math.round(64-r/2)-(n.id==="mir"?4:2),c=["","#cdc3ab","#aaa392","#87837a","#656464","#464852","#2d303b","#191b25"];ol(n.id+"ink",o).then(u=>{let f=Yr(s,r),p=f.getContext("2d",{willReadFrequently:!0});p.drawImage(u,0,0);let g=p.getImageData(0,0,s,r).data;for(let y=0;y<r;y++)for(let m=0;m<s;m++){let d=Math.round(g[(y*s+m)*4]/36);if(!d)continue;let w=pi(m*1.7,y*.9);w>.9?d-=2:w<.07&&(d+=1),d>0&&(i.fillStyle=c[Math.min(7,d)],i.fillRect(a+m,l+y,1,1))}});let h=()=>{i.fillStyle="#23252f",i.textBaseline="top",i.font="22px 'Galmuri11'",[...n.name].forEach((y,m)=>i.fillText(y,186,8+m*23));let u=new Date(t.day||Date.now()),f=8+n.name.length*23+3;i.font="11px 'Galmuri11'";let p=`${t.best.toFixed(1)}cm`,g=`${u.getFullYear()}.${u.getMonth()+1}.${u.getDate()}`;i.fillText(g,8,100),i.fillText(p,8+i.measureText(g).width+9,100),D3(i,189,Math.min(97,f))};return document.fonts?.load?document.fonts.load("22px 'Galmuri11'").then(h,h):h(),e}var lr={every:480,room:30},L3=[["day",8.5],["night",9],["dawn",3.5],["dusk",3]],U3=[["clear",46],["cloudy",18],["rain",18],["snow",9],["fog",9]],tx=n=>{let t=Math.random()*n.reduce((e,i)=>e+i[1],0);for(let[e,i]of n)if((t-=i)<=0)return e;return n[0][0]};function kh(n,t,e){if(!(t>0)||n.basket.length>=lr.room)return n.wait=0,0;n.wait=(n.wait||0)+Math.min(t,lr.every*lr.room)/lr.every;let i=0;for(;n.wait>=1;){if(n.wait-=1,n.basket.length>=lr.room){n.wait=0;break}let s=null;for(let r=0;r<20&&(!s||s.hidden);r++)s=Dl(tx(L3),tx(U3),e);s.hidden||(n.basket.push([s.id,Math.round((s.size[0]+(s.size[1]-s.size[0])*ma())*100)/100]),i++)}return i}function ex(n){let t={log:JSON.parse(JSON.stringify(n.log)),coins:0},e=new Map,i=0,s=0;for(let[o,a]of n.basket){let l=co(t,Oe[o],a),c=e.get(o)||{sp:Oe[o],n:0,crown:"",isNew:!1};c.n++,l.crown&&i++,l.isNew&&(c.isNew=!0,s++),["","mini","silver","gold"].indexOf(l.crown)>["","mini","silver","gold"].indexOf(c.crown)&&(c.crown=l.crown),e.set(o,c)}let r=o=>(o.isNew?100:0)+{"":0,mini:20,silver:30,gold:40}[o.crown]+o.sp.star*3+o.n*.1;return{total:n.basket.length,coins:t.coins,crowns:i,fresh:s,list:[...e.values()].sort((o,a)=>r(a)-r(o))}}function nx(n){for(let[t,e]of n.basket)co(n,Oe[t],e);n.basket=[]}var ix="cat-fishing.photo.",Ih={};function ia(n){if(Ih[n]!==void 0)return Ih[n];let t=null;try{t=localStorage.getItem(ix+n)}catch{}return Ih[n]=typeof t=="string"&&t.startsWith("data:image/png")?t:null}function sx(n,t){Ih[n]=t;try{localStorage.setItem(ix+n,t)}catch{}}function rx(n,t,e,i){let s=n.sights[t];return n.sights[t]={n:(s?.n||0)+1,t:s?.t||Date.now(),p:s?.p||e,h:s?.h||i},!s}function ox(n){let t=Math.round(n/60),e=Math.floor(t/60),i=Math.floor(e/24);return i?`${i}일 ${e%24}시간`:e?t%60?`${e}시간 ${t%60}분`:`${e}시간`:`${Math.max(1,t)}분`}var N3={y:"#ffd45e",o:"#f08a3c",p:"#ef8f8a",w:"#fbf4e2",g:"#aebccb",b:"#7fc0ea",d:"#5b6d80",r:"#e2674a",m:"#f3e6a8",k:"#33262b",n:"#8fd18a",s:"#d9e0ea",c:"#a9743f",v:"#7f9a58",t:"#d9a866"},gd={dawn:[".....w.....","....www....","...w.w.w...",".....w.....","...........","....ppp....","..ppyyypp..",".ppyyyyypp.",".pyyyyyyyp.","ddddddddddd","..........."],day:[".....y.....",".y...y...y.","..y.....y..","....yyy....","...yyyyy...","yy.yyyyy.yy","...yyyyy...","....yyy....","..y.....y..",".y...y...y.",".....y....."],dusk:["...........",".....o.....","...o.o.o...","....ooo....",".....o.....","...........","....rrr....","..rroooRr..",".rroooooor.","ddddddddddd","..........."],night:["...........","....mmm..w.","..mmm......","..mm.......",".mmm....w..",".mmm.......",".mmmm......","..mmmm..mm.","...mmmmmm..",".....mmm...","..........."],clear:["...........","...y...y...","....yyy....",".y.yyyyy.y.","...yyyyy...","...yyyyy...",".y.yyyyy.y.","....yyy....","...y...y...","...........","..........."],cloudy:["...........","...........","....www....","...wwwww...",".wwwwwwwww.","wwwwwwwwwww","wwwwwwwwwww",".ggggggggg.","...........","...........","..........."],rain:["....www....","..wwwwwww..",".wwwwwwwww.",".wwwwwwwww.","..ggggggg..","...........","..b..b..b..","..b..b..b..","...........",".b..b..b...",".b..b..b..."],snow:["....www....","..wwwwwww..",".wwwwwwwww.",".wwwwwwwww.","..ggggggg..","...........",".w...w...w.","...........","...w...w...","...........",".w...w...w."],fog:["...........","..wwwwwww..","...........","wwwwwwww...","...........","..ggggggggg","...........",".wwwwwww...","...........","...gggggg..","..........."],book:["...........",".rrrr.rrrr.","rwwwwrwwwwr","rwggwrwggwr","rwwwwrwwwwr","rwggwrwggwr","rwwwwrwwwwr","rwggwrwwwwr","rwwwwrwwwwr",".rrrrrrrrr.","..........."],auto:["......wwwww",".........w.","........w..",".......w...",".wwww.wwwww","....w......","...w.......","..w........",".wwww......","...........","..........."],sound:["...........","....w...w..","...ww....w.",".wwww..w.w.",".wwww...ww.",".wwww...ww.",".wwww..w.w.","...ww....w.","....w...w..","...........","..........."],mute:["...........","....w......","...ww......",".wwww.r...r",".wwww..r.r.",".wwww...r..",".wwww..r.r.","...ww.r...r","....w......","...........","..........."],music:["...........","...wwwwwww.","...wwwwwww.","...w.....w.","...w.....w.","...w.....w.","...w.....w.",".www...www.","wwww..wwww.",".ww....ww..","..........."],nomusic:["....w......","....ww.....","....w.r...r","....w..r.r.","....w...r..","....w..r.r.","..www.r...r",".wwww......","..ww.......","...........","..........."],tint:["...........","...wwwww...","..wwww..w..",".wwwww...w.",".wwwww...w.",".wwwww...w.",".wwwww...w.",".wwwww...w.","..wwww..w..","...wwwww...","..........."],shop:["...........",".rrwwrrwwr.",".rrwwrrwwr.","rrrwwrrwwrr",".r.ww.rr.r.",".ccccccccc.",".cwwwcbbbc.",".cwwwcbbbc.",".cwcwcbbbc.",".cwwwcccccc","..........."],home:["...wwwww...","..w.....w..",".w.......w.","wbbbbbbbbbw","wbbbbbbbbbw","wboobbobbbw","wbooooobbbw","wboobbobbbw",".wbbbbbbbw.","..wmmmmmw..","...wwwww..."],trip:[".....c.....",".wwwwwwww..",".wggggggww.",".wwwwwwww..",".....c.....","..nnnnnnnn.",".nnggggggn.","..nnnnnnnn.",".....c.....",".....c.....","....ccc...."],coin:["...ooooo...","..oyyyyyo..",".oymmyyyyo.","oymmyyyoyyo","oymyyoooyyo","oymyoooooyo","oyyyyoooyyo","oyyyyyoyyyo",".oyyyyyyyo.","..oyyyyyo..","...ooooo..."],basket:["...........","...ccccc...","..c..s..c..","..c.sss.c..","ccccccccccc",".tctctctct.",".ctctctctc.",".tctctctct.","..tctctct..","..ccccccc..","..........."],gold:[".kk....k....kk.","kyyk..kyk..kyyk","kyyk..kyk..kyyk",".kyykkyyykkyyk.",".kyyyyyyyyyyyk.",".kymyyyyyyyyyk.",".kyyyyyryyyyyk.",".kybyyrrryybyk.",".kyyyyyryyyyyk.",".koooooooooook.",".kkkkkkkkkkkkk."],silver:[".kk....k....kk.","kssk..ksk..kssk","kssk..ksk..kssk",".ksskkssskkssk.",".ksssssssssssk.",".kswsssssssssk.",".ksssssbsssssk.",".ksbssbbbssbsk.",".ksssssbsssssk.",".kgggggggggggk.",".kkkkkkkkkkkkk."],mini:[".k..k..k.","kykkykkyk","kyyyyyyyk","kymyryyyk","koooooook",".kkkkkkk."],lake:["...........","..v...vv...",".vvv.vvvv..","vvvvvvvvvvv","bbbbbbbbbbb","bwwbbbbwwbb","bbbbbbbbbbb","bbbbwwwbbbb","bbbbbbbbbbb","...........","..........."],valley:["...........","vvvvwwwvvvv","ddddwbwdddd","dgddwwwddgd","ddddwbwdddd","ddgdwwwdddd","ddddwbwdgdd",".bwwwwwwwb.","bbbbbbbbbbb","..bbbbbbb..","..........."],float:["wwwwwwwww..","wggggggggw.","w.......w..","w.......w..","w...ooooooo","w...obbbbbo","w...obbbbbo","w...ovvvvvo","wwwwobbbbbo","....ooooooo","..........."],grow:["...........",".wwww.wwww.",".w.......w.",".w.......w.",".w.......w.","...........",".w.......w.",".w.......w.",".w.......w.",".wwww.wwww.","..........."],tools:["......ss...",".....ss....",".....ss..s.",".....sssss.","....sssss..","...sss.....","..sss......",".sss.......",".s.s.......",".sss.......","..........."],size:["...........","wwwwwwwww..","w.......w..","w.......w..","w.......w..","w...ooooo..","w...o...o..","w...o...o..","wwwwooooo..","...........","..........."],hide:["...........","...........","...........","...........","...........","...........","...........","...........",".wwwwwwwww.",".wwwwwwwww.","..........."],close:["...........",".ww.....ww.",".www...www.","..www.www..","...wwwww...","....www....","...wwwww...","..www.www..",".www...www.",".ww.....ww.","..........."]};function Hi(n){let t=document.createElement("canvas"),e=t.getContext("2d");return t.width=gd[n][0].length,t.height=gd[n].length,gd[n].forEach((i,s)=>[...i].forEach((r,o)=>{let a=N3[r.toLowerCase()];a&&r!=="."&&(e.fillStyle=a,e.fillRect(o,s,1,1))})),t}var rt=(n,t,...e)=>{let i=document.createElement(n);return t&&(i.className=t),i.append(...e),i},B3={};function cr(n,t,e=null){let i=document.createElement("canvas"),s=i.getContext("2d"),r=B3[n+t]||=Object.assign(new Image,{src:"data:image/png;base64,"+Vl[n][t][2]});[i.width,i.height]=Vl[n][t];let o=()=>{for(let a=0;a<(e?6:1);a++)s.drawImage(r,0,0);e&&(s.globalCompositeOperation="source-in",s.fillStyle=e,s.fillRect(0,0,i.width,i.height))};return r.complete&&r.naturalWidth?o():r.addEventListener("load",o,{once:!0}),i}function be(n,t,e){let i=Math.max(1,Math.floor(Math.min(t/n.width,e/n.height)));return n.style.width=`calc(var(--s) * ${n.width*i})`,n.style.height=`calc(var(--s) * ${n.height*i})`,n}var yd={};function Ph(n,[t,e,i],s=null){let r=document.createElement("canvas"),o=r.getContext("2d");r.width=t,r.height=e;let a=yd[n]||=Object.assign(new Image,{src:"data:image/png;base64,"+i}),l=()=>{o.drawImage(a,0,0),s&&o.drawImage(Ph(...s),0,0)};return a.complete&&a.naturalWidth?l():a.addEventListener("load",l,{once:!0}),r}function O3(n,t,e){let[i,s,r]=Ar[n],o=document.createElement("canvas"),a=yd["photo"+n]||=Object.assign(new Image,{src:"data:image/png;base64,"+r}),l=()=>o.getContext("2d").drawImage(a,t-i>>1,e-s>>1);return o.width=t,o.height=e,a.complete&&a.naturalWidth?l():a.addEventListener("load",l,{once:!0}),o}function ax(n,t=!1,e="calico"){return n.tab==="go"?t?Ph("photo"+n.id,Ar[n.id]):Ph("go"+n.id,Gl["go_"+n.id]):n.tab==="cat"?F3(n.id,t,e):Ph(n.tab+n.id,Gl[`${n.tab}_${n.id}`])}function lx(n,t,e){let i=document.createElement("canvas"),s=e.map(([o])=>yd[o]||=Object.assign(new Image,{src:"data:image/png;base64,"+o})),r=()=>s.forEach((o,a)=>i.getContext("2d").drawImage(o,e[a][1],e[a][2]));return i.width=n,i.height=t,s.every(o=>o.complete&&o.naturalWidth)?r():Promise.all(s.map(o=>o.decode())).then(r),i}function F3(n,t,e){let i=$a.dockSit,[s,r]=t?[22-i.foot[0],26-i.foot[1]]:[0,0],o=[[(i[n==="scarf"?e:n]||i.calico)[0],s,r]];return n==="scarf"&&o.push([i.scarf,s,r]),t?lx(Ar.dock[0],Ar.dock[1],[[Ar.dock[2],0,0],...o]):lx(...i.size,o)}var cx=[["dawn","새벽"],["day","낮"],["dusk","노을"],["night","밤"]],hx=[["clear","맑음"],["cloudy","흐림"],["rain","비"],["snow","눈"],["fog","안개"]],fx={gold:"금왕관",silver:"은왕관",mini:"꼬마 금왕관"},Xr=(n,t="")=>{let e=Hi(n);return e.className="crown "+t,e.title=fx[n],e},ux=(n,t)=>[t?{gold:"gold",silver:"silver"}[ga(n,t.best)]:"",t&&ga(n,t.min??n.size[1])==="mini"?"mini":""];function xd(n,t,e,i=!1){let s=document.createElement("canvas"),r=new Image;return r.onload=()=>{let o=i?Math.min(t,r.width):r.width,a=i?Math.min(e,r.height):r.height;s.width=o,s.height=a,s.getContext("2d").drawImage(r,Math.round((r.width-o)/2),Math.round((r.height-a)/2),o,a,0,0,o,a),be(s,t,e)},r.src=n,s}var z3={dawn:"새벽",day:"낮",dusk:"노을",night:"밤"};function dx({save:n,onPhase:t,onWeather:e,onAuto:i,onSound:s,onOpen:r,onChange:o,onTrip:a,onBasket:l,onDev:c,onHatch:h,onReplay:u,onFloat:f,onArm:p,onToast:g,onTint:y,onWidth:m,speed:d,sound:w}){let x=R=>document.getElementById(R),v=x("hud"),E=x("card"),_=x("hint"),S=x("purse"),I=x("tools"),M=x("pail"),b=x("haul"),D=x("toasts"),N={book:x("book"),shop:x("shop"),home:x("home"),trip:x("trip"),dev:x("dev")},j=(R,z,Y)=>{let Z=rt("button");return Z.type="button",Z.title=R,Z.setAttribute("aria-label",R),Z.addEventListener("click",()=>{Z.blur(),z()}),Y&&Z.append(Hi(Y)),v.append(Z),Z},L=(R,z,...Y)=>{let Z=rt("button",R,...Y);return Z.type="button",Z.addEventListener("click",z),Z},X=j("시간 넘기기",t),F=j("날씨 바꾸기",e);j("물고기 도감",()=>et?U.open("book"):U.dex(),"book");let T=j("내 물고기",()=>U.open("home"),"home");j("상점",()=>U.open("shop"),"shop");let A=j("다른 곳으로 가기",()=>U.open("trip"),"trip"),B=j("저절로 낚시",i,"auto"),H=j("음악",()=>s("music")),W=j("배경소리",()=>s("nature")),V=j("투명도 설정",()=>U.tint(),"tint"),K=j("작은 창으로 띄우기",f,"float"),J=rt("span","","위젯");K.append(J),K.className="widget",K.hidden=!0,K.addEventListener("pointerenter",p);let k=x("tint"),G=rt("input"),Q=0;Object.assign(G,{type:"range",min:20,max:100,step:5}),G.setAttribute("aria-label","단추와 알림의 투명도"),k.append(rt("p","","단추와 알림 투명도"),G,rt("div","",rt("span","","연하게"),rt("span","","진하게")));let $=()=>{clearTimeout(Q),Q=setTimeout(()=>U.tint(!1),7e3)};G.addEventListener("input",()=>{y(G.value/100,!1),$()}),G.addEventListener("change",()=>y(G.value/100,!0)),k.addEventListener("pointermove",$),addEventListener("pointerdown",R=>{k.hidden||k.contains(R.target)||R.target.closest?.('[aria-label="투명도 설정"]')||(U.tint(!1),R.target.closest?.("button, a, .panel")||R.stopPropagation())},!0);let ot=(R,z)=>{R.dataset.icon!==z&&(R.dataset.icon=z,R.replaceChildren(Hi(z)))},yt=R=>rt("span","coin",Hi("coin"),String(R)),Mt=R=>{let z=L("close",()=>U.open(null),Hi("close"));return z.setAttribute("aria-label",`${R} 닫기`),z},Ct=(R,...z)=>{let Y=R.querySelector(".scroll")?.scrollTop||0;R.replaceChildren(...z);let Z=R.querySelector(".scroll");Z&&(Z.scrollTop=Y)},lt=null,q=!1,Rt=Ln[0].id,ht="fish",xt="redwhite",_t=0,Dt="meok",dt=-1,O=ir[0].id,P="",et=null,mt="go",wt=-1,pt={id:Ln[0].id,size:0,more:!1},nt={go:"bowl",prop:"pinwheel",bob:"acorn",hat:"beanie",cat:"cheese"},it=-1,At=0,kt=0,bt=()=>{let R=rt("div","tabs"),z=Ln.filter(Z=>n.log[Z.id]).length,Y=ir.filter(Z=>n.sights[Z.id]).length;for(let[Z,at,ft,ut]of[["fish","물고기",z,Ln.length],["koi","코이",Object.keys(n.koi.kinds).length,Nl.length],["lord","주인",yr.filter(ct=>n.lord[ct.id].n).length,yr.length],["sight","풍경",Y,ir.length]])R.append(L(ht===Z?"on":"",()=>{ht=Z,Lt()},ht===Z?`${at} ${ft}/${ut}`:at));return R};function Lt(){if(ht!=="fish")return{koi:Gt,lord:De,sight:Wt}[ht]();let R=Oe[Rt],z=n.log[Rt],Y=R.hidden&&!z,[Z,at]=ux(R,z),ft=rt("div","pic"+(R.glow&&z?" glow":"")+(Y?" secret":""),be(cr(Rt,"big",z?null:Y?"#120d12":"#5b4d3d"),216,116)),ut=rt("div","page",ft,rt("h2","",z?R.name:"???"));if(z){let vt=rt("p","best",rt("span","","최고 ",rt("b","",z.best.toFixed(1)),"cm"));if(Z&&vt.firstChild.append(Xr(Z)),z.min){let Tt=rt("span","","최소 ",rt("b","",z.min.toFixed(1)),"cm");at&&Tt.append(Xr(at)),vt.append(Tt)}ut.append(vt,rt("p","count",`${z.n}마리`))}else ut.append(rt("p","count",Y?"정체를 알 수 없어요":"아직 못 만났어요"));if(!Y){let vt=rt("div","when"),Tt=(Ut,te,de="")=>{let ge=Hi(Ut);ge.title=te,de&&(ge.className=de),vt.append(ge)};Cl(R,"lake")&&Tt("lake","호숫가","spot"),Cl(R,"valley")&&Tt("valley","산골 계곡","spot"),cx.forEach(([Ut,te],de)=>Tt(Ut,te,(R.when[Ut]<.5?"off":"")+(de?"":" gap"))),hx.filter(([Ut])=>(R.sky?.[Ut]??1)>1.5).forEach(([Ut,te],de)=>Tt(Ut,te,de?"":"gap"));let It=rt("div","deep"),zt=rt("i");It.title="사는 곳 (왼쪽은 얕은 물가, 오른쪽은 깊은 가운데)",zt.style.left=`${R.depth[0]*100}%`,zt.style.right=`${(1-R.depth[1])*100}%`,It.append(zt),ut.append(vt,It)}let ct=rt("div","grid scroll");for(let[vt,Tt]of Ip){ct.append(rt("h3","",vt,rt("small","",`${Cp(n,Tt)} / ${Tt.length}`)));for(let It of Tt){let zt=n.log[It.id],[Ut,te]=ux(It,zt),de=L((zt?"":It.hidden?"none secret":"none")+(It.id===Rt?" sel":""),()=>{Rt=It.id,Lt()},be(cr(It.id,"small",zt?null:It.hidden?"#120d12":"#5b4d3d"),60,42));Ut&&de.append(Xr(Ut)),te&&de.append(Xr(te,"low")),de.setAttribute("aria-label",zt?It.name:"아직 못 잡은 물고기"),ct.append(de)}}Ct(N.book,ut,rt("div","side",bt(),ct),Mt("도감"))}function Wt(){let R=tl[O],z=n.sights[R.id],Y=z&&ia(R.id),Z=z&&new Date(z.t),at=rt("div","pic note"+(z?"":" blank"),Y?xd(Y,216,118):rt("b","",z?R.name:"?")),ft=rt("div","page",at,rt("h2","",z?R.name:"???"));z?ft.append(rt("p","count",`${Z.getMonth()+1}월 ${Z.getDate()}일, ${is[z.p]?.name||"호숫가"}의 ${z3[z.h]||"낮"}`),rt("p","count",`${z.n}번 봤어요`),...R.by?[Object.assign(rt("a","by",R.by[0]),{href:R.by[1],target:"_blank",rel:"noopener"})]:[]):ft.append(rt("p","count",R.hint),rt("p","count",R.at.length>1?"호숫가와 산골 계곡":is[R.at[0]].name));let ut=rt("div","grid scroll");for(let ct of ir){let vt=n.sights[ct.id],Tt=vt&&ia(ct.id),It=L((vt?"shot":"none")+(ct.id===R.id?" sel":""),()=>{O=ct.id,Lt()},Tt?xd(Tt,66,50,!0):rt("b","",vt?ct.name:"?"));It.setAttribute("aria-label",vt?ct.name:"아직 못 본 풍경"),ut.append(It)}Ct(N.book,ft,rt("div","side",bt(),ut),Mt("도감"))}let Zt=R=>{let z=rt("span","stars");for(let Y=0;Y<R;Y++)z.append(rt("i"));return z.title=`드문 정도 ${R}`,z};function Gt(){let R=ri[xt],z=n.koi.kinds,Y=z[R.id],Z=()=>R.from?rt("div","mix",...R.from.flatMap((ct,vt)=>[vt?rt("b","","+"):"",z[ct]?be(oi(z[ct].g,"tank"),92,44):rt("b","ask","?")])):rt("b","ask","?"),at=rt("div","pic"+(Y&&R.star>3?" glow gold":""),Y?be(oi(Y.g,"big"),216,116):Z()),ft=rt("div","page",at,rt("h2","",Y?R.name:"???",Zt(R.star)));Y&&ft.append(rt("p","count",R.note)),ft.append(rt("p","count",lp(n.koi,R))),Y&&ft.append(rt("p","count",`${Y.n}마리 만났어요`));let ut=rt("div","grid scroll");for(let ct of Nl){let vt=n.koi.kinds[ct.id],Tt=L((vt?"":"none")+(ct.id===R.id?" sel":""),()=>{xt=ct.id,Lt()},vt?be(oi(vt.g,"small"),60,42):rt("b","","?"));Tt.setAttribute("aria-label",vt?ct.name:"아직 못 본 무늬"),ut.append(Tt)}Ct(N.book,ft,rt("div","side",bt(),ut),Mt("도감"))}let ne=6,ue=R=>{let z=rt("i");z.style.width=`${R}%`;let Y=rt("div","power",z);return Y.setAttribute("role","img"),Y.setAttribute("aria-label",`남은 기운 ${Math.ceil(R)}`),Y};function De(){let R=so[Dt],z=n.lord[R.id],Y=z.found>=Ge,Z=rt("div","page");if(dt===ne&&z.n)Z.append(rt("div","pic photo",be(md(R,z),216,116)),rt("h2","",`${R.name} 어탁`),rt("p","count",`최고 ${z.best.toFixed(1)}cm · ${z.n}번 만났어요`),L("act",()=>u(R.id),"솟구치던 순간 보기"));else if(dt>=0&&dt<Ge){let ct=dt<z.found;Z.append(rt("div","pic trace",ct?be(na(R.id,dt),90,90):rt("b","ask","?")),rt("h2","",ct?R.traces[dt][0]:"???"),rt("p","count",ct?R.traces[dt][1]:"아직 떠오르지 않았어요"))}else Z.append(rt("div","pic lord",be(Ch(R.id,z.found),216,116)),rt("h2","",Y?R.name:"???"),rt("p","count",R.title)),Y?Z.append(rt("p","count",R.note),ue(z.hp),rt("p","count",z.hp<=ps?"거의 지쳤어요. 곁에 있으면 올라와요":z.hp<100?`남은 기운 ${Math.ceil(z.hp)} · 뺀 만큼은 그대로예요`:"찌를 물면 힘겨루기가 시작돼요")):Z.append(rt("p","count",z.found?`흔적 ${z.found}/${Ge} · 모을수록 정체가 드러나요`:"가끔 커다란 그림자가 지나가요"));let at=rt("div","grid scroll lords"),ft=(ct,vt)=>()=>{Dt=ct,dt=vt,Lt()},ut=(ct,vt)=>ct===Dt&&vt===dt?" sel":"";for(let ct of yr){let vt=n.lord[ct.id],Tt=L("wide"+ut(ct.id,-1),ft(ct.id,-1),be(Ch(ct.id,vt.found,"small"),58,40),vt.found>=Ge?ue(vt.hp):rt("span","pips",...Array.from({length:Ge},(zt,Ut)=>rt("i",Ut<vt.found?"on":"")))),It=L((vt.n?"shot":"none")+ut(ct.id,ne),ft(ct.id,vt.n?ne:-1),vt.n?be($1(ct.id),62,44):rt("b","","?"));Tt.setAttribute("aria-label",ct.title),It.setAttribute("aria-label",vt.n?`${ct.name} 어탁`:"아직 없는 어탁"),at.append(rt("h3","",ct.title,rt("small","",vt.n?`${vt.n}번 만남`:`${vt.found}/${Ge}`)),Tt,It);for(let zt=0;zt<Ge;zt++){let Ut=zt<vt.found,te=L((Ut?"":"none")+ut(ct.id,zt),ft(ct.id,zt),Ut?be(na(ct.id,zt),45,45):rt("b","","?"));te.setAttribute("aria-label",Ut?ct.traces[zt][0]:"아직 못 찾은 흔적"),at.append(te)}}Ct(N.book,Z,rt("div","side",bt(),at),Mt("도감"))}function st(){let R=rt("div","grid scroll"),z=n.view||n.place;for(let[Y,Z]of[["lake",is.lake.name],["valley",is.valley.name],...Object.entries(un).map(([at,ft])=>[at,ft.name])]){if(Y!=="lake"&&!n.own[Y])continue;let at=L(Y===z?"sel":"",()=>{U.open(null),a(Y)},rt("div","box",be(O3(Y,126,88),126,88)),rt("p","",Z));at.setAttribute("aria-current",Y===z),R.append(at)}N.trip.style.setProperty("--n",Math.min(3,R.children.length)),Ct(N.trip,R,Mt("장소 고르기"))}let Bt=[["보통",.55],["은왕관",.94],["금왕관",.995],["꼬마",.01]];function gt(){let R=Oe[pt.id],z=Bt[pt.size][1],Y=R.size[0]+(R.size[1]-R.size[0])*z,Z=(vt,Tt)=>L("act",()=>{c("fish",{id:R.id,cm:Y,k:z,how:Tt}),w.tick(),gt()},vt),at=rt("div","tabs");Bt.forEach(([vt],Tt)=>at.append(L(Tt===pt.size?"on":"",()=>{pt.size=Tt,gt()},vt)));let ft=rt("div","page",rt("div","pic",be(cr(R.id,"big"),216,116)),rt("h2","",R.name),rt("p","count",`${Y.toFixed(1)}cm · 도감에 ${n.log[R.id]?.n||0}마리`),at,rt("div","acts",Z("도감에 넣기","log"),Z("물에 풀기","water"))),ut=rt("div","tabs",L(pt.more?"":"on",()=>{pt.more=!1,gt()},"물고기"),L(pt.more?"on":"",()=>{pt.more=!0,gt()},"코인과 풍경")),ct=rt("div",pt.more?"more scroll":"grid scroll");if(pt.more){let vt=(Tt,It)=>{let zt=rt("div","chips");for(let[Ut,te,de]of It)zt.append(L("",()=>{c(te,de),w.tick(),et==="dev"&&gt()},Ut));ct.append(rt("h3","",Tt),zt)};for(let Tt of d())ct.append(rt("p","count",Tt));vt(`코인 (지금 ${n.coins})`,[["+10","coins",10],["+100","coins",100],["+1000","coins",1e3],["0으로","coins",-1]]),vt("연못",[["야생 넷","wild",""],["섞인 알","egg",""],["금빛 알","egg","gold"],["은빛 알","egg","silver"],["용비늘 알","egg","dragon"],["1시간 보내기","pond",3600]]),vt("물의 주인",[["그림자","lord","pass"],["흔적 하나","lord","trace"],["흔적 모두","lord","all"],["부르기","lord","call"],["지친 채 부르기","lord","tired"],["처음으로","lord","reset"]]),vt("볼거리 부르기",ir.map(Tt=>[Tt.name,"sight",Tt.id])),vt("시간",cx.map(([Tt,It])=>[It,"hour",Tt])),vt("날씨",hx.map(([Tt,It])=>[It,"sky",Tt])),vt("달",[["초승달","moon",0],["반달","moon",2],["보름달","moon",4],["그믐달","moon",7]]),vt(`바구니 (${n.basket.length} / ${lr.room})`,[["1시간 비운 셈","away",3600],["4시간 비운 셈","away",14400]])}else for(let vt of Ln){let Tt=L(vt.id===pt.id?"sel":"",()=>{pt.id=vt.id,gt()},be(cr(vt.id,"small"),60,42));Tt.setAttribute("aria-label",vt.name),ct.append(Tt)}Ct(N.dev,ft,rt("div","side",ut,ct),Mt("개발자 모드"))}I.append(Hi("tools")),I.addEventListener("click",()=>{I.blur(),U.open("dev")});let St=[];function Ft(R){let z=ex(n),Y=rt("div","catch scroll");for(let ft of z.list){let ut=rt("div",ft.isNew?"new":"",be(cr(ft.sp.id,"small"),60,42),rt("p","",ft.sp.name,ft.n>1?rt("small","",` ×${ft.n}`):""));ft.crown&&ut.append(Xr(ft.crown)),Y.append(ut)}for(let[ft,ut]of St)Y.prepend(rt("div","new",be(na(ft,ut),45,45),rt("p","",so[ft].traces[ut][0])));let Z=io(n.koi),at=[`${z.total}마리`];St.length&&at.push(`주인의 흔적 ${St.length}`),Z&&at.push(`깨어날 알 ${Z}`),z.fresh&&at.push(`처음 잡은 종 ${z.fresh}`),z.crowns&&at.push(`왕관 ${z.crowns}`),z.total>=lr.room&&at.push("가득 찼어요"),b.replaceChildren(rt("h2","",R?`${ox(R)} 만이에요`:"바구니"),rt("p","count",...at.flatMap((ft,ut)=>[ut?" · ":"",rt("span","fact",ft)])),Y,L("act buy",()=>{U.haul(null),l()},yt(`+${z.coins}`),"바구니 비우기"))}M.addEventListener("click",()=>{M.blur(),U.haul(b.hidden?0:null)});function Nt(){let R=Ql[nt[mt]],z=Jl(n,R),Y=Mu(n,R),Z=bu(n,R),at=L("act"+(z?Z?" off":"":Y?" off":" buy"),()=>{if(z){if(un[R.id])return n.home=R.id,U.open("home");if(R.id==="valley")return U.open(null),a(n.place==="valley"&&!n.view?"lake":"valley");if(Z&&R.tab!=="prop"&&R.id!=="scarf")return;_u(n,R),w.tick(),o(R)}else{if(!Tp(n,R))return w.no();if(w.coin(!0),o(R),R.id==="valley"||un[R.id]){Nt();return}}Nt()});z?at.append(un[R.id]?"보러 가기":R.id==="valley"?n.place==="valley"&&!n.view?"호숫가로 돌아가기":"떠나기":R.tab==="prop"||R.id==="scarf"?Z?"치우기":R.tab==="prop"?"놓기":"두르기":Z?"쓰는 중":R.tab==="cat"?"데려오기":"쓰기"):at.append(yt(R.price),"사기");let ft=z||!Y?R.note:Y==="need"?`${Ql[R.need].name}이 먼저 있어야 해요`:`코인이 ${R.price-n.coins}개 모자라요`,ut=rt("div","page",rt("div",R.tab==="go"||R.tab==="cat"?"pic photo":"pic",be(ax(R,!0,n.use.cat),216,118)),rt("h2","",R.name),rt("p","count",ft),at),ct=rt("div","tabs");for(let[Tt,It]of _p)ct.append(L(Tt===mt?"on":"",()=>{mt=Tt,Nt()},It));let vt=rt("div","grid scroll");for(let Tt of wu.filter(It=>It.tab===mt)){let It=Jl(n,Tt),zt=L((Tt.id===R.id?"sel":"")+(It?" got":""),()=>{nt[mt]=Tt.id,Nt()},rt("div","box",be(ax(Tt,!1,n.use.cat),Tt.tab==="cat"?46:64,52)),rt("p","",It?bu(n,Tt)?mt==="prop"?"놓았어요":"쓰는 중":"있어요":yt(Tt.price)));zt.setAttribute("aria-label",Tt.name),vt.append(zt)}Ct(N.shop,ut,rt("div","side",ct,vt),rt("div","wallet",yt(n.coins)),Mt("상점"))}let re=document.createElement("canvas"),Le=Xl(re),Xe=rt("p","name"),Re=rt("div","view",re,Xe),$e=rt("div","shelf");re.addEventListener("pointerdown",R=>{let z=re.getBoundingClientRect(),Y=Le.tap((R.clientX-z.left)/z.width*xu,(R.clientY-z.top)/z.height*yu);Y==="egg"?h():Y==="food"?w.plop(.3):Y&&w.tick()}),Xe.addEventListener("click",()=>U.dex(Le.named));let Ke=()=>{Le.set(...zl(n,n.home)),Le.choose(n.home==="yard"&&_t?"k"+_t:null)};function Dn(){let R=n.home,z=un[R],Y=n.fish[R],Z=rt("div","bar"),at=n.koi,ft=R==="bowl"?[]:Un(at,R),ut=R==="yard"?wa:z.seats,ct=R==="yard"&&q;for(let Ut in un)n.own[Ut]&&Z.append(L(Ut===R&&!ct?"on":"",()=>{n.home=Ut,_t=0,q=!1,o(),Ke(),Dn()},un[Ut].name));if(R==="yard"){let Ut=L("store"+(ct?" on":""),()=>{q=!q,_t=0,w.tick(),Ke(),Dn()},"보관함",rt("small","",String(Un(at,"box").length)));Ut.setAttribute("aria-pressed",ct),Z.append(Ut)}if(Z.append(L("dex",()=>U.dex(),"도감")),N.home.classList.toggle("storing",ct),n.view!==R&&!ct&&Z.append(L("big",()=>{U.open(null),a(R)},"크게 보기")),Z.append(rt("span","seats",`${(R==="yard"?0:Y.length)+ft.length} / ${ut}`)),ct){Z.lastChild.remove();let Ut=_t&&["box","lake"].includes(ds(at,_t)?.at);$e.replaceChildren(Ut?dr():rt("p","empty",Un(at,"box").length?"고르면 연못으로 꺼낼 수 있어요":"연못이 가득 차면 새 식구는 여기로 와요"));let te=N.home.querySelector(".boxes")?.scrollTop||0,de=bl();N.home.replaceChildren(Z,de,$e,Mt("물고기 집")),de.scrollTop=te;return}if(R==="yard")return at.pair.length===1&&(Z.lastChild.textContent="한 마리 더 골라요",Z.lastChild.classList.add("full")),$e.replaceChildren(_t&&ds(at,_t)?.at==="yard"?dr():wl(ft)),N.home.replaceChildren(Z,Re,$e,Mt("물고기 집"));let vt=Ln.filter(Ut=>n.log[Ut.id]&&ba(R,Ut)),Tt=$e.querySelector(".scroll"),It=Tt?[Tt.scrollLeft,Tt.scrollTop]:[0,0],zt=rt("div","row scroll");for(let Ut of ft){let te=L("on",()=>{if(!hu(n,Ut.i,us(n,"yard")?"yard":"box"))return w.no();w.plop(.25),o(),Ke(),Dn()},be(oi(Ut.g,"small"),60,42));te.title=Ki(Ut.g),te.setAttribute("aria-label",`${Ki(Ut.g)} 연못으로 보내기`),zt.append(te)}for(let Ut of vt){let te=Y.includes(Ut.id),de=L(te?"on":"",()=>{if(Rp(n,R,Ut.id))w.plop(te?.25:.5),o(),Ke();else{w.no(),Z.lastChild.classList.add("full"),setTimeout(()=>Z.lastChild.classList.remove("full"),500);return}Dn()},be(cr(Ut.id,"small"),60,42));de.title=Ut.name,de.setAttribute("aria-label",`${Ut.name} ${te?"빼기":"넣기"}`),de.setAttribute("aria-pressed",te),zt.append(de)}vt.length||zt.append(rt("p","empty",`${z.max}cm보다 작은 물고기를 잡으면 데려올 수 있어요`)),$e.replaceChildren(zt),[zt.scrollLeft,zt.scrollTop]=It,zt.addEventListener("wheel",Ut=>{zt.scrollWidth>zt.clientWidth&&Math.abs(Ut.deltaY)>Math.abs(Ut.deltaX)&&(zt.scrollLeft+=Ut.deltaY,Ut.preventDefault())},{passive:!1}),N.home.replaceChildren(Z,Re,$e,Mt("물고기 집"))}let Ti=null;function Gi(){let R=uu(n.koi),z=R===null?-1:Math.round(R*19);if(!Ti||z===Ti.v)return;Ti.v=z;let Y=Ti.c.getContext("2d");Y.clearRect(0,0,19,19),Y.globalAlpha=.24,Y.drawImage(Wi(!1),0,0),Y.globalAlpha=1,z>0&&Y.drawImage(Wi(!1),0,19-z,19,z,0,19-z,19,z)}function Wi(R){let z=document.createElement("canvas"),Y=z.getContext("2d"),Z=R?["#fff2c8","#ffd68c","#ffb75a","#f4913a","#cf6426","#8f3d1c"]:["#f4e3bf","#e8c48a","#d9a566","#c2854a","#9c6236","#6c4027"];z.width=z.height=19;for(let at=0;at<19;at++)for(let ft=0;ft<19;ft++){let ut=ft-9,ct=at-9,vt=Math.hypot(ut,ct);if(vt>9.2)continue;let Tt=(-ut*.55-ct*.8)/9+.25*(vt/9)**2*(ut+ct>6?1.6:0);Y.fillStyle=vt>8.3?Z[5]:Tt>.62?Z[0]:Tt>.34?Z[1]:Tt>-.06?Z[2]:Tt>-.5?Z[3]:Z[4],Y.fillRect(ft,at,1,1)}Y.fillStyle=R?"#7a2f22":"#7b5238";for(let at=0;at<26;at++){let ft=.5+at*.16,ut=at<6?3:at<16?2:1;Y.fillRect(Math.round(9.4+Math.cos(ft)*4.4)-(ut>>1),Math.round(9.8+Math.sin(ft)*4)-(ut>>1),ut,ut)}return Y.fillStyle="#1c1216",Y.fillRect(12,11,2,2),Y.fillStyle="#ffffff",Y.fillRect(13,11,1,1),Y.fillRect(5,4,3,1),Y.fillRect(4,5,2,2),z}function wl(R){let z=n.koi,Y=rt("div","row scroll koi"),Z=$e.querySelector(".scroll"),at=Z?[Z.scrollLeft,Z.scrollTop]:[0,0],ft=z.pair;for(let ut of z.eggs){let ct=ut.r<=z.t,vt=L("egg"+(ct?" ripe":""),()=>ct&&h(),be(Wi(ct),26,26));vt.disabled=!ct,vt.setAttribute("aria-label",ct?"알 깨우기":"아직 자고 있는 알"),vt.title=ct?"깨어나려고 해요":"아직 자고 있어요",Y.append(vt)}if(Ti=null,uu(z)!==null){Ti={c:Wi(!1),v:-1};let ut=rt("div","egg none",be(Ti.c,26,26));ut.title="다음 알이 여물고 있어요",Y.append(ut),Gi()}for(let ut of R){let ct=L(ft.includes(ut.i)?"on":"",()=>{_t=ut.i,Ke(),Dn(),w.tick()},be(oi(ut.g,"small"),60,42));ft.includes(ut.i)&&ct.append(rt("span","heart","♥")),xr(z,ut)||ct.classList.add("young"),ct.setAttribute("aria-label",`${Ki(ut.g)} ${fs(z,ut).toFixed(0)}cm`),Y.append(ct)}return[Y.scrollLeft,Y.scrollTop]=at,Y.addEventListener("wheel",ut=>{Y.scrollWidth>Y.clientWidth&&Math.abs(ut.deltaY)>Math.abs(ut.deltaX)&&(Y.scrollLeft+=ut.deltaY,ut.preventDefault())},{passive:!1}),Y}function bl(){let R=n.koi,z=rt("div","grid scroll boxes"),Y=ut=>Un(R,ut).sort((ct,vt)=>lu(vt)-lu(ct)||vt.i-ct.i),Z=Y("box"),at=Y("lake"),ft=ut=>{let ct=L((ut.i===_t?"sel":"")+(xr(R,ut)?"":" young"),()=>{_t=ut.i,w.tick(),Dn()},be(oi(ut.g,"small"),60,42));return ct.title=Ki(ut.g),ct.setAttribute("aria-label",`${Ki(ut.g)} ${fs(R,ut).toFixed(0)}cm`),ct};return z.append(rt("h3","","보관함",rt("small","",`${Z.length} / ${Ol}`)),...Z.length?Z.map(ft):[rt("p","empty","아직 비어 있어요")]),at.length&&z.append(rt("h3","","호수에 놓아준 아이들",rt("small","",`${at.length}마리`)),...at.map(ft)),z}function dr(){let R=n.koi,z=ds(R,_t),Y=ri[yn(z.g)],Z=xr(R,z),at=R.pair.includes(z.i),ft=ct=>{if(!hu(n,z.i,ct))return w.no();_t=0,w.plop(.6),o(),Ke(),Dn()},ut=rt("div","acts");if(z.at!=="yard"){let ct=us(n,"yard");ut.append(L("act"+(ct?"":" off"),()=>ft("yard"),ct?z.at==="lake"?"연못으로 데려오기":"연못으로 꺼내기":"연못이 가득 찼어요"))}else Z&&ut.append(L("act"+(at?" off":""),()=>{op(R,z.i),_t=0,w.tick(),o(),Ke(),Dn()},at?"짝 풀기":"짝 지어 주기"));return z.at!=="box"&&ut.append(L("act",()=>ft("box"),"보관함에 넣기")),z.at!=="lake"&&ut.append(L("act",()=>ft("lake"),"호수에 놓아주기")),us(n,"tank")&&ut.append(L("act",()=>ft("tank"),"수족관으로")),rt("div","koi-one",L("back",()=>{_t=0,Ke(),Dn()},"‹"),rt("div","pic",be(oi(z.g,"tank"),92,44)),rt("div","say",rt("p","",rt("b","",Ki(z.g)),Y?Zt(Y.star):"",rt("span","len",`${fs(R,z).toFixed(1)}cm`)),rt("p","",hp(R,z))),ut)}let gi=x("born"),Ri=x("boss"),Ml={},jr=0,_l=R=>{if(_n.ready)return!1;let z=++jr;return _n.when(()=>{z===jr&&R()}),!0},fa=0;function Jh(R){let z=ri[yn(R.koi.g)],Y=rt("div","shell",be(Wi(!0),26,26)),Z=()=>{let at=[rt("div","pic"+(z.star>3?" glow gold":""),be(oi(R.koi.g,"big"),216,116)),rt("h2","",z.name,Zt(z.star)),rt("p","count",z.note)];R.isNew&&at.push(rt("p","gain",yt(`+${R.coins}`))),R.koi.at==="box"&&at.push(rt("p","count","연못이 가득 차서 보관함에 넣었어요")),gi.replaceChildren(rt("div","paper"+(z.star>3?" rare":""),...at,R.isNew?rt("span",z.star>3?"tag gold":"tag","새 무늬!"):"")),w.caught(Math.min(4,z.star)),R.isNew&&w.coin(),fa=performance.now()};xt=z.id,gi.replaceChildren(Y),gi.hidden=!1,fa=1/0,w.nibble(),setTimeout(()=>w.nibble(),420),setTimeout(()=>{gi.hidden||Z()},1150)}gi.addEventListener("click",()=>{performance.now()-fa>350&&(gi.hidden=!0,et==="home"&&(Ke(),Dn()))});for(let R of[v,S,I,M,k,b,gi,...Object.values(N)])for(let z of["pointerdown","pointerup"])R.addEventListener(z,Y=>Y.stopPropagation());let U={get now(){return et},get bookOpen(){return!!et},open(R){if(R&&!_n.ready)return _n.when(()=>U.open(R));let z=!R||R===et,Y=z?et==="book"?lt:null:R;lt=Y==="book"&&et==="home"?"home":null,et=Y,et==="home"&&!n.own[n.home]&&(et="shop");for(let Z in N)N[Z].hidden=Z!==et;et==="book"&&Lt(),et==="shop"&&Nt(),et==="home"&&(z||(_t=0,q=!1),Ke(),Dn()),et==="trip"&&st(),et==="dev"&&gt(),et&&U.haul(null),r(et)},dex(R=null){let z=et==="home"?n.home:et?"":n.view;if(R?.sp.koi){ht="koi";let Y=yn(R.sp.genes);ri[Y]&&(xt=Y)}else R?(ht="fish",Rt=R.id):z&&(ht=z==="yard"?"koi":"fish");et!=="book"?U.open("book"):Lt()},tint(R=k.hidden){clearTimeout(Q),k.hidden=!R,R&&(G.value=Math.round(n.tint*100),$())},close(){lt=null,et&&U.open(null)},toggleBook(R=et!=="book"){R!==(et==="book")&&U.open("book")},animate(R,z){let Y=Le.render(R,z);Ti&&n.home==="yard"&&Gi(),Xe.hidden=!Y,Y&&(Xe.textContent=`${Y.name} ${Y.cm.toFixed(1)}cm`,Xe.style.left=`${Math.min(88,Math.max(12,Y.x/xu*100))}%`,Xe.style.top=`${Math.max(9,Y.y/yu*100)}%`)},haul(R,z=[]){if(R!==null&&!_n.ready)return _n.when(()=>U.haul(R,z));St=z,b.hidden=R===null||!n.basket.length,b.hidden||Ft(R)},get haulOpen(){return!b.hidden},born:Jh,get bornOpen(){return!gi.hidden},closeBorn(){gi.hidden=!0,et==="home"&&(Ke(),Dn())},pondChanged(){et==="home"&&n.home==="yard"&&(Ke(),Dn())},toast(R){if(!_n.ready)return _n.when(()=>U.toast(R));let{fish:z=null,photo:Y=null,koi:Z=null,egg:at=!1,trace:ft=null,lord:ut="",clear:ct=!1,title:vt,sub:Tt,coins:It=0,tag:zt="",crown:Ut="",hot:te=!1,mark:de=""}=R;de&&D.querySelector(".brief")?.remove();let ge=rt("div",te?"toast hot":de?"toast brief":"toast",rt("div","pic",de?be(Hi(de),22,22):ft?be(na(...ft),34,34):ut?be(Ch(ut,ct?Ge:0,"small"),58,40):at?be(Wi(!0),26,26):Z?be(oi(Z,"small"),60,42):z?be(cr(z,"small"),60,42):Y?xd(Y,60,40,!0):""),rt("div","",rt("b","",vt,Ut?Xr(Ut):""),rt("span","",Tt||"",zt?rt("i","",zt):"")));for(It&&ge.append(yt(`+${It}`)),ge.addEventListener("animationend",()=>ge.remove()),D.append(ge);D.children.length>3;)D.firstChild.remove();g(ge.querySelector(".pic canvas"),vt,[Tt,zt].filter(Boolean).join("  "))},hud(R,z,Y,{music:Z,sound:at},ft=!1,{word:ut="",about:ct="",floating:vt=!1}={}){(K.hidden===!!ut||J.textContent!==ut)&&(K.hidden=!ut,J.textContent=ut,K.title=ct,K.setAttribute("aria-label",ct)),K.classList.toggle("on",vt),ot(X,Xi(R)),ot(F,z),ot(H,Z?"music":"nomusic"),ot(W,at?"sound":"mute"),H.setAttribute("aria-pressed",!!Z),W.setAttribute("aria-pressed",!!at),B.classList.toggle("on",Y),B.setAttribute("aria-pressed",Y),T.hidden=!n.own.bowl;let Tt=io(n.koi);if(Tt!==At&&(At=Tt,T.querySelector(".dot")?.remove(),Tt&&T.append(rt("span","dot",String(Tt)))),A.hidden=!n.own.valley&&!n.own.bowl,F.hidden=B.hidden=ft,String(n.coins).length+(n.basket.length?9+String(n.basket.length).length:0)!==kt&&(kt=String(n.coins).length+(n.basket.length?9+String(n.basket.length).length:0),requestAnimationFrame(m)),n.basket.length!==wt&&(wt=n.basket.length,M.hidden=!wt,M.replaceChildren(Hi("basket"),String(wt)),M.setAttribute("aria-label",`바구니에 ${wt}마리`)),n.coins!==it){let It=it>=0&&n.coins>it;it=n.coins,S.replaceChildren(yt(it)),S.setAttribute("aria-label",`코인 ${it}개`),It&&(S.classList.remove("pop"),S.offsetWidth,S.classList.add("pop"))}},hint(R){R!==P&&(P=R,R&&(_.textContent=R),_.classList.toggle("on",!!R))},card(R,z,Y){if(_l(()=>U.card(R,z,Y)))return;let Z=rt("p","cm",z.toFixed(1),rt("small",""," cm"));if(Y.crown){let ft=Xr(Y.crown);ft.style.width=`calc(var(--s) * ${ft.width*2})`,ft.style.height=`calc(var(--s) * ${ft.height*2})`,Z.prepend(ft)}E.replaceChildren(rt("div",(R.glow?"pic glow":"pic")+(R.koi?" gold":""),be(R.koi?oi(R.genes,"big"):cr(R.id,"big"),216,116)),rt("h2","",R.name),Z,rt("p","gain",yt(`+${Y.coins}`))),Y.line&&E.append(rt("p","count",Y.line));let at=Y.tag||(Y.isNew?R.hidden?"히든!":"처음!":Y.crown?`${fx[Y.crown]}!`:Y.isBest?"최고!":"");at&&E.append(rt("span",Y.crown==="gold"&&!Y.isNew?"tag gold":"tag",at)),E.hidden=!1,R.koi?ri[yn(R.genes)]&&(xt=yn(R.genes)):Rt=R.id},closeCard(){jr++,E.hidden=!0},boss(R){if(!R){Ri.hidden=!0;return}Ri.hidden&&(Ri.replaceChildren(rt("p","",rt("span","",R.title),R.name),rt("div","power",rt("s"),rt("i"))),Ri.hidden=!1),Ri.querySelector("s").style.width=`${R.from}%`,Ri.querySelector("i").style.width=`${R.hp}%`},trophy(R,z,Y){_l(()=>U.trophy(R,z,Y))||(E.replaceChildren(rt("div","pic print",be(md(R,{best:Y.cm,day:Date.now()}),216,116)),rt("h2","",R.name),rt("p","cm",Y.cm.toFixed(1),rt("small",""," cm")),rt("p","gain",yt(`+${Y.coins}`)),...Y.lines.map(Z=>rt("p","count",Z)),rt("span","tag gold",Y.first?`${R.title}!`:Y.isBest?"최고!":"다시 만났어요")),E.hidden=!1,ht="lord",Dt=R.id,dt=ne)},trace:(R,z)=>_n.ready?Ml[R+z]||=na(R,z):null};return U}var px=n=>440*Math.pow(2,(n-69)/12);function Si(n,t,{type:e="sine",curve:i,dur:s,gain:r=.1,attack:o=.02,release:a,dest:l,vibrato:c}){let h=n.ctx,u=h.createOscillator();u.type=e;let[f,...p]=i;u.frequency.setValueAtTime(f[0],t);for(let[y,m]of p)u.frequency.linearRampToValueAtTime(y,t+m);if(c){let y=h.createOscillator();y.frequency.value=c[0];let m=h.createGain();m.gain.value=c[1],y.connect(m),m.connect(u.frequency),y.start(t),y.stop(t+s+.1)}let g=h.createGain();g.gain.setValueAtTime(1e-4,t),g.gain.exponentialRampToValueAtTime(r,t+o),g.gain.setValueAtTime(r,t+Math.max(o,s-(a??s*.3))),g.gain.exponentialRampToValueAtTime(1e-4,t+s),u.connect(g),g.connect(l||n.master),u.start(t),u.stop(t+s+.05)}var mx={bell(n,t,e){let i=1250*(e.pitch??1);for(let s of[0,.3])for(let[r,o]of[[1,.16],[2.76,.06],[5.4,.025],[.5,.05]]){let a=n.ctx.createOscillator(),l=n.ctx.createGain();a.frequency.value=i*r,l.gain.setValueAtTime(1e-4,t+s),l.gain.exponentialRampToValueAtTime(o*(e.gain??1),t+s+.004),l.gain.exponentialRampToValueAtTime(1e-4,t+s+1.3),a.connect(l),l.connect(n.master),a.start(t+s),a.stop(t+s+1.4)}},horn(n,t,e){let i=e.pitch??1,s=e.dur??2.2,r=n.ctx.createBiquadFilter();r.type="lowpass",r.frequency.value=650;let o=n.ctx.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(.13*(e.gain??1),t+.14),o.gain.setValueAtTime(.13*(e.gain??1),t+s),o.gain.exponentialRampToValueAtTime(1e-4,t+s+.6),r.connect(o),o.connect(n._echo(.42,.3,.35));for(let a of[110,138.6,165]){let l=n.ctx.createOscillator();l.type="sawtooth",l.frequency.value=a*i,l.connect(r),l.start(t),l.stop(t+s+.7)}},loon(n,t){let e=n._echo(.38,.42,.5);Si(n,t,{curve:[[600,0],[980,.45],[930,1.1],[1180,1.6],[1120,2.2],[720,2.9]],dur:3,gain:.1,attack:.15,release:.5,vibrato:[5.5,14],dest:e})},boom(n,t,e){let i=e.power??1;Si(n,t,{curve:[[72,0],[30,.6]],dur:.9,gain:.9*i,attack:.005,release:.85}),n._burst(t,1.6,{buf:n.brown,type:"lowpass",freq:520,gain:.7*i});for(let s=0;s<36;s++)n._burst(t+.5+Math.random()*1.3,.012,{freq:3200+Math.random()*3e3,q:1,gain:(.04+Math.random()*.12)*i})},whoosh(n,t,e){let i=e.dur??2.6,s=n.ctx,r=s.createBufferSource();r.buffer=n.pink;let o=s.createBiquadFilter();o.type="bandpass",o.Q.value=1.2,o.frequency.setValueAtTime(260,t),o.frequency.linearRampToValueAtTime(950,t+i*.5),o.frequency.linearRampToValueAtTime(300,t+i);let a=s.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(.4*(e.gain??1),t+i*.5),a.gain.exponentialRampToValueAtTime(1e-4,t+i),r.connect(o),o.connect(a),a.connect(n.master),r.start(t,Math.random()),r.stop(t+i+.05)},typing(n,t){let e=0,i=6+Math.floor(Math.random()*9);for(let s=0;s<i;s++)n._burst(t+e,.012,{type:"highpass",freq:1800,gain:.07+Math.random()*.05}),e+=.06+Math.random()*.12},tick(n,t){n._burst(t,.006,{freq:3200,q:4,gain:.12})},eagle(n,t){let e=n._echo(.5,.33,.4);Si(n,t,{type:"triangle",curve:[[2900,0],[2500,.15],[3100,.4],[2e3,1.1]],dur:1.2,gain:.05,attack:.04,release:.4,vibrato:[9,60],dest:e})},coyote(n,t){let e=n._echo(.55,.35,.45);Si(n,t,{curve:[[420,0],[880,1],[760,2.4]],dur:2.5,gain:.07,attack:.2,release:.6,vibrato:[6,18],dest:e}),Si(n,t+.7,{curve:[[560,0],[1050,.9],[900,2]],dur:2.1,gain:.05,attack:.2,release:.5,vibrato:[7,22],dest:e});for(let i=0;i<3;i++)Si(n,t+2.5+i*.18,{curve:[[900,0],[1300,.1]],dur:.13,gain:.05,attack:.01,release:.06,dest:e})},gull(n,t){let e=2+Math.floor(Math.random()*2);for(let i=0;i<e;i++){let s=t+i*.32;Si(n,s,{type:"triangle",curve:[[1900,0],[1250,.22]],dur:.26,gain:.05,attack:.02,release:.12}),Si(n,s,{curve:[[3800,0],[2500,.22]],dur:.24,gain:.015,attack:.02,release:.1})}},rumble(n,t,e){let i=e.dur??4,s=n.ctx,r=s.createBufferSource();r.buffer=n.brown;let o=s.createBiquadFilter();o.type="lowpass",o.frequency.value=150;let a=s.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(.8*(e.gain??1),t+i*.4),a.gain.exponentialRampToValueAtTime(1e-4,t+i),r.connect(o),o.connect(a),a.connect(n.master),r.start(t,Math.random()),r.stop(t+i+.05);for(let l=.2;l<i-.3;l+=.19)n._burst(t+l,.03,{freq:1100,q:3,gain:.04*Math.sin(l/i*Math.PI)*(e.gain??1)})},spark(n,t){for(let e=0;e<3;e++)n._burst(t+e*.04+Math.random()*.03,.02,{type:"highpass",freq:2600,gain:.12});Si(n,t,{type:"square",curve:[[2800,0],[1900,.08]],dur:.09,gain:.015,attack:.002,release:.05})},owl(n,t){for(let[e,i]of[[0,330],[.6,320],[.85,325]])Si(n,t+e,{curve:[[i,0],[i*.97,.3]],dur:.38,gain:.08,attack:.06,release:.2})},chord(n,t,e){let i=e.dur??3;for(let s of e.notes||[60,64,67]){let r=px(s);for(let[o,a,l]of[[1,1,-3],[1,.6,4],[2,.12,0]]){let c=n.ctx.createOscillator();c.type=o===2?"triangle":"sine",c.frequency.value=r*o,c.detune.value=l;let h=n.ctx.createGain(),u=(e.gain??.05)*a;h.gain.setValueAtTime(1e-4,t),h.gain.exponentialRampToValueAtTime(u,t+.02),h.gain.exponentialRampToValueAtTime(u*.45,t+.7),h.gain.exponentialRampToValueAtTime(1e-4,t+i),c.connect(h),h.connect(e.dest||n.master),c.start(t),c.stop(t+i+.05)}}Si(n,t,{curve:[[px((e.notes||[48])[0]-12),0]],dur:i,gain:(e.gain??.05)*1.6,attack:.03,release:i*.5,dest:e.dest})}},Dh=class{constructor(){this.ctx=null,this.on=!1,this.volume=.6,this.mix={music:!0,nature:!0},this.scene={},this._acc=0,this.birdTimer=1,this.cricketTimer=.5,this.hornTimer=4}get stream(){return this.dest?this.dest.stream:null}now(){return this._clock??this.ctx.currentTime}beginOffline(t,e=48e3){let i=["ctx","master","music","dest","white","brown","pink","wind","rain","rainLow","water","waterSwell","birdBus","bugBus","loops","lofiBus","roofBus","dripTimer","on","_acc","birdTimer","cricketTimer","hornTimer","_clock","_offline"];this._live=Object.fromEntries(i.map(s=>[s,this[s]])),this.loops={},this.lofiBus=null,this.roofBus=null,this._acc=0,this._offline=!0,this._clock=0,this._build(new OfflineAudioContext(2,Math.ceil(t*e),e)),this.master.gain.setValueAtTime(this.mix.nature?this.volume:0,0),this.music.gain.setValueAtTime(this.mix.music?this.volume:0,0),this.on=!0}async endOffline(){let t=await this.ctx.startRendering();return Object.assign(this,this._live),this._live=null,t}async start(){this.ctx||this._build(),this.ctx.state!=="running"&&await this.ctx.resume(),this.on=!0,this._mix(.4)}stop(){this.ctx&&(this.on=!1,this._mix(.25))}setVolume(t){this.volume=t,this.ctx&&this.on&&this._mix(.1)}_mix(t){let e=this.on?this.volume:0,i=this.now();this.master.gain.setTargetAtTime(this.mix.nature?e:0,i,t),this.music.gain.setTargetAtTime(this.mix.music?e:0,i,t)}prepare(t){(this._ahead||={})[t]||=this._fill(t,new Float32Array(48e3*4))}_noise(t,e=4){let i=this.ctx,s=Math.floor(i.sampleRate*e),r=i.createBuffer(1,s,i.sampleRate),o=r.getChannelData(0),a=this._ahead?.[t];if(a)for(let l=0;l<s;l+=a.length)o.set(a.subarray(0,Math.min(a.length,s-l)),l);else this._fill(t,o);return r}_fill(t,e){let i=e.length,s=0,r=0,o=0,a=0;for(let l=0;l<i;l++){let c=Math.random()*2-1;t==="brown"?(s=(s+.02*c)/1.02,e[l]=s*3.5):t==="pink"?(r=.99765*r+c*.099046,o=.963*o+c*.2965164,a=.57*a+c*1.0526913,e[l]=(r+o+a+c*.1848)*.18):e[l]=c*.5}return e}_loop(t,e){let i=this.ctx,s=i.createBufferSource();s.buffer=t,s.loop=!0;let r=s,o=e.map(([l,c,h])=>{let u=i.createBiquadFilter();return u.type=l,u.frequency.value=c,u.Q.value=h,r.connect(u),r=u,u}),a=i.createGain();return a.gain.value=0,r.connect(a),a.connect(this.master),s.start(0,Math.random()*t.duration),{src:s,gain:a,filters:o}}_lfo(t,e,i){let s=this.ctx.createOscillator();s.frequency.value=t;let r=this.ctx.createGain();return r.gain.value=e,s.connect(r),r.connect(i),s.start(),s}_build(t){let e=this.ctx=t||new(window.AudioContext||window.webkitAudioContext);this.master=e.createGain(),this.master.gain.value=0;let i=e.createDynamicsCompressor();i.threshold.value=-16,i.ratio.value=3,this.master.connect(i),this.music=e.createGain(),this.music.gain.value=0,this.music.connect(i),i.connect(e.destination),this.dest=e.createMediaStreamDestination?e.createMediaStreamDestination():null,this.dest&&i.connect(this.dest),this.white=this._noise("white"),this.brown=this._noise("brown"),this.pink=this._noise("pink"),this.wind=this._loop(this.brown,[["bandpass",420,.7]]),this._lfo(.07,160,this.wind.filters[0].frequency),this.rain=this._loop(this.white,[["highpass",900,.5],["lowpass",7e3,.4]]),this.rainLow=this._loop(this.pink,[["lowpass",900,.4]]),this.water=this._loop(this.brown,[["lowpass",520,.5]]),this.waterSwell=e.createGain(),this.waterSwell.gain.value=.65,this._lfo(.16,.35,this.waterSwell.gain),this.water.gain.disconnect(),this.water.gain.connect(this.waterSwell),this.waterSwell.connect(this.master),this.birdBus=e.createGain(),this.birdBus.gain.value=.5,this.birdBus.connect(this.master),this.bugBus=e.createGain(),this.bugBus.gain.value=.14,this.bugBus.connect(this.master)}_chirp(t,e,i,s){let r=this.ctx,o=r.createOscillator(),a=r.createGain();o.type="sine",o.frequency.setValueAtTime(e,t),o.frequency.exponentialRampToValueAtTime(e*(1.25+Math.random()*.3),t+i*.4),o.frequency.exponentialRampToValueAtTime(e*.88,t+i),a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(s,t+.012),a.gain.exponentialRampToValueAtTime(1e-4,t+i),o.connect(a),a.connect(this.birdBus),o.start(t),o.stop(t+i+.05)}_birdPhrase(){let t=this.now()+.02,e=2400+Math.random()*1800,i=2+Math.floor(Math.random()*4);for(let s=0;s<i;s++)this._chirp(t+s*(.09+Math.random()*.08),e*(.9+Math.random()*.25),.07+Math.random()*.06,.08+Math.random()*.06)}_cricket(t){let e=this.ctx,i=this.now()+.02,s=4300+Math.random()*500;for(let r=0;r<3;r++){let o=e.createOscillator(),a=e.createGain();o.frequency.value=s;let l=i+r*.055;a.gain.setValueAtTime(1e-4,l),a.gain.exponentialRampToValueAtTime(.3*t,l+.008),a.gain.exponentialRampToValueAtTime(1e-4,l+.035),o.connect(a),a.connect(this.bugBus),o.start(l),o.stop(l+.05)}}thunder(t=.6,e=.8){if(!this.ctx||!this.on)return;let i=this.ctx,s=this.now()+t,r=i.createBufferSource();r.buffer=this.brown;let o=i.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(320,s),o.frequency.exponentialRampToValueAtTime(90,s+3);let a=i.createGain();a.gain.setValueAtTime(1e-4,s),a.gain.exponentialRampToValueAtTime(1.4*e,s+.08),a.gain.exponentialRampToValueAtTime(.5*e,s+.6),a.gain.exponentialRampToValueAtTime(1e-4,s+3.6),r.connect(o),o.connect(a),a.connect(this.master),r.start(s,Math.random()*2),r.stop(s+3.8)}_foghorn(){let t=this.ctx,e=this.now()+.05,i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=420;let s=t.createGain();s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.16,e+.5),s.gain.setValueAtTime(.16,e+2),s.gain.exponentialRampToValueAtTime(1e-4,e+3.4),i.connect(s),s.connect(this.master);for(let r of[98,147]){let o=t.createOscillator();o.type="sawtooth",o.frequency.value=r,o.connect(i),o.start(e),o.stop(e+3.5)}}play(t,e={}){if(!this.ctx||!this.on)return;if(t==="thunder")return this.thunder(e.delay??.4,e.power??.8);let i=mx[t];i&&i(this,this.now()+.02+(e.delay||0),e)}setLoop(t,e){this.loopLevels=this.loopLevels||{},this.loopLevels[t]=e}_out(t=1){let e=this.ctx.createGain();return e.gain.value=t,e.connect(this.master),e}_echo(t=.38,e=.38,i=.45){let s=this.ctx,r=s.createGain(),o=s.createDelay(2);o.delayTime.value=t;let a=s.createGain();a.gain.value=e;let l=this._out(i);return r.connect(this.master),r.connect(o),o.connect(a),a.connect(o),o.connect(l),this._offline||setTimeout(()=>{try{r.disconnect(),o.disconnect(),a.disconnect(),l.disconnect()}catch{}},9e3),r}_burst(t,e,{buf:i=this.white,type:s="bandpass",freq:r=3e3,q:o=1,gain:a=.2,dest:l=this.master,offset:c}={}){let h=this.ctx,u=h.createBufferSource();u.buffer=i;let f=h.createBiquadFilter();f.type=s,f.frequency.value=r,f.Q.value=o;let p=h.createGain();p.gain.setValueAtTime(1e-4,t),p.gain.exponentialRampToValueAtTime(a,t+Math.min(.004,e*.2)),p.gain.exponentialRampToValueAtTime(1e-4,t+e),u.connect(f),f.connect(p),p.connect(l),u.start(t,c??Math.random()*(i.duration-e-.1)),u.stop(t+e+.02)}_ensureLoop(t){if(this.loops=this.loops||{},this.loops[t])return this.loops[t];let e=this.ctx,i=null;if(t==="traffic")i=this._loop(this.brown,[["lowpass",230,.5]]);else if(t==="hum")i=this._loop(this.pink,[["lowpass",320,.4]]);else if(t==="fire")i=this._loop(this.brown,[["highpass",140,.5],["lowpass",950,.5]]);else if(t==="vinyl")i=this._loop(this.white,[["highpass",3600,.6]]);else if(t==="howl"){i=this._loop(this.white,[["bandpass",620,9]]),this._lfo(.06,220,i.filters[0].frequency);let r=this._loop(this.white,[["bandpass",980,11]]);this._lfo(.045,260,r.filters[0].frequency),r.gain.disconnect(),r.gain.connect(i.gain),r.gain.gain.value=.8}else if(t==="cicadas"){i=this._loop(this.white,[["bandpass",5200,3]]);let r=e.createGain();r.gain.value=.5,this._lfo(46,.5,r.gain),i.gain.disconnect(),i.gain.connect(r),r.connect(this.master)}else if(t==="buzz"){let r=e.createOscillator();r.type="sawtooth",r.frequency.value=120;let o=e.createBiquadFilter();o.type="bandpass",o.frequency.value=240,o.Q.value=5;let a=e.createGain();a.gain.value=0,r.connect(o),o.connect(a),a.connect(this.master),r.start(),i={gain:a,filters:[o]}}else if(t==="lofi"){let r=this._out(0);r.disconnect(),r.connect(this.music),i={gain:r,filters:[]}}if(!i)return null;let s={traffic:.35,hum:.12,fire:.3,vinyl:.05,howl:.5,cicadas:.06,buzz:.05,lofi:1}[t]??.3;return this.loops[t]={...i,base:s,timer:0,beat:0},this.loops[t]}_lofiStep(t,e,i){let s=this.ctx,r=60/72,o=Math.floor(t.beat/4)%4,a=t.beat%4;if(!this.lofiBus){let c=s.createBiquadFilter();c.type="lowpass",c.frequency.value=1700;let h=s.createGain();h.gain.value=.85,this._lfo(4.2,.12,h.gain),c.connect(h),h.connect(t.gain),this.lofiBus=c}let l=[[50,53,57,60,64],[43,53,59,62,65],[48,52,55,59,62],[45,52,55,60,64]];if(a===0&&mx.chord(this,i,{notes:l[o],dur:r*4-.1,gain:.05*e,dest:this.lofiBus}),a===0||a===2){let c=s.createOscillator(),h=s.createGain();c.frequency.setValueAtTime(110,i),c.frequency.exponentialRampToValueAtTime(42,i+.18),h.gain.setValueAtTime(1e-4,i),h.gain.exponentialRampToValueAtTime(.32*e,i+.01),h.gain.exponentialRampToValueAtTime(1e-4,i+.35),c.connect(h),h.connect(t.gain),c.start(i),c.stop(i+.4)}return(a===1||a===3)&&this._burst(i,.06,{freq:1900,q:2,gain:.07*e,dest:t.gain}),this._burst(i,.03,{type:"highpass",freq:7e3,gain:.025*e,dest:t.gain}),this._burst(i+r/2,.03,{type:"highpass",freq:7e3,gain:.018*e,dest:t.gain}),t.beat++,r}_updateLoops(t){if(!this.loopLevels)return;let e=this.now();for(let[i,s]of Object.entries(this.loopLevels)){let r=s>0?this._ensureLoop(i):this.loops?.[i];if(r&&(r.gain.gain.setTargetAtTime(i==="lofi"?s>0?1:0:s*r.base,e,.4),!(s<=0)&&(r.timer-=t,!(r.timer>0))))if(i==="fire"){let o=1+Math.floor(Math.random()*3);for(let a=0;a<o;a++)this._burst(e+Math.random()*.1,.008+Math.random()*.02,{freq:1500+Math.random()*3500,q:.8,gain:(.05+Math.random()*.22)*s});r.timer=.03+Math.random()*.18}else if(i==="vinyl")this._burst(e,.004,{type:"lowpass",freq:2200,gain:(.04+Math.random()*.1)*s}),r.timer=.15+Math.random()*.8;else if(i==="lofi"){for((!r.next||r.next<e)&&(r.next=e+.08);r.next<e+.4;)r.next+=this._lofiStep(r,s,r.next);r.timer=.1}else r.timer=1}}_roofRain(t,e,i=1){let s=this.ctx;if(!this.roofBus){let l=s.createBiquadFilter();l.type="lowpass",l.frequency.value=2600,l.Q.value=.7;let c=s.createBiquadFilter();c.type="peaking",c.frequency.value=420,c.Q.value=1.1,c.gain.value=5,l.connect(c),c.connect(this.master),this.roofBus=l}let r=this.now(),o=Math.round(e*60*t*(.8+Math.random()*.4));for(let l=0;l<o;l++)this._burst(r+Math.random()*t,.006+Math.random()*.016,{type:"bandpass",freq:600+Math.random()*2e3,q:3+Math.random()*6,gain:(.03+Math.random()*.06)*e*i,dest:this.roofBus});let a=Math.random()<e*t*6?1+Math.floor(Math.random()*2):0;for(let l=0;l<a;l++)this._burst(r+Math.random()*t,.05+Math.random()*.03,{buf:this.brown,type:"bandpass",freq:160+Math.random()*220,q:4,gain:.16*e*i,dest:this.roofBus});this.dripTimer=(this.dripTimer??.7)-t,this.dripTimer<=0&&(Si(this,r+.01,{curve:[[1450+Math.random()*250,0],[680,.05]],dur:.08,gain:.05*e*i,attack:.002,release:.06,dest:this.roofBus}),this.dripTimer=.55+Math.random()*.8),Math.random()<.45*e&&this._burst(r+Math.random()*t,.004,{type:"bandpass",freq:3400+Math.random()*1500,q:9,gain:.03*e*i})}update(t,e){if(!this.ctx||!this.on||(this._acc+=t,this._acc<.1))return;let i=this._acc;this._acc=0,this._updateLoops(i);let s=e.cur,r=this.now(),o=(u,f)=>u.setTargetAtTime(f,r,.5),a=this.scene.rain==="roof",l=this.scene.rainLevel??1;o(this.wind.gain.gain,(.05+s.wind*.32)*(a?.3:1)),o(this.rain.gain.gain,s.rain*(a?.05:.2)*l),o(this.rain.filters[0].frequency,a?240:900),o(this.rain.filters[1].frequency,a?1300:7e3),o(this.rainLow.gain.gain,(s.rain*.16+s.storm*.14)*(a?1.35:1)*l),a&&s.rain>.04&&this._roofRain(i,s.rain,l),o(this.water.gain.gain,(this.scene.water??0)*.35);let c=e.daylight*(1-s.rain)*(1-s.storm)*(1-s.snow*.7)*(this.scene.birds??1);this.birdTimer-=i,this.birdTimer<=0&&(Math.random()<c&&this._birdPhrase(),this.birdTimer=1.2+Math.random()*3.5);let h=e.night*(1-s.rain)*(1-s.snow)*(1-s.storm)*(this.scene.crickets??1);this.cricketTimer-=i,this.cricketTimer<=0&&(h>.3&&this._cricket(h),this.cricketTimer=.4+Math.random()*.5),s.fog>.5&&(this.scene.foghorn??0)>0&&(this.hornTimer-=i,this.hornTimer<=0&&(this._foghorn(),this.hornTimer=14+Math.random()*10))}};var Ds=(n,t)=>n+Math.random()*(t-n),gx=(n,t,e)=>Math.min(e,Math.max(t,n)),H3=[{f:4420,pan:-.6,g:1,beat:.47},{f:4720,pan:.65,g:.6,beat:.53},{f:4080,pan:.1,g:.35,beat:.61}],V3=[{f:128,k:1,pan:-.3,g:1,beat:.4},{f:104,k:.84,pan:.55,g:.7,beat:.46},{f:152,k:1.24,pan:.85,g:.45,beat:.35},{f:117,k:.94,pan:-.85,g:.4,beat:.43}];function xx(){let n=new Dh;n.volume=.3,n.scene={water:.7,birds:.8,crickets:0,foghorn:0,rainLevel:.22},n.setLoop("lofi",.55);let t=(y,m,d,w,{type:x="sine",delay:v=0,mid:E}={})=>{if(!n.ctx||!n.on||!n.mix.nature)return;let _=n.now()+.01+v,S=n.ctx.createOscillator(),I=n.ctx.createGain();S.type=x,S.frequency.setValueAtTime(y,_),E&&S.frequency.exponentialRampToValueAtTime(E,_+d*.35),S.frequency.exponentialRampToValueAtTime(m,_+d),I.gain.setValueAtTime(1e-4,_),I.gain.exponentialRampToValueAtTime(w,_+Math.min(.02,d*.2)),I.gain.exponentialRampToValueAtTime(1e-4,_+d),S.connect(I).connect(n.master),S.start(_),S.stop(_+d+.05)},e=null,i=0;function s(){if(!n.ctx||!n.on){e=null;return}if(!e||e.ctx!==n.ctx){let y=n.ctx.createBufferSource(),m=n.ctx.createBiquadFilter(),d=n.ctx.createGain();y.buffer=n.pink,y.loop=!0,m.type="lowpass",m.frequency.value=620,d.gain.value=0,y.connect(m).connect(d).connect(n.master),y.start(),e={ctx:n.ctx,g:d}}e.g.gain.setTargetAtTime(i*.06,n.now(),.8)}let r={bugs:.05,frogs:.42,near:1},o=[...H3.map(y=>({...y,bug:!0})),...V3].map(y=>({...y,on:0,off:Ds(.5,6),next:0})),a=null;function l(y,m,d){let w=n.ctx.createOscillator(),x=n.ctx.createGain();w.frequency.value=y.f*Ds(.995,1.005),x.gain.setValueAtTime(1e-4,m);for(let v=0;v<4;v++){let E=m+v*.025;x.gain.setValueAtTime(1e-4,E),x.gain.exponentialRampToValueAtTime(d*(v?1:.5),E+.007),x.gain.exponentialRampToValueAtTime(1e-4,E+.021)}w.connect(x).connect(y.out),w.start(m),w.stop(m+.13)}function c(y,m,d){let w=n.ctx.createOscillator(),x=n.ctx.createBiquadFilter(),v=n.ctx.createBiquadFilter(),E=n.ctx.createGain(),_=n.ctx.createGain(),S=y.f*Ds(.96,1.05),I=_.gain;w.type="sawtooth",w.frequency.setValueAtTime(S*.92,m),w.frequency.linearRampToValueAtTime(S*1.1,m+.07),w.frequency.linearRampToValueAtTime(S*.88,m+.23),x.type=v.type="bandpass",x.Q.value=4,v.Q.value=6,v.frequency.value=3150*y.k,E.gain.value=.5,x.frequency.setValueAtTime(1250*y.k,m),x.frequency.linearRampToValueAtTime(1950*y.k,m+.08),x.frequency.linearRampToValueAtTime(1400*y.k,m+.22),I.setValueAtTime(1e-4,m),I.exponentialRampToValueAtTime(d*.7,m+.014),I.exponentialRampToValueAtTime(d*.16,m+.068),I.exponentialRampToValueAtTime(d,m+.1),I.exponentialRampToValueAtTime(1e-4,m+.25),w.connect(x).connect(_),w.connect(v).connect(E).connect(_),_.connect(y.out),w.start(m),w.stop(m+.28)}function h(y,m){if(!n.ctx||!n.on)return;if(a?.ctx!==n.ctx){a={ctx:n.ctx,out:n.ctx.createGain()},a.out.gain.value=0,a.out.connect(n.master);for(let v of o){let E=n.ctx.createBiquadFilter(),_=n.ctx.createStereoPanner?.();E.type="lowpass",E.frequency.value=v.bug?9e3:2600+3e3*v.g,v.out=E,_?(_.pan.value=v.pan,E.connect(_).connect(a.out)):E.connect(a.out)}}let d=m.cur,w=gx((m.night-.5)/.4,0,1)*(1-d.snow)*(1-d.storm);if(a.out.gain.setTargetAtTime(w*r.near,n.now(),.8),w<.05)return;let x=o.some(v=>!v.bug&&v.on>0);for(let v of o){if(v.on<=0){(v.off-=y*(x&&!v.bug?3:1))<0&&(v.on=v.bug?Ds(5,13):Ds(1.2,4.2),v.next=0);continue}if(v.on-=y,v.on<=0&&(v.off=v.bug?Ds(2.5,9):Ds(5,17)),(v.next-=y)>0)continue;v.next=v.beat*Ds(.94,1.1);let E=v.bug?r.bugs*gx(1-d.rain*2.5,0,1):r.frogs*(1-.25*d.rain);E>.001&&(v.bug?l:c)(v,n.now()+.03,E*v.g*Ds(.8,1))}}let u=null;function f(){return!n.ctx||!n.mix.nature?Promise.resolve(null):u||=fetch(Yi("sound/owl.mp3")).then(y=>{if(!y.ok)throw new Error(y.status);return y.arrayBuffer()}).then(y=>n.ctx.decodeAudioData(y)).catch(()=>u=null)}async function p(){let y=n.ctx&&n.on&&n.mix.nature&&await f();if(!y||!n.on)return;let m=n.ctx,d=n.now()+.04,w=m.createGain();w.gain.value=.17*r.near,w.connect(n.master);for(let[x,v]of[[0,1],[6.6,.85]]){let E=m.createBufferSource(),_=m.createGain();E.buffer=y,_.gain.value=v,E.connect(_).connect(w),E.start(d+x)}}let g=(y,m,d)=>{n.ctx&&n.on&&n.mix.nature&&n._burst(n.now()+.01+y,m,d)};return{amb:n,wild:r,wake(y,m=y){(y||m)&&!n.on&&this.set(y,m)},chores:["white","brown","pink"].map(y=>()=>{n.ctx||n.prepare(y)}),set(y,m=y){n.mix={music:!!y,nature:!!m},y||m?n.start():n.stop()},update(y,m){n.update(y,m),s(),h(y,m)},inside(y){Object.assign(n.scene,y?{water:.25,birds:.25,rainLevel:.1}:{water:.7,birds:.8,rainLevel:.22}),r.near=y?.4:1},falls(y){i=y},deep(){t(62,44,2.8,.09,{mid:70}),t(124,90,2.4,.035,{delay:.15,mid:138}),g(.2,2.2,{buf:n.pink,type:"lowpass",freq:260,gain:.1})},wave(y=1){t(150,48,.7,.16*y),g(0,1.5,{buf:n.pink,type:"lowpass",freq:1100,gain:.34*y}),g(.12,1.1,{buf:n.pink,type:"highpass",freq:1800,gain:.07*y})},thump(){t(96,58,.24,.13)},hoot:p,fetchOwl:f,tick(){t(880,760,.05,.05,{type:"triangle"})},no(){t(260,190,.14,.07,{type:"triangle"})},coin(y=!1){t(1180,1180,.07,.05,{type:"triangle"}),t(1580,1580,y?.28:.16,.055,{type:"triangle",delay:.06})},cast(){n.play("whoosh",{dur:.45,gain:.5})},plop(y=1){t(420,130,.16,.2*y),g(0,.22,{buf:n.pink,type:"lowpass",freq:1500,gain:.28*y}),t(700,1200,.07,.05,{delay:.12})},nibble(){t(520,380,.07,.12)},bite(){t(660,660,.1,.12,{type:"triangle"}),t(990,990,.16,.14,{type:"triangle",delay:.09})},reel(){g(0,.012,{freq:2500,q:3,gain:.07})},drag(){g(0,.014,{freq:1500,q:5,gain:.13})},snap(){g(0,.05,{type:"highpass",freq:2200,gain:.3}),t(360,170,.5,.1,{type:"triangle",delay:.08})},meow(){t(560,430,.42,.07,{type:"sawtooth",mid:860}),t(1120,860,.4,.03,{mid:1720})},caught(y){[60,64,67,72,76,79].slice(0,3+y).forEach((d,w)=>n.play("chord",{notes:[d],dur:1.6,gain:.05,delay:w*.1}))}}}var G3={r:"#e24a33",w:"#f7f1e0",d:"#fff6e0",y:"#f8cf3a",s:"#e0a92c",o:"#ee7f2c",k:"#1c1620",b:"#7a5230",c:"#c98a42",t:"#a86c2e",g:"#5fa548",l:"#8cc868",m:"#3f7f35",p:"#f590b6",q:"#ffd9e6",e:"#e2383e",f:"#ffe08a"},yx={red:[".d.","rrr","rrr","rrr","www","www"],acorn:["..b..",".bbb.","bbbbb","bbbbb",".ccc.",".cct.","..c.."],duck:["....yyy..","....ykyoo","s...yyy..","yyyyyyyy.","yyssyyyy.",".yyyyyy.."],berry:["..g..","ggggg","efeee","eeefe",".eee.","..e.."],frog:[".w...w.","gkg.gkg","ggggggg","gmmmmmg",".lllll."],lotus:["...q...",".q.p.q.",".pqpqp.","pqpppqp","ggggggg"],star:["...y...","..yyy..","yyyyyyy",".ykyky.",".yyyyy.",".ys.sy."]};function vx(n,t,e,i,s,r){let o=yx[t]||yx.red,a=o[0].length,l=o.length,c=Math.round(s/3*l);if(t==="star"&&r>.1&&s<3){let h=n.createRadialGradient(e,i-3,1,e,i-3,17);h.addColorStop(0,`rgba(255,214,110,${.5*r})`),h.addColorStop(1,"rgba(255,214,110,0)"),n.fillStyle=h,n.fillRect(e-17,i-20,34,34)}for(let h=0;h<l-c;h++)for(let u=0;u<a;u++){let f=G3[o[h][u]];f&&(n.fillStyle=f,n.fillRect(e-(a>>1)+u,i-l+1+h+c,1,1))}}var W3=[".ooo.","oymyo","oyoyo","oyyyo",".ooo."],Ax={o:"#c9791f",y:"#ffd45e",m:"#fff3c0"};function wx(n,t,e,i){n.globalAlpha=i,W3.forEach((s,r)=>[...s].forEach((o,a)=>{Ax[o]&&(n.fillStyle=Ax[o],n.fillRect(t-2+a,e-2+r,1,1))})),n.globalAlpha=1}var mn=640,Lh=164,sa=196,Ze=new Int32Array(mn*sa),hl=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),hr=(n,t,e)=>{let i=hl((e-n)/(t-n));return i*i*(3-2*i)},mi=(n,t,e)=>{let i=s=>Math.round((n>>s&255)*(1-e)+(t>>s&255)*e)<<s;return i(16)|i(8)|i(0)},ll=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},al=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=hr(0,1,n-e),r=hr(0,1,t-i),o=ll(e,i),a=ll(e+1,i),l=ll(e,i+1),c=ll(e+1,i+1);return o+(a-o)*s+(l-o)*r+(o-a-l+c)*s*r},bx={meok:{len:296,half:30,body:.9,sway:.032,wave:4.4,wide:[[0,.62],[.03,.78],[.08,.94],[.15,1],[.27,.95],[.38,.74],[.52,.53],[.7,.36],[.84,.24],[.9,.2]]},mir:{len:272,half:25,body:.74,sway:.044,wave:3.5,wide:[[0,.3],[.03,.47],[.08,.72],[.16,.92],[.27,1],[.4,.92],[.54,.68],[.66,.42],[.74,.3]]}},cl=(n,t)=>{let e=n.wide,i=0;for(;i<e.length-2&&t>e[i+1][0];)i++;let[s,r]=e[i],[o,a]=e[i+1],l=hl((t-s)/(o-s));return n.half*(r+(a-r)*l)*Math.sqrt(1-(1-hl(t/.024))**2)},Kr=224,Qr=41,Ad={};function Mx(n){if(Ad[n])return Ad[n];let t=new Int32Array(Kr*Qr),e=bx[n];for(let i=0;i<Qr;i++)for(let s=0;s<Kr;s++){let r=(s+.5)/Kr,o=(i-(Qr-1)/2)/((Qr-1)/2),a=Math.abs(o),l=r*e.len,c=o*cl(e,r),h;if(n==="meok"){let p=al(l*.055+2.4*al(l*.03,c*.07+5),c*.085+3)*.7+.3*al(l*.16,c*.2+9),g=al(l*.1+40,c*.17)*.65+.35*al(l*.33,c*.4);h=mi(1317926,2964297,hr(.15,.95,a)),p>.56?h=mi(h,6585230,.55*hr(.56,.66,p)):p<.42&&(h=mi(h,659222,.6)),r>.15&&r<.8&&g>.56+a*.42&&(h=mi(h,g>.7?10465877:6125620,.85)),o<-.2&&o>-.46&&(h=mi(h,10335428,.42*(r<.86?1:0))),a>.9&&(h=mi(h,9675176,.3));for(let y of[.5,.525,.552])o>.12&&o<.86&&Math.abs(r-y-o*.045)<.0045&&(h=13618365)}else{let p=Math.round(c/5),g=l/7+(p&1)*.5,y=Math.floor(g),m=g-y,d=ll(y,p+70),w=Math.max(Math.abs(m-.5)*2,Math.abs(c/5-p)*1.7);h=mi(1781602,1931916,hr(.12,.7,a)),d>.965-a*a*.42&&(h=d>.975?16773296:mi(15312172,16172114,d)),w>.86?h=mi(h,924474,.5):m>.25&&m<.55&&(h=mi(h,13169898,.22)),o<-.24&&o>-.46&&r>.19&&(h=mi(h,10479328,.28)),r<.19&&(h=mi(1850480,4168858,hr(.1,.8,a)),Math.abs(r-.185)<.006&&a>.3&&(h=1188679),a>.82&&(h=15181619)),a<.13&&r>.29&&(h=Math.floor(l/3)%2?13191714:15902266),a>.88&&r>=.19&&(h=mi(h,15976028,.7))}let u=1+(n==="meok"?.42:.24)*Math.exp(-(((o+.32)/.24)**2))-.24*hr(.45,1,o),f=p=>Math.min(255,Math.round((h>>p&255)*(Math.round(u*9)/9)))<<p;t[i*Kr+s]=f(16)|f(8)|f(0)}return Ad[n]=t}function _x(n,t,e,i){let s=bx[n],r=[[t,e/yi]],o=-Math.cos(i),a=-Math.sin(i);for(let E=1;E*3<s.len+30;E++)r.push([t+o*E*3,e/yi+a*E*3]);let l=s.len+14,c=new Float32Array(l),h=new Float32Array(l),u=new Float32Array(l),f=new Float32Array(l),p=[],g=[],y=-1;function m(E,_,S){let I=0,M=E,b=_,D=0;for(let N=0;N<l;N++){for(;I<r.length;){let[j,L]=r[I],X=Math.hypot(j-M,L-b);if(X+D>=1){let F=(1-D)/X;M+=(j-M)*F,b+=(L-b)*F,D=0;break}D+=X,M=j,b=L,I++}c[N]=N?M:E,h[N]=N?b:_}for(let N=0;N<l;N++){let j=Math.max(0,N-7),L=Math.min(l-1,N+7),X=c[L]-c[j],F=h[L]-h[j],T=Math.hypot(X,F)||1;u[N]=-F/T,f[N]=X/T}for(let N=l-1;N>=0;N--){let j=N/s.len,L=Math.sin(j*s.wave-S)*s.len*s.sway*(.12+j*j*1.5);c[N]+=u[N]*L,h[N]+=f[N]*L}}let d=(E,_,S)=>{let I=E*s.len,M=hl(Math.round(I),0,l-1),b=I<0?I:0,D=Math.round(c[M]+u[M]*_+(b?-f[0]*-b:0)),N=Math.round((h[M]+f[M]*_+(b?u[0]*-b:0))*yi)-Lh;D>=0&&N>=0&&D<mn&&N<sa&&(Ze[N*mn+D]=S)},w=(E,_,S=0)=>{for(let I=0;I<=60;I++){let[M,b]=E(I/60);d(M,b,typeof _=="function"?_(I/60):_),S&&I/60<S&&d(M,b+1,typeof _=="function"?_(I/60):_)}};function x(E){let _=Mx(n),S=n==="meok",I=S?[5003362,2831423,7701132]:[15902266,11616287,16767370];Ze.fill(-1);for(let b of[-1,1])for(let[D,N,j,L]of S?[[.19,.13,.95,.1],[.42,.055,.85,.05]]:[[.21,.17,.9,.14],[.43,.1,.85,.08],[.6,.075,.6,.05]]){let X=s.len*N,F=.5+L*Math.sin(E*.7+b),T=cl(s,D)*j;for(let A=0;A<=X;A+=.7)for(let B=0;B<=1;B+=.6/(A+4)){let H=F+B*.85,W=A*(1-.28*B);d(D+Math.sin(H)*W/s.len,b*(T+Math.cos(H)*W),B*9%1<.28?I[1]:A/X>.84?I[2]:I[0])}}if(!v.lift)for(let b=0;b<=1;b+=.6/(s.len*(1-s.body))){let D=cl(s,s.body)*.9,N=S?D+s.half*.42*Math.sin(Math.min(1,b*1.25)*1.57)*(1-.35*hr(.8,1,b)):D+s.half*1.18*b**.85,j=.86+.14*Math.sin(E);for(let L=-N;L<=N;L+=.6)(S||Math.abs(L)>(b-.42)*N*1.35)&&d(s.body-.012+b*(1.012-s.body),L*j,(L/N+1)*(S?5:7)%1<.26?I[1]:b>.88?I[2]:I[0])}for(let b of[-1,1])for(let[D,N,j,L]of S?[[.34,46,.24,.9],[.2,26,.13,1.3]]:[[.2,34,.13,1],[.12,18,.05,1.4]])w(X=>[.012-.05*Math.sin(X*3.1)*(1-X*.5)+j*X*X,b*(s.half*D+N*X**.8+5*X*Math.sin(E*.6*L+X*4+b))],X=>S?X>.4?16054260:12108488:X>.5?16771496:15243828,S?.6:.3);let M=Math.round(s.body*s.len);for(let b=0;b<=M;b+=.55){let D=b/s.len,N=cl(s,D),j=Math.min(Kr-1,Math.floor(D*Kr)),L=.55;for(let X=-N;X<=N;X+=L)d(D,X,_[Math.min(Qr-1,Math.max(0,Math.round(X/Math.max(.5,N)*((Qr-1)/2)+(Qr-1)/2)))*Kr+j])}if(S){for(let[b,D]of[.24,.29,.35,.41,.47,.54,.6].entries())for(let N=-1;N<=1;N++){let j=Math.sin(E*.5+b+N)*3;w(L=>[D+N*.008+L*.045,N*3+j*L+N*5*L],L=>L>.7?12833900:L>.3?8626755:5073710)}for(let[b,D]of[[.312,3],[.41,-4],[.5,2],[.565,-3]]){for(let[N,j]of[[-1,0],[1,0],[0,-1.7],[0,1.7]])d(b+N/s.len,D+j,16777215);d(b,D,16764746)}}else for(let b of[-1,1])w(D=>[.135+.07*D,b*(5+9*D**.8)],D=>D>.6?16773312:13666874,.8),w(D=>[.165+.03*D,b*(9+7*D)],15978374);for(let b of[-1,1]){let D=S?.066:.078,N=b*cl(s,D)*(S?.8:.78);for(let[j,L]of[[-1,0],[0,0],[1,0],[0,1],[0,-1],[-1,1],[1,1],[1,-1],[-1,-1]])d(D+j/s.len,N+L*1.2,15771706);d(D,N,658707),d(D+1/s.len,N,658707)}for(let b=mn;b<mn*sa-mn;b++)Ze[b]===-1&&(Ze[b-1]>=0&&Ze[b+1]>=0?Ze[b]=Ze[b-1]:Ze[b-mn]>=0&&Ze[b+mn]>=0&&(Ze[b]=Ze[b-mn]));for(let b=mn;b<mn*sa-mn;b++)Ze[b]===-1&&(Ze[b-1]>=0||Ze[b+1]>=0||Ze[b-mn]>=0||Ze[b+mn]>=0)&&(Ze[b]=-2);for(let b=0;b<mn*sa;b++)Ze[b]===-2&&(Ze[b]=S?396050:924216);p.length=g.length=0;for(let b=0;b<sa;b++)for(let D=0;D<mn;){let N=Ze[b*mn+D];if(N<0){D++;continue}let j=1,L=1;for(;D+j<mn&&Ze[b*mn+D+j]===N;)j++;p.push(D,b+Lh,j,N),!g.length||g[g.length-2]!==b+Lh||g[g.length-3]+g[g.length-1]!==D?g.push(D,b+Lh,j):g[g.length-1]+=j,D+=j}}let v={id:n,runs:p,shade:g,lift:!1,move(E,_){let S=_/yi,[I,M]=r[0];if(Math.hypot(E-I,S-M)<1.6)return;r.unshift([E,S]);let b=0;for(let D=1;D<r.length;D++)if(b+=Math.hypot(r[D][0]-r[D-1][0],r[D][1]-r[D-1][1]),b>s.len+40){r.length=D+1;break}},pose(E,_,S,I){let M=Math.floor(I*12);M!==y&&(y=M,m(E,_/yi,S),x(S))},at(E){let _=hl(Math.round(E*s.len),0,l-1);return[c[_],h[_]*yi]}};return v}var vd=n=>{Mx(n)};var os=640,Ls=360,la=3,xn=n=>document.getElementById(n),ca=xn("stage"),q3=xn("world"),Wh=xn("over"),_e=Wh.getContext("2d"),Te=(n,t,e)=>Math.min(e,Math.max(t,n)),Vt=(n,t)=>n+Math.random()*(t-n),ha=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),fl=2,on=null,ul=matchMedia("(pointer: coarse)");function qh(){let n=window.devicePixelRatio||1,t=Math.min(innerWidth*n/os,innerHeight*n/Ls),e=!!on?.mini,i=!!on?.handy,s=t>=1&&!ul.matches&&!e&&!i;fl=(s?Math.floor(t):t)/n,document.documentElement.style.setProperty("--s",`${fl}px`);let r=s?Math.floor(Math.floor(t)*4/3):ul.matches?Math.min(Math.round(t*4/3),Math.floor(innerWidth*n/540),Math.floor(innerHeight*n/256)):t*4/3;if(document.body.classList.toggle("soft",!ul.matches&&Math.abs(t-Math.round(t))>.01&&!s),document.documentElement.style.setProperty("--u",`${e?Math.max(innerWidth<400?.8:1,t/n):(s||ul.matches?Math.max(1,r):r)/n}px`),document.documentElement.style.setProperty("--c",`${(ul.matches?Math.max(1,Math.round(n)):Math.max(1,Math.floor(r/2)))/n}px`),document.documentElement.style.setProperty("--p",`${Math.max(1,Math.floor(Math.min(1.6,(innerWidth-24)/228)*n)/n)}px`),i&&!e){let o=os*fl,a=Ls*fl,l=xn("hud"),c=(l.offsetWidth+xn("bank").offsetWidth)/(parseFloat(getComputedStyle(l).getPropertyValue("--s"))||1)+10,h=f=>Math.max(1,n>1?Math.floor(f*n)/n:f<2?Math.floor(f*4)/4:Math.floor(f)),u=h(Math.min(o/482,a/275));for(let[f,p]of[["--u",u],["--c",h(u*.7)],["--h",h(o/(c>100?c:372))]])document.documentElement.style.setProperty(f,`${p}px`)}else document.documentElement.style.removeProperty("--h")}addEventListener("resize",qh);addEventListener("visibilitychange",()=>{la=3,zh&&!document.hidden&&!wi.on&&!Yh&&wi.lost()});qh();var Y3=Ii&&!pr?await Np():"",Pt=Ep(),je=()=>{Pt.moon=se.night,Sp(Pt)};async function X3(){let n=new Image,t=document.createElement("canvas");return n.src=Yi("art/app-icon.png"),await n.decode(),t.width=t.height=256,t.getContext("2d").drawImage(n,0,0),t.toDataURL("image/png")}var zh=!1,Yh=!1,Rx=[];on=Wp({stage:ca,icon:Hi,sketch:X3,tick:n=>Fd(n),say:(n,t)=>{zh?Ht.toast({title:n,sub:t,hot:!0}):Rx.push([n,t])},tint:()=>Ht.tint(),sound:{get music(){return Pt.music},get nature(){return Pt.sound},flip:n=>Ix(n)},keep:()=>je(),doze(){je(),Cx()},change(){qh(),la=3,zh&&(Ht.tint(!1),on.mini&&(Ht.close(),Ht.haul(null)),on.small?ln.play=-1e9:(ln.any=ln.play=performance.now(),Pt.auto||(C.auto=!1,C.down=!1)))}});function Cx(){wi.on=!1,Yh=!0,Ht.close(),Xt.set(!1)}wi.lost=()=>{document.hidden||Yh||(Cx(),on.away())};var Dd=()=>Pt.auto||on.small;function Ix(n){let t=n==="music"?"music":"sound",e=n==="music"?"음악":"배경소리";Pt[t]=!Pt[t],je(),Xt.set(Pt.music,Pt.sound),Ht.toast({title:`${e}${n==="music"?"을":"를"} ${Pt[t]?"켰어요":"껐어요"}`,mark:{music:["nomusic","music"],sound:["mute","sound"]}[t][+Pt[t]]})}var Cd=n=>{Pt.done[n]||(Pt.done[n]=1,je())};ja(Pt.place);var xl=n=>xn("loading").style.setProperty("--k",n),yl=[performance.now()],Vi={n:0,t:0,fps:0,worst:0},Zr=G1(),Xt=xx();Zr.enter();xl(.15);await rl();var se=H1(xn("lake"),Zr,Xt),ye=se.env;se.dress(Pt.use);se.place(Pt.use.props);se.enter(we());yl.push(performance.now());xl(.4);await rl();await se.ready();xl(.8);await Zr.ready;yl.push(performance.now());xl(.9);await rl();var Mn=j1(os,Ls),K3=(n,t)=>{let[e,i]=Ps(n,t);return Za(e,i)?-1:pn(e,i)>.02?1:0},Q3=n=>{let t=(n-os/2)/il;return t>He.x[0]&&t<He.x[1]?Ce(t,0,Xn(t))[1]:null},J3=()=>{let n=se.crowns;Mn.season(Hr().leaf,n&&{crowns:n,under:K3,lip:Q3}),Xt.falls(we()==="valley"&&!cn()?1:0),Xt.inside(cn())};se.onSplash=(n,t,e)=>an(n,t,e);function an(n,t,e){se.splash(n,t,e);let[i,s]=Ce(n,0,t);Mn.splash(i,s,e)}ye.setHour(17.4);se.night=Pt.moon;ye.dayLength=420;ye.cycle=!0;ye.setWeather("clear",!0);var C={state:"idle",t:0,st:0,down:!1,pressed:!1,released:!1,aim:{x:0,z:.5,key:!1},lure:{x:0,z:0,y:0},from:null,to:{x:0,z:0},rod:55,bend:0,fish:[],suitor:null,fight:null,wait:0,reelT:0,shake:0,jump:9,climb:14,auto:!1,ai:{t:0,hold:0,move:40},land:null,happy:0,skyT:70,gain:null,moving:!1,shot:null,tag:null,saveT:20,koiT:15,big:null,float:null,show:null,slap:null,hold:!1,passT:0},gn=n=>{C.state=n,C.st=0},wd=n=>Math.hypot(n.x-ve.x,n.z-ve.z);function Z3(n,t){let e=n-ve.x,i=t-ve.z,s=Math.hypot(e,i)||1;for(let r=Te(s,1.7,26);r>1.2;r-=.15){let o={x:ve.x+e/s*r,z:ve.z+i/s*r};if(pn(o.x,o.z)>.12)return o}return{x:ve.x+1.7,z:ve.z-.2}}var j3={night:6,dawn:11.5,day:18.4,dusk:22.5},bd=["clear","cloudy","rain","snow","fog"],Ht=dx({save:Pt,sound:Xt,speed(){let n=r=>(r/1e3).toFixed(1),[t,e,i,s]=yl;return[`켜는 데 ${n(s)}초 걸렸어요`,`받기 ${n(t)} · 풍경 ${n(e-t)} · 그래픽 ${n(i-e)} · 첫 장 ${n(s-i)}`,`1초에 ${Math.round(Vi.fps)}장 · 가장 긴 멈춤 ${(Vi.worst/1e3).toFixed(2)}초`]},onPhase(){ye.goToHour(j3[Xi(ye.hour)],3)},onWeather(){se.changeSky(bd[(bd.indexOf(ye.weather)+1)%bd.length],15),C.skyT=180},onAuto(){Pt.auto=!Pt.auto,je(),C.down=!1,C.auto=Pt.auto,C.ai.t=.6,ln.play=Pt.auto?-1e9:performance.now(),pl()},onSound:n=>Ix(n),onFloat(){pl(),on.press()},onArm(){on.arm()},onToast(n,t,e){on.tell(n,t,e)},onTint(n,t){Pt.tint=n,kx(),t&&je()},onWidth(){on.handy&&!on.mini&&qh()},onOpen(){C.down=!1,C.released=!1,la=3,pl()},onChange(){la=3,Us(),Xh(),je(),se.dress(Pt.use),se.place(Pt.use.props)},onTrip(n){gl(n)},onBasket(){nx(Pt),je(),Ld(),Xt.coin(!0)},onDev:Ux,onHatch:Px,onReplay(n){let t=so[n],e=()=>Qx(t.id);Ht.close(),cn()||we()!==t.at?gl(t.at,e):e()}}),kx=()=>document.documentElement.style.setProperty("--tint",Pt.tint);kx();var Ld=()=>{for(let n of C.fish)n.veil=!!n.sp.hidden&&!Pt.log[n.sp.id]};function Px(){let n=Ht.bornOpen?null:rp(Pt);if(n){if(n.packed)return Xt.no(),Ht.toast({egg:!0,title:"보관함까지 가득 찼어요",sub:"자리를 비우면 알이 깨어나요"});je(),Us(),Xh(),Ht.born(n)}}var Md="";function fr(n){if(!Pt.own.yard)return;Fl(Pt)&&(je(),Ht.toast({koi:Pt.koi.list[0].g,title:"마당 연못에 비단잉어 두 마리가 왔어요",sub:"함께 두면 알을 낳아요"}));let t=io(Pt.koi);ip(Pt,n);let e=Pt.koi,i=io(e),s=[e.eggs.length,i,e.list.length,e.pair].join();s!==Md&&(Md!==""&&i>t&&!cn()&&!Ht.now&&(Ht.toast({egg:!0,title:"알이 깨어나려고 해요",sub:"마당 연못에서 깨워 주세요"}),Xt.nibble()),Md=s,Us(),Ht.pondChanged())}var Dx={};function Xh(n=8){let t=Pt.koi,e=new Set;for(let i of C.fish)i.who?.i&&(ds(t,i.who.i)?.at!=="lake"?i.leaving=!0:e.add(i.who.i));if(we()==="lake")for(let i of Un(t,"lake").reverse())e.size<n&&!e.has(i.i)&&!(Dx[i.i]>C.t)&&(e.add(i.i),C.fish.push(Lx(i.g,fs(t,i),{who:{i:i.i},pet:!0})))}function Lx(n,t,e){let i=Bl(n);return Kh(i,.5,ua(i),{cm:t,len:jd(t)*1.04,...e})}function Ux(n,t){if(n==="coins"&&(Pt.coins=t<0?0:Pt.coins+t),n==="fish"&&t.how==="log"){let e=Pt.coins;co(Pt,Oe[t.id],t.cm),Pt.coins=e,Ld()}if(n==="fish"&&t.how==="water"){let e=ua(Oe[t.id],{x:Vt(-3,5),z:Vt(-1,4)});C.fish.push(Kh(Oe[t.id],t.k,e,{pet:!0}))}if(n==="away"&&(kh(Pt,t,we()),fr(t)),n==="wild"){Pt.own.bowl=Pt.own.yard=1,fr(1);let e=Pt.koi;for(let i in mr)if(Un(e,"yard").length<8){let s=mr[i]();e.list.push({i:e.n++,g:s,max:72,b:e.t-3e4,at:"yard",p:null}),e.kinds[i]||={n:1,g:s}}fr(.01)}if(n==="pond"&&(Pt.own.bowl=Pt.own.yard=1,fr(t)),n==="egg"){Pt.own.bowl=Pt.own.yard=1,fr(1);let e=Pt.koi,i=Object.values(mr),s=()=>i[Math.floor(Math.random()*4)](),r=eo(eo(s(),s()),eo(s(),s()));e.eggs.length>=3&&e.eggs.pop(),e.eggs.unshift({g:t==="gold"?{...r,m:1,r:0,d:0}:t==="silver"?{...r,m:2,r:0,d:0}:t==="dragon"?{...r,d:1}:t==="gem"?{...r,r:1,d:0}:r,r:0,p:null}),fr(.01)}if(n==="lord"){let e=Pi(we()),i=Pt.lord[e.id];t==="trace"&&i.found<Ge&&(i.wait=Ai(i)),t==="all"&&(i.found=Ge,i.wait=0),(t==="call"||t==="tired")&&(i.found=Ge,t==="tired"&&(i.hp=ps),i.wait=Ai(i),C.big?.mode==="pass"&&(C.big.leave=!0)),t==="pass"&&(C.passT=.1),t==="reset"&&Object.assign(i,{found:0,wait:0,hp:100,n:0,best:0,last:0,day:0,seen:0}),Ht.open(null),cn()&&gl(we())}if(n==="hour"&&ye.goToHour({dawn:6.2,day:12,dusk:18.4,night:22.5}[t],2),n==="sky"&&(se.changeSky(t,4),C.skyT=240),n==="moon"&&(se.night=t,ye.goToHour(21.5,1.5),se.changeSky("clear",1),C.skyT=200),n==="sight"){let e=tl[t],i=()=>{ye.cycle=!0,ye.tween=null,ye.setHour({firefly:21.6,meteor:22.5,owl:21.6,aurora:23,geese:18.3,deer:17.4}[t]??11),se.changeSky("clear",.1),C.skyT=200,se.sights.start(t)};Ht.open(null),cn()||!e.at.includes(we())?gl(e.at.includes(we())?we():e.at[0],i):i()}je()}var $3=9,tE=22,ln={any:performance.now(),play:Pt.done.aim?-1e9:performance.now(),asleep:!1,woke:!1};for(let n of["pointerdown","pointermove","keydown","wheel"])addEventListener(n,t=>{ln.any=performance.now(),n==="pointerdown"&&(ln.woke=ln.asleep&&C.auto&&t.pointerType!=="mouse"),ln.asleep&&(ln.asleep=!1,document.body.classList.remove("quiet"))},{capture:!0,passive:!0});function Nx(n){let t=(n-ln.any)/1e3;!ln.asleep&&t>$3&&!Ht.now&&!Ht.haulOpen&&!C.moving&&(ln.asleep=!0,document.body.classList.add("quiet")),Ht.now&&t>150&&Ht.open(null),Ht.haulOpen&&t>25&&Ht.haul(null),Ht.bornOpen&&t>60&&Ht.closeBorn(),Dd()&&!C.auto&&!Ht.now&&!cn()&&(n-ln.play)/1e3>tE&&["idle","water","card","lost"].includes(C.state)&&(C.auto=!0,C.ai.t=Vt(.8,1.8),C.ai.move=C.st+Vt(20,45))}var Id=Date.now();function Ud(n){if(fr(n),!Pt.auto||!(n>45))return;let t=Pi(we()),e=Pt.lord[t.id],i=pp(e,n);kh(Pt,n,we()),je(),n>600&&Pt.basket.length&&!Ht.now?setTimeout(()=>Ht.haul(n,i.map(s=>[t.id,s])),900):i.forEach((s,r)=>setTimeout(()=>Ht.toast({trace:[t.id,s],title:t.traces[s][0],sub:`${t.title}이 남긴 흔적`,tag:`${s+1}/${Ge}`}),1500+r*1400))}addEventListener("pagehide",()=>je());var cn=()=>!!Pt.view,Al=Xl(xn("room"),!0);function Us(){cn()&&Al.set(...zl(Pt,Pt.view))}function Bx(){xn("room").hidden=!cn(),xn("lake").style.visibility=Wh.style.visibility=cn()?"hidden":"",Us(),J3()}function gl(n,t=null){let e=!!un[n];if(C.moving||(e?Pt.view===n:!cn()&&n===we()))return;let i=xn("fade");C.moving=!0,C.down=!1,Ht.closeCard(),Ht.haul(null),i.textContent=e?un[n].name:is[n].name,i.classList.add("on"),setTimeout(async()=>{Kx(),Pt.view=e?n:"",!e&&n!==we()&&(ja(n),Pt.place=n,Zr.enter(),C.hush=!0,se.enter(n),await Promise.all([se.ready(),Zr.ready]),C.hush=!1,Object.assign(C,{fish:[],suitor:null,fight:null,land:null,gain:null,wait:0,shake:0,jump:9,big:null,float:null,show:null,slap:null,hold:!1,passT:Vt(60,150)}),Ht.boss(null),zx()),C.ai.t=1.6,C.auto=Dd(),gn("idle"),je(),Bx(),C.moving=!1,t?.(),_h(()=>se.ready(!0),()=>vd(Pi(we()).id)),setTimeout(()=>i.classList.remove("on"),350)},420)}var pl=()=>Xt.wake(Pt.music,Pt.sound);function Nd(n){pl(),!(Ht.now||C.moving||cn()||on.mini&&!on.handy)&&(ln.play=performance.now(),C.auto&&(C.auto=!1,C.down=!1),n?Object.assign(C.aim,n,{key:!1}):C.aim.key=!0,C.down=C.pressed=!0)}function vl(){C.down&&(C.down=!1,C.released=!0)}function Ox(n){let t=ca.getBoundingClientRect(),[e,i]=Ps((n.clientX-t.left)/t.width*os,(n.clientY-t.top)/t.height*Ls);return{x:e,z:i}}xn("tag").addEventListener("pointerdown",n=>n.stopPropagation());xn("tag").addEventListener("click",()=>{Ht.now||Ht.dex(Al.named)});ca.addEventListener("pointerdown",n=>{if(n.button!==0||ln.woke)return;if(!cn()||Ht.now||C.moving)return Nd(Ox(n));let t=ca.getBoundingClientRect(),e=Al.tap((n.clientX-t.left)/t.width*os,(n.clientY-t.top)/t.height*Ls);pl(),e==="egg"?Px():e==="food"?Xt.plop(.3):e&&Xt.tick()});addEventListener("pointermove",n=>{C.down&&!C.aim.key&&Object.assign(C.aim,Ox(n))});addEventListener("pointerup",vl);addEventListener("pointerup",()=>{let n=Xt.amb.ctx;(Pt.sound||Pt.music)&&n&&n.state!=="running"&&n.resume().catch(()=>{})});addEventListener("pointercancel",vl);addEventListener("blur",vl);addEventListener("keydown",n=>{if(Ht.bornOpen&&["Escape","Enter"," "].includes(n.key))return n.preventDefault(),n.repeat?void 0:Ht.closeBorn();if(n.key==="Escape"&&Ht.haulOpen)return Ht.haul(null);if(n.key==="Escape"&&Ht.now)return Ht.open(null);n.code!=="Space"&&n.key!=="Enter"||n.target instanceof HTMLButtonElement||(n.preventDefault(),n.repeat||Nd())});addEventListener("keyup",n=>{(n.code==="Space"||n.key==="Enter")&&vl()});ca.addEventListener("contextmenu",n=>n.preventDefault());function ua(n,t=null){let e={x:1,z:0},i=1/0;for(let s=0;s<26;s++){let r=t?t.x+Vt(-4,4):Vt(-11.6,11.6),o=t?t.z+Vt(-3.4,3.4):Vt(-9.8,7.6),a=pn(r,o);if(a<.16)continue;let l=Math.max(0,n.depth[0]-a,a-n.depth[1])+Math.random()*.12;l<i&&(i=l,e={x:r,z:o})}return e}function Fx(){if(Math.random()<.045&&C.fish.filter(t=>t.who?.g).length<2){let t=Kd(we());C.fish.push(Lx(t,Vt(18,72),{who:{g:t}}));return}let n=Dl(Xi(ye.hour),ye.weather,we());C.fish.push(Kh(n,ma(),ua(n)))}function Kh(n,t,e,i={}){return{sp:n,cm:n.size[0]+(n.size[1]-n.size[0])*t,len:Il(n,t),x:e.x,z:e.z,d:(n.depth[0]+n.depth[1])/2,head:Vt(0,6.28),v:0,bend:0,swim:Vt(0,6),mode:"swim",goal:ua(n,e),t:Vt(2,6),age:Vt(0,20),shy:0,fade:0,up:!1,hidden:!1,veil:!!n.hidden&&!Pt.log[n.id],...i}}function zx(){for(let n=0;n<17;n++)Fx();for(let n of C.fish)n.fade=1;for(let n=1;n<=8;n++)_h(()=>Xh(n))}zx();function _d(n,t,e,i,s,r=1.8){let o=Math.atan2(e-n.z,t-n.x),a=Math.hypot(t-n.x,e-n.z),l=Te(ha(n.head,o),-r*s,r*s);n.head+=l,n.bend+=(Te(-l/Math.max(s,1e-4)*.45,-.9,.9)-n.bend)*Math.min(1,s*5);let c=.35+.65*Math.max(0,Math.cos(ha(n.head,o)));n.v+=(Math.min(i,a*1.6)*c-n.v)*Math.min(1,s*3);let h=n.x+Math.cos(n.head)*n.v*s,u=n.z+Math.sin(n.head)*n.v*s;pn(h,u)>.1?(n.x=h,n.z=u):(n.head+=s*2.6,n.v*=.9,n.mode==="swim"&&(n.goal={x:1,z:0})),n.swim+=s*(2.5+n.v*5)}var Hx=n=>Math.cos(n.head)*n.len/2/il,Vx=n=>Math.sin(n.head)*n.len*yi/2/il/Ah;function eE(n){let t=C.lure,e=C.state==="water";for(let s of C.fish)if(s.age+=n,s.shy=Math.max(0,s.shy-n),s.fade=Te(s.fade+(s.leaving?-n*.5:n*.6),0,1),!(s.hooked||s.landed)){if(s.jump){iE(s,n);continue}if(s.mode==="swim")s.up=!1,((s.t-=n)<0||Math.hypot(s.goal.x-s.x,s.goal.z-s.z)<.4)&&(s.t=Vt(4,9),s.goal=ua(s.sp,Math.random()<.7?s:null),!s.pet&&(s.age>80||Pl(s.sp,Xi(ye.hour),ye.weather)<.1)&&(s.leaving=!0)),_d(s,s.goal.x,s.goal.z,.42+.3*s.sp.power,n,1.3);else if(s.mode==="flee")s.up=!1,_d(s,s.goal.x,s.goal.z,4,n,6),(s.t-=n)<0&&(s.mode="swim");else if(!e)s.mode="swim",C.suitor===s&&(C.suitor=null);else if(s.mode==="curious"){let r=t.x-s.x,o=t.z-s.z,a=Math.hypot(r,o),l=Math.atan2(o,r),c=s.len/2/il*Math.hypot(Math.cos(l),Math.sin(l)*yi/Ah)+.25;if(s.up=a<1.8,s.chase=(s.chase||0)+n,a>c)_d(s,t.x,t.z,1.7,n,3.4);else{let h=a<.2?0:ha(s.head,l);s.head+=Te(h,-3.4*n,3.4*n),s.v=0,s.swim+=n*4,Math.abs(h)<.5&&(s.mode="nibble",s.n=1+Math.floor(Math.random()*2.6),s.t=Vt(.4,.8))}s.mode==="curious"&&s.chase>12&&(s.mode="swim",s.shy=6,C.suitor=null)}else{let r=1-Math.exp(-n*7);s.up=!0,s.v=0,s.bend*=.95,s.x+=(t.x-Hx(s)-s.x)*r,s.z+=(t.z-Vx(s)-s.z)*r,s.t-=n,s.swim+=n*(s.mode==="bite"?14:4),s.mode==="nibble"?s.t<0&&(s.n-- >0?(s.t=Vt(.45,.9),t.dip=.22,Xt.nibble(),se.ripple(t.x,t.z,.45)):(s.mode="bite",s.t=1.4,s.fresh=.18,Xt.bite(),an(t.x,t.z,.35))):(s.fresh-=n,C.pressed||C.down&&s.fresh<0?sE(s):s.t<0&&(Bd(s),C.suitor=null))}}C.fish=C.fish.filter(s=>!s.landed&&!(s.leaving&&s.fade<=0));let i=C.fish.reduce((s,r)=>s+(r.who?1:0),0);if(C.fish.length-i<17-(i>>1)&&Math.random()<n*.7&&Fx(),(C.koiT-=n)<0&&(C.koiT=15,Xh()),(C.jump-=n)<0){C.jump=Vt(6,15);let s=C.fish.filter(l=>l.mode==="swim"&&l.fade>.9&&!l.leaving&&!l.sp.shape.eel&&!Fs.has(l.sp.id)&&pn(l.x,l.z)>.3),r=s.map(l=>l.sp.leap?2:1),o=Math.random()*r.reduce((l,c)=>l+c,0),a=s[r.findIndex(l=>(o-=l)<=0)];a&&ye.cur.storm<.5&&(a.jump={t:0,dir:Math.cos(a.head)<0?-1:1,x:a.x,z:a.z},a.hidden=!0,an(a.x,a.z,.45),Xt.plop(.35))}if(we()==="valley"&&(C.climb-=n)<0&&(C.climb=Vt(26,60),ye.cur.storm<.5&&Wx()),e&&!C.suitor){C.wait+=n;let s=C.auto?58:8,r=C.auto?nE[we()]:1,o=C.wait>s?30:3.3,a=null,l=o;for(let c of C.fish){if(c.mode!=="swim"||c.shy>0||c.leaving||c.jump)continue;let h=Math.hypot(c.x-t.x,c.z-t.z);h<l&&(C.wait>s||Math.random()<r*n*(C.st<2.5?1.2:.7)*(1.15-c.sp.star*.15))&&(a=c,l=h)}a&&(a.mode="curious",a.chase=0,C.suitor=a,C.wait=0)}}var nE={lake:.013,valley:.021},Bh=1,Gx=40;function Wx(n=null){if(!n){let s=Ln.filter(o=>o.leap&&(o.at||[]).includes("valley")).map(o=>[o,Pl(o,Xi(ye.hour),ye.weather)]),r=Math.random()*s.reduce((o,a)=>o+a[1],0);n=(s.find(([,o])=>(r-=o)<=0)||s[0])[0]}let t=Vt(He.x[0]+.9,He.x[1]-.7),e=Xn(t),i=Kh(n,ma(),{x:t,z:e-2});Object.assign(i,{fade:1,hidden:!0,x:t-.8,z:e-Vt(1.7,2.4)}),i.jump={t:0,dir:-1,climb:!0,from:[t,-2.1,e+.75],to:[i.x,0,i.z]},C.fish.push(i)}var qx=({from:n,to:t},e)=>Ce(n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e+7.2*e*(1-e),n[2]+(t[2]-n[2])*e),Yx=1.35;function iE(n,t){let e=n.jump;if(e.t+=t,e.climb){let o=Math.min(1,e.t/Yx),[a,l]=qx(e,o);o<.9&&Mn.drip(a+n.len*.3,l+n.len*.2,5,14,l+60,o<.45?6:2),o>.93&&!e.hit&&(e.hit=!0,an(n.x,n.z,1),Xt.plop(.45)),o>=1&&(n.jump=null,n.hidden=!1,n.head=Math.PI*1.1,n.v=1.2);return}n.x=e.x+e.dir*2.1*Math.min(1,e.t/Bh),pn(n.x,n.z)<.1&&(e.x+=e.dir*-.4,n.x=e.x);let i=Math.min(1,e.t/Bh),[s,r]=Ce(n.x,0,n.z);i>.8&&!e.hit&&(e.hit=!0,an(n.x,n.z,.9),Xt.plop(.5)),i<.85&&Mn.drip(s-e.dir*n.len*.25,r-Jr(i,Gx),-e.dir*6,8,r,i<.4?4:2),e.t>=Bh&&(n.jump=null,n.hidden=!1,n.head=e.dir>0?0:Math.PI,n.v=1)}function Bd(n){n.mode="flee",n.t=1.5,n.shy=14,n.goal=ua(n.sp),n.head+=Math.PI*.6}function sE(n){n.hooked=!0,n.mode="hooked",C.suitor=null,C.fight={f:n,stamina:1,run:!0,t:Vt(.5,.9),tension:.25,clickT:0,splashT:0,sway:Vt(0,6)},C.shake=.2,C.auto||Cd("bite"),an(n.x,n.z,.8),Xt.drag(),gn("fight")}function rE(n){n.hooked=!1,Bd(n),C.fight=null,Xt.snap(),an(n.x,n.z,.8),gn("lost")}function oE(n){let t=C.ai,e=C.down;t.t-=n;let i=!1;if(C.state==="idle"){if(t.t<0){let s=C.fish.filter(o=>o.mode==="swim"&&o.fade>.8&&!o.leaving&&o.shy<=0),r=s[Math.floor(Math.random()*s.length)];Object.assign(C.aim,Tx()?{x:Vt(-3.6,2.4),z:Vt(-3,.6)}:r?{x:r.x+Vt(-.9,.9),z:r.z+Vt(-.9,.9)}:{x:Vt(-6,8),z:Vt(-7,5)},{key:!1}),t.hold=.7,i=!0}}else C.state==="charge"?i=(t.hold-=n)>0:C.state==="water"?i=C.suitor?C.suitor.mode==="bite"&&C.suitor.t<1:C.st>t.move||C.st>2&&Tx()&&pn(C.lure.x,C.lure.z)<=.35:C.state==="fight"||C.state==="duel"?i=!C.fight.run&&C.fight.tension<.75:C.state==="card"&&(i=C.st>(C.hold?45:5));C.state==="fly"&&(t.move=Vt(26,70)),C.state!=="idle"&&C.state!=="charge"&&(t.t=Vt(1.4,3.5)),C.down=i,i&&!e&&(C.pressed=!0),!i&&e&&(C.released=!0)}var Qh=()=>performance.now()-ln.any<9e4,aE=n=>(n.charCodeAt(n.length-1)-44032)%28?"이":"가",kd=[[7.4,-1.6],[5,-3],[7.8,1.8],[3.6,3.2]],Ex=[[-4,.4],[-2.4,2.8],[-3.4,-2]],Pd=n=>{let[t,e]=n[Math.floor(Math.random()*n.length)];return{x:t+Vt(-.8,.8),z:e+Vt(-.6,.6)}};function Oh(n,t=!1){let e=Pi(we()),i=n==="stalk"?C.lure.x>.5?-1:1:Math.random()<.5?-1:1,s=n==="stalk"?Te(C.lure.x+i*10.5,-11.5,11.5):i*11.4,r=n==="stalk"?Te(C.lure.z+Vt(-2.6,1),-4.6,2.4):Vt(-3.6,.4),o=n==="stalk"?[]:[{x:i*4,z:Vt(-3,1.8)},{x:-i*3.5,z:Vt(-3.2,1.6)},{x:-i*13.5,z:Vt(-3,.6)}],a=o[0]||C.lure,l=Math.atan2(a.z-r,a.x-s),[c,h]=Ce(s,0,r);C.big={id:e.id,lord:e,mode:n,drop:t,x:s,z:r,a:l,v:1,t:0,phase:Vt(0,6),fade:0,rise:0,path:o,scareT:0,wakeT:1.5,body:_x(e.id,c,h,Math.atan2(Math.sin(l)*Ah/yi,Math.cos(l)))},n==="stalk"&&(C.suitor={mode:"curious",giant:!0}),Xt.deep()}function Hh(n,t,e,i,s){n.a+=Te(ha(n.a,Math.atan2(t.z-n.z,t.x-n.x)),-s*i,s*i),n.v+=(e-n.v)*Math.min(1,i*1.7),n.x=Te(n.x+Math.cos(n.a)*n.v*i,-13.5,13.5),n.z=Te(n.z+Math.sin(n.a)*n.v*i,n.mode==="duel"?-3:-7.5,n.mode==="duel"?3.9:5.4),n.phase+=i*(1.1+n.v*1.5),n.body.move(...Ce(n.x,0,n.z))}function lE(n,t){for(let e of C.fish)e.mode==="swim"&&!e.jump&&!e.landed&&Math.hypot(e.x-n.x,(e.z-n.z)*1.3)<t&&(Bd(e),e.shy=6)}var Sx=n=>{let[t,e]=n.body.at(.94),[i,s]=Ps(t,e);return{x:i,z:s}};function ml(n){n.mode="dive",n.body.lift=!1,C.slap=null,C.suitor?.giant&&(C.suitor=null)}var Tx=()=>{let n=Pt.lord[Pi(we()).id];return n.found>=Ge&&Hl(n)&&(n.hp>ps||Qh())};function cE(n){let t=Pi(we()),e=Pt.lord[t.id],i=C.big;if(!i&&C.state!=="triumph"&&C.state!=="duel"){fu(e,n);let r=C.state==="idle"||C.state==="water";Hl(e)&&!C.float&&e.found<Ge&&r?Oh("pass",!0):Hl(e)&&e.found>=Ge&&C.state==="water"&&!C.suitor&&C.st>2.5&&pn(C.lure.x,C.lure.z)>.35&&(e.hp>ps||Qh())?Oh("stalk"):(C.passT-=n)<0&&r&&Oh("pass"),i=C.big}if(i){if(i.t+=n,(i.scareT-=n)<0&&(i.scareT=.35,lE(i,i.mode==="duel"?3.4:2.3)),(i.wakeT-=n)<0&&i.fade>.5&&(i.wakeT=i.mode==="duel"?.5:1.7,se.ripple(i.x,i.z,1.3)),i.mode==="pass"){if(i.fade=Math.min(1,i.fade+n*.3),Hh(i,i.path[0],1.55,n,.45),Math.hypot(i.path[0].x-i.x,i.path[0].z-i.z)<1.3&&i.path.length>1&&i.path.shift(),i.path.length===1&&!i.told&&(i.told=!0,e.seen++||Ht.toast({lord:t.id,title:"커다란 그림자",sub:"방금 그건 뭐였을까요?"}),i.drop)){let[r,o]=i.body.at(.75),[a,l]=Ps(r,o);C.float={lord:t,i:e.found,x:Te(a,-9,9),z:Te(l,-5,4),t:0}}(i.leave||Math.abs(i.x)>11&&i.path.length===1||i.t>45)&&(i.mode="dive")}else i.mode==="stalk"||i.mode==="taste"?hE(i,n):i.mode==="dive"&&(Hh(i,{x:i.x+Math.cos(i.a)*5,z:i.z+Math.sin(i.a)*2},1.7,n,.5),i.rise=Math.max(0,i.rise-n*.7),i.rise<.25&&(i.fade-=n*.34),i.fade<=0&&(C.big=null,C.passT=Vt(230,460)));C.big&&i.body.pose(...Ce(i.x,0,i.z),i.phase,C.t)}let s=C.float;if(s&&(s.t+=n,s.t>1&&s.t<9&&Math.random()<n*.9&&se.ripple(s.x,s.z,.5),s.t>1&&s.t-n<=1&&(an(s.x,s.z,.4),Xt.plop(.5)),s.t>10.2)){let r=du(e),[o,a]=Ce(Qn.x,ve.y+.4,Qn.z);C.float=null,C.passT=Math.max(C.passT,Vt(200,380)),je(),Xt.caught(1),Mn.glitter(o,a,40),r>=0&&Ht.toast({trace:[t.id,r],title:t.traces[r][0],sub:`${t.title}이 남긴 흔적`,tag:`${e.found}/${Ge}`}),e.found===Ge&&setTimeout(()=>{Ht.toast({lord:t.id,clear:!0,title:`${t.title} ${t.name}`,sub:"드디어 정체가 드러났어요"}),Xt.caught(3)},2200)}}function hE(n,t){let e=C.lure,i=Math.hypot(e.x-n.x,e.z-n.z),s=Pt.lord[n.id],r=C.suitor;if(C.state!=="water"||!r?.giant)return s.wait=Math.max(0,Ai(s)-90),ml(n);if(n.fade=Math.min(1,n.fade+t*.35),n.mode==="stalk"){if(n.rise+=((i<4?.38:0)-n.rise)*Math.min(1,t*.8),n.t>45)return s.wait=Math.max(0,Ai(s)-20),ml(n);if(i>.4){let o=Math.abs(ha(n.a,Math.atan2(e.z-n.z,e.x-n.x)));return Hh(n,e,(i<2.6?.9:2.2)*(o>.5?.35:1),t,i<2.6?2:1.3)}n.mode="taste",n.n=2,n.w=.8;return}if(n.phase+=t*1.4,n.w-=t,r.mode!=="bite"){if(n.w>0)return;if(n.n-- >0){n.w=Vt(.7,1.1),e.dip=.35,Xt.nibble(),Xt.thump(),se.ripple(e.x,e.z,1.3);return}Object.assign(r,{mode:"bite",t:2.4}),Xt.bite(),Xt.wave(.5),an(e.x,e.z,.9)}else r.t-=t,C.pressed||C.down&&r.t<2.1?uE(n,s):r.t<0&&(s.wait=Math.max(0,Ai(s)-120),ml(n))}function uE(n,t){C.suitor=null,n.mode="duel",n.duel={t:0,max:C.auto?Vt(16,20):27,from:t.hp,sure:Qh(),goal:Pd(kd),slapT:1.2},C.fight={f:n,stamina:1,run:!0,t:1.7,tension:.25,clickT:0,splashT:0,sway:0},C.shake=.4;for(let e=0;e<3;e++)an(n.x+Vt(-.6,.6),n.z+Vt(-.3,.3),1);Xt.wave(.8),Xt.drag(),Ht.boss({name:n.lord.name,title:n.lord.title,hp:t.hp,from:t.hp}),gn("duel")}function fE(n,t,e){let i=Pt.lord[n.id],s=n.duel,r=C.lure,o=.55+.45*(i.hp/100);s.t+=e,(s.sure||Qh())&&(s.sure=!0),(t.t-=e)<0&&(t.run=!t.run&&Math.random()<.85,t.t=t.run?Vt(1.1,2):Vt(1.9,3),s.goal=Pd(t.run?kd:Ex),t.run&&(C.shake=.25,an(n.x,n.z,1.2),Xt.drag(),Xt.wave(.45)));let a=0;if(C.down&&!t.run?(a=C.auto?1.05:2.2,t.tension+=(.5-t.tension)*Math.min(1,e*1.4)):C.down?(a=.5,t.tension+=e*.6):(a=t.run?.35:0,t.tension-=e*(t.run?.55:.9)),t.tension=Te(t.tension,.08,1),i.hp=Math.max(0,i.hp-a*e),i.hp<=0&&!s.sure&&(i.hp=ps),n.rise+=((t.run?.97:.86)-n.rise)*Math.min(1,e*1.5),n.fade=Math.min(1,n.fade+e),Math.hypot(s.goal.x-n.x,s.goal.z-n.z)<1.4&&(s.goal=Pd(t.run?kd:Ex)),Hh(n,s.goal,t.run?4.6*o:C.down?2.2:1,e,t.run?1.15:.85),r.x=n.x,r.z=n.z,(t.clickT-=e)<0&&(t.clickT=t.run?.05:.09,t.run?Xt.drag():C.down&&Xt.reel()),(t.splashT-=e)<0&&(t.splashT=t.run?.2:.7,t.run&&an(n.x,n.z,.7)),(s.slapT-=e)<0&&!C.slap){let u=Sx(n),[f,p]=Ce(u.x,0,u.z);s.slapT=Vt(1.5,3.2)*(t.run?.7:1.3),f>90&&f<550&&pn(u.x,u.z)>.2&&(C.slap={id:n.id,t:0,x:f,y:p,dir:Math.cos(n.a)>0?1:-1,high:t.run?1:.7},an(u.x,u.z,.8),Xt.thump())}if(Ht.boss({name:n.lord.name,title:n.lord.title,hp:i.hp,from:s.from}),i.hp<=0)return C.fight=null,ml(n),Ht.boss(null),C.show={id:n.id,t:0,replay:!1,dir:n.x>0?-1:1},C.down=!1,gn("triumph");if(t.tension<1&&s.t<s.max)return;let l=Math.max(1,Math.round(s.from-i.hp)),c=i.hp<=ps,h=Sx(n);i.wait=0,C.fight=null,Xt.snap(),Xt.wave(.7),an(h.x,h.z,1.3),an(n.x,n.z,1),ml(n),Ht.boss(null),je(),Ht.toast({lord:n.id,clear:!0,title:c?`${n.lord.name}${aE(n.lord.name)} 거의 지쳤어요`:`${n.lord.name}의 기운을 ${l} 뺐어요`,sub:c?"곁에 있으면 곧 다시 올라와요":`줄을 끊고 달아났어요 · 남은 기운 ${Math.ceil(i.hp)}`}),gn("lost")}var dl=1.25,Xx=n=>{let t=Te(n.t/dl,0,1);return t<.55?Math.sin(t/.55*1.57):Math.max(0,Math.cos((t-.55)/.45*1.57))**.7};function dE(n){let t=C.slap;if(!t)return;let e=t.t,i=Xx(t),s=C.big?.body;if(t.t+=n,s&&(s.lift=t.t<dl,[t.x,t.y]=s.at(.86)),t.t>=dl){C.slap=null;return}if(e<dl*.86&&t.t>=dl*.86){for(let a=0;a<3;a++)Mn.splash(t.x+Vt(-14,14),t.y+Vt(-3,3),t.high*Vt(.8,1.2));let[r,o]=Ps(t.x,t.y);se.splash(r,o,1.2),C.shake=Math.max(C.shake,.2),Xt.wave(.45)}Math.random()<n*34&&Mn.drip(t.x+Vt(-14,14),t.y-Vt(10,60)*i*t.high,0,4,t.y,2)}function pE(){let n=C.slap,t=n&&dd(n.id,pd-1);if(!t)return;let e=n.dir>0?t.x-t.tail:t.tail-t.x,i=Xx(n);Jx(t,n.x+e,n.y+t.y-74*i*n.high,n.dir,n.y)}var ur=1.4,ra=2.7,mE=1.5;function aa(n){let t=n+.42*Math.sin(n*Math.PI*2)/(Math.PI*2),e=C.show.dir,i=Ce(0,0,-.4)[1],s=Math.sin(t*Math.PI)*268-118;return[320+e*(t-.5)*236,i-s,Math.atan2(Math.cos(t*Math.PI)*Math.PI*268,236)*180/Math.PI,i]}function gE(n){let t=C.show,e=t.t;t.t+=n;let i=u=>e<u&&t.t>=u,[s,r,,o]=aa(Te((t.t-ur)/ra,0,1)),a=(u,f,p)=>{for(let g=0;g<p;g++)Mn.splash(u+Vt(-34,34),o+Vt(-5,6),f*Vt(.7,1.1));for(let g=0;g<4;g++){let[y,m]=Ps(u+Vt(-40,40),o+Vt(-6,6));se.splash(y,m,1.3)}C.shake=.5,Xt.wave(1)};t.t<ur&&(Math.random()<n*26&&Mn.bubbles(aa(.03)[0]+Vt(-26,26),o+Vt(-8,8),3),i(.5)&&Xt.deep()),i(ur+.12)&&a(aa(.05)[0],1.5,5);let l=(t.t-ur)/ra;if(l>.1&&l<.95)for(let u=n*90;u>0;u--)Math.random()<u&&Mn.drip(s+Vt(-95,95),r+Vt(-20,34),0,6,o,1);if(i(ur+ra*.42)&&(Mn.glitter(s,r,90),t.replay||Xt.caught(4)),i(ur+ra*.86)&&a(aa(.94)[0],1.7,6),t.t<ur+ra+mE)return;if(C.show=null,C.big=null,C.passT=Vt(230,460),t.replay)return C.auto=Dd(),C.ai.t=1.5,gn("idle");let c=so[t.id],h=mp(Pt,c);if(je(),Us(),Xt.coin(!0),Xt.meow(),C.gain={n:5,t:0},C.auto)return Ht.toast({lord:c.id,clear:!0,title:`${c.title} ${c.name}`,sub:`${h.cm.toFixed(1)}cm · 어탁을 수첩에 담았어요`,coins:h.coins,hot:!0,tag:h.first?"잡았다!":h.isBest?"최고!":""}),h.first&&h.lines.slice(0,-1).forEach((u,f)=>setTimeout(()=>Ht.toast({lord:c.id,clear:!0,title:`${c.name}의 선물`,sub:u,hot:!0}),1600*(f+1))),C.ai.t=3,gn("idle");C.hold=!0,Ht.trophy(c,Pt.lord[c.id],h),gn("card")}function Kx(){let n=C.fight,t=C.big&&Pt.lord[C.big.id];n&&n.f.hooked&&Object.assign(n.f,{hooked:!1,mode:"swim",shy:8}),t&&C.big.mode!=="pass"&&C.big.mode!=="dive"&&(t.wait=Math.max(0,Ai(t)-120)),Object.assign(C,{fight:null,suitor:null,big:null,slap:null,show:null,land:null,hold:!1,down:!1});for(let e of C.fish)(e.mode==="curious"||e.mode==="nibble"||e.mode==="bite")&&(e.mode="swim");Ht.boss(null)}function Qx(n){Kx(),C.float=null,Ht.closeCard(),C.show={id:n,t:0,replay:!0,dir:Math.random()<.5?-1:1},ln.any=performance.now(),gn("triumph")}var Vh=document.createElement("canvas");Vh.width=Vh.height=420;function xE(){let n=C.show,t=n?(n.t-ur)/ra:-1;if(t<0||t>1)return;let[e,i,s,r]=aa(t),o=[68,46,22,-4,-30,-54,-72],a=o.reduce((c,h,u)=>Math.abs(h-s)<Math.abs(o[c]-s)?u:c,0),l=dd(n.id,Math.min(pd-1,a));l&&Jx(l,e,i,n.dir,r)}function Jx(n,t,e,i,s){let r=Vh.getContext("2d",{willReadFrequently:!0}),o=Math.round(e)-n.y,a=Math.min(n.h,Math.round(s)-o),l=Math.round(t)-(i>0?n.x:n.w-n.x);if(a<=0)return;r.clearRect(0,0,420,420),r.save(),i<0&&(r.translate(n.w,0),r.scale(-1,1)),r.drawImage(n.im,0,0),r.restore();let c=.52*ye.night+.12*ye.cur.clouds;if(c>.02&&(r.globalCompositeOperation="source-atop",r.fillStyle=`rgba(14,26,60,${c})`,r.fillRect(0,0,n.w,n.h),r.globalCompositeOperation="source-over"),_e.drawImage(Vh,0,0,n.w,a,l,o,n.w,a),a<n.h){let h=r.getImageData(0,a-1,n.w,1).data;for(let u=0;u<n.w;u++)if(h[u*4+3])for(let f=0;f<4;f++)Gh(l+u+Math.random()*10-5,s-3+Math.random()*7,Math.random()<.65?"#ffffff":"#b9e6ea")}}function yE(n){let t=C.float;if(!t||t.t<1)return;let e=Ht.trace(t.lord.id,t.i);if(!e)return;let[i,s]=Ce(t.x,0,t.z),r=Te((t.t-9.3)/.9,0,1),o=AE((t.t-1)/.7);if(r<=0){let l=Math.round(15*o+Math.sin(C.t*2.1)*1);_e.fillStyle="rgba(10,34,44,.3)",_e.fillRect(Math.round(i)-8,Math.round(s)+1,16,2),_e.drawImage(e,0,0,30,l*1.5,Math.round(i)-20/2,Math.round(s)-l,20,l),_e.fillStyle="rgba(232,248,246,.8)";for(let c=0;c<7;c++)_e.fillRect(Math.round(i+Math.sin(C.t*1.7+c*2.1)*10),Math.round(s+Math.cos(C.t*1.3+c)*1.4),2,1);if(Math.sin(C.t*3)>.4)for(let[c,h]of[[-9,-14],[10,-9],[3,-19]])_e.fillStyle="#fff3b8",_e.fillRect(Math.round(i+c),Math.round(s+h),1,1)}else{let[a,l]=Ce(Qn.x,ve.y+.3,Qn.z),c=i+(a-i)*r,h=s-8+(l-s+8)*r-Jr(r,60);Fh(n.tx,n.ty,(n.tx+c)/2,(n.ty+h)/2,c,h-6,"rgba(240,246,238,.6)"),_e.drawImage(e,Math.round(c)-10,Math.round(h)-10,20,20)}}var AE=n=>(n=Te(n,0,1),n*n*(3-2*n));function vE(n,t){let e=ap(Pt,n,t),i=e.koi;return i.i&&(Dx[i.i]=C.t+90),Us(),{...e,rare:(ri[yn(i.g)]?.star||0)>3,line:e.again?`호수에 놓아준 아이예요${e.up>=.1?` · ${e.up.toFixed(1)}cm 자랐어요`:""}`:{yard:"마당 연못이 있으면 데려올 수 있어요",same:"같은 색이 여섯 마리나 있어서 보내 주었어요",full:"보관함까지 가득 차서 보내 주었어요",box:"보관함에 넣어 두었어요","":"마당 연못으로 데려왔어요"}[e.why],tag:e.isNew?"새 무늬!":e.again?"다시 만났어요":""}}var Ed=1.75;function Zx(){let[n,t,e]=se.hand(),i=C.rod*Math.PI/180,s=Math.cos(se.yaw),r=-Math.sin(se.yaw),o=h=>Ce(n+Math.cos(i)*Ed*h*s,t+Math.sin(i)*Ed*h,e+Math.cos(i)*Ed*h*r),a=o(0),l=o(.6),c=o(1);return{hx:a[0],hy:a[1],mx:l[0],my:l[1],tx:c[0]+C.bend*5*Math.sign(s||1),ty:c[1]+C.bend*15}}var Jr=(n,t)=>Math.sin(n*Math.PI)*t;function jx(n){C.t+=n,C.st+=n,C.auto&&oE(n);let t=C.lure,e=55,i=.25,s=0,r=.05,o=0,a={x:1,z:.3};switch(t.dip=Math.max(0,(t.dip||0)-n),C.state){case"idle":C.pressed&&gn("charge");break;case"charge":{if(C.aim.key){let f=C.st*.9;Object.assign(C.aim,{x:.6+Math.sin(f-1.2)*9,z:-1+Math.sin(f*1.7)*6})}C.to=Z3(C.aim.x,C.aim.z),a=C.to;let u=Te(C.st/.35,0,1);e=60+u*58,i=.4+u,s=u*.8,!C.down&&C.st>.22&&(C.from=null,Xt.cast(),gn("fly"));break}case"fly":{a=C.to,e=24,i=-.05,s=-.8,o=1;let u=.45+wd(C.to)*.032,f=Te((C.st-.13)/u,0,1);if(C.st>.13&&!C.from){let p=Zx();C.from=[p.tx,p.ty]}t.k=f,f>=1&&(Object.assign(t,{x:C.to.x,z:C.to.z}),an(t.x,t.z,.5),Xt.plop(),C.auto||Cd("aim"),C.wait=0,C.pressed=!1,gn("water"));break}case"water":{a=t,e=34+(C.down?8:0),r=C.down?.2:.05,i=.05,o=.7;let u=C.suitor&&(C.suitor.mode==="nibble"||C.suitor.mode==="bite");if(u)o=1,r=C.suitor.mode==="bite"?.6:.15;else if(C.down&&C.st>.25){let f=wd(t)||1,p=2.5*n;t.x+=(ve.x-t.x)/f*p,t.z+=(ve.z-t.z)/f*p,(C.reelT-=n)<0&&(C.reelT=.09,Xt.reel(),Math.random()<.25&&se.ripple(t.x,t.z,.35))}wd(t)<1.15&&!u&&(C.suitor=null,gn("idle"));break}case"fight":{let u=C.fight,f=u.f,p=f.sp.power,g=u.run;u.t-=n,u.t<0&&(u.run=!g&&Math.random()<.4+.6*u.stamina,u.t=u.run?Vt(.7,1.3)*(.6+.4*p)*(.55+.45*u.stamina):Vt(1.3,2.3),u.run&&(C.shake=.14,u.sway=Vt(-1,1),an(f.x,f.z,.7)));let y=ve.x+.3-f.x,m=ve.z-.1-f.z,d=Math.hypot(y,m)||1,w=Math.atan2(m,y),x=0,v=w;C.down&&!g?(x=3.2/(.6+.4*p),u.tension+=(.42-u.tension)*Math.min(1,n*1.6),u.stamina-=n*.13/p):C.down?(x=.6,v=w+Math.PI,u.tension+=n*(.5+.32*p)*(C.st<1.2?.3:1),u.stamina-=n*.2):g?(x=1.7*p*(.5+.5*u.stamina),v=w+Math.PI+u.sway+Math.sin(C.t*4)*.5,u.tension-=n*.75,u.stamina-=n*.12):(x=.3,v=w+Math.PI,u.tension-=n*1.1),u.tension=Te(u.tension,.08,1),u.stamina=Math.max(0,u.stamina);let E=f.x+Math.cos(v)*x*n,_=f.z+Math.sin(v)*x*n;(pn(E,_)>.1||he(E,_)<he(f.x,f.z)||C.down&&!g)&&(f.x=E,f.z=_);let S=g?v:w,I=Te(ha(f.head,S),-n*9,n*9);f.head+=I+(g?Math.sin(C.t*24)*.09:Math.sin(C.t*9)*.02),f.bend=Math.sin(C.t*(g?17:7))*(g?.8:.3),f.swim+=n*(g?20:8),f.up=!0,t.x=f.x+Hx(f),t.z=f.z+Vx(f),(u.clickT-=n)<0&&(u.clickT=g?.05:.09,g?Xt.drag():C.down&&Xt.reel()),(u.splashT-=n)<0&&(u.splashT=g?.28:.6,g?an(f.x,f.z,.45):se.ripple(f.x,f.z,.8)),a=f,e=50+(C.down?12:0),r=.35+u.tension*.8+(g?Math.sin(C.t*34)*.06:0),i=.25+u.tension*.3,s=.35+u.tension*.9,o=1,u.tension>=1?rE(f):d<1.35&&(f.landed=!0,C.fight=null,an(f.x,f.z,1),Xt.plop(1.4),C.auto||Cd("fight"),C.land={sp:f.sp,who:f.who,veil:f.veil,cm:f.cm,at:Ce(f.x,0,f.z),len:Math.round(f.len*1.05)},gn("land"));break}case"land":if(e=68,r=.15,i=.6,o=1,C.happy=Te(C.st*2,0,1),C.st<.8){let u=C.st/.8,[f,p]=Ce(Qn.x,ve.y+.2,Qn.z),[g,y]=C.land.at;Mn.drip(g+(f-g)*u,y+(p-y)*u-Jr(u,40),10,5,y+(p-y)*u+4,5)}if(C.st>.95){let{sp:u,cm:f,who:p}=C.land,g=p?vE(p,f):co(Pt,u,f);je(),Ld();{let[y,m]=Ce(ve.x-.6,ve.y+.9,ve.z);Mn.glitter(y,m,50+u.star*35+(g.crown?60:0))}C.gain={n:g.coins,t:0},Xt.caught(u.star),Xt.coin(),Xt.meow(),!C.auto&&!on.mini?(Ht.card(u,f,g),gn("card")):(Ht.toast({...p?{koi:u.genes}:{fish:u.id},title:u.name,sub:`${f.toFixed(1)}cm`,coins:g.coins,crown:g.crown,hot:g.isNew||g.crown||g.rare,tag:g.tag||(g.isNew?u.hidden?"히든!":"처음!":g.isBest?"최고!":"")}),C.land=null,C.ai.t=Vt(2,4.5),gn("idle"))}break;case"card":C.happy=Math.max(0,1-C.st*.5),e=60,C.pressed&&C.st>(C.hold?1.2:.4)&&(Ht.closeCard(),C.land=null,C.hold=!1,C.ai.t=1.4,gn("idle"));break;case"duel":{let u=C.big,f=C.fight,p=f.run;a=u,e=46+(C.down?10:0),r=.75+f.tension*.7+(p?Math.sin(C.t*34)*.1:0),i=.45+f.tension*.3,s=.7+f.tension,o=1,fE(u,f,n);break}case"triumph":e=68,i=.6,o=1,C.happy=Te((C.st-2)*2,0,1),gE(n);break;case"lost":e=60,r=-.1*Math.max(0,1-C.st*2),C.st>1.1&&gn("idle");break}cE(n),dE(n),eE(n);let l=u=>1-Math.exp(-n*u);C.rod+=(e-C.rod)*l(C.state==="fly"?26:9),C.bend+=(r-C.bend)*l(12),C.shake=Math.max(0,C.shake-n),se.sights.near&&(o=1);let h=C.state==="idle"||C.state==="triumph"||C.state==="land"||C.state==="card"||C.state==="lost"?.12:-Math.atan2(a.z-ve.z,a.x-ve.x);if(se.pose({arm:i,lean:s,look:o,yaw:h,happy:C.state==="land"||C.state==="card"||C.state==="triumph"?C.happy:0,back:se.sights.near}),(C.skyT-=n)<0){let u=Math.random();se.changeSky(u<.46?"clear":u<.64?"cloudy":u<.82?"rain":u<.91?"snow":"fog"),C.skyT=Vt(110,200)}if(se.update(n),se.sights.update(n,u=>!!Pt.sights[u],(u,f)=>{C.shot=[u,f]}),se.sights.gust&&Mn.gust(se.sights.gust,n),Mn.update(n,ye,se.wind),C.fight?.run&&Math.random()<n*40){let[u,f]=Ce(C.fight.f.x,0,C.fight.f.z);Mn.drip(u,f-1,0,-38,f,3)}Xt.update(n,ye),C.pressed=C.released=!1}var Gh=(n,t,e,i=1)=>{_e.fillStyle=e,_e.fillRect(Math.round(n),Math.round(t),i,i)};function Sd(n,t,e,i,s,r=1){let o=Math.max(1,Math.ceil(Math.max(Math.abs(e-n),Math.abs(i-t))));_e.fillStyle=s;for(let a=0;a<=o;a++)_e.fillRect(Math.round(n+(e-n)*a/o),Math.round(t+(i-t)*a/o),r,r)}function Fh(n,t,e,i,s,r,o){let a=Math.ceil(Math.hypot(s-n,r-t)*1.3)+8,l=new Set;_e.fillStyle=o;for(let c=0;c<=a;c++){let h=c/a,u=1-h,f=Math.round(u*u*n+2*u*h*e+h*h*s),p=Math.round(u*u*t+2*u*h*i+h*h*r),g=p*1e3+f;l.has(g)||(l.add(g),_e.fillRect(f,p,1,1))}}var Uh=(n,t,e)=>`rgb(${n.map((i,s)=>Math.round(i+(t[s]-i)*e)).join(",")})`,Nh=new Map,Td="#10242e";function Rd(n,t,e,i,s,r,o,a,l=null,c=null){let h=Math.round(s*8)/8,u=Math.round(r*4)/4,f=Math.round(o*2)/2,p=[n.id,t,h,u,f,a,c].join(),g=Nh.get(p);g||(Nh.size>80&&Nh.clear(),Nh.set(p,g=Q1(n,t,{angle:h,flex:u,wag:f,flip:a,flat:c})));let y=Math.round(e)-g.cx,m=Math.round(i)-g.cy,d=l===null?g.height:Math.min(g.height,Math.round(l)-m);if(!(d<=0)&&(_e.drawImage(g,0,0,g.width,d,y,m,g.width,d),d<g.height)){let w=g.getContext("2d").getImageData(0,d-1,g.width,1).data;for(let x=0;x<g.width;x++)if(w[x*4+3])for(let v=0;v<3;v++)Gh(y+x+Math.random()*6-3,m+d-2+Math.random()*4,Math.random()<.6?"#ffffff":"#b9e6ea")}}function wE(){_e.clearRect(0,0,os,Ls);let n=C.lure,t=.45+.55*ye.daylight,e=Zx();for(let h of C.fish)if(h.jump?.climb){let u=Te(h.jump.t/Yx,0,1),[f,p]=qx(h.jump,u);Rd(h.sp,Math.round(h.len),f,p,-1.15+u*1.9,.9*Math.sin(u*12),Math.sin(u*26)*.9,!0,u>.7?Ce(h.x,0,h.z)[1]+1:null,h.veil?Td:null)}else if(h.jump){let u=Te(h.jump.t/Bh,0,1),[f,p]=Ce(h.x,0,h.z);Rd(h.sp,Math.round(h.len),f,p+h.len*.3*Math.abs(u*2-1)**3-Jr(u,Gx),(u-.5)*2.1,.9*Math.sin(u*9),Math.sin(u*16)*.8,h.jump.dir<0,p+1,h.veil?Td:null)}if(se.sights.over(_e),pE(),xE(),Mn.draw(_e,ye),yE(e),C.state==="charge"){let[h,u]=Ce(C.to.x,0,C.to.z),f=7+Math.sin(C.t*10)*1.2;for(let g=0;g<22;g++){let y=g/22*Math.PI*2;Gh(h+Math.cos(y)*f,u+Math.sin(y)*f*.42,"#fff3c4")}let p=Math.max(5,Math.round(Math.hypot(h-e.tx,u-e.ty)/16));for(let g=1;g<p;g++){let y=g/p;Gh(e.tx+(h-e.tx)*y,e.ty+(u-e.ty)*y-Jr(y,26),"rgba(255,243,196,.65)")}}let i=e.tx+Math.sin(C.t*1.3)*2,s=e.ty+11,r=!1;if(C.state==="fly"&&C.from){let[h,u]=Ce(C.to.x,0,C.to.z);i=C.from[0]+(h-C.from[0])*n.k,s=C.from[1]+(u-C.from[1])*n.k-Jr(n.k,26),r=!0}else(C.state==="water"||C.state==="fight"||C.state==="duel")&&([i,s]=Ce(n.x,0,n.z),r=!0,C.state==="water"&&(s+=Math.sin(C.t*2.2)*.6));let o=C.fight?C.fight.tension:0,a=`rgba(240,246,238,${.3+.35*t})`;if(r){let h=C.fight?1:C.down?.75:0,u=o>.45?Uh([255,226,130],[255,70,50],Te((o-.45)/.45,0,1)):a;Fh(e.tx,e.ty,(e.tx+i)/2+(o>.6?Math.sin(C.t*60)*1.2:0),(e.ty+s)/2+(1-h)*(C.state==="fly"?-5:13),i,s-(C.fight?0:3),u)}else Fh(e.tx,e.ty,e.tx+2+Math.sin(C.t*1.3),e.ty+6,i,s,a);let l=Uh([60,44,44],[176,118,66],t),c=Uh([100,88,86],[240,210,150],t);if(Sd(e.hx-(e.mx-e.hx)*.2,e.hy-(e.my-e.hy)*.2,e.hx+(e.mx-e.hx)*.3,e.hy+(e.my-e.hy)*.3,Uh([34,28,32],[84,54,44],t)),Fh(e.hx+(e.mx-e.hx)*.2,e.hy+(e.my-e.hy)*.2,e.mx,e.my,e.tx,e.ty,l),Sd(e.tx,e.ty,e.tx-(e.tx-e.mx)*.25,e.ty-(e.ty-e.my)*.25,c),!C.fight&&C.state!=="land"&&C.state!=="lost"&&C.state!=="triumph"){let h=C.suitor,u=C.state!=="water"?0:h?.mode==="bite"?3:n.dip>0?2:0,f=Math.round(i)-1,p=Math.round(s);vx(_e,Pt.use.bob,f+1,p,u,ye.night),C.state==="water"&&(_e.fillStyle="rgba(12,34,44,.35)",_e.fillRect(f-1,p+1,5,1))}if(C.suitor?.mode==="bite"){let h=Math.round(i)-1,u=Math.round(s)-25-Math.round(Math.abs(Math.sin(C.t*11))*3);_e.fillStyle="#33262b",_e.fillRect(h-3,u-2,9,17),_e.fillStyle="#ffd45e",_e.fillRect(h,u,3,8),_e.fillRect(h,u+10,3,3)}if(C.fight){let{f:h,tension:u,run:f}=C.fight,p=8,[g,y]=Ce(h.x,0,h.z),m=Te(Math.round(g)-17,4,os-40),d=Te(Math.round(y)-21,4,Ls-10);_e.fillStyle="#17202c",_e.fillRect(m-2,d-2,p*4+3,7);for(let w=0;w<p;w++)_e.fillStyle=w/p<u?w<4?"#8fd18a":w<6?"#ffd45e":"#f0553c":"#3b4a5a",_e.fillRect(m+w*4,d,3,3);f&&Math.floor(C.t*9)%2&&(_e.fillStyle="#f0553c",_e.fillRect(m-2,d-3,p*4+3,1),_e.fillRect(m-2,d+5,p*4+3,1))}if(C.state==="land"){let h=Te(C.st/.8,0,1),[u,f]=Ce(Qn.x,ve.y+.2,Qn.z),[p,g]=C.land.at,y=p+(u-p)*h,m=g+(f-g)*h-Jr(h,40);h<1&&(Sd(e.tx,e.ty,y,m,"rgba(240,246,238,.6)"),Rd(C.land.sp,C.land.len,y,m,-.95+h*.7,Math.sin(C.t*15)*.9,Math.sin(C.t*21)*.8,!0,null,C.land.veil?Td:null))}}function bE(n){if(!C.gain)return;let t=(C.gain.t+=n)/1.5,[e,i]=Ce(Qn.x,ve.y+.45,Qn.z);if(t>=1){C.gain=null;return}for(let s=0;s<Math.min(5,C.gain.n);s++){let r=Math.min(1,Math.max(0,t*1.7-s*.14));r>0&&wx(_e,Math.round(e+(s-(Math.min(5,C.gain.n)-1)/2)*6),Math.round(i-30*(1-(1-r)**2)),Math.min(1,(1-t)*3))}}function ME(){if(C.auto||Ht.now||C.moving)return"";let n=Pt.done;return!n.aim&&C.state==="idle"?"물고기 가까이를 눌러 던져요":C.state==="water"&&!n.bite?C.suitor?.mode==="bite"?"지금 눌러요!":"물고기가 오길 기다려요":C.state==="fight"&&!n.fight?C.fight.run?"손 떼기!":"꾹 눌러 감기":""}function _E([n,[t,e,i]]){let s=rx(Pt,n,we(),Xi(ye.hour));if(s||!ia(n)){let r=Math.floor(216/i),o=Math.floor(116/i),a=Te(Math.round(t-r/2),0,os-r),l=Te(Math.round(e-o/2),0,Ls-o),c=document.createElement("canvas"),h=c.getContext("2d");c.width=i>=1?r:216,c.height=i>=1?o:116,h.imageSmoothingEnabled=i<1,h.drawImage(xn("lake"),a,l,r,o,0,0,c.width,c.height),h.drawImage(Wh,a,l,r,o,0,0,c.width,c.height),sx(n,c.toDataURL("image/png"))}s&&(Pt.coins+=3,Xt.coin(),Ht.toast({photo:ia(n),title:tl[n].name,sub:"풍경 수첩에 담았어요",coins:3})),je()}function Od(n){if(C.hush)return!1;let t=!1,e=ye.tween?(ye.tween.from+ye.tween.dist)%24:ye.hour,i=xn("tag");if(Ht.now==="home")Ht.animate(n,Xi(ye.hour));else if(cn()){if(!Ht.now||la-- >0){let s=Al.render(n,Xi(ye.hour));t=!0,i.hidden=!s,s&&(i.textContent=`${s.name} ${s.cm.toFixed(1)}cm`,i.style.left=`${Te(s.x/os*100,10,90)}%`,i.style.top=`${Math.max(6,s.y/Ls*100)}%`)}}else if(!Ht.now||la-- >0){let s=C.shake>0?Math.round(Math.sin(C.t*70)*C.shake*6):0;if(q3.style.transform=s?`translate(${s*fl}px, 0)`:"",Zr.render({t:C.t,dt:n,env:ye,fish:C.fish,extra:se.sights.fish,giant:C.big&&{body:C.big.body,fade:C.big.fade,rise:C.big.rise,eyes:Pt.lord[C.big.id].found>2}}),se.render(),wE(),t=!0,C.shot){let r=C.shot;C.shot=null,_E(r)}bE(Ht.now?0:n)}return cn()||(i.hidden=!0),Ht.hud(e,ye.weather,Pt.auto,Pt,cn(),on.button),Ht.hint(ME()),t}var oa=0;function $x(n){Yh||(requestAnimationFrame($x),Fd(n))}function Fd(n){let t=Date.now(),e=(t-Id)/1e3;if(Id=t,e>45?Ud(e):fr(e),ln.asleep&&n-oa<30)return;let i=Te((n-oa)/1e3||.016,0,.05);e<1&&(n-yl[3]<1e4&&(Vi.worst=Math.max(Vi.worst,n-oa)),Vi.n++,(Vi.t+=n-oa)>2e3&&(Vi.fps=Vi.n*1e3/Vi.t,Vi.n=Vi.t=0)),oa=n,Nx(n),C.moving||(cn()?(fu(Pt.lord[Pi(we()).id],i),ye.update(i),Pt.auto&&kh(Pt,i,we()),Xt.update(i,ye)):Ht.now||jx(i)),(C.saveT-=i)<0&&(C.saveT=20,je(),Pt.view==="yard"&&Us()),Od(i)&&on.paint(cn()?[xn("room")]:[xn("lake"),Wh])}C.passT=Pt.lord[Pi(we()).id].seen?Vt(110,300):Vt(55,95);Bx();Pt.done.aim&&Pt.auto&&(C.auto=!0,C.ai.t=2.4);if(Pt.seen){let n=(Date.now()-Pt.seen)/1e3;n>3*3600&&(se.night+=1),Ud(n)}cn()&&await _n.load().then(Us,()=>{});for(let n=0;n<3;n++)Od(.016),await rl();oa=performance.now();Id=Date.now();xl(1);yl.push(performance.now());ca.classList.remove("wait");xn("loading").classList.add("done");setTimeout(()=>{xn("loading").hidden=!0},750);zh=!0;on.small&&(ln.play=-1e9);for(let[n,t]of Rx)Ht.toast({title:n,sub:t,hot:!0});on.begin(Y3);requestAnimationFrame($x);_n.load().then(Us,()=>{});_h(()=>se.ready(!0),...Xt.chores,()=>vd(Pi(we()).id));window.__game={spray:Mn,splash:an,sound:Xt,G:C,env:ye,lake:se,pond:Zr,save:Pt,store:je,SPECIES:Ln,byId:Oe,step:jx,render:Od,press:Nd,release:vl,ui:Ht,project:Ce,depthAt:pn,travel:gl,place:we,hands:ln,tend:Nx,away:Ud,roomy:Al,indoors:cn,developer:Ux,summon:Oh,encore:Qx,soar:aa,lordOf:Pi,waiting:W1,pics:_n,climb:Wx,widget:on,frame:Fd};
