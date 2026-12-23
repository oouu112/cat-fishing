/* three.js 와 noxe-pixel-engine 을 함께 담았다. 바닥 그림(art/bed-*.png)은 pixelcore 로 구웠다. 저작권 표시는 vendor 폴더의 LICENSE.txt 에 있다. */
var $x=Object.defineProperty;var Fd=(n,t)=>{for(var e in t)$x(n,e,{get:t[e],enumerable:!0})};var zd=globalThis.__pack||null,Jh=globalThis.__web||"",xr=!!zd,Ui=xr||!!Jh,Qi=n=>zd?.[n]||new URL(n+(Jh&&`?v=${Jh}`),document.baseURI).href;var Fn=[{id:"songsari",name:"송사리",size:[2.5,4.5],px:11,depth:[.05,.3],when:{dawn:2.5,day:4,dusk:2,night:.3},power:.35,star:1,shape:{h:.19,tail:"soft",scale:.021,top:[.024,.046,.056,.064,.067,.064,.054,.042,.038],bot:[.01,.038,.071,.1,.105,.082,.055,.039,.038],fins:[[-1,.79,.87,.061,.065,.033,.04],[1,.55,.86,.069,.064,.041,.032],[1,.42,.51,.034,.031,.01,.05]]},col:{back:"#8f8460",side:"#ddd4b2",belly:"#f7f2e0",fin:"#dcd5ba",mark:"#59513a"},mark:"line"},{id:"pirami",name:"피라미",at:["lake","valley"],size:[8,16],px:17,depth:[.08,.4],when:{dawn:3,day:5,dusk:3,night:.5},power:.45,star:1,shape:{h:.2,front:.75,tail:"fork",scale:.028,top:[.012,.034,.058,.08,.09,.082,.062,.042,.036],bot:[.01,.028,.052,.075,.085,.078,.055,.038,.034],fins:[[-1,.46,.6,.1,.08,.03,.06],[1,.62,.86,.1,.08,.035,.05],[1,.44,.53,.06,.05,.02,.05]]},col:{back:"#5b7f86",side:"#b9d3cf",belly:"#eef4ea",fin:"#e6a27a",mark:"#6fb7b0"},mark:"bars"},{id:"chambung",name:"참붕어",size:[5,11],px:15,depth:[.1,.45],when:{dawn:2,day:3,dusk:2,night:.6},power:.4,star:1,shape:{h:.22,tail:"fork",scale:.025,top:[.01,.043,.071,.094,.1,.088,.065,.049,.046],bot:[.012,.046,.071,.091,.095,.084,.063,.046,.042],fins:[[-1,.46,.58,.099,.091,.041,.049],[1,.69,.79,.063,.057,.029,.036],[1,.46,.55,.056,.037,.009,.05]]},col:{back:"#676b52",side:"#b9b99a",belly:"#f0ecda",fin:"#c9c6a6",mark:"#2c3236"},mark:"line"},{id:"gaksi",name:"각시붕어",size:[3,6.5],px:13,depth:[.08,.4],when:{dawn:1.4,day:3,dusk:1,night:0},power:.35,star:2,shape:{h:.35,tail:"fork",scale:.028,top:[.011,.062,.11,.156,.171,.151,.106,.066,.058],bot:[.016,.054,.094,.134,.15,.133,.092,.056,.05],fins:[[-1,.46,.76,.081,.085,.043,.042],[1,.57,.81,.071,.076,.033,.04],[1,.42,.51,.056,.038,.01,.05]]},col:{back:"#7c8d88",side:"#d9cfd0",belly:"#f9dcd2",fin:"#f0a850",mark:"#1d86c4"},mark:"tail"},{id:"napjaru",name:"납자루",size:[5,11],px:15,depth:[.12,.45],when:{dawn:1.4,day:2.6,dusk:1.2,night:.1},power:.4,star:2,shape:{h:.29,tail:"fork",scale:.023,top:[.01,.052,.09,.127,.139,.124,.091,.062,.054],bot:[.016,.05,.082,.114,.123,.108,.077,.052,.046],fins:[[-1,.44,.72,.085,.089,.044,.044],[1,.58,.8,.073,.074,.034,.042],[1,.42,.52,.057,.039,.01,.05]]},col:{back:"#3f6c5c",side:"#93b8a4",belly:"#f3cfd0",fin:"#d8606e",mark:"#12b0a0"},mark:"tail"},{id:"beodeul",name:"버들붕어",size:[4,8],px:14,depth:[.05,.3],when:{dawn:.8,day:2,dusk:1.6,night:.2},power:.4,star:2,shape:{h:.29,tail:"veil",scale:.03,top:[.01,.052,.09,.125,.136,.13,.109,.085,.074],bot:[.011,.052,.088,.118,.128,.121,.102,.08,.07],fins:[[-1,.3,.88,.042,.08,.05,.073],[1,.34,.89,.039,.076,.049,.073],[1,.33,.42,.101,.053,.013,.05],[1,.3,.39,.008,.023,.033,.05]]},col:{back:"#28505a",side:"#4a9a98",belly:"#6fa79c",fin:"#d8745a",mark:"#0f2328"},mark:"bars"},{id:"binge",name:"빙어",size:[7,14],px:15,depth:[.15,.6],when:{dawn:1,day:1,dusk:1,night:1},sky:{clear:.04,cloudy:.04,rain:0,fog:.05,snow:9},power:.4,star:2,shape:{h:.16,front:.8,tail:"fork",scale:0,adipose:1,top:[.01,.03,.048,.062,.066,.062,.05,.036,.03],bot:[.014,.032,.05,.064,.068,.06,.044,.033,.028],fins:[[-1,.46,.58,.09,.07,.02,.05],[1,.68,.86,.055,.05,.02,.04],[1,.48,.55,.05,.04,.01,.04]]},col:{back:"#8fb0c9",side:"#d6e8f2",belly:"#ffffff",fin:"#c5dbe8",mark:"#a7d3ee"},mark:"line"},{id:"bluegill",name:"블루길",size:[10,24],px:22,depth:[.15,.55],when:{dawn:2,day:4,dusk:2,night:.3},power:.6,star:1,shape:{h:.44,front:.72,dorsal:1.2,tail:"soft",scale:.03,top:[.014,.085,.165,.225,.24,.212,.15,.085,.062],bot:[.014,.065,.125,.175,.192,.172,.12,.072,.056],fins:[[-1,.3,.62,.055,.075,.06,.03,1],[-1,.62,.87,.08,.125,.07,.08],[1,.6,.87,.06,.115,.065,.08],[1,.34,.44,.09,.08,.02,.05]]},col:{back:"#4b6a45",side:"#7f9a58",belly:"#e59a3f",fin:"#5f7d63",mark:"#35563f"},mark:"bars"},{id:"mikkuri",name:"미꾸라지",size:[9,20],px:20,depth:[.3,.8],when:{dawn:1.2,day:.4,dusk:1.2,night:2.4},sky:{rain:2.5},power:.55,star:1,shape:{h:.12,whisker:1,tail:"round",scale:0,top:[.01,.031,.043,.051,.052,.05,.046,.043,.041],bot:[.013,.035,.048,.056,.057,.053,.046,.041,.038],fins:[[-1,.56,.64,.048,.047,.026,.028],[1,.74,.8,.035,.036,.019,.023],[1,.6,.69,.027,.022,.007,.05]]},col:{back:"#6a5432",side:"#a88652",belly:"#ecd49a",fin:"#b8985a",mark:"#3a2f1c"},mark:"blotch"},{id:"moraemuji",name:"모래무지",at:["lake","valley"],size:[9,22],px:20,depth:[.15,.5],when:{dawn:1.4,day:2.4,dusk:1.2,night:.5},power:.5,star:1,shape:{h:.14,tail:"fork",scale:.019,top:[.01,.026,.051,.069,.067,.054,.042,.034,.033],bot:[.016,.039,.05,.058,.057,.047,.037,.031,.031],fins:[[-1,.36,.47,.1,.081,.031,.046],[1,.72,.78,.049,.043,.023,.027],[1,.41,.51,.039,.027,.006,.05]]},col:{back:"#8f7446",side:"#cdb07a",belly:"#f6ead0",fin:"#dcc890",mark:"#4d3b22"},mark:"row"},{id:"dongsari",name:"동사리",at:["lake","valley"],size:[8,17],px:19,depth:[.3,.8],when:{dawn:.8,day:.4,dusk:1.4,night:2.6},power:.6,star:2,shape:{h:.19,mouth:2,tail:"round",scale:.02,top:[.01,.034,.055,.075,.08,.072,.061,.053,.05],bot:[.038,.061,.079,.09,.088,.076,.061,.05,.047],fins:[[-1,.4,.54,.054,.07,.029,.025],[-1,.59,.76,.06,.079,.033,.037],[1,.64,.77,.052,.066,.03,.03]]},col:{back:"#6f5130",side:"#a67f4e",belly:"#ecd3a0",fin:"#b8925a",mark:"#2b1e10"},mark:"saddle"},{id:"kkeokji",name:"꺽지",at:["lake","valley"],size:[9,24],px:21,depth:[.35,.85],when:{dawn:1,day:.5,dusk:1.8,night:1.4},power:.75,star:2,shape:{h:.3,mouth:2,tail:"round",scale:.013,top:[.01,.055,.098,.141,.15,.13,.095,.069,.066],bot:[.039,.069,.095,.118,.123,.11,.081,.061,.058],fins:[[-1,.3,.64,.054,.062,.049,.02,1],[-1,.63,.83,.08,.109,.043,.048],[1,.65,.8,.069,.097,.039,.044],[1,.35,.44,.024,.05,.063,.05]]},col:{back:"#4a4028",side:"#7d6a3c",belly:"#cdb87e",fin:"#a08a56",mark:"#1f1a10"},mark:"bars"},{id:"euneo",name:"은어",at:["lake","valley"],size:[14,28],px:25,depth:[.1,.45],when:{dawn:5,day:.7,dusk:1,night:0},power:.7,star:2,shape:{h:.2,front:.8,tail:"fork",scale:.02,adipose:1,top:[.012,.04,.064,.082,.087,.08,.064,.043,.036],bot:[.012,.034,.058,.08,.087,.078,.055,.04,.034],fins:[[-1,.42,.58,.135,.11,.04,.05],[1,.66,.88,.075,.085,.05,.05],[1,.46,.55,.07,.06,.02,.05]]},col:{back:"#617a4c",side:"#cfd8b4",belly:"#f6f3e4",fin:"#e8c95a",mark:"#f0c64a"},mark:"cheek"},{id:"dongja",name:"동자개",size:[12,30],px:25,depth:[.45,.95],when:{dawn:.8,day:.2,dusk:1.4,night:4},sky:{rain:1.6},power:.8,star:1,shape:{h:.21,whisker:3,tail:"fork",scale:0,top:[.01,.042,.074,.098,.094,.074,.055,.043,.042],bot:[.026,.052,.076,.09,.083,.065,.048,.038,.037],fins:[[-1,.3,.4,.103,.082,.031,.044],[-1,.63,.77,.018,.029,.01,.029],[1,.61,.82,.049,.051,.024,.026],[1,.47,.56,.038,.029,.007,.05]]},col:{back:"#3a341c",side:"#b8902f",belly:"#f6e08e",fin:"#a8903e",mark:"#221d10"},mark:"block"},{id:"kkeuri",name:"끄리",size:[14,34],px:27,depth:[.15,.6],when:{dawn:1.8,day:1.6,dusk:2.4,night:.2},power:.85,star:2,shape:{h:.21,mouth:2,tail:"fork",scale:.02,top:[.018,.046,.069,.088,.091,.079,.06,.045,.042],bot:[.027,.057,.079,.096,.099,.085,.061,.043,.04],fins:[[-1,.48,.58,.084,.075,.033,.046],[1,.66,.82,.062,.094,.027,.053],[1,.46,.55,.047,.031,.007,.05]]},col:{back:"#3a4c70",side:"#8fa3c4",belly:"#f08a4a",fin:"#f0a070",mark:"#6d7fd0"},mark:"none"},{id:"bungeo",name:"붕어",size:[12,38],px:27,depth:[.4,.95],when:{dawn:3,day:3,dusk:3,night:2},power:.7,star:1,shape:{h:.38,front:.72,dorsal:1.1,tail:"fork",scale:.036,top:[.016,.06,.125,.188,.202,.17,.118,.076,.06],bot:[.016,.048,.095,.142,.158,.142,.1,.066,.055],fins:[[-1,.38,.76,.115,.09,.05,.05],[1,.7,.84,.09,.07,.025,.05],[1,.42,.52,.08,.07,.02,.05]]},col:{back:"#6d6137",side:"#b59a55",belly:"#ecdcae",fin:"#8f7440",mark:"#8c7643"},mark:"scales"},{id:"tteok",name:"떡붕어",size:[18,50],px:33,depth:[.35,.9],when:{dawn:2,day:2,dusk:2,night:1},power:.85,star:1,shape:{h:.41,tail:"fork",scale:.027,top:[.01,.062,.12,.185,.21,.187,.13,.08,.068],bot:[.021,.054,.091,.137,.158,.144,.099,.068,.066],fins:[[-1,.46,.85,.113,.072,.043,.053],[1,.74,.85,.091,.069,.036,.05],[1,.45,.54,.081,.054,.014,.05]]},col:{back:"#56604f",side:"#b3b69c",belly:"#f6f5ea",fin:"#9aa392",mark:"#7e8670"},mark:"scales"},{id:"trout",name:"무지개송어",at:["lake","valley"],size:[20,62],px:35,depth:[.2,.6],when:{dawn:2.2,day:1.2,dusk:1.6,night:.2},sky:{rain:1.8},leap:!0,power:1.1,star:2,shape:{h:.25,front:.76,tail:"soft",scale:.016,adipose:1,top:[.018,.054,.085,.112,.12,.11,.084,.058,.05],bot:[.02,.05,.082,.112,.122,.108,.076,.054,.048],fins:[[-1,.4,.58,.105,.09,.045,.05],[1,.68,.82,.09,.07,.03,.05],[1,.5,.6,.07,.06,.02,.05]]},col:{back:"#4f6f63",side:"#b7c4b6",belly:"#f3efe6",fin:"#c98a72",mark:"#e0707c"},mark:"trout"},{id:"bass",name:"배스",size:[22,58],px:36,depth:[.25,.75],when:{dawn:2,day:1.5,dusk:3,night:.6},power:1.05,star:2,shape:{h:.3,front:.74,dorsal:1,mouth:2,tail:"soft",scale:.024,top:[.02,.055,.096,.136,.15,.132,.095,.062,.052],bot:[.03,.072,.108,.14,.146,.126,.082,.057,.05],fins:[[-1,.32,.55,.07,.065,.02,.03,1],[-1,.57,.8,.08,.115,.05,.07],[1,.64,.8,.06,.095,.04,.06],[1,.34,.44,.08,.07,.02,.05]]},col:{back:"#3f5a38",side:"#86a05f",belly:"#eef0d6",fin:"#58724a",mark:"#2f4632"},mark:"line"},{id:"nuchi",name:"누치",size:[20,58],px:36,depth:[.3,.8],when:{dawn:1.6,day:2.2,dusk:1.4,night:.5},sky:{rain:1.8},power:1.05,star:2,shape:{h:.2,tail:"fork",scale:.02,top:[.01,.036,.066,.09,.097,.084,.062,.045,.041],bot:[.014,.042,.061,.076,.081,.072,.055,.04,.038],fins:[[-1,.41,.55,.116,.07,.031,.046],[1,.72,.8,.071,.053,.026,.034],[1,.46,.55,.057,.04,.01,.05]]},col:{back:"#505c50",side:"#b3bcb2",belly:"#f5f5ee",fin:"#d8c08c",mark:"#7d897c"},mark:"none"},{id:"ssogari",name:"쏘가리",at:["lake","valley"],size:[20,52],px:34,depth:[.5,.95],when:{dawn:1.2,day:.4,dusk:3,night:1.2},power:1.15,star:3,shape:{h:.34,front:.7,dorsal:1.35,mouth:2,tail:"round",scale:.016,top:[.014,.058,.118,.175,.182,.152,.105,.066,.054],bot:[.032,.07,.1,.132,.142,.128,.09,.06,.05],fins:[[-1,.27,.6,.09,.08,.04,.03,1],[-1,.6,.84,.09,.125,.06,.07],[1,.66,.83,.075,.11,.05,.06],[1,.34,.44,.095,.08,.02,.05]]},col:{back:"#7a5a24",side:"#d0a03c",belly:"#f3e3b0",fin:"#b98834",mark:"#3f2c17"},mark:"leopard"},{id:"gangjunchi",name:"강준치",size:[30,95],px:47,depth:[.35,.9],when:{dawn:1.6,day:.6,dusk:2,night:.9},power:1.15,star:2,shape:{h:.18,tail:"fork",scale:.016,top:[.018,.033,.048,.062,.064,.057,.046,.038,.036],bot:[.026,.053,.076,.094,.095,.081,.057,.04,.036],fins:[[-1,.5,.57,.088,.056,.021,.044],[1,.64,.86,.064,.039,.021,.031],[1,.42,.52,.039,.025,.006,.05]]},col:{back:"#4b5f6b",side:"#b9c7ce",belly:"#f8fafb",fin:"#a3b0b3",mark:"#7f9aa8"},mark:"none"},{id:"carp",name:"잉어",size:[35,92],px:46,depth:[.6,1],when:{dawn:2,day:1.6,dusk:1.6,night:1},power:1.3,star:2,shape:{h:.31,front:.72,dorsal:1,whisker:1,tail:"fork",scale:.036,top:[.016,.056,.108,.156,.165,.145,.104,.068,.056],bot:[.02,.048,.084,.122,.135,.122,.086,.06,.052],fins:[[-1,.36,.78,.11,.07,.04,.05],[1,.72,.84,.085,.065,.025,.05],[1,.42,.52,.075,.065,.02,.05]]},col:{back:"#5d4a2b",side:"#a47c3c",belly:"#e9cf90",fin:"#a65e35",mark:"#7c5c2f"},mark:"scales"},{id:"hyangeo",name:"향어",size:[32,80],px:44,depth:[.55,1],when:{dawn:1.2,day:1,dusk:1.2,night:.8},power:1.25,star:2,shape:{h:.33,whisker:1,tail:"fork",scale:.06,top:[.01,.053,.098,.145,.166,.15,.108,.072,.063],bot:[.019,.048,.078,.117,.134,.125,.088,.059,.056],fins:[[-1,.42,.81,.101,.062,.04,.049],[1,.74,.83,.084,.067,.033,.045],[1,.45,.54,.076,.05,.013,.05]]},col:{back:"#4a4320",side:"#9a7a38",belly:"#f0cc85",fin:"#a87838",mark:"#e2bd6c"},mark:"plates"},{id:"megi",name:"메기",size:[30,95],px:48,depth:[.75,1],when:{dawn:.6,day:.1,dusk:1,night:5},sky:{rain:1.8},power:1.35,star:2,shape:{h:.24,front:.6,dorsal:.4,whisker:3,mouth:2,tail:"round",scale:0,top:[.022,.052,.07,.082,.08,.068,.054,.042,.03],bot:[.026,.06,.09,.118,.11,.076,.055,.042,.03],fins:[[-1,.29,.35,.075,.06,.02,.04],[1,.45,.97,.05,.062,.045,.03],[1,.37,.44,.055,.05,.02,.04]]},col:{back:"#34392f",side:"#5b6149",belly:"#c9c6a4",fin:"#454b3b",mark:"#454a38"},mark:"blotch"},{id:"jangeo",name:"뱀장어",size:[40,100],px:52,depth:[.8,1],when:{dawn:.3,day:.05,dusk:.6,night:2},sky:{rain:5},power:1.2,star:3,shape:{h:.085,front:.45,eel:!0,tail:"none",scale:0,top:[.01,.02,.026,.03,.031,.03,.027,.02,.005],bot:[.01,.02,.027,.033,.034,.031,.026,.018,.005],fins:[[-1,.32,1,.012,.02,.016,.01],[1,.42,1,.012,.02,.016,.01]]},col:{back:"#3c4431",side:"#68704a",belly:"#ddd59d",fin:"#4d5539",mark:"#68704a"},mark:"none"},{id:"gamulchi",name:"가물치",size:[35,90],px:48,depth:[.2,.7],when:{dawn:.8,day:.9,dusk:1.4,night:.7},power:1.35,star:3,shape:{h:.16,mouth:2,tail:"round",scale:.016,top:[.01,.031,.048,.062,.068,.067,.059,.049,.044],bot:[.028,.048,.065,.075,.076,.071,.06,.047,.041],fins:[[-1,.33,.96,.043,.047,.021,.019],[1,.51,.95,.037,.04,.017,.018],[1,.36,.45,.027,.023,.007,.05],[1,.3,.4,.003,.023,.04,.05]]},col:{back:"#41452c",side:"#7d7b52",belly:"#e2dab8",fin:"#77754c",mark:"#15170d"},mark:"spots"},{id:"choeo",name:"초어",size:[45,110],px:52,depth:[.3,.85],when:{dawn:.8,day:1.6,dusk:1,night:.2},power:1.45,star:3,shape:{h:.2,tail:"fork",scale:.032,top:[.01,.046,.072,.091,.097,.087,.069,.053,.051],bot:[.019,.051,.069,.085,.09,.082,.065,.05,.048],fins:[[-1,.47,.57,.097,.081,.036,.046],[1,.77,.84,.067,.057,.029,.035],[1,.49,.58,.059,.04,.01,.05]]},col:{back:"#555a30",side:"#aba05c",belly:"#f3e9c0",fin:"#94915a",mark:"#474c28"},mark:"scales"},{id:"baengnyeon",name:"백련어",size:[45,105],px:52,depth:[.5,1],when:{dawn:.8,day:1.5,dusk:.8,night:.3},sky:{cloudy:1.6},power:1.4,star:3,shape:{h:.32,tail:"fork",scale:.012,top:[.01,.06,.098,.128,.136,.121,.09,.063,.057],bot:[.036,.078,.119,.152,.157,.134,.094,.063,.055],fins:[[-1,.49,.57,.089,.064,.029,.046],[1,.67,.81,.084,.057,.027,.039],[1,.47,.56,.05,.034,.009,.05]]},col:{back:"#516160",side:"#b6c2c0",belly:"#f7f9f8",fin:"#93a09d",mark:"#7f8f8e"},mark:"none"},{id:"cheolgap",name:"철갑상어",size:[50,130],px:58,depth:[.7,1],when:{dawn:.5,day:.15,dusk:.5,night:.6},sky:{fog:5},power:1.5,star:3,shape:{h:.13,tail:"fork",scale:0,top:[.01,.017,.038,.062,.065,.057,.039,.024,.018],bot:[.01,.017,.033,.05,.052,.044,.03,.019,.014],fins:[[-1,.73,.83,.062,.04,.016,.038],[1,.8,.86,.038,.032,.013,.028],[1,.66,.74,.029,.024,.007,.05]]},col:{back:"#434f5b",side:"#7f8990",belly:"#f2efe0",fin:"#87929a",mark:"#f0ead4"},mark:"row"},{id:"whitecloud",name:"백운산피라미",at:["valley"],size:[2,4],px:11,depth:[.05,.35],when:{dawn:2,day:2.4,dusk:1.4,night:.1},sky:{cloudy:1.8,fog:1.8},power:.3,star:1,shape:{h:.22,tail:"fork",scale:.026,top:[.01,.043,.066,.087,.095,.086,.063,.044,.038],bot:[.017,.044,.068,.093,.102,.09,.06,.041,.037],fins:[[-1,.48,.6,.096,.078,.039,.047],[1,.62,.8,.057,.054,.016,.057],[1,.47,.56,.063,.041,.011,.05]]},col:{back:"#54442f",side:"#b08a62",belly:"#f8e8d0",fin:"#f0b440",core:"#e23a26"},mark:"line"},{id:"zebradanio",name:"제브라다니오",at:["valley"],size:[2.5,5],px:12,depth:[.05,.35],when:{dawn:2,day:2.8,dusk:1.6,night:.2},power:.35,star:1,shape:{h:.21,tail:"fork",scale:.01,top:[.01,.042,.065,.085,.094,.084,.062,.043,.038],bot:[.016,.043,.067,.091,.1,.088,.059,.04,.037],fins:[[-1,.48,.6,.089,.073,.037,.047],[1,.6,.83,.069,.065,.019,.066],[1,.47,.56,.063,.041,.011,.05]]},col:{back:"#8f8250",side:"#e6cc80",belly:"#fbf0c4",fin:"#f2e4b0"},mark:"stripes"},{id:"guppy",name:"구피",at:["valley"],size:[2,5],px:13,depth:[.03,.3],when:{dawn:1.6,day:3,dusk:1.6,night:.1},power:.3,star:1,shape:{h:.18,tail:"fan",scale:.021,top:[.022,.043,.055,.065,.068,.063,.053,.041,.037],bot:[.01,.034,.065,.09,.089,.063,.045,.034,.035],fins:[[-1,.56,.67,.116,.123,.062,.091],[1,.6,.68,.055,.051,.033,.038],[1,.42,.51,.034,.031,.01,.05]]},col:{back:"#5f6050",side:"#a8b89a",belly:"#f2e4c0",fin:"#ff8a26"},mark:"tail"},{id:"darter",name:"무지개다터",at:["valley"],size:[3.5,7.5],px:13,depth:[.2,.6],when:{dawn:1.2,day:2.2,dusk:1,night:.2},power:.4,star:2,shape:{h:.18,tail:"round",scale:.024,top:[.01,.031,.052,.074,.082,.071,.058,.05,.046],bot:[.031,.051,.066,.078,.079,.07,.056,.046,.043],fins:[[-1,.33,.58,.052,.069,.028,.025],[-1,.62,.8,.057,.075,.031,.037],[1,.64,.77,.049,.062,.028,.03],[1,.34,.43,.04,.032,.007,.05],[1,.34,.43,.001,.031,.067,.05]]},col:{back:"#4f5236",side:"#d8883e",belly:"#f6b468",fin:"#f0803a"},mark:"rungs"},{id:"hillstream",name:"힐스트림로치",at:["valley"],size:[3.5,7],px:13,depth:[.1,.5],when:{dawn:1,day:1.8,dusk:1,night:.4},power:.4,star:2,shape:{h:.09,tail:"round",scale:0,top:[.01,.033,.048,.052,.049,.041,.033,.027,.023],bot:[.011,.027,.032,.034,.035,.032,.028,.025,.023],fins:[[-1,.4,.52,.068,.067,.037,.036],[1,.72,.78,.035,.036,.019,.023],[1,.4,.49,.04,.039,.011,.05]]},col:{back:"#221f17",side:"#453b24",belly:"#d8c68a",fin:"#d2bc68"},mark:"dots"},{id:"zebrapleco",name:"제브라플레코",at:["valley"],size:[4,9],px:14,depth:[.5,1],when:{dawn:.3,day:.05,dusk:.6,night:1.4},power:.4,star:3,shape:{h:.15,adipose:1,tail:"round",scale:0,top:[.01,.041,.072,.086,.077,.059,.048,.039,.033],bot:[.023,.037,.046,.047,.042,.036,.033,.029,.028],fins:[[-1,.28,.44,.137,.104,.036,.061],[1,.69,.74,.037,.036,.017,.022],[1,.44,.53,.039,.032,.008,.05]]},col:{back:"#1c1a20",side:"#2a262e",belly:"#e6e2d8",fin:"#e8e4da"},mark:"zebra"},{id:"geumgang",name:"금강모치",at:["valley"],size:[5,11],px:15,depth:[.15,.7],when:{dawn:2.4,day:3.2,dusk:2,night:.4},power:.4,star:1,shape:{h:.19,tail:"soft",scale:.012,top:[.01,.042,.066,.084,.088,.077,.06,.047,.043],bot:[.014,.045,.066,.082,.085,.073,.057,.044,.041],fins:[[-1,.48,.59,.069,.07,.033,.045],[1,.67,.76,.065,.059,.03,.035],[1,.45,.54,.046,.033,.007,.05]]},col:{back:"#5f5836",side:"#cfb676",belly:"#fcf7e6",fin:"#f2d28a"},mark:"line"},{id:"beodeulchi",name:"버들치",at:["valley"],size:[6,14],px:16,depth:[.08,.5],when:{dawn:3,day:5,dusk:3,night:1},power:.45,star:1,shape:{h:.2,tail:"soft",scale:.012,top:[.01,.043,.068,.086,.09,.079,.062,.049,.045],bot:[.015,.046,.068,.084,.087,.076,.059,.045,.042],fins:[[-1,.48,.59,.069,.07,.033,.045],[1,.67,.76,.065,.059,.03,.035],[1,.45,.54,.046,.033,.007,.05]]},col:{back:"#6a5836",side:"#b2915a",belly:"#f4e4bc",fin:"#d9bf84",mark:"#4a3b22"},mark:"speck"},{id:"swiri",name:"쉬리",at:["valley"],size:[6,13],px:16,depth:[.15,.6],when:{dawn:2.5,day:4,dusk:2,night:.2},power:.45,star:2,shape:{h:.13,tail:"fork",scale:.016,top:[.01,.029,.05,.061,.061,.052,.042,.034,.033],bot:[.015,.039,.051,.058,.057,.048,.038,.031,.03],fins:[[-1,.4,.51,.078,.071,.033,.045],[1,.67,.74,.052,.047,.023,.031],[1,.44,.53,.038,.027,.006,.05]]},col:{back:"#4a4238",side:"#a47c4a",belly:"#f7f5ee",fin:"#f4dc9a",mark:"#2f3f9c"},mark:"swiri"},{id:"tunggari",name:"퉁가리",at:["valley"],size:[6,13],px:16,depth:[.35,.9],when:{dawn:.6,day:.15,dusk:1.4,night:4},power:.5,star:2,shape:{h:.12,whisker:3,tail:"round",scale:0,top:[.01,.029,.045,.055,.056,.052,.048,.043,.04],bot:[.027,.044,.054,.058,.055,.049,.044,.04,.038],fins:[[-1,.27,.35,.05,.047,.02,.035],[-1,.56,.9,.014,.026,.014,.033],[1,.63,.79,.042,.045,.021,.025],[1,.44,.53,.029,.023,.006,.05]]},col:{back:"#7a5220",side:"#c98a2e",belly:"#f9dc8c",fin:"#d89a3a",mark:"#7a4d18"},mark:"blotch"},{id:"denison",name:"데니소니바브",at:["valley"],size:[5,13],px:16,depth:[.1,.5],when:{dawn:.9,day:2.2,dusk:1,night:.1},power:.5,star:2,shape:{h:.23,tail:"fork",scale:.027,top:[.011,.047,.072,.096,.105,.095,.069,.048,.042],bot:[.017,.045,.07,.094,.104,.092,.061,.042,.038],fins:[[-1,.48,.6,.114,.093,.047,.053],[1,.68,.76,.052,.049,.015,.051],[1,.47,.56,.063,.041,.011,.05]]},col:{back:"#546a68",side:"#c8d2ce",belly:"#ffffff",fin:"#f0ead6"},mark:"line"},{id:"baegasari",name:"배가사리",at:["valley"],size:[6,14],px:17,depth:[.15,.55],when:{dawn:1.6,day:2.8,dusk:1.4,night:.3},power:.45,star:1,shape:{h:.15,tail:"fork",scale:.019,top:[.01,.028,.057,.076,.074,.06,.046,.037,.036],bot:[.017,.04,.051,.059,.058,.048,.038,.032,.032],fins:[[-1,.36,.52,.172,.14,.054,.052],[1,.72,.78,.049,.043,.023,.027],[1,.41,.51,.039,.027,.006,.05]]},col:{back:"#5b4527",side:"#b88f54",belly:"#f7e8c6",fin:"#e68a4a"},mark:"row"},{id:"swordtail",name:"소드테일",at:["valley"],size:[5,14],px:17,depth:[.05,.4],when:{dawn:1.4,day:2.4,dusk:1.4,night:.1},power:.45,star:1,shape:{h:.2,tail:"sword",scale:.012,top:[.024,.046,.06,.073,.079,.076,.065,.052,.047],bot:[.01,.037,.07,.098,.103,.08,.059,.046,.047],fins:[[-1,.42,.6,.122,.129,.066,.059],[1,.6,.7,.062,.058,.037,.045],[1,.42,.51,.037,.034,.011,.05]]},col:{back:"#3f6246",side:"#9cc890",belly:"#e4efc4",fin:"#f6c640"},mark:"line"},{id:"susu",name:"수수미꾸리",at:["valley"],size:[7,15],px:18,depth:[.2,.7],when:{dawn:1.2,day:1.6,dusk:1.4,night:1},power:.45,star:2,shape:{h:.11,whisker:1,tail:"round",scale:0,top:[.01,.028,.04,.047,.048,.046,.042,.039,.038],bot:[.012,.032,.044,.051,.052,.048,.042,.038,.035],fins:[[-1,.56,.64,.048,.047,.026,.028],[1,.74,.8,.035,.036,.019,.023],[1,.6,.69,.027,.022,.007,.05]]},col:{back:"#8f5e20",side:"#e2a52e",belly:"#fbdf8c",fin:"#f8d070"},mark:"rungs"},{id:"dukjung",name:"둑중개",at:["valley"],size:[7,16],px:18,depth:[.3,.85],when:{dawn:.9,day:.4,dusk:1.4,night:2.6},power:.5,star:2,shape:{h:.18,mouth:2,tail:"round",scale:0,top:[.01,.036,.06,.078,.076,.063,.05,.041,.037],bot:[.039,.063,.082,.087,.077,.061,.047,.038,.035],fins:[[-1,.4,.54,.042,.055,.022,.025],[-1,.57,.91,.048,.063,.026,.037],[1,.6,.89,.041,.053,.024,.03]]},col:{back:"#3d3d24",side:"#857d48",belly:"#ece2b4",fin:"#bdb070"},mark:"saddle"},{id:"chamgal",name:"참갈겨니",at:["valley"],size:[9,20],px:19,depth:[.08,.5],when:{dawn:2.6,day:3.6,dusk:2.4,night:.3},power:.5,star:1,shape:{h:.21,tail:"fork",scale:.021,top:[.01,.043,.066,.087,.095,.086,.063,.044,.038],bot:[.016,.042,.066,.089,.098,.087,.058,.039,.036],fins:[[-1,.48,.6,.104,.085,.043,.053],[1,.64,.81,.091,.085,.025,.082],[1,.47,.56,.063,.041,.011,.05]]},col:{back:"#435a48",side:"#e2cf86",belly:"#f6a35c",fin:"#f4a244"},mark:"line"},{id:"nopili",name:"노필리망둑",at:["valley"],size:[7,19],px:19,depth:[.2,.7],when:{dawn:.9,day:1.3,dusk:.9,night:.2},sky:{rain:3},power:.55,star:3,shape:{h:.15,tail:"round",scale:.015,top:[.01,.039,.052,.065,.066,.059,.05,.044,.042],bot:[.035,.053,.063,.071,.07,.061,.05,.041,.04],fins:[[-1,.34,.46,.063,.083,.034,.027],[-1,.51,.87,.055,.072,.03,.037],[1,.53,.86,.04,.051,.023,.03],[1,.34,.43,.036,.029,.006,.05],[1,.34,.43,.001,.028,.06,.05]]},col:{back:"#334446",side:"#5f8a86",belly:"#dccfae",fin:"#d87850",tail:"#5a9a98"},mark:"rungs"},{id:"koaro",name:"코아로",at:["valley"],size:[9,28],px:23,depth:[.2,.8],when:{dawn:.6,day:.2,dusk:1.3,night:2.4},sky:{rain:2},power:.55,star:2,shape:{h:.11,tail:"round",scale:0,top:[.01,.031,.044,.05,.05,.045,.038,.033,.029],bot:[.013,.035,.047,.053,.053,.047,.038,.032,.027],fins:[[-1,.69,.79,.06,.059,.032,.033],[1,.7,.8,.048,.048,.025,.026],[1,.6,.69,.032,.026,.009,.05]]},col:{back:"#2e2c1f",side:"#5c5234",belly:"#c8b478",fin:"#b89a56"},mark:"blotch"},{id:"clownloach",name:"클라운로치",at:["valley"],size:[9,30],px:25,depth:[.35,.9],when:{dawn:.7,day:.3,dusk:1.5,night:2},power:.7,star:2,shape:{h:.24,whisker:1,tail:"fork",scale:.007,top:[.01,.04,.081,.115,.126,.105,.079,.059,.056],bot:[.015,.046,.07,.09,.095,.087,.07,.053,.052],fins:[[-1,.4,.53,.1,.06,.027,.046],[1,.72,.8,.075,.056,.027,.034],[1,.46,.55,.057,.04,.01,.05]]},col:{back:"#b04f18",side:"#f8962a",belly:"#fcb850",fin:"#ee5a20"},mark:"belts"},{id:"sancheoneo",name:"산천어",at:["valley"],size:[14,34],px:26,depth:[.2,.8],when:{dawn:3,day:2,dusk:3,night:.5},sky:{rain:1.8},leap:!0,power:.95,star:2,shape:{h:.24,adipose:1,tail:"soft",scale:.007,top:[.01,.046,.076,.1,.108,.094,.07,.05,.049],bot:[.021,.05,.077,.102,.108,.093,.066,.047,.046],fins:[[-1,.45,.59,.081,.075,.037,.049],[1,.69,.81,.073,.06,.029,.039],[1,.52,.61,.059,.039,.01,.05]]},col:{back:"#56654c",side:"#c2b78c",belly:"#f7ecd8",fin:"#e8a468",mark:"#3c5e7e"},mark:"parr"},{id:"goldtrout",name:"황금송어",at:["valley"],size:[13,42],px:28,depth:[.2,.7],when:{dawn:1,day:1.2,dusk:.7,night:.1},sky:{clear:1.6},power:.85,star:3,shape:{h:.24,adipose:1,tail:"soft",scale:.007,top:[.01,.044,.073,.097,.105,.093,.07,.052,.05],bot:[.022,.049,.076,.101,.109,.095,.067,.048,.047],fins:[[-1,.46,.6,.079,.074,.036,.049],[1,.7,.81,.07,.057,.027,.039],[1,.53,.62,.059,.039,.01,.05]]},col:{back:"#7f6c30",side:"#eeb02c",belly:"#fbd560",fin:"#f08a3c",tail:"#e4ac44"},mark:"line"},{id:"eoreumchi",name:"어름치",at:["valley"],size:[15,42],px:30,depth:[.4,.95],when:{dawn:1.4,day:1,dusk:1.4,night:.4},power:.8,star:3,shape:{h:.21,tail:"fork",scale:.02,top:[.01,.038,.07,.096,.103,.089,.066,.048,.043],bot:[.015,.044,.065,.081,.086,.076,.058,.042,.04],fins:[[-1,.41,.55,.116,.07,.031,.046],[1,.72,.8,.071,.053,.026,.034],[1,.46,.55,.057,.04,.01,.05]]},col:{back:"#565440",side:"#bcb48e",belly:"#f7f3e2",fin:"#ece2b8"},mark:"dots"},{id:"brook",name:"브룩송어",at:["valley"],size:[14,48],px:31,depth:[.2,.75],when:{dawn:1.6,day:1,dusk:1.5,night:.4},power:.9,star:2,shape:{h:.24,adipose:1,tail:"soft",scale:.007,top:[.01,.045,.074,.098,.106,.094,.07,.052,.05],bot:[.022,.049,.076,.102,.11,.096,.068,.049,.047],fins:[[-1,.46,.6,.079,.074,.036,.049],[1,.7,.81,.07,.057,.027,.039],[1,.53,.62,.059,.039,.01,.05]]},col:{back:"#31412c",side:"#6f7a48",belly:"#f0a05a",fin:"#ee7a34",tail:"#b09058"},mark:"speck"},{id:"hwangeo",name:"황어",at:["valley"],size:[18,48],px:32,depth:[.2,.7],when:{dawn:1.6,day:1.2,dusk:1.6,night:.3},sky:{rain:2.2},power:.85,star:2,shape:{h:.2,tail:"fork",scale:.013,top:[.01,.035,.065,.089,.095,.082,.061,.044,.04],bot:[.015,.044,.063,.079,.084,.075,.057,.042,.039],fins:[[-1,.41,.55,.107,.064,.029,.046],[1,.72,.8,.082,.061,.03,.034],[1,.46,.55,.057,.04,.01,.05]]},col:{back:"#2a363e",side:"#8f9ca2",belly:"#ea8a5c",fin:"#f0905a",tail:"#c08a62"},mark:"line"},{id:"grayling",name:"북극사루기",at:["valley"],size:[20,58],px:34,depth:[.25,.8],when:{dawn:1.4,day:1.2,dusk:1.4,night:.2},sky:{snow:2.2},power:.95,star:2,shape:{h:.21,adipose:1,tail:"soft",scale:.015,top:[.01,.041,.068,.089,.097,.086,.064,.048,.046],bot:[.019,.043,.067,.089,.096,.084,.06,.043,.041],fins:[[-1,.29,.56,.115,.16,.064,.068],[1,.7,.81,.07,.057,.027,.039],[1,.53,.62,.079,.053,.013,.05]]},col:{back:"#404662",side:"#9c98b8",belly:"#e2dce0",fin:"#a08ac0"},mark:"speck"},{id:"brown",name:"브라운송어",at:["valley"],size:[18,75],px:38,depth:[.3,.85],when:{dawn:1.5,day:.6,dusk:1.7,night:1},sky:{cloudy:1.6},leap:!0,power:1.1,star:2,shape:{h:.23,adipose:1,tail:"soft",scale:.007,top:[.01,.044,.072,.095,.103,.091,.068,.051,.049],bot:[.021,.048,.074,.099,.106,.094,.066,.047,.046],fins:[[-1,.46,.6,.079,.074,.036,.049],[1,.7,.81,.07,.057,.027,.039],[1,.53,.62,.059,.039,.01,.05]]},col:{back:"#645026",side:"#d8a444",belly:"#fae6a4",fin:"#dca04a"},mark:"speck"},{id:"yeolmogeo",name:"열목어",at:["valley"],size:[25,75],px:40,depth:[.45,1],when:{dawn:2,day:.7,dusk:1.6,night:.8},sky:{snow:2.5,fog:1.6},power:1.3,star:3,shape:{h:.22,adipose:1,tail:"soft",scale:.008,top:[.01,.045,.073,.094,.1,.087,.066,.05,.048],bot:[.014,.049,.074,.094,.099,.086,.063,.046,.045],fins:[[-1,.44,.59,.079,.075,.037,.05],[1,.7,.81,.076,.061,.029,.041],[1,.52,.61,.059,.039,.01,.05]]},col:{back:"#4f4048",side:"#a07c78",belly:"#f0dccc",fin:"#d07a68",mark:"#1c1418"},mark:"speck"},{id:"arcchar",name:"북극곤들매기",at:["valley"],size:[25,80],px:40,depth:[.4,1],when:{dawn:1,day:.7,dusk:1,night:.8},sky:{snow:4},power:1.1,star:3,shape:{h:.23,adipose:1,tail:"soft",scale:.007,top:[.01,.043,.07,.093,.101,.089,.067,.05,.048],bot:[.021,.047,.073,.097,.104,.092,.065,.046,.045],fins:[[-1,.46,.6,.079,.074,.036,.049],[1,.7,.81,.07,.057,.027,.039],[1,.53,.62,.059,.039,.01,.05]]},col:{back:"#3a5358",side:"#d8683c",belly:"#ff7a34",fin:"#f05c26",tail:"#8a7a70"},mark:"dots"},{id:"hongyeon",name:"홍연어",at:["valley"],size:[45,84],px:42,depth:[.3,.9],when:{dawn:1,day:.9,dusk:1.2,night:.3},sky:{rain:2.6},leap:!0,power:1.25,star:3,shape:{h:.27,adipose:1,mouth:2,tail:"soft",scale:.007,top:[.01,.045,.076,.126,.135,.105,.074,.053,.05],bot:[.023,.051,.077,.1,.107,.095,.067,.048,.047],fins:[[-1,.46,.6,.079,.074,.036,.049],[1,.7,.81,.07,.057,.027,.039],[1,.53,.62,.059,.039,.01,.05]]},col:{back:"#8a161a",side:"#dc3a2c",belly:"#f08a6a",fin:"#b8322c"},mark:"hood"},{id:"tigerfish",name:"타이거피시",at:["valley"],size:[30,95],px:46,depth:[.3,.85],when:{dawn:1,day:.7,dusk:1.2,night:.2},power:1.4,star:3,shape:{h:.22,mouth:2,tail:"fork",scale:.023,top:[.018,.046,.071,.091,.094,.082,.061,.046,.042],bot:[.027,.057,.08,.098,.101,.086,.063,.044,.041],fins:[[-1,.48,.58,.084,.075,.033,.046],[1,.66,.82,.062,.094,.027,.053],[1,.46,.55,.047,.031,.007,.05]]},col:{back:"#4a5a64",side:"#b4bfc2",belly:"#f2f4f2",fin:"#f07a2c"},mark:"stripes"},{id:"payara",name:"파야라",at:["valley"],size:[35,100],px:47,depth:[.5,1],when:{dawn:.8,day:.2,dusk:1,night:.9},power:1.35,star:3,shape:{h:.18,adipose:1,mouth:2,tail:"fork",scale:.016,top:[.018,.034,.05,.064,.065,.057,.046,.037,.035],bot:[.029,.058,.082,.099,.097,.081,.057,.039,.035],fins:[[-1,.52,.62,.096,.062,.024,.044],[1,.6,.89,.067,.041,.022,.031],[1,.42,.52,.039,.025,.006,.05]]},col:{back:"#4c5a76",side:"#b2bed0",belly:"#f4f8fb",fin:"#8f98ac"},mark:"cheek"},{id:"marble",name:"대리석송어",at:["valley"],size:[28,105],px:48,depth:[.5,1],when:{dawn:.6,day:.2,dusk:.9,night:1.2},sky:{rain:1.6},power:1.3,star:3,shape:{h:.22,adipose:1,mouth:2,tail:"soft",scale:.007,top:[.01,.042,.069,.091,.099,.087,.066,.049,.047],bot:[.02,.046,.071,.095,.102,.09,.064,.045,.044],fins:[[-1,.46,.6,.079,.074,.036,.049],[1,.7,.81,.07,.057,.027,.039],[1,.53,.62,.059,.039,.01,.05]]},col:{back:"#42442e",side:"#9a9058",belly:"#f0e4b8",fin:"#bcae6e"},mark:"marble"},{id:"dorado",name:"골든도라도",at:["valley"],size:[35,105],px:48,depth:[.35,.9],when:{dawn:.8,day:.8,dusk:1,night:.2},leap:!0,power:1.45,star:3,shape:{h:.24,adipose:1,mouth:2,tail:"fork",scale:.017,top:[.01,.039,.07,.1,.11,.098,.072,.052,.051],bot:[.027,.056,.082,.101,.105,.094,.068,.049,.048],fins:[[-1,.42,.55,.101,.065,.025,.044],[1,.66,.86,.07,.042,.024,.031],[1,.42,.52,.039,.025,.006,.05]]},col:{back:"#8a661c",side:"#f0b02a",belly:"#fcd868",fin:"#ee8428",core:"#15120e"},mark:"stripes"},{id:"mahseer",name:"황금마시르",at:["valley"],size:[35,130],px:52,depth:[.4,.95],when:{dawn:.9,day:.7,dusk:.8,night:.2},sky:{rain:2},power:1.5,star:3,shape:{h:.24,tail:"fork",scale:.048,top:[.01,.049,.08,.108,.124,.114,.086,.06,.054],bot:[.018,.043,.065,.085,.097,.093,.069,.049,.049],fins:[[-1,.42,.57,.106,.062,.039,.049],[1,.74,.83,.081,.064,.031,.045],[1,.46,.55,.076,.05,.013,.05]]},col:{back:"#5f5426",side:"#d89c30",belly:"#fbe08a",fin:"#f0843a"},mark:"scales"},{id:"taimen",name:"타이멘",at:["valley"],size:[60,155],px:58,depth:[.55,1],when:{dawn:.8,day:.15,dusk:.9,night:.8},sky:{snow:1.8},power:1.55,star:3,shape:{h:.18,adipose:1,mouth:2,tail:"soft",scale:.006,top:[.01,.039,.062,.078,.082,.073,.059,.046,.046],bot:[.019,.042,.062,.08,.083,.074,.056,.043,.043],fins:[[-1,.46,.6,.079,.074,.036,.049],[1,.7,.81,.07,.057,.027,.039],[1,.53,.62,.059,.039,.01,.05]]},col:{back:"#454c4e",side:"#9c9c9a",belly:"#ece4de",fin:"#a89a96",tail:"#cc4236"},mark:"speck"},{id:"moon",name:"달빛잉어",size:[70,120],px:56,depth:[.45,.85],when:{dawn:0,day:0,dusk:0,night:.8},sky:{clear:1,cloudy:0,rain:0,fog:.5,snow:.4},power:1.6,star:4,hidden:!0,glow:"#b9d0ff",shape:{h:.3,front:.72,dorsal:1.2,whisker:1,tail:"veil",scale:.036,top:[.016,.056,.106,.15,.158,.138,.1,.066,.054],bot:[.02,.048,.084,.12,.132,.118,.084,.058,.05],fins:[[-1,.34,.78,.16,.12,.08,.08],[1,.7,.84,.13,.11,.05,.1],[1,.42,.52,.12,.1,.03,.09]]},col:{back:"#e9eefc",side:"#ffffff",belly:"#dfe8ff",fin:"#b9ccff",mark:"#ffb04a"},mark:"koi"},{id:"eunha",name:"은하송어",at:["valley"],size:[45,80],px:46,depth:[.4,1],when:{dawn:0,day:0,dusk:0,night:1},sky:{clear:1,cloudy:0,rain:0,fog:0,snow:.6},power:1.5,star:4,hidden:!0,glow:"#8a9cff",shape:{h:.23,adipose:1,tail:"veil",scale:.007,top:[.01,.043,.07,.093,.101,.089,.067,.05,.048],bot:[.021,.047,.073,.097,.104,.092,.065,.046,.045],fins:[[-1,.44,.61,.118,.096,.044,.06],[1,.69,.81,.098,.073,.033,.047],[1,.53,.61,.079,.05,.013,.05]]},col:{back:"#151850",side:"#2f3596",belly:"#6f78d8",fin:"#7a86e8",mark:"#f490dc"},mark:"star"},{id:"imugi",name:"안개이무기",size:[130,260],px:64,depth:[.6,1],when:{dawn:.4,day:.05,dusk:.15,night:.4},sky:{clear:0,cloudy:0,rain:0,snow:0,fog:3},power:1.7,star:4,hidden:!0,glow:"#9ff0d8",shape:{h:.1,whisker:1,eel:!0,tail:"none",scale:.012,top:[.01,.034,.036,.043,.044,.039,.029,.016,.007],bot:[.01,.031,.036,.044,.045,.04,.029,.015,.006],fins:[[-1,.11,.98,.039,.033,.009,.018,1],[1,.56,.97,.021,.023,.007,.016]]},col:{back:"#2f7a7c",side:"#6fbcac",belly:"#f2eecb",fin:"#f0c46a",mark:"#bff4e2"},mark:"ridge"}],Gs=new Set("mikkuri moraemuji dongsari tunggari dongja megi jangeo cheolgap kkeokji susu baegasari dukjung darter hillstream zebrapleco nopili koaro clownloach".split(" ")),We=Object.fromEntries(Fn.map(n=>[n.id,n])),Il=(n,t)=>(n.at||["lake"]).includes(t),Tl=.97,Rl=.9,Cl=.03;function ya(){let n=Math.random(),t=Math.random();return n<.03?t*Cl:n<.06?Tl+t*(1-Tl):n<.15?Rl+t*(Tl-Rl):Cl+(Rl-Cl)*((t+Math.random()+Math.random())/3)**1.15}function Aa(n,t){let e=(t-n.size[0])/(n.size[1]-n.size[0]);return e>=Tl?"gold":e>=Rl?"silver":e<=Cl?"mini":""}var ty=n=>parseInt(n.slice(1),16),ue=(n,t,e)=>{let i=s=>Math.round((n>>s&255)*(1-e)+(t>>s&255)*e)<<s;return i(16)|i(8)|i(0)},ds=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Vd=n=>Math.min(1,Math.max(0,n)),pn=(n,t,e)=>{let i=Vd((e-n)/(t-n));return i*i*(3-2*i)},Vs=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=pn(0,1,n-e),r=pn(0,1,t-i),o=ds(e,i),a=ds(e+1,i),l=ds(e,i+1),c=ds(e+1,i+1);return o+(a-o)*s+(l-o)*r+(o-a-l+c)*s*r},ey=(n,t)=>{let e=i=>Math.min(255,Math.max(0,Math.round((n>>i&255)*t)))<<i;return e(16)|e(8)|e(0)},fs=[0,.06,.15,.28,.42,.58,.74,.88,1];function jh(n,t){t=Vd(t);let e=0;for(;e<7&&t>fs[e+1];)e++;let i=fs[e+1]-fs[e],s=(t-fs[e])/i,r=l=>l<=0?(n[1]-n[0])/fs[1]*1.6:l>=8?(n[8]-n[7])/(fs[8]-fs[7]):(n[l+1]-n[l-1])/(fs[l+1]-fs[l-1]),o=s*s,a=o*s;return Math.max(.004,(2*a-3*o+1)*n[e]+(a-2*o+s)*i*r(e)+(3*o-2*a)*n[e+1]+(a-o)*i*r(e+1))}var Zh=(n,t)=>Vs(n*14+3,t*3+9)-.5;function ny(n,t,e,i,s,r){switch(n.mark){case"bars":return i>.2&&s<.7?ue(e,t.mark,.62*pn(.15,.75,Math.sin((i*(n.id==="pirami"?11:8.5)+Zh(i,s)*.35)*6.283))*(1-pn(.1,.7,s))):e;case"line":return i>.16?ue(e,t.mark,.85*pn(.27,.1,Math.abs(s-.02+Zh(i,s)*.3))*(n.id==="bass"?pn(.25,.5,Vs(i*26,4)+.12):.8)):e;case"tail":return i>.4?ue(e,t.mark,.95*pn(.36,.12,Math.abs(s+.05))*pn(.4,.55,i)):e;case"spots":case"leopard":{let o=Vs(i*21+5,s*3.6+20)*.65+Vs(i*44,s*7)*.35;return s<.72?ue(e,t.mark,.85*pn(.5,.57,o)+.25*pn(.36,.46,o)):e}case"speck":return i>.12&&ds(Math.floor(i*r*.55),Math.floor(s*6)+9)>.8?ue(e,t.mark,.75):e;case"blotch":return ue(e,t.mark,.75*pn(.45,.68,Vs(i*17,s*2.6+7))*(1-pn(.3,.8,s)));case"row":return i>.24&&i<.94&&Math.hypot(i*10%1-.5,(s+.1)*1.3)<.36?ue(e,t.mark,.8):e;case"plates":{let o=Math.floor(s*3.2+40),a=i*15+(o&1)*.5,l=a-Math.floor(a),c=ds(Math.floor(a),o);return i<.2?e:l<.2?ue(e,3812882,.22):ue(e,t.mark,.12+.34*c)}case"saddle":return s<.25&&Math.min(Math.abs(i-.4),Math.abs(i-.66),Math.abs(i-.92))<.075+Zh(i,s)*.05?ue(e,t.mark,.8):e;case"block":return i>.12&&s<.2&&Math.min(Math.abs(i-.4),Math.abs(i-.67),Math.abs(i-.93))>.035?ue(e,t.mark,.8):ue(e,14858307,.45);case"parr":return i>.24&&i<.95&&s>-.42&&Math.abs(i*10%1-.5)<.24?ue(e,t.mark,.8):e;case"swiri":return i<.2?e:s<-.2&&s>-.52?ue(e,15895070,.75):s>=-.2&&s<.08?ue(e,t.mark,.8):e;case"star":return e=ue(e,t.mark,.7*pn(.5,.72,Vs(i*9+4,s*1.6+31))),ds(Math.floor(i*r*.7),Math.floor(s*7)+60)>.86?ue(e,16777215,.9):e;case"ridge":return s<-.52?ue(e,t.fin,.85):s>.1?ue(e,t.mark,.5):e;case"trout":{e=ue(e,t.mark,.8*pn(.3,.06,Math.abs(s-.03))*pn(.1,.26,i));let o=i*34,a=s*5.5+Math.floor(o)%2*.5,l=Math.hypot(o-Math.floor(o)-.5,(a-Math.floor(a)-.5)*.8);return s<.25&&l<.27&&ds(Math.floor(o),Math.floor(a)+40)>.32?ue(e,1911338,.82):e}case"cheek":return i>.2&&i<.29&&Math.abs(s+.02)<.34?ue(e,t.mark,.9):e;case"dots":{let o=i*r/3.7,a=(s+1)*3.1+(Math.floor(o)&1)*.5;return i>.17&&Math.hypot(o-Math.floor(o)-.5,(a-Math.floor(a)-.5)*.8)<.33?ue(e,t.mark,.85):e}case"stripes":return i>.2&&Math.abs((s+.72)*2.3%1-.5)<.24?ue(e,t.mark,.78):e;case"rungs":return i>.19&&i<.98&&i*r*.84%4<1.9?ue(e,t.mark,.85):e;case"zebra":return(i*r*.84+(s+.72)*5)%5<2.6?ue(e,t.mark,.92):e;case"belts":return i>.06&&i<.17||i>.35&&i<.52||i>.74&&i<.93?ue(e,t.mark,.95):e;case"hood":return i<.25?ue(e,t.mark,.9):i<.29?ue(e,t.mark,.45):e;case"marble":return Math.abs(Vs(i*13+3,s*3.4+5)-.5)<.085?ue(e,t.mark,.85):e;case"koi":return ue(e,t.mark,pn(.52,.57,Vs(i*6.5+2.2,s*1.2+11))*(1-pn(.35,.6,s)));default:return e}}var bi=.62,sn=128,Sl=sn/2,Ni=new Int32Array(sn*sn).fill(-1),iy=([n,t,e])=>{let i=[n+.3963377774*t+.2158037573*e,n-.1055613458*t-.0638541728*e,n-.0894841775*t-1.291485548*e].map(r=>r**3),s=r=>Math.round(Math.min(1,Math.max(0,r<=.0031308?r*12.92:1.055*r**(1/2.4)-.055))*255);return s(4.0767416621*i[0]-3.3077115913*i[1]+.2309699292*i[2])<<16|s(-1.2684380046*i[0]+2.6097574011*i[1]-.3413193965*i[2])<<8|s(-.0041960863*i[0]-.7034186147*i[1]+1.707614701*i[2])},kl=(n,t)=>(13+n.px*.76)*(.85+.35*t);function Pl(n,t,e,i,s,r,o,a){let l=n.shape,c=ry(n),h=n.koi,u=ue(c.back,726048,h?.62:.55),f=Math.cos(e),m=Math.sin(e),g=l.eel?t*(n.id==="imugi"?.045:.032):Math.max(1.3,t*(l.whisker===3?.095:.05+.115*l.h)),x=0,p=0,d=sn,w=-1,y=sn,v=-1,E=L=>{x=t/2-L*t,p=Math.sin(L*(l.eel?8:3.4)-i)*t*(l.eel?.075:.05)*(.15+L*L*1.5)+s*L*L*t*.32},_=L=>{let K=L+p,N=Math.round(x*f-K*m)+Sl,q=Math.round((x*m+K*f)*bi)+Sl;return N<0||q<0||N>=sn||q>=sn||Ni[q*sn+N]!==-1?-1:(N<d&&(d=N),N>w&&(w=N),q<y&&(y=q),q>v&&(v=q),q*sn+N)},S=(L,K,N)=>{E(L);let q=_(K);q>=0&&(Ni[q]=ue(N,o,r))},k=(L,K,N,q=c.fin)=>{let F=L*N%1;return ue(ue(q,o,.18+.3*K),u,F<.3?.35:0)};if(l.whisker)for(let L of[1,-1])for(let K=Math.ceil((l.whisker===3?t*.13:2)*2)-1;K>=0;K--){let N=K*.5;S(-.004-N*.55/t,L*(g*.35+N*.75+Math.sin(i*.5+N*.5)*.5),u)}if(t>13)for(let L of[1,-1])t>32&&S(.07,L*g*.62,14272910),S(.095,L*g*.62,790550);let b=l.eel?1:.84,M=Math.ceil(t*1.8);for(let L=Math.floor(M*b);L>=0;L--){let K=L/M,N=K/b,q=l.eel?g*Math.min(1,.55+N*6,1.6-N*1.35):Math.max(g*.2,g*(N<.3?Math.sqrt(1-((.3-N)/.315)**2):1-.8*Math.pow((N-.3)/.7,1.45)));E(K);for(let F=Math.floor(q*4+1e-9);F>=0;F--){let T=-q+F*.5,A=_(T);if(A<0)continue;let U=T/Math.max(.5,q),O=Math.abs(U),H=U*f,z=ue(c.back,c.side,.12+.82*pn(.3,.92,O+H*.18));H>.72&&(z=ue(z,c.belly,.45)),h?(z=h.tex[Math.min(48,Math.max(0,Math.round(U*15.5+24)))*96+Math.min(95,Math.floor(N*96))],h.metal&&Math.abs(H+.28)<.2&&(z=ue(z,16777215,.42)),(h.metal||h.gem)&&ds(Math.floor(K*t*.6),Math.floor(T*.8)+Math.floor(i*1.5))>(h.gem?.88:.95)&&(z=16777215)):z=ny(n,c,z,N,O*1.05-.72,t),l.scale>.03&&N>.26&&N<.95&&(Math.floor(K*t)+Math.round(T))%3===0&&(z=ue(z,u,.2));let Y=1+.2*Math.exp(-(((H+.28)/.2)**2))-.16*pn(.45,1,H);N>.225&&N<.255&&O>.4&&!l.eel&&(Y*=.72),O<.16&&N>.36&&N<.68&&!l.eel&&(Y*=.76),Ni[A]=ue(ey(z,Math.round(Y*10)/10),o,r)}}if(!l.eel){if(l.tail==="sword")for(let F=Math.ceil(.75*t)-1;F>=0;F--){let T=F*.4/t;S(.96+T,g*.4*(1-T*2),T>.24?u:ue(c.fin,o,.1))}let L={veil:.25,fan:.27}[l.tail]||.19,K=Math.ceil(t*L*1.8),N=g*({round:.75,sword:.75,fan:1.25}[l.tail]||1)*(.8+.25*Math.sin(i)),q=l.tail==="fork"||l.tail==="veil";for(let F=K;F>=0;F--){let T=F/K,A=g*.2+N*Math.pow(T,.9);E(.81+T*L);for(let U=Math.floor(A*4+1e-9);U>=0;U--){let O=-A+U*.5;if(q&&Math.abs(O)<=(T-.5)*A*1.5)continue;let H=_(O);H>=0&&(Ni[H]=ue(k((O/A+1)/2,T,6,c.core&&Math.abs(O/A)<.4?c.core:c.tail),o,r))}}for(let F of[1,-1])for(let[T,A,U]of sy){let O=Math.ceil(t*A*1.6),H=.55+U*Math.sin(i*.8+F);for(let z=O;z>=0;z--)for(let Y=O;Y>=0;Y--){let W=H+z/O*.75,I=Y/O,V=t*A*I*(1-.3*(z/O));E(T+Math.sin(W)*V/t);let X=_(F*(g*.75+Math.cos(W)*V));X>=0&&(Ni[X]=ue(k(z/O,I,4),o,r))}}}let D=ue(u,o,.3+r*.6);a.length=0,d=Math.max(0,d-1),w=Math.min(sn-1,w+1);for(let L=Math.max(0,y-1);L<=Math.min(sn-1,v+1);L++){let K=0,N=-1;for(let q=d,F=L*sn+d;q<=w+1;q++,F++){let T=-1;q<=w&&(T=Ni[F],T===-1&&F>=sn&&F<sn*sn-sn&&(Ni[F-1]>=0||Ni[F+1]>=0||Ni[F-sn]>=0||Ni[F+sn]>=0)&&(T=D)),T!==N&&(N>=0&&a.push(K-Sl,L-Sl,q-K,N),K=q,N=T)}}for(let L=y;L<=v;L++)Ni.fill(-1,L*sn+d,L*sn+w+1);return a}var sy=[[.5,.08,.05],[.25,.15,.12]],Hd=new WeakMap;function ry(n){let t=Hd.get(n);if(t)return t;t={};for(let e in n.col)t[e]=ty(n.col[e]);return n.koi&&(t.fin=n.koi.finC||=iy(n.koi.fin),t.back=n.koi.tex[2364],t.belly=16777215),Hd.set(n,t),t}var Ji=n=>n>=5&&n<8.5?"dawn":n>=8.5&&n<17?"day":n>=17&&n<20?"dusk":"night";function Dl(n,t,e){return(n.when[t]??0)*(n.sky?.[e]??1)}function Ll(n,t,e="lake"){let i=Fn.filter(r=>Il(r,e)).map(r=>[r,Dl(r,n,t)]),s=Math.random()*i.reduce((r,o)=>r+o[1],0);for(let[r,o]of i)if((s-=o)<=0&&o>0)return r;return i[0][0]}var ps={big:[209,98,"iVBORw0KGgoAAAANSUhEUgAAANEAAABiCAMAAAD5usYGAAAAn1BMVEUAAAAHCQ8/QklKOjhYVVVnTTlyZmR0c3V9foCAY0eNjImShYCajYefn56llo+lpKO1pZ29r6a9r6bBv7vDp5nFuKzFuKzLvbHLvbHUx7fUx7fVzcbe1Mze1Mze1Mze29bj2NHj2NHj2NHn3tbn3tbn3tbr4tvr4tvr4tvv6OLw5+Hw5+Hw5+Hz6uPz6uPz6uP08eb79+379/D89ub89+pK/GhBAAAANXRSTlMA/////////////////////8z////M/8z/zP//nsz//57M/57M/57M//+ezP+ezP///////9MqXj0AAA7USURBVHja3ZwLX+I4F8bdHXfYZZWWZAiZ4hAVURFBm/b7f7b33HIBFYo4v3c1y4RCuZx/n+ecpDTuycn/pQ1PvlIbQvtVfiGm8he28a8vgzQEmCto1dXwyxBdmaubmxt78yWQSsigqytzc3N3d/c1kCCHrkAge3e3XFbLu6vB53fcTwS6U8vlcr02y7vBZ7ccKGTRcUu1xmbWnxypRMeR4ZZri0TVej34xKkENcGi4yo03DqItB587ppgbkAgQzAqEI0+bU2wUhKIA1r03WetCTBJwJIQODKR1p9UoKubO4MCqXUQKSCdfT6ekjPojjIocCTbnX0ukUo0nJUMqnKQTylSqWRaWkGJs0GbTd+ZzyMSqkMFTqHf8gza2PgsIqkh4fAUwUrFVsFu23J9tEiq/A3TgzHioDrVMqG8NB5OWUG/jxWpvLgYlh+KMxzBKSrkzh2Ug6TO9j1MvZdLJlouPxRpOB5dXA7K8sM+Dms1mO0OcyeoYl8iEclSPT4+msePJToZXozGo9ntR0ANy+HVld1Wp9q6h+dFnMdHtVgszGJxtvxYoovLS2PVw0NZDo4sbnz6Y5YvEF6oQ+IAjiD9++FEs9mtsqvVyAyOwKnC6WlutC3DsTqPjwEF75Fo8ZGl4eeYiB4eFEK9w3yEgz+HGBhJld2vTobym0Qa/7SzW0BarRR8rynPDqzVVxVMRBWe+2yjxMfAohSqs9hS5zchXV7ayiDRamWRyXRnGo4s/brD85zXi/Uy1YGMAe91av2sHT8ige1ub01lgAgCsJ11KrG43Sg5M1XqtdxBdZYvnCYYTdO0Td00NfW8DY+OBSvL0YgSaQVQ6xDaWQem4a8q/LQT5zfJaPhBXAdQlU2WuqXYuUcgfJB6JGybI7AglYy5JdcZDg2h9jMNr25MHEk3jJbqAKEwksjCFBR+zVz0gHvhaiLqO6kglWZAgUgQWjze+5jKq7tlFGWjwnGVTkmjgMVS/KBOSwG3dOONCMXeCzeGIxe+Z1AC3yHUOh5v8t7uGlTGlLF5kQZ1Hrfyn48644g0dZY6ZLy2JRdyL1YMdAdLVarxeIa+I79JI+/slmm0fdpD4mTTAUqaLEDSJBBxyuR9ImoDEVNhZh0INbz4aS2m0trmTDAx3ikTDzsbQ2gsA1LN6hRs3fjotDpWObq11G/bsZXsCngHMWEuVcZwAVc50787mWymzqMJZQBpOOQGKRgHe19T+LXnviav1aTMRo+7s+yqg1yHCDWkXKoMm8gyEY6Oy8VOpqDOo8rKQMyYdIj5GfIUBEtErWe8LSK8a7O0yvx3mFA4LmEuVVIZlBBBBV7sRpLUoTJgyWrBKJTxlDgQK2tExkOWlvwGW/Iq3lHnjkw5tsXU7z4uKcqlAEVEGOtumVAdY0JRqyXkLEs83XCDQDBGz6nlSQ7fRtq25mdqSTawqdPNC6qOTDIu2VWeRky0WyYpAxw+R0nBx5rA6dNAyOg130q40XitVO9gtrQN7bnl9h4mziWYg0saUb4vAtJbTP0+DJ9tHGTaYBif1yl6ykeiJvR1zXHTm2k3+ZKKA77I17pN7WAmNWakVYSSPHqTCYe+NrFgfA3G1ErIqA6Zy5MeKJynJPLkLk8Z5YMvGzZlcitYzuumbd+A6sA0LGFYqh6whq8ZKtlu03oyQcbC2mazmyzj063xNNwwiKdIPUlDOUXMrZT1XEXcXdf9YpPocCYQycgsHAveJlE6j4kVqWliyJw+IhAF6yVkCROao91EBw+ob9mR1JOWbeiR6LnZJtqE2sskqYSnFiYUhwQUR8qaRxTPgwzH5zmJOGRH/qPyINvI0jbce8eoPvW5L6knJWvfb+pQOJrXofYxlYIU50KJaFo3qRb5cHj5+FJ+YxgkhX8l5BqfchKy3BxVA0ol/KyYYGJYB3WhECI+1WhZb2rfvn3rxDQcjwydWiSiZUbUhFoUMqFpYnw+Tx8MtkYK2IDH2LuatpnWOXy585mW3gctg22dw8FITqeyKQcB/fXXX9+iTvt9h+OS2hJpykdSbnIw6fhK+gS7kM0wZKDwlEbcO0eHeLMPXmyazJchxzQTpRaJvv3zx/Mf/xyCJHNWnjgwUDBQOIAhfUI0MpRKsI1jiryHHbX0Hp8C0VL6uLznbwKJNLkuUHnPQA0S/cFEZ6f7nBeIVmniIERNVoXCtMBxxlD6OI/BOgrWYeJID0HSU9LX4sjsFW3ssRrgBu3wviiaOiG1QlRnRG0HmeD8r4oVPNluyiGnwGtOXspwuvkYOwWoOUx6ubxJixfpGafxpfQ2R0/lPeYQHKeiFysDu4OJyHb/kER10wFpuFnBxXZTCZkzPh3llq1DITvKeN1isDoEq7OQ0ZGaehd3vEpEO7wrxHVSwQMRjCE11Lq2DWcse5DAd5ntgkiajnX+1VlMrYNc4pBpKqa9h5M+txUyvsfHPjoyWTUo7FFOeMq5HuZm+AEsELWeTk/qNliSifsdakNONG3jUZZjzUTBSeJFespDPPCPvEc7NO+IeSS+FEfWdGQk/zLbOlf0pdowiXPCwPksExEZDFu14+RvjMVbbjgXihq9+F6fMlyHQ+wzEHxIL8f9LLLmVKJI9YsimL2ohnMUqQw8hsNO0oZkpkZK8YBS70B6QyNK9bxI5dJk0WgKk3sYUSg0Kd/09drzG/Oy7knsxKXpRTUSNXUWtsOymlqdNdirOuZRqAzwPXIAKQ6dH+WW4mizaBz3TtQJGkEPO6Ij62BVENbrzSSCLPKF7svwzP9AI3zIOLIhQN6fnu+WyGzXujTSiyX46KeqzF7kJOLhBL2I4csNlNRU1n0s7tGRWsgJkLIQXgTlm4lYAyaqCQSTMkhVQD7N3wYK49FqezxK4cdvpHj5Fg4x79M+pFIUKCiXOdJnWpPx6qC7F7ngwLdcEbnTm7bjZCpgxjI5PW37nbIoFgbKIz7KjENGSZ6SNAgJsOFICZZ3EAWLnDlSE4XLd2ghar1oAvda1xFENrTuO23/1JPerrqAF8jWMltNM1XHmUFn//ilRMZipF57iYYiyxJH+ng8SNXkSLYq7Qii0yyoOG19AKpxjyMOgaH29/zHn7rYCXRLZXv7bIIhHKNo/FTmkmC99BzTdsiIGRwZ9+WO9DpUlKicx8oApcEll8ETtUjEQHj3d6/sF7vGIoMXmVcvz/gQCTHwQzZuSMYgKeQa3Y0PXFA06UcPikzYmhNHDJvvxiuatRiM/rnC+4yGNqa9/sneOd0qrhrLifhTwAm4AT1/IH5X3vsQk9vyZcFEjFokeQsdygluy26WDXb1TqlqMhF8YZ/kFHnoEu73DidHJl7C3Pzl5Lx/jg0+Bfpev4/zFPpsonPRi45iIjHzJCrcRuI4NmVBb2eRiyh9wX1BRMFlVAf6MYE0/2D8ff8limodrl6+9euWNGBDxfCmNUuX7EhhuujIggARCnWgO6ly/ED0o3KAB4Y8AH2/6IXDg61ADHIhHFS5QLLjZ5NxuIzEF2M3gV7/VdUsFgU2R0CE5cSRHJPXsZaExPLJkZRXkShngafO4A4PWa+HzqTP5n+A1Uu1zbx9qhfOXkOhWy73/UpszJIv6ysNBzMIpfNMc8GFtE0hR0dSoSnCtit0cN0Ztqfn5z4aoOj3TpEzfn6xUQp+7KoKl7f0o0n+U/6uX/KheiyVwuUKfPFI9blqFNmNXIcOLHgrdyT37EKnCacoBoPB2eP949Pi6fnpGT+gTx7okeZI1O9vDD0/diaRksvLJv6iuutqC1YPXrQgQNj9iyWDBUq9BCteJGdREQleLHg2AzCDxfz+8R7aAoien1hx6nqnp5A7p6enm0H8ONk5EtHsh+pcvCL2pkBpDQNdwjBhJRZXjPO+1AkyHoP1I2TMNC1mQ5bBdD6fTq+nbj6fA9Di6emJdXb0rhfiSNj7fkzlss2/1S13XLUcqRW/DMBYJ5Eor4PnobRr9mKR7Fhk1hwMzOR6OqE2vXbXAEQaPZmYi5A5hy5rwBx6CDhhAvT2leUSphVhgZZciVWvLMPCccsFHTRXKR3GaO61MrayFmCUmk6BCHjmCITrVFhFHPkOX3dyOYPPpZ8dN+rC8vXrYGp2u1rJZXK+Q+eZV5fR0nCMVS6khIuFHu9UZUAZwLHQw39KXc9ZJMNj6Pn5u9aYjn+OeYmdTcsZ3l51MrzgZZMJSNY6v7mkg+cYMnnJq6HSusJJPsgzmU6dspRHWBpM713ayErIS1kGSSt84jKaN5dnYFXEA1AlIKoQ+xZvyxyKMwNowFi2UgbTB9oEKq1zsAGdm5sj1nqG8ween/LfnuxevTW8wFU3uKAjWxGEd90WG/ZRHRgcFvf36tqCSAahrJqQTtN7Uuj+KCA4f+DVaDyj278aDQsjXt3Egpet2uq6ehJo7rkZO7G2ms9tfIaaujdHAI1GY1oxKKvraMHJvpVocBQsvAlXsJm0WLDb0kmr5in00lYwBKn4lDoaqCzHtKrzgZZ1st9MhxWQwzG8C4U1q7Su7qzD1ykuZNK+n6iJMRaqm8WHloHsfXXkytsZLr2lBYPgt6rLik6Y1EJxgANRrWRc6vTHoCVkDPlLBSCQDFOnssipPsByuFpwXNmwOtqC3c66vnGEl9Vpps6eWw32Gw79BbEnINAIaoKdXl/PxY32SCAYh3gF+wpr3eCAVfm4CtnSG3lc6gAEhwx45somIKwSFVY4o66vLewGLHX84mi67roaDQYHykvDGK1vhRx82E80mRqsapxIZ99T5QOZ0HpYI66vj/ujFP67CbD2w2AwOFhfKOEzSyNtN6DKoAZcGs62CoaiqR2AHaUQp9HIzA7HCQLPFBjPrB5u9//ZewnZYglovgUUxigEOxZoPBpdvg9HjseIKv/D7WWHQjdRzAPt+8lvavhXb4PyCIXpL2Oq29mww/+YADUy7LvfBoQGPv6vLsazyy7/o4XSTKbV/HcDHd3Adxfji07/54gSJgc4N5hP/8tA+AdIP4fd/lcYZTWhCZzqnfzHW1ffljCOwgSu/M8DdSefTNS0Kk9OvhCRmpaDk69EZCdfSSDS6IsBdS8hx7T/AcLSma8KldQ1AAAAAElFTkSuQmCC","iVBORw0KGgoAAAANSUhEUgAAANEAAABiCAIAAABBBqFjAAAgaklEQVR42u2dX4wcx53fPzU7LbUUyVuz/KOm/liruzM8Dg7xGrmHzUNi8gI4RvIiAkFsPySxkCe98THyPcQO4Py5h0QIAsj3EFBIgPgOOYs8JHfOGRZ3jLvAG8S2JmdKHIoUOaQossn9MzXSard3f71Veaiqnp6V5MjSktwlpzFY9Py2qqe76tvf3/f3q6pumGy3eVOTJpg0yN1qVjdpFwAakya4Y/fx5P6eYO4uOI4J7CaYm6iZSQvcN+14P2u7Cc9N7vUJ5iYAmjTXZLt9zXd/etgJz03u+Du9NScdP4HLhOfuL8CpCeYm2wQlkwa8LxrrvgomJjw3uTsnLXm/ttH9Q3WTuHVyO04a9j5ukfuE6iY8N7n5Jk19f1///UB1zard3QRtk+3OtLy6z+6zvQ+1e74Lmh/VJW4CuMl2+3pB3eu33b6D2r1Ndc2P32FuArXJdmd4bt/dgvcG1O5hqmt+sh51E6hNtk/ZU2o/3473KtrcvY25T9lzbgK4X3/7vfe+4xtOHu0D8m6K0wCkgEznpcnBWxCdQyrDAnQsYCD9r+r79x3P3S3k7S+ofbd4AQcuxSGDXDQ4DV/FAVoGPchEd3FzgJguZLis1F2YC5gzOSqTmgW0mI60OpCi0gBWhTySn1an7n2eu/PI28uY+3f2eZzGUa7kuAxS0RqXyWoOc/5foEUvyiDHzQUycxoQfVpMBu3YjrrUi2KANgpfUoIlA41CdAeVQRbAqrKy9aLHn8fi/3j45J5W3vsFeXsKc99zz8uwwGWRzJ7FseE6uDkPLxw41l0PshHmBqdFU8McYjzh5aEYlCNLO15zS8xPRQPt2BAaWFenAwUq7e1lqyMmgwz1sswYD9AzD57cc5jb3e509y7m/tP6C7gUCy6V5VRmCAhzyEoXl5WtHJfhMkBWu/6/EozBn+K06A7MRQ/bjuqth8tKkwcy8xbVFhMKBwttVEAqaGn1IENRmhyATGbwUPNYlJnTMuigUlT6F4dP3puYu63Iu/Ow+375HbnVx2UyY3BfxyFL3Qg1LTMdXCYrEWoOaJV6QVaBUAaU6AUZeHrzlgZo0a/IIBIeM4BMv1J6JwvQgBaKdX4Q9VwLZkT/LxnmEYUK1RL9SmkyVEAqSkurj9Iy6HmjHAi4RP0hCjmQy6D4+cwP72QzNj8UImq3wXE7YOfuCOz+28oL5UwOKU7LTQ3fBJJljUMOdCCrSiYrx3AIeTQqgLegVRUx0OKyx4MvZqAl5hUGGbqKUgdiFhhkaF9FgxPzA1QWo1hgAIp+/eAODJfrFkAlg2dQSOTLZHVeZhYhk9U2KmOQcaD7NwcZCtXkZ4+cvDs8t78I73bA7k/XvrNu+7gMm2KP4jSW8lZHDkQCs8hyF5fJTD7uUudkpoNr+2LlagxFg0tFBiEmDRGoG0WportQCwVcBqrUN+rBAVCFrhI9b3CpIeCdQ1G2ck+QYnoAqi2tHirqP9WSwSmZyVBtFChcEzdlbBOXvGwTXps+edcwd5t6dG8i70/L57EaCzaVG21sJoe72Dks5c2oxg4EPMmtbnSXyEwXNyfLlUXLzGmcLleJek7hWtI6I6sG2pDhFLREn5GBp7E5nAJvfFVM9MXMQKPUPw4W5Z3sjFQW74hVI1p8xKBgpmy9DpmYKvhQMnMO2jLooOZQWmY6qLmpLW0VtoGbin+bxjVftg/imvzyMye5K511m/yX2xuw+1H+PE5jU3lMYzO5nmMzXIYFp+VQp8wZ6TPXwiIHF+RWBtHilMyckeWaBYVjgzMxblW4FrDuXqlhTuH0Oq+AjqzWACXm56IrzDWgVZpXgyWMjc9IZfHCTk0B6/y4hrkDwIb6cZB6SsEMSknrj2Mkq0G5xDlFwFwj/p3CTWGncImxycvuAd5onbwLPXWPwe4vzXewqbT6sgT2695XYjVOrduFGuZaODbsQg1zCqtlaUEOVGGBkuXXcMgMI+Zb7eB0OWOCk/VxK5noXkQYMsiDJ/UuNSRKNMxFSwY+As1Ed6AdfKvpjvIpI5eajTLGinLQDRm7Vo3nBgsoH8lmKNR2yyqcwjacVRFzdc5rYj3tPfCyfQCXcGGXfG7zY4JD3TaOdbsN4g891f/95nPyZIrNsGCPguavOhyptDxyo4PLeMz4LAMgNxdwWdPNlYe6IfWw9Bougzno+IqyvBCoi26wrHY8sJqrWdnK4+9nkCWDTFqd6vj+bzI4Jq1T0A5whMR8SfRCBNwckJjjok9BLiZ458QcEf1aTdVloMCAV3tZ/ImYNBn4s8qhD0Vj41tOLaLaKIdSXtXRcChoxM+U/6vZPEETEvObt3BNLs2cvHMeaR89OcGf6s/dC5BiKS8X2K/KU122M2wmV7u4DJvhkKyDa8s70aU65HAHp7GZBK8KrlUeWsBlcquKGFpy8BROyxKV3sdpmVmQFRNHEY7gKFs+M1K5VA2su4URULzbrZws3slqHBu8EaEzAwrFOq/WyviKr8ZUsPLFNryTVR6FBwCZ+bEMiGWuuuYJS997VaewatoqnIpsp9zIzzYi7U3hmtgmLjH2wZfdA1w5ePL28tztzk3sIuH9Mj+O1bhZbCqkkJVXIltcPYZFnlioMY1Krh+PCY6YXLh5HMu6O1VlaIHmrWMbLIxlRpZ9xYWxn79gmKm+3IAjvEXN4sDIYAFdnYDzmZEELSEPksMRMWdw1IqtiumiQBvIIns5Ma+hTaRqBwMZ/GI8e2Jl8IpP0YCGc9jfQ0KKGAXKwDDue0kZdzztTdVobwqamuIEiXnqbWzKO4dO3l7M3Zm0zSdA3lvmOWyKZd3m2K/HfmolV5FLCzxdT49pfgpPjJwOGLn+GkeqvszAyM0FDtd/YVAudRK0HKxybwNZ7kCbmREIZHUBNFQgoBx4z9uLP4cMeqAT4wUZkIlZiAzXq1m8v44e3HSiSyWmVBDzGmRjhxr8ArKm8ZMDvOWVmPPrh0sRh1qEDGVQGjTKoBh52IC5AUrTAOXGXW0Nees83sc+RP7YydvlW+9Y9v9XwO5G+Rw29ap/3ebYFJdiv4nV8mYHNyfPeC8JFrnUxWbl0zk2etIrXdycPBG8Jw65FoYNJOsG33qjh2vjkMNhp7zVw7UBOdgLuZKlTmBBl8mBLi6TlR7oEDHM9HC6XDXR4mWcFm8JqPWCLIvBhLcsgK7lSlQ5slTusiX6lTDqD3AElOgz0ZL5lErZ+sXo4CqHhrT+DKVZ+7dOLVqOOIUFp7RVyioclasNgUUMaV0ILBpuFNg2sN7VNrEP4B580T7E0pGTtxdCtw95a70XIJfPF5CGiWLnDC4t/3qBTXEnsMgbnQCUz3Vxc1jkfEyhPdPBtnGZvNXBtbHgsvKzXWwmV0ajUvJEB6vlmg8tvW5Tki3IDXA6jlwdkUML5U0qMOGOyMGFkYwD3BFAZhZkhdpkkCPSOlWu6mjxWPEyboQ5HOucgtmRBYB1XhtpRHRpTonWNcxpUOu8UsccsM6ZOOrvLXqj0ogqhwZc2Vb/xIJTPUsWMYdVyqIj2oZWaadMhb8g75RzDW1VRN4UtlEXedgHcOmL9mFWPwby9hbm1nrPw9e9Z5TPL8Cc9KoBzVb5hQVcJq/3YqJf4ZR87oz09CidYVs4Jc+8Im/pmPI4gqN8akGu6Hgo5Sd3rLtTdcyBt8xGzGU4teGBEjCX4ZQsn5IDESguA2/RNcxlsnK6nBm3DDqiTQ1hwc+KNqOhfVOzOAjzStrVcP54GR2d7LhFAVk56ICWlolj/EMZ/LTx6L+xquPIrDriwCrtwCoTwacdyioT8afsB2jPNZxtaI+8sfAiwSXYB7EPv+geYvgrkdf8xO5v12G36V6Q89lIy5//u7igd70aa77xuzgk6J4cjoBL3vxd4Re1wxjQ/BieGdfyf6l5qpY7uHYK4PGqTC43eqPQojLe6jWdLg+bKvUgyz2YhZplxVv6o7TL6ulYJloGHdDJoC2tKNoGMVcXKhLzIFQVPeCAxLR9Qi7m8LyM60VJWrd4HRldf5BxWgY3QFNWrXsDQDnQ1dwn8MJOowx0UQp1NKo9UIqGQyka5so//Dv1Znrsz/8vTZiCAooTPMijfdzDrH3E1JW99MzDH9S/rMKqnH01dkAI8cpzZ2pppxtwQ978RXIhG4n0txbkktfgoWJ5pVdeeS0OqOe16u3knXZU7gRLPh9BkMvNXhTgoaIsLYaR8uVQUVaiZSVUlNVFmAWaq/4cejJYHOXeBm3oy2BxFP8aX9FU09ATczQxX4Lq14EsWka5vcQcg36cyFRZeuVgVDEZHAcDfUhBIyAZZYZkCAiIQQbxM41Ms2XY8v/6MuLY8h/YcmzCJv1xwAE3/94XWYd1eB/egyEsnWD5xMPXnttlzN2GYdM09m4OuZx9DbLkbLuylG+8BllyboQnOV8JcBOzsjHXevloDWQZkFwNFrlW65XrR6EnNxZHlvxZ6MvNfi1R4mFRB0EFu5olwK7mRFbbzUGVcMkjDuY994zBrm/q/AqOKwbMWHtf/kCZsV/LgcQcG69FMvhbXCrClxJKAtrKCnY6fgxiEBc+Hm1CANyWY8td+sd/+8O7bgM2YB3W4D14F1bh1omHLj23yzy3i7Db/OPvQDs5GzILcra6fUle/xL0yjdGhJT0jkFfztcsF44lF78kF8dBcPnoDhAkbx9N3p4bB0GeXG/vtNx8dqcEWZqXJbPzpM9/wHJxJwjKGqVFH9qLNwnh7jKL0RfHhIbpeLKsTknM6XELMjiN22E5JWahOagf6oaYn0IKBXiE5ZQ5ZY7kSE5JhJqJEATpsGUQw1aPrRvIDbb85yM7fOkffTFgbv17vH+CNXgXDNw68eDrzz2QP7dH83PBQZw9Ajtzrcnrx8oxi0t6zwqdukUunuY36/yRS79HX9fyc7m8vQiaJytHlsv1PmiORCFILjf7oBNm5XDfFyuXFoPlYH9UccVEGUeouNqPlnD8crAIs8kAafl/Bb2fGC06Ki3Tj2AynjgrS3PYLqd7QLAoKkUog3AmifHRQxR2Tgdl5g816Ae55v1yWQE9ixquvh8tqhYqjtmzX9V1G9DoMfV1ptps5TQ9QcLmCVea5lXKz57cHT232x42l7On5OxCzS0ir5+SNxbGiKF3Ws53kvO6uqHl4mnQyVuzI7d72bvLmiP2gEMn1wITBMChkxveUtGD76dihyVZDtpLVvo1GWfARMCRrM76Yc1y0K/pqnnoi6ksWWIAE2MC72FJTBv6tdtmsTlsj6jaAYteEYZTUuD6I43o4eWy5gAwI8A5kgHQjzSWRScbhV1JoD3JgzOtOG+r/jf/qG479B9+QgFFzgas91g3vG9YM7xrMIZlza1vTkV5twsxxC7BrgDklxEWZ2dr2k6Dbr4xW3OUuqbuqyy/BpJL7RgEBNnevFKpsQpM/eSd9rjb7SX5PBjJKxD0kltpcqtdLo2BIFmejwePlgC7ausnq0fHRVuvJuNCrRg9fGDrj7esgyuMjRAo6I8zUGUJX3MUTTNfoysDJIO5ALWRpKv72XpgsQNq1Sf/je/+5CO0EWx2arCrhRTvwsCwhLv2TdV/bk/Frfk4LHz00JfXqy7vN8/NQ196I0vyJsmbbbnQGwPBpUrL54Etrj7bvHp0x+8l7+zs8iSfryVcwm0w6vvqcz4N95mLN9zF2r6bxeUhMnUGwLV3WpjFzYrpJaaNM7HurJgezNYt5buLYdlYOKXZKP52WHRiRjKuNEVpFhOjazdDJoMuJZSmBrUYxpae+fLAeRUuyxrhSYYYtpj99h/taLfH/uVPKLoUUGRseNjlrMP7Oe/nvJdjclYghxt7Sc8lZ2ehLWqxxgTzyevzwuKY/DxXt/ixipgtDDnDQvqLVBrJ5aj58u3ToHmykiazcn0RNEeKKksiNzuojMOVsMtkKUctNpktD/XD4tOVArwLM8GyWqAW4zQh4+WUDAzMNgeUuh8tfZhNDKL7YaHhMJ6iKnB90GJM8M7DeZlehNlyGBbOJMOg/8SYKONmxy26hkINaS3gMOCn6+k4uk8t55LXJg1U/zIjIlC1pKVqQwfaT3/rj2w1jAFuq4MiZK1Hn5wGNHKmIMnYyNmALQ1M7eLw/KfZvvXYM3a5tIeKqIK1nDtrl9fsoQLn1wbr8vxZu7JmDxQhsaIOykVjV9emzJPWz1RTqVxeQ2nI7HTuFU959awfzLafyWENtFz3QkdPvX/QPuKbu7Dvl6hs6v2D9q/lUEJq10vULGAfDhXtxpo/5tRGZh/qA3aj9JppqnjSPtSHNRmYqLWzRvGkTc+KyeGgX+Q8VbRtelGGpnoExFTx21ObT9qHztriYLiFeGRq80mbnrWbzUq2+4q2GCHgA5ZsqnjSphfL6udgqjho0xxKW6SA4necNViczbA4CzZ3zu/Er/YR7DVnwWpn19w22DVn17BrbnuN7dRtn8Vec9vX3PY1/F9buO2M7TW3vea21ygfcdtgcds5ZebkESc5m2uueIT13+afPbp3fKsGjSu8+JBzUd2fm0WZ4G4AdHKhrvd1lHHzYKLn0kBydRb6Y5Z32sk787VIE8iSfB5yuTmSaMmto1DI0sjSXD7aXJmXld5YPBFihZplcHRctAE0zQ5/nSfDD5NxV9KdlqtVrRg8XSk+UGtnaoZ+Mf5zJKbNZWr5ubngRsOn7j3zKOlmaxljE/Imox3N1vhnc9aniykIkq5yr+s57+eswXttjOZWj/+zSyNYn/4om197IczVbndQqZwjeocMhbQXy55foZ4FFvxcRy6mcTZOKLZOB5XFwZyQAthg0dNVrdiYRfKOHKE6MiBLfTlc1C3lSh+QgzFaRMtqD1KZievmw6LoVFqEg4fR0lR0UeUjxOTe8YmO2ZNhL1imK0GADPugy+kclYXn6AwNaJmurbIehttSpk209HAp6FJHi/GCUsdp8X3km871rMI5bcGRWbDkDiyZG+33HfOW3GIcWLSDuI8D67zR7PiXBYcOZeolXd9a3NZpl7cbewFwtXEIknNHk3Pz8Wsak8DzI0Xvb+IfVhrfFzNyqZNc9iMZ0XK1I1cX402fQirvLMo7vTFL3qmNZABGbvVBJ0vtylIu+96drc5BVnphNCnmUzwEQScD7am0HAQwJaZdY8RKaVWJmDTKuJDbi2CiOfQVjQwD6SbB0q8AV3FhxO4Hszyzge28RWrxwYjwCGGEz5Xs/Oha6OpTbp7hDJuaTcOmiQznByQMG4aNRdYNa4a1TP7gn2Jg+TTX2vzo+3stJ2zkXBel+UI6svS6oGmPmlIu9FE6uajlczE/d6kb2cWnZAu5UuUwo46+5i1Zcj2TJ3qA3Mj9U2SSPJMsByO3itpigqI2DJoBycqcHOhGTHsP25YDvZqjx8NOWnUPTmKOiu7E5YDBEog5DATrGD104p3mYXcURz2QSoZtQGo5Fe+spZbBaZo2sDGW6vMTBU5TeozORq0ySo+HsUdXXfsizONqacsqKxbiccCH2GYsinfgcsiwsN3ePP215O9/ya2eZuNFll7chbh1V2eXpHJuMcykOId8oQ9t6fk4MWuez8p2r6bhNJBc1PJb9TuepD8nz3SjJQWab8+hKJ/q1uaukVyfl8c7Y8LuZoZCVHfUSUtHUWyoTm22iU5WjqLqIEiT1TmoZrtEth60S7qxUzMwiTkqqlMVACOmW1upbyCTYYdhynSFhqwcdgA+U581k8mwx3Tx0YcC0jJYqjIAXPaHmofeKFx1ozkyEVXeXoyjzYwgFYClx3JGLg34c2ALXMp2vvHn/+LBLz9jB/NszDH8tru8sAuY2UXMbX7tBTkHrqarvtCT3kiZoXT5+UW54OfbZFVYvq56I0tDo5CrizKr4zT/DEX5zqI8VVk0Csm78jgjYae03OpKBsyGYiDL3fKwj5HDInhZ6aJSOVBUEaUMckhlpmYxOaRlq/DhdmVBVbPckKHnFR1XDdYs02GnHOaoFDeyVMKO8MzDeCg/P1mHnXKYe2EXfs7FQV6H6F5z659bes5FvUVmHY7cgnOZpdrPLZl1xqGtM16ZOYclc85YF7864xzW4v9ah7NY23+v80Pgod95xm591a5rt7ZY5gu7MA6xy1PoXjFjig3Dzkf3Gf57PUzLAXmrt9M79xcjcwRhV15bjINg3lLI9e54ZhW52YXZ5GYVFBtZ6oJuLs1GJ2tkuU6WXsYFUZ8M5sL5DAI+mibzFWPc8BHjacO56P3TmqWo++tk6A+VV8IOsmTYjlIvql7zgUONpYW1X4oRAtKyFq6WeS10NUjBVooYtnKkzVY69tk0tSjVRA0H65p1zfs6TC3x2/IcN7Vc/NcV4D4VbG7HVOG1v/E8TqMyyOUcqEy+0Bs9UO1N4xeGyOdN4Kq3TCC234qWK4aGppHJbC9Q4zVfJkMhT/VQbbnRQ2kaGQp5vAdabvnqgRflsZ4s9VGz1YKo8lAftKzE5VJoOdgFZLWa86gBmenKoMad6LLVFUMAQcyvrgd/PYqv1+nWcJnFQfNuFbeGinTra2NHFd2o4obXiDWLTPtz8G6x79Sz1vVDNOp8sGmcq75W+8a6vmVuRGbjxGYtzmm77YkNt43dNrbElQzPvwQ8fOD4+sqpXZ7LtPujEefCEKqci9msng6T587nFf8lb2rI5cJoyDm5pMcH6fPkSju52h5LqcP4JM0cSG60kzyrSbEUSG61d2S5msuzslKn4TRZmePCBy7g0gdmN12mxq8pGBl2a7+VejWWDHUcVvFlOrFYMMqwK8P+WJweypgdh6rXCpZ+fWihKFe/RzlbC0vNztFVIczc3NJsdthM2cxCfLoZia2ADR3HVQ1rhvcMJmclZzX0y4cCjj24Bmez+TzKrPtWq42lbKgiLoNL/QLMdZXT8OvhMr+zrnIaaVgb5xnxWl4+nXou9LXkhpEniQvpQGVysyePUxd/stSTx+rMR7liUFoOmvAsIwo/m0gOmIrV/DwOafVRs2EIxE8kUX7kSqO0mDAEEixBn82ikOmYbxsGv19O91Eap6OG8zKuD7My7NYscSBuGHZK3fdT68LImCNMnQrPWjSN9IRzPQuB5xxRrhkLzumw77Audw5r24HhKkqz2G3cNrbESW43cdssL5+6XeC53csNf92JKm899g25WYTE7Gf9GuBUrhZMQSMtny48TOV64f9FA3kiRhs3o78+Er3zUrQczlEpSnvAoZCDYcWArJoqQS0HetCWwSJqNkQeMwZ0aUbgE90FXcErPiizK8MYg/vs9PQiIMNR2gVFOd0Vo6t0sS8WDuXLOGS6K0NqGRBdBn+q4xQBLbqLQwYFpLhcTT1r6TlnLNo6HVwnJjpQHxMU1qXO5jEyOOoC1HJbYsu+28IK+er3by9+9hrgPvTc/uo3npOrtTXojaz8bC7XqbEg8mQhecWamgaS5bKEx1koczgvV6KlYsGDPVnVtWgamenJoJJ6Pu5mQ/XGRkRgXS1GzPm6xTr9GuaATIaLMj2OOdOV6XHMDf+nTDOyuFqturBzi6B/1HnpK19+IRQbdETHWRHkOKx91rqudWkIY21hHc6l1uFcYS3Wps5ibRHRllrJnRgrvD1YuBNOUu15tH3o9vNHny/fK6Rlgi/2tHezkCdGnpoGcquQIx5hwTvLSl4ermMOFLJq5CAjPClk0Au5kjiJTYwpW2ZshM304so/HQe4DCqOXPkywx7o+iBY+a7BjUa3qiGvaNH1ySYybf7kzEsf2gLHvngcp3F+IC7k22TV4Ix66KvWZc51RwxnU+twNmJuG7uNKwsrfVfqS4NP+yKAPYE5d8cuAIAFjodubiBPBITJrSK43axApTSQ5eCUy8OFB6KsxkzeQRMC1UHwvzKTB7D6WUlKA2V8WnmAhUK0H/mIEq2ScaoSbZWT1eXQoIK7lGlTS855hOXA91/9WKvnj33xuZCzDWk8LYP6pMC+nZq3Fudya3E2tRZnC7uN3U6d5LbElebC2sKudLe63wC3E3/JN2iw3vDhSEYDGloey2U5OmIFDV0eylHIahXW+GeXpDIoKhaUmRyFDCIv+vxOKxdTT2tnorti0tqqUp8E6VU67yNyJT4zkv/nn32Sx9LUMedVnei0hrlCVvulNjgaxVedxZb9cr3r8yhvFOd2t8fVXQTc3UXbB8/hzx79Bo2CRiqDQg7qEeaUpsGGMiEcrpzsIJcD0Rd7IA56MqMj4YHSpcmlFd4NEqBpctFhRmCIOYY5pKKpOdAc0nK6+N7PduExg195+nnRRXwLTxGex61NeBLtah6QZ1NcjmXDmTeGC9y2Te07wN2Z11f8Cd+QwwUNUGm5kga3eyjiZjUPovBAUWHOc57MFNULaMphyPhIK+4MCwDldVVlSYFgARkW//HCbj5O9StPP4/TonMcMkird6TgkNVc/GRmB5afr9yJlzbdhecJ7wV6+7XO5A8fOF5FHjRm5aCRVaqcnxzIUZWT9WFsgaI04/Smcxn6CwgsKLoYWeK1/f6Fl3a3tb8yG14EFcaFQ3jbl9Xc2xc37/TLwdQe7OO9fDL/heOATEcIqlkfIshMUXOyiCnKmZGHDS515GS9Ay1Ej2HutgAuCDg/vyjM/jjz/t18G6LaF/TGXn1ZxR+o4z7IjTGEFjOa8FLGVx/J0IQcSmvcpaqRS/39i7sMuH/QOobzj+vX8hnOvLtXXnao9j697dlT+tDt36fH64QXR+3COwjD5CvCXNHvrrx0+7p2z75yeN+8Y07t5/74V9PHw0DZsECl37Yv3e5f3MvvuN5P79JU+7k/7uQb8fb4S9Wbu94ue/yC7/mXae/x9mffvRtd3aMn6e6PG95vjV05V7dPrnbPAo77BnAjzKl9grY93qwTwH3cVlL77QrVnuyVT9+M6j4AHJ9gPcRecKP7q4k//lV8srbdd63RvE96ek+RnPsY/1X3bqdM/X8vbz+ls/fDybjdO/g+ZQG1r69n75DBPUxLd8K33mPt4iZnsmfjVrd/L+Bu97GaAG7fiqLdvIY9NcY1AVx9a9wD1+D2dh9PAHcP8lz9YvbanJEJ4O5xzN23zn3iWyfbBHC/amtOmmCCtgnPTQA32SbbRBfv6vb/AEVd/oBbQ1RQAAAAAElFTkSuQmCC"],tank:[88,41,"iVBORw0KGgoAAAANSUhEUgAAAFgAAAApCAMAAACGNR5iAAAAnFBMVEUAAAAHCQ9JOjlKOjhSVFhkYmRnTTlvcHJ1dnl5bWuAY0eKiouPjYaUhoKcjoijoqGklY+unJSyo5u3p5+9r6e9r6fBvrjDtqzDtqzHua3Hua3RvrHUzcfd1c3d1c3d1c3e2tXe2tXe2tXo3tbo3tbo3tbr4tvr4tvr4tvw6OHw6OHw6OHz6uPz6uPz6uP08eb79+379/D89ub89+r1HoMQAAAANHRSTlMA/////////////////////////8z//8z/zP///57M/57M/57M/57M/57M/57M////////BcDBYQAAAzhJREFUeNq1lwF3mjAQx+2obSeWCCGURadbKooBViLf/7vtLgRKAJl907vXh+XBj3/+F3JhNvtqhLO7REi3dyGH2/X++HZ7brDdH3lRrG6uN94fZXFzMg1/H1lR3BwcbjnINWTvdmpDxiQQkXw7cBDua7Vcg4v4GjINV9OOURrumS5ZQ5Yyzl7/bd0PTleX2UGgJ1htABxiKVmWxdk15F8Hzrk3NrYwpEdZMxlDAwAKTE2+Avzz/ZTnI2iolzSuxqgWDEBoHNWxNDFRmrdDnsOdhWepoHtpHABXY/nJPNsxQYeZxDS5eO2iqVFrXAUk7/Aqky39gs3ABrCUXbRWK7NYQyOL2IuLbCDnWB8p7XJjpRqliGt1dqllWdbo8wia8nWOpYdBZx3RS1TaoM69/CRn6afsgeZ3mHOFlqxF1xVvrBzSOmfKcmPOnx2I5YCs66fBMJXsYZej2TihIl3EsnKcpycg99DhoSHvqkacQZTVRJZKkRp8dhYfDwsHDLGnM9MzA8H9W6e4lVKiVqwA/ADgqm91qGeGVtylmlBlL9oLhCBgw7kCsLNYOE4Jg2VDL7TiFmZl79/mIhUBGJ4gqgqLp7SH0ThYjaUaPw2K3UqBdlGPC64jSfWtO5XrCQdg9SUyKK4qOIoIniGUEMv147z78p2MYFSshJVNjHLBYxcOihAER5HY+WRQOqbnsUtcF/+IiIQhi0Fi6F/AetZI14WfcNu6v8Ix83607SQmcCFIwBRCqPGMXgl5BL3AnM/RA26tybUR0uLCgomLMCEopebrJ7SxWnme9/ERueTxWbCXl7pY1vt8yrkGS9/vLsfYN3HpAGNIJEzvqJ/g+36SpFma/WHgwovb1su3uFz3StZiZ/TULPPNYkcMXWccp5vdTogkyRicvtDg+QCri2mandULXfQSDOJRtNlwZLPLGwdspoANfHu1g3bFi+HWBIqcpinbJZyn+GOi/QO4j8V6gj/FYP9H4wRxcxhlkkxyURpQg7FtAYeR2GC6S4DszVH4DnygU80/8EewSOaHUz4QDEK91hM6tV8JgwmTet8bARct97+2xP3vGLoR7Ps9vm3oZnUXLmxpr770L/pG+jGXC7eUAAAAAElFTkSuQmCC","iVBORw0KGgoAAAANSUhEUgAAAFgAAAApCAIAAAA+iXkHAAAG1klEQVR42uWZTYwcRxXHf6+61+5gByqJAm0JoSAOWU5EKAdfII5EDtzsA5J9wzf7BDc+hJB8MkcLIS2KhBZOEeJgHxDiYjkoQs7Bh+FDyUgIvNgiW8TErjVEaXveq+LQ3TOz64+d3Z31ruTW6K+n6qmu9/79r1evqmH/XfLUDDqTN/nJDu32rRDk6SRC9lqubp8nhSfGRfkU5sV9pwjZT2SVT7MK9syrnQy226tp+QSW7v0pgY1Oym7SP18K8m6rVeY98C5JYM+I2Mbw86LgJ3fPKZiigiY0YRllRUHBBHWYoIIKv/HL81k18gwlTd5lFt68e84MTahihq4dI3lSJHlyJHtyBA89is8ScR4XT9yorGi0RB22wOVt8VKOX7vMEGTeTDtb4uLX8ZwldIRqZXeOYp4UO2xZyJAgQxaQDhGkRxHkOdzJLJ4iUvhcxNduVLrQWMm7Ly5vmYgZw9iUjk0f8vt4zqwNHr1zHIuoxyKJDlMkBRLkQK5JayDkSAYiCKzBc0jsUDziEIcT3BrOU5yk8HmBV/9RadXoQf76wvKW5SxzylvTz7m6dk4VU/R+paOjpqiihmqwVKsFTZjVmoOmWlOw1NlG0FQrQfMRy0GplaDURlA50iUL2kzxbxPUBXWvmUNd1iJbiZboQfSZC1bxtyPLW6gsZ5T3ptJ4b+206ktm6D30o2MyCoxqNGBgAa1JAYPU/mpSINXkHvN6ZLVDjkCA1q6R0KEIEpAVZIj7Pm4F5ykyRabMLHyXA3zx/UoPNTe/sDxriZ23sgtoubj937M6alSYvPlbJxnBKKA1GtC6j58ufmMSeWpnQSC3M2I90nIRoCavdizImItVEGQVAfkEOYNcRWocOMFJx0X5HRbgIEf+9LodXvzwS0sz7TVm5KL55w81r2pqLJzCAvo5NGA1o4Axid9ahBS6N58GpJrcYx7jei0wVsQAavIAWkaAgNDZLQtEJENGEvIZXELA/QH3CsWPKbj+rSut25+9wvPXztqzrL28tPmma1MuRu+cs5uL8BVSTVrFerVrIIENsBobTMLuUmD//nOvAh4W+dge47QuCMi03eZRkNg5LXcQj0Qk4T6NA7cIHREfvn7l+UsX8qc4dI2PX13a8e7zg160eUO063Ey7Zma81PR8ojIHxr/uF2mWhh2LOCR2OewiLTUROSB84ZbQw7UxDMHL2Ofb/Tl5XL7dcG/mnUBpBr6mKdb2qnePbFXdQaG4Cc6n7678Z/j9voR6GFlootOI2OxtMXHcJ3z/wmUNQtD4rG8Nth8uXzM7dH3fmDUCpox0MyUHRWvRMteiYo3oopv242oeJWo0tpMGpn6Q47Wt0w/SsHaJbM1QIkKRlCicsYYKPSr7IpyVMHk5zruJcdUFtVhDi3QA8EOxR1MjdUGqkdO3cnC1lXEXfFDj873E9t3qmZjEd3Z+WF3N+IKVBDJASKy2M+slV5Qx7vndIVZq8fBvTeXi9O/4vaFcvt7h+BJEV6CgPQoAamRiJtCqXFhghJwdf/P1u8p4niQ1vUx54hMZZDJ7AhkD8Aiedjljgx5CK+QW7sv3hOkwceXLh78xpf1L5e4dr3c/g7qg4a0CAEqZIjUuCGuxq1MsBjbvseIq3ARqTpbmin5PExWj8kOebyaRnIFkH8JxyeJKYdut5Kqrnhri7qRv/vHiwB/P27Xzz8u3pnqiBdOaK6UxgTNqFRaNFaihdei1jJa4bVAi9qKoEWtRdCiNtfWwrW6YM6riyreJKpMJQ7xSjSZyhHitc9E1uUFb0Rtc0fGiJrRPDROalrRjGU0RU1tCb+oFnWE3o/2SaP3uX3j4ubx7nDHIfDes6fVVebQstGFykq09FpGLbwVUVuC2nTVMiK1uqBSqwSTWgkdO+MMOm1vSMa5Voa/fXvpja+f0ozloaZvaxpYQlOl1qhGux/0HnqPm6tXZw155yw8eL1z+KyVjbpGFxpbWNQyaoEWWOHVRXXeXFTXK8KhoK5fFNYtEJ39i3fPPzjKG189qylY9moDNW92VDXqvaHd5/1bV7Z2nL8TFh7T92v/Wxr3+t3hE7iKomGhooTCU0QcuB67Y4ephQaPxJ/+eWkTt+56Urup84w89vbgo6vbOVuTeQth045vHTqlrlFXWdloUanz0+qwNmvgz18/v6lj33zxlFpjqboc39rROatsl4K5dG+vnz1zQovKpFJXaW5+dHfWI6adn+vKLGHs/MByV0+A53K6vckp9lwCyLtGwRzP+Mu9+sS2VR5ll518yJeuPNdg8lz77t4HygkRu/GZLz8RBvfh18ktfxN6lB/7Z2LupR95Lxwo2U9X3ruh/w8Tdr39QXtftQAAAABJRU5ErkJggg=="],small:[58,27,"iVBORw0KGgoAAAANSUhEUgAAADoAAAAbCAMAAAAalWyJAAAAilBMVEUAAAAHCQ8qLjg7PkVJSkhwZGN3a2mAY0eKiouPjYaRhYCajIefn56gkoyllY+lpKOvn5izpJy2p5+8rqa8rqa+sam+sam+vLrBv7zCvrLCvrLFuK3FuK3Z1M3e2tXe2tXm3dbm3dbm3dbr4trr4trr4try6eLy6eLy6eL79+379/D89ub89+r9+OstMb3cAAAALnRSTlMA////////////////////////zP/M////zP/M//+e/57M/57M/57M////////RPQdbgAAAbBJREFUeNqdlAt3giAUx21by8p8JJBrOJZFENr3/3q7gBhqbcv/7XCOxO8+eNwg+EM5DqZpmx9OOJ6EYiqEmIJm+KTRzdNgjg9ECM2unwxockWGfYDmcTxOaItPhAjHSrm6v4cfx8/N2vebZbilYJRIPkSDnFKdUwfjk2hL1NTeamk1Yo9nvdB5zqhLUzO1UWOsrkc4sEKzDqaQZotZ5tpcWzUa720n0WxX0hKwpu5ZAzD8FNADOEcgYG1FbrXRBUzL5K20i2uzevNgbMOWtVvdNzcw8/9itl/cIptyZemv17Ljxc0VDCY0OltA2u509QGJ0i5Ud8yqcL5ApItqE1aXX624qE6vg1oV68yoT6oEUlKMsSIMXxxJYIclnE4YhbsErGBM9U2ZMVSsAC7yzlXczhWukqS7JArDgmlrFW/gpkO4KIqCwcm425SaC2y8QAqRxdO0klxKAjP9JnLWD2C96vz4LzRKdgjRsqwYr8jo1VF69h5OfqR+S0lTxDmiFed8TH5jKMOfgNtx+0aU83mAEGHZvS4xmPg63tpnBvHm1se/2lnupcDi96kt/Jce/AMD8mMETUUvuAAAAABJRU5ErkJggg==","iVBORw0KGgoAAAANSUhEUgAAADoAAAAbCAIAAACiKQvsAAAD0ElEQVR42tWYP2wdRRDGf7N3zzn+hS1ArBuUBuQGgagQVRoQlKaCjnSkoyRlqqSjAMkojUuDaFJQICpLSCgCCbnBeUEoClIkryHBSyTgPHN3S3HvPT9HtvMcOyFs8Wk12jfz7bdzO7MPHvAQkGP19gCJ3jXykX06/lejfDi6PqKe7+kuPwrqysNKBpGjbf0+iObjUldm9ij/0acmB8TOR+b6ydZ57bAW7bC20q7WrjKGSmVSq6usrBWs5KtnlmdVN+/DQO7r4L64fd5a1DCr9PZrNJ420Xq6RPZ0f8LbkBCPJMTjtnLh37yGzVU6qO0E3z+7fO9TlUNm2/T61VvntcW00u3a7LQa2mBt1CZoF60NmqN1QfOm5mA5KvMmKJigzqtL5rwVW1o+rXPYY59ZVf/0/PJBuZv3Z7ynzOt/nDE7pYrVaFxAAxZpAk2kCbSRLtBNYe5xA+YhQ8SRCchVZB53GbeIg3KLwdk8l1/4sdIn+fXFpYPycD/GdTyjGWsqldq20e1atz8wjarBLKoFbaM1aDvKVO2wDu0Y6xotB81oxkDBCDoRWKLJNZPT6lAnVoiW2KDTE8v6+ND8K7deWtr73t1X419O0Z6mizTQgEGzRhNo1mgD7douLfMYc4TxnN4CRAiwBkEEJJIDbgsyLiLgwM1TrFB+ziCx+eHJb87ac/U/Ly/PVCaaS+ea9QW6tRGPdvcpdxECOZIhR2DEsrcwsUyITqvTr1zFVRAhIiAB2RjxLjzF+5x4N29SfDtjVbvOTuwdHJI9DGGCCfGQwCND8OQ0su/Me/uYvfR7WIDh1LH29gXk4qgBdWtsws1qJrrlxQv1O+egQgJEJCBT6CIuIGMUj0u72E/2sCfmHkHiaDL5rjvIY2wgfT1zz/Az4OEGLlDcoJjCsp97ioSrKGoEXBrthPEOJ9jnMWMc5U+CanSB5Iou0UELltDI38hfV9qrGzJ7xbrzxKJJpWVtZVBqLSora52rbIAOvA6wMmgZrQhaRHXBXFTnVZI5ryTDqyTFG0nxlvv7IWn2mpNlb3lVu7e0jdYlbTCNWqN1tXF9ZW96M1aKu5Z9d/KsDmotapurdQ4bBC28lskKry6p8yao0NcFFQw0c+nKhWknb7x6zrqkbVSrTFFl/ebKQWXi/rgCr99Zml7zpV+kTAxqykThceASblRyPx5e2DvGb0PaioYffl+5d2s1e5cjh2mGPn3qPXWVueqjraVjaSnlsAwO9WCcpXc7VBfl9gyfH0xznY/srTzGV/XB0ubdUeRhPV52fpZndn3sWjzq/9/0419C90del7DX5gAAAABJRU5ErkJggg=="]};var ba=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),qn=(n,t,e)=>{let i=ba((e-n)/(t-n));return i*i*(3-2*i)};function oy(n){let t=n>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Ma=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Gd=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=qn(0,1,n-e),r=qn(0,1,t-i),o=Ma(e,i),a=Ma(e+1,i),l=Ma(e,i+1),c=Ma(e+1,i+1);return o+(a-o)*s+(l-o)*r+(o-a-l+c)*s*r},$h=n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4,ay=n=>n<=.0031308?n*12.92:1.055*n**(1/2.4)-.055,Wd=(n,t,e)=>{n=$h(n/255),t=$h(t/255),e=$h(e/255);let i=Math.cbrt(.4122214708*n+.5363325363*t+.0514459929*e),s=Math.cbrt(.2119034982*n+.6806995451*t+.1073969566*e),r=Math.cbrt(.0883024619*n+.2817188376*t+.6299787005*e);return[.2104542553*i+.793617785*s-.0040720468*r,1.9779984951*i-2.428592205*s+.4505937099*r,.0259040371*i+.7827717662*s-.808675766*r]},tu=n=>Math.round(ba(ay(ba(n)))*255);function eu([n,t,e]){let i=(n+.3963377774*t+.2158037573*e)**3,s=(n-.1055613458*t-.0638541728*e)**3,r=(n-.0894841775*t-1.291485548*e)**3;return[tu(4.0767416621*i-3.3077115913*s+.2309699292*r),tu(-1.2684380046*i+2.6097574011*s-.3413193965*r),tu(-.0041960863*i-.7034186147*s+1.707614701*r)]}var Nl=n=>Wd(parseInt(n.slice(1,3),16),parseInt(n.slice(3,5),16),parseInt(n.slice(5,7),16)),qe=(n,t,e)=>[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e,n[2]+(t[2]-n[2])*e],Qt=Object.fromEntries(Object.entries({white:"#fcf8f1",red:"#dc3a22",redD:"#b92a1c",orange:"#f07a26",orangeD:"#d65f1c",yellow:"#f6bf3e",yellowD:"#e3a228",ink:"#26222c",inkL:"#4b4551",gold:"#f0ad1c",goldD:"#b96d08",goldL:"#fff0a4",silver:"#c3cee0",silverD:"#7f8fac",silverL:"#fbfdff",blue:"#8ea4c6",blueD:"#566d95",brown:"#b98b4a",brownD:"#5d4a28",cream:"#f3e0b6",jade:"#1f7f8c",jadeD:"#1c2f66",warm:"#fff4d2"}).map(([n,t])=>[n,Nl(t)])),va=new Map,nu=n=>[n.s,n.b,Math.round(n.h*99),n.c,Math.round(n.k*99),n.t,n.m,n.r,n.d].join();function qd(n){let t=nu(n);if(va.has(t))return va.get(t);let e=oy(n.s),i=e()*90,s=e()*90,r=(x,p,d)=>d*(Gd(x*10+i,p*3+s)-.5)+d*.55*(Gd(x*25+s,p*7.5+i)-.5),o=n.m,a=n.m===1?[Qt.orange,Qt.orangeD]:n.m===2?[Qt.gold,Qt.goldD]:[[Qt.red,Qt.redD],[Qt.orange,Qt.orangeD],[Qt.yellow,Qt.yellowD]][n.c||0],l=[],c=[];if(n.t)l.push([.118+e()*.012,0,.062,.3+e()*.06,.12]);else if(n.h>.04&&n.b!==3){let x=Math.min(4,1+Math.floor(e()*3.4)),p=.45+.6*n.h,d=e()<.5?-1:1,w=e();for(let y=0;y<x;y++){let v=.4/x;l.push([.13+(y+.5)*(.78/x)+(e()-.5)*.07,d*(y%2?-1:1)*e()*(x>1?.36:.12),v*p*(.85+e()*.35),.3+.34*n.h+e()*.22,.62])}w<.42&&l.push([.12,(e()-.5)*.1,.07,.34,.2])}if(n.k>.04)if(n.b===2&&!o){let x=6+Math.floor(e()*3);for(let p=0;p<x;p++)c.push([.24+(p+.3+e()*.4)*(.7/x),0,.013+e()*.014+.008*n.k,9,.7,(e()-.5)*.3])}else if(n.k<.55||n.b===1||n.b===2){let x=3+Math.round(n.k*13);for(let p=0;p<x;p++)c.push([.27+e()*.62,(e()-.5)*1.05,.013+e()*e()*.05*(.6+n.k),.08+e()*.2*(.6+n.k),.5])}else{let x=3+Math.floor(e()*3);for(let p=0;p<x;p++)c.push([.1+(p+.35+e()*.4)*(.84/x),0,.03+e()*.045*n.k+.012,9,.95,(e()-.5)*.34]);e()<.7&&c.push([.17,0,.022,9,.5,e()<.5?.22:-.22])}let h=(x,p,d)=>{let w=-9;for(let[y,v,E,_,S,k]of x){let b=k===void 0?1-Math.hypot((p-y)/E,(d-v)/_):1-Math.abs(p-y-k*d)/E;b>-S&&(w=Math.max(w,b+r(p+y,d,S)))}return w},u=n.b===4;function f(x,p){let d=Math.abs(p),w;if(n.d){w=qe(Qt.jadeD,Qt.jade,qn(.08,.5,d));let v=.6+r(x,p,.1);return d>v&&(w=qe(Qt.orange,Qt.gold,qn(v,v+.22,d))),x<.2&&d>.3&&(w=qe(w,Qt.red,.5)),d<.1&&x>.2&&(w=Qt.gold),w}o?w=o===1?qe(Qt.goldD,Qt.gold,qn(0,.34,d+.06)):qe(Qt.silverD,Qt.silver,qn(0,.34,d+.06)):n.b===5?w=d>.62?qe(Qt.brown,Qt.cream,qn(.62,.86,d)):qe(Qt.brownD,Qt.brown,qn(.02,.5,d)):n.b===3?(w=qe(Qt.blueD,Qt.blue,qn(.02,.46,d)),x<.235&&(w=qe(w,Qt.white,.55)),n.h>.04&&d>.6-.16*n.h+r(x,p,.14)?w=qe(a[0],Qt.white,.08):d>.7&&(w=qe(w,Qt.white,.75))):u?w=d>.66?qe(Qt.ink,Qt.inkL,qn(.66,.95,d)):Qt.ink:n.b===1?w=n.c===1?qe(Qt.orangeD,Qt.orange,qn(0,.4,d+.1)):qe(Qt.redD,Qt.red,qn(0,.4,d+.1)):n.b===2?w=qe(Qt.yellowD,Qt.yellow,qn(0,.4,d+.1)):w=Qt.white;let y=n.t||x>.062&&x<.955&&d<(x<.22?.46:.8);return l.length&&y&&h(l,x,p)>0&&(w=qe(a[1],a[0],qn(0,.36,d+.1))),c.length&&x>.03&&h(c,x,p)>0&&(w=Qt.ink),w}let m=n.d?qe(Qt.orange,Qt.gold,.55):o===1?qe(Qt.gold,Qt.goldL,.45):o===2?Qt.silverL:n.b===5?Nl("#c98850"):u?Nl("#57505e"):n.b===1?qe(Qt.orange,Qt.white,.35):n.b===2?qe(Qt.yellow,Qt.white,.4):n.b===3?qe(a[0],Qt.white,n.h>.04?.45:.9):Nl("#fbeee8"),g={at:f,fin:m,metal:o,gem:!!n.r||!!n.d,dragon:!!n.d,dark:u||n.k>.6,tex:null};g.tex=new Int32Array(4704);for(let x=0;x<49;x++)for(let p=0;p<96;p++){let[d,w,y]=eu(f((p+.5)/96,(x-24)/24));g.tex[x*96+p]=d<<16|w<<8|y}return va.size>160&&va.clear(),va.set(t,g),g}var Bl=[{id:"white",name:"백잉어",star:1,note:"티 없이 하얘요",wild:"lake"},{id:"red",name:"홍잉어",star:1,note:"머리부터 꼬리까지 붉어요",wild:"lake"},{id:"crow",name:"까마귀잉어",star:1,note:"밤처럼 까매요",wild:"lake"},{id:"lemon",name:"노랑잉어",star:1,note:"볕을 닮은 노란빛",wild:"valley"},{id:"redwhite",name:"홍백",star:2,note:"흰 몸에 붉은 무늬",from:["white","red"]},{id:"ink",name:"먹점박이",star:2,note:"흰 몸에 먹을 톡톡",from:["white","crow"]},{id:"redink",name:"홍먹",star:2,note:"붉은 몸에 먹무늬",from:["red","crow"]},{id:"orange",name:"감빛잉어",star:2,note:"잘 익은 감 같은 주황빛",from:["red","lemon"]},{id:"yellowwhite",name:"노랑무늬",star:2,note:"흰 몸에 노란 무늬",from:["white","lemon"]},{id:"tiger",name:"호랑잉어",star:2,note:"노란 몸에 검은 줄무늬",from:["lemon","crow"]},{id:"three",name:"삼색",star:3,note:"붉은 무늬 위에 먹점",from:["redwhite","crow"]},{id:"indigo",name:"쪽빛잉어",star:3,note:"푸른 등을 가졌어요",from:["white","crow"]},{id:"sun",name:"단정",star:3,note:"이마에 붉은 해 하나",from:["white","redwhite"]},{id:"blackwhite",name:"흑백",star:3,note:"먹구름 같은 굵은 무늬",from:["ink","crow"]},{id:"inkthree",name:"먹삼색",star:3,note:"굵은 먹이 몸을 감아요",from:["three","crow"]},{id:"silver",name:"백은",star:4,note:"달빛 같은 은빛",from:["white","white"]},{id:"gold",name:"황금",star:4,note:"온몸이 금빛으로 빛나요",from:["lemon","lemon"]},{id:"goldmark",name:"금무늬",star:4,note:"금빛 위에 어린 무늬",from:["gold","redwhite"]},{id:"silvermark",name:"금은",star:4,note:"은빛 위에 어린 무늬",from:["silver","yellowwhite"]},{id:"gem",name:"보석비늘",star:5,note:"비늘마다 반짝여요",gift:"gem"},{id:"dragon",name:"용비늘",star:5,note:"폭포를 오른 잉어의 빛",gift:"dragon"}],fi=Object.fromEntries(Bl.map(n=>[n.id,n]));function Mn(n){return n.d?"dragon":n.r?"gem":n.m?(n.m===1?"gold":"silver")+(n.h>.04||n.k>.04?"mark":""):n.t?"sun":n.b===3?"indigo":n.b===4?"crow":n.b===1?n.k>.04?"redink":n.c===1?"orange":"red":n.b===2?n.k>.04?"tiger":"lemon":n.h>.04?n.k>.04?n.k<.55?"three":"inkthree":n.c===2?"yellowwhite":"redwhite":n.k<=.04?"white":n.k<.55?"ink":"blackwhite"}var Zi=n=>fi[Mn(n)]?.name||"잉어",ly=()=>Math.floor(Math.random()*4294967296),so=n=>({s:ly(),b:0,h:0,c:0,k:0,t:0,m:0,r:0,d:0,...n});function Yd(n,t=Math.random){let e=t();return so({b:n==="valley"?2:e<.42?0:e<.78?1:4})}var yr={white:()=>so({}),red:()=>so({b:1}),crow:()=>so({b:4}),lemon:()=>so({b:2})};function cy(n){let t=n.m===1?["Y"]:n.m===2?["W"]:n.b===1?[n.c===1?"O":"R"]:n.b===2?["Y"]:n.b===3?["W","K"]:n.b===4?["K"]:["W"];return n.h>.04&&t.push("ROY"[n.c]),n.t&&t.push("R"),n.k>.04&&t.push("K"),[...new Set(t)]}function ro(n,t,e=Math.random,i={},s=0){let r=new Set,o={...so({}),s:Math.floor(e()*4294967296)},a=[n,t];for(let k of a){let b=cy(k),M=b.length===1?b:b.filter(()=>e()<.68);for(let D of M.length?M:[b[Math.floor(e()*b.length)]])r.add(D)}let l=r.has("W"),c=r.has("K"),h=r.has("R")&&r.has("Y")&&!r.has("O"),u=e(),f=e(),m=r.has("O")||h&&u<.72?1:r.has("R")&&(!h||u<.86)?0:r.has("Y")?2:-1,g=(k,b)=>k.length?ba(k.reduce((M,D)=>M+D,0)/k.length+(e()-.5)*.4,.08,1):b(),x=()=>g(a.map(k=>k.h).filter(k=>k>.04),()=>.28+e()*.62),p=()=>{let k=a.map(M=>M.k>.04?M.k:0).filter(Boolean),b=a.filter(M=>M.b===4&&!M.m).length;return k.length&&b?ba((k[0]+.8)/2+(e()-.5)*.4,.1,1):g(k,()=>.1+e()*.42)},d=()=>{m===2?o.b=2:(o.b=1,o.c=m)};l&&m>=0?(o.c=m,c?f<.14?(o.b=3,o.h=x()):f<.26?o.h=x():f<.34?(o.c=0,o.k=p()):(o.h=x(),o.k=p()):f<.07?o.c=0:f<.14?d():f<.23&&m===0?o.t=1:o.h=x()):l?c&&(f<.08?o.b=0:f<.16?o.b=4:f<.36?o.b=3:o.k=p()):m>=0?c&&f<.12?o.b=4:(d(),c&&f>.24&&(o.k=p())):o.b=4;let w=a.filter(k=>k.m),y=!l&&!c&&m>0,v=l&&m<0&&!c,E=e();if(w.length&&E<.26*w.length?o.m=w[Math.floor(e()*w.length)].m:E>1-(.006+s+(y?.03:v?.024:0))&&(o.m=e()<(y?.92:v?.08:m>0?.6:.35)?1:2),o.m){let k=m>=0&&!(o.m===1&&m===2)&&e()<.62;Object.assign(o,{b:0,t:0,h:k?x():0,k:c&&e()<.5?p():0})}let _=a.filter(k=>k.r).length,S=a.filter(k=>k.d).length;return(_?e()<.22*_:i.gem&&e()<.04)&&(o.r=1),(S?e()<.18*S:i.dragon&&e()<.025)&&(o.d=1),o}var Xd={},Kd=[],iu=Object.keys(ps).length;for(let[n,[t,e,i,s]]of Object.entries(ps)){let r=o=>{let a=Object.assign(new Image,{src:"data:image/png;base64,"+o});return a.decode().then(()=>{let l=document.createElement("canvas"),c=l.getContext("2d",{willReadFrequently:!0});return l.width=t,l.height=e,c.drawImage(a,0,0),c.getImageData(0,0,t,e).data})};Promise.all([r(i),r(s)]).then(([o,a])=>{if(Xd[n]={w:t,h:e,a:o,m:a},!--iu)for(let l of Kd.splice(0))l()})}function hy(n,t,e){let{w:i,h:s,a:r,m:o}=Xd[e],a=qd(t),l=n.getContext("2d"),c=l.createImageData(i,s),h=c.data,u=!(t.b===0&&!t.m)||t.d;for(let f=0;f<i*s*4;f+=4){if(!r[f+3])continue;let m=o[f+2],g;if(m){let x=o[f]/255,p=o[f+1]/127.5-1,d=(1-p)/2,w=m-1>>3,y=a.at(x,d),[v,E,_]=y,S=(m-1&7)/5;u&&(v*=1-.13*qn(.02,.52,p));let k=x>.27?Ma(Math.round(x*255),Math.round(p*127)):0;if(a.gem&&k>.74){let b=a.dragon?Qt.goldL:Qt.silverL,M=k>.87?.92:.6;[v,E,_]=qe([v,E,_],b,M)}if(a.metal){let b=Math.exp(-(((p-.42)/.17)**2))*.62+Math.exp(-(((p+.28)/.13)**2))*.3;[v,E,_]=qe([v,E,_],a.metal===1?Qt.goldL:Qt.silverL,Math.min(.9,b*(.55+.45*(w/31))+(k>.88?.5:0))),S=Math.min(1,S*1.6)}if(w<16){let b=.2+.8*w/16;v=v*b+.01*(1-b),_-=.016*(1-b)}else{let b=(w-16)/15*.62,M=a.metal===2?Qt.silverL:a.metal||a.dragon?Qt.goldL:Qt.warm;[v,E,_]=qe([v,E,_],M,b)}if(S>0){let b=a.metal||a.dragon?.6:.12,M=[Math.min(.985,y[0]+.46*(1-y[0])),y[1]*1.45,y[2]*1.45];[v,E,_]=qe([v,E,_],qe([.99,0,.012],M,b),S*(a.dark?.55:.9))}g=eu([v,E,_])}else if(o[f]===1){let[x]=Wd(r[f],r[f+1],r[f+2]),p=x/.945;g=eu([Math.min(.985,a.fin[0]*p),a.fin[1]*(.5+.5*p),a.fin[2]*(.5+.5*p)])}else g=[r[f],r[f+1],r[f+2]];h[f]=g[0],h[f+1]=g[1],h[f+2]=g[2],h[f+3]=r[f+3]}l.putImageData(c,0,0)}var Ul=new Map;function di(n,t="big"){let e=document.createElement("canvas"),i=t+nu(n);[e.width,e.height]=ps[t];let s=()=>{let r=Ul.get(i);r||(r=document.createElement("canvas"),[r.width,r.height]=ps[t],hy(r,n,t),Ul.size>90&&Ul.clear(),Ul.set(i,r)),e.getContext("2d").drawImage(r,0,0)};return iu?Kd.push(s):s(),e}var Qd=()=>!iu;var wa=new Map,uy=We.carp;function Ol(n){let t=nu(n);if(!wa.has(t)){wa.size>200&&wa.clear();let e=fi[Mn(n)];wa.set(t,{...uy,id:"koi:"+t,name:Zi(n),at:["lake","valley"],size:[8,95],star:e?Math.min(4,e.star):2,hidden:!1,sky:void 0,mark:"none",power:1.05,glow:n.d?"#8ff0d8":n.m===1?"#ffd76a":n.m===2?"#dfe9ff":void 0,koi:qd(n),genes:n})}return wa.get(t)}var Jd=n=>13+n*.46;var _a=12,ou=3,Fl=60,jd=20,fy=6,dy=900,py=240,my=25,$d=9e3,Ar=n=>n&&typeof n=="object"&&!Array.isArray(n),oo=(n,t)=>n+Math.random()*(t-n),ji=(n,t,e=0,i=1e12)=>Number.isFinite(n)?Math.min(i,Math.max(e,n)):t,gy=new Set(["yard","tank","box","lake"]),Zd={b:4,c:2,t:1,m:2,r:1,d:1},ru=n=>fi[Mn(n)]?.star||0,su=n=>{if(!Ar(n))return null;let t={s:ji(n.s,1,0,4294967295)>>>0,h:ji(n.h,0,0,1),k:ji(n.k,0,0,1)};for(let e in Zd)t[e]=Math.floor(ji(n[e],0,0,Zd[e]));return t};function tp(n){let t={t:0,n:1,list:[],eggs:[],next:0,pair:[],born:0,kinds:{},luck:0,gift:{},...Ar(n)?n:{}};for(let e of["t","n","next","born","luck"])t[e]=ji(t[e],e==="n"?1:0);t.list=(Array.isArray(t.list)?t.list:[]).map(e=>{let i=Ar(e)&&su(e.g);return i&&Number.isInteger(e.i)&&gy.has(e.at)?{i:e.i,g:i,max:ji(e.max,60,20,99),b:ji(e.b,0,-1e9),at:e.at,p:Array.isArray(e.p)?e.p.slice(0,2):null,...e.last>0?{last:ji(e.last,8,8,99)}:{}}:null}).filter(Boolean).slice(0,_a+Fl+jd+32),t.eggs=(Array.isArray(t.eggs)?t.eggs:[]).map(e=>{let i=Ar(e)&&su(e.g);return i?{g:i,r:ji(e.r,0),p:Array.isArray(e.p)?e.p.slice(0,2):null}:null}).filter(Boolean).slice(0,ou),t.pair=(Array.isArray(t.pair)?t.pair:[]).filter(e=>t.list.some(i=>i.i===e&&i.at==="yard")).slice(0,2),t.n=Math.max(t.n,1,...t.list.map(e=>e.i+1)),Ar(t.kinds)||(t.kinds={});for(let e in t.kinds){let i=t.kinds[e],s=Ar(i)&&su(i.g);s&&Mn(s)===e?t.kinds[e]={n:ji(i.n,1,1),g:s}:delete t.kinds[e]}return Ar(t.gift)||(t.gift={}),["gem","dragon"].includes(t.sure)||(t.sure=""),t}var gs=(n,t)=>Math.round((8+(t.max-8)*(1-Math.exp(-Math.max(0,n.t-t.b)/$d)))*10)/10,vr=(n,t)=>gs(n,t)>=my,au=n=>ru(n.g),zn=(n,t)=>n.list.filter(e=>e.at===t),xs=(n,t)=>n.list.find(e=>e.i===t),ao=n=>n.eggs.filter(t=>t.r<=n.t).length;function xy(n){let t=zn(n,"yard").filter(i=>vr(n,i)),e=n.pair.map(i=>t.find(s=>s.i===i)).filter(Boolean);if(t.length<2)return null;for(;e.length<2;){let i=t[Math.floor(Math.random()*t.length)];e.includes(i)||e.push(i)}return e}function zl(n){let t=n.koi;if(!n.own.yard||t.n>1)return!1;for(let e of[yr.white(),yr.red()])t.list.push({i:t.n++,g:e,max:oo(56,74),b:t.t-3e4,at:"yard",p:null}),lu(t,e);return t.next=t.t+30,!0}function ep(n,t){let e=n.koi;if(!n.own.yard||e.n<2||!(t>0))return;let i=e.t+t;e.from<=e.next||(e.from=e.t);for(let s=0;s<400&&e.next<=i;s++){e.t=Math.max(e.t,e.next);let r=e.eggs.length<ou?xy(e):null,o=e.born+e.eggs.length===0;if(r){let a=ro(r[0].g,r[1].g,Math.random,e.gift,Math.min(.03,e.luck*6e-4));o&&Mn(r[0].g)!==Mn(r[1].g)&&Object.assign(a,{b:0,h:oo(.5,.8),c:0,k:0,t:0,m:0,r:0,d:0}),e.sure&&!o&&(a[e.sure==="gem"?"r":"d"]=1,e.sure==="gem"&&(a.d=0,!a.h&&!a.k&&!a.m&&(a.h=oo(.5,.8))),e.sure=""),e.eggs.push({g:a,r:e.t+(o?40:py),p:[r[0].i,r[1].i]})}e.from=e.t,e.next=e.t+(e.born+e.eggs.length<3?200:dy*oo(.85,1.15))}e.t=i}function Hl(n,t){let e=n.koi,i=t==="yard";return[t,vy(n,t),i?e.eggs.map(s=>({ripe:s.r<=e.t})):[],i&&e.pair.length===2?e.pair.map(s=>"k"+s):[]]}var lu=(n,t,e=1)=>{let i=Mn(t),s=n.kinds[i];return n.kinds[i]={n:(s?.n||0)+e,g:s?.g||t},!s},np=n=>{let t=zn(n,"lake").sort((e,i)=>ru(e.g)-ru(i.g));for(;t.length>jd;){let e=t.shift();n.list.splice(n.list.indexOf(e),1)}};function yy(n,t,e){let i=n.koi,s={i:i.n++,g:t,max:oo(48,94),b:i.t,at:ms(n,"yard")?"yard":"box",p:e},r=lu(i,t),o=r?5:0;return i.list.push(s),n.coins+=o,np(i),{koi:s,isNew:r,coins:o}}function ip(n){let t=n.koi,e=t.eggs.findIndex(s=>s.r<=t.t);if(e<0)return null;if(!ms(n,"yard")&&!ms(n,"box"))return{packed:!0};let[i]=t.eggs.splice(e,1);return t.born++,t.luck=i.g.m||i.g.r||i.g.d?0:t.luck+1,yy(n,i.g,i.p)}var Ay=n=>16-n.fish.tank.length-zn(n.koi,"tank").length,ms=(n,t)=>t==="yard"?zn(n.koi,"yard").length<_a:t==="box"?zn(n.koi,"box").length<Fl:t==="tank"?!!n.own.tank&&Ay(n)>0:!0;function cu(n,t,e){let i=n.koi,s=xs(i,t);return!s||s.at===e||!ms(n,e)?!1:(s.at=e,e==="lake"&&(s.last=gs(i,s)),i.pair=i.pair.filter(r=>r!==t),i.list.push(i.list.splice(i.list.indexOf(s),1)[0]),np(i),!0)}function sp(n,t){n.pair=n.pair.includes(t)?n.pair.filter(e=>e!==t):[...n.pair,t].slice(-2)}function rp(n,t,e){let i=n.koi,s=t.i&&xs(i,t.i);if(n.coins+=2,s){let f=Math.max(0,e-(s.last||e));return s.last=e,{koi:s,again:!0,up:f,isNew:!1,coins:2}}let r=i.list.filter(f=>f.at!=="lake"&&Mn(f.g)===Mn(t.g)),o=r.filter(f=>f.at==="yard").length,a=oo(Math.max(48,e+4),98),l={i:0,g:t.g,max:a,b:i.t+Math.log(1-(e-8)/(a-8))*$d,at:"yard",p:null},c=n.own.yard?r.length>=fy?"same":o<2&&zn(i,"yard").length<_a-1?"":ms(n,"box")?"box":"full":"yard";(!c||c==="box")&&(l.i=i.n++,l.at=c||"yard",i.list.push(l));let h=lu(i,t.g),u=h?5:0;return n.coins+=u,{koi:l,why:c,isNew:h,coins:u+2}}function vy(n,t){let e=n.koi,i=t==="yard"?[]:n.fish[t].map(s=>({id:s,cm:n.log[s].best,sp:We[s]}));if(t!=="bowl")for(let s of zn(e,t))i.push({id:"k"+s.i,cm:gs(e,s),sp:Ol(s.g),koi:s});return i}function op(n,t){if(t.wild)return`${t.wild==="lake"?"호숫가":"산골 계곡"}에서 낚여요`;if(t.gift)return n.gift[t.gift]?"알에서 드물게 태어나요":"물의 주인이 품고 있는 무늬예요";let[e,i]=t.from.map(r=>fi[r].name),s=t.star>3?"아주 드물게 ":t.star>2?"가끔 ":"";return e===i?`${e}끼리 두면 ${s}태어나요`:`${e}${ap(e)} ${i} 사이에서 ${s}태어나요`}var ap=n=>(n.charCodeAt(n.length-1)-44032)%28?"과":"와";function lp(n,t){let[e,i]=(t.p||[]).map(s=>xs(n,s)).filter(Boolean).map(s=>Zi(s.g));return vr(n,t)?e&&i?e===i?`${e} 부부의 아이예요`:`${e}${ap(e)} ${i}의 아이예요`:t.p?"우리 연못에서 태어났어요":"물에서 만났어요":"아직 어려요"}var hu=n=>n.eggs.length>=ou||zn(n,"yard").filter(t=>vr(n,t)).length<2?null:Math.min(1,Math.max(0,(n.t-n.from)/Math.max(1,n.next-n.from)||0));var Ws=(n,t,e=0,i=1e13)=>Number.isFinite(n)?Math.min(i,Math.max(e,n)):t,cp=n=>n&&typeof n=="object"&&!Array.isArray(n),hp=(n,t)=>n+Math.random()*(t-n),wr=[{id:"meok",at:"lake",name:"먹구름",title:"호수의 주인",size:[241,330],gift:"gem",note:"등에 풀이 자랄 만큼 오래 산 메기예요",traces:[["끊어진 줄","밧줄만큼 굵은데 단번에 끊겼어요"],["펴진 바늘","쇠바늘이 엿가락처럼 펴졌어요"],["찢어진 통발","안에서 찢고 나갔어요"],["이빨 자국 난 노","한입에 이만큼이에요"],["하얀 수염","팔 길이보다 긴 수염이에요"],["빛바랜 사진","할아버지의 할아버지 때도 이만했대요"]]},{id:"mir",at:"valley",name:"미르",title:"계곡의 주인",size:[178,246],gift:"dragon",note:"폭포를 오르면 용이 된다는 잉어예요",traces:[["금가루 묻은 돌","금빛 몸을 비비고 갔어요"],["손바닥만 한 비늘","물에 담그면 푸르게 빛나요"],["부러진 낚싯대","줄이 끝까지 풀려 나갔어요"],["긁힌 바위","폭포를 오르려다 남긴 자국 같아요"],["오래된 그림 조각","폭포를 오른 잉어는 용이 된대요"],["푸른 구슬","귀를 대면 물소리가 들려요"]]}],lo=Object.fromEntries(wr.map(n=>[n.id,n])),Bi=n=>wr.find(t=>t.at===n),Je=6,ys=3,wy=[170,540,900,1200,1500,1500],My=1e3;function up(n){let t={};for(let e of wr){let i=cp(n)&&cp(n[e.id])?n[e.id]:{},s=Math.floor(Ws(i.n,0,0,9999));t[e.id]={found:s?Je:Math.floor(Ws(i.found,0,0,Je)),wait:Ws(i.wait,0,0,1e6),hp:Ws(i.hp,100,0,100),n:s,best:Ws(i.best,0,0,999),last:Ws(i.last,0,0,999),day:Ws(i.day,0),seen:Math.floor(Ws(i.seen,0,0,1e6))}}return t}var _i=n=>n.found<Je?wy[n.found]:n.hp<=ys?25:My,Vl=n=>n.wait>=_i(n),uu=(n,t)=>{n.wait=Math.min(_i(n),n.wait+t)};function fu(n){return n.wait=0,n.found<Je?n.found++:-1}function fp(n,t){let e=[];for(n.wait+=t*.3;n.found<Je&&e.length<2&&n.wait>=_i(n);){let i=n.wait-_i(n);e.push(fu(n)),n.wait=i}return n.wait=Math.min(n.wait,_i(n)),e}function dp(n,t){let e=n.lord[t.id],i=!e.n,[s,r]=t.size,o=Math.round(Math.min(r,i?hp(s,s+(r-s)*.3):e.best+hp(-6,13))*10)/10,a=o>e.best,l=i?30:10,c=[];return i&&(e.day=Date.now(),n.koi.gift[t.gift]=1,n.koi.sure=t.gift),i&&t.at==="lake"&&!n.own.valley&&(n.own.valley=1,c.push("산골 계곡으로 가는 길을 알려 주었어요")),i&&c.push(n.own.yard?`다음 알에서 ${t.gift==="gem"?"보석비늘":"용비늘"}이 태어나요`:`마당 연못에 ${t.gift==="gem"?"보석비늘":"용비늘"} 무늬가 열렸어요`),c.push("어탁을 뜨고 다시 놓아주었어요"),Object.assign(e,{n:e.n+1,last:o,best:Math.max(e.best,o),hp:100,wait:0}),n.coins+=l,{cm:o,first:i,isBest:a&&!i,coins:l,lines:c}}var Gl={},Wl={},Mr={},co={},ho={},du={},pu={},by=n=>import(Qi(`js/${n}.js`)),pp=null,Cn={ready:!1,load(){return pp||=Promise.all(["fishart","shopart","tankart","lordart","traceart"].map(by)).then(([n,t,e,i,s])=>{for(let[r,o]of[[Gl,n.ART],[Wl,t.ICON],[Mr,t.PHOTO],[co,e.TANK],[ho,i.LORDART],[du,s.TRACEART],[pu,s.INK]])Object.assign(r,o);Cn.ready=!0}).catch(n=>{throw pp=null,n})},when(n){Cn.ready?n():Cn.load().then(n,()=>{})}};var gu=452,xu=184,_y=84/52,Yl={w:452,h:184,art:"",bowl:{x:238,y:119,rx:51,ry:47,water:98,floor:151,k:1},tank:{x:46,y:28,w:361,h:122},pond:{x:240,y:137,rx:139,ry:29,ex:14,ey:8,x0:84,y0:98,w:314,h:80,lamp:[388,120,74],nest:[135,146]}},Ey={w:640,h:360,art:"-wide",bowl:{x:339,y:224,rx:82,ry:76,water:190,floor:275,k:_y},tank:{x:59,y:63,w:526,h:204},pond:{x:318,y:223,rx:204,ry:50,ex:26,ey:14,x0:80,y0:152,w:496,h:142,lamp:[582,200,112],nest:[161,240]}},mn={bowl:{name:"작은 어항",seats:3,max:17},yard:{name:"마당 연못",seats:12,max:120},tank:{name:"거실 수족관",seats:16,max:9999}},Ea=(n,t)=>n!=="yard"&&t.size[1]<=mn[n].max,mp=n=>6+17*(1-Math.exp(-n/36)),Sy={dawn:"dusk",day:"day",dusk:"dusk",night:"night"},Ty=new Set("songsari gangjunchi binge euneo whitecloud guppy zebradanio swordtail".split(" ")),gp=n=>n*n*(3-2*n),In=(n,t,e)=>Math.min(e,Math.max(t,n)),He=(n,t)=>n+Math.random()*(t-n),$i=Math.PI*2,ii=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Ei=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=u=>u*u*(3-2*u),r=s(n-e),o=s(t-i),a=ii(e,i),l=ii(e+1,i),c=ii(e,i+1),h=ii(e+1,i+1);return a+(l-a)*r+(c-a)*o+(a-l-c+h)*r*o},Ry=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],Ys=n=>[parseInt(n.slice(1,3),16),parseInt(n.slice(3,5),16),parseInt(n.slice(5,7),16)],yu=(n,t,e,i)=>n[In(Math.floor(t*(n.length-1)+(Ry[(i&3)*4+(e&3)]+.5)/16),0,n.length-1)],Ap=(n,t)=>{let e=document.createElement("canvas");return e.width=n,e.height=t,[e,e.getContext("2d")]};function Xl(n,t,e){let[i,s]=Ap(n,t),r=s.createImageData(n,t);for(let o=0;o<t;o++)for(let a=0;a<n;a++){let l=e(a,o);l&&r.data.set([l[0],l[1],l[2],l[3]??255],(o*n+a)*4)}return s.putImageData(r,0,0),i}var vp=n=>{let t=new Image;return t.src=n,t},Cy=n=>vp("data:image/png;base64,"+n),ql=n=>n.complete&&n.naturalWidth>0,Iy={},ky=(n,t,e)=>Iy[n+e.art+t]||=vp(Qi(`art/${n}${e.art}-${t}.png`)),uo={};function Py({id:n,sp:t,art:e},i=1,s=0){e&&(n=e+t.id);let r=i*3+s+1;if(uo[n]?.sets[r])return uo[n].sets[r];if(e&&!Qd())return null;if(e&&!uo[n]){let m=Object.keys(uo).filter(g=>g.includes("koi:"));m.length>40&&delete uo[m[0]]}let o=uo[n]||={im:e?di(t.genes,e):Cy(co[n][2]),sets:[]};if(!e&&!ql(o.im))return null;let[a,l]=e?ps[e]:co[n],c=Math.max(1,a*.045)*(i?1:.45),h=n==="jangeo"||n==="imugi",u=s*.085,f=4+Math.ceil(a/2*Math.abs(u));return o.sets[r]=Array.from({length:8},(m,g)=>{let[x,p]=Ap(a,l+f*2);for(let d=0;d<a;d++){let w=1-d/a;p.drawImage(o.im,d,0,1,l,d,f+Math.round(Math.sin(g/8*$i-w*(h?6:3.2))*c*(h?.4+w*.7:w*w*1.4)+(a/2-d)*u),1,l)}return x})}var Dy={day:["#b7e3e4","#9ad4da","#7ec3cf","#66b0c1","#519db1","#418a9f"],dusk:["#a3cdc4","#83b9b6","#66a2a6","#4f8b95","#3e7584","#305f70"],night:["#8fc2cc","#6fa9ba","#558fa6","#427891","#33617b","#274c64"]},Ly=["#e9dcc0","#cdbb98","#f4eee0","#b79f7e","#e7a9a0","#8fb7c0"].map(Ys);function Uy(n,t){let{x:e,y:i,rx:s,ry:r,water:o,floor:a}=Yl.bowl,l=t.bowl.k,c=x=>Xl(t.w,t.h,(p,d)=>x((p+.5-t.w/2)/l+226,(d+.5-t.h/2)/l+92,p,d)),h=Dy[n].map(Ys),u=n==="day"?1:.82,f=(x,p)=>x.map(d=>d*p),m=c((x,p,d,w)=>{let y=(x-e)/s,v=(p-i)/r,E=Math.hypot(y,v);if(p>=163&&Math.hypot((x-e-5)/50,(p-167)/5)<1)return E<1?null:[28,14,8,95];if(E>=1||p<76)return null;if(p<o)return[235,248,250,E>.95?120:26];if(p>a+(Ei(x*.22,3)-.5)*5){let _=ii(d>>1,(w>>1)+40);return f(Ly[Math.floor(_*6)],u*(.72+.3*ii(d,w)-(E>.9?.16:0)))}return[...yu(h,In((p-o)/(a-o)+(E>.86?.2:0),0,1),d,w),214]}),g=c((x,p)=>{let d=(x-e)/s,w=(p-i)/r,y=Math.hypot(d,w),v=Math.atan2(w,d),E=Math.hypot((x-e)/25,(p-76.5)/3.6);if(E<1.06&&E>.86)return[240,252,252,p>=76.5?235:130];if(p<76||y>1.012)return null;if(y>.972)return[226,246,248,p<o?130:165];if(p>=o-2&&p<o+2&&y<.97){let _=Math.abs(d)/Math.sqrt(1-((o-i)/r)**2);return p>=o+1&&_<.9||p>=o&&p<o+1&&_>=.9?[240,253,252,210]:p<o-1&&_<.86?[240,253,252,90]:p<o+1?[214,242,243,70]:null}return y>.8&&y<.88&&v>-2.72&&v<-2.2?[255,255,255,165]:y>.82&&y<.86&&v>-2.1&&v<-1.96?[255,255,255,140]:y>.86&&y<.91&&v>.1&&v<.75?[255,255,255,80]:null});return[m,g]}var mu=Yl.tank.w,qs=Yl.tank.h,Ny={day:["#8fdbe0","#6cc8d5","#4fb2c8","#3a9ab8","#2b82a5","#206c90","#19597b"],night:["#6cc0d2","#4aa5bf","#348aaa","#267193","#1c5b7c","#154866","#103a54"]};function By(n,t){let e=t.tank,i=Ny[n==="day"?"day":"night"].map(Ys),s=n==="day"?1:.84,r=["#5a3d2c","#7a5539","#96704a"].map(Ys),o=["#bfa877","#d6c293","#e8d9ae","#a99364"].map(Ys),a=["#48606a","#5d7780","#76919a","#8ea8ad"].map(Ys),l=(h,u)=>h.map(f=>f*u),c=h=>qs-13-Math.round(Ei(h*.018,4)*9+Ei(h*.09,9)*3);return Xl(e.w,e.h,(h,u)=>{let f=h/e.w*mu,m=u/e.h*qs,g=m/qs,x=c(f);if(m>=x){let w=ii(h,u),y=(m-x)/16;return ii(h>>2,(u>>1)+5)>.93?l(a[2+(h>>2&1)],s):l(o[w>.86?3:w>.55?1:w>.25?2:0],s*(1.02-y*.35))}for(let[w,y,v,E]of[[262,38,46,3],[304,26,30,8],[68,24,22,15]]){let _=(f-w)/y,S=(qs-8-m)/v,k=1+(Ei(f*.12+E,m*.12)-.5)*.5;if(S>0&&_*_+S*S<k*k*.98){let b=In(.5-_*.45+S*.35+(Ei(f*.3,m*.3+E)-.5)*.9,0,.999);return l(a[Math.floor(b*4)],s*(b>.7&&Ei(f*.16,m*.2+E)>.55?.92:1))}}for(let[w,y,v,E,_]of[[118,116,205,62,6],[160,92,178,44,3.4],[186,74,232,70,3],[205,62,222,36,2.6]]){let S=v-w,k=E-y,b=In(((f-w)*S+(m-y)*k)/(S*S+k*k),0,1),M=Math.hypot(f-w-S*b-Math.sin(b*7)*3,m-y-k*b),D=_*(1-b*.45)+(Ei(f*.25,m*.25)-.5)*1.8;if(M<D){let L=(y+k*b-m)/D;return l(r[L>.25?2:L>-.4?1:0],s*(.9+.2*Ei(f*.5,m*.12)))}}let p=Ei(f*.024+9,2)*34+Ei(f*.11,7)*9,d=yu(i,In(g*.95+Math.abs(f/mu-.5)*.18,0,1),h,u);return qs-m<16+p?d.map((w,y)=>w*.86+[16,44,52][y]*.14):d})}var xp=(()=>{let n=(()=>{let i=5;return()=>(i=i*16807%2147483647)/2147483647})(),t=[],e=(i,s,r,o,a,l,c=1)=>{for(let h=0;h<s;h++)t.push({x:i+(n()-.5)*o,y:qs-9-n()*4,h:r*(.55+n()*.5),p:n()*6,w:c,c:a[Math.floor(n()*a.length)],layer:l})};return e(28,17,92,34,["#3f8f54","#4fa45c","#357a4b","#69b765"],0,2),e(344,14,84,26,["#3f8f54","#4fa45c","#357a4b"],0,2),e(222,9,60,20,["#a8503f","#c4654a","#8a3f38"],0,2),e(100,9,40,22,["#6fbf6a","#8ed07a","#57a85e"],0),e(150,16,15,34,["#7cc46c","#93d57e","#5fae5d"],1),e(306,20,17,44,["#7cc46c","#93d57e","#5fae5d"],1),e(8,9,34,14,["#57a85e","#6fbf6a"],1,2),t})();function yp(n,t,e,i){let s=i.w/mu,r=i.h/qs;for(let o of t){n.fillStyle=o.c;let a=o.h*r,l=o.w>1&&r>1.3?3:o.w;for(let c=0;c<a;c+=2){let h=c/a,u=i.x+o.x*s+Math.sin(e*.8+o.p+h*2.4)*h*h*(2+a*.055);n.fillRect(Math.round(u),Math.round(i.y+o.y*r-c-2),h>.9?1:h>.6?Math.min(l,2):l,2)}}}var wp={day:["#a9ad87","#87a88c","#659b8f","#4a8a88","#3a7a7e","#306c73"],dusk:["#8d8464","#75806c","#5d766f","#47686a","#385a60","#2d4c55"],night:["#4b6470","#3b586a","#2d4b61","#234057","#1b354b","#152b3f"]},Oy=n=>parseInt(wp[n][3].slice(1),16);function Fy(n,t){let e=t.pond,i=wp[n].map(Ys),s={day:"#b9b7a4",dusk:"#94886e",night:"#5a7386"}[n],r=Ys(s);return Xl(e.w,e.h,(o,a)=>{let l=Math.hypot((o+e.x0-e.x)/(e.rx+e.ex),(a+e.y0-e.y)/(e.ry+e.ey)),c=In((1.08-l)*1.25+(Ei(o*.07,a*.13)-.5)*.35,0,1),h=yu(i,c,o,a);return Ei(o*.3,a*.52+20)>.72&&c<.8?h.map((f,m)=>f+(r[m]-f)*.42*(1-c*.8)):h})}var zy={},Hy=(n,t)=>zy[t.w+"_"+n]||=Xl(t.w/2,t.h/2,(e,i)=>{let s=9,r=9,o=e/11,a=i/5.5;for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++){let h=Math.floor(o)+c,u=Math.floor(a)+l,f=ii(h,u+90)*$i,m=Math.hypot(h+.5+Math.cos(f+n/8*$i)*.36-o,u+.5+Math.sin(f*1.7+n/8*$i)*.36-a);m<s?(r=s,s=m):m<r&&(r=m)}return r-s<.1?[255,255,230,255]:null});function Kl(n,t=!1){let e=t?Ey:Yl,i=e.w,s=e.h,r=e.bowl,o=e.tank,a=e.pond,l=13*(o.h/qs);n.width=i,n.height=s;let c=n.getContext("2d"),h={};c.imageSmoothingEnabled=!1;let u="bowl",f=[],m=[],g=[],x=null,p=0,d=[],w=null,y=4,v=(A,U,O)=>h[A+U]||=O(U,e);function E(A,U=A.y){let O=A.w/2,H=A.h/2;if(u==="tank")return[o.x+6+O,o.x+o.w-6-O,o.y+9+H,o.y+o.h-l-H];let z=r.water+4*r.k+H,Y=r.floor-1-H,W=Math.min(1,Math.max(Math.abs(U-H-r.y),Math.abs(U+H-r.y))/r.ry),I=Math.max(3,r.rx*.93*Math.sqrt(1-W*W)-O);return[r.x-I,r.x+I,z,Math.max(z,Y)]}function _(A,U=!1){A.t=He(8,20);let O=-1;for(let H=0;H<6;H++){let z,Y;if(u==="yard"){let I=He(0,$i),V=Math.sqrt(Math.random())*.92;z=a.x+Math.cos(I)*V*a.rx,Y=a.y+Math.sin(I)*V*a.ry}else{let[,,I,V]=E(A,r.y+6),X=Gs.has(A.id),Z=X?He(.86,1.05):Ty.has(A.id)?He(0,.32):He(.04,.95),lt=I+(V-I)*Z;Y=In(U||X?lt:A.y+In(lt-A.y,-He(4,26),He(4,26)),I,V);let[wt,At]=E(A,Y),Ct=Math.random()<.24?-A.dir:A.dir;z=U?He(wt,At):A.x+Ct*He(.22,.7)*(X?.5:1)*(At-wt),z>At?z=A.dir>0&&At-A.x>26?At:A.x-He(.2,.6)*(At-wt):z<wt&&(z=A.dir<0&&A.x-wt>26?wt:A.x+He(.2,.6)*(At-wt)),z=In(z,wt,At)}let W=1e6;for(let I of f)I!==A&&(W=Math.min(W,Math.hypot(z-I.tx,(Y-I.ty)*1.8),Math.hypot(z-I.x,(Y-I.y)*1.8)*1.2));W>O&&(O=W,A.tx=z,A.ty=Y)}}function S(A,U){let O=A.sp||We[A.id],H=In((A.cm-O.size[0])/(O.size[1]-O.size[0]),0,1),z=O.koi?A.cm<40?"small":"tank":"",[Y,W]=z?ps[z]:co[A.id],I={id:A.id,sp:O,art:z,cm:A.cm,w:Y,h:W,len:O.koi?mp(A.cm):kl(O,H)*.86,dir:Math.random()<.5?-1:1,turn:0,v:0,head:He(0,$i),bend:0,phase:He(0,8),z:ii(U,A.id.length),t:0,x:0,y:0,tx:0,ty:0,vy:0,rest:!1,push:0,kick:He(0,2),work:.2,tilt:0},V=In((u==="yard"?I.len:Y)/90,.1,1.2);return I.speed=4.6+4.4*Math.sqrt(V),I.beat=1.55-.7*Math.min(1,V),I.slow=1.05+.75*V,_(I,!0),I.x=I.tx,I.y=I.ty,_(I),Math.random()<.45&&(I.rest=!0,I.t=He(1,9)),I}let k=A=>u==="yard"?[A.x+Math.cos(A.head)*A.len/2,A.y+Math.sin(A.head)*A.len*.62/2]:[A.x+A.dir*A.w*.46,A.y];function b(A,U,O){(A.kick-=O)<0&&U>.5&&(A.push=He(.45,.8),A.kick=He(1.7,3.4)*(.75+A.slow*.3)),A.push>0?(A.push-=O,A.v+=(U*1.3-A.v)*Math.min(1,O*1.9)):A.v-=A.v*Math.min(1,O*(U>.5?.34:.9)),A.work+=((A.push>0?1:.12+.38*Math.min(1,A.v/A.speed))-A.work)*Math.min(1,O*2.6)}function M(A,U){A.t-=U;let O=null,H=1e9;for(let Ct of g){let[ht,G]=k(A),Tt=Math.hypot(Ct.x-ht,Ct.y-G);Tt<H&&Tt<170&&(H=Tt,O=Ct)}if(O){if(A.rest=!1,A.tx=u==="yard"?O.x:O.x-A.dir*A.w*.4,A.ty=O.y,H<4.5){g.splice(g.indexOf(O),1);let[Ct,ht]=k(A);m.push({k:"heart",x:Ct,y:ht-5,t:0,life:1.3}),A.t=.8}}else A.rest?A.t<0&&(A.rest=!1,_(A)):(A.t<0||Math.hypot(A.tx-A.x,A.ty-A.y)<7)&&(Math.random()<(Gs.has(A.id)?.85:.5)?(A.rest=!0,A.t=He(4,12)*(Gs.has(A.id)?2:1)):_(A));let z=O?2.5:1;if(u==="yard"){let Ct=Math.atan2((A.ty-A.y)/.62,A.tx-A.x),ht=Math.hypot(A.tx-A.x,A.ty-A.y),G=A.rest?0:Math.atan2(Math.sin(Ct-A.head),Math.cos(Ct-A.head)),Tt=(.35+.045*A.v)*z*U,ct=In(G*U*1.6,-Tt,Tt);A.head+=ct,A.bend+=(In(-ct/Math.max(U,1e-4)*.8,-.8,.8)-A.bend)*Math.min(1,U*2.5),b(A,A.rest?0:Math.min(A.speed*z,2+ht*.7)*(.45+.55*Math.max(0,Math.cos(G))),U),A.phase+=U*(.9+5.4*A.beat*A.work*(O?1.4:1)*.62),A.x+=Math.cos(A.head)*A.v*U,A.y+=Math.sin(A.head)*A.v*.62*U;let yt=Math.hypot((A.x-a.x)/a.rx,(A.y-a.y)/a.ry);yt>1&&(A.x=a.x+(A.x-a.x)/yt,A.y=a.y+(A.y-a.y)/yt,!O&&!A.rest&&_(A));return}let Y=A.tx-A.x;(!A.rest&&Math.abs(Y)>9?Math.sign(Y):A.dir)!==A.dir||A.turn>.5?(A.turn+=U/A.slow*(O?1.7:1),A.turn>=1&&(A.dir=-A.dir,A.turn=0)):A.turn=Math.max(0,A.turn-U/A.slow);let I=Math.cos(gp(A.turn)*Math.PI);b(A,A.rest?0:A.turn>0?A.speed*.5:Math.min(A.speed*z,1.5+Math.abs(Y)*.6),U),A.phase+=U*8*(.16+A.beat*A.work*(O?1.35:.8)),A.x+=A.dir*I*A.v*U;let V=.9+.42*A.v*(O?1.6:1);if(A.vy+=(In((A.ty-A.y)*.45,-V,V)*(A.rest?.25:1)-A.vy)*Math.min(1,U*1.3),!Gs.has(A.id)){for(let Ct of f)if(Ct!==A){let ht=1-Math.abs(Ct.x-A.x)/((Ct.w+A.w)*.46),G=(A.y-Ct.y)/((Ct.h+A.h)*.62);ht>0&&Math.abs(G)<1&&(A.vy+=(G<0||G===0&&A.z<Ct.z?-1:1)*ht*(1-Math.abs(G))*U*9)}}A.y+=A.vy*U;let X=A.vy/Math.max(3,A.v);A.tilt=A.turn>0||Math.abs(X)<.2?0:Math.abs(X)>.32?-Math.sign(X):A.tilt;let[Z,lt,wt,At]=E(A);A.x=In(A.x,Z,lt),A.y=In(A.y,wt,At)}function D(A,U){if(u==="yard"){let I=[Math.round(A.head*12),Math.floor(A.phase*1.6),Math.round(A.bend*8),U].join();A.pose!==I&&(A.pose=I,A.runs=Pl(A.sp,A.len,Math.round(A.head*12)/12,Math.floor(A.phase*1.6)/1.6,Math.round(A.bend*8)/8,U==="night"?.34:.1,Oy(U),A.runs||[]));let V=Math.round(A.x),X=Math.round(A.y),Z=A.runs,lt=A.len>14?2:1,wt=A.len>14?4:3;c.fillStyle="rgba(10,30,36,.26)";for(let At=0;At<Z.length;At+=4)c.fillRect(V+Z[At]+lt,X+Z[At+1]+wt,Z[At+2],1);for(let At=0;At<Z.length;At+=4)c.fillStyle="#"+Z[At+3].toString(16).padStart(6,"0"),c.fillRect(V+Z[At],X+Z[At+1],Z[At+2],1);return}A.hard=A.work>(A.hard?.34:.5)?1:0;let O=Py(A,A.hard,A.tilt);if(!O)return;let H=O[Math.floor(A.phase)&7],z=A.dir*Math.cos(gp(A.turn)*Math.PI),Y=Math.max(3,Math.round(A.w*Math.max(.2,Math.abs(z)))),W=Gs.has(A.id)?0:Math.sin(p*.55+A.z*9)*.9;c.save(),c.translate(Math.round(A.x),Math.round(A.y+W)),z<0&&c.scale(-1,1),c.drawImage(H,-(Y>>1),-(H.height>>1),Y,H.height),c.restore()}function L(A){if(!A.sp.glow)return;let U=A.w*.75,O=c.createRadialGradient(A.x,A.y,2,A.x,A.y,U);O.addColorStop(0,A.sp.glow+(A.sp.koi?"24":"55")),O.addColorStop(1,A.sp.glow+"00"),c.save(),c.globalCompositeOperation="lighter",c.fillStyle=O,c.fillRect(A.x-U,A.y-U,U*2,U*2),c.restore()}let K=[];function N(A){if(!d.length)return;let[U,O]=a.nest,H=A==="night"?.62:A==="day"?1:.84,z=(Y,W,I)=>`rgb(${Math.round(Y*H)},${Math.round(W*H)},${Math.round(I*H)})`;for(let Y=-4;Y<=5;Y++){let W=Math.round((d.length*6+6)*Math.sqrt(Math.max(0,1-(Y/5.6)**2)));c.fillStyle=Y>3?z(38,74,46):Y<-2?z(110,156,78):z(78,124,62),c.fillRect(U+(d.length-1)*5-W,O+3+Y,W*2,1)}d.forEach((Y,W)=>{let I=Y.ripe?Math.round(Math.sin(p*9+W*2)*(Math.sin(p*1.3+W)>.2?1:0)):0,V=U+W*11+I,X=O-1;if(Y.ripe){let Z=c.createRadialGradient(V,X,1,V,X,13+Math.sin(p*4)*2);Z.addColorStop(0,"rgba(255,226,140,.6)"),Z.addColorStop(1,"rgba(255,226,140,0)"),c.save(),c.globalCompositeOperation="lighter",c.fillStyle=Z,c.fillRect(V-16,X-16,32,32),c.restore()}for(let[Z,lt]of[[-4,3],[-3,5],[-2,7],[-1,7],[0,7],[1,7],[2,7],[3,5],[4,3]])c.fillStyle=Z>2?z(214,120,62):Z<-2?z(255,214,150):z(247,168,92),c.fillRect(V-(lt>>1),X+Z,lt,1);c.fillStyle=z(120,52,36),c.fillRect(V,X,2,2),c.fillRect(V-1,X+1,1,1),c.fillStyle=z(255,246,224),c.fillRect(V-2,X-2,2,1),c.fillRect(V-2,X-1,1,1)})}function q(){c.beginPath(),c.ellipse(r.x,r.y,r.rx*.97,r.ry*.97,0,0,$i),c.clip()}function F(){for(let A of g)c.fillStyle="#7a4a24",c.fillRect(Math.round(A.x),Math.round(A.y),2,2),c.fillStyle="#c98a4a",c.fillRect(Math.round(A.x),Math.round(A.y),1,1);for(let A of m){let U=A.t/A.life,O=Math.round(A.x),H=Math.round(A.y);if(A.k==="heart"){c.globalAlpha=1-U*U,c.fillStyle="#ff7f96";for(let[z,Y,W]of[[-2,0,2],[1,0,2],[-2,1,5],[-1,2,3],[0,3,1]])c.fillRect(O+z,Math.round(H-U*9)+Y,W,1);c.globalAlpha=1}else if(A.k==="ring"){c.fillStyle=`rgba(235,250,248,${.6*(1-U)})`;let z=2+U*12;for(let Y=0;Y<24;Y++)c.fillRect(Math.round(A.x+Math.cos(Y/24*$i)*z),Math.round(A.y+Math.sin(Y/24*$i)*z*.5),1,1)}else c.fillStyle="rgba(232,250,252,.85)",A.big?(c.fillRect(O,H-1,2,1),c.fillRect(O,H+2,2,1),c.fillRect(O-1,H,1,2),c.fillRect(O+2,H,1,2)):c.fillRect(O,H,1,1)}}function T(A,U,O){m.push({k:"bubble",x:A,y:U,big:O,t:0,life:20,vy:He(12,22),p:He(0,6)})}return{get kind(){return u},get fish(){return f},get named(){return x?.f||null},set(A,U,O=[],H=[]){A!==u&&(u=A,f=[],g=[],m=[],x=null);let z=new Map(f.map(Y=>[Y.id,Y]));f=[],d=O,y=Math.min(y,4),K=H;for(let[Y,W]of U.filter(I=>I.sp?.koi||We[I.id]&&co[I.id]).entries())f.push(z.get(W.id)||S(W,Y));for(let Y of f)if(Y.cm=U.find(W=>W.id===Y.id).cm,Y.sp.koi){Y.len=mp(Y.cm);let W=Y.cm<40?"small":"tank";W!==Y.art&&(Y.art=W,[Y.w,Y.h]=ps[W])}f.sort((Y,W)=>Y.z-W.z),x&&!f.includes(x.f)&&(x=null)},choose(A){w=A},tap(A,U){if(u==="yard"&&d.some((H,z)=>H.ripe&&Math.hypot(A-a.nest[0]-z*11,U-a.nest[1])<11))return"egg";for(let H=f.length-1;H>=0;H--){let z=f[H],Y=u==="yard"?z.len*.45:z.w*.5,W=u==="yard"?z.len*.3:z.h*.55;if(Math.abs(A-z.x)<Math.max(8,Y)&&Math.abs(U-z.y)<Math.max(7,W))return x={f:z,t:4},"fish"}if(!(u==="tank"?A>o.x+4&&A<o.x+o.w-4&&U>o.y&&U<o.y+o.h:u==="bowl"?Math.hypot((A-r.x)/r.rx,(U-r.y)/r.ry)<1:Math.hypot((A-a.x)/(a.rx+8),(U-a.y)/(a.ry+5))<1)||g.length>14)return"";for(let H=0;H<5;H++)if(u==="yard"){let z=A+He(-9,9),Y=U+He(-4,4);g.push({x:z,y:Y,vy:0,t:0}),H<2&&m.push({k:"ring",x:z,y:Y,t:0,life:.9})}else g.push({x:In(A+He(-8,8),u==="tank"?o.x+8:r.x-40*r.k,u==="tank"?o.x+o.w-8:r.x+40*r.k),y:(u==="tank"?o.y+5:r.water+3)+He(0,5),vy:He(5,9),t:0});return"food"},render(A,U){p+=A;let O=Sy[U]||"day",H=ky(u,O,e);for(let z of f)M(z,A);for(let z=g.length-1;z>=0;z--){let Y=g[z];Y.t+=A,Y.y=Math.min(Y.y+Y.vy*A,u==="tank"?o.y+o.h-l+1:u==="bowl"?r.floor:Y.y),Y.t>16&&g.splice(z,1)}for(let z=m.length-1;z>=0;z--){let Y=m[z];Y.t+=A,Y.k==="bubble"&&(Y.y-=Y.vy*A,Y.x+=Math.sin(p*5+Y.p)*A*5,Y.y<(u==="tank"?o.y+4:r.water+2)&&(Y.t=Y.life)),Y.t>=Y.life&&m.splice(z,1)}if(c.clearRect(0,0,i,s),u==="bowl"){ql(H)&&c.drawImage(H,0,0);let[z,Y]=v("bowl",O,Uy);c.drawImage(z,0,0),c.save(),q();for(let W=0;W<9;W++){c.fillStyle=["#3f8f54","#5fae5d","#4c9c57"][W%3];let I=r.x+(W<6?-27+W*2.6:20+(W-6)*3)*r.k,V=(W<6?34:20)*(.7+.35*ii(W,3))*r.k;for(let X=0;X<V;X+=2){let Z=X/V;c.fillRect(Math.round(I+Math.sin(p*.9+W+Z*2.4)*Z*Z*4),Math.round(r.floor+2-X),Z>.85?1:t?3:2,2)}}for(let W of f)D(W,O);if(F(),c.restore(),c.drawImage(Y,0,0),f.length&&Math.random()<A*.5){let W=f[Math.floor(Math.random()*f.length)],[I,V]=k(W);T(I,V-1,Math.random()<.3)}}else if(u==="tank"){c.drawImage(v("tank",O,By),o.x,o.y),c.save(),c.beginPath(),c.rect(o.x,o.y,o.w,o.h),c.clip();let z=Math.floor(p*9)/9,Y=f.slice(0,Math.floor(f.length/2)),W=f.slice(Y.length);yp(c,xp.filter(I=>!I.layer),z,o);for(let I of Y)D(I,O);c.fillStyle=O==="day"?"rgba(58,150,184,.16)":"rgba(30,96,130,.18)",c.fillRect(o.x,o.y,o.w,o.h-l-1),c.globalCompositeOperation="lighter";for(let I=0;I<Math.round(o.w/62);I++){let V=o.x+24+I*62+Math.sin(p*.25+I*1.7)*14,X=12+I%3*7,Z=(.05+.025*Math.sin(p*.6+I*2))*(O==="day"?1:.8);for(let lt=0;lt<6;lt++)c.fillStyle=`rgba(190,240,240,${Z*(1-lt/6)})`,c.fillRect(Math.round(V-lt*6),o.y+Math.round(lt*o.h*.156),X+lt*3,Math.round(o.h*.156))}c.globalCompositeOperation="source-over";for(let I of W)L(I),D(I,O);yp(c,xp.filter(I=>I.layer),z,o),F(),c.fillStyle="rgba(224,250,250,.85)";for(let I=0;I<o.w;I++)c.fillRect(o.x+I,o.y+2+Math.round(Math.sin(I*.09+p*1.3)*.8+Math.sin(I*.031-p*.8)*.8),1,1);c.fillStyle="rgba(214,246,248,.22)",c.fillRect(o.x,o.y,o.w,3),c.fillStyle="rgba(255,255,255,.055)";for(let I=0;I<o.h;I++)c.fillRect(o.x+Math.round(o.w*.81-I*.6),o.y+I,26,1),c.fillRect(o.x+Math.round(o.w*.81-I*.6)+38,o.y+I,7,1);c.restore(),Math.random()<A*7&&T(o.x+o.w*.68+He(-2,2),o.y+o.h-l-5,Math.random()<.35),ql(H)&&c.drawImage(H,0,0)}else{c.drawImage(v("yard",O,Fy),a.x0,a.y0),c.save(),c.globalAlpha={day:.17,dusk:.12,night:.05}[O],c.drawImage(Hy(Math.floor(p*3.2)&7,a),a.x0,a.y0,a.w,a.h),c.restore();for(let z of f.slice().sort((Y,W)=>Y.y-W.y)){if(z.id===w){c.fillStyle="rgba(255,244,196,.85)";for(let Y=0;Y<30;Y++){let W=Y/30*$i+p*.6;Y%5<3&&c.fillRect(Math.round(z.x+Math.cos(W)*z.len*.62),Math.round(z.y+Math.sin(W)*z.len*.4),1,1)}}L({...z,w:z.len}),D(z,O)}if((y-=A)<0){y=He(5,10);for(let z of f)K.includes(z.id)&&m.push({k:"heart",x:z.x,y:z.y-8,t:0,life:1.5})}N(O),F(),c.fillStyle=O==="night"?"rgba(170,196,255,.5)":"rgba(255,255,255,.42)";for(let z=0;z<(t?48:26);z++){let Y=Math.sin(p*(.6+ii(z,1))+z*2.4);Y>.72&&c.fillRect(Math.round(a.x0+12+ii(z,2)*(a.w-24)),Math.round(a.y0+8+ii(z,3)*(a.h-16)),2+Math.round(Y*2),1)}if(O==="night"){let[z,Y,W]=a.lamp,I=c.createRadialGradient(z,Y,4,z,Y,W);I.addColorStop(0,"rgba(255,176,90,.30)"),I.addColorStop(1,"rgba(255,176,90,0)"),c.fillStyle=I,c.fillRect(a.x0,a.y0,a.w,a.h)}ql(H)&&c.drawImage(H,0,0)}return x&&(x.t-=A)<0&&(x=null),x&&{name:x.f.sp.name,cm:x.f.cm,x:x.f.x,y:x.f.y-(u==="yard"?x.f.len*.3:x.f.h/2)-4}}}}var Mp=[["go","집과 여행"],["prop","자리 꾸미기"],["bob","찌"],["hat","모자"],["cat","고양이"]],vu=[{id:"bowl",tab:"go",name:"작은 어항",price:20,note:"작은 물고기를 3마리까지 데려와요"},{id:"yard",tab:"go",name:"마당 연못",price:60,need:"bowl",note:"비단잉어가 알을 낳는 연못이에요"},{id:"tank",tab:"go",name:"거실 수족관",price:480,need:"yard",note:"아무리 큰 물고기도 16마리까지"},{id:"valley",tab:"go",name:"산골 계곡",price:250,note:"구름 위, 후지산이 보이는 못이에요"},{id:"pinwheel",tab:"prop",name:"바람개비",price:30,note:"바람이 세면 더 빨리 돌아요"},{id:"telescope",tab:"prop",name:"망원경",price:50,note:"맑은 밤하늘을 올려다봐요"},{id:"ducks",tab:"prop",name:"오리 가족",price:80,note:"엄마 뒤를 졸졸 따라다녀요"},{id:"bulbs",tab:"prop",name:"꼬마전구",price:90,note:"해가 지면 물가가 환해져요"},{id:"canoe",tab:"prop",name:"빨간 카누",price:100,note:"물결을 따라 흔들려요"},{id:"fire",tab:"prop",name:"모닥불",price:110,note:"타닥타닥 따뜻해요"},{id:"lantern",tab:"prop",name:"연꽃등",price:130,note:"밤이면 물 위에서 은은하게 빛나요"},{id:"tent",tab:"prop",name:"텐트",price:150,note:"오늘은 여기서 자고 갈까요"},{id:"red",tab:"bob",name:"빨간 찌",price:0,note:"처음부터 쓰던 찌예요"},{id:"acorn",tab:"bob",name:"도토리 찌",price:15,note:"숲에서 주웠어요"},{id:"duck",tab:"bob",name:"오리 찌",price:25,note:"꽥 소리는 안 나요"},{id:"berry",tab:"bob",name:"딸기 찌",price:25,note:"먹으면 안 돼요"},{id:"frog",tab:"bob",name:"개구리 찌",price:35,note:"눈만 내놓고 떠 있어요"},{id:"lotus",tab:"bob",name:"연꽃 찌",price:45,note:"물 위에 핀 꽃 같아요"},{id:"star",tab:"bob",name:"별 찌",price:60,note:"밤에 빛나요"},{id:"straw",tab:"hat",name:"밀짚모자",price:0,note:"낚시꾼의 오랜 친구"},{id:"beanie",tab:"hat",name:"방울 털모자",price:30,note:"빙어 낚는 날에 딱이에요"},{id:"cap",tab:"hat",name:"물고기 모자",price:30,note:"앞에 물고기가 그려져 있어요"},{id:"rain",tab:"hat",name:"노란 우비 모자",price:40,note:"비 오는 날 써 보세요"},{id:"flower",tab:"hat",name:"꽃 밀짚모자",price:50,note:"들꽃을 꽂았어요"},{id:"leaf",tab:"hat",name:"연잎 모자",price:60,note:"연못에서 하나 빌려 왔어요"},{id:"calico",tab:"cat",name:"삼색이",price:0,note:"언제나 옆자리에"},{id:"cheese",tab:"cat",name:"치즈",price:60,note:"햇볕 드는 자리를 좋아해요"},{id:"mackerel",tab:"cat",name:"고등어",price:60,note:"이름만 고등어예요"},{id:"tuxedo",tab:"cat",name:"턱시도",price:60,note:"늘 차려입고 다녀요"},{id:"white",tab:"cat",name:"하양이",price:60,note:"눈 오는 날엔 잘 안 보여요"},{id:"black",tab:"cat",name:"까망이",price:60,note:"밤에는 눈만 반짝여요"},{id:"scarf",tab:"cat",name:"빨간 목도리",price:30,note:"어떤 고양이에게나 어울려요"}],Jl=Object.fromEntries(vu.map(n=>[n.id,n])),Vy=(n,t,e)=>(n.star>=4?10:n.star===3?2:1)+({gold:3,mini:2,silver:1}[t]||0)+(e?2:0),Au="cat-fishing.v1",fo=n=>n&&typeof n=="object"&&!Array.isArray(n);function bp(){let n={};try{n=JSON.parse(localStorage.getItem(Au)||"{}")}catch{}fo(n)||(n={});let t={log:{},done:{},sound:!0,auto:!0,own:{},place:"lake",view:"",home:"bowl",seen:0,wait:0,moon:0,sights:{},...n};for(let e of["log","done","own","sights"])fo(t[e])||(t[e]={});for(let e in t.log)(!We[e]||!fo(t.log[e])||!(t.log[e].n>0))&&delete t.log[e];Number.isFinite(t.coins)||(t.coins=Math.min(60,Object.values(t.log).reduce((e,i)=>e+i.n,0))),t.coins=Math.max(0,Math.floor(t.coins)),t.use={hat:"straw",cat:"calico",bob:"red",scarf:!1,props:[],...fo(n.use)?n.use:{}},t.use.props=(Array.isArray(t.use.props)?t.use.props:[]).filter(e=>Jl[e]?.tab==="prop"),t.fish={bowl:[],yard:[],tank:[],...fo(n.fish)?n.fish:{}};for(let e in mn)t.fish[e]=(Array.isArray(t.fish[e])?t.fish[e]:[]).filter(i=>t.log[i]&&Ea(e,We[i])).slice(0,mn[e].seats);t.place!=="lake"&&!t.own[t.place]&&(t.place="lake"),t.own[t.home]||(t.home="bowl"),(!mn[t.view]||!t.own[t.view])&&(t.view=""),t.basket=(Array.isArray(t.basket)?t.basket:[]).filter(e=>Array.isArray(e)&&We[e[0]]&&e[1]>0).slice(0,30),t.seen>0||(t.seen=0),Ql=t.seen,typeof t.music!="boolean"&&(t.music=t.sound!==!1),t.wait>=0&&t.wait<1||(t.wait=0),Number.isInteger(t.moon)&&t.moon>=0&&t.moon<8||(t.moon=0);for(let e in t.sights)fo(t.sights[e])||delete t.sights[e];return t.koi=tp(n.koi),t.lord=up(n.lord),t}var Si={on:!0,lost:()=>{}},Ql=0,_p=n=>{if(Si.on){try{if((JSON.parse(localStorage.getItem(Au)||"{}")?.seen||0)>Ql)return Si.on=!1,Si.lost()}catch{}n.seen=Ql=Math.max(Date.now(),Ql+1);try{localStorage.setItem(Au,JSON.stringify(n))}catch{}}},Zl=(n,t)=>t.price===0||!!n.own[t.id],wu=(n,t)=>t.tab==="prop"?n.use.props.includes(t.id):t.id==="scarf"?!!n.use.scarf:t.tab==="go"?!1:n.use[t.tab]===t.id,Mu=(n,t)=>t.need&&!n.own[t.need]?"need":n.coins<t.price?"coins":"";function bu(n,t){t.tab==="prop"?n.use.props=n.use.props.includes(t.id)?n.use.props.filter(e=>e!==t.id):[...n.use.props,t.id]:t.id==="scarf"?n.use.scarf=!n.use.scarf:t.tab!=="go"&&(n.use[t.tab]=t.id)}function Ep(n,t){if(Zl(n,t)||Mu(n,t))return!1;if(n.coins-=t.price,n.own[t.id]=1,t.id==="yard")n.home="yard",zl(n);else if(mn[t.id]){n.home=t.id;let e=new Set(Object.values(n.fish).flat());n.fish[t.id]=Object.keys(n.log).filter(i=>Ea(t.id,We[i])&&!e.has(i)).slice(0,mn[t.id].seats)}else bu(n,t);return!0}function Sp(n,t,e){if(n.fish[t].includes(e))return n.fish[t]=n.fish[t].filter(i=>i!==e),!0;if(n.fish[t].length+(t==="tank"?n.koi.list.filter(i=>i.at==="tank").length:0)>=mn[t].seats)return!1;for(let i in n.fish)n.fish[i]=n.fish[i].filter(s=>s!==e);return n.fish[t].push(e),!0}function po(n,t,e){let i=n.log[t.id],s=Aa(t,e),r=!i,o=!!i&&e>i.best,a=Vy(t,s,r);return n.log[t.id]={n:(i?.n||0)+1,best:Math.max(i?.best||0,e),min:Math.min(i?.min??1/0,e)},n.coins+=a,{crown:s,isNew:r,isBest:o,coins:a}}var Tp=(n,t)=>t.filter(e=>n.log[e.id]).length,Rp=[["호숫가",Fn.filter(n=>!n.hidden&&(n.at||["lake"]).includes("lake"))],["산골 계곡",Fn.filter(n=>!n.hidden&&n.at&&!n.at.includes("lake"))],["히든",Fn.filter(n=>n.hidden)]];var Sa="cat-fishing.",Ti=Sa+"v1",Gy=Sa+"photo.",kp=Sa+"before",Wy=Sa+"carried",Cp=Sa+"moved",Pp="고양이와 낚시",Dp=(n,t)=>typeof t=="string"&&(n===Ti||n.startsWith(Gy)&&t.startsWith("data:image/"));function As(){let n={};try{for(let t=0;t<localStorage.length;t++){let e=localStorage.key(t),i=localStorage.getItem(e);Dp(e,i)&&(n[e]=i)}}catch{}return{game:Pp,t:Date.now(),keys:n}}function Ta(n){try{let t=typeof n=="string"?JSON.parse(n):n;if(t?.game!==Pp||typeof t.keys?.[Ti]!="string")return null;let e=JSON.parse(t.keys[Ti]);return e&&typeof e=="object"&&!Array.isArray(e)?{...t,t:Number(t.t)||0}:null}catch{return null}}function mo(n,t=!0){let e={};try{e=JSON.parse(n.keys[Ti])||{}}catch{}let i=e.seen>0?new Date(e.seen):null;return[`물고기 ${Object.keys(e.log||{}).length}종`,`코인 ${Math.max(0,Math.floor(e.coins)||0)}`,...i&&t?[`${i.getMonth()+1}월 ${i.getDate()}일`]:[]].join(" · ")}var _u=n=>{try{return Object.values(JSON.parse(n).log||{}).reduce((t,e)=>t+(e?.n||0),0)}catch{return-1}},Ip=n=>{try{let t=JSON.parse(n),e=7;for(let i of JSON.stringify([t.log,t.coins,t.koi?.n]))e=Math.imul(e,31)+i.charCodeAt(0)|0;return String(e)}catch{return""}};async function Lp(n){let t=new Blob([JSON.stringify(n)]).stream().pipeThrough(new CompressionStream("deflate-raw")),e=new Uint8Array(await new Response(t).arrayBuffer()),i="";for(let s=0;s<e.length;s+=8192)i+=String.fromCharCode(...e.subarray(s,s+8192));return btoa(i).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function Up(n,t){for(let e in n.keys)if(e!==Ti&&Dp(e,n.keys[e])&&(t||!localStorage.getItem(e)))try{localStorage.setItem(e,n.keys[e])}catch{break}}function Eu(n){let t=localStorage.getItem(Ti);t&&localStorage.setItem(kp,t),localStorage.setItem(Ti,JSON.stringify({...JSON.parse(n.keys[Ti]),seen:Date.now()})),Su(n)}async function Np(){let[,n]=/^#r=([\w-]+)$/.exec(location.hash)||[];if((n||location.search)&&history.replaceState(null,"",location.pathname),!n)return"";try{let t=Uint8Array.from(atob(n.replace(/-/g,"+").replace(/_/g,"/")),a=>a.charCodeAt(0)),e=Ta(await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text()),i=localStorage.getItem(Ti);if(!e)return"broken";Up(e,!1);let s=Ip(e.keys[Ti]),r=localStorage.getItem(Cp)===s;if(localStorage.setItem(Cp,s),i&&_u(i)>=_u(e.keys[Ti]))return r||Ip(i)===s?"moved":(window.__carried=e,"ask");let o=i&&_u(i)>0;return Eu(e),o?"swapped":"moved"}catch{return"broken"}}function Bp(){let n=localStorage.getItem(kp);n&&(Si.on=!1,Eu({keys:{[Ti]:n},t:Date.now()}),location.reload())}var Su=n=>{try{localStorage.setItem(Wy,String(n.t))}catch{}};function Op(n){Si.on=!1;try{Eu(n)}catch{return Si.on=!0,!1}return Up(n,!0),location.reload(),!0}var qy={png:"image/png",webp:"image/webp",mp3:"audio/mpeg",js:"text/javascript",woff2:"font/woff2"},Hp=async n=>{let t=await fetch(new URL(n,document.baseURI));if(!t.ok)throw new Error(`${n} ${t.status}`);return t},jl=n=>Hp(n).then(t=>t.text()),Tu=async n=>{let t=await Hp(n).then(i=>i.arrayBuffer()),e=new Blob([t],{type:qy[n.split(".").pop()]});return new Promise((i,s)=>{let r=new FileReader;r.onload=()=>i(r.result),r.onerror=()=>s(r.error),r.readAsDataURL(e)})},Fp=n=>n.replace(/<\/(script)/gi,"<\\/$1").replace(/<!--/g,"<\\!--"),zp=n=>JSON.stringify(n).replace(/</g,"\\u003c");async function Ru(){let{shell:n,files:t,notices:e}=JSON.parse(await jl("widget.json")),[i,s,r,o,a,...l]=await Promise.all([jl("style.css"),jl("game.js"),Tu("vendor/galmuri/Galmuri11-game.woff2"),Tu("art/app-icon.png"),Promise.all(e.map(jl)),...t.map(Tu)]),c={style:i.replace(/@font-face[^}]*Galmuri11\.woff2[^}]*\}\n?/,"").replace("vendor/galmuri/Galmuri11-game.woff2",()=>r).replace(/<\/(style)/gi,"<\\/$1"),icon:o,pack:zp(Object.fromEntries(t.map((h,u)=>[h,l[u]]))),game:Fp(s),notices:Fp(a.map((h,u)=>`${e[u]}
${h}`).join(`

`))};return h=>new Blob([n.replace(/\{\{(\w+)\}\}/g,(u,f)=>f==="record"?zp(h):c[f]??u)],{type:"text/html"})}var Gp="cat-fishing.widget",br=[320,480,640],Vp=700,Yy="https://oouu112.github.io/cat-fishing/",Xy="고양이와 낚시 위젯.html",Ky={frame:!1,alwaysOnTop:!0,dragHeight:0,resizable:!1,maximizable:!1,fullscreenable:!1,hasShadow:!0,roundedCorners:!0,backgroundColor:"#10202a",minWidth:240,minHeight:135},Hn=()=>{},Ra=Number.isFinite;function Qy(){let n={size:1,at:null,tries:[],told:0};try{let t=JSON.parse(localStorage.getItem(Gp));t&&typeof t=="object"&&(br[t.size]&&(n.size=t.size),t.told&&(n.told=1),Ra(t.at?.x)&&Ra(t.at?.y)&&(n.at={x:t.at.x,y:t.at.y}),Array.isArray(t.tries)&&(n.tries=t.tries.filter(Ra).slice(-4)))}catch{}return n}function Wp({stage:n,icon:t,sketch:e,change:i,tick:s,say:r,sound:o,keep:a,doze:l}){let c=Qy(),h=()=>{try{localStorage.setItem(Gp,JSON.stringify(c))}catch{}},u=!As().keys["cat-fishing.v1"],f=null,m=null,g="",x=!1,p=!1,d=Ui&&window!==window.parent&&location.hash==="#widget",w=Ui&&!d&&window===window.top&&"documentPictureInPicture"in window,y=document.createElement("div");y.id="invite";for(let J of["pointerdown","pointerup"])y.addEventListener(J,ot=>ot.stopPropagation());function v(J,ot,mt){let vt=document.createElement("p"),qt=document.createElement("div");vt.append(J);for(let Et of[ot].flat())if(Et){let Ut=document.createElement("small");Ut.textContent=Et,vt.append(Ut)}for(let[Et,Ut,Yt=""]of mt){let $t=typeof Ut=="string",Ft=document.createElement($t?"a":"button");$t?Object.assign(Ft,{href:Ut,target:"_blank",rel:"noopener"}):(Ft.type="button",Ft.addEventListener("click",()=>Ut(Ft))),Ft.className=Yt,Ft.textContent=Et,qt.append(Ft)}y.className=[ot].flat().filter(Boolean).length>1||mt.some(Et=>Et[2]==="wide")?"tall":"",y.replaceChildren(vt,qt),y.isConnected||n.append(y)}let E=()=>y.remove(),_=document.createElement("div"),S=(J,ot,mt)=>{let vt=document.createElement("button");return vt.type="button",vt.title=ot,vt.setAttribute("aria-label",ot),vt.append(t(J)),vt.addEventListener("click",()=>{vt.blur(),mt()}),_.append(vt),vt};_.id="float",S("grow","크게 하기",()=>d?I(W()):F()),S("size","크기 바꾸기",()=>{c.size=(c.size+1)%br.length,h(),d?I(br[c.size]):q()});let k=S("music","음악",()=>{o.flip("music"),M()}),b=S("sound","배경소리",()=>{o.flip("nature"),M()}),M=()=>{k.replaceChildren(t(o.music?"music":"nomusic")),b.replaceChildren(t(o.nature?"sound":"mute"))};d||S("hide","내려 두기",()=>f.window.hide().catch(Hn));for(let J of["pointerdown","pointerup"])_.addEventListener(J,ot=>ot.stopPropagation());let D=document.createElement("div");D.id="grip",D.title="잡고 옮기기";let L=J=>{x=J,document.body.classList.toggle("mini",J),document.body.classList.toggle("float",p&&!J),M(),i()};async function K(){let J=await f.window.getBounds(),ot=J.x+J.width/2-(screen.availLeft||0);return`${J.y+J.height/2-(screen.availTop||0)>screen.availHeight/2?"bottom":"top"}_${ot>screen.availWidth/2?"right":"left"}`}let N=J=>({width:Math.round(J),height:Math.round(J*9/16)});async function q(){x||L(!0),await f.window.place({pin:await K(),...N(br[c.size])}),T()}async function F(){let J=devicePixelRatio||1,ot=Math.min(screen.availWidth*.86,screen.availHeight*.86*16/9),mt=Math.max(1,Math.floor(ot*J/640));await f.window.place({pin:await K(),...N(Math.min(ot,640*mt/J))}),L(!1),f.window.show().catch(Hn)}async function T(){if(!x)return;let J=await f.window.getBounds().catch(()=>null);J&&(c.at?.x!==J.x||c.at?.y!==J.y)&&(c.at={x:J.x,y:J.y},h())}async function A(){let J=N(br[c.size]),ot=c.at,mt=ot&&await f.screen.getAllDisplays().catch(()=>[]),vt=ot&&[ot.x+J.width/2,ot.y+J.height/2];L(!0),mt?.some(({workArea:qt})=>vt[0]>qt.x&&vt[0]<qt.x+qt.width&&vt[1]>qt.y&&vt[1]<qt.y+qt.height)?await f.window.setBounds({...ot,...J}):await f.window.place({anchor:"bottom_right",margin:18,...J}),f.window.setVisibleOnAllWorkspaces(!0).catch(Hn),O()}let U=0;function O(){if(U)return;U=setInterval(async()=>{if(!x||document.hidden)return;let ot=await f.screen.getCursorScreenPoint().catch(()=>null);_.classList.toggle("near",!ot||ot.x>=screenX&&ot.x<screenX+innerWidth&&ot.y>=screenY&&ot.y<screenY+innerHeight)},220),setInterval(T,3e3);let J=0;addEventListener("blur",()=>{clearTimeout(J),J=setTimeout(()=>{!x&&!document.hasFocus()&&q().catch(Hn)},1500)}),addEventListener("focus",()=>clearTimeout(J))}async function H(){let J=(await f.window.getOptions().catch(()=>null))?.applied;if(!(J?.frame===!1&&J?.alwaysOnTop)){let ot=Date.now();if(c.tries.filter(vt=>ot-vt<4e4).length>2)return r("작은 창으로 바꾸지 못했어요","앱을 껐다가 다시 켜 주세요");c.tries=[...c.tries,ot].slice(-4),h();let mt=await f.window.setOptions(Ky);if(mt.reloading)return;if(mt.applied==="next_open")return r("다음에 켤 때 작은 창으로 떠요","앱을 껐다가 다시 켜 주세요")}p=!0,await A().catch(()=>addEventListener("focus",()=>A().catch(Hn),{once:!0}))}let z=()=>v("화면 구석에 작게 띄워 둘까요?","",[["띄우기",()=>Y().catch(Hn)],["나중에",E,"no"]]);async function Y(){E();let J=await f.permissions.request(["overlay"]).then(mt=>mt.overlay,()=>"prompt");if(!(J==="granted"||J==="denied"&&(await f.permissions.manage().catch(Hn),await f.permissions.state("overlay").catch(()=>"")==="granted")))return r("아직 띄울 수 없어요","떠 있는 창을 허락해 주세요");await H().catch(()=>r("작은 창으로 바꾸지 못했어요","Claude 앱에서 먼저 앱으로 설치해 주세요"))}let W=()=>{let J=devicePixelRatio||1,ot=Math.min(screen.availWidth*.78,screen.availHeight*.74*16/9),mt=Math.floor(ot*J/640)/J;return 640*mt>=Vp+60?640*mt:ot},I=J=>parent.postMessage({fishing:"size",...N(J)},"*");async function V(){let J=null;try{J=await documentPictureInPicture.requestWindow(N(br[c.size]))}catch(mt){return r("작은 창을 띄우지 못했어요",`한 번 더 눌러 주세요 (${mt.name})`)}l();let ot=J.document.createElement("iframe");J.document.title=document.title,J.document.body.style.cssText="margin:0;background:#10202a;overflow:hidden",ot.style.cssText="position:fixed;inset:0;width:100%;height:100%;border:0",ot.allow="autoplay",ot.title=document.title,ot.src=`${location.href.split("#")[0]}#widget`,J.document.body.append(ot),J.addEventListener("message",mt=>{let vt=mt.data;if(!(mt.source!==ot.contentWindow||vt?.fishing!=="size"||!Ra(vt.width)||!Ra(vt.height)))try{J.resizeTo(vt.width+J.outerWidth-J.innerWidth,vt.height+J.outerHeight-J.innerHeight)}catch{}}),J.addEventListener("pagehide",()=>setTimeout(()=>location.reload(),60)),document.title="낚시 중 (닫지 마세요)",document.body.classList.add("doze"),v("작은 창에서 낚시하고 있어요","이 탭을 닫으면 작은 창도 같이 닫혀요. 그대로 두고 다른 일을 하세요.",[["여기로 되돌리기",()=>J.close()]])}let X=!1,Z=()=>v("화면 구석에 작게 띄워 둘까요?",[w?"작은 창에서도 눌러서 낚을 수 있어요.":"작은 창에서 알아서 낚시해요.",u&&"다른 곳에서 하던 기록은 Ctrl+V로 옮겨 올 수 있어요."],[["띄우기",()=>w?V():dt()],["여기서 하기",E,"no"],X?["바꾸기 전 기록으로",Bp,"no"]:["기록 복사하기",wt,"no"]]);function lt(){g="nest",n.append(_),document.body.classList.add("nest");let J=!0,ot=()=>{let mt=innerWidth<Vp;(J||mt!==x)&&(J=!1,L(mt))};addEventListener("resize",ot),queueMicrotask(ot)}async function wt(){a();let J=JSON.stringify(As());try{await navigator.clipboard.writeText(J)}catch{return r("기록을 복사하지 못했어요","한 번 더 눌러 주세요")}r("기록을 복사했어요","옮겨 갈 게임 화면을 한 번 누르고 Ctrl+V를 누르세요")}function At(J,ot){a();let mt=()=>{Su(J),E(),(xr||Ui&&xt)&&Z()},vt=()=>{Op(J)||r("기록을 옮기지 못했어요","저장할 자리가 모자라요")};if(!ot)return v("이 기록으로 바꿀까요?",[`가져온 기록  ${mo(J)}`,`지금 기록  ${mo(As())}`],[["그만두기",mt,"no"],["바꾸기",vt]]);v("기록이 두 개예요. 이어서 할 것을 고르세요","",[[`여기서 하던 것: ${mo(As(),!1)}`,mt,"wide"],[`${xr?"파일에 담긴 것":"링크에서 온 것"}: ${mo(J,!1)}`,vt,"wide"]])}addEventListener("paste",J=>{let ot=Ta(J.clipboardData?.getData("text")||"");ot&&(J.preventDefault(),At(ot,!1))});let Ct=Ui?Promise.resolve(null):Promise.resolve(window.claude?.use?.("downloads")).catch(()=>null),ht=null;async function G(J){a();let ot=await Lp(As()).catch(()=>""),mt=await Promise.race([Ct,new Promise(vt=>setTimeout(vt,1200,null))]);v(J,[`1. 아래 초록 단추로 홈페이지를 열어요${ot?" (하던 기록도 같이 가요)":""}`,"2. 열린 화면에서 띄우기를 눌러요"],[["홈페이지 열기",Yy+(ot&&`#r=${ot}`)],...mt?[["파일로 받기",vt=>Tt(mt,vt),"no"]]:[],["닫기",E,"no"]])}async function Tt(J,ot){ot.disabled=!0,ot.textContent="담는 중…";let mt=await(ht||=Ru().catch(()=>ht=null));if(!mt)return E(),r("파일을 만들지 못했어요","잠시 뒤에 다시 눌러 주세요");a();try{await J.save({filename:Xy,data:mt(As())})}catch(vt){return E(),vt?.code==="declined"?void 0:r("파일을 받지 못했어요",`다시 눌러 주세요 (${vt?.code||vt?.name||"?"})`)}v("위젯 파일을 받았어요",["브라우저 오른쪽 위에 뜬 파일을 눌러 열고, 띄우기를 누르세요.","파일을 바탕화면에 옮겨 두면 언제든 켤 수 있어요."],[["알겠어요",E]])}function ct(){return"documentPictureInPicture"in window||HTMLVideoElement.prototype.requestPictureInPicture?Ui?r("작은 창을 띄우지 못했어요","한 번 더 눌러 주세요"):G("위젯은 게임 홈페이지에서 바로 띄워요"):r("이 브라우저에는 작은 창 기능이 없어요","크롬이나 엣지로 열어 주세요")}function yt(){c.told||(c.told=1,h(),G("지금 뜬 창은 보기만 돼요. 눌러서 낚는 위젯은 홈페이지에 있어요"))}let gt={on:!1,video:null,send:Hn,ready:null,c:null,g:null,tag:null,until:0},Ot=()=>!!document.pictureInPictureEnabled&&!!HTMLVideoElement.prototype.requestPictureInPicture,xt=!/android|iphone|ipad|mobile/i.test(navigator.userAgent);function B(){if(gt.until=performance.now()+5e3,gt.video)return gt.ready;let J=gt.c=document.createElement("canvas"),ot=gt.video=document.createElement("video");if(J.width=1280,J.height=720,gt.g=J.getContext("2d",{alpha:!1}),gt.g.imageSmoothingEnabled=!1,Object.assign(ot,{muted:!0,playsInline:!0,autoplay:!0}),ot.id="pip",window.MediaStreamTrackGenerator&&window.VideoFrame){let vt=new MediaStreamTrackGenerator({kind:"video"}),qt=vt.writable.getWriter();ot.srcObject=new MediaStream([vt]),gt.send=()=>{if(qt.desiredSize>0){let Et=new VideoFrame(J,{timestamp:Math.round(performance.now()*1e3)});qt.write(Et).catch(()=>Et.close())}}}else ot.srcObject=J.captureStream(30);ot.addEventListener("enterpictureinpicture",()=>{gt.on=!0,nt(33),i(),Ui||yt()}),ot.addEventListener("leavepictureinpicture",()=>{gt.on=!1,nt(0),i()}),document.body.append(ot),gt.g.fillStyle="#10202a",gt.g.fillRect(0,0,1280,720);let mt=setInterval(()=>{ot.readyState>1?clearInterval(mt):gt.send()},60);return gt.ready=ot.play().catch(Hn)}let P=null;function nt(J){if(!P){if(!J)return;try{P=new Worker(URL.createObjectURL(new Blob(["let t=0;onmessage=(e)=>{clearInterval(t);if(e.data)t=setInterval(()=>postMessage(0),e.data)}"],{type:"text/javascript"})))}catch{return}P.onmessage=()=>{document.hidden&&gt.on&&s(performance.now())}}P.postMessage(J)}async function dt(){if(document.pictureInPictureElement)return document.exitPictureInPicture().catch(Hn);if(!Ot())return ct();B();try{await gt.ready,await gt.video.requestPictureInPicture()}catch{await ct()}}function bt(){let J=gt.tag,ot=gt.g,mt=(performance.now()-J.t)/1e3;if(mt>5){gt.tag=null;return}ot.save(),ot.globalAlpha=Math.min(1,mt*5,(5-mt)*2.5),ot.font="24px Galmuri11, 'Galmuri11 Full', sans-serif";let vt=J.pic,qt=vt?vt.width*2:0,Et=Math.max(ot.measureText(J.title).width,ot.measureText(J.sub).width),Ut=24+(qt?qt+16:0)+Et+12;ot.fillStyle="rgba(23,32,44,.78)",ot.fillRect(16,16,Ut,92),vt&&ot.drawImage(vt,28,62-vt.height,qt,vt.height*2),ot.textBaseline="middle",ot.fillStyle="#fbf1d8",ot.fillText(J.title,28+(qt?qt+16:0),46),ot.fillStyle="#d9cfb4",ot.fillText(J.sub,28+(qt?qt+16:0),80),ot.restore()}return d?lt():Ui||(async()=>{let J=await Promise.resolve(window.claude?.use?.("desktop")).catch(()=>null);if(m=J?.install||null,J?.window){f=J,n.append(_,D),e().then(mt=>f.app.dock.setIcon(mt)).catch(Hn),g="app",i();let ot="";for(let mt=0;mt<8&&!["granted","prompt","denied"].includes(ot);mt++)mt&&await new Promise(vt=>setTimeout(vt,1e3)),ot=await f.permissions.state("overlay").catch(()=>"");ot==="granted"?await H().catch(Hn):ot!=="denied"&&z()}else if(m){let ot=await m.state().catch(()=>"");(ot==="available"||ot==="installed"&&m.open)&&(g=ot,i())}})().catch(Hn),{get button(){let[J,ot]=g==="app"||d?["작게","구석에 작게 두기"]:g==="available"?["위젯 설치","바탕화면 위젯으로 설치하기"]:g==="installed"?["위젯 열기","바탕화면 위젯 열기"]:gt.on?["위젯 끄기","작은 창 닫기"]:xt?["위젯","작은 창으로 띄우기"]:["",""];return{word:J,about:ot,floating:x||gt.on}},get small(){return x||gt.on},get mini(){return x},get handy(){return d},get fresh(){return g==="app"&&!p},arm(){!g&&!w&&xt&&Ot()&&B()},begin(J=""){if(d||!Ui)return;if(X=J==="swapped",(J==="moved"||J==="swapped")&&r("하던 기록으로 이어졌어요",mo(As(),!1)),J==="broken"&&r("기록을 읽지 못했어요","안내 화면에서 다시 한 번 눌러 주세요"),J==="ask")return At(Ta(window.__carried),!0);if(!xr&&!xt)return;let ot=Ta(window.__carried||"");ot?At(ot,!0):w||Ot()?Z():v("작은 창은 크롬이나 엣지에서 띄울 수 있어요","크롬이나 엣지로 열어 주세요.",[["알겠어요",E]])},away(){document.body.classList.add("doze"),v("다른 창에서 이어서 하고 있어요","두 곳에서 같이 하면 기록이 섞여서, 여기는 잠시 멈췄어요.",[["여기서 이어서 하기",()=>location.reload()]])},paper:()=>Ru().then(J=>J(As())),press(){return d?I(br[c.size]):w?V():g==="app"?(p?q():Y()).catch(Hn):g==="available"?m.request().then(J=>{J==="installed"?r("앱으로 설치하고 있어요","끝나면 고양이와 낚시 앱을 열어 주세요"):J!=="cancelled"&&r("지금은 설치할 수 없어요","잠시 뒤에 다시 눌러 주세요")},Hn):g==="installed"?m.open().catch(Hn):dt()},paint(J){if(!(!gt.on&&!(performance.now()<gt.until))){for(let ot of J)gt.g.drawImage(ot,0,0,1280,720);gt.tag&&bt(),gt.send()}},tell(J,ot,mt){gt.on&&(gt.tag={pic:J,title:ot,sub:mt||"",t:performance.now()})}}}var Jy=0,qp=1,Zy=2;var sg=0,rg=1,jy=2,Es=3,Vi=0,ri=1,Pn=2,tr=0,er=1,is=2,Yp=3,Xp=4,$y=5,kr=100,t2=101,e2=102,n2=103,i2=104,s2=200,r2=201,o2=202,a2=203,af=204,lf=205,l2=206,c2=207,h2=208,u2=209,f2=210,d2=211,p2=212,m2=213,g2=214,cf=0,hf=1,uf=2,No=3,ff=4,df=5,pf=6,mf=7,og=0,x2=1,y2=2,ns=0,A2=1,v2=2,w2=3,M2=4,b2=5,_2=6,E2=7;var ag=300,Bo=301,Oo=302,gf=303,xf=304,Zc=306,yf=1e3,Lr=1001,Af=1002,Ve=1003,S2=1004;var $l=1005;var gi=1006,Cu=1007;var Ur=1008;var Rs=1009,lg=1010,cg=1011,Va=1012,T0=1013,Nr=1014,es=1015,Ls=1016,R0=1017,C0=1018,Fo=1020,hg=35902,ug=1021,fg=1022,xi=1023,dg=1024,pg=1025,Do=1026,zo=1027,I0=1028,k0=1029,mg=1030,P0=1031;var D0=1033,Sc=33776,Tc=33777,Rc=33778,Cc=33779,vf=35840,wf=35841,Mf=35842,bf=35843,_f=36196,Ef=37492,Sf=37496,Tf=37808,Rf=37809,Cf=37810,If=37811,kf=37812,Pf=37813,Df=37814,Lf=37815,Uf=37816,Nf=37817,Bf=37818,Of=37819,Ff=37820,zf=37821,Ic=36492,Hf=36494,Vf=36495,gg=36283,Gf=36284,Wf=36285,qf=36286;var kc=2300,Yf=2301,Iu=2302,Kp=2400,Qp=2401,Jp=2402;var T2=3200,R2=3201;var xg=0,C2=1,$s="",kn="srgb",Qo="srgb-linear",jc="linear",ze="srgb";var go=7680;var Zp=519,I2=512,k2=513,P2=514,yg=515,D2=516,L2=517,U2=518,N2=519,jp=35044;var $p="300 es",Ss=2e3,Pc=2001,nr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tm=1234567,Fa=Math.PI/180,Ga=180/Math.PI;function Jo(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]+"-"+Vn[t&255]+Vn[t>>8&255]+"-"+Vn[t>>16&15|64]+Vn[t>>24&255]+"-"+Vn[e&63|128]+Vn[e>>8&255]+"-"+Vn[e>>16&255]+Vn[e>>24&255]+Vn[i&255]+Vn[i>>8&255]+Vn[i>>16&255]+Vn[i>>24&255]).toLowerCase()}function Kn(n,t,e){return Math.max(t,Math.min(e,n))}function L0(n,t){return(n%t+t)%t}function B2(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function O2(n,t,e){return n!==t?(e-n)/(t-n):0}function za(n,t,e){return(1-e)*n+e*t}function F2(n,t,e,i){return za(n,t,1-Math.exp(-e*i))}function z2(n,t=1){return t-Math.abs(L0(n,t*2)-t)}function H2(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function V2(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function G2(n,t){return n+Math.floor(Math.random()*(t-n+1))}function W2(n,t){return n+Math.random()*(t-n)}function q2(n){return n*(.5-Math.random())}function Y2(n){n!==void 0&&(tm=n);let t=tm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function X2(n){return n*Fa}function K2(n){return n*Ga}function Q2(n){return(n&n-1)===0&&n!==0}function J2(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Z2(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function j2(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),m=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*m,a*c);break;case"YXY":n.set(l*m,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*m,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ko(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Yn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var li={DEG2RAD:Fa,RAD2DEG:Ga,generateUUID:Jo,clamp:Kn,euclideanModulo:L0,mapLinear:B2,inverseLerp:O2,lerp:za,damp:F2,pingpong:z2,smoothstep:H2,smootherstep:V2,randInt:G2,randFloat:W2,randFloatSpread:q2,seededRandom:Y2,degToRad:X2,radToDeg:K2,isPowerOfTwo:Q2,ceilPowerOfTwo:J2,floorPowerOfTwo:Z2,setQuaternionFromProperEuler:j2,normalize:Yn,denormalize:ko},jt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Kn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ge=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],m=i[5],g=i[8],x=s[0],p=s[3],d=s[6],w=s[1],y=s[4],v=s[7],E=s[2],_=s[5],S=s[8];return r[0]=o*x+a*w+l*E,r[3]=o*p+a*y+l*_,r[6]=o*d+a*v+l*S,r[1]=c*x+h*w+u*E,r[4]=c*p+h*y+u*_,r[7]=c*d+h*v+u*S,r[2]=f*x+m*w+g*E,r[5]=f*p+m*y+g*_,r[8]=f*d+m*v+g*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,m=c*r-o*l,g=e*u+i*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=m*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ku.makeScale(t,e)),this}rotate(t){return this.premultiply(ku.makeRotation(-t)),this}translate(t,e){return this.premultiply(ku.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ku=new ge;function Ag(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Dc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $2(){let n=Dc("canvas");return n.style.display="block",n}var em={};function Ba(n){n in em||(em[n]=!0,console.warn(n))}function tA(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function eA(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function nA(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Te={enabled:!0,workingColorSpace:Qo,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ze&&(n.r=Ts(n.r),n.g=Ts(n.g),n.b=Ts(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ze&&(n.r=Lo(n.r),n.g=Lo(n.g),n.b=Lo(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===$s?jc:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ts(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Lo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var nm=[.64,.33,.3,.6,.15,.06],im=[.2126,.7152,.0722],sm=[.3127,.329],rm=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),om=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Te.define({[Qo]:{primaries:nm,whitePoint:sm,transfer:jc,toXYZ:rm,fromXYZ:om,luminanceCoefficients:im,workingColorSpaceConfig:{unpackColorSpace:kn},outputColorSpaceConfig:{drawingBufferColorSpace:kn}},[kn]:{primaries:nm,whitePoint:sm,transfer:ze,toXYZ:rm,fromXYZ:om,luminanceCoefficients:im,outputColorSpaceConfig:{drawingBufferColorSpace:kn}}});var xo,Xf=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{xo===void 0&&(xo=Dc("canvas")),xo.width=t.width,xo.height=t.height;let i=xo.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=xo}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Dc("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ts(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ts(e[i]/255)*255):e[i]=Ts(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},iA=0,Lc=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:iA++}),this.uuid=Jo(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Pu(s[o].image)):r.push(Pu(s[o]))}else r=Pu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Pu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var sA=0,_n=class n extends nr{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Lr,s=Lr,r=gi,o=Ur,a=xi,l=Rs,c=n.DEFAULT_ANISOTROPY,h=$s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sA++}),this.uuid=Jo(),this.name="",this.source=new Lc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ag)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yf:t.x=t.x-Math.floor(t.x);break;case Lr:t.x=t.x<0?0:1;break;case Af:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yf:t.y=t.y-Math.floor(t.y);break;case Lr:t.y=t.y<0?0:1;break;case Af:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=ag;_n.DEFAULT_ANISOTROPY=1;var Be=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],m=l[5],g=l[9],x=l[2],p=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(m+1)/2,E=(d+1)/2,_=(h+f)/4,S=(u+x)/4,k=(g+p)/4;return y>v&&y>E?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=_/i,r=S/i):v>E?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=_/s,r=k/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=S/r,s=k/r),this.set(i,s,r,e),this}let w=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(p-g)/w,this.y=(u-x)/w,this.z=(f-h)/w,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kf=class extends nr{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new _n(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Lc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends Kf{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Uc=class extends _n{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qf=class extends _n{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ss=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],m=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=m,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||c!==m||h!==g){let p=1-a,d=l*f+c*m+h*g+u*x,w=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let E=Math.sqrt(y),_=Math.atan2(E,d*w);p=Math.sin(p*_)/E,a=Math.sin(a*_)/E}let v=a*w;if(l=l*p+f*v,c=c*p+m*v,h=h*p+g*v,u=u*p+x*v,p===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*m-c*f,t[e+1]=l*g+h*f+c*u-a*m,t[e+2]=c*g+h*m+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),m=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u-f*m*g;break;case"YXZ":this._x=f*h*u+c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u+f*m*g;break;case"ZXY":this._x=f*h*u-c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u-f*m*g;break;case"ZYX":this._x=f*h*u-c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u+f*m*g;break;case"YZX":this._x=f*h*u+c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u-f*m*g;break;case"XZY":this._x=f*h*u-c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(i>a&&i>u){let m=2*Math.sqrt(1+i-a-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>u){let m=2*Math.sqrt(1+a-i-u);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-i-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*i+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(am.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(am.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Du.copy(this).projectOnVector(t),this.sub(Du)}reflect(t){return this.sub(Du.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Kn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Du=new $,am=new ss,Cs=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Oi):Oi.fromBufferAttribute(r,o),Oi.applyMatrix4(t.matrixWorld),this.expandByPoint(Oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),tc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),tc.copy(i.boundingBox)),tc.applyMatrix4(t.matrixWorld),this.union(tc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Oi),Oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ca),ec.subVectors(this.max,Ca),yo.subVectors(t.a,Ca),Ao.subVectors(t.b,Ca),vo.subVectors(t.c,Ca),Xs.subVectors(Ao,yo),Ks.subVectors(vo,Ao),_r.subVectors(yo,vo);let e=[0,-Xs.z,Xs.y,0,-Ks.z,Ks.y,0,-_r.z,_r.y,Xs.z,0,-Xs.x,Ks.z,0,-Ks.x,_r.z,0,-_r.x,-Xs.y,Xs.x,0,-Ks.y,Ks.x,0,-_r.y,_r.x,0];return!Lu(e,yo,Ao,vo,ec)||(e=[1,0,0,0,1,0,0,0,1],!Lu(e,yo,Ao,vo,ec))?!1:(nc.crossVectors(Xs,Ks),e=[nc.x,nc.y,nc.z],Lu(e,yo,Ao,vo,ec))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},vs=[new $,new $,new $,new $,new $,new $,new $,new $],Oi=new $,tc=new Cs,yo=new $,Ao=new $,vo=new $,Xs=new $,Ks=new $,_r=new $,Ca=new $,ec=new $,nc=new $,Er=new $;function Lu(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Er.fromArray(n,r);let a=s.x*Math.abs(Er.x)+s.y*Math.abs(Er.y)+s.z*Math.abs(Er.z),l=t.dot(Er),c=e.dot(Er),h=i.dot(Er);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var rA=new Cs,Ia=new $,Uu=new $,Is=class{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):rA.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ia.subVectors(t,this.center);let e=Ia.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ia,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ia.copy(t.center).add(Uu)),this.expandByPoint(Ia.copy(t.center).sub(Uu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ws=new $,Nu=new $,ic=new $,Qs=new $,Bu=new $,sc=new $,Ou=new $,Ho=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ws)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ws.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ws.copy(this.origin).addScaledVector(this.direction,e),ws.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Nu.copy(t).add(e).multiplyScalar(.5),ic.copy(e).sub(t).normalize(),Qs.copy(this.origin).sub(Nu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ic),a=Qs.dot(this.direction),l=-Qs.dot(ic),c=Qs.lengthSq(),h=Math.abs(1-o*o),u,f,m,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,m=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Nu).addScaledVector(ic,f),m}intersectSphere(t,e){ws.subVectors(t.center,this.origin);let i=ws.dot(this.direction),s=ws.dot(ws)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ws)!==null}intersectTriangle(t,e,i,s,r){Bu.subVectors(e,t),sc.subVectors(i,t),Ou.crossVectors(Bu,sc);let o=this.direction.dot(Ou),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qs.subVectors(this.origin,t);let l=a*this.direction.dot(sc.crossVectors(Qs,sc));if(l<0)return null;let c=a*this.direction.dot(Bu.cross(Qs));if(c<0||l+c>o)return null;let h=-a*Qs.dot(Ou);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Re=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,f,m,g,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,m,g,x,p)}set(t,e,i,s,r,o,a,l,c,h,u,f,m,g,x,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=m,d[7]=g,d[11]=x,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/wo.setFromMatrixColumn(t,0).length(),r=1/wo.setFromMatrixColumn(t,1).length(),o=1/wo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,m=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+g*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=g+m*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,m=l*u,g=c*h,x=c*u;e[0]=f+x*a,e[4]=g*a-m,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=m*a-g,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,m=l*u,g=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,m=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-m,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=m*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,m=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+m,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,m=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=m*u-g,e[2]=g*u-m,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(oA,t,aA)}lookAt(t,e,i){let s=this.elements;return pi.subVectors(t,e),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),Js.crossVectors(i,pi),Js.lengthSq()===0&&(Math.abs(i.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),Js.crossVectors(i,pi)),Js.normalize(),rc.crossVectors(pi,Js),s[0]=Js.x,s[4]=rc.x,s[8]=pi.x,s[1]=Js.y,s[5]=rc.y,s[9]=pi.y,s[2]=Js.z,s[6]=rc.z,s[10]=pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],m=i[13],g=i[2],x=i[6],p=i[10],d=i[14],w=i[3],y=i[7],v=i[11],E=i[15],_=s[0],S=s[4],k=s[8],b=s[12],M=s[1],D=s[5],L=s[9],K=s[13],N=s[2],q=s[6],F=s[10],T=s[14],A=s[3],U=s[7],O=s[11],H=s[15];return r[0]=o*_+a*M+l*N+c*A,r[4]=o*S+a*D+l*q+c*U,r[8]=o*k+a*L+l*F+c*O,r[12]=o*b+a*K+l*T+c*H,r[1]=h*_+u*M+f*N+m*A,r[5]=h*S+u*D+f*q+m*U,r[9]=h*k+u*L+f*F+m*O,r[13]=h*b+u*K+f*T+m*H,r[2]=g*_+x*M+p*N+d*A,r[6]=g*S+x*D+p*q+d*U,r[10]=g*k+x*L+p*F+d*O,r[14]=g*b+x*K+p*T+d*H,r[3]=w*_+y*M+v*N+E*A,r[7]=w*S+y*D+v*q+E*U,r[11]=w*k+y*L+v*F+E*O,r[15]=w*b+y*K+v*T+E*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],m=t[14],g=t[3],x=t[7],p=t[11],d=t[15];return g*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*m-i*l*m)+x*(+e*l*m-e*c*f+r*o*f-s*o*m+s*c*h-r*l*h)+p*(+e*c*u-e*a*m-r*o*u+i*o*m+r*a*h-i*c*h)+d*(-s*a*h-e*l*u+e*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],m=t[11],g=t[12],x=t[13],p=t[14],d=t[15],w=u*p*c-x*f*c+x*l*m-a*p*m-u*l*d+a*f*d,y=g*f*c-h*p*c-g*l*m+o*p*m+h*l*d-o*f*d,v=h*x*c-g*u*c+g*a*m-o*x*m-h*a*d+o*u*d,E=g*u*l-h*x*l-g*a*f+o*x*f+h*a*p-o*u*p,_=e*w+i*y+s*v+r*E;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/_;return t[0]=w*S,t[1]=(x*f*r-u*p*r-x*s*m+i*p*m+u*s*d-i*f*d)*S,t[2]=(a*p*r-x*l*r+x*s*c-i*p*c-a*s*d+i*l*d)*S,t[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*m-i*l*m)*S,t[4]=y*S,t[5]=(h*p*r-g*f*r+g*s*m-e*p*m-h*s*d+e*f*d)*S,t[6]=(g*l*r-o*p*r-g*s*c+e*p*c+o*s*d-e*l*d)*S,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*m+e*l*m)*S,t[8]=v*S,t[9]=(g*u*r-h*x*r-g*i*m+e*x*m+h*i*d-e*u*d)*S,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*d+e*a*d)*S,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*m-e*a*m)*S,t[12]=E*S,t[13]=(h*x*s-g*u*s+g*i*f-e*x*f-h*i*p+e*u*p)*S,t[14]=(g*a*s-o*x*s-g*i*l+e*x*l+o*i*p-e*a*p)*S,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*f+e*a*f)*S,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,m=r*h,g=r*u,x=o*h,p=o*u,d=a*u,w=l*c,y=l*h,v=l*u,E=i.x,_=i.y,S=i.z;return s[0]=(1-(x+d))*E,s[1]=(m+v)*E,s[2]=(g-y)*E,s[3]=0,s[4]=(m-v)*_,s[5]=(1-(f+d))*_,s[6]=(p+w)*_,s[7]=0,s[8]=(g+y)*S,s[9]=(p-w)*S,s[10]=(1-(f+x))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=wo.set(s[0],s[1],s[2]).length(),o=wo.set(s[4],s[5],s[6]).length(),a=wo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Fi.copy(this);let c=1/r,h=1/o,u=1/a;return Fi.elements[0]*=c,Fi.elements[1]*=c,Fi.elements[2]*=c,Fi.elements[4]*=h,Fi.elements[5]*=h,Fi.elements[6]*=h,Fi.elements[8]*=u,Fi.elements[9]*=u,Fi.elements[10]*=u,e.setFromRotationMatrix(Fi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ss){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),m,g;if(a===Ss)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Pc)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ss){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),f=(e+t)*c,m=(i+s)*h,g,x;if(a===Ss)g=(o+r)*u,x=-2*u;else if(a===Pc)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},wo=new $,Fi=new Re,oA=new $(0,0,0),aA=new $(1,1,1),Js=new $,rc=new $,pi=new $,lm=new Re,cm=new ss,ks=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Kn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Kn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Kn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return lm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lm,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cm.setFromEuler(this),this.setFromQuaternion(cm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ks.DEFAULT_ORDER="XYZ";var Wa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},lA=0,hm=new $,Mo=new ss,Ms=new Re,oc=new $,ka=new $,cA=new $,hA=new ss,um=new $(1,0,0),fm=new $(0,1,0),dm=new $(0,0,1),pm={type:"added"},uA={type:"removed"},bo={type:"childadded",child:null},Fu={type:"childremoved",child:null},Ye=class n extends nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lA++}),this.uuid=Jo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new $,e=new ks,i=new ss,s=new $(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Re},normalMatrix:{value:new ge}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Mo.setFromAxisAngle(t,e),this.quaternion.multiply(Mo),this}rotateOnWorldAxis(t,e){return Mo.setFromAxisAngle(t,e),this.quaternion.premultiply(Mo),this}rotateX(t){return this.rotateOnAxis(um,t)}rotateY(t){return this.rotateOnAxis(fm,t)}rotateZ(t){return this.rotateOnAxis(dm,t)}translateOnAxis(t,e){return hm.copy(t).applyQuaternion(this.quaternion),this.position.add(hm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(um,t)}translateY(t){return this.translateOnAxis(fm,t)}translateZ(t){return this.translateOnAxis(dm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ms.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?oc.copy(t):oc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ka.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ms.lookAt(ka,oc,this.up):Ms.lookAt(oc,ka,this.up),this.quaternion.setFromRotationMatrix(Ms),s&&(Ms.extractRotation(s.matrixWorld),Mo.setFromRotationMatrix(Ms),this.quaternion.premultiply(Mo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pm),bo.child=t,this.dispatchEvent(bo),bo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(uA),Fu.child=t,this.dispatchEvent(Fu),Fu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ms.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ms.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ms),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pm),bo.child=t,this.dispatchEvent(bo),bo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,t,cA),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,hA,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ye.DEFAULT_UP=new $(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zi=new $,bs=new $,zu=new $,_s=new $,_o=new $,Eo=new $,mm=new $,Hu=new $,Vu=new $,Gu=new $,Wu=new Be,qu=new Be,Yu=new Be,Pr=class n{constructor(t=new $,e=new $,i=new $){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),zi.subVectors(t,e),s.cross(zi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){zi.subVectors(s,e),bs.subVectors(i,e),zu.subVectors(t,e);let o=zi.dot(zi),a=zi.dot(bs),l=zi.dot(zu),c=bs.dot(bs),h=bs.dot(zu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,m=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-m-g,g,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,_s)===null?!1:_s.x>=0&&_s.y>=0&&_s.x+_s.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,_s)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_s.x),l.addScaledVector(o,_s.y),l.addScaledVector(a,_s.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Wu.setScalar(0),qu.setScalar(0),Yu.setScalar(0),Wu.fromBufferAttribute(t,e),qu.fromBufferAttribute(t,i),Yu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Wu,r.x),o.addScaledVector(qu,r.y),o.addScaledVector(Yu,r.z),o}static isFrontFacing(t,e,i,s){return zi.subVectors(i,e),bs.subVectors(t,e),zi.cross(bs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zi.subVectors(this.c,this.b),bs.subVectors(this.a,this.b),zi.cross(bs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;_o.subVectors(s,i),Eo.subVectors(r,i),Hu.subVectors(t,i);let l=_o.dot(Hu),c=Eo.dot(Hu);if(l<=0&&c<=0)return e.copy(i);Vu.subVectors(t,s);let h=_o.dot(Vu),u=Eo.dot(Vu);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(_o,o);Gu.subVectors(t,r);let m=_o.dot(Gu),g=Eo.dot(Gu);if(g>=0&&m<=g)return e.copy(r);let x=m*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Eo,a);let p=h*g-m*u;if(p<=0&&u-h>=0&&m-g>=0)return mm.subVectors(r,s),a=(u-h)/(u-h+(m-g)),e.copy(s).addScaledVector(mm,a);let d=1/(p+x+f);return o=x*d,a=f*d,e.copy(i).addScaledVector(_o,o).addScaledVector(Eo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zs={h:0,s:0,l:0},ac={h:0,s:0,l:0};function Xu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var _t=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=kn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Te.workingColorSpace){return this.r=t,this.g=e,this.b=i,Te.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Te.workingColorSpace){if(t=L0(t,1),e=Kn(e,0,1),i=Kn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Xu(o,r,t+1/3),this.g=Xu(o,r,t),this.b=Xu(o,r,t-1/3)}return Te.toWorkingColorSpace(this,s),this}setStyle(t,e=kn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=kn){let i=vg[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}copyLinearToSRGB(t){return this.r=Lo(t.r),this.g=Lo(t.g),this.b=Lo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=kn){return Te.fromWorkingColorSpace(Gn.copy(this),t),Math.round(Kn(Gn.r*255,0,255))*65536+Math.round(Kn(Gn.g*255,0,255))*256+Math.round(Kn(Gn.b*255,0,255))}getHexString(t=kn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.fromWorkingColorSpace(Gn.copy(this),e);let i=Gn.r,s=Gn.g,r=Gn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Te.workingColorSpace){return Te.fromWorkingColorSpace(Gn.copy(this),e),t.r=Gn.r,t.g=Gn.g,t.b=Gn.b,t}getStyle(t=kn){Te.fromWorkingColorSpace(Gn.copy(this),t);let e=Gn.r,i=Gn.g,s=Gn.b;return t!==kn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Zs),this.setHSL(Zs.h+t,Zs.s+e,Zs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Zs),t.getHSL(ac);let i=za(Zs.h,ac.h,e),s=za(Zs.s,ac.s,e),r=za(Zs.l,ac.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new _t;_t.NAMES=vg;var fA=0,Ps=class extends nr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fA++}),this.uuid=Jo(),this.name="",this.blending=er,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=af,this.blendDst=lf,this.blendEquation=kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=No,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=go,this.stencilZFail=go,this.stencilZPass=go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==er&&(i.blending=this.blending),this.side!==Vi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==af&&(i.blendSrc=this.blendSrc),this.blendDst!==lf&&(i.blendDst=this.blendDst),this.blendEquation!==kr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==No&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==go&&(i.stencilFail=this.stencilFail),this.stencilZFail!==go&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==go&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Nc=class extends Ps{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ks,this.combine=og,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var rn=new $,lc=new jt,se=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=jp,this.updateRanges=[],this.gpuType=es,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)lc.fromBufferAttribute(this,e),lc.applyMatrix3(t),this.setXY(e,lc.x,lc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ko(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ko(e,this.array)),e}setX(t,e){return this.normalized&&(e=Yn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ko(e,this.array)),e}setY(t,e){return this.normalized&&(e=Yn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ko(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Yn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ko(e,this.array)),e}setW(t,e){return this.normalized&&(e=Yn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Yn(e,this.array),i=Yn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Yn(e,this.array),i=Yn(i,this.array),s=Yn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Yn(e,this.array),i=Yn(i,this.array),s=Yn(s,this.array),r=Yn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==jp&&(t.usage=this.usage),t}};var Bc=class extends se{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Oc=class extends se{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ee=class extends se{constructor(t,e,i){super(new Float32Array(t),e,i)}},dA=0,Ri=new Re,Ku=new Ye,So=new $,mi=new Cs,Pa=new Cs,bn=new $,pe=class n extends nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dA++}),this.uuid=Jo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ag(t)?Oc:Bc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ge().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ri.makeRotationFromQuaternion(t),this.applyMatrix4(Ri),this}rotateX(t){return Ri.makeRotationX(t),this.applyMatrix4(Ri),this}rotateY(t){return Ri.makeRotationY(t),this.applyMatrix4(Ri),this}rotateZ(t){return Ri.makeRotationZ(t),this.applyMatrix4(Ri),this}translate(t,e,i){return Ri.makeTranslation(t,e,i),this.applyMatrix4(Ri),this}scale(t,e,i){return Ri.makeScale(t,e,i),this.applyMatrix4(Ri),this}lookAt(t){return Ku.lookAt(t),Ku.updateMatrix(),this.applyMatrix4(Ku.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(So).negate(),this.translate(So.x,So.y,So.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];mi.setFromBufferAttribute(r),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let i=this.boundingSphere.center;if(mi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Pa.setFromBufferAttribute(a),this.morphTargetsRelative?(bn.addVectors(mi.min,Pa.min),mi.expandByPoint(bn),bn.addVectors(mi.max,Pa.max),mi.expandByPoint(bn)):(mi.expandByPoint(Pa.min),mi.expandByPoint(Pa.max))}mi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)bn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(bn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)bn.fromBufferAttribute(a,c),l&&(So.fromBufferAttribute(t,c),bn.add(So)),s=Math.max(s,i.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new se(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let k=0;k<i.count;k++)a[k]=new $,l[k]=new $;let c=new $,h=new $,u=new $,f=new jt,m=new jt,g=new jt,x=new $,p=new $;function d(k,b,M){c.fromBufferAttribute(i,k),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,M),f.fromBufferAttribute(r,k),m.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),m.sub(f),g.sub(f);let D=1/(m.x*g.y-g.x*m.y);isFinite(D)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(D),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(D),a[k].add(x),a[b].add(x),a[M].add(x),l[k].add(p),l[b].add(p),l[M].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let k=0,b=w.length;k<b;++k){let M=w[k],D=M.start,L=M.count;for(let K=D,N=D+L;K<N;K+=3)d(t.getX(K+0),t.getX(K+1),t.getX(K+2))}let y=new $,v=new $,E=new $,_=new $;function S(k){E.fromBufferAttribute(s,k),_.copy(E);let b=a[k];y.copy(b),y.sub(E.multiplyScalar(E.dot(b))).normalize(),v.crossVectors(_,b);let D=v.dot(l[k])<0?-1:1;o.setXYZW(k,y.x,y.y,y.z,D)}for(let k=0,b=w.length;k<b;++k){let M=w[k],D=M.start,L=M.count;for(let K=D,N=D+L;K<N;K+=3)S(t.getX(K+0)),S(t.getX(K+1)),S(t.getX(K+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new se(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let s=new $,r=new $,o=new $,a=new $,l=new $,c=new $,h=new $,u=new $;if(t)for(let f=0,m=t.count;f<m;f+=3){let g=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)bn.fromBufferAttribute(t,e),bn.normalize(),t.setXYZ(e,bn.x,bn.y,bn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),m=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*h;for(let d=0;d<h;d++)f[g++]=c[m++]}return new se(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],m=t(f,i);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gm=new Re,Sr=new Ho,cc=new Is,xm=new $,hc=new $,uc=new $,fc=new $,Qu=new $,dc=new $,ym=new $,pc=new $,Oe=class extends Ye{constructor(t=new pe,e=new Nc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){dc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Qu.fromBufferAttribute(u,t),o?dc.addScaledVector(Qu,h):dc.addScaledVector(Qu.sub(e),h))}e.add(dc)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),cc.copy(i.boundingSphere),cc.applyMatrix4(r),Sr.copy(t.ray).recast(t.near),!(cc.containsPoint(Sr.origin)===!1&&(Sr.intersectSphere(cc,xm)===null||Sr.origin.distanceToSquared(xm)>(t.far-t.near)**2))&&(gm.copy(r).invert(),Sr.copy(t.ray).applyMatrix4(gm),!(i.boundingBox!==null&&Sr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Sr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],d=o[p.materialIndex],w=Math.max(p.start,m.start),y=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let v=w,E=y;v<E;v+=3){let _=a.getX(v),S=a.getX(v+1),k=a.getX(v+2);s=mc(this,d,t,i,c,h,u,_,S,k),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=g,d=x;p<d;p+=3){let w=a.getX(p),y=a.getX(p+1),v=a.getX(p+2);s=mc(this,o,t,i,c,h,u,w,y,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],d=o[p.materialIndex],w=Math.max(p.start,m.start),y=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let v=w,E=y;v<E;v+=3){let _=v,S=v+1,k=v+2;s=mc(this,d,t,i,c,h,u,_,S,k),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let p=g,d=x;p<d;p+=3){let w=p,y=p+1,v=p+2;s=mc(this,o,t,i,c,h,u,w,y,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function pA(n,t,e,i,s,r,o,a){let l;if(t.side===ri?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Vi,a),l===null)return null;pc.copy(a),pc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(pc);return c<e.near||c>e.far?null:{distance:c,point:pc.clone(),object:n}}function mc(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,hc),n.getVertexPosition(l,uc),n.getVertexPosition(c,fc);let h=pA(n,t,e,i,hc,uc,fc,ym);if(h){let u=new $;Pr.getBarycoord(ym,hc,uc,fc,u),s&&(h.uv=Pr.getInterpolatedAttribute(s,a,l,c,u,new jt)),r&&(h.uv1=Pr.getInterpolatedAttribute(r,a,l,c,u,new jt)),o&&(h.normal=Pr.getInterpolatedAttribute(o,a,l,c,u,new $),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new $,materialIndex:0};Pr.getNormal(hc,uc,fc,f.normal),h.face=f,h.barycoord=u}return h}var we=class n extends pe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,m=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2));function g(x,p,d,w,y,v,E,_,S,k,b){let M=v/S,D=E/k,L=v/2,K=E/2,N=_/2,q=S+1,F=k+1,T=0,A=0,U=new $;for(let O=0;O<F;O++){let H=O*D-K;for(let z=0;z<q;z++){let Y=z*M-L;U[x]=Y*w,U[p]=H*y,U[d]=N,c.push(U.x,U.y,U.z),U[x]=0,U[p]=0,U[d]=_>0?1:-1,h.push(U.x,U.y,U.z),u.push(z/S),u.push(1-O/k),T+=1}}for(let O=0;O<k;O++)for(let H=0;H<S;H++){let z=f+H+q*O,Y=f+H+q*(O+1),W=f+(H+1)+q*(O+1),I=f+(H+1)+q*O;l.push(z,Y,I),l.push(Y,W,I),A+=6}a.addGroup(m,A,b),m+=A,f+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Vo(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Xn(n){let t={};for(let e=0;e<n.length;e++){let i=Vo(n[e]);for(let s in i)t[s]=i[s]}return t}function mA(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function wg(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}var gA={clone:Vo,merge:Xn},xA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oi=class extends Ps{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xA,this.fragmentShader=yA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vo(t.uniforms),this.uniformsGroups=mA(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Fc=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=Ss}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},js=new $,Am=new jt,vm=new jt,si=class extends Fc{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ga*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ga*2*Math.atan(Math.tan(Fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){js.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(js.x,js.y).multiplyScalar(-t/js.z),js.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(js.x,js.y).multiplyScalar(-t/js.z)}getViewSize(t,e){return this.getViewBounds(t,Am,vm),e.subVectors(vm,Am)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},To=-90,Ro=1,Jf=class extends Ye{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new si(To,Ro,t,e);s.layers=this.layers,this.add(s);let r=new si(To,Ro,t,e);r.layers=this.layers,this.add(r);let o=new si(To,Ro,t,e);o.layers=this.layers,this.add(o);let a=new si(To,Ro,t,e);a.layers=this.layers,this.add(a);let l=new si(To,Ro,t,e);l.layers=this.layers,this.add(l);let c=new si(To,Ro,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ss)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Pc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,m),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},zc=class extends _n{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Bo,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Zf=class extends Dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new zc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:gi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new we(5,5,5),r=new oi({name:"CubemapFromEquirect",uniforms:Vo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ri,blending:tr});r.uniforms.tEquirect.value=e;let o=new Oe(s,r),a=e.minFilter;return e.minFilter===Ur&&(e.minFilter=gi),new Jf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Ju=new $,AA=new $,vA=new ge,Hi=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ju.subVectors(i,e).cross(AA.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Ju),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||vA.getNormalMatrix(t),s=this.coplanarPoint(Ju).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Tr=new Is,gc=new $,qa=class{constructor(t=new Hi,e=new Hi,i=new Hi,s=new Hi,r=new Hi,o=new Hi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ss){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],m=s[8],g=s[9],x=s[10],p=s[11],d=s[12],w=s[13],y=s[14],v=s[15];if(i[0].setComponents(l-r,f-c,p-m,v-d).normalize(),i[1].setComponents(l+r,f+c,p+m,v+d).normalize(),i[2].setComponents(l+o,f+h,p+g,v+w).normalize(),i[3].setComponents(l-o,f-h,p-g,v-w).normalize(),i[4].setComponents(l-a,f-u,p-x,v-y).normalize(),e===Ss)i[5].setComponents(l+a,f+u,p+x,v+y).normalize();else if(e===Pc)i[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Tr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Tr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Tr)}intersectsSprite(t){return Tr.center.set(0,0,0),Tr.radius=.7071067811865476,Tr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Tr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(gc.x=s.normal.x>0?t.max.x:t.min.x,gc.y=s.normal.y>0?t.max.y:t.min.y,gc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(gc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Mg(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function wA(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<u.length;m++){let g=u[f],x=u[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let m=0,g=u.length;m<g;m++){let x=u[m];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Qn=class n extends pe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,m=[],g=[],x=[],p=[];for(let d=0;d<h;d++){let w=d*f-o;for(let y=0;y<c;y++){let v=y*u-r;g.push(v,-w,0),x.push(0,0,1),p.push(y/a),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let w=0;w<a;w++){let y=w+c*d,v=w+c*(d+1),E=w+1+c*(d+1),_=w+1+c*d;m.push(y,v,_),m.push(v,E,_)}this.setIndex(m),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},MA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bA=`#ifdef USE_ALPHAHASH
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
#endif`,_A=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,EA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,SA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,TA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,RA=`#ifdef USE_AOMAP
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
#endif`,CA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,IA=`#ifdef USE_BATCHING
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
#endif`,kA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,PA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,DA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,LA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,UA=`#ifdef USE_IRIDESCENCE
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
#endif`,NA=`#ifdef USE_BUMPMAP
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
#endif`,BA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,OA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,FA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,HA=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,VA=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,GA=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,WA=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qA=`#define PI 3.141592653589793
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
} // validated`,YA=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,XA=`vec3 transformedNormal = objectNormal;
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
#endif`,KA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,QA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,JA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ZA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jA="gl_FragColor = linearToOutputTexel( gl_FragColor );",$A=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tv=`#ifdef USE_ENVMAP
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
#endif`,ev=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nv=`#ifdef USE_ENVMAP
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
#endif`,iv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sv=`#ifdef USE_ENVMAP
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
#endif`,rv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ov=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,av=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cv=`#ifdef USE_GRADIENTMAP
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
}`,hv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dv=`uniform bool receiveShadow;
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
#endif`,pv=`#ifdef USE_ENVMAP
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
#endif`,mv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Av=`PhysicalMaterial material;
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
#endif`,vv=`struct PhysicalMaterial {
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
}`,wv=`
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
#endif`,bv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_v=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ev=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Iv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kv=`#if defined( USE_POINTS_UV )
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
#endif`,Pv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Uv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Nv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bv=`#ifdef USE_MORPHTARGETS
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
#endif`,Ov=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wv=`#ifdef USE_NORMALMAP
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
#endif`,qv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$v=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ew=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ow=`float getShadowMask() {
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
}`,aw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lw=`#ifdef USE_SKINNING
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
#endif`,cw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hw=`#ifdef USE_SKINNING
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
#endif`,uw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mw=`#ifdef USE_TRANSMISSION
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
#endif`,gw=`#ifdef USE_TRANSMISSION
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
#endif`,xw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Aw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ww=`varying vec2 vUv;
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
}`,bw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_w=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ew=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tw=`#include <common>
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
}`,Rw=`#if DEPTH_PACKING == 3200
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
}`,Cw=`#define DISTANCE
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
}`,Iw=`#define DISTANCE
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
}`,kw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dw=`uniform float scale;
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
}`,Lw=`uniform vec3 diffuse;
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
}`,Uw=`#include <common>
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
}`,Nw=`uniform vec3 diffuse;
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
}`,Bw=`#define LAMBERT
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
}`,Ow=`#define LAMBERT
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
}`,Fw=`#define MATCAP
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
}`,zw=`#define MATCAP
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
}`,Hw=`#define NORMAL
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
}`,Vw=`#define NORMAL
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
}`,Gw=`#define PHONG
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
}`,Ww=`#define PHONG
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
}`,qw=`#define STANDARD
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
}`,Yw=`#define STANDARD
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
}`,Xw=`#define TOON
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
}`,Kw=`#define TOON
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
}`,Qw=`uniform float size;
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
}`,Jw=`uniform vec3 diffuse;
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
}`,Zw=`#include <common>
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
}`,jw=`uniform vec3 color;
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
}`,$w=`uniform float rotation;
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
}`,tM=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:MA,alphahash_pars_fragment:bA,alphamap_fragment:_A,alphamap_pars_fragment:EA,alphatest_fragment:SA,alphatest_pars_fragment:TA,aomap_fragment:RA,aomap_pars_fragment:CA,batching_pars_vertex:IA,batching_vertex:kA,begin_vertex:PA,beginnormal_vertex:DA,bsdfs:LA,iridescence_fragment:UA,bumpmap_pars_fragment:NA,clipping_planes_fragment:BA,clipping_planes_pars_fragment:OA,clipping_planes_pars_vertex:FA,clipping_planes_vertex:zA,color_fragment:HA,color_pars_fragment:VA,color_pars_vertex:GA,color_vertex:WA,common:qA,cube_uv_reflection_fragment:YA,defaultnormal_vertex:XA,displacementmap_pars_vertex:KA,displacementmap_vertex:QA,emissivemap_fragment:JA,emissivemap_pars_fragment:ZA,colorspace_fragment:jA,colorspace_pars_fragment:$A,envmap_fragment:tv,envmap_common_pars_fragment:ev,envmap_pars_fragment:nv,envmap_pars_vertex:iv,envmap_physical_pars_fragment:pv,envmap_vertex:sv,fog_vertex:rv,fog_pars_vertex:ov,fog_fragment:av,fog_pars_fragment:lv,gradientmap_pars_fragment:cv,lightmap_pars_fragment:hv,lights_lambert_fragment:uv,lights_lambert_pars_fragment:fv,lights_pars_begin:dv,lights_toon_fragment:mv,lights_toon_pars_fragment:gv,lights_phong_fragment:xv,lights_phong_pars_fragment:yv,lights_physical_fragment:Av,lights_physical_pars_fragment:vv,lights_fragment_begin:wv,lights_fragment_maps:Mv,lights_fragment_end:bv,logdepthbuf_fragment:_v,logdepthbuf_pars_fragment:Ev,logdepthbuf_pars_vertex:Sv,logdepthbuf_vertex:Tv,map_fragment:Rv,map_pars_fragment:Cv,map_particle_fragment:Iv,map_particle_pars_fragment:kv,metalnessmap_fragment:Pv,metalnessmap_pars_fragment:Dv,morphinstance_vertex:Lv,morphcolor_vertex:Uv,morphnormal_vertex:Nv,morphtarget_pars_vertex:Bv,morphtarget_vertex:Ov,normal_fragment_begin:Fv,normal_fragment_maps:zv,normal_pars_fragment:Hv,normal_pars_vertex:Vv,normal_vertex:Gv,normalmap_pars_fragment:Wv,clearcoat_normal_fragment_begin:qv,clearcoat_normal_fragment_maps:Yv,clearcoat_pars_fragment:Xv,iridescence_pars_fragment:Kv,opaque_fragment:Qv,packing:Jv,premultiplied_alpha_fragment:Zv,project_vertex:jv,dithering_fragment:$v,dithering_pars_fragment:tw,roughnessmap_fragment:ew,roughnessmap_pars_fragment:nw,shadowmap_pars_fragment:iw,shadowmap_pars_vertex:sw,shadowmap_vertex:rw,shadowmask_pars_fragment:ow,skinbase_vertex:aw,skinning_pars_vertex:lw,skinning_vertex:cw,skinnormal_vertex:hw,specularmap_fragment:uw,specularmap_pars_fragment:fw,tonemapping_fragment:dw,tonemapping_pars_fragment:pw,transmission_fragment:mw,transmission_pars_fragment:gw,uv_pars_fragment:xw,uv_pars_vertex:yw,uv_vertex:Aw,worldpos_vertex:vw,background_vert:ww,background_frag:Mw,backgroundCube_vert:bw,backgroundCube_frag:_w,cube_vert:Ew,cube_frag:Sw,depth_vert:Tw,depth_frag:Rw,distanceRGBA_vert:Cw,distanceRGBA_frag:Iw,equirect_vert:kw,equirect_frag:Pw,linedashed_vert:Dw,linedashed_frag:Lw,meshbasic_vert:Uw,meshbasic_frag:Nw,meshlambert_vert:Bw,meshlambert_frag:Ow,meshmatcap_vert:Fw,meshmatcap_frag:zw,meshnormal_vert:Hw,meshnormal_frag:Vw,meshphong_vert:Gw,meshphong_frag:Ww,meshphysical_vert:qw,meshphysical_frag:Yw,meshtoon_vert:Xw,meshtoon_frag:Kw,points_vert:Qw,points_frag:Jw,shadow_vert:Zw,shadow_frag:jw,sprite_vert:$w,sprite_frag:tM},Bt={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},ts={basic:{uniforms:Xn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:Xn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new _t(0)}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:Xn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:Xn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:Xn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new _t(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:Xn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:Xn([Bt.points,Bt.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:Xn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:Xn([Bt.common,Bt.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:Xn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:Xn([Bt.sprite,Bt.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distanceRGBA:{uniforms:Xn([Bt.common,Bt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distanceRGBA_vert,fragmentShader:Ae.distanceRGBA_frag},shadow:{uniforms:Xn([Bt.lights,Bt.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};ts.physical={uniforms:Xn([ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};var xc={r:0,b:0,g:0},Rr=new ks,eM=new Re;function nM(n,t,e,i,s,r,o){let a=new _t(0),l=r===!0?0:1,c,h,u=null,f=0,m=null;function g(w){let y=w.isScene===!0?w.background:null;return y&&y.isTexture&&(y=(w.backgroundBlurriness>0?e:t).get(y)),y}function x(w){let y=!1,v=g(w);v===null?d(a,l):v&&v.isColor&&(d(v,1),y=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(w,y){let v=g(y);v&&(v.isCubeTexture||v.mapping===Zc)?(h===void 0&&(h=new Oe(new we(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:Vo(ts.backgroundCube.uniforms),vertexShader:ts.backgroundCube.vertexShader,fragmentShader:ts.backgroundCube.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,_,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Rr.copy(y.backgroundRotation),Rr.x*=-1,Rr.y*=-1,Rr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Rr.y*=-1,Rr.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(eM.makeRotationFromEuler(Rr)),h.material.toneMapped=Te.getTransfer(v.colorSpace)!==ze,(u!==v||f!==v.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,m=n.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Oe(new Qn(2,2),new oi({name:"BackgroundMaterial",uniforms:Vo(ts.background.uniforms),vertexShader:ts.background.vertexShader,fragmentShader:ts.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Te.getTransfer(v.colorSpace)!==ze,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,m=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function d(w,y){w.getRGB(xc,wg(n)),i.buffers.color.setClear(xc.r,xc.g,xc.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(w,y=1){a.set(w),l=y,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,d(a,l)},render:x,addToRenderList:p}}function iM(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(M,D,L,K,N){let q=!1,F=u(K,L,D);r!==F&&(r=F,c(r.object)),q=m(M,K,L,N),q&&g(M,K,L,N),N!==null&&t.update(N,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(M,D,L,K),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,D,L){let K=L.wireframe===!0,N=i[M.id];N===void 0&&(N={},i[M.id]=N);let q=N[D.id];q===void 0&&(q={},N[D.id]=q);let F=q[K];return F===void 0&&(F=f(l()),q[K]=F),F}function f(M){let D=[],L=[],K=[];for(let N=0;N<e;N++)D[N]=0,L[N]=0,K[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:K,object:M,attributes:{},index:null}}function m(M,D,L,K){let N=r.attributes,q=D.attributes,F=0,T=L.getAttributes();for(let A in T)if(T[A].location>=0){let O=N[A],H=q[A];if(H===void 0&&(A==="instanceMatrix"&&M.instanceMatrix&&(H=M.instanceMatrix),A==="instanceColor"&&M.instanceColor&&(H=M.instanceColor)),O===void 0||O.attribute!==H||H&&O.data!==H.data)return!0;F++}return r.attributesNum!==F||r.index!==K}function g(M,D,L,K){let N={},q=D.attributes,F=0,T=L.getAttributes();for(let A in T)if(T[A].location>=0){let O=q[A];O===void 0&&(A==="instanceMatrix"&&M.instanceMatrix&&(O=M.instanceMatrix),A==="instanceColor"&&M.instanceColor&&(O=M.instanceColor));let H={};H.attribute=O,O&&O.data&&(H.data=O.data),N[A]=H,F++}r.attributes=N,r.attributesNum=F,r.index=K}function x(){let M=r.newAttributes;for(let D=0,L=M.length;D<L;D++)M[D]=0}function p(M){d(M,0)}function d(M,D){let L=r.newAttributes,K=r.enabledAttributes,N=r.attributeDivisors;L[M]=1,K[M]===0&&(n.enableVertexAttribArray(M),K[M]=1),N[M]!==D&&(n.vertexAttribDivisor(M,D),N[M]=D)}function w(){let M=r.newAttributes,D=r.enabledAttributes;for(let L=0,K=D.length;L<K;L++)D[L]!==M[L]&&(n.disableVertexAttribArray(L),D[L]=0)}function y(M,D,L,K,N,q,F){F===!0?n.vertexAttribIPointer(M,D,L,N,q):n.vertexAttribPointer(M,D,L,K,N,q)}function v(M,D,L,K){x();let N=K.attributes,q=L.getAttributes(),F=D.defaultAttributeValues;for(let T in q){let A=q[T];if(A.location>=0){let U=N[T];if(U===void 0&&(T==="instanceMatrix"&&M.instanceMatrix&&(U=M.instanceMatrix),T==="instanceColor"&&M.instanceColor&&(U=M.instanceColor)),U!==void 0){let O=U.normalized,H=U.itemSize,z=t.get(U);if(z===void 0)continue;let Y=z.buffer,W=z.type,I=z.bytesPerElement,V=W===n.INT||W===n.UNSIGNED_INT||U.gpuType===T0;if(U.isInterleavedBufferAttribute){let X=U.data,Z=X.stride,lt=U.offset;if(X.isInstancedInterleavedBuffer){for(let wt=0;wt<A.locationSize;wt++)d(A.location+wt,X.meshPerAttribute);M.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let wt=0;wt<A.locationSize;wt++)p(A.location+wt);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let wt=0;wt<A.locationSize;wt++)y(A.location+wt,H/A.locationSize,W,O,Z*I,(lt+H/A.locationSize*wt)*I,V)}else{if(U.isInstancedBufferAttribute){for(let X=0;X<A.locationSize;X++)d(A.location+X,U.meshPerAttribute);M.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let X=0;X<A.locationSize;X++)p(A.location+X);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let X=0;X<A.locationSize;X++)y(A.location+X,H/A.locationSize,W,O,H*I,H/A.locationSize*X*I,V)}}else if(F!==void 0){let O=F[T];if(O!==void 0)switch(O.length){case 2:n.vertexAttrib2fv(A.location,O);break;case 3:n.vertexAttrib3fv(A.location,O);break;case 4:n.vertexAttrib4fv(A.location,O);break;default:n.vertexAttrib1fv(A.location,O)}}}}w()}function E(){k();for(let M in i){let D=i[M];for(let L in D){let K=D[L];for(let N in K)h(K[N].object),delete K[N];delete D[L]}delete i[M]}}function _(M){if(i[M.id]===void 0)return;let D=i[M.id];for(let L in D){let K=D[L];for(let N in K)h(K[N].object),delete K[N];delete D[L]}delete i[M.id]}function S(M){for(let D in i){let L=i[D];if(L[M.id]===void 0)continue;let K=L[M.id];for(let N in K)h(K[N].object),delete K[N];delete L[M.id]}}function k(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:k,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:_,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:p,disableUnusedAttributes:w}}function sM(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g];e.update(m,i,1)}function l(c,h,u,f){if(u===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function rM(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==xi&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let k=S===Ls&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Rs&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==es&&!k)}function l(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,_=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:w,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:E,maxSamples:_}}function oM(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Hi,a=new ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||i!==0||s;return s=f,i=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,m){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,d=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let w=r?0:i,y=w*4,v=d.clippingState||null;l.value=v,v=h(g,f,y,m);for(let E=0;E!==y;++E)v[E]=e[E];d.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,m,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let d=m+x*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(p===null||p.length<d)&&(p=new Float32Array(d));for(let y=0,v=m;y!==x;++y,v+=4)o.copy(u[y]).applyMatrix4(w,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function aM(n){let t=new WeakMap;function e(o,a){return a===gf?o.mapping=Bo:a===xf&&(o.mapping=Oo),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===gf||a===xf)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Zf(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var ir=class extends Fc{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Po=4,wm=[.125,.215,.35,.446,.526,.582],Dr=20,Zu=new ir,Mm=new _t,ju=null,$u=0,tf=0,ef=!1,Ir=(1+Math.sqrt(5))/2,Co=1/Ir,bm=[new $(-Ir,Co,0),new $(Ir,Co,0),new $(-Co,0,Ir),new $(Co,0,Ir),new $(0,Ir,-Co),new $(0,Ir,Co),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)],Hc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){ju=this._renderer.getRenderTarget(),$u=this._renderer.getActiveCubeFace(),tf=this._renderer.getActiveMipmapLevel(),ef=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Em(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ju,$u,tf),this._renderer.xr.enabled=ef,t.scissorTest=!1,yc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Bo||t.mapping===Oo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ju=this._renderer.getRenderTarget(),$u=this._renderer.getActiveCubeFace(),tf=this._renderer.getActiveMipmapLevel(),ef=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:gi,minFilter:gi,generateMipmaps:!1,type:Ls,format:xi,colorSpace:Qo,depthBuffer:!1},s=_m(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_m(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lM(r)),this._blurMaterial=cM(r,t,e)}return s}_compileMaterial(t){let e=new Oe(this._lodPlanes[0],t);this._renderer.compile(e,Zu)}_sceneToCubeUV(t,e,i,s){let a=new si(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Mm),h.toneMapping=ns,h.autoClear=!1;let m=new Nc({name:"PMREM.Background",side:ri,depthWrite:!1,depthTest:!1}),g=new Oe(new we,m),x=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,x=!0):(m.color.copy(Mm),x=!0);for(let d=0;d<6;d++){let w=d%3;w===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):w===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));let y=this._cubeSize;yc(s,w*y,d>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Bo||t.mapping===Oo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Em());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Oe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;yc(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Zu)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=bm[(s-r-1)%bm.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Oe(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Dr-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):Dr;p>Dr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Dr}`);let d=[],w=0;for(let S=0;S<Dr;++S){let k=S/x,b=Math.exp(-k*k/2);d.push(b),S===0?w+=b:S<p&&(w+=2*b)}for(let S=0;S<d.length;S++)d[S]=d[S]/w;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-i;let v=this._sizeLods[s],E=3*v*(s>y-Po?s-y+Po:0),_=4*(this._cubeSize-v);yc(e,E,_,3*v,2*v),l.setRenderTarget(e),l.render(u,Zu)}};function lM(n){let t=[],e=[],i=[],s=n,r=n-Po+1+wm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Po?l=wm[o-n+Po-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,x=3,p=2,d=1,w=new Float32Array(x*g*m),y=new Float32Array(p*g*m),v=new Float32Array(d*g*m);for(let _=0;_<m;_++){let S=_%3*2/3-1,k=_>2?0:-1,b=[S,k,0,S+2/3,k,0,S+2/3,k+1,0,S,k,0,S+2/3,k+1,0,S,k+1,0];w.set(b,x*g*_),y.set(f,p*g*_);let M=[_,_,_,_,_,_];v.set(M,d*g*_)}let E=new pe;E.setAttribute("position",new se(w,x)),E.setAttribute("uv",new se(y,p)),E.setAttribute("faceIndex",new se(v,d)),t.push(E),s>Po&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function _m(n,t,e){let i=new Dn(n,t,e);return i.texture.mapping=Zc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function yc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function cM(n,t,e){let i=new Float32Array(Dr),s=new $(0,1,0);return new oi({name:"SphericalGaussianBlur",defines:{n:Dr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:U0(),fragmentShader:`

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
		`,blending:tr,depthTest:!1,depthWrite:!1})}function Em(){return new oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:U0(),fragmentShader:`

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
		`,blending:tr,depthTest:!1,depthWrite:!1})}function Sm(){return new oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:U0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:tr,depthTest:!1,depthWrite:!1})}function U0(){return`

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
	`}function hM(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===gf||l===xf,h=l===Bo||l===Oo;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Hc(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let m=a.image;return c&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new Hc(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function uM(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ba("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function fM(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let p=0,d=x.length;p<d;p++)t.remove(x[p])}f.removeEventListener("dispose",o),delete s[f.id];let m=r.get(f);m&&(t.remove(m),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],n.ARRAY_BUFFER);let m=u.morphAttributes;for(let g in m){let x=m[g];for(let p=0,d=x.length;p<d;p++)t.update(x[p],n.ARRAY_BUFFER)}}function c(u){let f=[],m=u.index,g=u.attributes.position,x=0;if(m!==null){let w=m.array;x=m.version;for(let y=0,v=w.length;y<v;y+=3){let E=w[y+0],_=w[y+1],S=w[y+2];f.push(E,_,_,S,S,E)}}else if(g!==void 0){let w=g.array;x=g.version;for(let y=0,v=w.length/3-1;y<v;y+=3){let E=y+0,_=y+1,S=y+2;f.push(E,_,_,S,S,E)}}else return;let p=new(Ag(f)?Oc:Bc)(f,1);p.version=x;let d=r.get(u);d&&t.remove(d),r.set(u,p)}function h(u){let f=r.get(u);if(f){let m=u.index;m!==null&&f.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function dM(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,m){n.drawElements(i,m,r,f*o),e.update(m,i,1)}function c(f,m,g){g!==0&&(n.drawElementsInstanced(i,m,r,f*o,g),e.update(m,i,g))}function h(f,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,f,0,g);let p=0;for(let d=0;d<g;d++)p+=m[d];e.update(p,i,1)}function u(f,m,g,x){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)c(f[d]/o,m[d],x[d]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,r,f,0,x,0,g);let d=0;for(let w=0;w<g;w++)d+=m[w]*x[w];e.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function pM(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function mM(n,t,e){let i=new WeakMap,s=new Be;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let b=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],y=0;m===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let _=new Float32Array(v*E*4*u),S=new Uc(_,v,E,u);S.type=es,S.needsUpdate=!0;let k=y*4;for(let M=0;M<u;M++){let D=p[M],L=d[M],K=w[M],N=v*E*4*M;for(let q=0;q<D.count;q++){let F=q*k;m===!0&&(s.fromBufferAttribute(D,q),_[N+F+0]=s.x,_[N+F+1]=s.y,_[N+F+2]=s.z,_[N+F+3]=0),g===!0&&(s.fromBufferAttribute(L,q),_[N+F+4]=s.x,_[N+F+5]=s.y,_[N+F+6]=s.z,_[N+F+7]=0),x===!0&&(s.fromBufferAttribute(K,q),_[N+F+8]=s.x,_[N+F+9]=s.y,_[N+F+10]=s.z,_[N+F+11]=K.itemSize===4?s.w:1)}}f={count:u,texture:S,size:new jt(v,E)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function gM(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Go=class extends _n{constructor(t,e,i,s,r,o,a,l,c,h=Do){if(h!==Do&&h!==zo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Do&&(i=Nr),i===void 0&&h===zo&&(i=Fo),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ve,this.minFilter=l!==void 0?l:Ve,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},bg=new _n,Tm=new Go(1,1),_g=new Uc,Eg=new Qf,Sg=new zc,Rm=[],Cm=[],Im=new Float32Array(16),km=new Float32Array(9),Pm=new Float32Array(4);function Zo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Rm[s];if(r===void 0&&(r=new Float32Array(s),Rm[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function gn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function xn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function $c(n,t){let e=Cm[t];e===void 0&&(e=new Int32Array(t),Cm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function xM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function yM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2fv(this.addr,t),xn(e,t)}}function AM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;n.uniform3fv(this.addr,t),xn(e,t)}}function vM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4fv(this.addr,t),xn(e,t)}}function wM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,i))return;Pm.set(i),n.uniformMatrix2fv(this.addr,!1,Pm),xn(e,i)}}function MM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,i))return;km.set(i),n.uniformMatrix3fv(this.addr,!1,km),xn(e,i)}}function bM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,i))return;Im.set(i),n.uniformMatrix4fv(this.addr,!1,Im),xn(e,i)}}function _M(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function EM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2iv(this.addr,t),xn(e,t)}}function SM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;n.uniform3iv(this.addr,t),xn(e,t)}}function TM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4iv(this.addr,t),xn(e,t)}}function RM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function CM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2uiv(this.addr,t),xn(e,t)}}function IM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;n.uniform3uiv(this.addr,t),xn(e,t)}}function kM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4uiv(this.addr,t),xn(e,t)}}function PM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Tm.compareFunction=yg,r=Tm):r=bg,e.setTexture2D(t||r,s)}function DM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Eg,s)}function LM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Sg,s)}function UM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||_g,s)}function NM(n){switch(n){case 5126:return xM;case 35664:return yM;case 35665:return AM;case 35666:return vM;case 35674:return wM;case 35675:return MM;case 35676:return bM;case 5124:case 35670:return _M;case 35667:case 35671:return EM;case 35668:case 35672:return SM;case 35669:case 35673:return TM;case 5125:return RM;case 36294:return CM;case 36295:return IM;case 36296:return kM;case 35678:case 36198:case 36298:case 36306:case 35682:return PM;case 35679:case 36299:case 36307:return DM;case 35680:case 36300:case 36308:case 36293:return LM;case 36289:case 36303:case 36311:case 36292:return UM}}function BM(n,t){n.uniform1fv(this.addr,t)}function OM(n,t){let e=Zo(t,this.size,2);n.uniform2fv(this.addr,e)}function FM(n,t){let e=Zo(t,this.size,3);n.uniform3fv(this.addr,e)}function zM(n,t){let e=Zo(t,this.size,4);n.uniform4fv(this.addr,e)}function HM(n,t){let e=Zo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function VM(n,t){let e=Zo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function GM(n,t){let e=Zo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function WM(n,t){n.uniform1iv(this.addr,t)}function qM(n,t){n.uniform2iv(this.addr,t)}function YM(n,t){n.uniform3iv(this.addr,t)}function XM(n,t){n.uniform4iv(this.addr,t)}function KM(n,t){n.uniform1uiv(this.addr,t)}function QM(n,t){n.uniform2uiv(this.addr,t)}function JM(n,t){n.uniform3uiv(this.addr,t)}function ZM(n,t){n.uniform4uiv(this.addr,t)}function jM(n,t,e){let i=this.cache,s=t.length,r=$c(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||bg,r[o])}function $M(n,t,e){let i=this.cache,s=t.length,r=$c(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Eg,r[o])}function tb(n,t,e){let i=this.cache,s=t.length,r=$c(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Sg,r[o])}function eb(n,t,e){let i=this.cache,s=t.length,r=$c(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||_g,r[o])}function nb(n){switch(n){case 5126:return BM;case 35664:return OM;case 35665:return FM;case 35666:return zM;case 35674:return HM;case 35675:return VM;case 35676:return GM;case 5124:case 35670:return WM;case 35667:case 35671:return qM;case 35668:case 35672:return YM;case 35669:case 35673:return XM;case 5125:return KM;case 36294:return QM;case 36295:return JM;case 36296:return ZM;case 35678:case 36198:case 36298:case 36306:case 35682:return jM;case 35679:case 36299:case 36307:return $M;case 35680:case 36300:case 36308:case 36293:return tb;case 36289:case 36303:case 36311:case 36292:return eb}}var jf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=NM(e.type)}},$f=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=nb(e.type)}},t0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},nf=/(\w+)(\])?(\[|\.)?/g;function Dm(n,t){n.seq.push(t),n.map[t.id]=t}function ib(n,t,e){let i=n.name,s=i.length;for(nf.lastIndex=0;;){let r=nf.exec(i),o=nf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Dm(e,c===void 0?new jf(a,n,t):new $f(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new t0(a),Dm(e,u)),e=u}}}var Uo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);ib(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Lm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var sb=37297,rb=0;function ob(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Um=new ge;function ab(n){Te._getMatrix(Um,Te.workingColorSpace,n);let t=`mat3( ${Um.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(n)){case jc:return[t,"LinearTransferOETF"];case ze:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Nm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ob(n.getShaderSource(t),o)}else return s}function lb(n,t){let e=ab(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function cb(n,t){let e;switch(t){case A2:e="Linear";break;case v2:e="Reinhard";break;case w2:e="Cineon";break;case M2:e="ACESFilmic";break;case _2:e="AgX";break;case E2:e="Neutral";break;case b2:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ac=new $;function hb(){Te.getLuminanceCoefficients(Ac);let n=Ac.x.toFixed(4),t=Ac.y.toFixed(4),e=Ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ub(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function fb(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function db(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Oa(n){return n!==""}function Bm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Om(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var pb=/^[ \t]*#include +<([\w\d./]+)>/gm;function e0(n){return n.replace(pb,gb)}var mb=new Map;function gb(n,t){let e=Ae[t];if(e===void 0){let i=mb.get(t);if(i!==void 0)e=Ae[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return e0(e)}var xb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fm(n){return n.replace(xb,yb)}function yb(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Ab(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===rg?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===jy?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Es&&(t="SHADOWMAP_TYPE_VSM"),t}function vb(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Bo:case Oo:t="ENVMAP_TYPE_CUBE";break;case Zc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function wb(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Oo&&(t="ENVMAP_MODE_REFRACTION"),t}function Mb(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case og:t="ENVMAP_BLENDING_MULTIPLY";break;case x2:t="ENVMAP_BLENDING_MIX";break;case y2:t="ENVMAP_BLENDING_ADD";break}return t}function bb(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function _b(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ab(e),c=vb(e),h=wb(e),u=Mb(e),f=bb(e),m=ub(e),g=fb(r),x=s.createProgram(),p,d,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Oa).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Oa).join(`
`),d.length>0&&(d+=`
`)):(p=[zm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),d=[zm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ns?"#define TONE_MAPPING":"",e.toneMapping!==ns?Ae.tonemapping_pars_fragment:"",e.toneMapping!==ns?cb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,lb("linearToOutputTexel",e.outputColorSpace),hb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oa).join(`
`)),o=e0(o),o=Bm(o,e),o=Om(o,e),a=e0(a),a=Bm(a,e),a=Om(a,e),o=Fm(o),a=Fm(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===$p?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$p?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=w+p+o,v=w+d+a,E=Lm(s,s.VERTEX_SHADER,y),_=Lm(s,s.FRAGMENT_SHADER,v);s.attachShader(x,E),s.attachShader(x,_),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(D){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(x).trim(),K=s.getShaderInfoLog(E).trim(),N=s.getShaderInfoLog(_).trim(),q=!0,F=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,E,_);else{let T=Nm(s,E,"vertex"),A=Nm(s,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+L+`
`+T+`
`+A)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(K===""||N==="")&&(F=!1);F&&(D.diagnostics={runnable:q,programLog:L,vertexShader:{log:K,prefix:p},fragmentShader:{log:N,prefix:d}})}s.deleteShader(E),s.deleteShader(_),k=new Uo(s,x),b=db(s,x)}let k;this.getUniforms=function(){return k===void 0&&S(this),k};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,sb)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rb++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=_,this}var Eb=0,n0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new i0(t),e.set(t,i)),i}},i0=class{constructor(t){this.id=Eb++,this.code=t,this.usedTimes=0}};function Sb(n,t,e,i,s,r,o){let a=new Wa,l=new n0,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,M,D,L,K){let N=L.fog,q=K.geometry,F=b.isMeshStandardMaterial?L.environment:null,T=(b.isMeshStandardMaterial?e:t).get(b.envMap||F),A=T&&T.mapping===Zc?T.image.height:null,U=g[b.type];b.precision!==null&&(m=s.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));let O=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,H=O!==void 0?O.length:0,z=0;q.morphAttributes.position!==void 0&&(z=1),q.morphAttributes.normal!==void 0&&(z=2),q.morphAttributes.color!==void 0&&(z=3);let Y,W,I,V;if(U){let De=ts[U];Y=De.vertexShader,W=De.fragmentShader}else Y=b.vertexShader,W=b.fragmentShader,l.update(b),I=l.getVertexShaderID(b),V=l.getFragmentShaderID(b);let X=n.getRenderTarget(),Z=n.state.buffers.depth.getReversed(),lt=K.isInstancedMesh===!0,wt=K.isBatchedMesh===!0,At=!!b.map,Ct=!!b.matcap,ht=!!T,G=!!b.aoMap,Tt=!!b.lightMap,ct=!!b.bumpMap,yt=!!b.normalMap,gt=!!b.displacementMap,Ot=!!b.emissiveMap,xt=!!b.metalnessMap,B=!!b.roughnessMap,P=b.anisotropy>0,nt=b.clearcoat>0,dt=b.dispersion>0,bt=b.iridescence>0,J=b.sheen>0,ot=b.transmission>0,mt=P&&!!b.anisotropyMap,vt=nt&&!!b.clearcoatMap,qt=nt&&!!b.clearcoatNormalMap,Et=nt&&!!b.clearcoatRoughnessMap,Ut=bt&&!!b.iridescenceMap,Yt=bt&&!!b.iridescenceThicknessMap,$t=J&&!!b.sheenColorMap,Ft=J&&!!b.sheenRoughnessMap,ye=!!b.specularMap,ae=!!b.specularColorMap,Ie=!!b.specularIntensityMap,it=ot&&!!b.transmissionMap,Nt=ot&&!!b.thicknessMap,pt=!!b.gradientMap,Mt=!!b.alphaMap,Dt=b.alphaTest>0,Lt=!!b.alphaHash,ce=!!b.extensions,Fe=ns;b.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Fe=n.toneMapping);let wn={shaderID:U,shaderType:b.type,shaderName:b.name,vertexShader:Y,fragmentShader:W,defines:b.defines,customVertexShaderID:I,customFragmentShaderID:V,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:wt,batchingColor:wt&&K._colorsTexture!==null,instancing:lt,instancingColor:lt&&K.instanceColor!==null,instancingMorph:lt&&K.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:X===null?n.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Qo,alphaToCoverage:!!b.alphaToCoverage,map:At,matcap:Ct,envMap:ht,envMapMode:ht&&T.mapping,envMapCubeUVHeight:A,aoMap:G,lightMap:Tt,bumpMap:ct,normalMap:yt,displacementMap:f&&gt,emissiveMap:Ot,normalMapObjectSpace:yt&&b.normalMapType===C2,normalMapTangentSpace:yt&&b.normalMapType===xg,metalnessMap:xt,roughnessMap:B,anisotropy:P,anisotropyMap:mt,clearcoat:nt,clearcoatMap:vt,clearcoatNormalMap:qt,clearcoatRoughnessMap:Et,dispersion:dt,iridescence:bt,iridescenceMap:Ut,iridescenceThicknessMap:Yt,sheen:J,sheenColorMap:$t,sheenRoughnessMap:Ft,specularMap:ye,specularColorMap:ae,specularIntensityMap:Ie,transmission:ot,transmissionMap:it,thicknessMap:Nt,gradientMap:pt,opaque:b.transparent===!1&&b.blending===er&&b.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Dt,alphaHash:Lt,combine:b.combine,mapUv:At&&x(b.map.channel),aoMapUv:G&&x(b.aoMap.channel),lightMapUv:Tt&&x(b.lightMap.channel),bumpMapUv:ct&&x(b.bumpMap.channel),normalMapUv:yt&&x(b.normalMap.channel),displacementMapUv:gt&&x(b.displacementMap.channel),emissiveMapUv:Ot&&x(b.emissiveMap.channel),metalnessMapUv:xt&&x(b.metalnessMap.channel),roughnessMapUv:B&&x(b.roughnessMap.channel),anisotropyMapUv:mt&&x(b.anisotropyMap.channel),clearcoatMapUv:vt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:qt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:$t&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&x(b.sheenRoughnessMap.channel),specularMapUv:ye&&x(b.specularMap.channel),specularColorMapUv:ae&&x(b.specularColorMap.channel),specularIntensityMapUv:Ie&&x(b.specularIntensityMap.channel),transmissionMapUv:it&&x(b.transmissionMap.channel),thicknessMapUv:Nt&&x(b.thicknessMap.channel),alphaMapUv:Mt&&x(b.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(yt||P),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!q.attributes.uv&&(At||Mt),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Z,skinning:K.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:z,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Fe,decodeVideoTexture:At&&b.map.isVideoTexture===!0&&Te.getTransfer(b.map.colorSpace)===ze,decodeVideoTextureEmissive:Ot&&b.emissiveMap.isVideoTexture===!0&&Te.getTransfer(b.emissiveMap.colorSpace)===ze,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Pn,flipSided:b.side===ri,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ce&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&b.extensions.multiDraw===!0||wt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return wn.vertexUv1s=c.has(1),wn.vertexUv2s=c.has(2),wn.vertexUv3s=c.has(3),c.clear(),wn}function d(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let D in b.defines)M.push(D),M.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(w(M,b),y(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function w(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let M=g[b.type],D;if(M){let L=ts[M];D=gA.clone(L.uniforms)}else D=b.uniforms;return D}function E(b,M){let D;for(let L=0,K=h.length;L<K;L++){let N=h[L];if(N.cacheKey===M){D=N,++D.usedTimes;break}}return D===void 0&&(D=new _b(n,M,b,r),h.push(D)),D}function _(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function S(b){l.remove(b)}function k(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:v,acquireProgram:E,releaseProgram:_,releaseShaderCache:S,programs:h,dispose:k}}function Tb(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Rb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Hm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Vm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,m,g,x,p){let d=n[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:m,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},n[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=m,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=p),t++,d}function a(u,f,m,g,x,p){let d=o(u,f,m,g,x,p);m.transmission>0?i.push(d):m.transparent===!0?s.push(d):e.push(d)}function l(u,f,m,g,x,p){let d=o(u,f,m,g,x,p);m.transmission>0?i.unshift(d):m.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||Rb),i.length>1&&i.sort(f||Hm),s.length>1&&s.sort(f||Hm)}function h(){for(let u=t,f=n.length;u<f;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Cb(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Vm,n.set(i,[o])):s>=r.length?(o=new Vm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Ib(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new $,color:new _t};break;case"SpotLight":e={position:new $,direction:new $,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new _t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":e={color:new _t,position:new $,halfWidth:new $,halfHeight:new $};break}return n[t.id]=e,e}}}function kb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Pb=0;function Db(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Lb(n){let t=new Ib,e=kb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new $);let s=new $,r=new Re,o=new Re;function a(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let m=0,g=0,x=0,p=0,d=0,w=0,y=0,v=0,E=0,_=0,S=0;c.sort(Db);for(let b=0,M=c.length;b<M;b++){let D=c[b],L=D.color,K=D.intensity,N=D.distance,q=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=L.r*K,u+=L.g*K,f+=L.b*K;else if(D.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(D.sh.coefficients[F],K);S++}else if(D.isDirectionalLight){let F=t.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let T=D.shadow,A=e.get(D);A.shadowIntensity=T.intensity,A.shadowBias=T.bias,A.shadowNormalBias=T.normalBias,A.shadowRadius=T.radius,A.shadowMapSize=T.mapSize,i.directionalShadow[m]=A,i.directionalShadowMap[m]=q,i.directionalShadowMatrix[m]=D.shadow.matrix,w++}i.directional[m]=F,m++}else if(D.isSpotLight){let F=t.get(D);F.position.setFromMatrixPosition(D.matrixWorld),F.color.copy(L).multiplyScalar(K),F.distance=N,F.coneCos=Math.cos(D.angle),F.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),F.decay=D.decay,i.spot[x]=F;let T=D.shadow;if(D.map&&(i.spotLightMap[E]=D.map,E++,T.updateMatrices(D),D.castShadow&&_++),i.spotLightMatrix[x]=T.matrix,D.castShadow){let A=e.get(D);A.shadowIntensity=T.intensity,A.shadowBias=T.bias,A.shadowNormalBias=T.normalBias,A.shadowRadius=T.radius,A.shadowMapSize=T.mapSize,i.spotShadow[x]=A,i.spotShadowMap[x]=q,v++}x++}else if(D.isRectAreaLight){let F=t.get(D);F.color.copy(L).multiplyScalar(K),F.halfWidth.set(D.width*.5,0,0),F.halfHeight.set(0,D.height*.5,0),i.rectArea[p]=F,p++}else if(D.isPointLight){let F=t.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),F.distance=D.distance,F.decay=D.decay,D.castShadow){let T=D.shadow,A=e.get(D);A.shadowIntensity=T.intensity,A.shadowBias=T.bias,A.shadowNormalBias=T.normalBias,A.shadowRadius=T.radius,A.shadowMapSize=T.mapSize,A.shadowCameraNear=T.camera.near,A.shadowCameraFar=T.camera.far,i.pointShadow[g]=A,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=D.shadow.matrix,y++}i.point[g]=F,g++}else if(D.isHemisphereLight){let F=t.get(D);F.skyColor.copy(D.color).multiplyScalar(K),F.groundColor.copy(D.groundColor).multiplyScalar(K),i.hemi[d]=F,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Bt.LTC_FLOAT_1,i.rectAreaLTC2=Bt.LTC_FLOAT_2):(i.rectAreaLTC1=Bt.LTC_HALF_1,i.rectAreaLTC2=Bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let k=i.hash;(k.directionalLength!==m||k.pointLength!==g||k.spotLength!==x||k.rectAreaLength!==p||k.hemiLength!==d||k.numDirectionalShadows!==w||k.numPointShadows!==y||k.numSpotShadows!==v||k.numSpotMaps!==E||k.numLightProbes!==S)&&(i.directional.length=m,i.spot.length=x,i.rectArea.length=p,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+E-_,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=S,k.directionalLength=m,k.pointLength=g,k.spotLength=x,k.rectAreaLength=p,k.hemiLength=d,k.numDirectionalShadows=w,k.numPointShadows=y,k.numSpotShadows=v,k.numSpotMaps=E,k.numLightProbes=S,i.version=Pb++)}function l(c,h){let u=0,f=0,m=0,g=0,x=0,p=h.matrixWorldInverse;for(let d=0,w=c.length;d<w;d++){let y=c[d];if(y.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),u++}else if(y.isSpotLight){let v=i.spot[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),m++}else if(y.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:i}}function Gm(n){let t=new Lb(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Ub(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Gm(n),t.set(s,[a])):r>=o.length?(a=new Gm(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var s0=class extends Ps{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=T2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},r0=class extends Ps{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Nb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bb=`uniform sampler2D shadow_pass;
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
}`;function Ob(n,t,e){let i=new qa,s=new jt,r=new jt,o=new Be,a=new s0({depthPacking:R2}),l=new r0,c={},h=e.maxTextureSize,u={[Vi]:ri,[ri]:Vi,[Pn]:Pn},f=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:Nb,fragmentShader:Bb}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new pe;g.setAttribute("position",new se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Oe(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rg;let d=this.type;this.render=function(_,S,k){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||_.length===0)return;let b=n.getRenderTarget(),M=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),L=n.state;L.setBlending(tr),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let K=d!==Es&&this.type===Es,N=d===Es&&this.type!==Es;for(let q=0,F=_.length;q<F;q++){let T=_[q],A=T.shadow;if(A===void 0){console.warn("THREE.WebGLShadowMap:",T,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);let U=A.getFrameExtents();if(s.multiply(U),r.copy(A.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/U.x),s.x=r.x*U.x,A.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/U.y),s.y=r.y*U.y,A.mapSize.y=r.y)),A.map===null||K===!0||N===!0){let H=this.type!==Es?{minFilter:Ve,magFilter:Ve}:{};A.map!==null&&A.map.dispose(),A.map=new Dn(s.x,s.y,H),A.map.texture.name=T.name+".shadowMap",A.camera.updateProjectionMatrix()}n.setRenderTarget(A.map),n.clear();let O=A.getViewportCount();for(let H=0;H<O;H++){let z=A.getViewport(H);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),L.viewport(o),A.updateMatrices(T,H),i=A.getFrustum(),v(S,k,A.camera,T,this.type)}A.isPointLightShadow!==!0&&this.type===Es&&w(A,k),A.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(b,M,D)};function w(_,S){let k=t.update(x);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,m.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Dn(s.x,s.y)),f.uniforms.shadow_pass.value=_.map.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(S,null,k,f,x,null),m.uniforms.shadow_pass.value=_.mapPass.texture,m.uniforms.resolution.value=_.mapSize,m.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(S,null,k,m,x,null)}function y(_,S,k,b){let M=null,D=k.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(D!==void 0)M=D;else if(M=k.isPointLight===!0?l:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let L=M.uuid,K=S.uuid,N=c[L];N===void 0&&(N={},c[L]=N);let q=N[K];q===void 0&&(q=M.clone(),N[K]=q,S.addEventListener("dispose",E)),M=q}if(M.visible=S.visible,M.wireframe=S.wireframe,b===Es?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:u[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,k.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let L=n.properties.get(M);L.light=k}return M}function v(_,S,k,b,M){if(_.visible===!1)return;if(_.layers.test(S.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&M===Es)&&(!_.frustumCulled||i.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,_.matrixWorld);let K=t.update(_),N=_.material;if(Array.isArray(N)){let q=K.groups;for(let F=0,T=q.length;F<T;F++){let A=q[F],U=N[A.materialIndex];if(U&&U.visible){let O=y(_,U,b,M);_.onBeforeShadow(n,_,S,k,K,O,A),n.renderBufferDirect(k,null,K,O,_,A),_.onAfterShadow(n,_,S,k,K,O,A)}}}else if(N.visible){let q=y(_,N,b,M);_.onBeforeShadow(n,_,S,k,K,q,null),n.renderBufferDirect(k,null,K,q,_,null),_.onAfterShadow(n,_,S,k,K,q,null)}}let L=_.children;for(let K=0,N=L.length;K<N;K++)v(L[K],S,k,b,M)}function E(_){_.target.removeEventListener("dispose",E);for(let k in c){let b=c[k],M=_.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var Fb={[cf]:hf,[uf]:pf,[ff]:mf,[No]:df,[hf]:cf,[pf]:uf,[mf]:ff,[df]:No};function zb(n,t){function e(){let it=!1,Nt=new Be,pt=null,Mt=new Be(0,0,0,0);return{setMask:function(Dt){pt!==Dt&&!it&&(n.colorMask(Dt,Dt,Dt,Dt),pt=Dt)},setLocked:function(Dt){it=Dt},setClear:function(Dt,Lt,ce,Fe,wn){wn===!0&&(Dt*=Fe,Lt*=Fe,ce*=Fe),Nt.set(Dt,Lt,ce,Fe),Mt.equals(Nt)===!1&&(n.clearColor(Dt,Lt,ce,Fe),Mt.copy(Nt))},reset:function(){it=!1,pt=null,Mt.set(-1,0,0,0)}}}function i(){let it=!1,Nt=!1,pt=null,Mt=null,Dt=null;return{setReversed:function(Lt){if(Nt!==Lt){let ce=t.get("EXT_clip_control");Nt?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT);let Fe=Dt;Dt=null,this.setClear(Fe)}Nt=Lt},getReversed:function(){return Nt},setTest:function(Lt){Lt?X(n.DEPTH_TEST):Z(n.DEPTH_TEST)},setMask:function(Lt){pt!==Lt&&!it&&(n.depthMask(Lt),pt=Lt)},setFunc:function(Lt){if(Nt&&(Lt=Fb[Lt]),Mt!==Lt){switch(Lt){case cf:n.depthFunc(n.NEVER);break;case hf:n.depthFunc(n.ALWAYS);break;case uf:n.depthFunc(n.LESS);break;case No:n.depthFunc(n.LEQUAL);break;case ff:n.depthFunc(n.EQUAL);break;case df:n.depthFunc(n.GEQUAL);break;case pf:n.depthFunc(n.GREATER);break;case mf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Mt=Lt}},setLocked:function(Lt){it=Lt},setClear:function(Lt){Dt!==Lt&&(Nt&&(Lt=1-Lt),n.clearDepth(Lt),Dt=Lt)},reset:function(){it=!1,pt=null,Mt=null,Dt=null,Nt=!1}}}function s(){let it=!1,Nt=null,pt=null,Mt=null,Dt=null,Lt=null,ce=null,Fe=null,wn=null;return{setTest:function(De){it||(De?X(n.STENCIL_TEST):Z(n.STENCIL_TEST))},setMask:function(De){Nt!==De&&!it&&(n.stencilMask(De),Nt=De)},setFunc:function(De,ei,dn){(pt!==De||Mt!==ei||Dt!==dn)&&(n.stencilFunc(De,ei,dn),pt=De,Mt=ei,Dt=dn)},setOp:function(De,ei,dn){(Lt!==De||ce!==ei||Fe!==dn)&&(n.stencilOp(De,ei,dn),Lt=De,ce=ei,Fe=dn)},setLocked:function(De){it=De},setClear:function(De){wn!==De&&(n.clearStencil(De),wn=De)},reset:function(){it=!1,Nt=null,pt=null,Mt=null,Dt=null,Lt=null,ce=null,Fe=null,wn=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,m=[],g=null,x=!1,p=null,d=null,w=null,y=null,v=null,E=null,_=null,S=new _t(0,0,0),k=0,b=!1,M=null,D=null,L=null,K=null,N=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,T=0,A=n.getParameter(n.VERSION);A.indexOf("WebGL")!==-1?(T=parseFloat(/^WebGL (\d)/.exec(A)[1]),F=T>=1):A.indexOf("OpenGL ES")!==-1&&(T=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),F=T>=2);let U=null,O={},H=n.getParameter(n.SCISSOR_BOX),z=n.getParameter(n.VIEWPORT),Y=new Be().fromArray(H),W=new Be().fromArray(z);function I(it,Nt,pt,Mt){let Dt=new Uint8Array(4),Lt=n.createTexture();n.bindTexture(it,Lt),n.texParameteri(it,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(it,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ce=0;ce<pt;ce++)it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?n.texImage3D(Nt,0,n.RGBA,1,1,Mt,0,n.RGBA,n.UNSIGNED_BYTE,Dt):n.texImage2D(Nt+ce,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Dt);return Lt}let V={};V[n.TEXTURE_2D]=I(n.TEXTURE_2D,n.TEXTURE_2D,1),V[n.TEXTURE_CUBE_MAP]=I(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[n.TEXTURE_2D_ARRAY]=I(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),V[n.TEXTURE_3D]=I(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),X(n.DEPTH_TEST),o.setFunc(No),ct(!1),yt(qp),X(n.CULL_FACE),G(tr);function X(it){h[it]!==!0&&(n.enable(it),h[it]=!0)}function Z(it){h[it]!==!1&&(n.disable(it),h[it]=!1)}function lt(it,Nt){return u[it]!==Nt?(n.bindFramebuffer(it,Nt),u[it]=Nt,it===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Nt),it===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Nt),!0):!1}function wt(it,Nt){let pt=m,Mt=!1;if(it){pt=f.get(Nt),pt===void 0&&(pt=[],f.set(Nt,pt));let Dt=it.textures;if(pt.length!==Dt.length||pt[0]!==n.COLOR_ATTACHMENT0){for(let Lt=0,ce=Dt.length;Lt<ce;Lt++)pt[Lt]=n.COLOR_ATTACHMENT0+Lt;pt.length=Dt.length,Mt=!0}}else pt[0]!==n.BACK&&(pt[0]=n.BACK,Mt=!0);Mt&&n.drawBuffers(pt)}function At(it){return g!==it?(n.useProgram(it),g=it,!0):!1}let Ct={[kr]:n.FUNC_ADD,[t2]:n.FUNC_SUBTRACT,[e2]:n.FUNC_REVERSE_SUBTRACT};Ct[n2]=n.MIN,Ct[i2]=n.MAX;let ht={[s2]:n.ZERO,[r2]:n.ONE,[o2]:n.SRC_COLOR,[af]:n.SRC_ALPHA,[f2]:n.SRC_ALPHA_SATURATE,[h2]:n.DST_COLOR,[l2]:n.DST_ALPHA,[a2]:n.ONE_MINUS_SRC_COLOR,[lf]:n.ONE_MINUS_SRC_ALPHA,[u2]:n.ONE_MINUS_DST_COLOR,[c2]:n.ONE_MINUS_DST_ALPHA,[d2]:n.CONSTANT_COLOR,[p2]:n.ONE_MINUS_CONSTANT_COLOR,[m2]:n.CONSTANT_ALPHA,[g2]:n.ONE_MINUS_CONSTANT_ALPHA};function G(it,Nt,pt,Mt,Dt,Lt,ce,Fe,wn,De){if(it===tr){x===!0&&(Z(n.BLEND),x=!1);return}if(x===!1&&(X(n.BLEND),x=!0),it!==$y){if(it!==p||De!==b){if((d!==kr||v!==kr)&&(n.blendEquation(n.FUNC_ADD),d=kr,v=kr),De)switch(it){case er:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case is:n.blendFunc(n.ONE,n.ONE);break;case Yp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xp:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",it);break}else switch(it){case er:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case is:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Yp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xp:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",it);break}w=null,y=null,E=null,_=null,S.set(0,0,0),k=0,p=it,b=De}return}Dt=Dt||Nt,Lt=Lt||pt,ce=ce||Mt,(Nt!==d||Dt!==v)&&(n.blendEquationSeparate(Ct[Nt],Ct[Dt]),d=Nt,v=Dt),(pt!==w||Mt!==y||Lt!==E||ce!==_)&&(n.blendFuncSeparate(ht[pt],ht[Mt],ht[Lt],ht[ce]),w=pt,y=Mt,E=Lt,_=ce),(Fe.equals(S)===!1||wn!==k)&&(n.blendColor(Fe.r,Fe.g,Fe.b,wn),S.copy(Fe),k=wn),p=it,b=!1}function Tt(it,Nt){it.side===Pn?Z(n.CULL_FACE):X(n.CULL_FACE);let pt=it.side===ri;Nt&&(pt=!pt),ct(pt),it.blending===er&&it.transparent===!1?G(tr):G(it.blending,it.blendEquation,it.blendSrc,it.blendDst,it.blendEquationAlpha,it.blendSrcAlpha,it.blendDstAlpha,it.blendColor,it.blendAlpha,it.premultipliedAlpha),o.setFunc(it.depthFunc),o.setTest(it.depthTest),o.setMask(it.depthWrite),r.setMask(it.colorWrite);let Mt=it.stencilWrite;a.setTest(Mt),Mt&&(a.setMask(it.stencilWriteMask),a.setFunc(it.stencilFunc,it.stencilRef,it.stencilFuncMask),a.setOp(it.stencilFail,it.stencilZFail,it.stencilZPass)),Ot(it.polygonOffset,it.polygonOffsetFactor,it.polygonOffsetUnits),it.alphaToCoverage===!0?X(n.SAMPLE_ALPHA_TO_COVERAGE):Z(n.SAMPLE_ALPHA_TO_COVERAGE)}function ct(it){M!==it&&(it?n.frontFace(n.CW):n.frontFace(n.CCW),M=it)}function yt(it){it!==Jy?(X(n.CULL_FACE),it!==D&&(it===qp?n.cullFace(n.BACK):it===Zy?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Z(n.CULL_FACE),D=it}function gt(it){it!==L&&(F&&n.lineWidth(it),L=it)}function Ot(it,Nt,pt){it?(X(n.POLYGON_OFFSET_FILL),(K!==Nt||N!==pt)&&(n.polygonOffset(Nt,pt),K=Nt,N=pt)):Z(n.POLYGON_OFFSET_FILL)}function xt(it){it?X(n.SCISSOR_TEST):Z(n.SCISSOR_TEST)}function B(it){it===void 0&&(it=n.TEXTURE0+q-1),U!==it&&(n.activeTexture(it),U=it)}function P(it,Nt,pt){pt===void 0&&(U===null?pt=n.TEXTURE0+q-1:pt=U);let Mt=O[pt];Mt===void 0&&(Mt={type:void 0,texture:void 0},O[pt]=Mt),(Mt.type!==it||Mt.texture!==Nt)&&(U!==pt&&(n.activeTexture(pt),U=pt),n.bindTexture(it,Nt||V[it]),Mt.type=it,Mt.texture=Nt)}function nt(){let it=O[U];it!==void 0&&it.type!==void 0&&(n.bindTexture(it.type,null),it.type=void 0,it.texture=void 0)}function dt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function bt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function J(){try{n.texSubImage2D.apply(n,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function ot(){try{n.texSubImage3D.apply(n,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function mt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function vt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function qt(){try{n.texStorage2D.apply(n,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function Et(){try{n.texStorage3D.apply(n,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function Ut(){try{n.texImage2D.apply(n,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function Yt(){try{n.texImage3D.apply(n,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function $t(it){Y.equals(it)===!1&&(n.scissor(it.x,it.y,it.z,it.w),Y.copy(it))}function Ft(it){W.equals(it)===!1&&(n.viewport(it.x,it.y,it.z,it.w),W.copy(it))}function ye(it,Nt){let pt=c.get(Nt);pt===void 0&&(pt=new WeakMap,c.set(Nt,pt));let Mt=pt.get(it);Mt===void 0&&(Mt=n.getUniformBlockIndex(Nt,it.name),pt.set(it,Mt))}function ae(it,Nt){let Mt=c.get(Nt).get(it);l.get(Nt)!==Mt&&(n.uniformBlockBinding(Nt,Mt,it.__bindingPointIndex),l.set(Nt,Mt))}function Ie(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},U=null,O={},u={},f=new WeakMap,m=[],g=null,x=!1,p=null,d=null,w=null,y=null,v=null,E=null,_=null,S=new _t(0,0,0),k=0,b=!1,M=null,D=null,L=null,K=null,N=null,Y.set(0,0,n.canvas.width,n.canvas.height),W.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:X,disable:Z,bindFramebuffer:lt,drawBuffers:wt,useProgram:At,setBlending:G,setMaterial:Tt,setFlipSided:ct,setCullFace:yt,setLineWidth:gt,setPolygonOffset:Ot,setScissorTest:xt,activeTexture:B,bindTexture:P,unbindTexture:nt,compressedTexImage2D:dt,compressedTexImage3D:bt,texImage2D:Ut,texImage3D:Yt,updateUBOMapping:ye,uniformBlockBinding:ae,texStorage2D:qt,texStorage3D:Et,texSubImage2D:J,texSubImage3D:ot,compressedTexSubImage2D:mt,compressedTexSubImage3D:vt,scissor:$t,viewport:Ft,reset:Ie}}function Wm(n,t,e,i){let s=Hb(i);switch(e){case ug:return n*t;case dg:return n*t;case pg:return n*t*2;case I0:return n*t/s.components*s.byteLength;case k0:return n*t/s.components*s.byteLength;case mg:return n*t*2/s.components*s.byteLength;case P0:return n*t*2/s.components*s.byteLength;case fg:return n*t*3/s.components*s.byteLength;case xi:return n*t*4/s.components*s.byteLength;case D0:return n*t*4/s.components*s.byteLength;case Sc:case Tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Rc:case Cc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wf:case bf:return Math.max(n,16)*Math.max(t,8)/4;case vf:case Mf:return Math.max(n,8)*Math.max(t,8)/2;case _f:case Ef:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Sf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Tf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Rf:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Cf:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case If:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case kf:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Pf:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Df:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Lf:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Uf:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Nf:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Bf:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Of:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ff:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case zf:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ic:case Hf:case Vf:return Math.ceil(n/4)*Math.ceil(t/4)*16;case gg:case Gf:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Wf:case qf:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hb(n){switch(n){case Rs:case lg:return{byteLength:1,components:1};case Va:case cg:case Ls:return{byteLength:2,components:1};case R0:case C0:return{byteLength:2,components:4};case Nr:case T0:case es:return{byteLength:4,components:1};case hg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Vb(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new jt,h=new WeakMap,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(B,P){return m?new OffscreenCanvas(B,P):Dc("canvas")}function x(B,P,nt){let dt=1,bt=xt(B);if((bt.width>nt||bt.height>nt)&&(dt=nt/Math.max(bt.width,bt.height)),dt<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let J=Math.floor(dt*bt.width),ot=Math.floor(dt*bt.height);u===void 0&&(u=g(J,ot));let mt=P?g(J,ot):u;return mt.width=J,mt.height=ot,mt.getContext("2d").drawImage(B,0,0,J,ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+bt.width+"x"+bt.height+") to ("+J+"x"+ot+")."),mt}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+bt.width+"x"+bt.height+")."),B;return B}function p(B){return B.generateMipmaps}function d(B){n.generateMipmap(B)}function w(B){return B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?n.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(B,P,nt,dt,bt=!1){if(B!==null){if(n[B]!==void 0)return n[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let J=P;if(P===n.RED&&(nt===n.FLOAT&&(J=n.R32F),nt===n.HALF_FLOAT&&(J=n.R16F),nt===n.UNSIGNED_BYTE&&(J=n.R8)),P===n.RED_INTEGER&&(nt===n.UNSIGNED_BYTE&&(J=n.R8UI),nt===n.UNSIGNED_SHORT&&(J=n.R16UI),nt===n.UNSIGNED_INT&&(J=n.R32UI),nt===n.BYTE&&(J=n.R8I),nt===n.SHORT&&(J=n.R16I),nt===n.INT&&(J=n.R32I)),P===n.RG&&(nt===n.FLOAT&&(J=n.RG32F),nt===n.HALF_FLOAT&&(J=n.RG16F),nt===n.UNSIGNED_BYTE&&(J=n.RG8)),P===n.RG_INTEGER&&(nt===n.UNSIGNED_BYTE&&(J=n.RG8UI),nt===n.UNSIGNED_SHORT&&(J=n.RG16UI),nt===n.UNSIGNED_INT&&(J=n.RG32UI),nt===n.BYTE&&(J=n.RG8I),nt===n.SHORT&&(J=n.RG16I),nt===n.INT&&(J=n.RG32I)),P===n.RGB_INTEGER&&(nt===n.UNSIGNED_BYTE&&(J=n.RGB8UI),nt===n.UNSIGNED_SHORT&&(J=n.RGB16UI),nt===n.UNSIGNED_INT&&(J=n.RGB32UI),nt===n.BYTE&&(J=n.RGB8I),nt===n.SHORT&&(J=n.RGB16I),nt===n.INT&&(J=n.RGB32I)),P===n.RGBA_INTEGER&&(nt===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),nt===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),nt===n.UNSIGNED_INT&&(J=n.RGBA32UI),nt===n.BYTE&&(J=n.RGBA8I),nt===n.SHORT&&(J=n.RGBA16I),nt===n.INT&&(J=n.RGBA32I)),P===n.RGB&&nt===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),P===n.RGBA){let ot=bt?jc:Te.getTransfer(dt);nt===n.FLOAT&&(J=n.RGBA32F),nt===n.HALF_FLOAT&&(J=n.RGBA16F),nt===n.UNSIGNED_BYTE&&(J=ot===ze?n.SRGB8_ALPHA8:n.RGBA8),nt===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),nt===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function v(B,P){let nt;return B?P===null||P===Nr||P===Fo?nt=n.DEPTH24_STENCIL8:P===es?nt=n.DEPTH32F_STENCIL8:P===Va&&(nt=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Nr||P===Fo?nt=n.DEPTH_COMPONENT24:P===es?nt=n.DEPTH_COMPONENT32F:P===Va&&(nt=n.DEPTH_COMPONENT16),nt}function E(B,P){return p(B)===!0||B.isFramebufferTexture&&B.minFilter!==Ve&&B.minFilter!==gi?Math.log2(Math.max(P.width,P.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?P.mipmaps.length:1}function _(B){let P=B.target;P.removeEventListener("dispose",_),k(P),P.isVideoTexture&&h.delete(P)}function S(B){let P=B.target;P.removeEventListener("dispose",S),M(P)}function k(B){let P=i.get(B);if(P.__webglInit===void 0)return;let nt=B.source,dt=f.get(nt);if(dt){let bt=dt[P.__cacheKey];bt.usedTimes--,bt.usedTimes===0&&b(B),Object.keys(dt).length===0&&f.delete(nt)}i.remove(B)}function b(B){let P=i.get(B);n.deleteTexture(P.__webglTexture);let nt=B.source,dt=f.get(nt);delete dt[P.__cacheKey],o.memory.textures--}function M(B){let P=i.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),i.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(P.__webglFramebuffer[dt]))for(let bt=0;bt<P.__webglFramebuffer[dt].length;bt++)n.deleteFramebuffer(P.__webglFramebuffer[dt][bt]);else n.deleteFramebuffer(P.__webglFramebuffer[dt]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[dt])}else{if(Array.isArray(P.__webglFramebuffer))for(let dt=0;dt<P.__webglFramebuffer.length;dt++)n.deleteFramebuffer(P.__webglFramebuffer[dt]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let dt=0;dt<P.__webglColorRenderbuffer.length;dt++)P.__webglColorRenderbuffer[dt]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[dt]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let nt=B.textures;for(let dt=0,bt=nt.length;dt<bt;dt++){let J=i.get(nt[dt]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),o.memory.textures--),i.remove(nt[dt])}i.remove(B)}let D=0;function L(){D=0}function K(){let B=D;return B>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+s.maxTextures),D+=1,B}function N(B){let P=[];return P.push(B.wrapS),P.push(B.wrapT),P.push(B.wrapR||0),P.push(B.magFilter),P.push(B.minFilter),P.push(B.anisotropy),P.push(B.internalFormat),P.push(B.format),P.push(B.type),P.push(B.generateMipmaps),P.push(B.premultiplyAlpha),P.push(B.flipY),P.push(B.unpackAlignment),P.push(B.colorSpace),P.join()}function q(B,P){let nt=i.get(B);if(B.isVideoTexture&&gt(B),B.isRenderTargetTexture===!1&&B.version>0&&nt.__version!==B.version){let dt=B.image;if(dt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(nt,B,P);return}}e.bindTexture(n.TEXTURE_2D,nt.__webglTexture,n.TEXTURE0+P)}function F(B,P){let nt=i.get(B);if(B.version>0&&nt.__version!==B.version){W(nt,B,P);return}e.bindTexture(n.TEXTURE_2D_ARRAY,nt.__webglTexture,n.TEXTURE0+P)}function T(B,P){let nt=i.get(B);if(B.version>0&&nt.__version!==B.version){W(nt,B,P);return}e.bindTexture(n.TEXTURE_3D,nt.__webglTexture,n.TEXTURE0+P)}function A(B,P){let nt=i.get(B);if(B.version>0&&nt.__version!==B.version){I(nt,B,P);return}e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture,n.TEXTURE0+P)}let U={[yf]:n.REPEAT,[Lr]:n.CLAMP_TO_EDGE,[Af]:n.MIRRORED_REPEAT},O={[Ve]:n.NEAREST,[S2]:n.NEAREST_MIPMAP_NEAREST,[$l]:n.NEAREST_MIPMAP_LINEAR,[gi]:n.LINEAR,[Cu]:n.LINEAR_MIPMAP_NEAREST,[Ur]:n.LINEAR_MIPMAP_LINEAR},H={[I2]:n.NEVER,[N2]:n.ALWAYS,[k2]:n.LESS,[yg]:n.LEQUAL,[P2]:n.EQUAL,[U2]:n.GEQUAL,[D2]:n.GREATER,[L2]:n.NOTEQUAL};function z(B,P){if(P.type===es&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===gi||P.magFilter===Cu||P.magFilter===$l||P.magFilter===Ur||P.minFilter===gi||P.minFilter===Cu||P.minFilter===$l||P.minFilter===Ur)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(B,n.TEXTURE_WRAP_S,U[P.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,U[P.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,U[P.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,O[P.magFilter]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,O[P.minFilter]),P.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,H[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Ve||P.minFilter!==$l&&P.minFilter!==Ur||P.type===es&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(B,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function Y(B,P){let nt=!1;B.__webglInit===void 0&&(B.__webglInit=!0,P.addEventListener("dispose",_));let dt=P.source,bt=f.get(dt);bt===void 0&&(bt={},f.set(dt,bt));let J=N(P);if(J!==B.__cacheKey){bt[J]===void 0&&(bt[J]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,nt=!0),bt[J].usedTimes++;let ot=bt[B.__cacheKey];ot!==void 0&&(bt[B.__cacheKey].usedTimes--,ot.usedTimes===0&&b(P)),B.__cacheKey=J,B.__webglTexture=bt[J].texture}return nt}function W(B,P,nt){let dt=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(dt=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(dt=n.TEXTURE_3D);let bt=Y(B,P),J=P.source;e.bindTexture(dt,B.__webglTexture,n.TEXTURE0+nt);let ot=i.get(J);if(J.version!==ot.__version||bt===!0){e.activeTexture(n.TEXTURE0+nt);let mt=Te.getPrimaries(Te.workingColorSpace),vt=P.colorSpace===$s?null:Te.getPrimaries(P.colorSpace),qt=P.colorSpace===$s||mt===vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let Et=x(P.image,!1,s.maxTextureSize);Et=Ot(P,Et);let Ut=r.convert(P.format,P.colorSpace),Yt=r.convert(P.type),$t=y(P.internalFormat,Ut,Yt,P.colorSpace,P.isVideoTexture);z(dt,P);let Ft,ye=P.mipmaps,ae=P.isVideoTexture!==!0,Ie=ot.__version===void 0||bt===!0,it=J.dataReady,Nt=E(P,Et);if(P.isDepthTexture)$t=v(P.format===zo,P.type),Ie&&(ae?e.texStorage2D(n.TEXTURE_2D,1,$t,Et.width,Et.height):e.texImage2D(n.TEXTURE_2D,0,$t,Et.width,Et.height,0,Ut,Yt,null));else if(P.isDataTexture)if(ye.length>0){ae&&Ie&&e.texStorage2D(n.TEXTURE_2D,Nt,$t,ye[0].width,ye[0].height);for(let pt=0,Mt=ye.length;pt<Mt;pt++)Ft=ye[pt],ae?it&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,Ft.width,Ft.height,Ut,Yt,Ft.data):e.texImage2D(n.TEXTURE_2D,pt,$t,Ft.width,Ft.height,0,Ut,Yt,Ft.data);P.generateMipmaps=!1}else ae?(Ie&&e.texStorage2D(n.TEXTURE_2D,Nt,$t,Et.width,Et.height),it&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Et.width,Et.height,Ut,Yt,Et.data)):e.texImage2D(n.TEXTURE_2D,0,$t,Et.width,Et.height,0,Ut,Yt,Et.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){ae&&Ie&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Nt,$t,ye[0].width,ye[0].height,Et.depth);for(let pt=0,Mt=ye.length;pt<Mt;pt++)if(Ft=ye[pt],P.format!==xi)if(Ut!==null)if(ae){if(it)if(P.layerUpdates.size>0){let Dt=Wm(Ft.width,Ft.height,P.format,P.type);for(let Lt of P.layerUpdates){let ce=Ft.data.subarray(Lt*Dt/Ft.data.BYTES_PER_ELEMENT,(Lt+1)*Dt/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,Lt,Ft.width,Ft.height,1,Ut,ce)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,Ft.width,Ft.height,Et.depth,Ut,Ft.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pt,$t,Ft.width,Ft.height,Et.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?it&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,Ft.width,Ft.height,Et.depth,Ut,Yt,Ft.data):e.texImage3D(n.TEXTURE_2D_ARRAY,pt,$t,Ft.width,Ft.height,Et.depth,0,Ut,Yt,Ft.data)}else{ae&&Ie&&e.texStorage2D(n.TEXTURE_2D,Nt,$t,ye[0].width,ye[0].height);for(let pt=0,Mt=ye.length;pt<Mt;pt++)Ft=ye[pt],P.format!==xi?Ut!==null?ae?it&&e.compressedTexSubImage2D(n.TEXTURE_2D,pt,0,0,Ft.width,Ft.height,Ut,Ft.data):e.compressedTexImage2D(n.TEXTURE_2D,pt,$t,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?it&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,Ft.width,Ft.height,Ut,Yt,Ft.data):e.texImage2D(n.TEXTURE_2D,pt,$t,Ft.width,Ft.height,0,Ut,Yt,Ft.data)}else if(P.isDataArrayTexture)if(ae){if(Ie&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Nt,$t,Et.width,Et.height,Et.depth),it)if(P.layerUpdates.size>0){let pt=Wm(Et.width,Et.height,P.format,P.type);for(let Mt of P.layerUpdates){let Dt=Et.data.subarray(Mt*pt/Et.data.BYTES_PER_ELEMENT,(Mt+1)*pt/Et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Mt,Et.width,Et.height,1,Ut,Yt,Dt)}P.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,Ut,Yt,Et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,$t,Et.width,Et.height,Et.depth,0,Ut,Yt,Et.data);else if(P.isData3DTexture)ae?(Ie&&e.texStorage3D(n.TEXTURE_3D,Nt,$t,Et.width,Et.height,Et.depth),it&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,Ut,Yt,Et.data)):e.texImage3D(n.TEXTURE_3D,0,$t,Et.width,Et.height,Et.depth,0,Ut,Yt,Et.data);else if(P.isFramebufferTexture){if(Ie)if(ae)e.texStorage2D(n.TEXTURE_2D,Nt,$t,Et.width,Et.height);else{let pt=Et.width,Mt=Et.height;for(let Dt=0;Dt<Nt;Dt++)e.texImage2D(n.TEXTURE_2D,Dt,$t,pt,Mt,0,Ut,Yt,null),pt>>=1,Mt>>=1}}else if(ye.length>0){if(ae&&Ie){let pt=xt(ye[0]);e.texStorage2D(n.TEXTURE_2D,Nt,$t,pt.width,pt.height)}for(let pt=0,Mt=ye.length;pt<Mt;pt++)Ft=ye[pt],ae?it&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,Ut,Yt,Ft):e.texImage2D(n.TEXTURE_2D,pt,$t,Ut,Yt,Ft);P.generateMipmaps=!1}else if(ae){if(Ie){let pt=xt(Et);e.texStorage2D(n.TEXTURE_2D,Nt,$t,pt.width,pt.height)}it&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ut,Yt,Et)}else e.texImage2D(n.TEXTURE_2D,0,$t,Ut,Yt,Et);p(P)&&d(dt),ot.__version=J.version,P.onUpdate&&P.onUpdate(P)}B.__version=P.version}function I(B,P,nt){if(P.image.length!==6)return;let dt=Y(B,P),bt=P.source;e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+nt);let J=i.get(bt);if(bt.version!==J.__version||dt===!0){e.activeTexture(n.TEXTURE0+nt);let ot=Te.getPrimaries(Te.workingColorSpace),mt=P.colorSpace===$s?null:Te.getPrimaries(P.colorSpace),vt=P.colorSpace===$s||ot===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let qt=P.isCompressedTexture||P.image[0].isCompressedTexture,Et=P.image[0]&&P.image[0].isDataTexture,Ut=[];for(let Mt=0;Mt<6;Mt++)!qt&&!Et?Ut[Mt]=x(P.image[Mt],!0,s.maxCubemapSize):Ut[Mt]=Et?P.image[Mt].image:P.image[Mt],Ut[Mt]=Ot(P,Ut[Mt]);let Yt=Ut[0],$t=r.convert(P.format,P.colorSpace),Ft=r.convert(P.type),ye=y(P.internalFormat,$t,Ft,P.colorSpace),ae=P.isVideoTexture!==!0,Ie=J.__version===void 0||dt===!0,it=bt.dataReady,Nt=E(P,Yt);z(n.TEXTURE_CUBE_MAP,P);let pt;if(qt){ae&&Ie&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,ye,Yt.width,Yt.height);for(let Mt=0;Mt<6;Mt++){pt=Ut[Mt].mipmaps;for(let Dt=0;Dt<pt.length;Dt++){let Lt=pt[Dt];P.format!==xi?$t!==null?ae?it&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Dt,0,0,Lt.width,Lt.height,$t,Lt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Dt,ye,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Dt,0,0,Lt.width,Lt.height,$t,Ft,Lt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Dt,ye,Lt.width,Lt.height,0,$t,Ft,Lt.data)}}}else{if(pt=P.mipmaps,ae&&Ie){pt.length>0&&Nt++;let Mt=xt(Ut[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,ye,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(Et){ae?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,Ut[Mt].width,Ut[Mt].height,$t,Ft,Ut[Mt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,ye,Ut[Mt].width,Ut[Mt].height,0,$t,Ft,Ut[Mt].data);for(let Dt=0;Dt<pt.length;Dt++){let ce=pt[Dt].image[Mt].image;ae?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Dt+1,0,0,ce.width,ce.height,$t,Ft,ce.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Dt+1,ye,ce.width,ce.height,0,$t,Ft,ce.data)}}else{ae?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,$t,Ft,Ut[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,ye,$t,Ft,Ut[Mt]);for(let Dt=0;Dt<pt.length;Dt++){let Lt=pt[Dt];ae?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Dt+1,0,0,$t,Ft,Lt.image[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Dt+1,ye,$t,Ft,Lt.image[Mt])}}}p(P)&&d(n.TEXTURE_CUBE_MAP),J.__version=bt.version,P.onUpdate&&P.onUpdate(P)}B.__version=P.version}function V(B,P,nt,dt,bt,J){let ot=r.convert(nt.format,nt.colorSpace),mt=r.convert(nt.type),vt=y(nt.internalFormat,ot,mt,nt.colorSpace),qt=i.get(P),Et=i.get(nt);if(Et.__renderTarget=P,!qt.__hasExternalTextures){let Ut=Math.max(1,P.width>>J),Yt=Math.max(1,P.height>>J);bt===n.TEXTURE_3D||bt===n.TEXTURE_2D_ARRAY?e.texImage3D(bt,J,vt,Ut,Yt,P.depth,0,ot,mt,null):e.texImage2D(bt,J,vt,Ut,Yt,0,ot,mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,B),yt(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,bt,Et.__webglTexture,0,ct(P)):(bt===n.TEXTURE_2D||bt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&bt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,dt,bt,Et.__webglTexture,J),e.bindFramebuffer(n.FRAMEBUFFER,null)}function X(B,P,nt){if(n.bindRenderbuffer(n.RENDERBUFFER,B),P.depthBuffer){let dt=P.depthTexture,bt=dt&&dt.isDepthTexture?dt.type:null,J=v(P.stencilBuffer,bt),ot=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=ct(P);yt(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt,J,P.width,P.height):nt?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,J,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,J,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,B)}else{let dt=P.textures;for(let bt=0;bt<dt.length;bt++){let J=dt[bt],ot=r.convert(J.format,J.colorSpace),mt=r.convert(J.type),vt=y(J.internalFormat,ot,mt,J.colorSpace),qt=ct(P);nt&&yt(P)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,qt,vt,P.width,P.height):yt(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qt,vt,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,vt,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Z(B,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,B),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let dt=i.get(P.depthTexture);dt.__renderTarget=P,(!dt.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),q(P.depthTexture,0);let bt=dt.__webglTexture,J=ct(P);if(P.depthTexture.format===Do)yt(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,bt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,bt,0);else if(P.depthTexture.format===zo)yt(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,bt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,bt,0);else throw new Error("Unknown depthTexture format")}function lt(B){let P=i.get(B),nt=B.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==B.depthTexture){let dt=B.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),dt){let bt=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,dt.removeEventListener("dispose",bt)};dt.addEventListener("dispose",bt),P.__depthDisposeCallback=bt}P.__boundDepthTexture=dt}if(B.depthTexture&&!P.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");Z(P.__webglFramebuffer,B)}else if(nt){P.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[dt]),P.__webglDepthbuffer[dt]===void 0)P.__webglDepthbuffer[dt]=n.createRenderbuffer(),X(P.__webglDepthbuffer[dt],B,!1);else{let bt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=P.__webglDepthbuffer[dt];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,J)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),X(P.__webglDepthbuffer,B,!1);else{let dt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,bt),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,bt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function wt(B,P,nt){let dt=i.get(B);P!==void 0&&V(dt.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),nt!==void 0&&lt(B)}function At(B){let P=B.texture,nt=i.get(B),dt=i.get(P);B.addEventListener("dispose",S);let bt=B.textures,J=B.isWebGLCubeRenderTarget===!0,ot=bt.length>1;if(ot||(dt.__webglTexture===void 0&&(dt.__webglTexture=n.createTexture()),dt.__version=P.version,o.memory.textures++),J){nt.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(P.mipmaps&&P.mipmaps.length>0){nt.__webglFramebuffer[mt]=[];for(let vt=0;vt<P.mipmaps.length;vt++)nt.__webglFramebuffer[mt][vt]=n.createFramebuffer()}else nt.__webglFramebuffer[mt]=n.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){nt.__webglFramebuffer=[];for(let mt=0;mt<P.mipmaps.length;mt++)nt.__webglFramebuffer[mt]=n.createFramebuffer()}else nt.__webglFramebuffer=n.createFramebuffer();if(ot)for(let mt=0,vt=bt.length;mt<vt;mt++){let qt=i.get(bt[mt]);qt.__webglTexture===void 0&&(qt.__webglTexture=n.createTexture(),o.memory.textures++)}if(B.samples>0&&yt(B)===!1){nt.__webglMultisampledFramebuffer=n.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let mt=0;mt<bt.length;mt++){let vt=bt[mt];nt.__webglColorRenderbuffer[mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,nt.__webglColorRenderbuffer[mt]);let qt=r.convert(vt.format,vt.colorSpace),Et=r.convert(vt.type),Ut=y(vt.internalFormat,qt,Et,vt.colorSpace,B.isXRRenderTarget===!0),Yt=ct(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt,Ut,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,nt.__webglColorRenderbuffer[mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(nt.__webglDepthRenderbuffer=n.createRenderbuffer(),X(nt.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){e.bindTexture(n.TEXTURE_CUBE_MAP,dt.__webglTexture),z(n.TEXTURE_CUBE_MAP,P);for(let mt=0;mt<6;mt++)if(P.mipmaps&&P.mipmaps.length>0)for(let vt=0;vt<P.mipmaps.length;vt++)V(nt.__webglFramebuffer[mt][vt],B,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,vt);else V(nt.__webglFramebuffer[mt],B,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);p(P)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ot){for(let mt=0,vt=bt.length;mt<vt;mt++){let qt=bt[mt],Et=i.get(qt);e.bindTexture(n.TEXTURE_2D,Et.__webglTexture),z(n.TEXTURE_2D,qt),V(nt.__webglFramebuffer,B,qt,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,0),p(qt)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let mt=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(mt=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,dt.__webglTexture),z(mt,P),P.mipmaps&&P.mipmaps.length>0)for(let vt=0;vt<P.mipmaps.length;vt++)V(nt.__webglFramebuffer[vt],B,P,n.COLOR_ATTACHMENT0,mt,vt);else V(nt.__webglFramebuffer,B,P,n.COLOR_ATTACHMENT0,mt,0);p(P)&&d(mt),e.unbindTexture()}B.depthBuffer&&lt(B)}function Ct(B){let P=B.textures;for(let nt=0,dt=P.length;nt<dt;nt++){let bt=P[nt];if(p(bt)){let J=w(B),ot=i.get(bt).__webglTexture;e.bindTexture(J,ot),d(J),e.unbindTexture()}}}let ht=[],G=[];function Tt(B){if(B.samples>0){if(yt(B)===!1){let P=B.textures,nt=B.width,dt=B.height,bt=n.COLOR_BUFFER_BIT,J=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=i.get(B),mt=P.length>1;if(mt)for(let vt=0;vt<P.length;vt++)e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let vt=0;vt<P.length;vt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(bt|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(bt|=n.STENCIL_BUFFER_BIT)),mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ot.__webglColorRenderbuffer[vt]);let qt=i.get(P[vt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,qt,0)}n.blitFramebuffer(0,0,nt,dt,0,0,nt,dt,bt,n.NEAREST),l===!0&&(ht.length=0,G.length=0,ht.push(n.COLOR_ATTACHMENT0+vt),B.depthBuffer&&B.resolveDepthBuffer===!1&&(ht.push(J),G.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,G)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ht))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),mt)for(let vt=0;vt<P.length;vt++){e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,ot.__webglColorRenderbuffer[vt]);let qt=i.get(P[vt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,qt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&l){let P=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function ct(B){return Math.min(s.maxSamples,B.samples)}function yt(B){let P=i.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function gt(B){let P=o.render.frame;h.get(B)!==P&&(h.set(B,P),B.update())}function Ot(B,P){let nt=B.colorSpace,dt=B.format,bt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||nt!==Qo&&nt!==$s&&(Te.getTransfer(nt)===ze?(dt!==xi||bt!==Rs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),P}function xt(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=K,this.resetTextureUnits=L,this.setTexture2D=q,this.setTexture2DArray=F,this.setTexture3D=T,this.setTextureCube=A,this.rebindTextures=wt,this.setupRenderTarget=At,this.updateRenderTargetMipmap=Ct,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=V,this.useMultisampledRTT=yt}function Gb(n,t){function e(i,s=$s){let r,o=Te.getTransfer(s);if(i===Rs)return n.UNSIGNED_BYTE;if(i===R0)return n.UNSIGNED_SHORT_4_4_4_4;if(i===C0)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hg)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===lg)return n.BYTE;if(i===cg)return n.SHORT;if(i===Va)return n.UNSIGNED_SHORT;if(i===T0)return n.INT;if(i===Nr)return n.UNSIGNED_INT;if(i===es)return n.FLOAT;if(i===Ls)return n.HALF_FLOAT;if(i===ug)return n.ALPHA;if(i===fg)return n.RGB;if(i===xi)return n.RGBA;if(i===dg)return n.LUMINANCE;if(i===pg)return n.LUMINANCE_ALPHA;if(i===Do)return n.DEPTH_COMPONENT;if(i===zo)return n.DEPTH_STENCIL;if(i===I0)return n.RED;if(i===k0)return n.RED_INTEGER;if(i===mg)return n.RG;if(i===P0)return n.RG_INTEGER;if(i===D0)return n.RGBA_INTEGER;if(i===Sc||i===Tc||i===Rc||i===Cc)if(o===ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Sc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Rc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Cc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Sc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Tc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Rc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Cc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vf||i===wf||i===Mf||i===bf)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===vf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Mf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_f||i===Ef||i===Sf)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===_f||i===Ef)return o===ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Sf)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Tf||i===Rf||i===Cf||i===If||i===kf||i===Pf||i===Df||i===Lf||i===Uf||i===Nf||i===Bf||i===Of||i===Ff||i===zf)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Tf)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rf)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Cf)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===If)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kf)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pf)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Df)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Lf)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Uf)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nf)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bf)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Of)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ff)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zf)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ic||i===Hf||i===Vf)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ic)return o===ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gg||i===Gf||i===Wf||i===qf)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ic)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Gf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wf)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var o0=class extends si{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},le=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wb={type:"move"},Ha=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),d=this._getHandJoint(c,x);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wb)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new le;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},qb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yb=`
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

}`,a0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new _n,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new oi({vertexShader:qb,fragmentShader:Yb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Oe(new Qn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},l0=class extends nr{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,m=null,g=null,x=new a0,p=e.getContextAttributes(),d=null,w=null,y=[],v=[],E=new jt,_=null,S=new si;S.viewport=new Be;let k=new si;k.viewport=new Be;let b=[S,k],M=new o0,D=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let I=y[W];return I===void 0&&(I=new Ha,y[W]=I),I.getTargetRaySpace()},this.getControllerGrip=function(W){let I=y[W];return I===void 0&&(I=new Ha,y[W]=I),I.getGripSpace()},this.getHand=function(W){let I=y[W];return I===void 0&&(I=new Ha,y[W]=I),I.getHandSpace()};function K(W){let I=v.indexOf(W.inputSource);if(I===-1)return;let V=y[I];V!==void 0&&(V.update(W.inputSource,W.frame,c||o),V.dispatchEvent({type:W.type,data:W.inputSource}))}function N(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",q);for(let W=0;W<y.length;W++){let I=v[W];I!==null&&(v[W]=null,y[W].disconnect(I))}D=null,L=null,x.reset(),t.setRenderTarget(d),m=null,f=null,u=null,s=null,w=null,Y.stop(),i.isPresenting=!1,t.setPixelRatio(_),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",N),s.addEventListener("inputsourceschange",q),p.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0){let I={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,I),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new Dn(m.framebufferWidth,m.framebufferHeight,{format:xi,type:Rs,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let I=null,V=null,X=null;p.depth&&(X=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,I=p.stencil?zo:Do,V=p.stencil?Fo:Nr);let Z={colorFormat:e.RGBA8,depthFormat:X,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Z),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new Dn(f.textureWidth,f.textureHeight,{format:xi,type:Rs,depthTexture:new Go(f.textureWidth,f.textureHeight,V,void 0,void 0,void 0,void 0,void 0,void 0,I),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Y.setContext(s),Y.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function q(W){for(let I=0;I<W.removed.length;I++){let V=W.removed[I],X=v.indexOf(V);X>=0&&(v[X]=null,y[X].disconnect(V))}for(let I=0;I<W.added.length;I++){let V=W.added[I],X=v.indexOf(V);if(X===-1){for(let lt=0;lt<y.length;lt++)if(lt>=v.length){v.push(V),X=lt;break}else if(v[lt]===null){v[lt]=V,X=lt;break}if(X===-1)break}let Z=y[X];Z&&Z.connect(V)}}let F=new $,T=new $;function A(W,I,V){F.setFromMatrixPosition(I.matrixWorld),T.setFromMatrixPosition(V.matrixWorld);let X=F.distanceTo(T),Z=I.projectionMatrix.elements,lt=V.projectionMatrix.elements,wt=Z[14]/(Z[10]-1),At=Z[14]/(Z[10]+1),Ct=(Z[9]+1)/Z[5],ht=(Z[9]-1)/Z[5],G=(Z[8]-1)/Z[0],Tt=(lt[8]+1)/lt[0],ct=wt*G,yt=wt*Tt,gt=X/(-G+Tt),Ot=gt*-G;if(I.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Ot),W.translateZ(gt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Z[10]===-1)W.projectionMatrix.copy(I.projectionMatrix),W.projectionMatrixInverse.copy(I.projectionMatrixInverse);else{let xt=wt+gt,B=At+gt,P=ct-Ot,nt=yt+(X-Ot),dt=Ct*At/B*xt,bt=ht*At/B*xt;W.projectionMatrix.makePerspective(P,nt,dt,bt,xt,B),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function U(W,I){I===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(I.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let I=W.near,V=W.far;x.texture!==null&&(x.depthNear>0&&(I=x.depthNear),x.depthFar>0&&(V=x.depthFar)),M.near=k.near=S.near=I,M.far=k.far=S.far=V,(D!==M.near||L!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),D=M.near,L=M.far),S.layers.mask=W.layers.mask|2,k.layers.mask=W.layers.mask|4,M.layers.mask=S.layers.mask|k.layers.mask;let X=W.parent,Z=M.cameras;U(M,X);for(let lt=0;lt<Z.length;lt++)U(Z[lt],X);Z.length===2?A(M,S,k):M.projectionMatrix.copy(S.projectionMatrix),O(W,M,X)};function O(W,I,V){V===null?W.matrix.copy(I.matrixWorld):(W.matrix.copy(V.matrixWorld),W.matrix.invert(),W.matrix.multiply(I.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(I.projectionMatrix),W.projectionMatrixInverse.copy(I.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ga*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(W){l=W,f!==null&&(f.fixedFoveation=W),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=W)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let H=null;function z(W,I){if(h=I.getViewerPose(c||o),g=I,h!==null){let V=h.views;m!==null&&(t.setRenderTargetFramebuffer(w,m.framebuffer),t.setRenderTarget(w));let X=!1;V.length!==M.cameras.length&&(M.cameras.length=0,X=!0);for(let lt=0;lt<V.length;lt++){let wt=V[lt],At=null;if(m!==null)At=m.getViewport(wt);else{let ht=u.getViewSubImage(f,wt);At=ht.viewport,lt===0&&(t.setRenderTargetTextures(w,ht.colorTexture,f.ignoreDepthValues?void 0:ht.depthStencilTexture),t.setRenderTarget(w))}let Ct=b[lt];Ct===void 0&&(Ct=new si,Ct.layers.enable(lt),Ct.viewport=new Be,b[lt]=Ct),Ct.matrix.fromArray(wt.transform.matrix),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.projectionMatrix.fromArray(wt.projectionMatrix),Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert(),Ct.viewport.set(At.x,At.y,At.width,At.height),lt===0&&(M.matrix.copy(Ct.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),X===!0&&M.cameras.push(Ct)}let Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")){let lt=u.getDepthInformation(V[0]);lt&&lt.isValid&&lt.texture&&x.init(t,lt,s.renderState)}}for(let V=0;V<y.length;V++){let X=v[V],Z=y[V];X!==null&&Z!==void 0&&Z.update(X,I,c||o)}H&&H(W,I),I.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:I}),g=null}let Y=new Mg;Y.setAnimationLoop(z),this.setAnimationLoop=function(W){H=W},this.dispose=function(){}}},Cr=new ks,Xb=new Re;function Kb(n,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,wg(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,w,y,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),u(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,v)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),x(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?l(p,d,w,y):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===ri&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===ri&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let w=t.get(d),y=w.envMap,v=w.envMapRotation;y&&(p.envMap.value=y,Cr.copy(v),Cr.x*=-1,Cr.y*=-1,Cr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Cr.y*=-1,Cr.z*=-1),p.envMapRotation.value.setFromMatrix4(Xb.makeRotationFromEuler(Cr)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,w,y){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*w,p.scale.value=y*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function u(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,w){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ri&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function x(p,d){let w=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Qb(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,y){let v=y.program;i.uniformBlockBinding(w,v)}function c(w,y){let v=s[w.id];v===void 0&&(g(w),v=h(w),s[w.id]=v,w.addEventListener("dispose",p));let E=y.program;i.updateUBOMapping(w,E);let _=t.render.frame;r[w.id]!==_&&(f(w),r[w.id]=_)}function h(w){let y=u();w.__bindingPointIndex=y;let v=n.createBuffer(),E=w.__size,_=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,E,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let y=s[w.id],v=w.uniforms,E=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let _=0,S=v.length;_<S;_++){let k=Array.isArray(v[_])?v[_]:[v[_]];for(let b=0,M=k.length;b<M;b++){let D=k[b];if(m(D,_,b,E)===!0){let L=D.__offset,K=Array.isArray(D.value)?D.value:[D.value],N=0;for(let q=0;q<K.length;q++){let F=K[q],T=x(F);typeof F=="number"||typeof F=="boolean"?(D.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,L+N,D.__data)):F.isMatrix3?(D.__data[0]=F.elements[0],D.__data[1]=F.elements[1],D.__data[2]=F.elements[2],D.__data[3]=0,D.__data[4]=F.elements[3],D.__data[5]=F.elements[4],D.__data[6]=F.elements[5],D.__data[7]=0,D.__data[8]=F.elements[6],D.__data[9]=F.elements[7],D.__data[10]=F.elements[8],D.__data[11]=0):(F.toArray(D.__data,N),N+=T.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(w,y,v,E){let _=w.value,S=y+"_"+v;if(E[S]===void 0)return typeof _=="number"||typeof _=="boolean"?E[S]=_:E[S]=_.clone(),!0;{let k=E[S];if(typeof _=="number"||typeof _=="boolean"){if(k!==_)return E[S]=_,!0}else if(k.equals(_)===!1)return k.copy(_),!0}return!1}function g(w){let y=w.uniforms,v=0,E=16;for(let S=0,k=y.length;S<k;S++){let b=Array.isArray(y[S])?y[S]:[y[S]];for(let M=0,D=b.length;M<D;M++){let L=b[M],K=Array.isArray(L.value)?L.value:[L.value];for(let N=0,q=K.length;N<q;N++){let F=K[N],T=x(F),A=v%E,U=A%T.boundary,O=A+U;v+=U,O!==0&&E-O<T.storage&&(v+=E-O),L.__data=new Float32Array(T.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=T.storage}}}let _=v%E;return _>0&&(v+=E-_),w.__size=v,w.__cache={},this}function x(w){let y={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(y.boundary=4,y.storage=4):w.isVector2?(y.boundary=8,y.storage=8):w.isVector3||w.isColor?(y.boundary=16,y.storage=12):w.isVector4?(y.boundary=16,y.storage=16):w.isMatrix3?(y.boundary=48,y.storage=48):w.isMatrix4?(y.boundary=64,y.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),y}function p(w){let y=w.target;y.removeEventListener("dispose",p);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let w in s)n.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Vc=class{constructor(t={}){let{canvas:e=$2(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),x=new Int32Array(4),p=null,d=null,w=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=kn,this.toneMapping=ns,this.toneMappingExposure=1;let v=this,E=!1,_=0,S=0,k=null,b=-1,M=null,D=new Be,L=new Be,K=null,N=new _t(0),q=0,F=e.width,T=e.height,A=1,U=null,O=null,H=new Be(0,0,F,T),z=new Be(0,0,F,T),Y=!1,W=new qa,I=!1,V=!1,X=new Re,Z=new Re,lt=new $,wt=new Be,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ct=!1;function ht(){return k===null?A:1}let G=i;function Tt(R,Q){return e.getContext(R,Q)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),G===null){let Q="webgl2";if(G=Tt(Q,R),G===null)throw Tt(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ct,yt,gt,Ot,xt,B,P,nt,dt,bt,J,ot,mt,vt,qt,Et,Ut,Yt,$t,Ft,ye,ae,Ie,it;function Nt(){ct=new uM(G),ct.init(),ae=new Gb(G,ct),yt=new rM(G,ct,t,ae),gt=new zb(G,ct),yt.reverseDepthBuffer&&f&&gt.buffers.depth.setReversed(!0),Ot=new pM(G),xt=new Tb,B=new Vb(G,ct,gt,xt,yt,ae,Ot),P=new aM(v),nt=new hM(v),dt=new wA(G),Ie=new iM(G,dt),bt=new fM(G,dt,Ot,Ie),J=new gM(G,bt,dt,Ot),$t=new mM(G,yt,B),Et=new oM(xt),ot=new Sb(v,P,nt,ct,yt,Ie,Et),mt=new Kb(v,xt),vt=new Cb,qt=new Ub(ct),Yt=new nM(v,P,nt,gt,J,m,l),Ut=new Ob(v,J,yt),it=new Qb(G,Ot,yt,gt),Ft=new sM(G,ct,Ot),ye=new dM(G,ct,Ot),Ot.programs=ot.programs,v.capabilities=yt,v.extensions=ct,v.properties=xt,v.renderLists=vt,v.shadowMap=Ut,v.state=gt,v.info=Ot}Nt();let pt=new l0(v,G);this.xr=pt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let R=ct.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ct.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return A},this.setPixelRatio=function(R){R!==void 0&&(A=R,this.setSize(F,T,!1))},this.getSize=function(R){return R.set(F,T)},this.setSize=function(R,Q,et=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=R,T=Q,e.width=Math.floor(R*A),e.height=Math.floor(Q*A),et===!0&&(e.style.width=R+"px",e.style.height=Q+"px"),this.setViewport(0,0,R,Q)},this.getDrawingBufferSize=function(R){return R.set(F*A,T*A).floor()},this.setDrawingBufferSize=function(R,Q,et){F=R,T=Q,A=et,e.width=Math.floor(R*et),e.height=Math.floor(Q*et),this.setViewport(0,0,R,Q)},this.getCurrentViewport=function(R){return R.copy(D)},this.getViewport=function(R){return R.copy(H)},this.setViewport=function(R,Q,et,st){R.isVector4?H.set(R.x,R.y,R.z,R.w):H.set(R,Q,et,st),gt.viewport(D.copy(H).multiplyScalar(A).round())},this.getScissor=function(R){return R.copy(z)},this.setScissor=function(R,Q,et,st){R.isVector4?z.set(R.x,R.y,R.z,R.w):z.set(R,Q,et,st),gt.scissor(L.copy(z).multiplyScalar(A).round())},this.getScissorTest=function(){return Y},this.setScissorTest=function(R){gt.setScissorTest(Y=R)},this.setOpaqueSort=function(R){U=R},this.setTransparentSort=function(R){O=R},this.getClearColor=function(R){return R.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(R=!0,Q=!0,et=!0){let st=0;if(R){let tt=!1;if(k!==null){let ft=k.texture.format;tt=ft===D0||ft===P0||ft===k0}if(tt){let ft=k.texture.type,Rt=ft===Rs||ft===Nr||ft===Va||ft===Fo||ft===R0||ft===C0,kt=Yt.getClearColor(),Wt=Yt.getClearAlpha(),he=kt.r,me=kt.g,Kt=kt.b;Rt?(g[0]=he,g[1]=me,g[2]=Kt,g[3]=Wt,G.clearBufferuiv(G.COLOR,0,g)):(x[0]=he,x[1]=me,x[2]=Kt,x[3]=Wt,G.clearBufferiv(G.COLOR,0,x))}else st|=G.COLOR_BUFFER_BIT}Q&&(st|=G.DEPTH_BUFFER_BIT),et&&(st|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),vt.dispose(),qt.dispose(),xt.dispose(),P.dispose(),nt.dispose(),J.dispose(),Ie.dispose(),it.dispose(),ot.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",hs),pt.removeEventListener("sessionend",_l),Di.stop()};function Mt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let R=Ot.autoReset,Q=Ut.enabled,et=Ut.autoUpdate,st=Ut.needsUpdate,tt=Ut.type;Nt(),Ot.autoReset=R,Ut.enabled=Q,Ut.autoUpdate=et,Ut.needsUpdate=st,Ut.type=tt}function Lt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ce(R){let Q=R.target;Q.removeEventListener("dispose",ce),Fe(Q)}function Fe(R){wn(R),xt.remove(R)}function wn(R){let Q=xt.get(R).programs;Q!==void 0&&(Q.forEach(function(et){ot.releaseProgram(et)}),R.isShaderMaterial&&ot.releaseShaderCache(R))}this.renderBufferDirect=function(R,Q,et,st,tt,ft){Q===null&&(Q=At);let Rt=tt.isMesh&&tt.matrixWorld.determinant()<0,kt=zt(R,Q,et,st,tt);gt.setMaterial(st,Rt);let Wt=et.index,he=1;if(st.wireframe===!0){if(Wt=bt.getWireframeAttribute(et),Wt===void 0)return;he=2}let me=et.drawRange,Kt=et.attributes.position,ke=me.start*he,Ge=(me.start+me.count)*he;ft!==null&&(ke=Math.max(ke,ft.start*he),Ge=Math.min(Ge,(ft.start+ft.count)*he)),Wt!==null?(ke=Math.max(ke,0),Ge=Math.min(Ge,Wt.count)):Kt!=null&&(ke=Math.max(ke,0),Ge=Math.min(Ge,Kt.count));let Ke=Ge-ke;if(Ke<0||Ke===1/0)return;Ie.setup(tt,st,kt,et,Wt);let ni,Ue=Ft;if(Wt!==null&&(ni=dt.get(Wt),Ue=ye,Ue.setIndex(ni)),tt.isMesh)st.wireframe===!0?(gt.setLineWidth(st.wireframeLinewidth*ht()),Ue.setMode(G.LINES)):Ue.setMode(G.TRIANGLES);else if(tt.isLine){let Zt=st.linewidth;Zt===void 0&&(Zt=1),gt.setLineWidth(Zt*ht()),tt.isLineSegments?Ue.setMode(G.LINES):tt.isLineLoop?Ue.setMode(G.LINE_LOOP):Ue.setMode(G.LINE_STRIP)}else tt.isPoints?Ue.setMode(G.POINTS):tt.isSprite&&Ue.setMode(G.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)Ue.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))Ue.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let Zt=tt._multiDrawStarts,us=tt._multiDrawCounts,Ne=tt._multiDrawCount,Li=Wt?dt.get(Wt).bytesPerElement:1,io=xt.get(st).currentProgram.getUniforms();for(let ui=0;ui<Ne;ui++)io.setValue(G,"_gl_DrawID",ui),Ue.render(Zt[ui]/Li,us[ui])}else if(tt.isInstancedMesh)Ue.renderInstances(ke,Ke,tt.count);else if(et.isInstancedBufferGeometry){let Zt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,us=Math.min(et.instanceCount,Zt);Ue.renderInstances(ke,Ke,us)}else Ue.render(ke,Ke)};function De(R,Q,et){R.transparent===!0&&R.side===Pn&&R.forceSinglePass===!1?(R.side=ri,R.needsUpdate=!0,rt(R,Q,et),R.side=Vi,R.needsUpdate=!0,rt(R,Q,et),R.side=Pn):rt(R,Q,et)}this.compile=function(R,Q,et=null){et===null&&(et=R),d=qt.get(et),d.init(Q),y.push(d),et.traverseVisible(function(tt){tt.isLight&&tt.layers.test(Q.layers)&&(d.pushLight(tt),tt.castShadow&&d.pushShadow(tt))}),R!==et&&R.traverseVisible(function(tt){tt.isLight&&tt.layers.test(Q.layers)&&(d.pushLight(tt),tt.castShadow&&d.pushShadow(tt))}),d.setupLights();let st=new Set;return R.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let ft=tt.material;if(ft)if(Array.isArray(ft))for(let Rt=0;Rt<ft.length;Rt++){let kt=ft[Rt];De(kt,et,tt),st.add(kt)}else De(ft,et,tt),st.add(ft)}),y.pop(),d=null,st},this.compileAsync=function(R,Q,et=null){let st=this.compile(R,Q,et);return new Promise(tt=>{function ft(){if(st.forEach(function(Rt){xt.get(Rt).currentProgram.isReady()&&st.delete(Rt)}),st.size===0){tt(R);return}setTimeout(ft,10)}ct.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let ei=null;function dn(R){ei&&ei(R)}function hs(){Di.stop()}function _l(){Di.start()}let Di=new Mg;Di.setAnimationLoop(dn),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(R){ei=R,pt.setAnimationLoop(R),R===null?Di.stop():Di.start()},pt.addEventListener("sessionstart",hs),pt.addEventListener("sessionend",_l),this.render=function(R,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(Q),Q=pt.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,Q,k),d=qt.get(R,y.length),d.init(Q),y.push(d),Z.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),W.setFromProjectionMatrix(Z),V=this.localClippingEnabled,I=Et.init(this.clippingPlanes,V),p=vt.get(R,w.length),p.init(),w.push(p),pt.enabled===!0&&pt.isPresenting===!0){let ft=v.xr.getDepthSensingMesh();ft!==null&&eo(ft,Q,-1/0,v.sortObjects)}eo(R,Q,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(U,O),Ct=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Ct&&Yt.addToRenderList(p,R),this.info.render.frame++,I===!0&&Et.beginShadows();let et=d.state.shadowsArray;Ut.render(et,R,Q),I===!0&&Et.endShadows(),this.info.autoReset===!0&&this.info.reset();let st=p.opaque,tt=p.transmissive;if(d.setupLights(),Q.isArrayCamera){let ft=Q.cameras;if(tt.length>0)for(let Rt=0,kt=ft.length;Rt<kt;Rt++){let Wt=ft[Rt];El(st,tt,R,Wt)}Ct&&Yt.render(R);for(let Rt=0,kt=ft.length;Rt<kt;Rt++){let Wt=ft[Rt];no(p,R,Wt,Wt.viewport)}}else tt.length>0&&El(st,tt,R,Q),Ct&&Yt.render(R),no(p,R,Q);k!==null&&(B.updateMultisampleRenderTarget(k),B.updateRenderTargetMipmap(k)),R.isScene===!0&&R.onAfterRender(v,R,Q),Ie.resetDefaultState(),b=-1,M=null,y.pop(),y.length>0?(d=y[y.length-1],I===!0&&Et.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?p=w[w.length-1]:p=null};function eo(R,Q,et,st){if(R.visible===!1)return;if(R.layers.test(Q.layers)){if(R.isGroup)et=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Q);else if(R.isLight)d.pushLight(R),R.castShadow&&d.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||W.intersectsSprite(R)){st&&wt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Z);let Rt=J.update(R),kt=R.material;kt.visible&&p.push(R,Rt,kt,et,wt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||W.intersectsObject(R))){let Rt=J.update(R),kt=R.material;if(st&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),wt.copy(R.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),wt.copy(Rt.boundingSphere.center)),wt.applyMatrix4(R.matrixWorld).applyMatrix4(Z)),Array.isArray(kt)){let Wt=Rt.groups;for(let he=0,me=Wt.length;he<me;he++){let Kt=Wt[he],ke=kt[Kt.materialIndex];ke&&ke.visible&&p.push(R,Rt,ke,et,wt.z,Kt)}}else kt.visible&&p.push(R,Rt,kt,et,wt.z,null)}}let ft=R.children;for(let Rt=0,kt=ft.length;Rt<kt;Rt++)eo(ft[Rt],Q,et,st)}function no(R,Q,et,st){let tt=R.opaque,ft=R.transmissive,Rt=R.transparent;d.setupLightsView(et),I===!0&&Et.setGlobalState(v.clippingPlanes,et),st&&gt.viewport(D.copy(st)),tt.length>0&&Le(tt,Q,et),ft.length>0&&Le(ft,Q,et),Rt.length>0&&Le(Rt,Q,et),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function El(R,Q,et,st){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[st.id]===void 0&&(d.state.transmissionRenderTarget[st.id]=new Dn(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float")?Ls:Rs,minFilter:Ur,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Te.workingColorSpace}));let ft=d.state.transmissionRenderTarget[st.id],Rt=st.viewport||D;ft.setSize(Rt.z,Rt.w);let kt=v.getRenderTarget();v.setRenderTarget(ft),v.getClearColor(N),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),Ct&&Yt.render(et);let Wt=v.toneMapping;v.toneMapping=ns;let he=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),d.setupLightsView(st),I===!0&&Et.setGlobalState(v.clippingPlanes,st),Le(R,et,st),B.updateMultisampleRenderTarget(ft),B.updateRenderTargetMipmap(ft),ct.has("WEBGL_multisampled_render_to_texture")===!1){let me=!1;for(let Kt=0,ke=Q.length;Kt<ke;Kt++){let Ge=Q[Kt],Ke=Ge.object,ni=Ge.geometry,Ue=Ge.material,Zt=Ge.group;if(Ue.side===Pn&&Ke.layers.test(st.layers)){let us=Ue.side;Ue.side=ri,Ue.needsUpdate=!0,j(Ke,et,st,ni,Ue,Zt),Ue.side=us,Ue.needsUpdate=!0,me=!0}}me===!0&&(B.updateMultisampleRenderTarget(ft),B.updateRenderTargetMipmap(ft))}v.setRenderTarget(kt),v.setClearColor(N,q),he!==void 0&&(st.viewport=he),v.toneMapping=Wt}function Le(R,Q,et){let st=Q.isScene===!0?Q.overrideMaterial:null;for(let tt=0,ft=R.length;tt<ft;tt++){let Rt=R[tt],kt=Rt.object,Wt=Rt.geometry,he=st===null?Rt.material:st,me=Rt.group;kt.layers.test(et.layers)&&j(kt,Q,et,Wt,he,me)}}function j(R,Q,et,st,tt,ft){R.onBeforeRender(v,Q,et,st,tt,ft),R.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),tt.onBeforeRender(v,Q,et,st,R,ft),tt.transparent===!0&&tt.side===Pn&&tt.forceSinglePass===!1?(tt.side=ri,tt.needsUpdate=!0,v.renderBufferDirect(et,Q,st,tt,R,ft),tt.side=Vi,tt.needsUpdate=!0,v.renderBufferDirect(et,Q,st,tt,R,ft),tt.side=Pn):v.renderBufferDirect(et,Q,st,tt,R,ft),R.onAfterRender(v,Q,et,st,tt,ft)}function rt(R,Q,et){Q.isScene!==!0&&(Q=At);let st=xt.get(R),tt=d.state.lights,ft=d.state.shadowsArray,Rt=tt.state.version,kt=ot.getParameters(R,tt.state,ft,Q,et),Wt=ot.getProgramCacheKey(kt),he=st.programs;st.environment=R.isMeshStandardMaterial?Q.environment:null,st.fog=Q.fog,st.envMap=(R.isMeshStandardMaterial?nt:P).get(R.envMap||st.environment),st.envMapRotation=st.environment!==null&&R.envMap===null?Q.environmentRotation:R.envMapRotation,he===void 0&&(R.addEventListener("dispose",ce),he=new Map,st.programs=he);let me=he.get(Wt);if(me!==void 0){if(st.currentProgram===me&&st.lightsStateVersion===Rt)return St(R,kt),me}else kt.uniforms=ot.getUniforms(R),R.onBeforeCompile(kt,v),me=ot.acquireProgram(kt,Wt),he.set(Wt,me),st.uniforms=kt.uniforms;let Kt=st.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Kt.clippingPlanes=Et.uniform),St(R,kt),st.needsLights=Pt(R),st.lightsStateVersion=Rt,st.needsLights&&(Kt.ambientLightColor.value=tt.state.ambient,Kt.lightProbe.value=tt.state.probe,Kt.directionalLights.value=tt.state.directional,Kt.directionalLightShadows.value=tt.state.directionalShadow,Kt.spotLights.value=tt.state.spot,Kt.spotLightShadows.value=tt.state.spotShadow,Kt.rectAreaLights.value=tt.state.rectArea,Kt.ltc_1.value=tt.state.rectAreaLTC1,Kt.ltc_2.value=tt.state.rectAreaLTC2,Kt.pointLights.value=tt.state.point,Kt.pointLightShadows.value=tt.state.pointShadow,Kt.hemisphereLights.value=tt.state.hemi,Kt.directionalShadowMap.value=tt.state.directionalShadowMap,Kt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Kt.spotShadowMap.value=tt.state.spotShadowMap,Kt.spotLightMatrix.value=tt.state.spotLightMatrix,Kt.spotLightMap.value=tt.state.spotLightMap,Kt.pointShadowMap.value=tt.state.pointShadowMap,Kt.pointShadowMatrix.value=tt.state.pointShadowMatrix),st.currentProgram=me,st.uniformsList=null,me}function ut(R){if(R.uniformsList===null){let Q=R.currentProgram.getUniforms();R.uniformsList=Uo.seqWithValue(Q.seq,R.uniforms)}return R.uniformsList}function St(R,Q){let et=xt.get(R);et.outputColorSpace=Q.outputColorSpace,et.batching=Q.batching,et.batchingColor=Q.batchingColor,et.instancing=Q.instancing,et.instancingColor=Q.instancingColor,et.instancingMorph=Q.instancingMorph,et.skinning=Q.skinning,et.morphTargets=Q.morphTargets,et.morphNormals=Q.morphNormals,et.morphColors=Q.morphColors,et.morphTargetsCount=Q.morphTargetsCount,et.numClippingPlanes=Q.numClippingPlanes,et.numIntersection=Q.numClipIntersection,et.vertexAlphas=Q.vertexAlphas,et.vertexTangents=Q.vertexTangents,et.toneMapping=Q.toneMapping}function zt(R,Q,et,st,tt){Q.isScene!==!0&&(Q=At),B.resetTextureUnits();let ft=Q.fog,Rt=st.isMeshStandardMaterial?Q.environment:null,kt=k===null?v.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Qo,Wt=(st.isMeshStandardMaterial?nt:P).get(st.envMap||Rt),he=st.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,me=!!et.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Kt=!!et.morphAttributes.position,ke=!!et.morphAttributes.normal,Ge=!!et.morphAttributes.color,Ke=ns;st.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Ke=v.toneMapping);let ni=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Ue=ni!==void 0?ni.length:0,Zt=xt.get(st),us=d.state.lights;if(I===!0&&(V===!0||R!==M)){let Mi=R===M&&st.id===b;Et.setState(st,R,Mi)}let Ne=!1;st.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==us.state.version||Zt.outputColorSpace!==kt||tt.isBatchedMesh&&Zt.batching===!1||!tt.isBatchedMesh&&Zt.batching===!0||tt.isBatchedMesh&&Zt.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&Zt.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&Zt.instancing===!1||!tt.isInstancedMesh&&Zt.instancing===!0||tt.isSkinnedMesh&&Zt.skinning===!1||!tt.isSkinnedMesh&&Zt.skinning===!0||tt.isInstancedMesh&&Zt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Zt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Zt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Zt.instancingMorph===!1&&tt.morphTexture!==null||Zt.envMap!==Wt||st.fog===!0&&Zt.fog!==ft||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==Et.numPlanes||Zt.numIntersection!==Et.numIntersection)||Zt.vertexAlphas!==he||Zt.vertexTangents!==me||Zt.morphTargets!==Kt||Zt.morphNormals!==ke||Zt.morphColors!==Ge||Zt.toneMapping!==Ke||Zt.morphTargetsCount!==Ue)&&(Ne=!0):(Ne=!0,Zt.__version=st.version);let Li=Zt.currentProgram;Ne===!0&&(Li=rt(st,Q,tt));let io=!1,ui=!1,ga=!1,Qe=Li.getUniforms(),Ki=Zt.uniforms;if(gt.useProgram(Li.program)&&(io=!0,ui=!0,ga=!0),st.id!==b&&(b=st.id,ui=!0),io||M!==R){gt.buffers.depth.getReversed()?(X.copy(R.projectionMatrix),eA(X),nA(X),Qe.setValue(G,"projectionMatrix",X)):Qe.setValue(G,"projectionMatrix",R.projectionMatrix),Qe.setValue(G,"viewMatrix",R.matrixWorldInverse);let zs=Qe.map.cameraPosition;zs!==void 0&&zs.setValue(G,lt.setFromMatrixPosition(R.matrixWorld)),yt.logarithmicDepthBuffer&&Qe.setValue(G,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Qe.setValue(G,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,ui=!0,ga=!0)}if(tt.isSkinnedMesh){Qe.setOptional(G,tt,"bindMatrix"),Qe.setOptional(G,tt,"bindMatrixInverse");let Mi=tt.skeleton;Mi&&(Mi.boneTexture===null&&Mi.computeBoneTexture(),Qe.setValue(G,"boneTexture",Mi.boneTexture,B))}tt.isBatchedMesh&&(Qe.setOptional(G,tt,"batchingTexture"),Qe.setValue(G,"batchingTexture",tt._matricesTexture,B),Qe.setOptional(G,tt,"batchingIdTexture"),Qe.setValue(G,"batchingIdTexture",tt._indirectTexture,B),Qe.setOptional(G,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Qe.setValue(G,"batchingColorTexture",tt._colorsTexture,B));let xa=et.morphAttributes;if((xa.position!==void 0||xa.normal!==void 0||xa.color!==void 0)&&$t.update(tt,et,Li),(ui||Zt.receiveShadow!==tt.receiveShadow)&&(Zt.receiveShadow=tt.receiveShadow,Qe.setValue(G,"receiveShadow",tt.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(Ki.envMap.value=Wt,Ki.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&Q.environment!==null&&(Ki.envMapIntensity.value=Q.environmentIntensity),ui&&(Qe.setValue(G,"toneMappingExposure",v.toneMappingExposure),Zt.needsLights&&Ht(Ki,ga),ft&&st.fog===!0&&mt.refreshFogUniforms(Ki,ft),mt.refreshMaterialUniforms(Ki,st,A,T,d.state.transmissionRenderTarget[R.id]),Uo.upload(G,ut(Zt),Ki,B)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Uo.upload(G,ut(Zt),Ki,B),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Qe.setValue(G,"center",tt.center),Qe.setValue(G,"modelViewMatrix",tt.modelViewMatrix),Qe.setValue(G,"normalMatrix",tt.normalMatrix),Qe.setValue(G,"modelMatrix",tt.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){let Mi=st.uniformsGroups;for(let zs=0,Hs=Mi.length;zs<Hs;zs++){let Od=Mi[zs];it.update(Od,Li),it.bind(Od,Li)}}return Li}function Ht(R,Q){R.ambientLightColor.needsUpdate=Q,R.lightProbe.needsUpdate=Q,R.directionalLights.needsUpdate=Q,R.directionalLightShadows.needsUpdate=Q,R.pointLights.needsUpdate=Q,R.pointLightShadows.needsUpdate=Q,R.spotLights.needsUpdate=Q,R.spotLightShadows.needsUpdate=Q,R.rectAreaLights.needsUpdate=Q,R.hemisphereLights.needsUpdate=Q}function Pt(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(R,Q,et){xt.get(R.texture).__webglTexture=Q,xt.get(R.depthTexture).__webglTexture=et;let st=xt.get(R);st.__hasExternalTextures=!0,st.__autoAllocateDepthBuffer=et===void 0,st.__autoAllocateDepthBuffer||ct.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,Q){let et=xt.get(R);et.__webglFramebuffer=Q,et.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(R,Q=0,et=0){k=R,_=Q,S=et;let st=!0,tt=null,ft=!1,Rt=!1;if(R){let Wt=xt.get(R);if(Wt.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(G.FRAMEBUFFER,null),st=!1;else if(Wt.__webglFramebuffer===void 0)B.setupRenderTarget(R);else if(Wt.__hasExternalTextures)B.rebindTextures(R,xt.get(R.texture).__webglTexture,xt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Kt=R.depthTexture;if(Wt.__boundDepthTexture!==Kt){if(Kt!==null&&xt.has(Kt)&&(R.width!==Kt.image.width||R.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(R)}}let he=R.texture;(he.isData3DTexture||he.isDataArrayTexture||he.isCompressedArrayTexture)&&(Rt=!0);let me=xt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(me[Q])?tt=me[Q][et]:tt=me[Q],ft=!0):R.samples>0&&B.useMultisampledRTT(R)===!1?tt=xt.get(R).__webglMultisampledFramebuffer:Array.isArray(me)?tt=me[et]:tt=me,D.copy(R.viewport),L.copy(R.scissor),K=R.scissorTest}else D.copy(H).multiplyScalar(A).floor(),L.copy(z).multiplyScalar(A).floor(),K=Y;if(gt.bindFramebuffer(G.FRAMEBUFFER,tt)&&st&&gt.drawBuffers(R,tt),gt.viewport(D),gt.scissor(L),gt.setScissorTest(K),ft){let Wt=xt.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Wt.__webglTexture,et)}else if(Rt){let Wt=xt.get(R.texture),he=Q||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Wt.__webglTexture,et||0,he)}b=-1},this.readRenderTargetPixels=function(R,Q,et,st,tt,ft,Rt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=xt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Rt!==void 0&&(kt=kt[Rt]),kt){gt.bindFramebuffer(G.FRAMEBUFFER,kt);try{let Wt=R.texture,he=Wt.format,me=Wt.type;if(!yt.textureFormatReadable(he)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(me)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=R.width-st&&et>=0&&et<=R.height-tt&&G.readPixels(Q,et,st,tt,ae.convert(he),ae.convert(me),ft)}finally{let Wt=k!==null?xt.get(k).__webglFramebuffer:null;gt.bindFramebuffer(G.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(R,Q,et,st,tt,ft,Rt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=xt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Rt!==void 0&&(kt=kt[Rt]),kt){let Wt=R.texture,he=Wt.format,me=Wt.type;if(!yt.textureFormatReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(me))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Q>=0&&Q<=R.width-st&&et>=0&&et<=R.height-tt){gt.bindFramebuffer(G.FRAMEBUFFER,kt);let Kt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Kt),G.bufferData(G.PIXEL_PACK_BUFFER,ft.byteLength,G.STREAM_READ),G.readPixels(Q,et,st,tt,ae.convert(he),ae.convert(me),0);let ke=k!==null?xt.get(k).__webglFramebuffer:null;gt.bindFramebuffer(G.FRAMEBUFFER,ke);let Ge=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await tA(G,Ge,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Kt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,ft),G.deleteBuffer(Kt),G.deleteSync(Ge),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,Q=null,et=0){R.isTexture!==!0&&(Ba("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Q=arguments[0]||null,R=arguments[1]);let st=Math.pow(2,-et),tt=Math.floor(R.image.width*st),ft=Math.floor(R.image.height*st),Rt=Q!==null?Q.x:0,kt=Q!==null?Q.y:0;B.setTexture2D(R,0),G.copyTexSubImage2D(G.TEXTURE_2D,et,0,0,Rt,kt,tt,ft),gt.unbindTexture()},this.copyTextureToTexture=function(R,Q,et=null,st=null,tt=0){R.isTexture!==!0&&(Ba("WebGLRenderer: copyTextureToTexture function signature has changed."),st=arguments[0]||null,R=arguments[1],Q=arguments[2],tt=arguments[3]||0,et=null);let ft,Rt,kt,Wt,he,me,Kt,ke,Ge,Ke=R.isCompressedTexture?R.mipmaps[tt]:R.image;et!==null?(ft=et.max.x-et.min.x,Rt=et.max.y-et.min.y,kt=et.isBox3?et.max.z-et.min.z:1,Wt=et.min.x,he=et.min.y,me=et.isBox3?et.min.z:0):(ft=Ke.width,Rt=Ke.height,kt=Ke.depth||1,Wt=0,he=0,me=0),st!==null?(Kt=st.x,ke=st.y,Ge=st.z):(Kt=0,ke=0,Ge=0);let ni=ae.convert(Q.format),Ue=ae.convert(Q.type),Zt;Q.isData3DTexture?(B.setTexture3D(Q,0),Zt=G.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(B.setTexture2DArray(Q,0),Zt=G.TEXTURE_2D_ARRAY):(B.setTexture2D(Q,0),Zt=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,Q.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,Q.unpackAlignment);let us=G.getParameter(G.UNPACK_ROW_LENGTH),Ne=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Li=G.getParameter(G.UNPACK_SKIP_PIXELS),io=G.getParameter(G.UNPACK_SKIP_ROWS),ui=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Ke.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ke.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Wt),G.pixelStorei(G.UNPACK_SKIP_ROWS,he),G.pixelStorei(G.UNPACK_SKIP_IMAGES,me);let ga=R.isDataArrayTexture||R.isData3DTexture,Qe=Q.isDataArrayTexture||Q.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let Ki=xt.get(R),xa=xt.get(Q),Mi=xt.get(Ki.__renderTarget),zs=xt.get(xa.__renderTarget);gt.bindFramebuffer(G.READ_FRAMEBUFFER,Mi.__webglFramebuffer),gt.bindFramebuffer(G.DRAW_FRAMEBUFFER,zs.__webglFramebuffer);for(let Hs=0;Hs<kt;Hs++)ga&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,xt.get(R).__webglTexture,tt,me+Hs),R.isDepthTexture?(Qe&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,xt.get(Q).__webglTexture,tt,Ge+Hs),G.blitFramebuffer(Wt,he,ft,Rt,Kt,ke,ft,Rt,G.DEPTH_BUFFER_BIT,G.NEAREST)):Qe?G.copyTexSubImage3D(Zt,tt,Kt,ke,Ge+Hs,Wt,he,ft,Rt):G.copyTexSubImage2D(Zt,tt,Kt,ke,Ge+Hs,Wt,he,ft,Rt);gt.bindFramebuffer(G.READ_FRAMEBUFFER,null),gt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Qe?R.isDataTexture||R.isData3DTexture?G.texSubImage3D(Zt,tt,Kt,ke,Ge,ft,Rt,kt,ni,Ue,Ke.data):Q.isCompressedArrayTexture?G.compressedTexSubImage3D(Zt,tt,Kt,ke,Ge,ft,Rt,kt,ni,Ke.data):G.texSubImage3D(Zt,tt,Kt,ke,Ge,ft,Rt,kt,ni,Ue,Ke):R.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,tt,Kt,ke,ft,Rt,ni,Ue,Ke.data):R.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,tt,Kt,ke,Ke.width,Ke.height,ni,Ke.data):G.texSubImage2D(G.TEXTURE_2D,tt,Kt,ke,ft,Rt,ni,Ue,Ke);G.pixelStorei(G.UNPACK_ROW_LENGTH,us),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ne),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Li),G.pixelStorei(G.UNPACK_SKIP_ROWS,io),G.pixelStorei(G.UNPACK_SKIP_IMAGES,ui),tt===0&&Q.generateMipmaps&&G.generateMipmap(Zt),gt.unbindTexture()},this.copyTextureToTexture3D=function(R,Q,et=null,st=null,tt=0){return R.isTexture!==!0&&(Ba("WebGLRenderer: copyTextureToTexture3D function signature has changed."),et=arguments[0]||null,st=arguments[1]||null,R=arguments[2],Q=arguments[3],tt=arguments[4]||0),Ba('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,Q,et,st,tt)},this.initRenderTarget=function(R){xt.get(R).__webglFramebuffer===void 0&&B.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?B.setTextureCube(R,0):R.isData3DTexture?B.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?B.setTexture2DArray(R,0):B.setTexture2D(R,0),gt.unbindTexture()},this.resetState=function(){_=0,S=0,k=null,gt.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ss}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}};var Wo=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ks,this.environmentIntensity=1,this.environmentRotation=new ks,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Br=class extends _n{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Ve,h=Ve,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Or=class extends se{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Io=new Re,qm=new Re,vc=[],Ym=new Cs,Jb=new Re,Da=new Oe,La=new Is,Gi=class extends Oe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Or(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Jb)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Cs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Io),Ym.copy(t.boundingBox).applyMatrix4(Io),this.boundingBox.union(Ym)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Is),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Io),La.copy(t.boundingSphere).applyMatrix4(Io),this.boundingSphere.union(La)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Da.geometry=this.geometry,Da.material=this.material,Da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),La.copy(this.boundingSphere),La.applyMatrix4(i),t.ray.intersectsSphere(La)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Io),qm.multiplyMatrices(i,Io),Da.matrixWorld=qm,Da.raycast(t,vc);for(let o=0,a=vc.length;o<a;o++){let l=vc[o];l.instanceId=r,l.object=this,e.push(l)}vc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Or(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Br(new Float32Array(s*this.count),s,this.count,I0,es));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var c0=class extends Ps{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new _t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Gc=new $,Wc=new $,Xm=new Re,Ua=new Ho,wc=new Is,sf=new $,Km=new $,h0=class extends Ye{constructor(t=new pe,e=new c0){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Gc.fromBufferAttribute(e,s-1),Wc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Gc.distanceTo(Wc);t.setAttribute("lineDistance",new ee(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wc.copy(i.boundingSphere),wc.applyMatrix4(s),wc.radius+=r,t.ray.intersectsSphere(wc)===!1)return;Xm.copy(s).invert(),Ua.copy(t.ray).applyMatrix4(Xm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let m=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=m,p=g-1;x<p;x+=c){let d=h.getX(x),w=h.getX(x+1),y=Mc(this,t,Ua,l,d,w);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(g-1),p=h.getX(m),d=Mc(this,t,Ua,l,x,p);d&&e.push(d)}}else{let m=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=m,p=g-1;x<p;x+=c){let d=Mc(this,t,Ua,l,x,x+1);d&&e.push(d)}if(this.isLineLoop){let x=Mc(this,t,Ua,l,g-1,m);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Mc(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(Gc.fromBufferAttribute(o,s),Wc.fromBufferAttribute(o,r),e.distanceSqToSegment(Gc,Wc,sf,Km)>i)return;sf.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(sf);if(!(l<t.near||l>t.far))return{distance:l,point:Km.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Qm=new $,Jm=new $,Ya=class extends h0{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Qm.fromBufferAttribute(e,s),Jm.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Qm.distanceTo(Jm);t.setAttribute("lineDistance",new ee(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var u0=class extends Ps{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zm=new Re,f0=new Ho,bc=new Is,_c=new $,ai=class extends Ye{constructor(t=new pe,e=new u0){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bc.copy(i.boundingSphere),bc.applyMatrix4(s),bc.radius+=r,t.ray.intersectsSphere(bc)===!1)return;Zm.copy(s).invert(),f0.copy(t.ray).applyMatrix4(Zm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let g=f,x=m;g<x;g++){let p=c.getX(g);_c.fromBufferAttribute(u,p),jm(_c,p,l,s,t,e,this)}}else{let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let g=f,x=m;g<x;g++)_c.fromBufferAttribute(u,g),jm(_c,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jm(n,t,e,i,s,r,o){let a=f0.distanceSqToPoint(n);if(a<e){let l=new $;f0.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var qo=class extends _n{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var je=class n extends pe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],m=[],g=0,x=[],p=i/2,d=0;w(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(m,2));function w(){let v=new $,E=new $,_=0,S=(e-t)/i;for(let k=0;k<=r;k++){let b=[],M=k/r,D=M*(e-t)+t;for(let L=0;L<=s;L++){let K=L/s,N=K*l+a,q=Math.sin(N),F=Math.cos(N);E.x=D*q,E.y=-M*i+p,E.z=D*F,u.push(E.x,E.y,E.z),v.set(q,S,F).normalize(),f.push(v.x,v.y,v.z),m.push(K,1-M),b.push(g++)}x.push(b)}for(let k=0;k<s;k++)for(let b=0;b<r;b++){let M=x[b][k],D=x[b+1][k],L=x[b+1][k+1],K=x[b][k+1];(t>0||b!==0)&&(h.push(M,D,K),_+=3),(e>0||b!==r-1)&&(h.push(D,L,K),_+=3)}c.addGroup(d,_,0),d+=_}function y(v){let E=g,_=new jt,S=new $,k=0,b=v===!0?t:e,M=v===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,p*M,0),f.push(0,M,0),m.push(.5,.5),g++;let D=g;for(let L=0;L<=s;L++){let N=L/s*l+a,q=Math.cos(N),F=Math.sin(N);S.x=b*F,S.y=p*M,S.z=b*q,u.push(S.x,S.y,S.z),f.push(0,M,0),_.x=q*.5+.5,_.y=F*.5*M+.5,m.push(_.x,_.y),g++}for(let L=0;L<s;L++){let K=E+L,N=D+L;v===!0?h.push(N,N+1,K):h.push(N+1,N,K),k+=3}c.addGroup(d,k,v===!0?1:2),d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ds=class n extends je{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},d0=class n extends pe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let y=new $,v=new $,E=new $;for(let _=0;_<e.length;_+=3)m(e[_+0],y),m(e[_+1],v),m(e[_+2],E),l(y,v,E,w)}function l(w,y,v,E){let _=E+1,S=[];for(let k=0;k<=_;k++){S[k]=[];let b=w.clone().lerp(v,k/_),M=y.clone().lerp(v,k/_),D=_-k;for(let L=0;L<=D;L++)L===0&&k===_?S[k][L]=b:S[k][L]=b.clone().lerp(M,L/D)}for(let k=0;k<_;k++)for(let b=0;b<2*(_-k)-1;b++){let M=Math.floor(b/2);b%2===0?(f(S[k][M+1]),f(S[k+1][M]),f(S[k][M])):(f(S[k][M+1]),f(S[k+1][M+1]),f(S[k+1][M]))}}function c(w){let y=new $;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(w),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let w=new $;for(let y=0;y<r.length;y+=3){w.x=r[y+0],w.y=r[y+1],w.z=r[y+2];let v=p(w)/2/Math.PI+.5,E=d(w)/Math.PI+.5;o.push(v,1-E)}g(),u()}function u(){for(let w=0;w<o.length;w+=6){let y=o[w+0],v=o[w+2],E=o[w+4],_=Math.max(y,v,E),S=Math.min(y,v,E);_>.9&&S<.1&&(y<.2&&(o[w+0]+=1),v<.2&&(o[w+2]+=1),E<.2&&(o[w+4]+=1))}}function f(w){r.push(w.x,w.y,w.z)}function m(w,y){let v=w*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){let w=new $,y=new $,v=new $,E=new $,_=new jt,S=new jt,k=new jt;for(let b=0,M=0;b<r.length;b+=9,M+=6){w.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),_.set(o[M+0],o[M+1]),S.set(o[M+2],o[M+3]),k.set(o[M+4],o[M+5]),E.copy(w).add(y).add(v).divideScalar(3);let D=p(E);x(_,M+0,w,D),x(S,M+2,y,D),x(k,M+4,v,D)}}function x(w,y,v,E){E<0&&w.x===1&&(o[y]=w.x-1),v.x===0&&v.z===0&&(o[y]=E/2/Math.PI+.5)}function p(w){return Math.atan2(w.z,-w.x)}function d(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var on=class n extends d0{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var qc=class n extends pe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new $,f=new $,m=[],g=[],x=[],p=[];for(let d=0;d<=i;d++){let w=[],y=d/i,v=0;d===0&&o===0?v=.5/e:d===i&&l===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){let _=E/e;u.x=-t*Math.cos(s+_*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+_*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(_+v,1-y),w.push(c++)}h.push(w)}for(let d=0;d<i;d++)for(let w=0;w<e;w++){let y=h[d][w+1],v=h[d][w],E=h[d+1][w],_=h[d+1][w+1];(d!==0||o>0)&&m.push(y,v,_),(d!==i-1||l<Math.PI)&&m.push(v,E,_)}this.setIndex(m),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Yc=class extends Ps{static get type(){return"MeshToonMaterial"}constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new _t(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xg,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};function Ec(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Zb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Yo=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},p0=class extends Yo{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kp,endingEnd:Kp}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qp:r=t,a=2*e-i;break;case Jp:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Qp:o=t,l=2*i-e;break;case Jp:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(i-e)/(s-e),x=g*g,p=x*g,d=-f*p+2*f*x-f*g,w=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-m)*p+(1.5+m)*x+.5*g,v=m*p-m*x;for(let E=0;E!==a;++E)r[E]=d*o[h+E]+w*o[c+E]+y*o[l+E]+v*o[u+E];return r}},m0=class extends Yo{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},g0=class extends Yo{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ec(e,this.TimeBufferType),this.values=Ec(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ec(t.times,Array),values:Ec(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new g0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new m0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new p0(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case kc:e=this.InterpolantFactoryMethodDiscrete;break;case Yf:e=this.InterpolantFactoryMethodLinear;break;case Iu:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kc;case this.InterpolantFactoryMethodLinear:return Yf;case this.InterpolantFactoryMethodSmooth:return Iu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Zb(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Iu,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,m=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[m+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let m=0;m!==i;++m)e[f+m]=e[u+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Wi.prototype.TimeBufferType=Float32Array;Wi.prototype.ValueBufferType=Float32Array;Wi.prototype.DefaultInterpolation=Yf;var Fr=class extends Wi{constructor(t,e,i){super(t,e,i)}};Fr.prototype.ValueTypeName="bool";Fr.prototype.ValueBufferType=Array;Fr.prototype.DefaultInterpolation=kc;Fr.prototype.InterpolantFactoryMethodLinear=void 0;Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var x0=class extends Wi{};x0.prototype.ValueTypeName="color";var y0=class extends Wi{};y0.prototype.ValueTypeName="number";var A0=class extends Yo{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ss.slerpFlat(r,0,o,c-a,o,c,l);return r}},Xc=class extends Wi{InterpolantFactoryMethodLinear(t){return new A0(this.times,this.values,this.getValueSize(),t)}};Xc.prototype.ValueTypeName="quaternion";Xc.prototype.InterpolantFactoryMethodSmooth=void 0;var zr=class extends Wi{constructor(t,e,i){super(t,e,i)}};zr.prototype.ValueTypeName="string";zr.prototype.ValueBufferType=Array;zr.prototype.DefaultInterpolation=kc;zr.prototype.InterpolantFactoryMethodLinear=void 0;zr.prototype.InterpolantFactoryMethodSmooth=void 0;var v0=class extends Wi{};v0.prototype.ValueTypeName="vector";var w0=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let m=c[u],g=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},jb=new w0,M0=class{constructor(t){this.manager=t!==void 0?t:jb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};M0.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xa=class extends Ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Kc=class extends Xa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},rf=new Re,$m=new $,tg=new $,Qc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qa,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;$m.setFromMatrixPosition(t.matrixWorld),e.position.copy($m),tg.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tg),e.updateMatrixWorld(),rf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rf),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(rf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var eg=new Re,Na=new $,of=new $,b0=class extends Qc{constructor(){super(new si(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new jt(4,2),this._viewportCount=6,this._viewports=[new Be(2,1,1,1),new Be(0,1,1,1),new Be(3,1,1,1),new Be(1,1,1,1),new Be(3,0,1,1),new Be(1,0,1,1)],this._cubeDirections=[new $(1,0,0),new $(-1,0,0),new $(0,0,1),new $(0,0,-1),new $(0,1,0),new $(0,-1,0)],this._cubeUps=[new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,0,1),new $(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Na.setFromMatrixPosition(t.matrixWorld),i.position.copy(Na),of.copy(i.position),of.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(of),i.updateMatrixWorld(),s.makeTranslation(-Na.x,-Na.y,-Na.z),eg.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(eg)}},Xo=class extends Xa{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new b0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},_0=class extends Qc{constructor(){super(new ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ko=class extends Xa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new _0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var N0="\\[\\]\\.:\\/",$b=new RegExp("["+N0+"]","g"),B0="[^"+N0+"]",t_="[^"+N0.replace("\\.","")+"]",e_=/((?:WC+[\/:])*)/.source.replace("WC",B0),n_=/(WCOD+)?/.source.replace("WCOD",t_),i_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",B0),s_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",B0),r_=new RegExp("^"+e_+n_+i_+s_+"$"),o_=["material","materials","bones","map"],E0=class{constructor(t,e,i){let s=i||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ze=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($b,"")}static parseTrackName(t){let e=r_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);o_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=E0;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eS=new Float32Array(1);var ng=new Re,Jc=class{constructor(t,e,i=0,s=1/0){this.ray=new Ho(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Wa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ng.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ng),this}intersectObject(t,e=!0,i=[]){return S0(t,this,i,e),i.sort(ig),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)S0(t[s],this,i,e);return i.sort(ig),i}};function ig(n,t){return n.distance-t.distance}function S0(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)S0(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Tg=`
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
`;var te={uTime:{value:0},uWind:{value:new $(.85,0,.53)},uWindStrength:{value:.3},uSnow:{value:0},uWet:{value:0},uRain:{value:0},uCloudShadow:{value:0},uCloudOffset:{value:new jt},uCloudScale:{value:.085},uLamps:{value:0},uDaylight:{value:1},uGlint:{value:new _t(0,0,0)},uSnowColor:{value:new _t("#eef2f8")},uTexture:{value:1},uMirror:{value:null},uMirrorMatrix:{value:new Re},uMirrorOn:{value:0},uSkyRefl:{value:new _t("#8fb4e8")},uClipOn:{value:0},uClipY:{value:0}};function th(n){let t=new Uint8Array(n.length*4);n.forEach((i,s)=>t.set([i,i,i,255],s*4));let e=new Br(t,n.length,1,xi);return e.minFilter=e.magFilter=Ve,e.generateMipmaps=!1,e.needsUpdate=!0,e}var a_={soft:th([0,0,0,150,205,255]),hard:th([0,0,0,190,255,255]),foliage:th([0,0,0,135,196,255]),flat:th([0,0,0,220,240,255])},l_=`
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
`,c_=`
{
  vec3 nxN = objectNormal;
  #ifdef USE_INSTANCING
    nxN = mat3(instanceMatrix) * nxN;
  #endif
  vNxWorldNormal = normalize(mat3(modelMatrix) * nxN);
}
`,h_=`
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
`,u_=`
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
`,f_=`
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
`,d_=`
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
`,p_=`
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
`,m_=`
gNormal = vec4(normalize(normal) * 0.5 + 0.5, 1.0);
`;function g_(n){let t=this.userData.nx;Object.assign(n.uniforms,te,t.uniforms),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+l_).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
`+c_).replace("#include <project_vertex>",h_),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+u_).replace("#include <color_fragment>",`#include <color_fragment>
`+f_).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+d_).replace("#include <opaque_fragment>",p_+`
#include <opaque_fragment>`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
`+m_)}var jo=(n,t)=>new _t(n??t);function xe(n="#ffffff",t={}){let e=new Yc({color:n,gradientMap:a_[t.ramp||"soft"],vertexColors:!!t.vertexColors,emissive:t.emissive||"#000000",emissiveIntensity:t.emissiveIntensity??1,transparent:!!t.transparent,opacity:t.opacity??1,side:t.side??Vi,depthWrite:t.depthWrite??!0}),i=t.windows||{};return e.userData.nx={uniforms:{uNoiseAmt:{value:t.noise??.14},uNoiseScale:{value:t.noiseScale??2.4},uSnowAffect:{value:t.snow??1},uWetAffect:{value:t.wet??1},uWindAmt:{value:t.wind??0},uGlow:{value:t.glow??1},uLampOnly:{value:t.lamp?1:0},uShallow:{value:jo(t.shallow,"#58c7c4")},uDeep:{value:jo(t.deep,"#1f548f")},uFoam:{value:jo(t.foam,"#e9f7ff")},uDeepAt:{value:t.deepAt??1.1},uReflect:{value:t.reflect??.35},uReflectWet:{value:t.reflectWet??0},uPuddles:{value:t.puddles??0},uWinSize:{value:new jt(...i.size||[.55,.62])},uWinOffset:{value:new jt(...i.offset||[0,0])},uWinFrac:{value:new jt(...i.frac||[.5,.52])},uWinBase:{value:i.base??0},uWinTop:{value:i.top??100},uWinLit:{value:i.lit??.72},uWinWarm:{value:jo(i.warm,"#ffbf6a").multiplyScalar(i.power??3.2)},uWinCool:{value:jo(i.cool,"#8fb8ff").multiplyScalar((i.power??3.2)*.8)},uWinGlass:{value:jo(i.glass,"#2a3247")}}},t.wind&&(e.defines.NX_WIND=""),t.water&&(e.defines.NX_WATER=""),t.mirror&&(e.defines.NX_MIRROR="",e.userData.mirror=!0),t.windows&&(e.defines.NX_WINDOWS=""),e.onBeforeCompile=g_,e.customProgramCacheKey=()=>"nx-toon-2",e}function Dg(n){if(!(!n.isMesh||!n.geometry))for(let t of Array.isArray(n.material)?n.material:[n.material]){if(!t?.userData?.nx||"NX_WATER"in t.defines)continue;t.vertexColors=!0,t.defines.NX_WIND="";let e=n.geometry;e.attributes.color||e.setAttribute("color",new se(new Uint8Array(e.attributes.position.count*3).fill(255),3,!0)),n.isInstancedMesh&&!n.instanceColor&&(n.instanceColor=new Or(new Uint8Array(n.instanceMatrix.count*3).fill(255),3,!0))}}function tn({vertexShader:n,fragmentShader:t,uniforms:e={},blending:i=er,side:s=Vi,depthTest:r=!0}){return new oi({vertexShader:n,fragmentShader:`layout(location = 1) out highp vec4 gNormal;
`+t,uniforms:e,transparent:!0,depthWrite:!1,depthTest:r,blending:i,side:s})}var O0=n=>n<=.04045?n/12.92:Math.pow((n+.055)/1.055,2.4),F0=n=>n<=.0031308?n*12.92:1.055*Math.pow(n,.4166666666666667)-.055,Ka=(n,t,e)=>Math.min(e,Math.max(t,n));function nh(n){let t=parseInt(n.replace("#",""),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]}function x_(n){return"#"+n.map(t=>Math.round(Ka(t,0,1)*255).toString(16).padStart(2,"0")).join("")}function z0([n,t,e]){let i=O0(n),s=O0(t),r=O0(e),o=Math.cbrt(.4122214708*i+.5363325363*s+.0514459929*r),a=Math.cbrt(.2119034982*i+.6806995451*s+.1073969566*r),l=Math.cbrt(.0883024619*i+.2817188376*s+.6299787005*r);return[.2104542553*o+.793617785*a-.0040720468*l,1.9779984951*o-2.428592205*a+.4505937099*l,.0259040371*o+.7827717662*a-.808675766*l]}function Lg([n,t,e]){let i=(n+.3963377774*t+.2158037573*e)**3,s=(n-.1055613458*t-.0638541728*e)**3,r=(n-.0894841775*t-1.291485548*e)**3;return[F0(4.0767416621*i-3.3077115913*s+.2309699292*r),F0(-1.2684380046*i+2.6097574011*s-.3413193965*r),F0(-.0041960863*i-.7034186147*s+1.707614701*r)]}function y_(n,t,e){for(let i=t;i>=0;i-=.005){let s=e*Math.PI/180,r=Lg([n,i*Math.cos(s),i*Math.sin(s)]);if(r.every(o=>o>=-.001&&o<=1.001))return r.map(o=>Ka(o,0,1))}return Lg([n,0,0]).map(i=>Ka(i,0,1))}function Ug(n,t,e){let i=(t-n+540)%360-180;return n+Ka(i,-Math.abs(e),Math.abs(e))}function eh(n,{steps:t=5,shift:e=22,extras:i=["#0f111a","#f6f3ea"]}={}){let s=[];for(let o of n){let[a,l,c]=z0(nh(o)),h=Math.hypot(l,c),u=Math.atan2(c,l)*180/Math.PI;for(let f=0;f<t;f++){let m=t===1?.5:f/(t-1),g=Ka(a+(m-.58)*.6,.1,.97),x=m<.5?Ug(u,268,e*(.5-m)*2):Ug(u,88,e*(m-.5)*2),p=h*(.82+.32*(1-Math.abs(m-.45)*2));s.push(x_(y_(g,p,x)))}}s.push(...i);let r=[];for(let o of s){let a=z0(nh(o));r.some(l=>Math.hypot(l.lab[0]-a[0],l.lab[1]-a[1],l.lab[2]-a[2])<.018)||r.push({hex:o,lab:a})}return r.slice(0,48).map(o=>o.hex)}var H0={Harbour:eh(["#68ad52","#3d7a4b","#e3c690","#8d919c","#9a6a46","#c9533f","#3f8fc2","#86b8e8","#ffc66e","#27305f"]),Autumn:eh(["#c8752f","#a8402f","#e7b44c","#6f7d3a","#7a5a43","#8e8a96","#4b7fa6","#f2d2a0","#2c2a4a"]),Winter:eh(["#e7eef8","#9fb7d4","#5f7fa8","#3b4f7a","#7e5b48","#2f5d4f","#d8a35c","#a83f3f","#1c2240"]),Neon:eh(["#ff3d8b","#7b3dff","#2ee6d6","#ffd23d","#3d5bff","#24263d","#8a8fa8","#ff8a3d"])};function Ng(n){let t=[],e=[];for(let i of n.slice(0,48))t.push(z0(nh(i))),e.push(nh(i));return{lab:t,rgb:e,size:t.length}}var A_={none:0,levels:1,palette:2},v_=()=>({pixelSize:4,quantize:"levels",levels:14,palette:"Harbour",dither:.55,outline:.5,highlight:.3,edge:.3,bloom:.9,bloomThreshold:2.4,exposure:1,contrast:1.06,saturation:1.12,vignette:.22,texture:1});var ih=class{constructor(t){this.canvas=t;let e=this.renderer=new Vc({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"});e.setPixelRatio(1),e.debug.checkShaderErrors=!1,e.shadowMap.enabled=!0,e.shadowMap.type=sg,e.shadowMap.autoUpdate=!1,e.localClippingEnabled=!0,e.toneMapping=ns,this.look=v_(),this.out={w:1920,h:1080},this.low={w:0,h:0,ps:0},this.camera=new ir(-1,1,1,-1,.5,160),this.camera.layers.enableAll(),this.view={target:new $,size:16,azimuth:45,elevation:30,zoom:1,snap:!0},this.depthRange=159.5,this.mirror=null,this.mirrorCam=new ir(-1,1,1,-1,.5,160),this.mirrorCam.layers.set(0),this._clip=[new Hi(new $(0,1,0),0)],this._quadScene=new Wo,this._quadCam=new ir(-1,1,1,-1,0,1),this._quad=new Oe(new Qn(2,2)),this._quad.frustumCulled=!1,this._quadScene.add(this._quad);let i=(o,a)=>new oi({vertexShader:Tg,fragmentShader:o,uniforms:a,depthTest:!1,depthWrite:!1}),s=()=>({value:new jt}),r=()=>({value:new _t});this.mBright=i(Rg,{tColor:{value:null},uSrc:s(),uThreshold:{value:2.4}}),this.mBlur=i(Cg,{tSrc:{value:null},uDir:s(),uSize:s()}),this.mDown=i(Ig,{tSrc:{value:null},uSize:s()}),this.mComposite=i(kg,{tColor:{value:null},tNormal:{value:null},tDepth:{value:null},tBloomA:{value:null},tBloomB:{value:null},uRes:s(),uDepthRange:{value:1},uOutline:{value:.5},uHighlight:{value:.3},uEdge:{value:.3},uBloom:{value:1},uSkyTop:r(),uSkyBottom:r(),uStars:{value:0},uTime:{value:0},uFog:{value:0},uFogColor:r(),uFlash:{value:0},uExposure:{value:1},uContrast:{value:1},uSaturation:{value:1},uTint:{value:new _t(1,1,1)},uVignette:{value:0},uMode:{value:1},uLevels:{value:14},uDither:{value:.5},uPalLab:{value:Array.from({length:48},()=>new $)},uPalRgb:{value:Array.from({length:48},()=>new $)},uPalSize:{value:0},uMilky:{value:0},uAurora:{value:0},uMoon:{value:0},uMoonPos:{value:new jt(.82,.8)},uMoonPhase:{value:.5},uMoonLow:{value:0}}),this.mUpscale=i(Pg,{tPix:{value:null},uPixel:{value:4},uLow:s()}),this.setOutput(1920,1080),this.applyLook()}setOutput(t,e){this.out={w:t,h:e},this.renderer.setSize(t,e,!1),this._alloc()}applyLook(){let t=this.look;Math.round(t.pixelSize)!==this.low.ps&&this._alloc(),te.uTexture.value=t.texture;let e=Ng(H0[t.palette]||H0.Harbour),i=this.mComposite.uniforms;e.lab.forEach((s,r)=>i.uPalLab.value[r].set(s[0],s[1],s[2])),e.rgb.forEach((s,r)=>i.uPalRgb.value[r].set(s[0],s[1],s[2])),i.uPalSize.value=e.size}_alloc(){let t=Math.max(1,Math.round(this.look.pixelSize)),e=Math.ceil(this.out.w/t),i=Math.ceil(this.out.h/t);this.low={w:e,h:i,ps:t},[this.rtScene,this.rtHalfA,this.rtHalfB,this.rtQA,this.rtQB,this.rtPix,this.rtMirror].forEach(h=>h&&h.dispose()),this.rtMirror=new Dn(e,i,{minFilter:Ve,magFilter:Ve,generateMipmaps:!1,type:Ls,depthBuffer:!0}),te.uMirror.value=this.rtMirror.texture;let s={minFilter:Ve,magFilter:Ve,generateMipmaps:!1};this.rtScene=new Dn(e,i,{...s,type:Ls,count:2,depthBuffer:!0}),this.rtScene.depthTexture=new Go(e,i);let r={minFilter:gi,magFilter:gi,generateMipmaps:!1,type:Ls,depthBuffer:!1},o=Math.max(1,Math.ceil(e/2)),a=Math.max(1,Math.ceil(i/2)),l=Math.max(1,Math.ceil(o/2)),c=Math.max(1,Math.ceil(a/2));this.rtHalfA=new Dn(o,a,r),this.rtHalfB=new Dn(o,a,r),this.rtQA=new Dn(l,c,r),this.rtQB=new Dn(l,c,r),this.rtPix=new Dn(e,i,{...s,depthBuffer:!1}),this.mComposite.uniforms.uRes.value.set(e,i),this.mUpscale.uniforms.uLow.value.set(e,i),this.mUpscale.uniforms.uPixel.value=t}_updateCamera(){let t=this.view,e=this.camera,i=this.low,s=t.size/t.zoom,r=s*i.w/i.h;e.left=-r/2,e.right=r/2,e.top=s/2,e.bottom=-s/2,e.near=.5,e.far=160,e.updateProjectionMatrix();let o=li.degToRad(t.azimuth),a=li.degToRad(t.elevation),l=new $(Math.sin(o)*Math.cos(a),Math.sin(a),Math.cos(o)*Math.cos(a));if(e.position.copy(t.target).addScaledVector(l,70),e.up.set(0,1,0),e.lookAt(t.target),e.updateMatrixWorld(),t.snap){let c=s/i.h,h=new $().setFromMatrixColumn(e.matrixWorld,0),u=new $().setFromMatrixColumn(e.matrixWorld,1),f=e.position.dot(h),m=e.position.dot(u);e.position.addScaledVector(h,Math.round(f/c)*c-f).addScaledVector(u,Math.round(m/c)*c-m),e.updateMatrixWorld()}this.depthRange=e.far-e.near}_pass(t,e){this._quad.material=t,this.renderer.setRenderTarget(e),this.renderer.render(this._quadScene,this._quadCam)}_blur(t,e,i){let s=this.mBlur.uniforms;s.uSize.value.set(t.width,t.height),s.tSrc.value=t.texture,s.uDir.value.set(i,0),this._pass(this.mBlur,e),s.tSrc.value=e.texture,s.uDir.value.set(0,i),this._pass(this.mBlur,t)}raycaster(t,e){let i=new Jc;return i.setFromCamera(new jt(t*2-1,-(e*2-1)),this.camera),i}prepareScene(t){t.updateMatrixWorld(!0);let e=new $,i=s=>{for(let r=s;r;r=r.parent)if(r.userData?.noMirror)return!0;return!1};t.traverse(s=>{if(!s.material)return;Dg(s);let r=Array.isArray(s.material)?s.material:[s.material];if(r.some(l=>l?.userData?.mirror)){s.layers.set(1);return}if(!s.isMesh||s.isInstancedMesh||!s.geometry)return;s.geometry.boundingSphere||s.geometry.computeBoundingSphere(),s.getWorldScale(e);let o=(s.geometry.boundingSphere?.radius??1)*Math.max(e.x,e.y,e.z),a=r.some(l=>l?.emissive&&l.emissive.getHex()!==0&&(l.emissiveIntensity??0)>.5);o<.12&&!a&&(s.castShadow=!1),s.layers.mask===1&&!a&&(o<.2||i(s))&&s.layers.set(2)})}async prepare(t,e=!1){let i=this.renderer,s=new Set,r=[];this._updateCamera(),i.setRenderTarget(this.rtScene);let o=a=>{if(!(a.isMesh||a.isPoints||a.isLine||a.isSprite)||!a.layers.test(this.camera.layers))return;let l=a.material.uuid+!!a.isInstancedMesh+!!a.instanceColor;s.has(l)||(s.add(l),r.push(i.compileAsync(a,this.camera,t)))};if(e?t.traverse(o):t.traverseVisible(o),!e)for(let[a,l]of[[this.mBright,this.rtHalfA],[this.mBlur,this.rtHalfB],[this.mDown,this.rtQA],[this.mComposite,this.rtPix],[this.mUpscale,null]])this._quad.material=a,i.setRenderTarget(l),r.push(i.compileAsync(this._quadScene,this._quadCam));if(i.setRenderTarget(null),await Promise.all(r),!i.extensions.has("KHR_parallel_shader_compile"))for(let a of i.info.programs)a.tried||(a.tried=!0,a.getUniforms(),await new Promise(l=>setTimeout(l)))}keep(){let t=this.renderer.info.programs;if(t.length!==this._kept){for(let e of t)e.kept||(e.kept=!0,e.usedTimes++);this._kept=t.length}}_renderMirror(t){let e=this.renderer,i=this.camera,s=this.mirrorCam,r=this.mirror.y;s.left=i.left,s.right=i.right,s.top=i.top,s.bottom=i.bottom,s.near=i.near,s.far=i.far,s.updateProjectionMatrix();let o=i.getWorldDirection(new $);o.y=-o.y,s.position.set(i.position.x,2*r-i.position.y,i.position.z),s.up.set(0,-1,0),s.lookAt(s.position.clone().add(o)),s.updateMatrixWorld(),te.uMirrorMatrix.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),te.uClipOn.value=1,te.uClipY.value=r+.02,e.setRenderTarget(this.rtMirror),e.setClearColor(0,0),e.clear(),e.render(t,s),te.uClipOn.value=0}render(t,e){let i=this.renderer,s=this.look;if(this._updateCamera(),this._frame=(this._frame||0)+1,i.shadowMap.needsUpdate=this._frame%4===1,this.mirror){let l=e?.hemi,c=l?l.intensity:0;l&&(l.intensity=c*1.5),this._renderMirror(t),l&&(l.intensity=c),te.uMirrorOn.value=1}else te.uMirrorOn.value=0;i.setRenderTarget(this.rtScene),i.setClearColor(0,0),i.clear(),i.render(t,this.camera);let r=s.bloom>.001;if(r){let l=this.mBright.uniforms;l.tColor.value=this.rtScene.textures[0],l.uSrc.value.set(this.low.w,this.low.h),l.uThreshold.value=s.bloomThreshold,this._pass(this.mBright,this.rtHalfA),this._blur(this.rtHalfA,this.rtHalfB,1),this.mDown.uniforms.tSrc.value=this.rtHalfA.texture,this.mDown.uniforms.uSize.value.set(this.rtQA.width,this.rtQA.height),this._pass(this.mDown,this.rtQA),this._blur(this.rtQA,this.rtQB,1),this._blur(this.rtQA,this.rtQB,2)}let o=this.mComposite.uniforms,a=e.post;o.tColor.value=this.rtScene.textures[0],o.tNormal.value=this.rtScene.textures[1],o.tDepth.value=this.rtScene.depthTexture,o.tBloomA.value=this.rtHalfA.texture,o.tBloomB.value=this.rtQA.texture,o.uDepthRange.value=this.depthRange,o.uOutline.value=s.outline,o.uHighlight.value=s.highlight,o.uEdge.value=s.edge,o.uBloom.value=r?s.bloom:0,o.uSkyTop.value.copy(a.skyTop),o.uSkyBottom.value.copy(a.skyBottom),o.uStars.value=a.stars,o.uTime.value=e.time,o.uFog.value=a.fog,o.uFogColor.value.copy(a.fogColor),o.uFlash.value=a.flash,o.uExposure.value=s.exposure*a.exposure,o.uContrast.value=s.contrast,o.uSaturation.value=s.saturation,o.uTint.value.copy(a.tint).convertLinearToSRGB(),o.uVignette.value=s.vignette,o.uMode.value=A_[s.quantize]??1,o.uLevels.value=s.levels,o.uDither.value=s.dither,o.uMilky.value=a.milky??0,o.uAurora.value=a.aurora??0,o.uMoon.value=a.moon??0,a.moonPos&&o.uMoonPos.value.copy(a.moonPos),o.uMoonPhase.value=a.moonPhase??.5,o.uMoonLow.value=a.moonLow??0,this._pass(this.mComposite,this.rtPix),this.mUpscale.uniforms.tPix.value=this.rtPix.texture,this._pass(this.mUpscale,null)}};function Qa(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new pe,c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m])}if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let m=n[f].index;for(let g=0;g<m.count;++g)u.push(m.getX(g)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Bg(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let m=[];for(let x=0;x<o[h].length;++x)m.push(o[h][x][f]);let g=Bg(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Bg(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new se(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,m=h.count;f<m;f++)for(let g=0;g<e;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var sh={clear:{clouds:.08,rain:0,snow:0,fog:0,wind:.25,storm:0},cloudy:{clouds:.8,rain:0,snow:0,fog:.06,wind:.45,storm:0},rain:{clouds:.92,rain:.7,snow:0,fog:.1,wind:.55,storm:0},storm:{clouds:1,rain:1,snow:0,fog:.14,wind:1,storm:1},snow:{clouds:.85,rain:0,snow:.85,fog:.12,wind:.3,storm:0},fog:{clouds:.45,rain:0,snow:0,fog:.5,wind:.08,storm:0}},w_=[{h:0,sun:"#000000",sunI:0,sky:"#3a4a86",gnd:"#1c2033",amb:.68,top:"#060815",bot:"#162050",tint:"#9fb2ff",exp:1.35,stars:1,night:1},{h:4.6,sun:"#000000",sunI:0,sky:"#3a4a86",gnd:"#1c2033",amb:.68,top:"#070a1a",bot:"#1b2558",tint:"#a4b4ff",exp:1.3,stars:1,night:1},{h:5.6,sun:"#ff8a5c",sunI:0,sky:"#6a6aa8",gnd:"#3b3040",amb:.6,top:"#1e2558",bot:"#e9876c",tint:"#ffc9b8",exp:1.15,stars:.35,night:.6},{h:6.6,sun:"#ffa86e",sunI:1.3,sky:"#a9b8e8",gnd:"#5e5048",amb:.62,top:"#4c74c8",bot:"#ffc39a",tint:"#fff0e2",exp:1,stars:0,night:.12},{h:8.5,sun:"#fff0d4",sunI:2,sky:"#bcd6ff",gnd:"#6a6650",amb:.68,top:"#4f8fe6",bot:"#cde6ff",tint:"#ffffff",exp:1,stars:0,night:0},{h:12,sun:"#fffaf0",sunI:2.25,sky:"#c4dbff",gnd:"#6e6a52",amb:.72,top:"#4489e8",bot:"#d2eaff",tint:"#ffffff",exp:1,stars:0,night:0},{h:16,sun:"#ffeccc",sunI:2.1,sky:"#c2d6f6",gnd:"#6e6450",amb:.68,top:"#4a86e0",bot:"#d8e6f8",tint:"#fffaf2",exp:1,stars:0,night:0},{h:18.1,sun:"#ffb46a",sunI:1.7,sky:"#c4a9c6",gnd:"#6a4c3c",amb:.6,top:"#5a72c2",bot:"#ffb98c",tint:"#ffe6cc",exp:1,stars:0,night:.05},{h:19.1,sun:"#ff7444",sunI:.5,sky:"#7c6a9e",gnd:"#3c2c35",amb:.55,top:"#2d3678",bot:"#ff8c68",tint:"#ffc4b4",exp:1.08,stars:.15,night:.45},{h:20.3,sun:"#000000",sunI:0,sky:"#3e4884",gnd:"#20233a",amb:.62,top:"#0d1232",bot:"#373c78",tint:"#a0b0ff",exp:1.25,stars:.8,night:.92},{h:24,sun:"#000000",sunI:0,sky:"#3a4a86",gnd:"#1c2033",amb:.68,top:"#060815",bot:"#162050",tint:"#9fb2ff",exp:1.35,stars:1,night:1}],Og=["sun","sky","gnd","top","bot","tint"],Fg=["sunI","amb","exp","stars","night"],rh=w_.map(n=>{let t={h:n.h};return Og.forEach(e=>t[e]=new _t(n[e])),Fg.forEach(e=>t[e]=n[e]),t}),Jn=n=>new _t(n),Ln={moon:Jn("#9fb4ff"),overTopDay:Jn("#7f8a9c"),overBotDay:Jn("#b8c0cc"),overTopNight:Jn("#0c0e16"),overBotNight:Jn("#20242f"),overSkyDay:Jn("#9aa4b4"),overSkyNight:Jn("#2a3040"),fogDay:Jn("#d3d8df"),fogNight:Jn("#2a3042"),grade:Jn("#dfe5ee"),white:Jn("#f4f6fb"),rainGrey:Jn("#a3abba"),stormGrey:Jn("#5f6676"),rainDay:Jn("#c3d0e2"),rainNight:Jn("#4a5778")},M_=new $(Math.sin(-.35)*Math.cos(.87),Math.sin(.87),Math.cos(-.35)*Math.cos(.87)).normalize(),oh=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function b_(n,t){n=(n%24+24)%24;let e=0;for(;e<rh.length-2&&n>=rh[e+1].h;)e++;let i=rh[e],s=rh[e+1],r=(n-i.h)/(s.h-i.h);return r=r*r*(3-2*r),Og.forEach(o=>t[o].lerpColors(i[o],s[o],r)),Fg.forEach(o=>t[o]=i[o]+(s[o]-i[o])*r),t}function __(n,t){let e=li.clamp((n-6)/13.399999999999999,0,1),i=li.degToRad(5+Math.sin(Math.PI*e)*50),s=li.degToRad(-50+190*e);return t.set(Math.sin(s)*Math.cos(i),Math.sin(i),Math.cos(s)*Math.cos(i))}var ah=class{constructor(){this.hour=10,this.cycle=!1,this.dayLength=150,this.tween=null,this.weather="clear",this.target={...sh.clear},this.cur={...sh.clear},this.wet=0,this.snowCover=0,this.lamps=0,this.lampsOverride=null,this.flash=0,this._flash2=0,this.fireflies=0,this.night=0,this.daylight=1,this.time=0,this.nextBolt=2,this.onThunder=null,this.windDir=new jt(.85,.53).normalize(),this.center=new $,this.k={sun:new _t,sky:new _t,gnd:new _t,top:new _t,bot:new _t,tint:new _t,sunI:0,amb:0,exp:1,stars:0,night:0},this.post={skyTop:new _t,skyBottom:new _t,stars:0,fog:0,fogColor:new _t,flash:0,tint:new _t(1,1,1),exposure:1,milky:0,aurora:0,moon:0,moonPos:new jt(.82,.8)},this.sky={milky:0,aurora:0,moon:.9,moonPos:[.82,.8]},this.auroraOn=!1,this._aurora=0,this.key=new Ko("#ffffff",2),this.key.castShadow=!0,this.key.shadow.mapSize.set(2048,2048),this.key.shadow.bias=-6e-4,this.key.shadow.normalBias=.04,this.hemi=new Kc("#c4dbff","#6e6a52",.7),this.group=new le,this.group.add(this.key,this.key.target,this.hemi),this.fx=null,this._v=new $,this._c1=new _t,this._c2=new _t}attach(t,e){this.info=e,t.add(this.group),this.fx&&(this.group.remove(this.fx.group),this.fx.dispose()),this.fx=N_(e),this.group.add(this.fx.group);let i=e.size*.8;Object.assign(this.key.shadow.camera,{left:-i,right:i,top:i,bottom:-i,near:1,far:90}),this.key.shadow.camera.updateProjectionMatrix()}setWeather(t,e=!1){sh[t]&&(this.weather=t,this.target={...sh[t]},e&&(this._snap=!0,this.cur={...this.target},this.wet=this.cur.rain>.15?1:0,this.snowCover=this.cur.snow>.2?1:0))}setHour(t){this.tween=null,this.hour=(t%24+24)%24,this._snap=!0}goToHour(t,e=2.8){let i=this.hour,s=((t-i)%24+24)%24;s<.02||(this.tween={from:i,dist:s,t:0,dur:Math.max(.4,e*(.45+s/24))})}update(t){if(this.time+=t,this.tween){let p=this.tween;p.t=Math.min(1,p.t+t/p.dur);let d=p.t<.5?4*p.t**3:1-(-2*p.t+2)**3/2;this.hour=(p.from+p.dist*d)%24,p.t>=1&&(this.tween=null)}else this.cycle&&(this.hour=(this.hour+t*24/this.dayLength)%24);let e=this.cur,i=this.target,s=1-Math.exp(-t*.9);for(let p in i)e[p]+=(i[p]-e[p])*s;let r=e.rain>.15;this.wet+=((r?1:0)-this.wet)*(1-Math.exp(-t*(r?.6:.12))),e.snow>.2?this.snowCover=Math.min(1,this.snowCover+t*.11*e.snow):this.snowCover=Math.max(0,this.snowCover-t*.05);let o=b_(this.hour,this.k);this.night=o.night,this.daylight=1-o.night;let a=(.55+.3*e.rain+.1*e.storm)*e.clouds,l=o.sunI*(1-a)*(1-.35*e.fog),c=.65*oh(.55,.95,o.night)*(1-.85*e.clouds),h=o.sunI>.02,u=h?__(this.hour,this._v):this._v.copy(M_);this.key.position.copy(this.center).addScaledVector(u,40),this.key.target.position.copy(this.center),this.key.color.copy(h?o.sun:Ln.moon),this.key.intensity=h?l:c,this._c1.lerpColors(Ln.overSkyDay,Ln.overSkyNight,o.night),this.hemi.color.copy(o.sky).lerp(this._c1,e.clouds*.6),this.hemi.groundColor.copy(o.gnd),this.hemi.intensity=o.amb*(1+.35*e.clouds+.25*e.snow)*(1-.3*e.storm)+this.flash*1.6,e.storm>.6&&(this.nextBolt-=t,this.nextBolt<=0&&(this.flash=1,this._flash2=.12+Math.random()*.1,this.nextBolt=3.5+Math.random()*7,this.onThunder?.(.35+Math.random()*1.4,.6+Math.random()*.4),this.fx?.bolt())),this._flash2>0&&(this._flash2-=t,this._flash2<=0&&(this.flash=Math.max(this.flash,.75))),this.flash*=Math.exp(-t*10);let f=o.night+e.clouds*.22+e.storm*.2+e.fog*.15,m=this.lampsOverride??oh(.3,.6,f);this.lamps=this._snap?m:this.lamps+(m-this.lamps)*(1-Math.exp(-t*2.2)),this._snap=!1,this.fireflies=o.night*(1-e.rain)*(1-e.snow)*(1-e.storm)*(1-.6*e.fog);let g=this.post;this._c1.lerpColors(Ln.overTopDay,Ln.overTopNight,o.night),this._c2.lerpColors(Ln.overBotDay,Ln.overBotNight,o.night),g.skyTop.copy(o.top).lerp(this._c1,e.clouds*.85).multiplyScalar(1-.35*e.storm),g.skyBottom.copy(o.bot).lerp(this._c2,e.clouds*.85).multiplyScalar(1-.3*e.storm),g.stars=o.stars*(1-e.clouds)*(1-e.fog),g.fog=e.fog*.8,this._c1.lerpColors(Ln.fogDay,Ln.fogNight,o.night),g.fogColor.copy(g.skyBottom).lerp(this._c1,.75),g.flash=this.flash,g.tint.copy(o.tint).lerp(Ln.grade,e.clouds*.45),g.exposure=o.exp;let x=(1-e.clouds*.9)*(1-e.fog);g.milky=(this.sky.milky||0)*o.stars*x,this._aurora+=((this.auroraOn||this.sky.aurora>0?1:0)-this._aurora)*(1-Math.exp(-t*.8)),g.aurora=this._aurora*Math.max(this.sky.aurora||0,this.auroraOn?1:0)*oh(.5,.9,o.night)*x,g.moon=(this.sky.moon??0)*oh(.45,.85,o.night)*(1-e.clouds*.95)*(1-e.fog*.8),g.moonPos.fromArray(this.sky.moonPos||[.82,.8]),te.uSkyRefl.value.copy(g.skyBottom).lerp(g.skyTop,.35),te.uTime.value=this.time,te.uWind.value.set(this.windDir.x,0,this.windDir.y),te.uWindStrength.value=e.wind,te.uSnow.value=this.snowCover,te.uWet.value=this.wet,te.uRain.value=e.rain,te.uCloudShadow.value=e.clouds*(1-o.night)*.6,te.uCloudOffset.value.x-=this.windDir.x*t*(.02+e.wind*.06),te.uCloudOffset.value.y-=this.windDir.y*t*(.02+e.wind*.06),te.uLamps.value=this.lamps,te.uDaylight.value=this.daylight,te.uGlint.value.copy(o.sun).multiplyScalar(o.sunI*(1-e.clouds)*.9),this.fx?.update(this,t)}},E_=`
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
`,S_=`
uniform vec3 uColor;
varying float vOn;
void main() {
  if (vOn < 0.5) discard;
  gl_FragColor = vec4(uColor, 0.36);
  gNormal = vec4(0.0);
}
`,T_=`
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
`,R_=`
uniform vec3 uColor;
varying float vOn;
varying float vT;
void main() {
  if (vOn < 0.5) discard;
  gl_FragColor = vec4(uColor, 0.8 - vT * 2.5);
  gNormal = vec4(0.0);
}
`,C_=`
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
`,I_=`
uniform vec3 uColor;
varying float vOn;
void main() {
  if (vOn < 0.5) discard;
  gl_FragColor = vec4(uColor, 0.95);
  gNormal = vec4(0.0);
}
`,k_=`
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
`,P_=`
varying float vA;
void main() {
  if (vA < 0.02) discard;
  gl_FragColor = vec4(vec3(1.0, 0.92, 0.45) * 7.0 * vA, 1.0);
  gNormal = vec4(0.0);
}
`,D_=`
void main() { gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }
`,L_=`
uniform float uOn;
void main() {
  if (uOn < 0.05) discard;
  gl_FragColor = vec4(vec3(0.85, 0.82, 1.0) * 9.0 * uOn, 1.0);
  gNormal = vec4(0.0);
}
`;function V0(n,t,e){let i=new pe,s=new Float32Array(n*3),r=new Float32Array(n*t);for(let o=0;o<n;o++){e&&s.set(e(o),o*3);for(let a=0;a<t;a++)r[o*t+a]=Math.random()}return i.setAttribute("position",new se(s,3)),i.setAttribute("aSeed",new se(r,t)),i}function U_(n){let t=[],e=4+Math.floor(n()*4);for(let r=0;r<e;r++){let o=.45+n()*.55,a=new on(o,1);a.scale(1,.72,1),a.translate((r-e/2)*.58+(n()-.5)*.3,(n()-.3)*.25+o*.2,(n()-.5)*.6),t.push(a)}let i=Qa(t,!1),s=i.attributes.position;for(let r=0;r<s.count;r++)s.getY(r)<0&&s.setY(r,s.getY(r)*.3);return i}function N_(n){let t=new le,e=n.size,i={cx:0,cz:0,w:e,d:e,top:n.top+7,bottom:n.bottom,snowScale:1.7,splash:!0,...n.weather||{}},s=[],r=A=>(A.frustumCulled=!1,t.add(A),s.push(A.geometry,A.material),A),o={uTime:te.uTime,uWind:te.uWind,uWindStrength:te.uWindStrength},a=2200,l=new pe;l.setAttribute("position",new se(new Float32Array(a*6),3));let c=new Float32Array(a*8),h=new Float32Array(a*2);for(let A=0;A<a;A++){let U=[Math.random(),Math.random(),Math.random(),Math.random()];c.set(U,A*8),c.set(U,A*8+4),h[A*2+1]=1}l.setAttribute("aSeed",new se(c,4)),l.setAttribute("aEnd",new se(h,1));let u=tn({vertexShader:E_,fragmentShader:S_,uniforms:{...o,uAmount:{value:0},uColor:{value:new _t},uArea:{value:new jt(i.w,i.d)},uCenter:{value:new jt(i.cx,i.cz)},uTop:{value:i.top},uBottom:{value:i.bottom},uLen:{value:.2}}}),f=r(new Ya(l,u)),m=i.splash?520:1,g=V0(m,3,()=>{let A=i.cx+(Math.random()-.5)*i.w*.98,U=i.cz+(Math.random()-.5)*i.d*.98;return i.splash?[A,n.surfaceAt(A,U)+.03,U]:[0,-999,0]}),x=tn({vertexShader:T_,fragmentShader:R_,uniforms:{uTime:te.uTime,uAmount:{value:0},uColor:{value:new _t}}}),p=r(new ai(g,x)),d=V0(2200,4),w=tn({vertexShader:C_,fragmentShader:I_,uniforms:{...o,uAmount:{value:0},uColor:{value:new _t},uArea:{value:new jt(i.w*i.snowScale,i.d*i.snowScale)},uCenter:{value:new jt(i.cx,i.cz)},uTop:{value:i.top+(n.weather?0:1)},uBottom:{value:i.bottom-(n.weather?0:3)}}}),y=r(new ai(d,w)),v=V0(70,4,()=>{for(let A=0;A<40;A++){let U=(Math.random()-.5)*e*.9,O=(Math.random()-.5)*e*.9;if(!n.isLand||n.isLand(U,O))return[U,n.surfaceAt(U,O)+.3+Math.random()*1.3,O]}return[0,-999,0]}),E=tn({vertexShader:k_,fragmentShader:P_,uniforms:{uTime:te.uTime,uAmount:{value:0}},blending:is}),_=r(new ai(v,E)),S=new Float32Array(360),k=new pe;k.setAttribute("position",new se(S,3));let b=tn({vertexShader:D_,fragmentShader:L_,uniforms:{uOn:{value:0}},blending:is}),M=r(new Ya(k,b));M.visible=!1;let D=0,L=()=>{let A=0,U=(lt,wt)=>{A>=60||(S.set([lt.x,lt.y,lt.z,wt.x,wt.y,wt.z],A*6),A++)},O=Math.random()*Math.PI*2,H=e*(.15+Math.random()*.35),z=i.cx+Math.cos(O)*H*(i.w/e),Y=i.cz+Math.sin(O)*H*(i.d/e),W=n.surfaceAt(z,Y),I=new $(z+(Math.random()-.5)*3,n.top+9,Y+(Math.random()-.5)*3),V=16,X=I.clone(),Z=[];for(let lt=1;lt<=V;lt++){let wt=lt/V,At=new $(I.x+(z-I.x)*wt+(Math.random()-.5)*.9*(1-wt*.6),I.y+(W-I.y)*wt,I.z+(Y-I.z)*wt+(Math.random()-.5)*.9*(1-wt*.6));U(X,At),Z.push(At),X=At}for(let lt=0;lt<3;lt++){let wt=Z[2+Math.floor(Math.random()*8)].clone(),At=new $((Math.random()-.5)*1.2,-.7-Math.random()*.4,(Math.random()-.5)*1.2);for(let Ct=0;Ct<4;Ct++){let ht=wt.clone().addScaledVector(At,.55).add(new $((Math.random()-.5)*.4,0,(Math.random()-.5)*.4));U(wt,ht),wt=ht}}S.fill(0,A*6),k.attributes.position.needsUpdate=!0,k.setDrawRange(0,A*2),D=.32},K=7,N=()=>(K=K*16807%2147483647)/2147483647,q=xe("#f4f6fb",{noise:.04,snow:0,wet:0});s.push(q);let F=[],T=9;for(let A=0;A<T;A++){let U=U_(N);s.push(U);let O=new Oe(U,q);O.castShadow=!1,O.receiveShadow=!1,t.add(O),F.push({mesh:O,a:li.degToRad(225+(A/(T-1)-.5)*200+(N()-.5)*12),r:e*(.66+N()*.24),y:n.top+1.5+N()*2.8,size:.9+N()*.8,th:.04+A*5%T/T*.75,ph:N()*10,s:0})}return{group:t,bolt:L,dispose(){s.forEach(A=>A.dispose())},update(A,U){let O=A.cur;D=Math.max(0,D-U),M.visible=D>0,b.uniforms.uOn.value=D>0?Math.min(1,A.flash*1.3)*(.6+.4*Math.sin(D*90)):0,f.visible=O.rain>.01,u.uniforms.uAmount.value=O.rain,u.uniforms.uColor.value.lerpColors(Ln.rainNight,Ln.rainDay,A.daylight),p.visible=O.rain>.01,x.uniforms.uAmount.value=O.rain,x.uniforms.uColor.value.lerpColors(Ln.rainNight,Ln.rainDay,A.daylight),y.visible=O.snow>.01,w.uniforms.uAmount.value=O.snow,w.uniforms.uColor.value.setScalar(.35+.65*A.daylight).add(A.post.skyBottom.clone().multiplyScalar(.1)),_.visible=A.fireflies>.01,E.uniforms.uAmount.value=A.fireflies,q.color.copy(Ln.white).lerp(Ln.rainGrey,Math.min(1,O.rain*.8+O.snow*.3)).lerp(Ln.stormGrey,O.storm*.8);for(let H of F){let z=O.clouds>H.th?1:0;H.s+=(z-H.s)*(1-Math.exp(-U*1.2)),H.mesh.visible=H.s>.02,H.mesh.scale.setScalar(H.size*Math.max(H.s,.001));let Y=H.a+Math.sin(A.time*.04+H.ph)*.18;H.mesh.position.set(Math.cos(Y)*H.r,H.y+Math.sin(A.time*.3+H.ph)*.05,Math.sin(Y)*H.r)}}}}function en(n=1){let t=n>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Zn(n=0){let t=(e,i)=>{let s=Math.imul(e,374761393)+Math.imul(i,668265263)+Math.imul(n,1442695041)|0;return s=Math.imul(s^s>>>13,1274126177),s^=s>>>16,(s>>>0)/4294967296};return(e,i)=>{let s=Math.floor(e),r=Math.floor(i),o=e-s,a=i-r,l=o*o*(3-2*o),c=a*a*(3-2*a),h=t(s,r),u=t(s+1,r),f=t(s,r+1),m=t(s+1,r+1);return h+(u-h)*l+(f-h)*c+(h-u-f+m)*l*c}}var fe=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function $e(n,t){let e=new _t(t),i=n.attributes.position.count,s=new Float32Array(i*3);for(let r=0;r<i;r++)s.set([e.r,e.g,e.b],r*3);return n.setAttribute("color",new se(s,3)),n}function B_(n){let t=n.index?n.toNonIndexed():n;for(let e of Object.keys(t.attributes))e!=="position"&&e!=="normal"&&e!=="color"&&t.deleteAttribute(e);return t}function Un(n){return Qa(n.map(B_),!1)}function Ja(n,t,e=1){let i=n.attributes.position,s=Zn(e);for(let r=0;r<i.count;r++){let o=i.getX(r),a=i.getY(r),l=i.getZ(r),c=o*12.9898+a*78.233+l*37.719;i.setXYZ(r,o+(s(c,1.3)-.5)*t,a+(s(c,7.1)-.5)*t,l+(s(c,3.7)-.5)*t)}return n}function oe(n,t,{cast:e=!0,receive:i=!0}={}){let s=new Oe(n,t);return s.castShadow=e,s.receiveShadow=i,s}function rs(n,t,{color:e="#ffbe6b",power:i=2.6,distance:s=4.5}={}){let r=new Xo(e,0,s,2);return r.position.copy(t),r.userData.power=i,r.userData.phase=Math.random()*10,n.add(r),r}function zg(n,t){for(let e of n){let i=1+Math.sin(t.time*9+e.userData.phase)*.04+Math.sin(t.time*23+e.userData.phase*3)*.03;e.intensity=e.userData.power*t.lamps*i}}function Hg({size:n,level:t=0,heightAt:e,segments:i=64,edgeCells:s=40,base:r=-3,shallow:o,deep:a,foam:l,deepAt:c=1.1,wall:h=["#4aa6d6","#1d4c86"],reflect:u=.32}){let f=n/2,m=i,g=[],x=[],p=[];for(let L=0;L<=m;L++)for(let K=0;K<=m;K++){let N=-f+n*L/m,q=-f+n*K/m;g.push(N,t,q),x.push(t-e(Math.min(f-.001,Math.max(-f+.001,N)),Math.min(f-.001,Math.max(-f+.001,q))))}for(let L=0;L<m;L++)for(let K=0;K<m;K++){let N=L*(m+1)+K,q=N+1,F=N+m+1,T=F+1;p.push(N,q,T,N,T,F)}let d=new pe;d.setAttribute("position",new ee(g,3)),d.setAttribute("aDepth",new ee(x,1)),d.setIndex(p),d.computeVertexNormals();let w=oe(d,xe("#ffffff",{water:!0,transparent:!0,shallow:o,deep:a,foam:l,deepAt:c,noise:0,snow:0,wet:0,mirror:u>0,reflect:u}),{cast:!1,receive:!0});w.renderOrder=1;let y=[],v=[],E=[],_=new _t(h[0]),S=new _t(h[1]),k=s,b=n/k,M=(L,K,N,q,F)=>{let T=(L+N)/2,A=(K+q)/2,U=.02,O=e(T-F[0]*U,A-F[2]*U);if(O>=t-.001)return;let H=F[0]*.004,z=F[2]*.004,Y=Math.min(1,(t-O)/(t-r)),W=_.clone().lerp(S,Y),I=[[L+H,O,K+z,W],[L+H,t,K+z,_],[N+H,t,q+z,_],[N+H,O,q+z,W]];for(let V of[0,1,2,0,2,3])y.push(I[V][0],I[V][1],I[V][2]),v.push(F[0],F[1],F[2]),E.push(I[V][3].r,I[V][3].g,I[V][3].b)};for(let L=0;L<k;L++){let K=-f+L*b,N=K+b;M(f,K,f,N,[1,0,0]),M(-f,N,-f,K,[-1,0,0]),M(N,f,K,f,[0,0,1]),M(K,-f,N,-f,[0,0,-1])}let D=new le;if(D.add(w),y.length){let L=new pe;L.setAttribute("position",new ee(y,3)),L.setAttribute("normal",new ee(v,3)),L.setAttribute("color",new ee(E,3));let K=oe(L,xe("#ffffff",{vertexColors:!0,transparent:!0,opacity:.82,noise:.05,snow:0,wet:0}),{cast:!1,receive:!1});K.renderOrder=2,D.add(K)}return D}function lh(n,t=.5,e="#8d909b"){let i=new on(t,0);return Ja(i,t*.45,Math.floor(n()*1e3)),i.scale(1,.62+n()*.35,1),i.computeVertexNormals(),$e(i,e)}function ch(n,t,e,i=["#78bb5b","#68a94f","#8bc865","#5c9a47"]){let s=[];for(let h=0;h<3;h++){let u=new Ds(.035,.26+h*.04,3,1);u.translate(0,(.26+h*.04)/2,0),u.rotateZ((h-1)*.35),u.rotateY(h*2.1),s.push(u)}let r=Un(s),o=new Gi(r,xe("#ffffff",{wind:1.1,noise:0,snow:.5,ramp:"foliage"}),t);o.castShadow=!1,o.receiveShadow=!0;let a=new Ye,l=new _t,c=0;for(let h=0;h<t*4&&c<t;h++){let u=e(n);u&&(a.position.set(u[0],u[1],u[2]),a.rotation.set(0,n()*Math.PI*2,0),a.scale.setScalar(.7+n()*.7),a.updateMatrix(),o.setMatrixAt(c,a.matrix),o.setColorAt(c,l.set(i[Math.floor(n()*i.length)])),c++)}return o.count=c,o}function hh(n,t,e,i=["#f4f1ea","#ffd85c","#ff8fb1","#b58cff"]){let s=new we(.07,.07,.07);s.translate(0,.14,0);let r=new Gi(s,xe("#ffffff",{wind:.8,noise:0,snow:.3}),t);r.castShadow=!1;let o=new Ye,a=new _t,l=0;for(let c=0;c<t*4&&l<t;c++){let h=e(n);h&&(o.position.set(h[0],h[1],h[2]),o.updateMatrix(),r.setMatrixAt(l,o.matrix),r.setColorAt(l,a.set(i[Math.floor(n()*i.length)])),l++)}return r.count=l,r}function sr(n="#ffc36b",t=5,e="#2a3247"){return xe(e,{emissive:n,emissiveIntensity:t,lamp:!0,noise:0,snow:0,wet:0})}function Vg({w:n=2,d:t=1.6,h:e=1.05,wall:i="#efe5d2",roof:s="#b8483a",trim:r="#5e3f2b",stone:o="#8b8d96",glow:a="#ffc36b"}={}){let l=new le,c=xe(i,{noise:.1}),h=xe(s,{noise:.16,noiseScale:4}),u=xe(r,{noise:.1}),f=xe(o,{noise:.25,noiseScale:5}),m=sr(a),g=oe(new we(n+.14,.16,t+.14),f);g.position.y=.08;let x=oe(new we(n,e,t),c);x.position.y=e/2+.08,l.add(g,x);let p=e+.08,d=.62,w=.2,y=t/2*Math.tan(d),v=(t/2+w)/Math.cos(d);for(let A of[-1,1]){let U=oe(new we(n+w*2,.1,v),h);U.rotation.x=A*d;let O=(t/2+w)/2;U.position.set(0,p+y-O*Math.tan(d)+.05,A*O),l.add(U)}let E=[],_=[],S=n/2,k=t/2,b=p,M=p+y;E.push(S,b,k,S,b,-k,S,M,0,-S,b,-k,-S,b,k,-S,M,0),_.push(1,0,0,1,0,0,1,0,0,-1,0,0,-1,0,0,-1,0,0);let D=new pe;D.setAttribute("position",new ee(E,3)),D.setAttribute("normal",new ee(_,3)),l.add(oe(D,c));let L=oe(new we(.06,.62,.34),u);L.position.set(n/2+.02,.39,t*.18),l.add(L);let K=(A,U,O,H)=>{let z=oe(new we(.36,.36,.05),u),Y=oe(new we(.26,.26,.06),m,{cast:!1});z.position.set(A,U,O),Y.position.set(A,U,O),z.rotation.y=Y.rotation.y=H,l.add(z,Y)};K(n/2+.02,.62,-t*.2,Math.PI/2),K(-n*.22,.62,t/2+.02,0),K(n*.22,.62,t/2+.02,0);let N=[new $(n/2+.5,.7,-t*.2),new $(0,.6,t/2+.55)],q=oe(new we(.26,.7,.26),f);q.position.set(-n*.28,p+y*.65,-t*.2),l.add(q);let F=new $(-n*.28,p+y*.65+.4,-t*.2),T=oe(new we(.1,.12,.1),m,{cast:!1});return T.position.set(n/2+.08,.8,t*.18+.3),l.add(T),N.push(new $(n/2+.35,.85,t*.18+.3)),{group:l,smoke:F,lights:N}}function G0({x0:n,x1:t,z:e,deck:i=.42,width:s=.95,bottom:r=-1.4}){let o=[],l=["#a77c52","#9a7049","#b0865a"];for(let c=n,h=0;c<t-.001;c+=.2,h++){let u=new we(.18400000000000002,.07,s);u.translate(c+.2/2,i,e),o.push($e(u,l[h%3]))}for(let c=n+.1;c<=t;c+=.9)for(let h of[-1,1]){let u=new je(.06,.07,i-r+.15,6);u.translate(c,(i+r)/2+.07,e+h*(s/2-.05)),o.push($e(u,"#6b4a33"))}return oe(Un(o),xe("#ffffff",{vertexColors:!0,noise:.12,noiseScale:5}))}function Gg(n,{count:t=34,color:e="#d2d5dc"}={}){let i=new pe;i.setAttribute("position",new se(new Float32Array(t*3),3));let s=new Float32Array(t*2);for(let a=0;a<t;a++)s.set([a/t,Math.random()],a*2);i.setAttribute("aSeed",new se(s,2));let r=tn({vertexShader:`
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
      }`,uniforms:{uTime:te.uTime,uWind:te.uWind,uWindStrength:te.uWindStrength,uDaylight:te.uDaylight,uOrigin:{value:n.clone()},uColor:{value:new _t(e)},uOn:{value:1}}}),o=new ai(i,r);return o.frustumCulled=!1,o}function Wg(n){n.updateMatrixWorld(!0);let t=new Re().copy(n.matrixWorld).invert(),e=new Map,i=[];n.traverse(s=>{if(s===n||!s.isMesh||s.isInstancedMesh||Array.isArray(s.material))return;for(let a=s;a&&a!==n;a=a.parent)if(a.userData.keep)return;let r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();r.applyMatrix4(new Re().multiplyMatrices(t,s.matrixWorld)),e.has(s.material)||e.set(s.material,{geos:[],cast:!1,receive:!1});let o=e.get(s.material);o.geos.push(r),o.cast||=s.castShadow,o.receive||=s.receiveShadow,i.push(s)});for(let s of i)s.parent.remove(s);for(let[s,r]of e){let o=!!s.vertexColors,a=r.geos.map(h=>{for(let u of Object.keys(h.attributes))u!=="position"&&u!=="normal"&&!(o&&u==="color")&&h.deleteAttribute(u);if(h.attributes.normal||h.computeVertexNormals(),o&&!h.attributes.color){let u=new Float32Array(h.attributes.position.count*3).fill(1);h.setAttribute("color",new se(u,3))}return h}),l=a.length===1?a[0]:Qa(a,!1);if(!l)continue;let c=new Oe(l,s);c.castShadow=r.cast,c.receiveShadow=r.receive,n.add(c)}return n}function qg(n){n.traverse(t=>{t.geometry?.dispose?.();let e=t.material;Array.isArray(e)?e.forEach(i=>i.dispose()):e?.dispose?.()})}var Hr=$,O_=new Hr(0,1,0);function Nn(n,t,e,i,s,r=6){let o=new Hr().subVectors(t,n),a=o.length(),l=new je(i,e,a,r,1);return l.translate(0,a/2,0),l.applyQuaternion(new ss().setFromUnitVectors(O_,o.normalize())),l.translate(n.x,n.y,n.z),$e(l,s)}function Yg({L:n=1.3,W:t=1.04,H:e=.7,fabric:i="#dba640",fly:s="#c98f2c",trim:r="#4a3a2e",glow:o="#ffb45c"}={}){let a=new le,l=xe(i,{noise:.06,emissive:o,emissiveIntensity:.75,lamp:!0}),c=xe(s,{noise:.06,emissive:o,emissiveIntensity:.55,lamp:!0}),h=xe("#3a2a1c",{noise:0,emissive:"#ffb25e",emissiveIntensity:2.9,lamp:!0,snow:0,wet:0}),u=xe(r,{noise:.05}),f=Math.atan2(e,t/2),m=Math.hypot(e,t/2);for(let y of[-1,1]){let v=oe(new we(n+.1,.045,m+.05),y>0?c:l);v.rotation.x=y*f,v.position.set(0,e/2+.01,y*t/4),a.add(v)}let g=oe(new we(n+.16,.06,.07),u);g.position.y=e+.03,a.add(g);let x=(y,v,E,_=0)=>{let S=new pe,k=Math.sign(y),b=k>0?[y,_,v,y,_,-v,y,_+E,0]:[y,_,-v,y,_,v,y,_+E,0];return S.setAttribute("position",new ee(b,3)),S.setAttribute("normal",new ee([k,0,0,k,0,0,k,0,0],3)),S};a.add(oe(x(-n/2,t/2-.01,e-.01),l)),a.add(oe(x(n/2,t/2-.01,e-.01),l));let p=oe(x(n/2+.012,t*.3,e*.78),h,{cast:!1});a.add(p);for(let y of[-1,1]){let v=oe(new we(.05,e*.42,.1),c);v.position.set(n/2+.03,e*.24,y*t*.31),v.rotation.x=y*.5,a.add(v)}let d=oe(new we(n+.02,.06,t+.02),u);d.position.y=.03,a.add(d);let w=oe(new we(.06,.12,.06),u);return w.position.set(n/2+.03,e+.05,0),a.add(w),{group:a,light:new Hr(n/2+.35,.35,0),mats:[l,c,h]}}function Xg({L:n=1.85,B:t=.44,D:e=.2,hull:i="#c63a2b",inner:s="#a8302a",rim:r="#3a2a22",wood:o="#c08d55"}={}){let c=(f,m,g)=>{let x=[],p=[];for(let w=0;w<=20;w++){let y=-1+2*w/20,v=Math.abs(y),E=t/2*f*Math.pow(Math.max(0,1-Math.pow(v,2.3)),.55),_=e+.085*Math.pow(v,4),S=.012+m+.06*Math.pow(v,6);for(let k=0;k<=8;k++){let b=k/8*Math.PI;x.push(y*n/2,_-(_-S)*Math.pow(Math.sin(b),.7),E*Math.cos(b))}}for(let w=0;w<20;w++)for(let y=0;y<8;y++){let v=w*9+y,E=v+8+1,_=v+1,S=E+1;g?p.push(v,E,_,E,S,_):p.push(v,_,E,E,_,S)}let d=new pe;return d.setAttribute("position",new ee(x,3)),d.setIndex(p),d.computeVertexNormals(),d},h=[$e(c(1,0,!1),i),$e(c(.84,.03,!0),s)];for(let f of[-1,1])for(let m=0;m<20;m++){let g=-1+2*m/20,x=-1+2*(m+1)/20,p=y=>{let v=Math.abs(y),E=t/2*.93*Math.pow(Math.max(0,1-Math.pow(v,2.3)),.55);return new Hr(y*n/2,e+.085*Math.pow(v,4)+.012,f*E)},d=p(g),w=p(x);d.distanceTo(w)<.001||h.push(Nn(d,w,.032,.032,r,4))}let u=f=>t/2*.84*Math.pow(Math.max(0,1-Math.pow(Math.abs(2*f/n),2.3)),.55);for(let[f,m,g]of[[0,.07,e-.01],[.34,.05,e-.02],[-.34,.05,e-.02],[.62,.15,e-.05],[-.6,.15,e-.05]]){let x=u(f)*2,p=new we(m,.035,x);p.translate(f,g,0),h.push($e(p,o))}return Un(h)}function Kg(n,{len:t=.8,r:e=.11,bark:i="#5f4331",cut:s="#cfa673"}={}){let r=[],o=new je(e,e*1.05,t,7,1,!1);o.rotateZ(Math.PI/2),r.push($e(o,i));for(let a of[-1,1]){let l=new je(e*.86,e*.86,.02,7);l.rotateZ(Math.PI/2),l.translate(a*t/2+a*.005,0,0),r.push($e(l,s))}return Un(r)}function Qg(n,{r:t=.34}={}){let e=[],i=["#8f8a8a","#a59f9c","#b4887a","#7d7878"];for(let a=0;a<10;a++){let l=a/10*Math.PI*2+n()*.2,c=.085+n()*.035,h=new on(c,0);Ja(h,c*.4,Math.floor(n()*1e4)),h.scale(1.15,.8,1),h.rotateY(-l),h.translate(Math.cos(l)*t,c*.5,Math.sin(l)*t),e.push($e(h,i[a%i.length]))}let r=new je(t*.82,t*.86,.04,9);r.translate(0,.02,0),e.push($e(r,"#3b3634"));let o=[];for(let a=0;a<4;a++){let l=a/4*Math.PI*2+.4,c=new Hr(Math.cos(l)*t*.85,.04,Math.sin(l)*t*.85),h=new Hr(Math.cos(l)*.04,.2,Math.sin(l)*.04);o.push(Nn(c,h,.05,.04,a%2?"#4f3828":"#5d4230",5))}return e.push(...o),Un(e)}function Jg(){let n=new le,t=new le;n.add(t);let e=new qc(1,10,6).toNonIndexed();e.scale(.26,.1,.11),e.computeVertexNormals();let i=e.attributes.position,s=new Float32Array(i.count*3),r=new _t("#1b2022"),o=new _t("#e9e8e2"),a=new _t("#cfd2d0");for(let y=0;y<i.count;y+=3){let v=(i.getY(y)+i.getY(y+1)+i.getY(y+2))/3,E=(i.getX(y)+i.getX(y+1)+i.getX(y+2))/3,_=(i.getZ(y)+i.getZ(y+1)+i.getZ(y+2))/3,S=r;v<-.01?S=o:v>.03&&Math.abs(_)>.035&&Math.floor(E*30)+Math.floor(_*30)&1&&(S=a);for(let k=0;k<3;k++)s.set([S.r,S.g,S.b],(y+k)*3)}e.setAttribute("color",new se(s,3));let l=xe("#ffffff",{vertexColors:!0,noise:0,snow:.2}),c=oe(e,l);c.position.y=.03,t.add(c);let h=oe($e(new we(.08,.05,.08),"#1b2022"),l);h.position.set(-.26,.06,0),t.add(h);let u=new le;u.position.set(.18,.06,0),t.add(u);let f=[],m=new je(.045,.055,.14,6);m.translate(0,.07,0),f.push($e(m,"#16201f"));let g=new je(.05,.05,.035,6);g.translate(0,.075,0),f.push($e(g,"#d8dad6"));let x=new on(.07,1);x.scale(1.25,.95,.9),x.translate(.03,.16,0),f.push($e(x,"#142321"));let p=new Ds(.03,.13,5);p.rotateZ(-Math.PI/2),p.translate(.15,.15,0),f.push($e(p,"#2f3438"));let d=new we(.03,.03,.13);d.translate(.06,.18,0),f.push($e(d,"#b8231f")),u.add(oe(Un(f),l));let w=[];for(let y of[-1,1]){let v=new le;v.position.set(.02,.08,y*.08);let E=oe($e(new we(.2,.025,.3),"#202628"),l);E.position.z=y*.15;let _=oe($e(new we(.14,.026,.1),"#e0e0da"),l);_.position.set(-.02,0,y*.27),v.add(E,_),v.scale.setScalar(.001),t.add(v),w.push({pivot:v,s:y})}return{group:n,body:t,head:u,wings:w}}var W0=`
float cHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float cNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(cHash(i), cHash(i + vec2(1.0, 0.0)), f.x), mix(cHash(i + vec2(0.0, 1.0)), cHash(i + vec2(1.0, 1.0)), f.x), f.y);
}
`;function Zg({width:n=.62,height:t=.8,seed:e=0}={}){let i=new Qn(1,1);i.translate(0,.5,0);let s=tn({vertexShader:`
      uniform vec3 uOrigin;
      uniform float uW;
      uniform float uH;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 right = normalize(vec3(viewMatrix[0][0], 0.0, viewMatrix[2][0]) + vec3(1e-5));
        vec3 p = uOrigin + right * position.x * uW + vec3(0.0, position.y * uH, 0.0);
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,fragmentShader:W0+`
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
      }`,uniforms:{uTime:te.uTime,uOrigin:{value:new Hr},uW:{value:n},uH:{value:t},uBright:{value:1},uSeed:{value:e}},side:Pn}),r=new Oe(i,s);return r.frustumCulled=!1,r}function jg(n,{count:t=110,burst:e=340}={}){let i=t+e,s=new pe;s.setAttribute("position",new se(new Float32Array(i*3),3));let r=new Float32Array(i*4),o=new Float32Array(i);for(let c=0;c<i;c++)r.set([Math.random(),Math.random(),Math.random(),Math.random()],c*4),o[c]=c<t?0:1;s.setAttribute("aSeed",new se(r,4)),s.setAttribute("aKind",new se(o,1));let a=tn({vertexShader:`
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
      }`,uniforms:{uTime:te.uTime,uWind:te.uWind,uWindStrength:te.uWindStrength,uOrigin:{value:n.clone()},uRate:{value:.4},uBurst:{value:-100},uLift:{value:1}},blending:is}),l=new ai(s,a);return l.frustumCulled=!1,l}function $g(n,{count:t=40}={}){let e=new pe;e.setAttribute("position",new se(new Float32Array(t*3),3));let i=new Float32Array(t*2);for(let o=0;o<t;o++)i.set([o/t,Math.random()],o*2);e.setAttribute("aSeed",new se(i,2));let s=tn({vertexShader:`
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
      }`,uniforms:{uTime:te.uTime,uWind:te.uWind,uWindStrength:te.uWindStrength,uOrigin:{value:n.clone()},uRise:{value:2.4},uColor:{value:new _t("#bfc0c4")},uGlow:{value:new _t(0,0,0)},uOn:{value:1}}}),r=new ai(e,s);return r.frustumCulled=!1,r}function t1({size:n=16,y:t=.04}={}){let e=new Qn(n,n);e.rotateX(-Math.PI/2);let i=tn({vertexShader:`
      varying vec4 vClip;
      varying vec3 vW;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vW = w.xyz;
        vClip = projectionMatrix * viewMatrix * w;
        gl_Position = vClip;
      }`,fragmentShader:W0+`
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
      }`,uniforms:{uTime:te.uTime,uMoon:{value:0},uStars:{value:0},uAurora:{value:0},uMoonPos:{value:new jt(.8,.8)}},blending:is}),s=new Oe(e,i);return s.position.y=t,s.renderOrder=2,s.frustumCulled=!1,s.layers.set(1),s}function e1({size:n=16,layers:t=[.07,.2,.36]}={}){let e=new le,i=[];return t.forEach((s,r)=>{let o=new Qn(n,n,1,1);o.rotateX(-Math.PI/2);let a=tn({vertexShader:`
        varying vec3 vW;
        void main() {
          vec4 w = modelMatrix * vec4(position, 1.0);
          vW = w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,fragmentShader:W0+`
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
        }`,uniforms:{uTime:te.uTime,uWind:te.uWind,uAmount:{value:0},uLayer:{value:r},uHalf:{value:n/2},uColor:{value:new _t(1,1,1)}},side:Pn}),l=new Oe(o,a);l.position.y=s,l.renderOrder=3+r,l.frustumCulled=!1,l.layers.set(1),i.push(a),e.add(l)}),{group:e,set(s,r){e.visible=s>.01;for(let o of i)o.uniforms.uAmount.value=s,o.uniforms.uColor.value.copy(r)}}}function n1(n=6){let t=new le,e=[];for(let s=0;s<n;s++){let r=new Qn(1,1);r.rotateX(-Math.PI/2);let o=tn({vertexShader:`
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
        }`,uniforms:{uT:{value:1},uColor:{value:new _t("#dfeceb")}}}),a=new Oe(r,o);a.visible=!1,a.layers.set(1),a.renderOrder=2,t.add(a),e.push({m:a,mat:o,t0:-100,dur:2,size:1})}let i=0;return{group:t,ring(s,r,o,a=1.1,l=2.2){let c=e[i++%e.length];c.m.position.set(s,.035,r),c.m.scale.setScalar(a),Object.assign(c,{t0:o,dur:l,size:a})},update(s,r){for(let o of e){let a=(s-o.t0)/o.dur;o.m.visible=a>=0&&a<1,o.mat.uniforms.uT.value=Math.min(Math.max(a,0),1),o.mat.uniforms.uColor.value.copy(r)}}}}function i1(n,t,e,i=.045){let s=new je(.13,.13,.025,7),r=new Gi(s,xe("#ffffff",{noise:.1,noiseScale:9,snow:.6,wet:.2}),t);r.castShadow=!1,r.receiveShadow=!0;let o=[],a=new Ye,l=new _t,c=["#4f8d3c","#5f9c45","#6ba64c","#3f7b36","#7aa84e"],h=0;for(let m=0;m<t*6&&h<t;m++){let g=e(n);g&&(a.position.set(g[0],i,g[1]),a.rotation.set(0,n()*Math.PI,0),a.scale.set(.75+n()*.7,1,.75+n()*.7),a.updateMatrix(),r.setMatrixAt(h,a.matrix),r.setColorAt(h,l.set(c[Math.floor(n()*c.length)])),n()<.16&&o.push([g[0],g[1]]),h++)}r.count=h;let u=[];for(let[m,g]of o){let x=new we(.1,.06,.1);x.translate(m,i+.04,g),u.push($e(x,"#f4f1ea"));let p=new we(.05,.03,.05);p.translate(m,i+.08,g),u.push($e(p,"#f2c94c"))}let f=u.length?oe(Un(u),xe("#ffffff",{vertexColors:!0,noise:0,snow:.5}),{cast:!1}):null;return{pads:r,flowers:f}}function s1(n){let t=n.length,e=new pe,i=new Float32Array(t*3),s=new Float32Array(t*4);n.forEach((a,l)=>{i.set(a,l*3),s.set([Math.random(),Math.random(),Math.random(),Math.random()],l*4)}),e.setAttribute("position",new se(i,3)),e.setAttribute("aSeed",new se(s,4));let r=tn({vertexShader:`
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
      }`,uniforms:{uTime:te.uTime,uAmount:{value:0}},blending:is}),o=new ai(e,r);return o.frustumCulled=!1,o}var Ee=(n,t,e)=>new $(n,t,e),Bn=n=>new _t(n);function fh(){let n=[],t=[],e=[],i=(s,r,o,a,l)=>{for(let c of[s,r,o])n.push(c.x,c.y,c.z),t.push(a.x,a.y,a.z),e.push(l.r,l.g,l.b)};return{tri:i,both(s,r,o,a,l){i(s,r,o,a,l),i(s,o,r,a,l)},leaf(s,r,o,a,l){let c=[0,1,2,3].map(h=>{let u=h*2.1+l()*1.5,f=h===3?.9:-.35;return Ee(s.x+Math.cos(u)*r*(h===3?.2:1),s.y+f*r,s.z+Math.sin(u)*r*(h===3?.2:1))});i(c[1],c[0],c[3],o,a),i(c[2],c[1],c[3],o,a),i(c[0],c[2],c[3],o,a)},limb(s,r,o,a,l){let c=Ee(0,0,0).subVectors(r,s).normalize(),h=Ee(c.y,-c.x,.01).normalize(),u=Ee(0,0,0).crossVectors(c,h),f=Bn(l);for(let m=0;m<5;m++){let g=(v,E)=>Ee(0,0,0).addScaledVector(h,Math.cos(v*1.2566)*E).addScaledVector(u,Math.sin(v*1.2566)*E),x=g(m+.5,1),p=g(m,o).add(s),d=g(m+1,o).add(s),w=g(m,a).add(r),y=g(m+1,a).add(r);this.both(p,d,w,x,f),this.both(d,y,w,x,f)}},done(){let s=new pe;return s.setAttribute("position",new ee(n,3)),s.setAttribute("normal",new ee(t,3)),s.setAttribute("color",new ee(e,3)),s}}}function Za(n,{h:t=2.6,w:e=.55,levels:i=15,arms:s=9,tone:r=["#29482f","#345a38","#426b3e"]}={}){let o=fh(),a=(n()-.5)*.08;o.limb(Ee(0,0,0),Ee(a,t*.92,0),.05,.012,"#4a382c");for(let l=0;l<i;l++){let c=l/(i-1),h=t*(.1+.86*c),u=e*Math.pow(1-c,.82)+.035,f=n()*6;for(let m=0;m<s;m++){let g=f+(m+(n()-.5)*.7)/s*Math.PI*2,x=u*(.62+n()*.55),p=Math.cos(g),d=Math.sin(g),w=x*.3+.025,y=x*(.32+n()*.3),v=a*c,E=Ee(v,h+.09,0),_=M=>Ee(v+p*x*.55-d*w*M,h-y*.35,d*x*.55+p*w*M),S=Ee(v+p*x,h-y,d*x),k=Ee(p,.75,d).normalize(),b=Bn(r[Math.floor(n()*r.length)]).multiplyScalar(.78+.4*c+n()*.12);o.both(E,_(-1),_(1),k,b.clone().multiplyScalar(.74)),o.both(_(-1),S,_(1),k,b)}}return o.done()}function or(n,{h:t=2.3,leaves:e=["#c98a35"],bits:i=210,bark:s="#8f8678",spread:r=.5}={}){let o=fh(),a=Ee((n()-.5)*.2,t*.62,(n()-.5)*.2),l=Ee(a.x*.3,t*.34,a.z*.3),c=[];o.limb(Ee(0,0,0),l,.055,.042,s),o.limb(l,a,.042,.022,s);for(let u=0;u<8;u++){let f=u*2.4+n(),m=u/7,g=r*(1-Math.abs(m-.35)*.95)*(.65+n()*.5),x=Ee(a.x*m+Math.cos(f)*g,t*(.42+.46*m)+n()*.1,a.z*m+Math.sin(f)*g);o.limb(l.clone().lerp(a,m*.8),x,.02,.009,s),c.push([x,.25+n()*.15])}let h=Ee(0,t*.6,0);for(let u=0;u<i;u++){let[f,m]=c[u%c.length],g=n()*2-1,x=n()*6.283,p=Math.sqrt(1-g*g),d=Ee(Math.cos(x)*p,g*.8,Math.sin(x)*p),w=Math.pow(n(),.4),y=f.clone().addScaledVector(d,m*w*1.15),v=y.clone().sub(h).normalize().addScaledVector(d,.8).add(Ee(0,.35,0)).normalize(),E=.62+.3*w+.22*li.clamp((y.y-t*.4)/(t*.5),0,1);o.leaf(y,.045+n()*.04,v,Bn(e[Math.floor(n()*e.length)]).multiplyScalar(E),n)}return o.done()}function r1(n,{h:t=2.2,wide:e=1,tones:i,bits:s=470,bark:r="#5b4542"}={}){let o=fh(),a=i.map(Bn),l=(n()-.5)*.3,c=Ee(l*.3,t*.18,0),h=Ee(l*.6,t*.34,0),u=[];o.limb(Ee(0,0,0),c,.082,.062,r),o.limb(c,h,.062,.05,r);let f=n()*6;for(let[d,w,y,v]of[[8,.4,.55,.125],[6,.27,.68,.135],[4,.15,.8,.13],[1,.03,.9,.12]])for(let E=0;E<d;E++){let _=f+(E+(n()-.5)*.5)/d*6.283+y*3,S=w*t*e*(.72+n()*.5),k=Ee(h.x+Math.cos(_)*S,t*(y+(n()-.5)*.12),Math.sin(_)*S);d>1&&E%2===0&&o.limb(h.clone().lerp(k,.04),k,d>6?.036:.03,.012,r),u.push([k,v*t*(.8+n()*.5)])}let m=Ee(h.x,t*.55,0),g=new on(1,0).attributes.position,x=d=>{let w=Math.min(2.999,Math.max(0,d*3)),y=Math.floor(w);return a[y].clone().lerp(a[y+1],w-y)},p=d=>(d/t-.45)/.55;for(let[d,w]of u)for(let y=0;y<g.count;y+=3){let v=[0,1,2].map(S=>Ee(0,0,0).fromBufferAttribute(g,y+S).multiplyScalar(w*.92).multiply(Ee(1,.8,1)).add(d)),E=v[0].clone().add(v[1]).add(v[2]).divideScalar(3),_=E.clone().sub(d).normalize().add(E.clone().sub(m).normalize()).add(Ee(0,.3,0)).normalize();o.tri(v[0],v[1],v[2],_,x(.24*p(E.y)+.16*_.y))}for(let d=0,w=0;d<s&&w<s*6;w++){let[y,v]=u[Math.floor(n()*u.length)],E=n()*1.75-.75,_=n()*6.283,S=Math.sqrt(Math.max(0,1-E*E)),k=Ee(Math.cos(_)*S,E,Math.sin(_)*S),b=y.clone().addScaledVector(Ee(k.x,k.y*.82,k.z),v*(.8+n()*.42));if(u.some(([D,L])=>D!==y&&b.distanceTo(D)<L*.72))continue;let M=b.clone().sub(m).normalize().add(k).add(Ee(0,.45,0)).normalize();o.leaf(b,.036+n()*.034,M,x(.24+.3*p(b.y)+.24*k.y+n()*.5).multiplyScalar(1.16),n),d++}return o.done()}function o1(n,t=5.6){let e=fh(),i=s=>Ee(Math.sin(s*2.6)*.22+s*.25,t*s,Math.sin(s*4)*.08);for(let s=0;s<8;s++)e.limb(i(s/8),i((s+1)/8),.13*(1-s/9),.13*(1-(s+1)/9),s<3?"#5e4436":"#7b5238");for(let s=0;s<17;s++){let r=.4+.6*(s/16),o=i(r),a=s*2.4+n()*.6,l=(1.3-r*.75)*(.75+n()*.45),c=o.clone().add(Ee(Math.cos(a)*l,.1+n()*.2,Math.sin(a)*l));e.limb(o,c,.035,.013,"#5e4436");for(let h=0;h<3;h++){let u=o.clone().lerp(c,.5+h*.27).add(Ee((n()-.5)*.15,.06,(n()-.5)*.15)),f=.24+n()*.14;for(let m=0;m<34;m++){let g=n()*6.283,x=Math.sqrt(n()),p=n(),d=Ee(Math.cos(g)*x,(p-.35)*(1-x*.6)*.75,Math.sin(g)*x);e.leaf(u.clone().addScaledVector(d,f*1.25),.05+n()*.035,Ee(d.x,.7+d.y,d.z).normalize(),Bn(["#31543a","#3c6440","#4c7445"][Math.floor(n()*3)]).multiplyScalar(.62+p*.5),n)}}}return e.done()}function dh({x0:n,x1:t,z0:e,z1:i,nx:s,nz:r,h:o,paint:a,noise:l=.16,ramp:c="soft",snow:h=1,steep:u=!1}){let f=[],m=[],g=[],x=new _t,p=(t-n)/s,d=(i-e)/r;for(let y=0;y<=r;y++)for(let v=0;v<=s;v++){let E=n+v*p,_=e+y*d,S=o(E,_),k=u?Math.hypot(o(E+.08,_)-S,o(E,_+.08)-S)/.08:0;a(E,_,S,k,x),f.push(E,S,_),m.push(x.r,x.g,x.b)}for(let y=0;y<r;y++)for(let v=0;v<s;v++){let E=y*(s+1)+v,_=E+1,S=E+s+1,k=S+1;g.push(E,S,_,_,S,k)}let w=new pe;return w.setAttribute("position",new ee(f,3)),w.setAttribute("color",new ee(m,3)),w.setIndex(g),w.computeVertexNormals(),oe(w,xe("#ffffff",{vertexColors:!0,noise:l,noiseScale:5,ramp:c,snow:h}),{cast:!1})}var $o=Zn(3),Vr=Zn(58),F_=(n,t)=>{let e=0,i=.55,s=.55,r=n+(Vr(n*.5,t*.5)-.5)*1.7,o=t+(Vr(n*.5+40,t*.5)-.5)*1.2;for(let a=0;a<5;a++){let l=1-Math.abs($o(r*s+a*17,o*s*.62+a*9)*2-1);e+=i*l*l,i*=.5,s*=2.05}return e},z_=-17.2;function H_(n,t){let e=1.55+3*Math.pow($o(n*.17+5.3,2),1.25)+.5*$o(n*.5,7),i=(Vr(n*.28,3)-.5)*1.6,s=Math.max(0,1-Math.abs(t-z_-i)/4.6);return e*Math.pow(s,.95)*(.6+.6*F_(n,t))-.12}function a1(){let n=[Bn("#6f7385"),Bn("#878799"),Bn("#5d6277")],t=Bn("#eef0f6"),e=Bn("#4d6a63"),i=Bn("#94a5be");return dh({x0:-16,x1:16,z0:-21.5,z1:-12.6,nx:300,nz:96,noise:.1,steep:!0,h:H_,paint(s,r,o,a,l){let c=$o(s*2.2,r*2.2+o),h=Vr(s*6,o*9);l.copy(n[c<.4?0:c<.65?1:2]).multiplyScalar(.92+h*.16);let u=fe(2.05,2.75,o+(Vr(s*1.6,r*1.6)-.5)*1.5-Math.max(0,a-1.6)*.5);l.lerp(e,fe(1.35,.55,o+(Vr(s*2.6,r*2.6)-.5)*.9)),l.lerp(t,u>.5?.92:u>.25&&h>.5?.6:0),l.lerp(i,.2+.22*fe(1.6,0,o))}})}var q0=(n,t)=>(.35+1.25*Vr(n*.22+9,4))*Math.max(0,1-((t+13.3)/1.9)**2)+($o(n*1.4,t*1.4)-.5)*.16;function l1(){let n=[Bn("#3f5f4c"),Bn("#4b6b50"),Bn("#5a7452")];return dh({x0:-16,x1:16,z0:-15.2,z1:-11.4,nx:200,nz:24,h:q0,paint(t,e,i,s,r){let o=$o(t*3,e*3);r.copy(n[o<.4?0:o<.7?1:2])}})}function c1(){let n={uTime:te.uTime,uAmt:{value:0},uLight:{value:Bn("#ffffff")},uDark:{value:Bn("#99a5b8")}},t=new Oe(new Qn(36,11),tn({uniforms:n,vertexShader:"varying vec2 vP; void main() { vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`}));return t.position.set(0,2,-23),t.frustumCulled=!1,{mesh:t,u:n}}function Y0({x0:n,x1:t,z0:e,z1:i,nx:s,rows:r,h:o,rough:a,paint:l,cuts:c=420}){let h=[],u=[],f=[],m=new _t,g=c,x=typeof e=="function"?e:()=>e,p=typeof i=="function"?i:()=>i,d=new Float32Array(g+1),w=new Float32Array(g+1),y=new Float32Array(g+1);for(let E=0;E<=s;E++){let _=n+(t-n)*E/s,S=x(_),k=p(_);for(let b=0;b<=g;b++)d[b]=S+(k-S)*b/g,w[b]=o(_,d[b]),y[b]=b?y[b-1]+Math.hypot(d[b]-d[b-1],w[b]-w[b-1]):0;for(let b=0,M=0;b<=r;b++){let D=y[g]*b/r;for(;M<g-1&&y[M+1]<D;)M++;let L=Math.min(1,Math.max(0,(D-y[M])/Math.max(1e-6,y[M+1]-y[M]))),K=w[M]+(w[M+1]-w[M])*L,N=Math.min(1,Math.abs(w[M+1]-w[M])/Math.max(1e-6,d[M+1]-d[M])/2.5),q=d[M]+(d[M+1]-d[M])*L+a(_,K)*N;l(_,q,K,N,m),h.push(_,K,q),u.push(m.r,m.g,m.b)}}for(let E=0;E<s;E++)for(let _=0;_<r;_++){let S=E*(r+1)+_,k=S+1,b=S+r+1,M=b+1;f.push(S,k,b,k,M,b)}let v=new pe;return v.setAttribute("position",new ee(h,3)),v.setAttribute("color",new ee(u,3)),v.setIndex(f),v.computeVertexNormals(),oe(v,xe("#ffffff",{vertexColors:!0,noise:.1,noiseScale:6,ramp:"soft",snow:1}))}function h1(n,{s:t=.5,flat:e=.66,moss:i=.5,stone:s=["#8c8f8a","#7d8380","#9a9a90"],green:r=["#6d8f3e","#7fa049","#5c7f3a"]}={}){let o=new on(t,3),a=o.attributes.position,l=n()*90,c=Zn(Math.floor(n()*900)),h=new Float32Array(a.count*3),u=new _t,f=Ee(0,0,0);for(let g=0;g<a.count;g++){f.fromBufferAttribute(a,g).divideScalar(t);let x=.72+.42*c(f.x*1.2+l,f.y*1.2+f.z*1.7)+.16*(c(f.x*3.4+l,f.z*3.4+f.y*2)-.5)-Math.max(0,f.y-.45)*.35;a.setXYZ(g,f.x*x*t,Math.max(-.35*t,f.y*x*t*e),f.z*x*t*.92)}o.computeVertexNormals();let m=o.attributes.normal;for(let g=0;g<a.count;g++){let x=a.getX(g)/t,p=a.getY(g)/t,d=a.getZ(g)/t,w=c(x*4+l,d*4+11),y=m.getY(g)+(w-.5)*.7;u.set(s[Math.floor(c(x*5+3,p*7+d*3)*2.99)]).multiplyScalar(.72+.42*Math.min(1,Math.max(0,p+.55))),y>1-i&&u.lerp(Bn(r[Math.floor(w*2.99)]),.88),h.set([u.r,u.g,u.b],g*3)}return o.setAttribute("color",new se(h,3)),o.deleteAttribute("uv"),o}var V_=`
float aHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float aNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(aHash(i), aHash(i + vec2(1.0, 0.0)), f.x), mix(aHash(i + vec2(0.0, 1.0)), aHash(i + vec2(1.0, 1.0)), f.x), f.y); }
`;function u1({x0:n,x1:t,lip:e,drop:i=3,run:s=1.5,gaps:r}){let l=[],c=[],h=[];for(let x=0;x<=28;x++)for(let p=0;p<=66;p++){let d=n+(t-n)*p/66,w=e(d),y=x<=8?0:((x-8)/20)**1.3,v=x<=8?(x/8-1)*s:y*i;if(l.push(d+.1*y,x<=8?.05:.05-v,x<=8?w+v+.2:w+.2+.52*Math.sqrt(Math.min(1,y*2))),c.push(d,v),p<66&&x<28){let E=x*67+p;h.push(E,E+66+1,E+1,E+1,E+66+1,E+66+2)}}let f=new pe;f.setAttribute("position",new ee(l,3)),f.setAttribute("uv",new ee(c,2)),f.setIndex(h);let m={uTime:te.uTime,uEnds:{value:new jt(n,t)},uRun:{value:s},uDrop:{value:i},uGap:{value:r.map(x=>new jt(...x))},uPoolA:{value:new _t},uPoolB:{value:new _t},uLight:{value:new _t(1,1,1)}},g=new Oe(f,tn({uniforms:m,side:Pn,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:V_+`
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
      }`}));return g.frustumCulled=!1,g.renderOrder=3,{mesh:g,u:m}}function f1(n,{count:t=160,spread:e=.9,rise:i=.8}={}){let s=new pe,r=new Float32Array(t*4).map(()=>Math.random());s.setAttribute("position",new se(new Float32Array(t*3),3)),s.setAttribute("aSeed",new se(r,4));let o={uTime:te.uTime,uWind:te.uWind,uWindStrength:te.uWindStrength,uOrigin:{value:n.clone()},uSpread:{value:e},uRise:{value:i},uColor:{value:new _t(1,1,1)}},a=new ai(s,tn({uniforms:o,vertexShader:`
      uniform float uTime, uSpread, uRise, uWindStrength; uniform vec3 uOrigin, uWind; attribute vec4 aSeed; varying float vA;
      void main() {
        float life = 0.8 + aSeed.y * 1.1, t = fract(uTime / life + aSeed.x), ang = aSeed.z * 6.2832, sp = uSpread * (0.25 + aSeed.w * 0.9);
        vec3 p = uOrigin + vec3(cos(ang) * sp * t, uRise * (0.4 + aSeed.w) * (t * 2.2 - t * t * 1.7), sin(ang) * sp * t * 0.6);
        p.xz += uWind.xz * (0.1 + uWindStrength) * t * 0.5;
        vA = (1.0 - t) * step(-0.02, p.y - uOrigin.y);
        gl_PointSize = (aSeed.w > 0.8 && t < 0.35) ? 2.0 : 1.0;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,fragmentShader:"uniform vec3 uColor; varying float vA; void main() { if (vA < 0.3) discard; gl_FragColor = vec4(uColor, 0.9); gNormal = vec4(0.0); }"}));return a.frustumCulled=!1,{mesh:a,u:o}}var ph=Zn(31),Gr=Zn(404),p1=Zn(91),G_=(n,t,e)=>Math.min(e,Math.max(t,n));function W_(n,t){let e=(ph(n*.17+3,t*.17+8)-.5)*2.6+(ph(n*.42+20,t*.42)-.5)*1.3+(ph(n*1.3,t*1.3+9)-.5)*.45,i=-9.7-t+e*.6+Math.max(0,Math.abs(n)-8.5)*.42,s=t-7.9+e*.45+Math.max(0,Math.abs(n)-8)*.3,r=-12.1-n+e*.6,o=n-12.1+e*.6,a=1.7-Math.hypot(n+12.6,(t-5.4)*.8)+e*.12,l=.62-Math.hypot((n-8.4)*.62,t+5.9)+e*.1,c=Math.max(i,s,r,o,a,l);if(c<0)return Math.max(-.07+c*.27,-1.3);let h=.05+Math.min(c,.9)*.34+Math.max(0,c-.9)*.13+(ph(n*.8,t*.8+3)-.5)*.26*fe(.2,.9,c);return h+(.02-h)*fe(-13.2,-15,t)}var X0=[[-5.6,-6.7,.75],[8.9,-4.6,.95],[10.6,1.2,.7],[-9.9,-3.2,.8],[6.2,-8,.7]],Xe={x:[5,10.3]},jn=n=>(n>4.2?5.55-.5*(n-4.2):5.55+1.9*(4.2-n))+(Gr(n*.8+4,11)-.5)*.6+(Gr(n*.42+2,31)-.5)*.9,$a=n=>.95+(p1(n*.33+2.2,5)-.5)*.7+.75*Math.exp(-(((n-7.4)/2.2)**2))+.35*fe(8,12,Math.abs(n-1));function q_(n,t){let e=(Gr(n*.21+5,t*.21+2)-.5)*2.4+(Gr(n*.6+9,t*.6)-.5)*1.2+(Gr(n*1.7,t*1.7+4)-.5)*.5,i=t<-3?-9:t-jn(n);if(i>0)return d1(n)-5.2*fe(.02,.55,i)-i*.4;let s=-8.7-t+e*.45+Math.max(0,Math.abs(n-1)-8)*.55,r=t-7.7+e*.5+Math.max(0,Math.abs(n)-8)*.35,o=-11.9-n+e*.6,a=n-11.9+e*.6,l=1.7-Math.hypot(n+12.6,(t-5.4)*.8)+e*.12,c=-9;for(let[f,m,g]of X0){let x=n-f,p=(t-m)*1.25,d=x*x+p*p;d<25&&(c=Math.max(c,g*.8-Math.sqrt(d)))}let h=Math.max(s,r,o,a,l,c),u;return h<0?u=Math.max(-.07+h*.31,-1.3):(u=.05+Math.min(h,.9)*.34+(Gr(n*.8,t*.8+3)-.5)*.24*fe(.2,.9,h),u+=Math.min(1.1,Math.max(0,Math.max(o,a)-.7)*.45),s>0&&(u=Math.max(u,.05+Q_(n,s))),u+=(.02-u)*fe(-11.9,-13.1,t)),i>-5?Math.max(u,d1(n)+i*(.24+.9*fe(Xe.x[0]+1.6,Xe.x[0]-2.2,n)+.9*fe(Xe.x[1]-.6,Xe.x[1]+1.4,n))):u}var tl=(n,t)=>t>K0(n),K0=n=>ta==="valley"?jn(n)+(m1(n)>.3?-.12:.2):99,m1=n=>Math.max(fe(Xe.x[0],Xe.x[0]-.7,n),fe(Xe.x[1],Xe.x[1]+.7,n)),d1=n=>-.13+m1(n)*(.42+(Gr(n*2.1,5)-.5)*.3),ja=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function Y_(n,t,e){let i=n/e+(p1(n*.9+t*13,7)-.5)*.5+t*3.7,s=Math.floor(i),r=ja(s,t+50)*.36;i-s<r&&s--;let o=s+ja(s,t+50)*.36,a=s+1+ja(s+1,t+50)*.36;return[ja(s,t),ja(s,t+20),Math.min(i-o,a-i)*e]}var X_=[[1,2.3,1.45,.86],[2,1.7,.78,.54],[3,1.25,.14,.25]],g1=[0,0,0],x1=[0,0,0],y1=NaN,A1=0;function K_(n){let t=$a(n);X_.forEach(([e,i,s,r],o)=>{let[a,l,c]=Y_(n,e,i);g1[o]=s+(a-.5)*.62+(c<.07?.16:0),x1[o]=t*(r+(l-.5)*.34)}),A1=t*.94,y1=n}function Q_(n,t){n!==y1&&K_(n);let e=0;for(let i=0;i<3;i++){let s=t-g1[i];s>0&&(e=Math.max(e,x1[i]*fe(0,.1,s)*(1-.07*Math.exp(-s*7))))}return e+(Math.max(e,A1+(t-2.2)*.12)-e)*fe(1.75,2.35,t)}var os={lake:{name:"호숫가",height:W_,water:{shallow:"#8fae93",deep:"#2f6a78",foam:"#e4efe6"},bed:[12760195,11907201,10988671,10004609,8889220,7773830,6789255,5804680,5213320,4621959,4227205,3832705,3569022,3305594,3042166],weeds:30,leaf:["#d98f3a","#c4632f","#e0b04a","#a8502e"]},valley:{name:"산골 계곡",height:q_,water:{shallow:"#a3cdb0",deep:"#1f7476",foam:"#f2fbf6"},bed:[11646628,10991009,10335135,9614493,8894365,7976347,6663832,5219989,4431249,3642508,3116168,2721154,2391421,2127480,1863283],weeds:7,leaf:["#ffc6d8","#f9a0be","#ffe1ea","#f48bae"]}},ta="lake",el=n=>{ta=os[n]?n:"lake"},be=()=>ta,Wr=()=>os[ta],de=(n,t)=>os[ta].height(n,t),yn=(n,t)=>ta==="valley"&&t>jn(n)-.1?0:G_(-de(n,t)/1.3,0,1);var ie=(n,t,e=0,i=0,s=0)=>(n.translate(e,i,s),$e(n,t)),an=(n,t=.05)=>oe(Un(n),xe("#ffffff",{vertexColors:!0,noise:t,snow:.35})),as=(n,t,e,i=10)=>new je(n,t,e,i),qr=(n,t=1)=>new on(n,t),v1=(n,t=.27)=>[ie(as(t,t+.02,.04),"#c9ad72",0,.09),ie(as(.12,.15,.12,8),"#d4ba80",0,.16),ie(as(.153,.155,.045,8),n,0,.125)],w1={straw:()=>v1("#a33f33"),beanie:()=>[ie(qr(.155).scale(1,.95,1),"#b8392f",-.01,.08),ie(as(.162,.162,.07,9),"#f0e2c4",-.01,.06),ie(qr(.065,0),"#f6ecd6",-.01,.27)],cap:()=>[ie(qr(.155).scale(1,.85,1),"#2f6fae",-.01,.08),ie(new we(.2,.03,.23),"#f0ead8",.19,.075),ie(qr(.03,0),"#f0ead8",-.01,.215)],rain:()=>[ie(as(.2,.3,.05),"#d99a1c",-.05,.07),ie(qr(.165).scale(1,.9,1),"#f5c12e",-.01,.1)],flower:()=>[...v1("#5f8a4a"),...[[.12,.09],[.15,-.02],[.08,-.13],[-.03,.15],[-.13,.08]].map(([n,t],e)=>ie(qr(.05,0),["#f58fb0","#ffe07a","#ffffff"][e%3],n,.145,t))],leaf:()=>[ie(as(.36,.33,.035,11),"#5fa04a",-.02,.13),ie(as(.2,.3,.05,9),"#74b558",-.02,.165),ie(as(.015,.025,.14,5),"#4a7f3a",-.02,.25)]};function M1(n="straw"){let t=new le,e="#7c7350",i="#665e42",s="#e6b38b",r=(c,h,u)=>new we(c,h,u);t.add(an([ie(r(.36,.13,.12),"#38455e",.13,.07,.08),ie(r(.36,.13,.12),"#2f3a50",.13,.07,-.08),ie(r(.11,.26,.11),"#38455e",.32,-.08,.08),ie(r(.11,.26,.11),"#2f3a50",.32,-.08,-.08)]));let o=new le,a=new le,l=new le;return o.add(an([ie(as(.13,.17,.4,7),e,0,.27,0),ie(as(.105,.12,.07,7),"#f0d9a8",.01,.48,0)])),a.position.set(.02,.6,0),a.add(an([ie(qr(.13),s,.01,0,0),ie(r(.17,.12,.23),"#3b2a22",-.055,.01,0),...(w1[n]||w1.straw)()])),l.position.set(.03,.4,.13),l.add(an([ie(r(.3,.09,.09),i,.13,0,0),ie(r(.08,.08,.08),s,.31,0,0)])),o.add(a,l),t.add(o),{group:t,body:o,head:a,arm:l}}function b1({root:n,env:t,geo:e}){let{project:i,PPU:s,SE:r,CE:o,BOTTOM:a,VIEW_W:l,VIEW_H:c}=e,h=new _t,u=new _t;function f({order:g=4,mirror:x=!0}={}){let p={uMap:{value:null},uLight:{value:new _t(1,1,1)},uAlpha:{value:1},uExp:{value:1}},d=new Oe(new Qn(1,1),tn({uniforms:p,side:Pn,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
        uniform sampler2D uMap; uniform vec3 uLight; uniform float uAlpha, uExp; varying vec2 vUv;
        void main() { vec4 t = texture2D(uMap, vUv); float a = t.a * uAlpha; if (a < 0.02) discard; gl_FragColor = vec4(-log(1.0 - min(t.rgb * uLight, vec3(0.94))) / uExp, a); gNormal = vec4(0.0); }`}));return d.frustumCulled=!1,d.renderOrder=g,d.visible=!1,n.add(d),x||d.layers.set(2),{mesh:d,u:p,put(w,y,v,E,_,S,k=!1){let b=v/(s*o);p.uMap.value=w,d.position.set((E+y/2-l/2)/s,((c-_)/s+a+S*r)/o-b/2,S),d.scale.set((k?-y:y)/s,b,1),d.visible=!0},stand(w,y,v,E,_=!1,S=0){let[k,b]=i(y,v,E);return w.ready?this.put(w.tex,w.w,w.h,Math.round(k)-(_?w.w-1-w.fx:w.fx),Math.round(b)-w.fy,E+S,_):d.visible=!1,[k,b-w.h*.45]},hide(){d.visible=!1}}}function m(g,{lamp:x=0,floor:p=.1}={}){let d=t.hemi,w=t.key;h.setRGB(d.color.r*d.intensity+w.color.r*w.intensity*.4,d.color.g*d.intensity+w.color.g*w.intensity*.4,d.color.b*d.intensity+w.color.b*w.intensity*.4).multiplyScalar(.74);let y=h.r*.3+h.g*.55+h.b*.15;u.setRGB(y,y,y),h.lerp(u,.4),h.setRGB(h.r+p*t.night+x*t.lamps*.95,h.g+p*t.night+x*t.lamps*.7,h.b+p*1.3*t.night+x*t.lamps*.42),g.u.uLight.value.copy(h),g.u.uExp.value=t.post.exposure}return{board:f,lit:m}}var Q0={};function _1(n,[t,e],[i,s],r,o=0){if(Q0[n])return Q0[n];let a=document.createElement("canvas"),l=a.getContext("2d"),c=new qo(a),h=Q0[n]={tex:c,w:t,h:e+2,fx:i,fy:s,ready:!1},u=r.map(f=>Object.assign(new Image,{src:"data:image/png;base64,"+f}));return a.width=t,a.height=e+2,c.magFilter=c.minFilter=Ve,c.generateMipmaps=!1,c.colorSpace=kn,Promise.all(u.map(f=>f.decode())).then(()=>{if(o){l.fillStyle="rgba(16,10,14,.34)";for(let f=-1;f<=1;f++){let m=Math.round(o*(f?.86:1));l.fillRect(i-m,s+f,m*2,1)}}for(let f of u)l.drawImage(f,0,0);c.needsUpdate=!0,h.ready=!0}),h}var nl={dockSit:{size:[9,9],foot:[4,9],scarf:"iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAIElEQVR42mNgGHyAEV3gkYf9fxhbbsdBRpw6kRUOAAAAtugGaiWeO20AAAAASUVORK5CYII=",calico:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAhElEQVR42mNgQANRftH/GRgYGN7N9/kPE2NhwAL+fnkGUciQ9l8ocQsjVgV/vzz7b6tj8B+mGAPcv3D4P0zh6+VzMBW9m+8DV3D/wmG4AiZkBcga5FSUGVAUoStgYGBguH/9OgOGSQwMDAy3bz+DSypqaiIUeTl4wk1RVZVieLu+FCMoABs7S+zfrWsrAAAAAElFTkSuQmCC","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAhElEQVR42mNgQANRftH/GRgYGN7N9/kPE2NhwAL+fnkGUciQ9l8ocQsjVgV/vzz735WV8B+mGAPcv3D4P0zh6+VzMBW9m+8DV3D/wmG4AiZkBcga5FSUGVAUoStgYGBguH/9OgOGSQwMDAy3bz+DSypqaiIUeTl4wk1RVZVieLu+FCMoAMWLTKdqj0KvAAAAAElFTkSuQmCC","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAhUlEQVR42mNgQANRftH/GRgYGN7N9/kPE2NhwAL+fnkGUciQ9l8ocQsjVgV/vzz7b6tj8B+mGAPcv3D4P0zh6+VzMBW9m+8DV3D/wmG4AiZkBcga5FSUGVAUoStgYGBguH/9OkKRl4MnXMHt28/gkoqamghF2w5sh3tRVVWK4e36UoygAACq3E4afmE8CAAAAABJRU5ErkJggg=="],cheese:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAoklEQVR42mNgQAN3e23+MzAwMHzZkvwfJsbEgAV83531n5mdHa4QQ5GUnh4DAwMDg1vhMQZmdnbsJr28/4iBgYGBYVe/FcPLc0KY1nxYHvD/75uz//++Ofv/wSwfTDd9WB7wH1mDbFAjA4oidAUMDAwML2+fZ8Dqu5vn78MlxVUNEYpOlun///HhPQMDAwODuqEiw+P1k+GSf9+c/c/AwMAAAJl2O3DkUXYuAAAAAElFTkSuQmCC","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAoklEQVR42mNgQAN3e23+MzAwMHzZkvwfJsbEgAV83531n5mdHa4QQ5GUnh4DAwMDw9y5hxiY2dmxm/Ty/iMGBgYGhuRkO4aX54QwrfmwPOD/3zdn//99c/b/g1k+mG76sDzgP7IG2aBGBhRF6AoYGBgYXt4+z4DVdzfP34dLiqsaIhSdLNP//+PDewYGBgYGdUNFhsfrJ8Ml/745+5+BgYEBAKvRO3DmEIlVAAAAAElFTkSuQmCC","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAApUlEQVR42mNgQAN3e23+MzAwMHzZkvwfJsbEgAV83531n5mdHa4QQ5GUnh4DAwMDg1vhMQZmdnbsJr28/4iBgYGBYVe/FcPLc0KY1nxYHvD/75uz//++Ofv/wSwfTDd9WB7wH1mDbFAjA4oidAUMDAwML2+fRyg6WaYPV3Dz/H24pLiqIUKReddFxh8f3jMwMDAwqBsqMjxePxku+ffN2f8MDAwMACnDPQMIabMeAAAAAElFTkSuQmCC"],mackerel:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAl0lEQVR42mNgQAP9XV3/GRgYGHZu3fAfJsbEgAUc2rfzPycnJ1whhiJjE30GBgYGhsLccgZOTk7sJj24/whi7eROBrlH9zGtWbdq2f/vH57+//7h6f9Fc2djumndqmX/kTWEBnsxoChCV8DAwMBw+/otBqy+O3vmIlxSVVMNoSg/K+f/m9fv4D5buX4HXPL7h6f/GRgYGABM+Dw31vFebQAAAABJRU5ErkJggg==","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAnElEQVR42mNgQAP9XV3/GRgYGHZu3fAfJsbEgAUc2rfzPycnJ1whhiJjE30GBgYGhhVL1jBwcnJiN+nB/UcMDAwMDBExIQxyj+5jWrNu1bL/3z88/f/9w9P/i+bOxnTTulXL/iNrCA32YkBRhK6AgYGB4fb1WwxYfXf2zEW4pKqmGkJRflbO/zev38F9tnL9Drjk9w9P/zMwMDAAAGSHPDfHICwzAAAAAElFTkSuQmCC","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAm0lEQVR42mNgQAP9XV3/GRgYGHZu3fAfJsbEgAUc2rfzPycnJ1whhiJjE30GBgYGhsLccgZOTk7sJj24/whi7eROBrlH9zGtWbdq2f/vH57+//7h6f9Fc2djumndqmX/kTWEBnsxoChCV8DAwMBw+/othKL8rBy4grNnLsIlVTXVEIomTpvC+Ob1O7jPVq7fAZf8/uHpfwYGBgYA3Xs988/vbYoAAAAASUVORK5CYII="],tuxedo:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAkElEQVR42mNgQAMhXhH/GRgYGNJjsv7DxJgYsIDYoIT/3759gyvEUMTJwcHAwMDA0Fn4j+Hbt2/YTZo2vYaBgYGBobyfiaEtyAbTmhCviP+/v7z4//vLi/+fX97BdBPMwTDAwc3DgKIIXQEDAwPD7Wu3GLD67tmLF3BJVS01hKLfX17ATZGSkGBIyaiDS8LkADJGNubVHw8wAAAAAElFTkSuQmCC","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAkUlEQVR42mNgQAMhXhH/GRgYGNJjsv7DxJgYsIDYoIT/3759gyvEUMTJwcHAwMDAEBOsx/Dt2zfsJk2bXsPAwMDAsGTtJYa2IBtMa0K8Iv7//vLi/+8vL/5/fnkH000wB8MABzcPA4oidAUMDAwMt6/dYsDqu2cvXsAlVbXUEIp+f3kBN0VKQoIhJaMOLgmTAwAJXzbmWAp95wAAAABJRU5ErkJggg==","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAlUlEQVR42mNgQAMhXhH/GRgYGNJjsv7DxJgYsIDYoIT/3759gyvEUMTJwcHAwMDA0Fn4j+Hbt2/YTZo2vYaBgYGBobyfiaEtyAbTmhCviP+/v7z4//vLi/+fX97BdBPMwTDAwc3DgKIIXQEDAwPD7Wu3EIp+f3kBV/DsxQu4pKqWGkIRK48EI4wjJSHBkJJRB5eEGQAAxd03ELN5ufIAAAAASUVORK5CYII="],white:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAkklEQVR42nXQPQ7CMAyG4TcM/BQJ2JgQLIWBo3AaLsIJ2LlM1g6BhapSFoZKGWgJg5kStQS+xZL12LIMX6mrQgDEOwm9AT8SQKgJWixXAByOJ/7GGi3inYh38ricJQFtXUVgjY5AdQHAaDqPQ2o4U/GmALopTUFvU0D325XxJGO92/c3WaPl/WoA2ORb2uaZvOIDSSVNtqW/j/QAAAAASUVORK5CYII=","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAiElEQVR42nXQLQ7CQBCG4XcR/CbtEcAAguvhuQfB9zJrKxYMpMkaRJMKWooY1Gy2Xfjk5Jkvk4FR6qoUAOkb0dmEH1EQwwRI38j5dJS/yDsrCp/FJUVdXQXgnQ3AxABgtsrDkplmJhyuIM7DlQyaFN1vV+aLJev9YdjknZXPuwVgs93Rta/kFV/0tVpwIy+9jgAAAABJRU5ErkJggg==","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAmUlEQVR42nXQPQrCQBCG4Xct/AUVCwOCaKMpbL2Fp/EinsDey2ybYmOjBNJYBFKYuBZjtWt09WsGhmeGYeArRZYIgNhSXK/FjzjgaoDG0RyA3f7A3+RGi9hSxJZyOx0lAHWReZAb7YFqAoDOYOSHVHuo/E0ONHM1yRvnRstkGgFwOad0e30W8eZz0yzequejAmC5WlNX9+AVL+1KSqIiwHqJAAAAAElFTkSuQmCC"],black:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAk0lEQVR42m3QMQ6CUAzG8T+Oz0RJIHgNRicTFwYXGJgcdHdw0WPoXZxcPY8Ekj4YMamTT8HXsf3la1oY1WZdKMBhf9RPb4KntsVOxYqDfyiczwC4nECs+JPEtgCcr5DGBoDgF+RZqVNjHL4/bsEgKc9K9a11aAwA6qbBe92zqtwwjqIvWqYr7fsXAIskoe26wSsA3pLHMIbCdaN+AAAAAElFTkSuQmCC","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAlklEQVR42m3QMQ6CQBCF4R/LNVETCF5jSysTGwoaKLCxkN7CO1nbWNlyBa8hgWQXSkzGylVwp5z58iYzMKl0lwvAqTzLpzfDU4f8KMYaB//QarkAoNxrjDX+JGM7AC7XBzpSAAS/IEsKmSvl8L26BaOkLCnEt9ahKQBo2hbvdc+6dsMoDL9oo7cyDC8A1nFM1/ejVwC8AVHvMYYLK0nJAAAAAElFTkSuQmCC","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAmklEQVR42m3QIQ7CQBCF4X+RSwIkbco1KlEkmApMK6oQ4BEYOAbcBYUlQSG5Bg1NdltZkkGxpWWfnPnyJhnoZbnIBGC72cl3NsCTVbYWY42Df2gyHgFw3IOxxt9kbAXA4QRxqAFQvyBNchlq7fDleladpjTJxXfWoT4AeJVli2bx3IFnUbhlGAQtuj9uqmneAEyjiKquO68A+AAiJDLhNewg8QAAAABJRU5ErkJggg=="]},dockLook:{size:[9,9],foot:[4,9],scarf:"iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAH0lEQVR42mNgGHyAEZvgIw/7/zC23I6DWNWgKBoAAACm6AZqt8AqLAAAAABJRU5ErkJggg==",calico:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAlUlEQVR42mNgwAKi/KL/MzAwMLyb7/OfgYGBgYUBB/j75RlEIUPaf5wK/n559t9Wx+D/3y/P/jNiU3T/wuH/cirKDAwMDAzvNm/DVPBuvs9/mEn3Lxz+z8DAwMCILMnAwMDAHzoLroGZR4qRgYGBgQlZAYqV16/D2UzIErdvP4NLKmpqIhR5OXjCTVFVlWJ4u74UIxgAZGxDaiwOIBgAAAAASUVORK5CYII=","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAlUlEQVR42mNgwAKi/KL/MzAwMLyb7/OfgYGBgYUBB/j75RlEIUPaf5wK/n559r8rK+H/3y/P/jNiU3T/wuH/cirKDAwMDAzvNm/DVPBuvs9/mEn3Lxz+z8DAwMCILMnAwMDAHzoLroGZR4qRgYGBgQlZAYqV16/D2UzIErdvP4NLKmpqIhR5OXjCTVFVlWJ4u74UIxgAC99EJRIheRIAAAAASUVORK5CYII="],cheese:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAqklEQVR42mNgwALu9tr8Z2BgYPiyJfk/AwMDAyMuRVJ6egwMDAwMf3/+ZGDCpgimwK3wGAMzOzt2kx7M8vkvrijHwMDAwPDynBCmgg/LA/7/fXP2/983Z/8/mOWD6qYPywP+MzAwMPC61sI1MIsYMzIwMEDcBFOADF7ePg9nozj85vn7cElxVUOEopNl+v9/fHjPwMDAwKBuqMjweP1kuOTfN2f/MzAwMAAAPYQ6Wa1BAN0AAAAASUVORK5CYII=","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAqElEQVR42nWOoQrCYBRGz1xYsogwMAgLYpsMq9W2sHfwHWw+gsk2WF60+AQ2w1wWEQemwcAFgws/1yD7dTi/dOE73+VASy7rmQA8dgsBMP5BA9cFQFUVnTaoBqJoj2lZ7Z+y0BfbGQKQH3u/QBkHoopEVJFIFvpNpzIOBKA7X+mB2Z8awNupBr6Tn1N9N8RP6VWX9sj7QIflRJ7lHYCx53DbbnSpikQAXq96OtildLMQAAAAAElFTkSuQmCC"],mackerel:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAp0lEQVR42nWPoQrCUBSGvw3LbXZhaFAwGbTbBF9FFDH5Dis+wFhZGGxhWgRXDGYNJkGDICwpctvisd1NnF868H/ncH6oYOW6ApBuNwJQ4w+HfWpEu0roD3oALGZLlFJYVVLge9JsOQA4j/uvkMSh5DqTXGcS+J4AxaUkDgVgPBqaBVVvWAB2WShzu1zN/PX46Xg2YbvbKaT5ZCqv59u0itY7E+Y6E4AP6l47GYvjGNoAAAAASUVORK5CYII=","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAApUlEQVR42mNgwAL6u7r+MzAwMOzcuuE/AwMDAwsDDnBo3064QiZsCoxN9BkYGBgYVixZw8DJycmAVdGD+48YGBgYGCJiQhjkHt3HVLBu1bL/3z88/f/9w9P/i+bO/s/AwMDAiCzJwMDA4OlmD9fAKSDNyMDAALEOpgAZ3L5+C85GcdPZMxfhkqqaaghF+Vk5/9+8fgf31cr1O+CS3z88/c/AwMAAANCXPC7+bdopAAAAAElFTkSuQmCC"],tuxedo:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAkUlEQVR42mNgwAJCvCL+MzAwMKTHZP1nYGBgYMSliJODg4GBgYGBi4uLgQmbIpiCzsJ/DN++fcNu0ueXd/5nZbYwMDAwMLQF2WC36veXF/9/f3nx//PLO6hugjl2+aoJcA2sPBKMDAwMEDfBFCCD29duwdkoDn/24gVcUlVLDaHo95cXcFOkJCQYUjLq4JIwOQBs0jY8g0TeiAAAAABJRU5ErkJggg==","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAkUlEQVR42mNgwAJCvCL+MzAwMKTHZP1nYGBgYMSliJODg4GBgYGBi4uLgQmbIpiCmGA9hm/fvmE36fPLO/+zMlsYGBgYGNqCbLBb9fvLi/+/v7z4//nlHVQ3wRy7fNUEuAZWHglGBgYGiJtgCpDB7Wu34GwUhz978QIuqaqlhlD0+8sLuClSEhIMKRl1cEmYHABwPzUhGo4BvAAAAABJRU5ErkJggg=="],white:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAkElEQVR42nXQKw7CQBRG4VMEzwRwKAIGECyF1bARVoBnM7UVAwbSZAyiyQhaBvGjOgxpe+z97s1koKUizwQg7wTQo6MayDu1ovliCcDheKIza1LJO8k7PS9nNUBV5AFYkwogiYcAg8ksLCT9aRIeXoO4h8l+OEb325XhaMxqt/+/ZE2qz7sEYL3ZUpWvxjd8AY6GTbajNf6rAAAAAElFTkSuQmCC","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAiElEQVR42nXQLQ7CQBCG4XcR/CZwBDCA4Hp47kHwXGZtxYKBNFlT0aSCliI+1C5L2n5mxDwzmQz0pMwzAaitBDBiIAGE2gvUVjqfjhpE3lkFWFwvXdSUeQTeWQGYtAkwWazigBkvTTw8gDRPl/1wih73G9PZnPX+8L/JO6vPuwZgs93R1K/OG74HNVpwhk3GhQAAAABJRU5ErkJggg=="],black:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAlUlEQVR42oXOMQrCQBSE4X/FagWzkBCvkdJKsLGwMYWVhfYWNl7Dw6RKm/MkGNgkZYRnIbtGjDjVg/l4DIxku04F4Hy6CID6hUwwB8AEhskYcuB2BdvY/5+SSH+j3WYvM60BsE1LXmRqOiwBHADIi0wBr00ODHOva39/DC+rypdRGL7RMllJ3z8AWMQxbdf58pAeBeAJxjwr+UPaudIAAAAASUVORK5CYII=","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAk0lEQVR42oXOMQuCQBjG8f+F0wV5oNjXuLEpaGlwyaGWhtwb+mxOrn4eJeHU0eAa4i4jo2d64fnx8sBM0l1mAa75zQKIX0iFKwBUqFjMIQfyk8Z05v8nHctvdNgf7VJKAEzXU1aFCKYlgAMAZVUI4LXJgWnubevvj+F10/gyjqI32uitHccHAOskoR8GX56ziwV4Aq24K97O1Wh0AAAAAElFTkSuQmCC"]},dockHappy:{size:[9,9],foot:[4,9],scarf:"iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAIElEQVR42mNgGHyAEV3gkYf9fxhbbsdBRpw6kRUOAAAAtugGaiWeO20AAAAASUVORK5CYII=",calico:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAhElEQVR42mNgQANRftH/GRgYGN7N9/kPE2NhwAL+fnkGUciQ9l8ocQsjVgV/vzz735WV8B+mmMHLwfM/sqL7Fw7/hyl8vXwORA7Z7nfzfeAK7l84DBdnQlcIA3IqynA2E8xh6ArvX7/OgGISDNy+/QwuqaipiaoIZpqqqhTD2/WlGEEBAL4tUc+LxN4eAAAAAElFTkSuQmCC"],cheese:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAqUlEQVR42mNgQAN3e23+MzAwMHzZkvwfJsbEgAV83531n5mdHa4QQ5GUnh4DAwMDw9y5hxiY2dkhJp0s0/+PrOjl/UcMDAwMDMnJdgwvzwlBBF9Mt4cr+rA84P/fN2f//31z9v+DWT6obvqwPOA/urWyQY1wNpNE5kFGbApf3j7PgNV3N8/fh0uKqxqiKhKI3MDIwMDAoG6oyPB4/WS45N83Z/8zMDAwAACy5j2zpgQ8LQAAAABJRU5ErkJggg=="],mackerel:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAo0lEQVR42mNgQAP9XV3/GRgYGHZu3fAfJsbEgAUc2rfzPycnJ1whhiJjE30GBgYGhhVL1jBwcnJCTMrPyvmPrOjB/UcMDAwMDBExIQxyj+5DBGdNnQJXtG7Vsv/fPzz9//3D0/+L5s5GddO6Vcv+o1sbGuwFZzOlZecwYlN4+/otBqy+O3vmIlxSVVMNVVFQWBQjzGcr1++AS37/8PQ/AwMDAwBPdT51MbU4/wAAAABJRU5ErkJggg=="],tuxedo:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAlklEQVR42mNgQAMhXhH/GRgYGNJjsv7DxJgYsIDYoIT/3759gyvEUMTJwcHAwMDAEBOsx/Dt2zeISb+/vPiPrGja9BoGBgYGhiVrLzG0BdmgugHG/v3lxf/fX178//zyDqqbkBXCAAc3D5zNtGbbCkZsCm9fu8WA1XfPXryAS6pqqcHFGdHD59mLFwwHD62AK2DlkWAEAGFePHtVQvVaAAAAAElFTkSuQmCC"],white:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAiklEQVR42mNgQAPvH1/9z8DAwPD/16f/MDEmBiwApgBZIYaC/78+/Z9VX/IfrujZzTMoqp/dPPMfpvD18jkQuc8vbsEV/Xj/GK4AWTMTTBLdWklFNTibiVdCjRGbwoc3r8LZKAoe3L7FwMHJxSCvrg2RZONjhFvHISjLyMDAwKCgqsbw4/s3jKAAAAdiW+bTKXTbAAAAAElFTkSuQmCC"],black:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAoklEQVR42nXQPQ6CQBCG4XeJ1Zr4AwSvsaWViQ2FDRTYWEhvYel9sNUCGwsbr+A1JJIscIC1MG5E8StnnsxkBr6ymMcGYJNuzbvm0JFVvDa60hb+oNFwAEC6VOhKvyZN1cx8Il3VAGSHG8qXAPTcsWtBFCamL6XFu3wv7LooTMy/tQDO+ZqLLvgoSzqvuxeFbfqe10any1EATIKAumlarwB4AkGnMq3wSL3EAAAAAElFTkSuQmCC"]},dockNap:{size:[9,5],foot:[4,5],scarf:"iVBORw0KGgoAAAANSUhEUgAAAAkAAAAFCAYAAACXU8ZrAAAAF0lEQVR42mNgGHjwyMP+/yMP+/8kaQIA7qME0URMkU0AAAAASUVORK5CYII=",calico:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAFCAYAAACXU8ZrAAAAZklEQVR42mNgwAKi/KL/MzAwMLyb7/OfgYGBgQUmARNgYGBgyFnPwPD3yzOIQoa0/4zoChgYGBj4Q2ehmMwEU3D79jMUid6yKobesioGBgYGBkYvB8//S+KZ4Sbcv36dQVFTE0UDABXwIhl5rnIdAAAAAElFTkSuQmCC","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAFCAYAAACXU8ZrAAAAWElEQVR42mNggIJ3833+w3CUX/R/mBgDAwMDCzIHGfz98gyikCHtPyM2Bfyhs1D4TDDG7dvPUCR6y6oYesuqGBgYGBgYvRw8/y+JZ4abcP/6dQZFTU0UDQCEliaulo3FKwAAAABJRU5ErkJggg=="],cheese:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAFCAYAAACXU8ZrAAAAcklEQVR42mNgwALu9tr8Z2BgYPiyJfk/AwMDAyNM4sPygP8w9ttnbxik9PQYGBgYGP7+/AlRhKyAgYGBgV1ECsVkJpiCm+fvo0jMnXuIYe7cQwwMDAwMjCfL9P/LKwowMDAwMIiG9jG8vH2eQVzVEEUDAAi4IfRms5+ZAAAAAElFTkSuQmCC","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAFCAYAAACXU8ZrAAAAb0lEQVR42mNkgIIPywP+w9hvn71hUC4+wvhlS/J/Hp+5jIzoCmCKpPT0GBgYGBj+/vzJwIiugIGBgYFdRAqFzwRj3Dx/H0Vi7txDDHPnHmJgYGBgYDxZpv9fXlGAgYGBgUE0tI/h5e3zDOKqhigaAMSeJGBTYuFYAAAAAElFTkSuQmCC"],mackerel:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAFCAYAAACXU8ZrAAAAcklEQVR42mNgwAL6u7r+MzAwMOzcuuE/AwMDAyNMYt2qZf9h7IcPnjAYm+gzMDAwMHz//h2iCFkBAwMDg4iIMIrJTDAFZ89cRJFYsWQNw4olaxgYGBgYGPOzcv5ra2swMDAwMMRGBzLcvn6LQVVTDUUDACTDIjwRpYdOAAAAAElFTkSuQmCC","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAFCAYAAACXU8ZrAAAAb0lEQVR42mNkgIJ1q5b9h7EfPnjCUFhWxrhz64b/7t4BjIzoCmCKjE30GRgYGBi+f//OwIiugIGBgUFERBiFzwRjnD1zEUVixZI1DCuWrGFgYGBgYMzPyvmvra3BwMDAwBAbHchw+/otBlVNNRQNANRhJIHa1CJKAAAAAElFTkSuQmCC"],tuxedo:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAFCAYAAACXU8ZrAAAAX0lEQVR42nWLMQ5AMAAAr6bqPxgMfYi1Ipp0l5g8xS8kHmRglz7AZqhBOlS49e7gg6buAkDvhgAg3iKSSwmAUuqJ/oJIFoPD+0Q4o3FGAyCu0wfbjgDMy8S+bhRVmQw3GakYnHfxe/AAAAAASUVORK5CYII=","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAFCAYAAACXU8ZrAAAAZklEQVR42mNkgIIQr4j/DEhgzbYVjOkxWf9nLpnGyIhNAQMDAwMnBwcDAwMDAxcXFwMjPgUwwARjPHvxAkUiJliPISZYj4GBgYGB8feXF/8jwwoYGBgYGJavmsBw+9otBlUtNRQNAA+iGodQMpSOAAAAAElFTkSuQmCC"],white:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAFCAYAAACXU8ZrAAAAZ0lEQVR42m2MrQqAQBgERxEM/oHJZjT4lgc+xb2S1aAW5cAqHIJi+UwnnLhpYWYXfrKbQQDktgIQOXDtRlw/D/sKclsJvgJAnBTec+iEZZ48oDuF7hQAwTb2khU5AGlZsY4DddN6gwdYHyqJfP4NdQAAAABJRU5ErkJggg==","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAFCAYAAACXU8ZrAAAAZUlEQVR42mNkgIIf7x//h7G/f/nEICirzfj/16f/jGx8jEzoCmDg/69P/2E0IzYF7Nz8KHwmGOPB7VsoErNbmxhmtzYxMDAwMDA+u3nmPy8/HwMDAwMDj5AEw8ObVxnk1bVRNAAAWa8nUhKR1w0AAAAASUVORK5CYII="],black:["iVBORw0KGgoAAAANSUhEUgAAAAkAAAAFCAYAAACXU8ZrAAAAZklEQVR42m2MsQ5AMABEX40kWuVDOpokFoOFgbm7wX8TvqCSGmiiiZsuuXcPftK3owdY7OoBRBiGbvKhO3ehZA6AkuqBvgBAlqaROQnAtu/RYGeDnQ0AojaN14V+1TnHeVKVZXS4Afm0Fsd8JRYtAAAAAElFTkSuQmCC","iVBORw0KGgoAAAANSUhEUgAAAAkAAAAFCAYAAACXU8ZrAAAAaUlEQVR42mNkgAJ/t5D/MPbv338Ytu3fwJgVn/d/2sJJjIzoCmCKBPj5GBgYGBgE+AUYGNEVMDAwMHBzcaHwmWCMl69eoUjEhxowxIcaMDAwMDAwWhjY/RcSFIIazcfw5u1bBhFhYRQNAOZSG9DSYGkhAAAAAElFTkSuQmCC"]}};var Ci=(n,t,e)=>new $(n,t,e),mh=(n,t=.12)=>oe(n,xe("#ffffff",{vertexColors:!0,noise:t,noiseScale:6,snow:.6})),Yr=(n,t,e,i=7)=>new je(n,t,e,i),ea=(n,t=1,e=1,i=1)=>new on(n,1).scale(t,e,i),E1=(n,t,e)=>new we(n,t,e);function J_(){let n=new le,t=[];for(let i=0;i<2;i++)for(let s=0;s<7;s++){let r=s/7*6.283+i*.45,o=new Ds(.07,.2-i*.03,4);o.scale(1,1,.4),o.rotateX(.85-i*.42),o.translate(0,.075+i*.035,.13-i*.045),o.rotateY(r),t.push(ie(o,i?"#ffd3e0":"#f58fb4"))}t.push(ie(Yr(.17,.13,.03,9),"#4f8a4a",0,.015)),n.add(an(t));let e=oe(ea(.055,1,1.35,1),sr("#ffc65e",6,"#ffdb84"),{cast:!1});return e.position.y=.17,n.add(e),n}function gh(n){let t=new le,e=n?"#f4d35a":"#f7f3e8",i=n?"#e0b83c":"#dfd8c6";return t.add(an([ie(ea(.15,1.35,.72,.9),e,0,.08),ie(ea(.1,1.2,.5,.75),i,-.09,.15),ie(Yr(.05,.075,.17,6),e,.14,.2),ie(ea(.082),e,.17,.31),ie(E1(.09,.03,.06),"#e8842c",.27,.3),ie(E1(.02,.03,.17),"#23202a",.2,.33),ie(new Ds(.05,.12,4).rotateZ(1.1),i,-.24,.13)])),t.scale.setScalar(n?.55:1),t}var S1={pinwheel({height:n}){let t=new le,e=[];return[[-3.3,8.45,.72,"#e8544a","#ffe9c9"],[-2.75,8.7,.58,"#3f8fd0","#fff3d6"],[-2.2,8.4,.8,"#f0b53a","#fff3d6"]].forEach(([i,s,r,o,a],l)=>{let c=n(i,s),h=new le,u=[];t.add(an([ie(Yr(.02,.025,r,5),"#8a6a4a",i,c+r/2,s)]));for(let f=0;f<4;f++){let m=new pe;m.setAttribute("position",new ee([0,0,0,.25,.02,.05,.13,.2,0,0,0,0,.13,.2,0,.25,.02,.05],3)),m.computeVertexNormals(),m.rotateZ(f*Math.PI/2),u.push(ie(m,f%2?o:a))}u.push(ie(ea(.035),"#fffbe8",0,0,.05).deleteAttribute("uv")),h.add(mh(Un(u.map(f=>f.index?f.toNonIndexed():f)))),h.position.set(i,c+r,s+.05),t.add(h),e.push([h,1.2+l*.35])}),{group:t,update(i,s,r){for(let[o,a]of e)o.rotation.z-=s*a*(.8+r.cur.wind*9)}}},bulbs({height:n}){let t=new le,e=[[-8.1,8.55],[-4.9,8.85],[-1.7,8.55]].map(([l,c])=>Ci(l,n(l,c),c)),i=1.42,s=[],r=[],o=[],a=["#ffcf7a","#ff9d6a","#ffe9a8","#ffb35a"];for(let l of e)s.push(Nn(l,Ci(l.x,l.y+i+.05,l.z),.035,.028,"#5f4735",5));for(let l=0;l<2;l++){let c=e[l].clone().setY(e[l].y+i),h=e[l+1].clone().setY(e[l+1].y+i),u=f=>c.clone().lerp(h,f).add(Ci(0,-.34*4*f*(1-f),0));for(let f=0;f<12;f++)r.push(Nn(u(f/12),u((f+1)/12),.011,.011,"#3a322e",3));for(let f=1;f<8;f++){let m=u(f/8),g=oe(ea(.052,1,1.25,1),sr(a[(f+l)%4],6,["#ffd98a","#ffb98a","#fff0b8","#ffcf7a"][(f+l)%4]),{cast:!1});g.position.copy(m).y-=.07,o.push(g)}}return t.add(an(s),an(r),...o),{group:t,lights:[rs(t,Ci(-6.4,1.3,9),{color:"#ffc670",power:2.4,distance:4.2}),rs(t,Ci(-3.2,1.3,9),{color:"#ffc670",power:2.4,distance:4.2})]}},fire({height:n,toWorld:t}){let e=new le,i=new le,s=en(5),r=-4.6,o=8.75,a=n(r,o),l=t(r,a,o),c=mh(Qg(s,{r:.34}),.15);c.position.set(r,a,o);let h=mh(Kg(s,{len:.8,r:.1}),.15);h.position.set(r+.85,a+.08,o+.1),h.rotation.y=1.2,e.add(c,h);let u=Zg({width:.8,height:.85}),f=$g(l.clone().add(Ci(0,.75,0)),{count:22}),m=jg(l.clone().add(Ci(0,.35,0)),{count:40,burst:1});u.material.uniforms.uOrigin.value.copy(l).add(Ci(0,.05,0)),i.add(u,f,m);let g=new Xo("#ff9a4a",2,4.6,2);return g.position.set(r,a+.5,o+.35),e.add(g),{group:e,fx:i,update(x,p,d){let w=1-.55*d.cur.rain;g.intensity=(.7+2.6*d.lamps)*w*(1+Math.sin(x*11)*.08+Math.sin(x*27)*.05),u.material.uniforms.uBright.value=.6+.4*d.lamps,u.material.uniforms.uH.value=.85*w;let y=f.material.uniforms;y.uOn.value=.2+.4*d.daylight,y.uColor.value.setRGB(.52,.53,.56).multiplyScalar(.25+.75*d.daylight),y.uGlow.value.setRGB(.36,.16,.05).multiplyScalar(d.night),m.material.uniforms.uRate.value=.3*w}}},tent({height:n}){let t=Yg({L:1.45,W:1.1,H:.82}),e=-6.75,i=8.72;t.group.position.set(e,n(e,i)-.02,i),t.group.rotation.y=-.35;let s=rs(t.group,Ci(.2,.35,0),{color:"#ffb85e",power:1.7,distance:2.6});return{group:t.group,lights:[s]}},canoe(){let n=new le,t=mh(Xg({L:2.05,B:.5,D:.22}),.06);return n.add(t),n.position.set(.9,.02,6.7),{group:n,update(e){n.position.y=.015+Math.sin(e*1.1)*.012,n.rotation.set(Math.sin(e*.9)*.03,-.12+Math.sin(e*.23)*.05,Math.sin(e*.7)*.012)}}},ducks({rip:n}){let t=new le,e=[gh(!1),gh(!0),gh(!0),gh(!0)];t.add(...e);let i=r=>[3.4+Math.cos(r)*4.4+Math.sin(r*2.3)*.7,1.2+Math.sin(r)*2.9],s=0;return{group:t,update(r,o){e.forEach((a,l)=>{let c=r*.05-(l?.12+l*.1:0),[h,u]=i(c),[f,m]=i(c+.02);a.position.set(h,-.015+Math.sin(r*2.2+l*1.7)*.012,u),a.rotation.y=-Math.atan2(m-u,f-h)+Math.sin(r*1.3+l*2)*.12}),(s-=o)<0&&(s=1.6,n.ring(e[0].position.x,e[0].position.z,r,.45,1.8))}}},lantern(){let n=new le,t=[[-3.2,-1.2],[-.6,2.6],[1.6,-3.4],[3.9,.6],[6.4,3.4],[7,-2],[-1.8,5.2]].map(([i,s],r)=>{let o=J_();return o.position.set(i,0,s),o.scale.setScalar(1.2+r%3*.15),n.add(o),[o,i,s,r*1.9]}),e=[[-1.6,1.6],[4.6,.2]].map(([i,s])=>rs(n,Ci(i,.7,s),{color:"#ffb877",power:2,distance:5.2}));return{group:n,lights:e,update(i){for(let[s,r,o,a]of t)s.position.set(r+Math.sin(i*.07+a)*.5,Math.sin(i*1.4+a)*.01,o+Math.cos(i*.06+a)*.35),s.rotation.y=i*.08+a}}},telescope({height:n}){let t=new le,e=-9,i=8.5,s=n(e,i),r=[[.2,.12],[-.2,.12],[0,-.22]].map(([a,l])=>Nn(Ci(a,0,l),Ci(0,.62,0),.02,.018,"#6b4d34",4)),o=new le;return t.add(an(r)),o.add(an([ie(Yr(.085,.07,.62,8),"#e9e4d6",0,.12),ie(Yr(.1,.1,.09,8),"#c0453a",0,.42),ie(Yr(.045,.045,.14,7),"#3b3f4c",0,-.24),ie(Yr(.02,.02,.24,5),"#3b3f4c",.1,.12)])),o.position.y=.66,o.rotation.z=-.72,t.add(o),t.position.set(e,s,i),{group:t,update(a){t.rotation.y=.5+Math.sin(a*.03)*.25}}}};function T1(n){let{root:t,scene:e,lights:i,prepare:s}=n,r={},o=[];return{make(a){let l=!1;for(let c of a)if(!r[c]&&S1[c]){let h=r[c]=S1[c](n);t.add(h.group),h.fx&&e.add(h.fx),s(h.group),h.fx&&s(h.fx);for(let u of h.lights||[])i.push(u);h.group.visible=!1,h.fx&&(h.fx.visible=!1),l=!0}return l},show(a){this.make(a);for(let l in r)r[l].group.visible=a.has(l),r[l].fx&&(r[l].fx.visible=a.has(l));o=Object.keys(r).filter(l=>a.has(l)).map(l=>r[l])},update(a,l,c){for(let h of o)h.update?.(a,l,c)}}}var J0={deer:{stand:[34,32,15,31,"iVBORw0KGgoAAAANSUhEUgAAACIAAAAgCAMAAABAUVr7AAAARVBMVEUAAAAJBQsXEQ8oISJOLRBXOBxbQChcRzBtX09yUTF1Vzd5X0GGcVSSaD6YcUihd0ytflC2iFm8kWTCmm/Vt5Hfw5rgx6bAunhXAAAAF3RSTlMA/////////////////////////////7CLc98AAADMSURBVHjarZPrDsIgDEZR2RiXQS/M939UcYtmA2Y18fxampO2wDelTrBeSQQOkuKzkxSLg6hEclZQiK80CoMQo7992pYRJ6Mv54ZjhmaK2y9XjOZAzjOztdZtMFPSTd+KuklrEBybhJzXMtHbwGrONN3XMiJtIMKs62ctZQDAFxC9bq8b45xgpSipafJcmOIcY0pFo/I9tM8cFjYvXGbTy9iyu9vQzWTIRlS8EhX3D0XtFd/P/j7J1nSVQ7Wf6lH/pvR/snEQFfWFcs4DTxwOjAy2dbgAAAAASUVORK5CYII="],drink:[34,32,15,31,"iVBORw0KGgoAAAANSUhEUgAAACIAAAAgCAMAAABAUVr7AAAASFBMVEUAAAAIBQsXEQ8ZERFPNB9cRy9hOhRjQiRqUjhxXkdyTip1VjZ4YkiJcVOXb0WceFGneUqng1qwgVG4ilu/lmnCnHHLp33avpggepVaAAAAGHRSTlMA///////////////////////////////p3EQ2AAAA20lEQVR42u2T3Q7CIAyFUXEwChtr+Xn/NxUimwU1xnjryS56ytexliHEX78KwHwAbAwBDNz1CoaYYlVoAqNGIrTVeAfLQ1NHuJyP+ibCHrFzRaiorRMhjjvZkkaPSE2I6KeBMYTL4gtUVegSjQiksLhlLdq2EGndQhgZl+N1l65xTFS/xnJEMzMLoROVvvkQXb4yU2s1VmQesr1R3qjE3w1PiJiQ+HB6BNrB9U1xxOo2KyJ+5prHzUx05juxhoTajfWSp5lRR62UlzeIe5jTG0TKl3+v5KH88m7cAIWSD7+zRspFAAAAAElFTkSuQmCC"],walk1:[34,32,15,31,"iVBORw0KGgoAAAANSUhEUgAAACIAAAAgCAMAAABAUVr7AAAASFBMVEUAAAAQCw0XEQ8oISJPLxRaOyFdRS1pTC9uXEd0VDR7XT2Da06NaEGTfF6YbUOgd02mhmKsfU2yg1O3iVq8kWPAmW3Ho3rZvJZlY9YiAAAAGHRSTlMA///////////////////////////////p3EQ2AAAA+ElEQVR42o2SgZLEEAyGe3eo0CoivP+bnmpva7Ht/WOmSfpJiEzTB4GanqRJPyEqwhMCnj8hsyH1kAcCfYf7RIDojfq5Oy2hlYJ93d2HXFcFoDocRELe9TISwUsxho01RIwZqdUmAWoV3HuSNaUSDheBTR0pUwkjhkOIzrD2WXPUO+/xlDOqRSQFb8zmdmXQbwsbtMoui9myrEWijfevo9O6ilM2pnk4YyReVW0aDKVK1RjqeYRoqStk0oOx1WVVTn8YVUWVzE4/kvvvvyiIyrmIPTrzC+8RUXp53rqQgg+Ro6OHPbUIr/efNhsjrLKbNKz6svdt/9Mv+Q4QgQTht7QAAAAASUVORK5CYII="],walk2:[34,32,15,31,"iVBORw0KGgoAAAANSUhEUgAAACIAAAAgCAMAAABAUVr7AAAASFBMVEUAAAAXEQ8XEhRMLBBUNBtWSj9XPipbNxRbPSNdRi1oTC9zUzN1WTx8Xj+CaUuKclOdc0iihWOrfE2zhle6jl/BmW3HpXzXupNuxdY8AAAAGHRSTlMA///////////////////////////////p3EQ2AAAA/UlEQVR42o2SiXaEIAxFmWpbhLAIBP7/TwuoBQGHeUcFwj2JWQh5EBdkJolyhggPM4Tb3xnCNAKfeEF8uZ9JIGu1+Hr3t+h2+F5ezwR4NF0U4PxGuDYhEB6RZ0UWvHdmaf36iNRqqwLYypn1RqgQstkVwup7HAEhE0XWNEhsazbbrIMQS9eR6FprkxQhq+XSNy2WSqpI6d3GdBSl/QCFsG+HWNoOehZ8YP8J+p2NRsyXMVQoB3MrmaoQTtQAyU85qD4SJEfXPh26kWTp+rJCfShIqgI/S5G9sXZatlzLE6HVt4geSO7/to6RajkLS9dnhN5tl662rudLqvUj/QEPrBIKxCu1+wAAAABJRU5ErkJggg=="]},otter:{swim1:[44,15,21,12,"iVBORw0KGgoAAAANSUhEUgAAACwAAAAPCAMAAACoYt2rAAAARVBMVEUAAAASDQ4vGxY9JBhFKRpOMSFWOihaQC5cSTlnTjlrVUJ4VD1+XUWIZ06RcVeYeF+fgGWhhW6qi26uk3i1mHy2nYfCqZGntb5YAAAAF3RSTlMA/////////////////////////////7CLc98AAACCSURBVHja5ZHRDsIgDABxg0IZpaMt/v+nCiYaXTTZky9e+ni9pKlzfw2kiKflSCQYz7lYSxNm+C68sNfKdCFePps5m5nKRM1apUJi/SjjXe3XiYmqaO/KtGHRjOl5Q8LRywYOeO8TbbU1Zh7ZDWFN71UfAoAfew9gDEAIfl2W3/zoBjApByWdD6QAAAAAAElFTkSuQmCC"],swim2:[44,15,21,12,"iVBORw0KGgoAAAANSUhEUgAAACwAAAAPCAMAAACoYt2rAAAARVBMVEUAAAASDQ4wGhM4Ixo/IxZCNy9HKhxPMyNTNydWOihZSzpcPyxjSTZpTzpsVEB3VD2BXkaKaVGRcVedfmWoiW6wlHy9pYucTezxAAAAF3RSTlMA/////////////////////////////7CLc98AAACHSURBVHja3ZHLEsIgDEUREQg0FfLg/z/VYEddtIu6ceFZZZIzN5mJc3/H8oULXHGpJ+XaSITg3BHUmS5E1+Mxrga+YKLeiNgfq2OiMtExpLd7t8btvWqG4YqzlLHJbKgq94YVSymfuBAzsSi4ZAtFzKMNi0Xwu3tDTBCdy7CRn6QUg/c/+ucDR+AJGBCoMMMAAAAASUVORK5CYII="],lie1:[44,19,21,15,"iVBORw0KGgoAAAANSUhEUgAAACwAAAATCAMAAADcdh9LAAAASFBMVEUAAAASDQ4kGhw6HxNCTVdILB5PMyNWOilYbnldRTReUkNpSzdpfIZ/X0iRdl2sl3+tkXa2nYG7p47IrpHQtZLW5OffyKXn07ETpaL5AAAAGHRSTlMA///////////////////////////////p3EQ2AAAAqUlEQVR42uWS3Q7CIAyFUYTCoF2B2b3/m1okmiySLN6Z+N3w09ND22DM/xG+EeccshLCyIon1jnfOzmYqJyXEphu6spMaCfxCIejJ28clQthmqgjPS/pRSmRSl115z7FoO9pZO+IyMbCJNdd6jIpwyccyiEWQmxrLctBm9Lo1wLJU9ha5dJkI8YVj7NwDnQ8mqHG6sfvmpu0NOvNeQCwzvel4wfO2p/8Yg92VQqfPj91kQAAAABJRU5ErkJggg=="],lie2:[44,19,21,15,"iVBORw0KGgoAAAANSUhEUgAAACwAAAATCAMAAADcdh9LAAAAS1BMVEUAAAASDQ4kGhwzHBRBPkFJLR5SNiZZcHtaPy5cUEFjSTZme4ZugIl8XEWJdluQcFeZe2GhhGmwlnrCrpXJ2dvdxaPlzqro07Pr2r/54HIvAAAAGXRSTlMA////////////////////////////////MFNJ3QAAAKhJREFUeNrlktEOwiAMAFEs67rVdq1s+/8vFVAflpDMRxPvhQCXAxJC+D/mIYSh8p09zY/K1HQ8sYdiu9c0EuJ5/SZVQrOFobNNxwRICqB2EabYkaUt3t+oGam5LSqdNHKs5voiZ8uL5uuWfexcA4jv69Zotgp7KY8Hl4jaGFHztu8l5W7m2cXY+JgFSFh8QmbJ5XBVlUbRqfc2SAlThDZ8KDOI8Se/2BPs4ArXM9hQkQAAAABJRU5ErkJggg=="]},bear:{walk1:[40,28,18,27,"iVBORw0KGgoAAAANSUhEUgAAACgAAAAcCAMAAAAkyw3kAAAARVBMVEUAAAAXFSIjICoqJi8uKjIzLjY3Mjk7NTs+OT9EP0NJQ0ZPSUxTTk9XUVJaVVRcS0FhWlpoYV9sSy9tZ2R/eHG8lG7p3MQZ5uVvAAAAF3RSTlMA/////////////////////////////7CLc98AAAFKSURBVHja3ZNrcsMgDIQD4iEJREVIev+jVjjYTe32At0f9sj6ZsWK8e3231VEWhOmv/p19qcem8bA9Cu2+ofG6JJvBc/TztToqiqkBfmN46N9qDcxdYplUPgGx0ldRWop0jhpb7BzsWnfia4WZ5oVImJ7N/n8+FgglJVXdlXDckqZq1Tm53ORnnRmtI/V5jHTNMMYACJijvn53AP5/nh0oSVELE1KAu89gD3v9/sCgx1R2WaZYowBpWuJ3r30th4aKpwAwpSZ5GpZkrteC/dGcU5agjxP4K/c0O1Ea5QzMhkZ3dVQEDwc38ESo1leQeXoU877LKwI0SzPs6nX5B1ygfc6XUkzDM62XmrYa5j1FZTstvupJWy7qulVn0jqZctnwypbh5S3FA7PoNIrnks8rWJZq56W78ED7wtb13Vcmsefq3Tur//tu/MFHSgVrTJh1fMAAAAASUVORK5CYII="],walk2:[40,28,18,27,"iVBORw0KGgoAAAANSUhEUgAAACgAAAAcCAMAAAAkyw3kAAAARVBMVEUAAAASEB4WFCEaFyMfHCclIiwsKDE1MDc9OD5DPkNJQ0ZPSkxUTlBYUlNcS0FgWlpqZGFsSy9zbGh/eHK4j2nIpH7p3MTQ49SkAAAAF3RSTlMA/////////////////////////////7CLc98AAAE/SURBVHja3ZNrksIgEISjAeYFDibu3v+o2yQkxqgX2P5jhfmqmx7KYfjvslwglW/zZdw0L5oq02dsftVUa+HB+JT2ik1QdfcibqIHTrfpqtq03KIKWZX0BNfZQV5KVkMl8lp2kIo/Ce+VTEQUv15+b7cOJmvfR2VTYSLWDGN9/HQyiE+TFxzmbKaq8FKmlBIxM/HjsRWKdZ5rkS4MEWEUIcAx3O/3LbtiG/DoSlyqA7xcFx3Wgzbol3ZJ65Kub68ihZGIjLgooFzmFN9B9QYiasm6XKj543rjBxAk7Q7kzZA5nJNrJgK4G0hrkhASzoaaAjan21NpQZMAMJ7AwuMQWUsnFQm4RjxbSrV2HsRyB31ZTeCTJc7H9SHN0tOwHbxakvW+QbKGVkV6rXjYRNO4fa2DpNt4HK9f/l/r4NP4D7+qFjf4Ix6qAAAAAElFTkSuQmCC"],sniff:[40,28,18,27,"iVBORw0KGgoAAAANSUhEUgAAACgAAAAcCAMAAAAkyw3kAAAARVBMVEUAAAASEB4XFSIhHScnIy0tKTE0LzY5NDs/Oj9FP0RMR0pQS01VT1BYU1NhWlpnRy5rZGF1bWh/eHKnf1q1jWfGoXvp3MSEodVPAAAAF3RSTlMA/////////////////////////////7CLc98AAAEdSURBVHja3ZJhYsMgCEatEQQRq123+x91WLM0tkkPsPfPfC8gJM79dySrkfgsz4/cuD1olfBQW/ONVouE926z1lqrtWh6E9OartSOqjAtLyLXV0r3mGmuiVqeRhkT5cQdmMQgqmuuT43IRJ0mX6i0VlSyIWmUYkKMnJpONUO93WrmFSJKtvCIyFKYmJ4iVNuaJTFaigiktkQEsOaQatkVJVuaBYMQomQhWAJaeS15NzopYwhLGCxgF8BwuWDqg/20uhfBAj+4+C565zyJJOL7N2+LzAR+Nx0M0S12aYhf9+v6PKrEcCR6329yvW6fJkvcew7SELs6B8zT9wdboz/6G/9abed8IgbmOYgnopV8EeVEDHNrexGPRef9x/MvRiUSv2XjWFwAAAAASUVORK5CYII="],stand:[24,36,12,35,"iVBORw0KGgoAAAANSUhEUgAAABgAAAAkCAMAAACkEQocAAAASFBMVEUAAAAYFiIjICoqJi8xLDQ2MTg8Nz1EP0NJREdOSEtUTlBXUlNhW1plTT1rZGJ6Xkh8dW+HZkmjjnnArJPFvrHm28bp3MT37tk5ay7aAAAAGHRSTlMA///////////////////////////////p3EQ2AAABFklEQVR42p3Q22KDIAwGYDnkRChz1JX3f9MFrVOxV8tlPhJ+mKZ/l0pSFRIa+pjnXiWhG2WFLH5cBcUq3wcmyDm/6vy6gSfWZ+V6gwARa/36HkFKFn48HnEA3SLhWtd+D6XKhHxKTBa0U3/6DOROkHVuz6yJaovkL1Bae9W0tCVQOIEmLUuzWjDQ8XoDVtX5p1WMgY5LuIhkW6czkcER6w/SCumATKK9hGwVajgAqfdtAGIA5fclWHLEDtw3eUg7ROUAsvZtwHvv9ljOeWAhshsMLv9r4T/2J0y89W3TWWJPBGs/hMsIKr/P30Bw68cREvagATDeoae2J97A4jhMH8BtnwAjwAZyhZh4XREYr6nc/nFu/8BfZrgOWqZ7wzAAAAAASUVORK5CYII="]},owl:{open:[14,19,7,18,"iVBORw0KGgoAAAANSUhEUgAAAA4AAAATCAMAAACX3symAAAAPFBMVEUAAAAwHA44IRE/KBVSOSNfRy5gNABsVj16YUV7SgCLajuMcFGXe1qhhmarknLDqYPTuZHjzafosErypSxMsGl1AAAAFHRSTlMA/////////////////////////7rhY6kAAABzSURBVHjabY9ZDsMgDAUhwcEBL7i9/11rPuxUakcI6Wm8QCk/AOy7t8h9A5nMVG2FRXubH3iso2GbKr9kntHcJk08cpEuh8MCswhlcZNtKapBhPnLskudNaN3Uo4+py7lXnMvIWK+ohw0xqjPj+/russfPuaWBPqECkSiAAAAAElFTkSuQmCC"],blink:[14,19,7,18,"iVBORw0KGgoAAAANSUhEUgAAAA4AAAATCAMAAACX3symAAAAP1BMVEUAAAAyHg89JhNJMh5XPylcQjBgNABjSzJvWUB7SgB+Y0ONb06Xe1qhhmanjm+wl3bApX/Ms43YvI7kzqjosEqVSu9JAAAAFXRSTlMA//////////////////////////9QsPovAAAAeElEQVR42m2P2w7EIAgFbdVqBRSw//+ttd3APuxOiMlhxEsIP5TyrDVZrotP7006haeYbTPPVabrfHAbWejqsNtwBIS2WcqsIkpmM9EY6JvT0AV67J3oayOJKoOdlagjYDO7AwtT8ZsStlqj/3Bbr/DRxXkcZ/jDDQUXBSnHMsWSAAAAAElFTkSuQmCC"],side:[14,19,7,18,"iVBORw0KGgoAAAANSUhEUgAAAA4AAAATCAMAAACX3symAAAAPFBMVEUAAAAyHg89JhNPNR9XPylgNABjSjJwWkB7SgCIa0iSeFmghGOmjG2zmXfCqIPRt47bxJ7n0arosErypSxbL6FDAAAAFHRSTlMA/////////////////////////7rhY6kAAAB1SURBVHjabY5bDsMgDARNIBA/MCa5/11LVNmJ1M4H0rBarQF+qPV+W3Fvi+/fDZmaKWXXOec1+XrpNNy8KjwUT1fIRNhSDHUbY7CnhaV3im7pZu9URPhJM6+qYgoVoifdSIdyjaWyZltcAYkQo7o49v2AP3wAvO8EnWKDE+4AAAAASUVORK5CYII="],fly1:[30,26,14,13,"iVBORw0KGgoAAAANSUhEUgAAAB4AAAAaCAMAAACXfxyGAAAAOVBMVEUAAAA0Hw9IMB9PNiJWRStaPydeQidjTTVkRiptVz56XUGDaEqZe1iliGWwlHK7oX3Wv5rkzafypSxGgsDoAAAAE3RSTlMA////////////////////////Pj/cLQAAAHVJREFUeNrtkEEOQjEIRPsLLYVCsd7/sJK40lQ2Jq58S16GTKaU38C5JqZMd1vZgypi8FlfrQm1xMOAJF6uXgcwnyvGuddO5n6bB+lrhgaxve9veSYLdIRm3dvxdREitbVshlZ1p8NmHohMIkQ8VMMn5c+3PADdowPj2GVXcgAAAABJRU5ErkJggg=="],fly2:[30,26,14,13,"iVBORw0KGgoAAAANSUhEUgAAAB4AAAAaCAMAAACXfxyGAAAAOVBMVEUAAAAtGQ44IhFGLxxSOCNXRCxhSjFmUThvWT+BZ0uWeVmgg2OmiWisjWixlXK5n3zDrYnhyqTypSyRjMsIAAAAE3RSTlMA////////////////////////Pj/cLQAAAGNJREFUeNrtkUkKw1AMQ9Pf2vIUO+79DxvILhPkAHlLPYQMnqaXR4gIbnIBOKtaTxJSlemhGt3/Qx9wD/cyY7HuhXaWwTZnRKr8zKvO44xKM2JlJqKL02CMcWk2vuMz3r8+YgVz7wNXLvsAxgAAAABJRU5ErkJggg=="]},king:{perch:[18,17,7,15,"iVBORw0KGgoAAAANSUhEUgAAABIAAAARCAMAAADnhAzLAAAAPFBMVEUAAAAAOWsAda0SDQ4WYYoZFh8wjcBDlcVYQTZmpsx2iZJ3JACEt9CUAQSoqKS4WwDYdyHZnG3rkkjw49PQPECDAAAAFHRSTlMA/////////////////////////7rhY6kAAABYSURBVHjahc9JEoAgDARAwJgYQJb4/7+qJ2Uoyzl2ZXXuM0SEkrMSki7s3xIPMwnrnYdaK0Mjabe6waRiLY2kajZRn6okIjFzgkNDIFgo3uM31yf7JD85AfWvAroNcwUfAAAAAElFTkSuQmCC"],fish:[18,17,7,15,"iVBORw0KGgoAAAANSUhEUgAAABIAAAARCAMAAADnhAzLAAAAPFBMVEUAAAAAOnUAWIoAdawPFCYSDQ4YExkfZo0iNEU4kMJOanpSREBwrM13JACSmJmUAgXBYwDgfirm49nnmVtmQzr9AAAAFHRSTlMA/////////////////////////7rhY6kAAABdSURBVHjahc/RDoAgCAVQxNJQQ5H//9dam21hLZ7gbFwGwGelGI3EUgpOtNJ2NjyEuyr5JYTc00jqInwN6V5Tadkkscpuwy3hGxE3Q0T0FEDv0Rwk5+w3DqBO8lMHfNEDZdJ+j4IAAAAASUVORK5CYII="],fly1:[26,26,12,13,"iVBORw0KGgoAAAANSUhEUgAAABoAAAAaCAMAAACelLz8AAAANlBMVEUAAAAAPHYAUIIOER4SDQ4ZbKUvZogxT2syLDFLaIV0IAB1j6V2qsqELwCyk3/IbBrPwLHa5OOAB5vuAAAAEnRSTlMA//////////////////////9ewYY+AAAAXklEQVR42u2OWw6AMAgECxX6oq3e/7IWjYnRcgAT55PJLuvcd2A0FYAh0AGBlSE6HE8cqWOW909URUVkoahc4waiBmmTkry/JUIorbWEoa8tx0dfrX2QB5ONxvnnZAeGnAKDC6jBBwAAAABJRU5ErkJggg=="],fly2:[26,26,12,13,"iVBORw0KGgoAAAANSUhEUgAAABoAAAAaCAMAAACelLz8AAAANlBMVEUAAAAAHUkAMWwASnkAV4wQDBISDQ4sKzMwaI0yTWdJMChKh7NqosZ2IwB3iJmamJi8fU/EysqOzX9cAAAAEnRSTlMA//////////////////////9ewYY+AAAAXklEQVR42u2RXQ6AIAyD+Zla6CZw/8uKTySCFzD28VvWtKlzv7CmEEAhM4cSVN153BoYqiSFrZ3w2/iIKZXSL5DaquWHn9XuJtnM5gwJYFiHjp7xpU9wMbyWDV9a7gLh3ALSfVtesQAAAABJRU5ErkJggg=="],dive:[26,26,12,13,"iVBORw0KGgoAAAANSUhEUgAAABoAAAAaCAMAAACelLz8AAAANlBMVEUAAAAAJEoAPXsAUYkEZJsSDQ4WEho2fK9SlsRTUlqJNgCbTgCbgnedsb7Yeijok071rnb79uiImC8XAAAAEnRSTlMA//////////////////////9ewYY+AAAAVklEQVR42s3RMRKAMAhE0SgokQSj97+spven0MZt3+wAQ0r/ijKJIG02sExWmlGvE1o1m7mmz+atKlA3oWm+R6YLyhlEfsQC05I7LXJnWvkDI3pX+5gLt/4CGENQKv0AAAAASUVORK5CYII="],back1:[26,26,12,13,"iVBORw0KGgoAAAANSUhEUgAAABoAAAAaCAMAAACelLz8AAAANlBMVEUAAAAAPHYAUIIQZ6ASDQ4aGiQkdKwrQ1s6ZYNdncZwIwB4iJOELwCmlYyousPHaAjHhFPa5OMz5VPYAAAAEnRSTlMA//////////////////////9ewYY+AAAAYElEQVR42u3OYQ6AIAiAUQFFUDO7/2WjWmurOEBb30/fBEL4ToIuATiAARi8P0S7yYsZMYj0504kM1LVyDklqedxlrIZ8tKrpHjNxZwnS1BGH6Xc5rU2W6U8YMt5/jtaAYtjAoZl+yHEAAAAAElFTkSuQmCC"],back2:[26,26,12,13,"iVBORw0KGgoAAAANSUhEUgAAABoAAAAaCAMAAACelLz8AAAANlBMVEUAAAAAHl0AMGwAT4AOER4SDQ4vaI4yTWc3LjFKh7NUYGpln8R2IwCJkJanbkiousPHhFLa5OMLzGeWAAAAEnRSTlMA//////////////////////9ewYY+AAAAYUlEQVR42u2RXQqAMAyD6zqzxnZu3v+y7kEQ/LmAmMcvEBIi8gvPFAo06J3DCbrPNLOlnhjuJJVbq8hZZDksLaXW4UB762GXvFhHGiwi7h0KwPRcWifqy54kml7Hpi89twN9mwKJ8hCyYwAAAABJRU5ErkJggg=="]},goose:{up:[24,18,11,10,"iVBORw0KGgoAAAANSUhEUgAAABgAAAASCAMAAAB2Mu6sAAAAM1BMVEUAAAAqIyQ2Ixo7Mi5RSEFaUUhcPythV0toXVFuY1ZxbWiFd2iQgnOQjoaaXR6ai3momoZFRDyLAAAAEXRSTlMA/////////////////////xAVQKEAAABYSURBVHjazZBBDsAgCAS1KwWkVv7/Wq3emnDorXNkliUhpU1JAYhMVo6MUbRSgzYwovuEL0JVjQjCZXHez7C1Ju7emaibIE+OHa+Vp/BLrCC/qmgRPuYvDPc0AiVUJxH4AAAAAElFTkSuQmCC"],mid:[24,18,11,10,"iVBORw0KGgoAAAANSUhEUgAAABgAAAASCAMAAAB2Mu6sAAAAM1BMVEUAAAAuJCM2Li1FPjhTSUFXUUhcPytgVUtmW09taGN+dGmQjoaShHKaXR6fkH6ll4WtnojvCK5KAAAAEXRSTlMA/////////////////////xAVQKEAAABKSURBVHjazczBEcAgCERREQgrkmj/1UbNLWMBvuNfhpROlhnYDmQRopvBipmCYbJc94y1VvQeGOFxZJq+8+JorY3owvR7pYukw72MKwHTp7nE2QAAAABJRU5ErkJggg=="],down:[24,18,11,10,"iVBORw0KGgoAAAANSUhEUgAAABgAAAASCAMAAAB2Mu6sAAAAM1BMVEUAAAAsJSU2Ixo2LCo9NjNEPjpSQzhTS0NkWU1tY1Rva2d/c2aFdmeSh3mZkICaXR6pmobhHbYoAAAAEXRSTlMA/////////////////////xAVQKEAAABTSURBVHja1Y5BEoAwCAOLrUCpYP7/Wtvxphy9uMclk1DKf9HE9YmCu8qC+VzSIxRAwDUOrZWItjtuNg+O6CY7ParEA6NJMtLgNXuIBqe+vLo/5ALhwAJpx9TmZQAAAABJRU5ErkJggg=="]},balloon:{fly:[34,54,17,53,"iVBORw0KGgoAAAANSUhEUgAAACIAAAA2CAMAAACV3rt9AAAAUVBMVEUAAAAAO1QcZX8+GgxBh6BPLRtglaZlPSVpWkp+XSuHqrGPFQSeblCfiWendQCnno2pKRS3PibBrZPHwa/NTzTYnyDo1bvpeVnymHfzwF788NVV9yzYAAAAG3RSTlMA///////////////////////////////////EaXI1AAABeklEQVR42t3U63KDIBAFYBqNkJSVKIYo7/+gPbuoaLzkX6fTM8Rk9JtdJIpSb7GkzkK2sTFSTUeMqO/7iAzDsIuIYp/JEMluRBQRmAQxkTYizETK4Jd9E1JE+iSCMiszFVmSdau5yJqEeNsWSVNJ8x1CyJ1ykRWBCfoT8cEsyEtyRsKKxIn4kVzKKqcs+ZNyQb4Sib68Y2oAgb+gQvAQdweTiL8zwcnSg5RMPJOqmqqoS5WL5xaX3Gdvuk9J65zJ97y5oycP731auxtm0HeSIPH+WXPIOTcur8HpRFpcx2hF1G5uhDI+vIT0TPyCTP+RMjgr5OUlNPXR+YGB6ZoOQ8RcxCyeOtO2ruHgum/dThEY5zomWAqMsYhevwIwD8Riio62bUZjl4S2gk0Dw0SKmL132nArSmRfwJB0Qh8yR5uHwcq0TA6F0vRouA/p4z3oei0QXZxsU9ciHw+rfCT2m4/17WxDTET9N3J6z1g7pDgl2iL6N4hE/dn8AJ7TNvKeYQZ8AAAAAElFTkSuQmCC"]}};var R1=Math.PI*2,ls=(n,t,e)=>Math.min(e,Math.max(t,n)),ne=(n,t)=>n+Math.random()*(t-n);var hi=n=>(n=ls(n,0,1),n*n*(3-2*n)),Z0=n=>n.daylight>.75,$0=n=>n.night>.85,C1=n=>n.night>.12&&n.night<.8,I1=n=>n.weather==="clear"&&n.cur.clouds<.3,Xr=n=>n.cur.rain<.1&&n.cur.snow<.1&&n.cur.fog<.3,ar=[{id:"rainbow",name:"무지개",hint:"비가 막 그친 낮",at:["lake","valley"],rare:0,when:()=>!1},{id:"meteor",name:"별똥별",hint:"구름 없는 밤",at:["lake","valley"],rare:1,when:n=>$0(n)&&I1(n)},{id:"geese",name:"기러기 떼",hint:"새벽이나 노을 진 하늘",at:["lake","valley"],rare:1.1,when:n=>C1(n)&&Xr(n)},{id:"king",name:"물총새",hint:"낮에 등불 위를 보세요",at:["lake","valley"],rare:1.2,when:n=>Z0(n)&&Xr(n)},{id:"deer",name:"고라니",hint:"새벽이나 저녁의 물가",at:["lake","valley"],rare:1.1,when:n=>(C1(n)||n.hour<10||n.hour>16&&n.night<.8)&&n.cur.rain<.3},{id:"otter",name:"수달",hint:"물결이 저 혼자 갈라지면",at:["lake","valley"],rare:.9,when:()=>!0},{id:"school",name:"은빛 물고기 떼",hint:"물속이 반짝일 때",at:["lake","valley"],rare:.9,when:n=>n.night<.6},{id:"owl",name:"부엉이",by:["울음소리 녹음 felix.blume · CC0","https://freesound.org/people/felix.blume/sounds/612651/"],hint:"밤에 등불 위를 보세요",at:["lake","valley"],rare:1,when:n=>$0(n)&&n.cur.rain<.2},{id:"firefly",name:"반딧불이",hint:"맑은 밤의 물가 풀숲",at:["lake","valley"],rare:0,when:()=>!1},{id:"balloon",name:"열기구",hint:"맑은 낮, 산 위의 하늘",at:["lake"],rare:.9,when:n=>Z0(n)&&I1(n)},{id:"dragonfly",name:"고추잠자리",hint:"볕 좋은 낮의 물 위",at:["lake"],rare:1,when:n=>n.daylight>.5&&Xr(n)},{id:"leaves",name:"낙엽비",hint:"숲에 바람이 불 때",at:["lake"],rare:.9,when:n=>n.night<.7&&Xr(n)},{id:"aurora",name:"오로라",hint:"눈이 그친 깊은 밤",at:["lake"],rare:.35,when:n=>n.night>.95&&n.cur.clouds<.35&&(n.snowCover>.05||Math.random()<.3)},{id:"bear",name:"반달가슴곰",hint:"못 뒤의 등성이",at:["valley"],rare:.6,when:n=>n.night<.75&&n.cur.rain<.3},{id:"butterfly",name:"나비 떼",hint:"볕 좋은 낮의 꽃밭",at:["valley"],rare:1,when:n=>Z0(n)&&Xr(n)},{id:"petals",name:"꽃보라",hint:"벚나무에 바람이 불 때",at:["valley"],rare:.9,when:n=>n.night<.7&&Xr(n)}],il=Object.fromEntries(ar.map(n=>[n.id,n])),j0={};function xh(n,t){let e=n+t;if(j0[e])return j0[e];let[i,s,r,o,a]=J0[n][t],l=new _n,c=new Image;l.magFilter=l.minFilter=Ve,l.generateMipmaps=!1,l.colorSpace=kn,c.onload=()=>{l.image=c,l.needsUpdate=!0,h.ready=!0},c.src="data:image/png;base64,"+a;let h=j0[e]={tex:l,w:i,h:s,fx:r,fy:o,im:c,ready:!1};return h}function k1({env:n,geo:t,boards:e,lampAt:i,ripple:s,splash:r,sound:o}){let{project:a,VIEW_W:l,DOCK:c}=t,{board:h,lit:u}=e,f=i||[c.x,c.y+1,c.z],m=(T,A,U,...O)=>T.stand(xh(A,U),...O),g=230;function x(T,A=0,U=g){let O=document.createElement("canvas"),H=new qo(O),z=h({order:A});O.width=l,O.height=U,H.magFilter=H.minFilter=Ve,H.generateMipmaps=!1,H.colorSpace=kn;let Y=O.getContext("2d");return z.put(H,l,U,0,0,T),{b:z,g:Y,tex:H,w:l,h:U,begin(){Y.clearRect(0,0,l,U)},end(){H.needsUpdate=!0},free(){z.hide(),H.dispose()}}}let p=()=>{let[T,A]=a(...f);return[T,A]},d=[[255,84,74],[255,150,62],[255,226,96],[110,214,118],[86,176,240],[96,112,226],[166,104,214]],w={rainbow(){let T=be()==="valley",[A,U]=a(5.2,0,-10.2),O=T?Math.round(A)-6:322,H=T?Math.round(U)+6:232,z=T?118:206,Y=T?17:24,W=x(T?-8:-14.7,T?5:0),I=W.g.createImageData(W.w,W.h);for(let X=0;X<W.h;X++)for(let Z=0;Z<W.w;Z++){let lt=Math.hypot(Z+.5-O,X+.5-H),wt=(z-lt)/Y,At=(lt-z-Y*1.1)/(Y*1.3),Ct=(X*W.w+Z)*4;if(wt>=0&&wt<1){let ht=ls(wt*7-.5,0,5.999),G=Math.floor(ht),Tt=d[G].map((yt,gt)=>yt+(d[G+1][gt]-yt)*(ht-G)),ct=Math.sin(ls(wt,0,1)*Math.PI)**.7;I.data.set([Tt[0],Tt[1],Tt[2],104*ct],Ct)}else if(At>=0&&At<1){let ht=d[Math.floor(At*7)];I.data.set([ht[0],ht[1],ht[2],20*Math.sin(At*Math.PI)],Ct)}else wt>=1&&I.data.set([255,255,240,18*(lt/z)**3],Ct)}W.g.putImageData(I,0,0),W.end();let V=44;return{life:V,shot:11,focus:()=>T?[O,H-66,1]:[O-70,104,.5],update(X){W.b.u.uAlpha.value=hi(X/7)*hi((V-X)/9)*(.55+.45*n.daylight)*(1-n.cur.clouds*.35),u(W.b,{floor:.2}),W.b.u.uLight.value.setRGB(1,1,1)},end:W.free}},meteor(){let T=x(-22.4),A=[],U=22,O=.6,H=0,z=null;return{life:U,shot:null,focus:()=>[z?z[0]:320,z?z[1]:60,1],update(Y,W){if((O-=W)<0&&Y<U-2){O=H++%4===3?.25:ne(.8,2.3);let I=ne(.36,.62);A.push({x:ne(120,690),y:ne(-14,26),dx:-Math.cos(I),dy:Math.sin(I),v:ne(230,330),len:ne(34,74),t:0,life:ne(.55,.95)})}T.begin();for(let I=A.length-1;I>=0;I--){let V=A[I],X=(V.t+=W)/V.life,Z=V.x+V.dx*V.v*V.t,lt=V.y+V.dy*V.v*V.t,wt=Math.sin(ls(X,0,1)*Math.PI)**.6;if(X>=1){A.splice(I,1);continue}for(let At=0;At<V.len;At++){let Ct=1-At/V.len;T.g.fillStyle=`rgba(${At<3?"255,255,255":"190,220,255"},${wt*Ct*Ct})`,T.g.fillRect(Math.round(Z-V.dx*At),Math.round(lt-V.dy*At),1,1)}T.g.fillStyle=`rgba(255,255,255,${wt})`,T.g.fillRect(Math.round(Z)-1,Math.round(lt),2,1),X>.35&&X<.6&&Z>110&&Z<530&&this.shot===null&&Y>1.5&&(z=[Z+14,lt+34],this.shot=Y)}T.end(),T.b.u.uLight.value.setRGB(1,1,1),T.b.u.uExp.value=.62},end:T.free}},geese(){let T=x(-14.7),A=Math.random()<.5,U=A?1:-1,O=9+Math.floor(Math.random()*4),H=be()==="valley",z=H?26:ne(42,62),Y=25,W=["up","mid","down","mid"].map(lt=>xh("goose",lt)),I=[];for(let lt=0;lt<O;lt++){let wt=Math.ceil(lt/2),At=lt%2?1:-1;I.push([wt*15.5+ne(-1.5,1.5),wt*At*(H?2.6:5.2)+ne(-1,1),ne(0,4)])}let V=Math.ceil(O/2)*15.5+40,X=(l+V)/Y,Z=lt=>A?-20+Y*lt:l+20-Y*lt;return{life:X,shot:(l*.5+20+V*.3)/Y,focus:()=>[ls(Z(v.t)-U*V*.35,60,580),z+(H?24:12),1],update(lt){v.t=lt,T.begin();for(let[wt,At,Ct]of I){let ht=W[Math.floor(lt*6.5+Ct)&3];if(!ht.ready)continue;let G=Math.round(Z(lt)-U*wt),Tt=Math.round(z+At+Math.sin(lt*.7)*3+Math.sin(lt*3+Ct)*.8);T.g.save(),T.g.translate(G,Tt),A||T.g.scale(-1,1),T.g.drawImage(ht.im,-ht.fx,-ht.fy),T.g.restore()}T.end(),u(T.b,{floor:.05})},end:T.free}},balloon(){let T=h({order:0}),A=Math.random()<.5,U=84,O=xh("balloon","fly"),H=Y=>A?-34+Y/U*(l+40):l-Y/U*(l+40),z=Y=>Math.round(27+Math.sin(Y*.13+1)*7);return{life:U,shot:34,focus:()=>[H(v.t)+17,z(v.t)+40,1],update(Y){v.t=Y,O.ready&&T.put(O.tex,O.w,O.h,Math.round(H(Y)),z(Y),-14.7),u(T,{floor:.1})},end:T.hide}},aurora(){return{life:52,shot:17,focus:()=>[300,96,.5],update(A){n.sky.aurora=.9*hi(A/11)*hi((52-A)/13)},end(){n.sky.aurora=0}}},deer(){let T=h(),A=be()==="valley",U=A?-10.9:8.2,O=A?4.4:5.4,H=14.2,z=.82,Y=(H-O)/z,W=Y*2+21,I=[560,320];return{life:W,shot:Y+6,focus:()=>[I[0],I[1]-6,2],update(V){let X=O,Z="stand",lt=!0;if(V<Y)X=H-z*V,Z=["walk1","stand","walk2","stand"][Math.floor(V*5.2)&3];else if(V<Y+21){let wt=V-Y;Z=wt<3?"stand":wt<11?"drink":wt<14?"stand":wt<18.5?"drink":"stand"}else X=O+z*(V-Y-21),Z=["walk1","stand","walk2","stand"][Math.floor(V*5.2)&3],lt=!1;I=m(T,"deer",Z,X,Math.max(.03,de(X,U))-.02,U,lt,1),Z==="drink"&&!A&&Math.random()<.02&&s(X-1.1,U-.9,.3),u(T,{floor:.12})},end:T.hide}},otter(){let T=h({order:4}),A=[11.2,-1.6],U=[1.4,1.2],O=1.15,H=Math.hypot(U[0]-A[0],U[1]-A[1])/O,z=H+19,Y=0,W=[400,250],I=!1;return{life:z,shot:H+5,focus:()=>[W[0],W[1],2],update(V,X){let Z=Math.min(1,V/H),lt=V-H,wt=Math.sin(V*.9)*.35,At=A[0]+(U[0]-A[0])*Z,Ct=A[1]+(U[1]-A[1])*Z+wt*Math.sin(Z*Math.PI);if(lt>0&&(At-=lt*.06),yn(At,Ct)<.05){T.hide();return}if(lt>16){I||(I=!0,r(At,Ct,.7),o.plop(.45)),T.hide();return}let ht=Math.floor(V*(lt>0?1.6:4))&1;W=m(T,"otter",(lt>0?"lie":"swim")+(ht+1),At,0,Ct,!0),(Y-=X)<0&&(Y=lt>0?1.5:.34,s(At+(lt>0?0:.35),Ct,lt>0?.55:.6)),u(T,{floor:.14})},end:T.hide}},school(){let A=We.binge,U=[],O=[-9.5,-6.2],H=[3.5,.6],z=[10.8,5.8],Y=25;for(let I=0;I<52;I++){let V=ne(0,R1),X=Math.sqrt(Math.random());U.push({sp:A,len:ne(12.5,16),a:Math.cos(V)*X*2.3,b:Math.sin(V)*X*1.35,p:ne(0,6),lag:ne(0,.03),x:-99,z:-99,d:.25,head:0,swim:ne(0,6),bend:0,fade:0,up:!0,hidden:!1})}let W=I=>{let V=1-I;return[V*V*O[0]+2*V*I*H[0]+I*I*z[0],V*V*O[1]+2*V*I*H[1]+I*I*z[1]]};return{life:Y,fish:U,shot:12,focus:()=>{let[I,V]=W(v.t/Y),[X,Z]=a(I,0,V);return[X,Z,1]},update(I,V){v.t=I;for(let X of U){let Z=ls(I/Y-X.lag,0,1),[lt,wt]=W(Z),[At,Ct]=W(Math.min(1,Z+.02)),ht=Math.atan2(Ct-wt,At-lt),G=Math.sin(I*1.1+X.a)*.35;X.x=lt+Math.cos(ht)*X.a-Math.sin(ht)*(X.b+G),X.z=wt+Math.sin(ht)*X.a+Math.cos(ht)*(X.b+G),X.head=ht+Math.cos(I*1.1+X.a)*.18,X.swim+=V*13,X.bend=Math.sin(I*5+X.p)*.25,X.d=.15+.1*Math.sin(X.p),X.hidden=yn(X.x,X.z)<.08,X.fade=ls(Math.min(I/2.5,(Y-I)/2.5),0,1)*(.75+.25*Math.sin(I*3+X.p*2))}},end(){}}},king(){let T=h({order:6}),[A,U,O]=f,H=[c.x+3.4,0,c.z-2.3],z=[A+12,U+5.6,O-3],Y=2.4,W=9.4,I=10.2,V=10.9,X=12.3,Z=18.8,lt=21.4,wt=(ct,yt,gt)=>ct.map((Ot,xt)=>Ot+(yt[xt]-Ot)*gt),At=[A,U,O],Ct=p(),ht=!1,G=!1,Tt=ct=>Math.floor(ct*12)&1?"1":"2";return{life:lt,shot:5,near:!0,focus:()=>[Ct[0]+3,Ct[1]-1,3],update(ct){if(ct<Y){let yt=hi(ct/Y),gt=wt(z,At,yt);gt[1]-=Math.sin(yt*Math.PI)*1.1,m(T,"king","fly"+Tt(ct),...gt,!0)}else if(ct<W)Ct=m(T,"king","perch",A,U,O,Math.floor(ct*.7)%4===3);else if(ct<I){let yt=((ct-W)/(I-W))**1.5;m(T,"king","dive",...wt(At,H,yt))}else if(ct<V)T.hide(),ht||(ht=!0,r(H[0],H[2],.55),o.plop(.4));else if(ct<X){let yt=(ct-V)/(X-V),gt=wt(H,At,hi(yt));gt[1]+=Math.sin(yt*Math.PI)*.6,G||(G=!0,r(H[0],H[2],.3)),m(T,"king","back"+Tt(ct),...gt,!0)}else if(ct<Z)Ct=m(T,"king","fish",A,U,O,!1);else{let yt=(ct-Z)/(lt-Z),gt=wt(At,[A+11,U+6.5,O-4],yt*yt);m(T,"king","back"+Tt(ct),...gt,!1)}u(T,{floor:.1})},end:T.hide}},owl(){let T=h({order:6}),[A,U,O]=f,H=[A+10.5,U+4.6,O-5],z=3.4,Y=30,W=Y-3.2,I=(Z,lt,wt)=>Z.map((At,Ct)=>At+(lt[Ct]-At)*wt),V=p(),X=1.8;return o.fetchOwl?.(),{life:Y,shot:6,near:!0,focus:()=>[V[0],V[1],3],update(Z,lt){let wt=Math.floor(Z*5)%3?"fly2":"fly1";if(Z<z){let At=hi(Z/z),Ct=I(H,[A,U+.2,O],At);Ct[1]-=Math.sin(At*Math.PI)*1.3,m(T,"owl",wt,...Ct,!0)}else if(Z<W){let At=Z-z;V=m(T,"owl",At%5.2<.18?"blink":Math.floor(At/4)%2?"side":"open",A,U,O,Math.floor(At/8)%2===1),(X-=lt)<0&&(X=1/0,o.hoot())}else{let At=(Z-W)/(Y-W),Ct=I([A,U+.2,O],[A-6,U+6,O-6],At*At);m(T,"owl",wt,...Ct,!0)}u(T,{lamp:.55,floor:.16})},end:T.hide}},bear(){let T=h({order:4}),A=-11.02,U=-14.2,O=-7,H=.95,z=(O-U)/H,Y=z*2+14,W=[150,90];return{life:Y,shot:z+5.5,focus:()=>[W[0],W[1],2],update(I){let V=O,X="walk1",Z=!1;if(I<z)V=U+H*I,X=Math.floor(I*3.4)&1?"walk1":"walk2";else if(I<z+14){let lt=I-z;X=lt<3.2?"sniff":lt<10.5?"stand":"sniff"}else V=O-H*(I-z-14),X=Math.floor(I*3.4)&1?"walk1":"walk2",Z=!0;W=m(T,"bear",X,V,de(V,A)-.03,A,Z),u(T,{floor:.14})},end:T.hide}},leaves:()=>y(18),petals:()=>y(20),dragonfly(){let A=Array.from({length:11},(U,O)=>({x:ne(-60,700),y:ne(120,300),hx:ne(150,420),hy:ne(215,300),t:ne(0,2),dir:1,v:0,p:ne(0,6),i:O}));return{life:40,shot:13,focus:()=>[v.c?.[0]??280,v.c?.[1]??255,2],update(U,O){for(let H of A){(H.t-=O)<0&&(H.t=ne(.5,2.6),H.hx=U>34?H.i%2?720:-60:ne(130,440),H.hy=ne(205,305));let z=H.hx-H.x,Y=H.hy-H.y,W=Math.hypot(z,Y),I=Math.min(150,W*3.2);W>1&&(H.x+=z/W*I*O,H.y+=Y/W*I*O,Math.abs(z)>4&&(H.dir=Math.sign(z)))}v.c=[ls(A[0].x,90,550),ls(A[0].y,60,300)]},over(U,O){for(let H of A){let z=Math.round(H.x),Y=Math.round(H.y+Math.sin(v.time*5+H.p)*1.2),W=H.dir;U.globalAlpha=.5*O,U.fillStyle="#eef8fa",Math.floor(v.time*22+H.i)&1?(U.fillRect(z-1,Y-3,1,3),U.fillRect(z+1,Y-3,1,3),U.fillRect(z-2,Y-3,1,1),U.fillRect(z+2,Y-3,1,1)):(U.fillRect(z-2,Y-1,5,1),U.fillRect(z-1,Y+1,1,2),U.fillRect(z+1,Y+1,1,2)),U.globalAlpha=O,U.fillStyle="#d63a2a",U.fillRect(W>0?z-5:z,Y,6,1),U.fillStyle="#f0684a",U.fillRect(z-(W>0?1:0),Y,2,1),U.fillStyle="#5a1a16",U.fillRect(z+W*2,Y,1,1)}U.globalAlpha=1},end(){}}},butterfly(){let A=[ne(220,420),ne(266,300)],U=[["#ffffff","#f3e8c8"],["#ffd84a","#f0a830"],["#ffffff","#f3e8c8"],["#8fc4ff","#4f8ee0"],["#ffb0cc","#ee7dab"]],O=Array.from({length:13},(H,z)=>({x:z%2?ne(660,760):ne(-90,-20),y:ne(240,330),hx:ne(140,520),hy:ne(255,330),t:ne(0,2),p:ne(0,6),c:U[z%5],i:z}));return{life:40,shot:15,focus:()=>[v.c?.[0]??320,v.c?.[1]??290,2],update(H,z){for(let Y of O){(Y.t-=z)<0&&(Y.t=ne(1.2,3.5),Y.hx=H>31?Y.i%2?740:-70:A[0]+ne(-52,52),Y.hy=ls(A[1]+ne(-27,27),236,332));let W=Y.hx-Y.x,I=Y.hy-Y.y,V=Math.hypot(W,I)||1,X=Math.min(46,V*1.4);Y.x+=W/V*X*z+Math.sin(v.time*7+Y.p)*10*z,Y.y+=I/V*X*z+Math.cos(v.time*9+Y.p)*22*z}A[0]+=Math.sin(H*.21)*5*z,v.c=A},over(H,z){H.globalAlpha=z;for(let Y of O){let W=Math.round(Y.x),I=Math.round(Y.y),V=Math.floor(v.time*9+Y.p)%3,[X,Z]=Y.c;H.fillStyle=X,V===0?(H.fillRect(W-3,I-2,2,3),H.fillRect(W,I-2,2,3),H.fillStyle=Z,H.fillRect(W-2,I+1,1,2),H.fillRect(W,I+1,1,2)):V===1?(H.fillRect(W-2,I-3,1,3),H.fillRect(W,I-3,1,3),H.fillStyle=Z,H.fillRect(W-2,I,1,1),H.fillRect(W,I,1,1)):(H.fillRect(W-1,I-3,2,3),H.fillStyle=Z,H.fillRect(W-1,I-1,2,1)),H.fillStyle="#3a2a2a",H.fillRect(W-1,I-1,1,3)}H.globalAlpha=1},end(){}}}},y=T=>({life:T,shot:8.5,focus:()=>[300,170,1],gust:0,update(A){this.gust=hi(A/3)*hi((T-A)/5),n.cur.wind=Math.max(n.cur.wind,.95*this.gust)},end(){}}),v={t:0,time:0,c:null},E={list:[],t:0,life:0,amount:0,wait:ne(4,14),taken:!1};function _(){let T=[[c.x+2.2,c.z-.9,3,1.4,11],[-11.4,2.6,1.5,3,8],[ne(-6,-1),6.6,4.4,.8,12],[ne(4,8),6.5,4.2,.9,12],[10.6,2.2,1.9,3,12],[ne(-8,-2),-6.6,4.4,1,10],[ne(3,8),-6.2,4,1,10]];E.list=T.flatMap(([A,U,O,H,z])=>Array.from({length:z},()=>{let Y=ne(0,R1),W=Math.sqrt(Math.random());return{x:A+Math.cos(Y)*W*O,z:U+Math.sin(Y)*W*H,y:ne(.4,2.3),p:ne(0,40),q:ne(0,40),s:ne(.22,.42),beat:ne(2.6,5.2)}})),Object.assign(E,{t:0,life:ne(55,85),taken:!1})}let S=(T,A)=>{let U=(A+T.q)%T.beat/T.beat;return[T.x+Math.sin(A*T.s+T.p)*1.1+Math.sin(A*T.s*2.7+T.q)*.35,Math.max(.2,T.y+Math.sin(A*T.s*1.9+T.q)*.45),T.z+Math.cos(A*T.s*.8+T.p)*.9,hi(U/.14)*(1-hi((U-.42)/.34))]};function k(T,A){if(E.life>0){if(E.t+=T,E.amount=hi(E.t/7)*hi((E.life-E.t)/9)*hi((n.night-.45)/.35)*(1-Math.min(1,n.cur.rain*2))*(1-n.cur.snow),!E.taken&&E.t>16&&E.amount>.8){E.taken=!0;let[U,O]=a(c.x+1.6,1,c.z-1);A("firefly",[U,O-8,1])}E.t>=E.life&&Object.assign(E,{life:0,amount:0,list:[],wait:ne(110,320)})}else $0(n)&&Xr(n)&&n.cur.fog<.6&&(E.wait-=T)<0&&_()}let b={};function M(T){if(b[T])return b[T];let A=document.createElement("canvas"),U=A.getContext("2d");A.width=A.height=T*2+1;for(let O=-T;O<=T;O++)for(let H=-T;H<=T;H++){let z=Math.hypot(H,O)/(T+.4);z>=1||(U.globalAlpha=z<(T>3?.2:.01)?1:(1-z)**1.7*.78,U.fillStyle=z<.3?"#f6ffbe":"#b4ea3c",U.fillRect(H+T,O+T,1,1))}return b[T]=A}function D(T){if(!(E.amount<.02)){T.save(),T.globalCompositeOperation="lighter";for(let A of E.list){let[U,O,H,z]=S(A,v.time),Y=z*E.amount;if(Y<.04)continue;let[W,I]=a(U,O,H).map(Math.round),V=M(H>.5?5:3);if(T.globalAlpha=Y,T.drawImage(V,W-(V.width>>1),I-(V.height>>1)),yn(U,H)>.08){let[,X]=a(U,-O,H);T.fillStyle="#c8ec60";for(let Z=-1;Z<=2;Z++)T.globalAlpha=Y*(Z<1?.3:.14),T.fillRect(W+Math.round(Math.sin(v.time*3+Z*1.7+A.p)*.9),Math.round(X)+Z,1,1)}}T.restore()}}let L=null,K="",N=ne(50,95),q=!1,F={get now(){return L?.id||null},get fish(){return L?.fish||null},get gust(){return L?.gust||0},get glow(){return E.amount},get near(){return!!L?.near&&L.t>1.5},start(T){if(T==="firefly")return _();if(L&&F.stop(),!!w[T]){for(let A of Object.keys(J0[T]||{}))xh(T,A);K=T,v.t=0,v.c=null,L=Object.assign(w[T](),{id:T,t:0,taken:!1})}},stop(){L?.end(),L=null},update(T,A,U){if(v.time+=T,k(T,U),L){L.t+=T,L.update(L.t,T),!L.taken&&L.shot!==null&&L.t>=L.shot&&(L.taken=!0,U(L.id,L.focus())),L.t>=L.life&&F.stop();return}if(n.cur.rain>.3)q=!0;else if(q&&n.cur.rain<.14&&(q=!1,n.daylight>.45&&n.cur.snow<.1&&(!A("rainbow")||Math.random()<.6))){F.start("rainbow"),N=ne(200,360);return}if((N-=T)>0)return;let O=ar.filter(z=>z.rare&&z.at.includes(be())&&z.when(n)).map(z=>[z,z.rare*(A(z.id)?1:3)*(z.id===K?.1:1)]),H=Math.random()*O.reduce((z,Y)=>z+Y[1],0);N=O.length?ne(210,390):20;for(let[z,Y]of O)if((H-=Y)<=0){F.start(z.id);return}},over(T){L?.over?.(T,.45+.55*n.daylight),D(T)}};return F}var td={};Fd(td,{LILIES:()=>L1,dress:()=>t3,paint:()=>$_});var na=Zn(31),Z_=Zn(7),j_=["#8f7d5e","#a3906c","#7f7155"].map(n=>new _t(n)),P1=["#526f3a","#62803f","#7a8f48","#95984f","#a98f4c"].map(n=>new _t(n)),D1=new _t,L1=[[8.8,4.6],[10.2,1.2],[-10.2,-2.6],[-1.5,-8.4]];function $_(n,t,e,i,s){let r=na(n*.35+40,t*.35),o=na(n*1.7,t*1.7+30),a=Z_(n*11,t*11);s.copy(j_[a<.4?0:a<.75?1:2]);let l=Math.min(3.99,Math.max(0,(r*.55+o*.3+a*.25-.18)*4.6)),c=Math.floor(l);D1.copy(P1[c]).lerp(P1[c+1],l-c),s.lerp(D1,fe(.03,.2,e+(o-.5)*.14))}function t3({root:n,scene:t,rand:e,foliage:i,instanced:s,lights:r,toWorld:o,dock:a,DOCK:l}){let c=[a1(),l1()];n.add(...c);let h={x:4.6,z:-11,s:.6},u=[],f=[],m=[],g=[],x=(F,T,A)=>![...u,...f,...m].some(U=>Math.hypot(U[0]-F,(U[1]-T)*.7)<A),p=(F,T,A)=>{let U=e()+(na(F*.5,60)-.5)*.5;(U<.2?f:U<.36?m:u).push([F,T,A,e()*6])};for(let F=0;F<6e3&&u.length+f.length+m.length<105;F++){let T=(e()-.5)*29,A=-12.7+e()*2.9;de(T,A)<.2||Math.abs(T-h.x)<1.3&&A>-12.2||na(T*.45+70,A*.3)<.3||!x(T,A,.42)||p(T,A,.46+e()*.36)}for(let F=0;F<1500;F++){let T=e()<.5?-1:1,A=T*(11.4+e()*3),U=-9+e()*15;de(A,U)<.2||!x(A,U,.9)||T<0&&U>.6||p(A,U,.62+e()*.34)}u.push([8.4,-6,.5,0],[8.95,-5.8,.36,2]),f.push([12.9,5.6,1.25,1],[12.3,7.6,.95,3]);for(let F=0;F<260;F++){let T=(e()-.5)*31,A=-14.3+e()*2;g.push([T,A,.24+e()*.17,e()*6,q0(T,A)])}s([0,1,2,3,4].map(F=>Za(en(200+F),{h:2.3+F*.24,w:.5+F%3*.08})),i(.025),u),s([0,1,2].map(F=>Za(en(260+F),{h:2.4,w:.62,levels:8,arms:6,tone:["#3a5b4a","#446650","#4f7054"]})),i(0),g,!0),s([["#b9813a","#c99343","#a56d33","#d0a24c"],["#b89a48","#c9ab55","#9d8a43"],["#a05a3a","#b46a3f","#8a4c36","#bd7c45"]].map((F,T)=>or(en(300+T),{h:2.3+T*.15,leaves:F})),i(.04),f),s([0,1].map(F=>or(en(330+F),{h:2.2+F*.3,leaves:["#58763d","#688445","#7b904b","#4b6838"],bark:"#6b5a49"})),i(.04),m);let w=oe(o1(en(77)),i(.012));w.position.set(-12.75,de(-12.75,3.4)-.03,3.4),n.add(w);let y=ch(e,3e3,F=>{let T=(F()-.5)*29,A=F()<.6?6.6+F()*3.4:-12+F()*19,U=de(T,A);return U<.09||na(T*1.1,A*1.1+50)<.3?null:[T,U-.02,A]},["#7f9447","#6a843f","#a3924c","#93a052","#5d7739"]);n.add(y),n.add(hh(e,110,F=>{let T=(F()-.5)*27,A=7+F()*2.8,U=de(T,A);return U<.18?null:[T,U+.03,A]}));let v=[];for(let F=0;F<2500&&v.length<60;F++){let T=e()<.35,A=(e()-.5)*28,U=T?8+e()*1.8:-11+e()*1.6;de(A,U)>.12&&!(T&&Math.abs(A)<7)&&v.push([A,U,.3+e()*.22,e()*6])}s([["#5f7a3f","#71893f","#4f6a38"],["#7f8a45","#93924c","#66793f"],["#8a5f3c","#a0713f","#74563a"]].map((F,T)=>or(en(400+T),{h:1.2,leaves:F,bits:150,spread:.55,bark:"#5d4a3b"})),i(.05),v,!0);let E=[];for(let F=0;F<9e3&&E.length<170;F++){let T=(e()-.5)*26,A=-10.5+e()*19,U=de(T,A),O=na(T*.8+5,A*.8+70);U>-.2&&U<.1&&O>.56&&!(Math.abs(T)<6&&A>0)&&!(T<-6&&A>2)&&E.push([T,A,.85+e()*.6,e()*6])}let _=Un([0,1,2].flatMap(F=>{let T=new $((F-1)*.05,0,F%2*.05),A=new $((F-1)*.13,.52+F*.08,0);return[Nn(T,A,.022,.018,"#a99a55",3),Nn(A,A.clone().add(new $(.01,.14,0)),.036,.03,"#7a4a2b",4)]}));s([_],i(.12),E);let S=[];for(let F=0;F<2e3&&S.length<46;F++){let T=(e()-.5)*26,A=-10.5+e()*19,U=de(T,A);U>-.12&&U<.14&&S.push([T,A,.5+e()*.9,e()*6])}s([0,1,2].map(F=>lh(en(500+F),.24,["#8d909b","#a39d95","#7d8590"][F])),xe("#ffffff",{vertexColors:!0,noise:.22,noiseScale:5}),S);let k=i1(e,92,F=>{let[T,A]=L1[Math.floor(F()*4)],U=T+(F()-.5)*2.6,O=A+(F()-.5)*2.8;return de(U,O)>-.08?null:[U,O]});n.add(k.pads),k.flowers&&n.add(k.flowers);let b=Vg({w:2.1,d:1.5,h:1,wall:"#9b6a45",roof:"#5d6b78",trim:"#e8d6b0"}),M=Math.max(.15,de(h.x,h.z));b.group.scale.setScalar(h.s),b.group.position.set(h.x,M,h.z),Wg(b.group),n.add(b.group),r.push(rs(n,new $(h.x,M+.4,h.z+.95),{power:1.8,distance:3.4})),t.add(Gg(o(h.x+b.smoke.x*h.s,M+b.smoke.y*h.s,h.z+b.smoke.z*h.s),{count:22})),n.add(G0({x0:h.x-2.6,x1:h.x-1.2,z:-9.3,deck:.18,width:.4,bottom:-.5})),a.add(G0({x0:l.x-3.4,x1:l.x,z:l.z,deck:l.y-.035,width:.85,bottom:-.9}));let D=l.x-1.35,L=l.z-.36,K=(F,T,A)=>new $(F,T,A);a.add(an([Nn(K(D,l.y,L),K(D,l.y+.95,L),.035,.03,"#4a3528",5),Nn(K(D,l.y+.93,L),K(D+.22,l.y+.93,L),.028,.028,"#4a3528",4)]));let N=oe(new we(.13,.17,.13),sr("#ffb95c",5,"#c9b48a"),{cast:!1});N.position.set(D+.22,l.y+.78,L),a.add(N),r.push(rs(a,K(D+.3,l.y+.8,L+.4),{color:"#ffb35a",power:3,distance:4.4}));let q=Jg();return q.group.scale.setScalar(.95),n.add(q.group),{perch:[D+.16,l.y+.965,L],far:[...c,y],update(F){let T=F*.045;q.group.position.set(2.6+Math.cos(T)*4.2,-.012+Math.sin(F*1.4)*.01,-5.8+Math.sin(T)*1.5),q.group.rotation.y=Math.atan2(-Math.cos(T)*1.5,-Math.sin(T)*4.2)}}}var id={};Fd(id,{dress:()=>p3,paint:()=>yh,under:()=>n3});var Wn=Zn(52),yi=Zn(8),Ii=(n,t,e)=>new $(n,t,e),ia=n=>n.map(t=>new _t(t)),U1=new _t,e3=ia(["#a9a294","#8f8c84","#c0b8a4","#7c7f7c"]),N1=ia(["#4f7a37","#649041","#7da84d","#93b659","#b0c468"]),F1=ia(["#8a8984","#a3a097","#b6b1a4","#979388"]),nd=ia(["#5c8a3a","#74a046","#4b7434"]),ed=new _t("#4a4d4c");function yh(n,t,e,i,s){let r=Wn(n*.35+40,t*.35),o=Wn(n*1.7,t*1.7+30),a=yi(n*11,t*11),l=yi(n*5.3+9,t*5.3);s.copy(e3[Math.floor(l*3.99)]).multiplyScalar(.86+a*.28);let c=Math.min(3.99,Math.max(0,(r*.5+o*.35+a*.25-.18)*4.6)),h=Math.floor(c);U1.copy(N1[h]).lerp(N1[h+1],c-h),s.lerp(U1,fe(.12,.34,e+(o-.5)*.3))}var n3=(n,t)=>1.8*fe(-8,-8.5,t)+2.4*fe(-.8,-.3,t-jn(n)),B1=(n,t)=>(Wn(n*1.5+11,t*1.7)-.5)*.34+(yi(n*4.2,t*4.6)-.5)*.16-.08*fe(.8,.9,yi(n*.8+3,t*3.1));function i3(n,t,e,i,s){let r=yi(n*.8+3,e*3.1),o=Wn(n*7.5,e*7.5+t*4),a=Wn(n*.9+4,e*1.1);s.copy(F1[Math.floor(Math.min(.999,a*.65+o*.35)*4)]).multiplyScalar(.86+.26*o),r>.8&&s.lerp(ed,.45),yi(n*5.5,e*1.1+20)>.78&&s.lerp(ed,.4);let l=fe(.42,.16,i+(o-.5)*.3),c=fe(.74,.84,Wn(n*1.4+30,e*.6+5))*(.35+.5*o);s.lerp(nd[Math.floor(o*2.99)],Math.min(.94,Math.max(l,c))),l>.5&&e>$a(n)*.72&&yh(n,t,1,0,s)}var s3=new _t("#3f4a4c"),r3=new _t(1.02,1.08,1.2);function o3(n,t,e,i,s){let r=Wn(n*7.5,e*7.5+t*4),o=Wn(n*.9+4,e*1.1),a=fe(Xe.x[0]-.4,Xe.x[0]+.3,n)*fe(Xe.x[1]+.4,Xe.x[1]-.3,n);if(i<.4&&e>.16)return yh(n,t,e,0,s);s.copy(F1[Math.floor(Math.min(.999,o*.65+r*.35)*4)]).multiplyScalar(.8+.3*r),(yi(n*.8+3,e*3.1)>.8||yi(n*5.5,e*1.1+20)>.78)&&s.lerp(ed,.45),s.lerp(s3,a*.6),r>.66&&e>-.9&&s.lerp(nd[Math.floor(o*2.99)],.7-a*.3),s.lerp(r3,.85*fe(-.7,-2,e))}var En={span:20,z0:-19.2,z1:-11.9};function a3(){let n=en(77),t=34+En.span,e=-17-En.span,i=290,s=40,r=t/i,o=(En.z1-En.z0)/s,a=new Float32Array((i+1)*(s+1)),l=g=>.3+.42*((En.z1-g)/(En.z1-En.z0));for(let g=0;g<=s;g++)for(let x=0;x<=i;x++)a[g*(i+1)+x]=l(En.z0+g*o);for(let g=0;g<190;g++){let x=.4+n()**1.7*1.15,p=n()*En.span,d=En.z0+.2+n()*(En.z1-En.z0-.9),w=x*(.36+n()*.24),y=x*.7,v=l(d)-x*.08;for(let E=e+p;E<e+t+x;E+=En.span)for(let _=Math.max(0,Math.ceil((d-y-En.z0)/o));_<=Math.min(s,(d+y-En.z0)/o);_++)for(let S=Math.max(0,Math.ceil((E-x-e)/r));S<=Math.min(i,(E+x-e)/r);S++){let k=((e+S*r-E)/x)**2+((En.z0+_*o-d)/y)**2,b=_*(i+1)+S;k<1&&(a[b]=Math.max(a[b],v+w*Math.sqrt(1-k)))}}let c=new Float32Array(a.length*3),h=new Float32Array(a.length*3),u=[];for(let g=0;g<=s;g++)for(let x=0;x<=i;x++){let p=g*(i+1)+x,d=En.z0+g*o,w=Math.min(1,Math.max(0,(a[p]-l(d))/.42));c.set([e+x*r,a[p],d],p*3),h.set([.6+.54*w,.72+.44*w,1+.26*w],p*3),x<i&&g<s&&u.push(p,p+i+1,p+1,p+1,p+i+1,p+i+2)}let f=new pe;f.setAttribute("position",new se(c,3)),f.setAttribute("color",new se(h,3)),f.setIndex(u),f.computeVertexNormals();let m=oe(f,xe("#ffffff",{vertexColors:!0,noise:.03,noiseScale:2,ramp:"flat",snow:0,wet:0}),{cast:!1,receive:!1});return m.frustumCulled=!1,m}function l3(){let n=en(41),t=74,e=new on(1,3),i=new Gi(e,xe("#ffffff",{vertexColors:!0,noise:.03,noiseScale:2,ramp:"flat",snow:0,wet:0}),t),s=new Ye,r=new _t,o=new Float32Array(e.attributes.position.count*3);for(let a=0;a<o.length/3;a++){let l=fe(-.25,.8,e.attributes.position.getY(a));o.set([.6+.56*l,.72+.46*l,1.02+.26*l],a*3)}e.setAttribute("color",new se(o,3));for(let a=0;a<t;a++){let l=2.7+n()*14,c=n(),h=.42+n()**1.5*.75;s.position.set(l,-1.5+c*.12-Math.max(0,l-7)*.05-h*.16,jn(l)+.62+h*.4+(1-c)*1.3),s.scale.set(h*1.25,h*.62,h*.75),s.updateMatrix(),i.setMatrixAt(a,s.matrix),i.setColorAt(a,r.setScalar(.93+n()*.12))}return i.userData.plain=!0,i.frustumCulled=!1,i}var $n={x:-4.1,z:-19.3,tall:5.06,wide:7.6,top:.5,deep:4.4},c3=(n,t)=>{let e=t*9+(Wn(n*.5,t*3)-.5)*1.6;return Wn(e,4)*.62+yi(e*2.3+5,n*.35)*.38};function h3(n,t,e){let i=$n.tall*(1.07*Math.exp(-Math.max(0,n-$n.top)/$n.wide)-.07);return n<$n.top?i+(Wn(t*2.2+9,2)-.5)*.16-.1*(1-n/$n.top):i-e*.3*Math.min(1,(n-$n.top)/2.4)+(Wn(t*2.2+9,2)-.5)*.16*Math.max(0,1-(n-$n.top)/.5)}function O1(n=!0,t=null){let e=[[.115,.185,.46],[.15,.23,.54],[.085,.145,.38]],i=[.27,.4,.72],s=[1.38,1.32,1.56],r=[.8,.9,1.4],o=[.8,.93,1.2],a=n?220:80,l=n?68:26,c=[],h=[],u=[],f=[0,0,0],m=(p,d=1)=>{f[0]=p[0]*d,f[1]=p[1]*d,f[2]=p[2]*d},g=(p,d)=>{if(d>0)for(let w=0;w<3;w++)f[w]+=(p[w]-f[w])*d};for(let p=0;p<=l;p++){let d=$n.tall*(1-Math.max(0,p-3)/(l-3)*.94),w=p<3?$n.top*p/3:$n.top-$n.wide*Math.log((d/$n.tall+.07)/1.07);for(let y=0;y<=a;y++){let v=-.4+(Math.PI+.8)*(y/a),E=$n.x+Math.cos(v)*w,_=$n.z+Math.sin(v)*w/$n.deep,S=c3(w,v),k=h3(w,v,S),b=yi(v*40,k*5),M=3.12+(.5-S)*2.5+(b-.5)*.2;if(k>M?(m(s),g(r,S>.56?.7:S>.46?.3:0)):(m(e[S<.42?1:S<.6?0:2],.93+b*.14),g(i,fe(2.9,1.4,k)*.75)),g(o,.9*fe(1.45,.7,k)),c.push(E,k,_),h.push(f[0],f[1],f[2]),y<a&&p<l){let D=p*(a+1)+y;u.push(D,D+1,D+a+1,D+1,D+a+2,D+a+1)}}}let x=new pe;return x.setAttribute("position",new ee(c,3)),x.setAttribute("color",new ee(h,3)),x.setIndex(u),x.computeVertexNormals(),oe(x,t||xe("#ffffff",{vertexColors:!0,noise:.05,noiseScale:5,ramp:"soft",snow:.4,wet:0}),{cast:!1,receive:!1})}function u3(){let n=new le,t="#fbfaf4",e=(s,r,o,a,l,c,h,u=0)=>ie(new on(s,1).scale(r,o,a),l,c,h,u);n.add(an([e(.16,1.45,.85,.75,t,0,.5),e(.1,1.5,.5,.6,"#e8e6dc",-.2,.46),Nn(Ii(.02,.4,.03),Ii(.03,-.1,.03),.014,.012,"#3a3a3a",4),Nn(Ii(-.02,.4,-.03),Ii(-.04,-.1,-.03),.014,.012,"#3a3a3a",4)]));let i=new le;return i.position.set(.17,.55,0),i.add(an([Nn(Ii(0,0,0),Ii(.09,.16,0),.045,.034,t,5),Nn(Ii(.09,.16,0),Ii(.04,.33,0),.034,.028,t,5),e(.05,1.3,.9,.9,t,.06,.36),Nn(Ii(.1,.36,0),Ii(.27,.33,0),.016,.004,"#e0a52e",4)])),n.add(i),{group:n,neck:i}}function f3(n,t){let e=[],i=[],s=[],r=new _t;for(let[l,c,h]of t)for(let u=0;u<30*h;u++){let f=n()*6.283,m=Math.sqrt(n())*1.35*h,g=l+Math.cos(f)*m+.2,x=c+Math.sin(f)*m*1.2,p=de(g,x)+.03,d=n()<.3?.045:.024;if(!(p<.12)){r.set(["#f9d0dc","#f3b4c8","#ffeef3"][Math.floor(n()*3)]);for(let[w,y]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]])e.push(g+w*d,p+y*.048,x),i.push(0,1,0),s.push(r.r,r.g,r.b)}}let o=new pe;o.setAttribute("position",new ee(e,3)),o.setAttribute("normal",new ee(i,3)),o.setAttribute("color",new ee(s,3));let a=oe(o,xe("#ffffff",{vertexColors:!0,noise:0}),{cast:!1});return a.userData.plain=!0,a}function d3(n,t){let e=[],i=0,s=.27;for(let r=0;r<t;r++){let o=.085+n()*.06,a=new on(s,1);Ja(a,s*.22,Math.floor(n()*900)),a.scale(1,o*.75/s,.9),e.push(ie(a,["#c4c0b2","#aca99e","#d6d0bf","#98988f"][Math.floor(n()*4)],(n()-.5)*.09,i+o*.6,(n()-.5)*.05)),i+=o*1.12,s*=.7+n()*.24}return Un(e)}function p3({root:n,rand:t,foliage:e,instanced:i,lights:s,dock:r,DOCK:o}){let a=a3(),l=O1(),c=[l,a],h=O1(!1,l.material);h.layers.set(3),n.add(...c,h);let u=Y0({x0:-15.4,x1:15.4,z0:-12.9,z1:-7.7,nx:300,rows:68,cuts:170,rough:(I,V)=>V>.1?B1(I,V):0,h:(I,V)=>de(I,V)+(V<-8.6?.02:-.03),paint(I,V,X,Z,lt){X>.3?i3(I,V,X,Z,lt):yh(I,V,X,Z,lt)}});u.castShadow=!0,n.add(u);let f=Y0({x0:2.2,x1:15.6,z0:I=>jn(I)-.95,z1:I=>jn(I)+1.2,nx:160,rows:50,cuts:100,rough:(I,V)=>V<.2?B1(I,V)*(I>Xe.x[0]-.2&&I<Xe.x[1]+.2?.3:1.3):0,h:(I,V)=>de(I,V)+.01,paint:o3}),m=u1({x0:Xe.x[0],x1:Xe.x[1],lip:jn,drop:2.4,run:1.9,gaps:[[6.55,.26],[8.5,.2],[9.75,.13]]}),g=l3(),x=(Xe.x[0]+Xe.x[1])/2,p=f1(n.localToWorld(Ii(x,-1.15,jn(x)+.75)),{count:260,spread:2.5,rise:1.25});n.add(f,m.mesh,g),n.parent.add(p.mesh);let d=[],w=[],y=[],v=(I,V,X)=>![...d,...w,...y].some(Z=>Math.hypot(Z[0]-I,(Z[1]-V)*.7)<X),E=(I,V,X)=>{let Z=t();(Z<.88?w:Z<.95?y:d).push([I,V,X,t()*6])};w.push([7.7,-10.9,1.2,1],[-12.9,2.6,1.4,2],[-13.4,-3.4,1.5,3],[13,-2.6,1.45,5],[-13,7.9,.95,4],[-11.6,-7.6,1.05,1],[11.6,-8.3,1.05,5],[12.7,.4,1.15,2]),y.push([-14.6,-8.6,.85,0],[14.4,-8.6,.95,0],[9.7,-11.2,.6,2]);for(let I=0;I<4e3&&w.length+y.length+d.length<40;I++){let V=(t()-.5)*30,X=-11.7+t()*.9;de(V,X)<$a(V)*.8||V>-9.6&&V<.2&&t()<.93||!v(V,X,1)||E(V,X,V>-9.6&&V<.2?.34+t()*.12:.55+t()*.36)}for(let I=0;I<1500;I++){let V=t()<.5?-1:1,X=V*(12+t()*3),Z=-8.4+t()*14;de(X,Z)<.25||!v(X,Z,1.25)||V<0&&Z>1.2||E(X,Z,.72+t()*.42)}let _=e(.03),S=[["#d987a8","#f6b4ca","#ffdbe6","#fff6f9"],["#d2759b","#f29dbb","#ffc6d8","#ffeaf1"],["#e096b2","#fac4d5","#ffe6ee","#ffffff"]];i([["#7fae47","#94c155","#6a9a3e","#a9cd62"],["#5f9544","#77aa4c","#8dbb58"],["#93b74c","#aecb63","#7fa544"]].map((I,V)=>or(en(610+V),{h:2.3+V*.2,leaves:I,bits:230})),e(.04),d),i(S.map((I,V)=>r1(en(640+V),{h:2.2+V*.1,wide:1+V*.08,tones:I})),_,w),n.add(f3(t,w)),i([0,1,2].map(I=>Za(en(660+I),{h:2.5+I*.3,w:.52,tone:["#2f5a3c","#3b6c44","#4b7d4c"]})),e(.025),y);let k=[],b=[];for(let I=0;I<9e3&&k.length<20;I++){let V=(t()-.5)*27,X=-11.6+t()*3,Z=de(V,X);Z<.3||Z>$a(V)*.7||Math.abs(de(V,X+.09)-Z)>.1||Math.abs(de(V+.12,X)-Z)>.12||(t()<.6?k:b).push([V,X,.24+t()*.2,t()*6])}for(let I=0;I<1200&&b.length<70;I++){let V=t()<.4,X=(t()-.5)*28,Z=V?8.3+t()*1.4:-9+t()*13;de(X,Z)>.2&&Math.abs(X)>(V?8:11.4)&&(t()<.25?k:b).push([X,Z,.3+t()*.24,t()*6])}for(let I=0;I<400&&b.length<92;I++){let V=I%2?1:-1,X=V*(9.4+t()*3),Z=-9.6+t()*2.6;de(X,Z)>.2&&b.push([X,Z,.3+t()*.3,t()*6])}i([["#e0558f","#ee7dab","#c93f7c","#f7a9c6"],["#e8689c","#f493b8","#d14d86"]].map((I,V)=>or(en(700+V),{h:1.1,leaves:I,bits:110,spread:.55,bark:"#5d4a3b"})),e(.05),k,!0),i([["#5f8f3f","#79a94a","#4d7a38"],["#86a94a","#9dbb58","#6a9240"]].map((I,V)=>or(en(720+V),{h:1.1,leaves:I,bits:95,spread:.55,bark:"#5d4a3b"})),e(.05),b,!0);let M=ch(t,2600,I=>{let V=I(),X=(I()-.5)*29,Z=V<.62?7.4+I()*2.6:-9+I()*16,lt=de(X,Z);return lt<.17||Wn(X*1.1,Z*1.1+50)<.34?null:[X,lt-.02,Z]},["#86b34c","#6f9f42","#a4c65c","#5c8a3a","#97bd58"]);n.add(M,hh(t,90,I=>{let V=(I()-.5)*27,X=7.8+I()*2,Z=de(V,X);return Z<.22?null:[V,Z+.03,X]},["#ffffff","#ffe27a","#f7a9c6","#c9b0ff"]));let D=X0.map(([I,V,X])=>[I,V,X*1.75,t()*6,-.02]),L=[];for(let[I,V,X]of[[4.5,.25,1.15],[3.9,.05,.8],[5.15,.5,.6],[6.55,.1,.78],[8.5,.12,.62],[10.55,.3,1.05],[11.2,.1,.8],[10.1,.75,.5]])D.push([I,jn(I)-V,X,t()*6,-.1]);for(let I=0;I<3e3&&D.length<34;I++){let V=t()<.55,X=(t()-.5)*27,Z=V?-9.4+t()*1.5:-8+t()*16.5,lt=de(X,Z);lt<-.2||lt>.45||Math.abs(Z-jn(X))<.9&&X>Xe.x[0]-.2&&X<Xe.x[1]+.2||X<-7&&Z>3||D.some(wt=>Math.hypot(wt[0]-X,wt[1]-Z)<.7)||D.push([X,Z,.4+t()**2*.95,t()*6,Math.max(-.08,lt-.04)])}i([0,1,2,3].map(I=>h1(en(800+I),{s:.62,flat:.74+I%2*.16,moss:.06+I*.09})),xe("#ffffff",{vertexColors:!0,noise:.2,noiseScale:6}),D);for(let I=0;I<6e3&&L.length<210;I++){let V=(t()-.5)*27,X=-9+t()*18,Z=de(V,X);Z>-.1&&Z<.24&&L.push([V,X,.24+t()*.55,t()*6])}i([0,1,2,3].map(I=>lh(en(830+I),.24,["#a5a398","#8c8d88","#bbb5a5","#767b7b"][I])),xe("#ffffff",{vertexColors:!0,noise:.22,noiseScale:5}),L);let K=[[1.5,8.3,7],[2.3,8.65,5],[.4,8.75,9],[-1.6,8.7,6]].map(([I,V,X])=>{let Z=d3(t,X);return Z.translate(I,de(I,V)-.02,V),Z});n.add(oe(Un(K),xe("#ffffff",{vertexColors:!0,noise:.16,noiseScale:6})));let N=new we(3.7,.95,1.25,26,7,9),q=N.attributes.position;for(let I=0;I<q.count;I++){let V=q.getX(I),X=q.getY(I),Z=q.getZ(I),lt=Math.min(1,Math.max(0,(Math.abs(V)-1.25)/.6)),wt=1-.32*lt*lt,At=(.475-X)/.95;Z*=wt+At*.2+(Wn(V*1.6+7,X*2)-.5)*.22,V*=1+At*.07+(yi(Z*2.2,X*2+4)-.5)*.06,X>.46?X+=(Wn(V*2.2,Z*2.2)-.5)*.03-(Math.abs(Z)>.5?.05:0)-(Math.abs(V)>1.75?.05:0):X+=(yi(V*2,Z*3)-.5)*.06,q.setXYZ(I,V,X,Z)}N.computeVertexNormals(),N.deleteAttribute("uv");{let I=N.attributes.normal,V=new Float32Array(q.count*3),X=new _t;for(let Z=0;Z<q.count;Z++){let lt=yi(q.getX(Z)*5,q.getZ(Z)*5+q.getY(Z)*4);X.set(["#9b988d","#86867f","#aca799"][Math.floor(lt*2.99)]).multiplyScalar(.7+.32*(q.getY(Z)+.5)),I.getY(Z)>.6&&Wn(q.getX(Z)*2.4+5,q.getZ(Z)*3)>.6&&X.lerp(nd[1],.75),V.set([X.r,X.g,X.b],Z*3)}N.setAttribute("color",new se(V,3))}N.translate(o.x-1.72,o.y-.485,o.z),r.add(oe(N,xe("#ffffff",{vertexColors:!0,noise:.2,noiseScale:6})));let F=o.x-1.5,T=o.z-.32;r.add(an([ie(new je(.09,.1,.035,8),"#3a3230",F,o.y+.02,T),ie(new je(.03,.09,.07,8),"#3a3230",F,o.y+.27,T)]));let A=oe(new je(.065,.065,.19,7),sr("#ffb95c",5,"#cdbb8c"),{cast:!1});A.position.set(F,o.y+.13,T),r.add(A),s.push(rs(r,Ii(F+.15,o.y+.35,T+.45),{color:"#ffb35a",power:2.8,distance:4.4}));let U=u3();U.group.position.set(9.4,Math.max(-.12,de(9.4,.4))+.02,.4),U.group.rotation.y=Math.PI*.86,n.add(U.group);let O=new _t,H=ia(["#55b7a2","#93ceb1"]),z=ia(["#1a6379","#3a7e95"]),Y=new _t(.2,.27,.5),W=(I,V,X)=>I.color.setRGB(1,1+V*Math.max(0,X.r/Math.max(.05,X.g)-1),1+V*Math.max(0,X.r/Math.max(.05,X.b)-1));return{far:[...c,M],crowns:w.map(([I,V,X])=>[I,de(I,V)+1.5*X,V,.75*X]),perch:[F,o.y+.31,T],update(I,V,X){a.position.x=I*.045%En.span,O.setRGB(1,1,1).lerp(X.post.skyBottom,.22).multiplyScalar(.24+.82*X.daylight),p.u.uColor.value.copy(O),O.lerp(Y,X.night*.9),m.u.uLight.value.copy(O),m.u.uPoolA.value.copy(H[0]).multiply(O).lerp(z[0],X.night*.9),m.u.uPoolB.value.copy(H[1]).multiply(O).lerp(z[1],X.night*.9);let Z=X.key.color;W(_,.34,Z),W(l.material,.3,Z),W(a.material,.26,Z),W(g.material,.26,Z),g.position.x=Math.sin(I*.06)*.35;let lt=Math.max(0,Math.sin(I*.21+1))**12;U.neck.rotation.z=-lt*1.5+Math.sin(I*.7)*.03,U.group.rotation.y=Math.PI*(.86+.08*Math.sin(I*.09))}}}var ln=640,Ai=360,Us=24,z1=li.degToRad(20),rl=Math.sin(z1),od=Math.cos(z1),m3=9.6,Ah=-m3*rl,lr=36,vh=rl,ol=Us,Me={x:-9.3,z:5.2,y:.34},g3={lake:{x:[.17,.85],y:[.66,.93],clear:[.77,.84]},valley:{x:[.55,.92],y:[.67,.895],clear:[.76,.82]}},x3=18.8,y3=10.8,sl=8,ti={x:Me.x-1.95,z:Me.z+.24},Pe=(n,t,e)=>[ln/2+n*Us,Ai-(t*od-e*rl-Ah)*Us],Ns=(n,t)=>[(n-ln/2)/Us,-((Ai-t)/Us+Ah)/rl];function A3(n,t){let e=n.onBeforeCompile;n.onBeforeCompile=function(i,s){e.call(this,i,s),Object.assign(i.uniforms,t.uniforms);let r=(o,a)=>{if(!i.fragmentShader.includes(o))throw new Error("물 셰이더에서 찾지 못함: "+o);i.fragmentShader=i.fragmentShader.replace(o,a)};r("uniform sampler2D uMirror;",`uniform sampler2D uMirror;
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
      vec4 nxRp = uMirrorMatrix`),r("outgoingLight = mix(outgoingLight, nxRefl, nxRk);","outgoingLight = mix(outgoingLight, nxRefl, nxRk * mix(0.05, 0.42, pdFar));")},n.customProgramCacheKey=()=>"nx-toon-pond"}var sd={lake:td,valley:id},rd=new _t(1,1,1);function H1(n,t,e){let i=new ih(n);Object.assign(i.look,{pixelSize:1,levels:18,dither:.4,outline:.2,highlight:.06,edge:.1,bloom:.95,bloomThreshold:2.3,contrast:1.07,saturation:1.16,vignette:0,texture:1.05}),i.setOutput(ln,Ai),i.applyLook(),Object.assign(i.view,{size:Ai/Us,azimuth:45,elevation:20,zoom:1,snap:!1}),i.view.target.set(0,(Ah+Ai/Us/2)/od,0),i.mirror={y:0},i.mirrorCam.layers.enable(3);let s=new ah;s.sky={milky:.9,aurora:0,moon:.95,moonPos:[.7,.93]},s.windDir.set(Math.SQRT1_2,-Math.SQRT1_2);let r=new _t("#8ea4e6"),o=new _t("#e0a59a"),a=new _t("#ffc09a"),l=new _t,c=new _t,h=(N,q)=>[(N-q)*Math.SQRT1_2,(N+q)*Math.SQRT1_2],u={hat:"straw",cat:"calico",scarf:!1},f=new Set,m={night:2,last:12},g=null,x=()=>{};function p(N){el(N);let q=Wr(),F=new Wo,T=new le,A=en(2026),U=[];T.rotation.y=Math.PI/4,F.add(T),T.updateMatrixWorld(!0);let O=(xt,B,P)=>T.localToWorld(new $(xt,B,P)),H=N==="valley"?150:190;T.add(dh({x0:-lr/2,x1:lr/2,z0:-lr/2,z1:lr/2,nx:H,nz:H,h:(xt,B)=>de(xt,B)-(sd[N].under?.(xt,B)||0),noise:.26,paint:sd[N].paint}));let z=Hg({size:lr,level:0,heightAt:(xt,B)=>tl(xt,B)?-60:de(xt,B),segments:N==="valley"?144:180,base:-1.5,edgeCells:50,...q.water,deepAt:1,reflect:.95});A3(z.children[0].material,t),T.add(z);let Y=c1();T.add(Y.mesh);let W=xt=>xe("#ffffff",{vertexColors:!0,ramp:"foliage",wind:xt,noise:.16,noiseScale:4.5,snow:.9}),I=(xt,B,P,nt=!1)=>xt.forEach((dt,bt)=>{let J=P.filter((vt,qt)=>qt%xt.length===bt);if(!J.length)return;let ot=new Gi(dt,B,J.length),mt=new Ye;J.forEach(([vt,qt,Et,Ut,Yt],$t)=>{mt.position.set(vt,(Yt??de(vt,qt))-.02,qt),mt.rotation.set(0,Ut,0),mt.scale.setScalar(Et),mt.updateMatrix(),ot.setMatrixAt($t,mt.matrix)}),ot.castShadow=ot.receiveShadow=!nt,nt&&(ot.userData.plain=!0),ot.frustumCulled=!1,T.add(ot)}),V=new le,X=sd[N].dress({root:T,scene:F,rand:A,foliage:W,instanced:I,lights:U,toWorld:O,dock:V,DOCK:Me,env:s}),Z=new le;V.add(Z),V.add(an([ie(new je(.12,.1,.19,8),"#7f97a6",ti.x,Me.y+.1,ti.z),ie(new je(.1,.1,.02,8),"#3d6c86",ti.x,Me.y+.19,ti.z)])),T.add(V);let lt=n1(18),wt=t1({size:lr}),At=e1({size:44});{let xt=[],B=lr/2,P=nt=>Math.min(B,K0(nt)-.1);for(let nt=-B;nt<B;nt+=.5){let dt=P(nt),bt=P(nt+.5);xt.push(nt,.04,-B,nt,.04,dt,nt+.5,.04,-B,nt+.5,.04,-B,nt,.04,dt,nt+.5,.04,bt)}wt.geometry.dispose(),wt.geometry=new pe().setAttribute("position",new ee(xt,3))}T.add(lt.group,wt),F.add(At.group);let Ct=[];for(let xt=0;xt<3e3&&Ct.length<60;xt++){let B=(A()-.5)*26,P=-10+A()*18,nt=de(B,P);nt>-.25&&nt<.5&&Ct.push(O(B,.3+A()*.9,P).toArray())}let ht=s1(Ct);F.add(ht);let G=new Ko("#8ea4e6",0);G.position.set(6,9,10),F.add(G),s.sky.milky=N==="valley"?1.25:.9,s.attach(F,{size:lr,top:-1.7,bottom:-1.5,weather:{w:40,d:40,top:14,bottom:0,snowScale:1},surfaceAt:(xt,B)=>tl(...h(xt,B))?-30:Math.max(0,de(...h(xt,B))),isLand:(xt,B)=>de(...h(xt,B))>.1});let Tt=T1({root:T,scene:F,height:de,toWorld:O,lights:U,rip:lt,prepare:xt=>i.prepareScene(xt)});i.prepareScene(F),Y.mesh.layers.set(2);for(let xt of X.far)xt.layers.set(2);T.traverse(xt=>{xt.userData.plain&&xt.layers.set(2)});for(let xt of s.fx.group.children)xt.isMesh&&xt.layers.disableAll();let ct={project:Pe,PPU:Us,SE:rl,CE:od,BOTTOM:Ah,VIEW_W:ln,VIEW_H:Ai,DOCK:Me},yt=b1({root:T,env:s,geo:ct}),gt=yt.board({order:5}),Ot=k1({env:s,geo:ct,boards:yt,lampAt:X.perch,ripple:(xt,B,P)=>lt.ring(xt,B,s.time,P,1.9),splash:(xt,B,P)=>x(xt,B,P),sound:e});return{id:N,scene:F,root:T,place:X,dock:V,seat:Z,rip:lt,sparkle:wt,fog:At,flies:ht,fill:G,clouds:Y,lights:U,props:Tt,sights:Ot,boards:yt,kitty:gt}}function d(){g.seat.clear();let N=M1(u.hat);N.group.scale.setScalar(.86),N.group.position.set(Me.x-.2,Me.y,Me.z),g.seat.add(N.group),i.prepareScene(g.seat),g.man=N;for(let q of["dockSit","dockLook","dockHappy","dockNap"])for(let F=0;F<nl[q].calico.length;F++)w(q,F)}function w(N,q){let F=nl[N],T=F[u.cat]?u.cat:"calico";return _1([N,T,q,!!u.scarf].join(),F.size,F.foot,u.scarf?[F[T][q],F.scarf]:[F[T][q]],4)}let y={calm:0,nap:0,blink:3,tail:5};function v(N,q){y.calm=b.look>.3||b.happy>0?0:y.calm+q,y.calm===0?y.nap=0:y.nap>0?y.nap-=q:y.calm>24&&Math.random()<q*.035&&(y.nap=25+Math.random()*45),(y.blink-=q)<-.15&&(y.blink=1.8+Math.random()*4),(y.tail-=q)<-1.1&&(y.tail=3+Math.random()*6);let F=b.happy>0?Math.abs(Math.sin(N*9))*.13*b.happy:0,[T,A]=b.happy>0?["dockHappy",0]:y.nap>0?["dockNap",Math.floor(N/1.6)&1]:b.look>.3?["dockLook",y.blink<0?1:0]:["dockSit",y.blink<0?1:y.tail<0?2:0],U=w(T,A);U.ready&&(y.pic=U),y.pic&&g.kitty.stand(y.pic,Me.x-1.02,Me.y+F,Me.z+.24,b.back),g.boards.lit(g.kitty,{lamp:.5,floor:.12})}function E(N){N.scene.traverse(q=>{q.isInstancedMesh&&q.dispose()}),qg(N.scene)}function _(N){let q=g;q?.sights.stop(),g=p(N),d(),g.props.show(f),q&&E(q)}let S={rest:3,t:0,len:1,top:0,now:0};function k(N){(S.rest-=N)<0&&(S.len=4+Math.random()*4,S.top=.55+.45*Math.random(),S.t=0,S.rest=S.len+5+Math.random()*10),S.now=(S.t+=N)<S.len?S.top*Math.sin(Math.PI*S.t/S.len)**2:0,te.uWindStrength.value=Math.min(1.1,s.cur.wind+.4*S.now)}let b={arm:0,lean:0,look:0,happy:0,yaw:0,back:!1},M=0,D=null,L=new $;function K(){let N=s.hour,q=g3[g.id],F=s.post,T=li.clamp(((N-x3)%24+24)%24/y3,0,1);m.last<12&&N>=12&&N-m.last<4&&(m.night=(m.night+1)%sl),m.last=N;let A=Math.sin(Math.PI*T),U=q.y[0]+(q.y[1]-q.y[0])*A**.75,O=q.x[0]+(q.x[1]-q.x[0])*T,H=.08+.84*((m.night+(N+12)%24/24)/sl),z=.5-.5*Math.cos(H*Math.PI*2);if(F.moonPos.set(O,U),F.moonPhase=H,F.moonLow=1-fe(.35,.8,A),m.shine=F.moon*fe(q.clear[0],q.clear[1],U)*(.35+.65*z),s.k.sunI>.02)return;let Y=-.62+1.24*T,W=.55+.3*A,I=.34;s.key.position.copy(s.center).add(L.set((Y+I)*Math.SQRT1_2,W,(I-Y)*Math.SQRT1_2).normalize().multiplyScalar(40)),s.key.intensity*=.72+.4*z*fe(0,.5,A)}return{env:s,engine:i,enter:_,async ready(N=!1){await i.prepare(g.scene,N),i.keep()},get night(){return m.night},set night(N){m.night=(N%sl+sl)%sl,m.last=s.hour},dress(N){let q=JSON.stringify(u);Object.assign(u,N),g&&JSON.stringify(u)!==q&&d()},get sights(){return g.sights},set onSplash(N){x=N},get wind(){return te.uWindStrength.value},get crowns(){return g.place.crowns?.map(([N,q,F,T])=>[...Pe(N,q,F),T*Us])||null},async place(N){let q=g,F=new Set(f);f.clear();for(let T of N)f.add(T);if(q?.props.make(f)){q.props.show(f);let T=i.prepare(q.scene);q.props.show(F),await T}q&&q===g&&(q.props.show(f),i.keep())},changeSky(N,q=30){s.setWeather(N),D={from:{...s.cur},to:{...s.target},t:0,secs:q}},ripple(N,q,F=1){g.rip.ring(N,q,s.time,F,1.9)},splash(N,q,F=.7){g.rip.ring(N,q,s.time,.7+F*.8,2.2)},hand(){return g.man.arm.updateWorldMatrix(!0,!1),g.root.worldToLocal(g.man.arm.localToWorld(L.set(.32,0,0))),[L.x,L.y,L.z]},get yaw(){return M},pose(N){Object.assign(b,N)},update(N){if(D){D.t=Math.min(1,D.t+N/D.secs);let Z=D.t*D.t*(3-2*D.t);for(let lt in D.to)s.cur[lt]=s.target[lt]=D.from[lt]+(D.to[lt]-D.from[lt])*Z;D.t>=1&&(D=null)}s.update(N),k(N),K();let q=s.time,F=s.cur,T=s.hour,{man:A,sparkle:U,flies:O,fill:H,clouds:z}=g;zg(g.lights,s),M+=(b.yaw-M)*(1-Math.exp(-N*7)),A.group.rotation.y=M,A.body.rotation.z=-b.lean*.2+Math.sin(q*1.5)*.01,A.arm.rotation.z=.2+b.arm,A.head.rotation.z=Math.sin(q*.37)*.05-b.lean*.05,v(q,N),g.place.update(q,N,s),g.props.update(q,N,s),c.setRGB(.85,.92,.92).multiplyScalar(.25+.75*s.daylight),g.rip.update(q,c);let Y=s.fireflies*g.sights.glow;O.material.uniforms.uAmount.value=Y,O.visible=Y>.01;let W=U.material.uniforms;W.uMoon.value=m.shine*.55,W.uStars.value=s.post.stars*.6,W.uMoonPos.value.copy(s.post.moonPos);let I=fe(4.6,5.8,T)*(1-fe(7.8,9.4,T)),V=li.clamp(Math.max(F.fog*1.1,I*.6)*(1-F.rain*.7),0,1);l.copy(s.post.fogColor).lerp(rd,.35).lerp(a,I*.3*s.daylight).multiplyScalar(.45+.75*s.daylight),g.fog.set(V,l);let X=Math.max(fe(17.9,19,T)*(1-fe(20.2,21.4,T)),fe(4.8,5.6,T)*(1-fe(6.8,7.9,T)));H.intensity=Math.max(fe(.15,.9,s.night)*.55,X*.6)*(1-.4*F.clouds),H.color.copy(o).lerp(r,fe(.45,.95,s.night)),s.post.tint.lerp(rd,.4*s.night),z.u.uAmt.value=Math.min(1,F.clouds*.95+.08),z.u.uLight.value.copy(rd).multiplyScalar(.12+.95*s.daylight*(1-F.rain*.4)).lerp(s.post.skyBottom,.35+X*.35),z.u.uDark.value.copy(s.post.skyTop).lerp(s.post.skyBottom,.5).lerp(z.u.uLight.value,.28)},render(){i.render(g.scene,s),i.keep()}}}var bh=178,Kr=Ai-bh-12,ki=Ai-Kr,sa=6,v3=[[0,0,.17],[-3,0,.09],[3,0,.09],[-6,1,.06],[6,1,.06],[0,-2,.09],[0,2,.09],[0,4,.06],[0,-4,.05],[2,2,.07],[-2,-2,.07]],w3=729128,M3=[2910799,3965012,5740117,8105308],al=(n,t,e)=>{let i=s=>Math.round((n>>s&255)*(1-e)+(t>>s&255)*e)<<s;return i(16)|i(8)|i(0)},ra=n=>[16,8,0].map(t=>{let e=(n>>t&255)/255;return e<=.04045?e/12.92:((e+.055)/1.055)**2.4}),wh=n=>(255<<24|(n&255)<<16|n&65280|n>>16)>>>0,ld=(n,t)=>{let[e,i]=Ns(n,t);return yn(e,i)},Mh=n=>{let t=Wr().bed;return t[Math.max(0,Math.min(t.length-1,Math.floor(n*t.length)))]},qi={day:{amb:[.62,.66,.62],sun:.62,sunC:[1,1,.88],net:ra(15925208),netA:.085},dusk:{amb:[.5,.45,.45],sun:.45,sunC:[1,.72,.5],net:ra(16768174),netA:.06},night:{amb:[.36,.44,.52],sun:.2,sunC:[.6,.76,1],net:ra(11455487),netA:.025}},ad=[.087,.109,.11],b3=`
uniform sampler2D uBed;      // 위 ${ki}줄은 바닥의 색, 아래 ${ki}줄은 햇빛을 받는 정도
uniform sampler2D uLife;     // 물풀과 물고기. a: 1 몸, 0.996 빛나는 몸, 그보다 작으면 바닥에 진 그림자
uniform vec3 uPdAmb;
uniform vec3 uPdSun;
uniform vec3 uPdNet;
uniform float uPdNetT;
uniform int uPdLamps;
uniform vec4 uPdLamp[${sa}];
uniform vec3 uPdGlow[${sa}];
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
  vec2 hs = vec2(${(ln/2).toFixed(1)}, ${(bh/2).toFixed(1)}), dd = hs - abs(p + 0.5 - vec2(${(ln/2).toFixed(1)}, ${(Ai-bh/2).toFixed(1)}));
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
  for (int i = 0; i < ${sa}; i++) {
    if (i >= uPdLamps) break;
    float d = distance(uPdLamp[i].xy, p);
    if (d >= uPdLamp[i].w) continue;
    float u = exp(-d / uPdLamp[i].z);
    sum += uPdGlow[i] * (u >= 0.635 ? 3.3 : u >= 0.32 ? mix(1.26, 3.3, (u - 0.32) / 0.315) : u >= 0.15 ? mix(0.45, 1.26, (u - 0.15) / 0.17) : 0.45 * clamp((u - 0.06) / 0.09, 0.0, 1.0));
  }
  return sum;
}
vec3 pondAt(ivec2 f) {
  ivec2 q = ivec2(clamp(f.x, 0, ${ln-1}), clamp(${Ai-1} - f.y, ${Kr}, ${Ai-1})), r = q - ivec2(0, ${Kr});
  vec4 life = texelFetch(uLife, r, 0);
  vec3 bed = pdLin(texelFetch(uBed, r, 0).rgb), own = pdLin(life.rgb);
  bool body = life.a > 0.99;
  float sun = body ? 0.8 : texelFetch(uBed, r + ivec2(0, ${ki}), 0).r * 2.0;
  vec3 c = (body ? own : bed) * (uPdAmb + uPdSun * sun + pdLampAt(vec2(q) + 0.5));
  c /= max(1.0, max(c.r, max(c.g, c.b)));
  if (!body) c = mix(c, own, life.a);
  else if (life.a < 0.998) c += own * 0.62;
  if (uPdNet.g > 0.0005) c += uPdNet * pdNet(vec2(q));
  return mix(c, 0.6 + 0.4 * (1.0 - exp((0.6 - c) / 0.4)), step(vec3(0.6), c));      // 아주 밝은 곳은 눌러 준다
}
`,V1={},_3=n=>V1[n]||=new Promise(t=>{let e=new Image;e.onload=()=>e.decode?e.decode().then(()=>t(e),()=>t(e)):t(e),e.onerror=()=>{delete V1[n],t(null)},e.src=Qi(`art/bed-${n}.png`)});function E3(){let n=document.createElement("canvas"),t=n.getContext("2d");n.width=ln,n.height=ki*2;for(let e=0;e<ki;e+=2)for(let i=0;i<ln;i+=2)t.fillStyle="#"+Mh(ld(i,e+Kr)).toString(16).padStart(6,"0"),t.fillRect(i,e,2,2);return t.fillStyle="#666",t.fillRect(0,ki,ln,ki),n}function G1(){let n=new Uint8Array(ln*ki*4),t=new Uint32Array(n.buffer),e=new Br(n,ln,ki),i=new _n;i.minFilter=i.magFilter=Ve,i.generateMipmaps=i.flipY=!1;let s={uBed:{value:i},uLife:{value:e},uPdAmb:{value:new $},uPdSun:{value:new $},uPdNet:{value:new $},uPdNetT:{value:0},uPdLamps:{value:0},uPdLamp:{value:Array.from({length:sa},()=>new Be)},uPdGlow:{value:Array.from({length:sa},()=>new $)}};function r(y,v,E,_){if(v-=Kr,!(v<0||v>=ki)){y<0&&(E+=y,y=0);for(let S=v*ln+y,k=S+Math.min(E,ln-y);S<k;S++)t[S]=_}}function o(y,v,E,_,S){if(v-=Kr,v<0||v>=ki)return;y<0&&(E+=y,y=0);let k=wh(_)&16777215;for(let b=v*ln+y,M=b+Math.min(E,ln-y);b<M;b++){let D=t[b],L=D>>>24;if(!L)t[b]=(k|Math.round(S*255)<<24)>>>0;else if(L>252)t[b]=(al(D&16777215,k,S)|L<<24)>>>0;else{let K=L/255,N=S+K*(1-S);t[b]=(((D&16777215)===k?k:al(D&16777215,k,S/N))|Math.min(250,Math.round(N*255))<<24)>>>0}}}let a=0;function l(y,v,E,_,S){a>=sa||_<=0||(s.uPdLamp.value[a].set(y,v,S*.33,S*1.2),s.uPdGlow.value[a++].fromArray(E).multiplyScalar(_))}let c=[],h=[],u=-1;function f(y){let v=(()=>{let E=77;return()=>(E=E*16807%2147483647)/2147483647})();c=[],u=-1;for(let E=0;E<y;E++){let _=0,S=0,k=0;for(let b=0;b<80&&(_=v()*ln,S=Ai-bh+8+v()*135,k=ld(_,S),!(k>.14&&k<.8));b++);for(let b=0;b<9;b++){let M=_+(v()-.5)*26,D=S+(v()-.5)*9,L=ld(M,D);L>.08&&c.push({x:M,y:D,h:5+v()*8,ph:v()*6+M*.02,c:wh(al(M3[Math.floor(v()*4)],Mh(L),.2+L*.5))})}}c.sort((E,_)=>E.y-_.y)}function m(y){h=[];for(let v of c){let E=0,_=0;for(let S=0;S<5;S++){let k=S/4,b=Math.floor(v.x+Math.round(Math.sin(y*.9+v.ph+k*1.8)*k*2.4+k*3)),M=Math.floor(v.y-v.h*k);if(S){let D=Math.max(Math.abs(b-E),Math.abs(M-_),1);for(let L=S>1?1:0;L<=D;L++){let K=Math.round(E+(b-E)*L/D),N=Math.round(_+(M-_)*L/D)-Kr;K>=0&&K<ln&&N>=0&&N<ki&&h.push(N*ln+K,v.c)}}E=b,_=M}}}let g=[0,0,0],x=[0,0,0],p=(y,v,E,_)=>{for(let S=0;S<3;S++){let k=qi.day[v][S]+(qi.dusk[v][S]-qi.day[v][S])*E;y[S]=k+(qi.night[v][S]-k)*_}return y},d=(y,v,E)=>{let _=qi.day[y]+(qi.dusk[y]-qi.day[y])*v;return _+(qi.night[y]-_)*E},w=Promise.resolve();return{uniforms:s,glsl:b3,enter(){let y=be();return f(Wr().weeds),w=_3(y).then(v=>{be()===y&&(i.image=v||E3(),i.needsUpdate=!0)})},get ready(){return w},render({t:y,env:v,fish:E,extra:_=null,giant:S=null}){let k=v.hour,b=v.night,M=v.cur.clouds,D=Math.max(0,1-Math.abs(k-18.6)/1.5,1-Math.abs(k-6.1)/1.2),L=1-M*.3;p(g,"amb",D,b),p(x,"sunC",D,b),s.uPdAmb.value.set(g[0]*L+ad[0],g[1]*L+ad[1],g[2]*L+ad[2]),s.uPdSun.value.fromArray(x).multiplyScalar(d("sun",D,b)*(1-M*.6));let K=d("netA",D,b)*(1-M*.8);s.uPdNet.value.fromArray((b>.6?qi.night:D>.5?qi.dusk:qi.day).net).multiplyScalar(K>.01?K:0),s.uPdNetT.value=y*.09%1,a=0,t.fill(0),Math.floor(y*10)!==u&&m((u=Math.floor(y*10))/10);for(let T=0;T<h.length;T+=2)t[h[T]]=h[T+1];let N=_?[..._,...E]:E;for(let T of N){if(T.hidden)continue;let[A,U]=Pe(T.x,0,T.z),O=T.px=Math.round(A),H=T.py=Math.round(U),z=yn(T.x,T.z),Y=Mh(Math.min(1,z+.12)),W=1-(1-(T.up?0:.02+.13*T.d))*T.fade,I=[Math.round(T.head*12),Math.floor(T.swim*4),Math.round(T.bend*8),Math.round(W*20),Y].join();T.pose!==I&&(T.pose=I,T.runs=Pl(T.sp,T.len,Math.round(T.head*12)/12,Math.floor(T.swim*4)/4,Math.round(T.bend*8)/8,W,Y,T.runs||[]));let V=T.runs,X=Math.round(2+5*z);for(let Z=0;Z<V.length;Z+=4)o(O+V[Z]+2,H+V[Z+1]+X,V[Z+2],731701,.26*T.fade)}let q=S&&S.fade>.01?S:null,F=q&&q.rise>.03;if(q){let T=q.body.shade,A=Math.round(4+q.rise*13);for(let[U,O,H]of F?[[-3,A,.1],[3,A,.1],[0,A-2,.12],[0,A+2,.12]]:v3)for(let z=0;z<T.length;z+=3)o(T[z]+U,T[z+1]+O,T[z+2],332829,H*q.fade)}for(let T of N){if(T.hidden)continue;let{runs:A,px:U,py:O}=T,H=T.sp.glow?T.sp.koi?.3*b:1:0,z=H>.12&&!T.veil?4278190079:4294967295;for(let Y=0;Y<A.length;Y+=4)r(U+A[Y],O+A[Y+1],A[Y+2],(wh(T.veil?w3:A[Y+3])&z)>>>0);H>.02&&l(U,O,ra(parseInt(T.sp.glow.slice(1),16)),(T.veil?.22+.12*Math.sin(y*1.7):.45*H)*T.fade,T.veil?52:40)}if(F){let T=q.body.runs,A=al(Mh(.95),332829,.6),U=(1-q.rise)**1.6*.96,O=new Map;for(let H=0;H<T.length;H+=4){let z=O.get(T[H+3]);z===void 0&&O.set(T[H+3],z=wh(al(T[H+3],A,U))),r(T[H],T[H+1],T[H+2],z)}}else if(q?.eyes){let[T,A]=q.body.at(.05);l(T,A,ra(16757575),(.16+.2*b)*q.fade,20)}if(v.lamps>.05){let[T,A]=Pe(Me.x+.3,0,Me.z+.3);l(T,A,ra(16757594),.52*v.lamps,58)}s.uPdLamps.value=a,e.needsUpdate=!0}}}var ll=()=>new Promise(n=>{let t=!1,e=()=>{t||(t=!0,setTimeout(n))};requestAnimationFrame(e),setTimeout(e,120)}),cd=[],_h=!1,S3=n=>window.requestIdleCallback?requestIdleCallback(n,{timeout:1500}):setTimeout(n,60);function Eh(...n){if(cd.push(...n),_h)return;_h=!0;let t=()=>S3(async()=>{let e=cd.shift();if(!e){_h=!1;return}try{await e()}catch(i){console.info("나중 준비를 건너뛰었어요",i)}setTimeout(t,40)});t()}var W1=()=>cd.length+(_h?1:0);var K1=n=>parseInt(n.slice(1),16),Sn=(n,t,e)=>{let i=s=>Math.round((n>>s&255)*(1-e)+(t>>s&255)*e)<<s;return i(16)|i(8)|i(0)},ur=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Sh=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=u=>u*u*(3-2*u),r=s(n-e),o=s(t-i),a=ur(e,i),l=ur(e+1,i),c=ur(e,i+1),h=ur(e+1,i+1);return a+(l-a)*r+(c-a)*o+(a-l-c+h)*r*o},hr=1317936,Th=16774095,cr=3,q1=1,Rh=2,Y1=3,X1=4,Ch={};function T3(n){if(Ch[n.id])return Ch[n.id];if(n.koi){let i=n.koi.finC||16180958,s=n.koi.tex[2354],r=Sn(s,hr,.72);return Ch[n.id]={line:r,back:s,mid:i,side:16777215,light:16775920,belly:16777215,under:15260888,shine:16777215,mark:s,markD:s,fin:i,finD:Sn(i,hr,.3),finL:Sn(i,16777215,.5)}}let t=Object.fromEntries(Object.entries(n.col).map(([i,s])=>[i,K1(s)])),e=n.id==="moon";return Ch[n.id]={line:e?5926568:Sn(t.back,hr,.68),back:Sn(t.back,hr,e?.05:.18),mid:Sn(t.back,t.side,.5),side:t.side,light:Sn(t.side,Th,.42),belly:Sn(t.belly,Th,.25),under:Sn(t.belly,t.side,.55),shine:Sn(t.side,16777215,.8),mark:t.mark,markD:Sn(t.mark,hr,.3),fin:t.fin,finD:Sn(t.fin,hr,e?.25:.42),finL:Sn(t.fin,Th,.45),core:t.core,...t.tail===void 0?{}:{tail:t.tail,tailD:Sn(t.tail,hr,.42),tailL:Sn(t.tail,Th,.45)}}}function R3(n,t,e,i,s,r){switch(n.mark){case"bars":{let o=n.id==="pirami"?8:6;return t>.27&&t<.95&&e>-.75&&e<.35-.3*ur(Math.floor(t*o),5)&&(t*o+e*.12)%1<.42}case"line":return t>.27&&Math.abs(e+.02)<(n.id==="bass"?.1+.16*ur(Math.floor(i/Math.max(3,r*.05)),3):.12);case"spots":case"leopard":return t>.03&&e<.55&&Sh(t*15+5,e*2.7+20)>.56;case"blotch":return t>.22&&e<.35&&Sh(t*11,e*2+7)>.58;case"tail":return t>.48&&Math.abs(e+.02)<.08+.2*(t-.48);case"speck":return t>.08&&e<.35&&ur(Math.floor(i/2),Math.floor(s/2)+7)>.86;case"row":return t>.27&&t<.95&&Math.abs(e)<.24&&t*10%1<.55;case"saddle":return e<.15&&Math.min(Math.abs(t-.4),Math.abs(t-.66),Math.abs(t-.92))<.065;case"block":return t>.14&&t<.97&&(e<-.1||e>.06&&e<.42)&&Math.min(Math.abs(t-.4),Math.abs(t-.67),Math.abs(t-.93))>.03;case"parr":return t>.27&&t<.95&&e>-.42&&e<.36&&t*10%1<.46;case"swiri":return t<.24||e<-.55||e>.14?!1:e<-.28?15895070:e<0?!0:16765500;case"star":return t>.1&&ur(Math.floor(i),Math.floor(s)+31)>.955?16777215:Math.abs(e+.1)<.5&&Sh(t*8+2,e*1.6+9)>.6;case"ridge":return e<-.7;case"cheek":return t>.26&&t<.33&&e>-.35&&e<.2;case"dots":{let o=Math.floor(s/2+40),a=i/4+(o&1)*.5;return t>.25&&e>-.92&&e<.6&&a-Math.floor(a)<.3&&(s/2+40)%1<.55}case"stripes":return t>.25&&t<.98&&e>-.85&&e<.5&&(s+60)%3<1.1;case"rungs":return t>.2&&t<.98&&e>-.95&&e<.75&&i/Math.max(4,r*.062)%1<.48;case"zebra":return e<.86&&((i+s*1.4)/Math.max(5,r*.1)%1+1)%1<.52;case"belts":return t>.06&&t<.17||t>.35&&t<.52||t>.74&&t<.93;case"hood":return t<.235;case"marble":return e<.7&&Math.abs(Sh(t*13+3,e*3.2+5)-.5)<.075;case"koi":return e<.4&&(t<.2?e<.05&&t>.05:t>.34&&t<.56&&e<.25-Math.abs(t-.45)*3||t>.72&&t<.88&&e<.05);default:return!1}}function Q1(n,t,{angle:e=0,flex:i=0,wag:s=0,flip:r=!1,flat:o=null}={}){let a=n.shape,l=T3(n),c=t*(a.eel?.97:.8),h=Math.ceil(t*.72)+4,u=h*2,f=u*cr,m=new Uint8Array(f*f),g=new Float32Array(f*f),x=new Float32Array(f*f);a.eel&&(i=i*1.5);let p=48,d=[];{let ht=0,G=0;for(let Tt=0;Tt<=p;Tt++){let ct=Tt/p,yt=i*(ct-.45)*(.5+ct)+(a.eel?Math.sin(ct*7+s*2)*.42:s*Math.max(0,ct-.55)*1.1);d.push([ht,G,yt]),ht-=Math.cos(yt)*c/p,G-=Math.sin(yt)*c/p}}let w=d[Math.round(p*.45)],y=Math.cos(e),v=Math.sin(e),E=r?-1:1,_=(ht,G,Tt)=>{let ct=Math.min(1,Math.max(0,ht))*p,yt=Math.min(p-1,Math.floor(ct)),gt=ct-yt,Ot=d[yt],xt=d[yt+1],B=Ot[2]+(xt[2]-Ot[2])*gt,P=Math.cos(B),nt=Math.sin(B),dt=Ot[0]+(xt[0]-Ot[0])*gt-P*G-nt*Tt-w[0],bt=Ot[1]+(xt[1]-Ot[1])*gt-nt*G+P*Tt-w[1];return[(dt*y-bt*v)*E+h,dt*v+bt*y+h]},S=(ht,G,Tt,ct,yt,gt,Ot)=>{let[xt,B]=_(G,ct,yt),P=Math.floor(xt*cr),nt=Math.floor(B*cr);if(P>=0&&nt>=0&&P<f&&nt<f){let dt=nt*f+P;m[dt]=ht,g[dt]=gt,x[dt]=Ot}},k=ht=>jh(a.top,ht)*t,b=ht=>jh(a.bot,ht)*t,M=.6/cr;if(a.tail!=="none"){let ht=t*({veil:.28,fan:.3}[a.tail]||.21),G=(k(1)+b(1))/2,Tt=t*{fork:.15,soft:.13,round:.105,veil:.18,fan:.19,sword:.12}[a.tail],ct=(b(1)-k(1))/2;for(let yt=-1;yt<=1;yt+=M/Tt){let gt=ht*{fork:.42+.58*Math.abs(yt)**1.2,soft:.8+.2*yt*yt,round:1-.28*yt*yt,veil:.5+.5*Math.abs(yt),fan:1-.14*yt*yt,sword:.8}[a.tail];for(let Ot=-1;Ot<=gt;Ot+=M){let xt=Math.max(0,Ot/gt);S(Y1,1,0,Ot,ct+yt*(G+(Tt-G)*xt**.8)+s*Ot*.25,yt,xt)}}if(a.tail==="sword")for(let yt=0;yt<=t*.3;yt+=M)for(let gt=-.95+yt/t;gt<=.95-yt/t;gt+=M)S(Rh,1,0,ht*.4+yt,ct+Tt*.86+yt*(.12+s*.25)+gt,.6,.3)}if(a.fins.forEach(([ht,G,Tt,ct,yt,gt,Ot,xt],B)=>{let P=(Tt-G)*c,nt=Math.max(3,Math.round(P/3));for(let dt=0;dt<=P;dt+=M){let bt=dt/P,J=G+(Tt-G)*bt,ot=bt<.5?bt*2:bt*2-1,mt=ot*ot*(3-2*ot),vt=Math.max(a.eel?1:1.6,(bt<.5?ct+(yt-ct)*mt:yt+(gt-yt)*mt)*t*1.12);xt&&(vt*=bt*nt%1<.5?1:.78);for(let qt=-1.5;qt<=vt;qt+=M){let Et=Math.max(0,qt/vt);S(Rh,J,0,Ot*t*Et*(.6+Et*.6),ht<0?-k(J)-qt:b(J)+qt,bt*nt+B*10,Et)}}}),a.adipose)for(let ht=0;ht<t*.035;ht+=M)for(let G=-1;G<t*.03;G+=M)S(Rh,.8+ht/c,0,G*.7,-k(.8)-G,.2,.5);for(let ht=0;ht<=c;ht+=M){let G=ht/c,Tt=k(G),ct=b(G);for(let yt=-Tt;yt<=ct;yt+=M)S(q1,G,0,0,yt,G,yt<0?yt/Tt:yt/ct)}{let ht=a.eel?.14:.3,G=t*(a.eel?.03:.115),Tt=b(ht)*.35;for(let ct=.1;ct<.85;ct+=M/G)for(let yt=0;yt<G*(1-(ct-.1)*.35);yt+=M)S(X1,ht,0,Math.cos(ct)*yt,Tt+Math.sin(ct)*yt,ct,yt/G)}let D=new Uint8Array(u*u),L=new Float32Array(u*u),K=new Float32Array(u*u),N=new Int32Array(u*u).fill(-1);for(let ht=0;ht<u;ht++)for(let G=0;G<u;G++){let Tt=[0,0,0,0,0],ct=[0,0,0,0,0],yt=[0,0,0,0,0];for(let xt=0;xt<cr;xt++)for(let B=0;B<cr;B++){let P=(ht*cr+xt)*f+G*cr+B,nt=m[P];Tt[nt]++,ct[nt]+=g[P],yt[nt]+=x[P]}if(Tt[0]>5)continue;let gt=q1;for(let xt=2;xt<5;xt++)Tt[xt]>Tt[gt]&&(gt=xt);let Ot=ht*u+G;D[Ot]=gt,L[Ot]=ct[gt]/Tt[gt],K[Ot]=yt[gt]/Tt[gt]}let q=.235,F=Math.max(3,Math.round(t*.042));for(let ht=0;ht<u*u;ht++){let G=D[ht],Tt=L[ht],ct=K[ht];if(G)if(G===Y1)N[ht]=ct<.1?l.mid:l.core&&Math.abs(Tt)<.42?l.core:ct>.86?l.tailL??l.finL:Math.floor((Tt+1)*Math.max(3,t*.045))%2?l.tailD??l.finD:l.tail??l.fin;else if(G===Rh)N[ht]=ct>.8?l.finL:Tt%1<.45?l.finD:l.fin;else if(G===X1)N[ht]=ct>.8?l.finL:Tt>.62?l.finD:l.fin;else{let yt=Tt*c,gt=ct*(ct<0?k(Tt):b(Tt)),Ot=Math.floor(yt/2)&1?.05:-.05,xt=ct<-.52+Ot?l.back:ct<-.14+Ot?l.mid:ct<.34+Ot?l.side:ct<.84?l.belly:l.under,B=n.koi?!1:R3(n,Tt,ct,yt,gt,t);if(n.koi){let P=n.koi,nt=P.tex[Math.min(48,Math.round((ct+1)/2*24+24))*96+Math.min(95,Math.floor(Tt*96))];xt=ct<-.55+Ot?Sn(nt,hr,.22):ct>.62+Ot?Sn(nt,16777215,P.dark?.12:.3):ct>-.42&&ct<-.2?Sn(nt,16777215,P.metal?.6:.22):nt,B=!0}else B&&(xt=B!==!0?B:ct<-.45?l.markD:l.mark);if(n.mark==="trout"&&(Math.abs(ct-.06)<.17&&Tt>.12?xt=l.mark:ct<0&&Tt>.05&&t>40&&Math.floor(yt)%5===(Math.floor(gt/2)&1?1:3)&&Math.floor(gt)%3===0&&(xt=l.line)),!B&&t>60&&a.scale>.018&&Tt>q+.06&&Tt<.94&&ct>-.8&&ct<.62){let P=Math.floor(gt/F+50),nt=((yt+(P&1)*F*.5)%F+F)%F,dt=(gt%F+F)%F;nt<1.05&&dt<F*.62&&(xt=ct<-.5?l.line:ct<-.1?l.back:ct<.34?l.mid:l.under)}ct>-.5&&ct<-.5+Math.max(.12,2.1/k(Tt))&&Tt>.3&&Tt<.76&&Math.floor(yt/Math.max(2,t*.035))%4!==3&&(xt=B?l.light:t>60?l.shine:l.light),Tt<q&&ct<.3&&ct>-.2&&!B&&(xt=Tt<.09?l.side:l.light),!a.eel&&Math.abs(yt-(q+.025*(1-ct*ct))*c)<.62&&ct>-.6&&ct<.75&&(xt=l.back),N[ht]=xt}}let T=[];for(let ht=1;ht<u-1;ht++)for(let G=1;G<u-1;G++){let Tt=ht*u+G;D[Tt]||(D[Tt-1]||D[Tt+1]||D[Tt-u]||D[Tt+u])&&T.push(Tt)}for(let ht of T)N[ht]=l.line;let A=(ht,G,Tt)=>{ht=Math.floor(ht),G=Math.floor(G),ht>=0&&G>=0&&ht<u&&G<u&&(N[G*u+ht]=Tt)},U=a.whisker===3,O=a.eel?.05:U?.1:.125,[H,z]=_(O,0,-k(O)*(U?.45:.22)),Y=a.eel||U?t>70?1:0:t>84?2:t>40?1:0;if(Y===2){for(let ht=-2;ht<=2;ht++)for(let G=-2;G<=2;G++)Math.abs(G)+Math.abs(ht)<4&&A(H+G,z+ht,Math.abs(G)===2||Math.abs(ht)===2?l.line:15781730);for(let[ht,G]of[[0,0],[1,0],[0,1],[1,1]])A(H+ht,z+G,790296);A(H,z,16777215)}else if(Y===1){for(let ht=-1;ht<=1;ht++)for(let G=-1;G<=1;G++)A(H+G,z+ht,G&&ht?15256946:790296);A(H,z-1,16777215)}else A(H,z,790296),A(H,z-1,16777215);let W=t*(a.mouth?.095:.04);if(t>30)for(let ht=0;ht<W;ht+=.5){let[G,Tt]=_(ht/c,0,t*.008+ht*(a.mouth?.32:.12));A(G,Tt,l.line)}if(a.whisker)for(let[ht,G,Tt]of U?[[.7,-.55,.13],[.35,1,.12],[-.2,1,.08]]:[[.25,1,.045],[-.3,1,.035]])for(let ct=0;ct<t*Tt;ct+=.5){let[yt,gt]=_(.02,-ht*ct,b(.02)+G*ct*(1-ct/(t*Tt)*.4));A(yt,gt,l.line)}let I=document.createElement("canvas"),V=I.getContext("2d"),X=u,Z=0,lt=u,wt=0;for(let ht=0;ht<u;ht++)for(let G=0;G<u;G++)N[ht*u+G]>=0&&(X=Math.min(X,G),Z=Math.max(Z,G),lt=Math.min(lt,ht),wt=Math.max(wt,ht));I.width=Z-X+1,I.height=wt-lt+1;let At=V.createImageData(I.width,I.height),Ct=o&&K1(o);for(let ht=lt;ht<=wt;ht++)for(let G=X;G<=Z;G++){let Tt=N[ht*u+G];if(Tt>=0){let ct=Ct||Tt;At.data.set([ct>>16&255,ct>>8&255,ct&255,255],((ht-lt)*I.width+G-X)*4)}}return V.putImageData(At,0,0),I.cx=h-X,I.cy=h-lt,I}var Xt=(n,t)=>n+Math.random()*(t-n),J1=["#ffffff","#e4f8f8","#b9e6ea","#8ccbd6","#69abc0"],Z1=["#d98f3a","#c4632f","#e0b04a","#a8502e"],C3=["#ffffff","#fff0a8","#ffd45e","#f5a93c"];function j1(n,t){let e=[],i=[],s=[],r=[],o=[],a=Z1,l=null,c=0,h=m=>{e.length<2600&&e.push(m)},u=(m,g,x,p,d,w,y=!0)=>h({k:0,x:m,y:g,vx:x,vy:p,floor:d,c:w,foam:y,t:0,life:3});for(let m=0;m<26;m++)i.push({x:Xt(0,n),y:Xt(100,t),p:Xt(0,6),v:Xt(5,11),c:Z1[m%4],land:Xt(190,t)});for(let m=0;m<70;m++)s.push({x:Xt(0,n),y:Xt(110,t-10),p:Xt(0,6),s:Xt(.4,1.3)});function f(m,g,x){let p=Math.max(0,1-g.cur.rain*.9-g.cur.snow*.8),d=p*(.22+.78*g.daylight)*(6+20*Math.min(1.4,Math.max(0,x-.27)/.38));for(c+=d*m;c>=1;c--){if(o.length>=260)continue;let[w,y,v]=Math.random()<.22?[-20,Xt(110,280),14]:l.crowns[Math.floor(Xt(0,l.crowns.length))],E=Xt(0,6.283),_=Math.sqrt(Math.random()),S=y+Math.sin(E)*v*_*.7;o.push({x:w+Math.cos(E)*v*_,y:S,p:Xt(0,6),w:Xt(0,6),s:Xt(10,22),v:Xt(6,11)*(.8+S/600),c:a[Math.floor(Xt(0,a.length))],big:S+Xt(-60,60)>180,land:S+Xt(40,135),on:0,t:0,life:30})}for(let w=o.length-1;w>=0;w--){let y=o[w];if(y.t+=m,y.p+=m,y.on===1){let v=l.lip(y.x),E=v===null?999:v-y.y,_=E<120?90/(E+14):0;y.x+=(1.1+Math.sin(y.p*.7+y.w)*.8+_*.25)*m,y.y+=(Math.cos(y.p*.9+y.w)*.35+_)*m,_&&(y.life=Math.max(y.life,y.t+2)),E<.5&&Object.assign(y,{on:2,v:16,land:v+Xt(30,44),t:1,life:9})}else if(y.on===2)y.v+=105*m,y.y+=y.v*m,y.y>y.land&&(y.t=y.life);else if(y.x+=(y.s*(.3+x*1.5)+Math.sin(y.p*1.9+y.w)*7)*m,y.y+=y.v*(.8+.55*Math.sin(y.p*1.3+y.w*2))*m,y.y>y.land){let v=l.under(y.x,y.y);v===1?Object.assign(y,{on:1,t:.4,life:Xt(6,16)}):v===0?y.life=Math.min(y.life,y.t+.5):y.land+=20}(y.t>=y.life||y.x>n+5||y.y>t+3)&&(o[w]=o[o.length-1],o.pop())}}return{list:e,petals:o,season(m,g=null){a=m,l=g,o.length=0,i.forEach((x,p)=>{x.c=a[p%a.length]})},gust(m,g){for(let x=m*120*g;x>0;x--)Math.random()<x&&r.push({x:Xt(-60,n*.75),y:Xt(-20,t*.45),p:Xt(0,6),v:Xt(16,40),s:Xt(46,118),c:a[Math.floor(Xt(0,a.length))],big:Math.random()<.45,land:Xt(170,t+10)})},splash(m,g,x=.6){let p=Math.round(35+x*130);for(let d=0;d<p;d++){let w=Xt(0,Math.PI*2),y=d<p*.65,v=y?Xt(14,34)*(.5+x):Xt(0,12),E=(y?Xt(22,62):Xt(50,112))*(.45+x*.65);u(m+Math.cos(w)*3*x,g+Math.sin(w)*1.3,Math.cos(w)*v,-E,g+Math.sin(w)*v*.16+Xt(-1,2),J1[Math.floor(Math.random()**1.4*5)])}for(let d=0;d<26*x+8;d++){let w=Xt(0,6.283),y=Xt(3,12)*(.5+x);h({k:1,x:m+Math.cos(w)*y,y:g+Math.sin(w)*y*.38,vx:Math.cos(w)*9,vy:Math.sin(w)*3-2,c:d%3?"#d9f0f0":"#ffffff",t:-Xt(0,.12),life:Xt(.5,1.3)})}},drip(m,g,x,p,d,w=1){for(let y=0;y<w;y++)u(m+Xt(-2,2),g+Xt(-2,2),x+Xt(-13,13),p+Xt(-14,8),d+Xt(-2,3),J1[Math.floor(Xt(0,4))])},bubbles(m,g,x=4){for(let p=0;p<x;p++)h({k:1,x:m+Xt(-5,5),y:g+Xt(-2,2),vx:Xt(-1,1),vy:Xt(-2,0),c:"#e4f8f8",t:-Xt(0,.3),life:Xt(.3,.8)})},glitter(m,g,x=60){for(let p=0;p<x;p++){let d=Xt(0,6.283),w=Xt(8,62);h({k:2,x:m,y:g,vx:Math.cos(d)*w,vy:Math.sin(d)*w-22,c:C3[Math.floor(Xt(0,4))],t:-Xt(0,.25),life:Xt(.6,1.7),big:Math.random()<.14})}},update(m,g,x){for(let p=e.length-1;p>=0;p--){let d=e[p];(d.t+=m)<0||(d.x+=d.vx*m,d.y+=d.vy*m,d.k===0?(d.vy+=165*m,d.vy>0&&d.y>=d.floor&&(d.foam&&Math.random()<.4?Object.assign(d,{k:1,y:d.floor,vx:0,vy:0,c:"#cfeaec",t:0,life:Xt(.15,.5)}):d.t=d.life)):d.k===1?(d.vx*=1-m*2.5,d.vy*=1-m*2.5):(d.vx*=1-m*1.8,d.vy=d.vy*(1-m*1.8)+16*m),d.t>=d.life&&(e[p]=e[e.length-1],e.pop()))}if(l)f(m,g,x);else for(let p of i)p.p+=m,p.x+=(4+x*22+Math.sin(p.p*1.7)*9)*m,p.y+=p.v*m*(.6+.4*Math.sin(p.p*2.3)),(p.y>p.land||p.x>n+4)&&(p.x=Math.random()<.6?Xt(-10,n*.8):Xt(n*.85,n),p.y=Xt(105,175),p.land=Xt(200,t-20));for(let p=r.length-1;p>=0;p--){let d=r[p];d.p+=m*3,d.x+=d.s*(.75+.45*Math.sin(d.p*.9))*m,d.y+=(d.v+Math.sin(d.p*1.7)*30)*m,(d.x>n+6||d.y>d.land)&&(r[p]=r[r.length-1],r.pop())}for(let p of s)p.p+=m*p.s,p.x=(p.x+(1.5+x*6)*m+n)%n,p.y+=Math.sin(p.p)*3*m},draw(m,g){let x=g.daylight,p=.4+.6*x,d=Math.max(0,1-g.cur.rain*2-g.cur.snow*2),w=(y,v,E,_)=>{_<=.02||(m.globalAlpha=Math.min(1,_),m.fillStyle=E,m.fillRect(Math.round(y),Math.round(v),1,1))};for(let y of s)w(y.x,y.y,"#fff2c4",d*x*.55*Math.max(0,Math.sin(y.p*1.3))**2);if(!l)for(let y of i)w(y.x,y.y,y.c,p),Math.sin(y.p*5)>0&&w(y.x+1,y.y,y.c,p*.8);for(let y of o){let v=y.on===1?.6:Math.sin(y.p*2.3+y.w),E=p*Math.min(1,y.t*3,y.life-y.t);w(y.x,y.y,y.c,E),v>-.35&&w(y.x+1,y.y,y.c,E*.95),y.big&&y.on!==1&&(v>-.1&&w(y.x+(v>.6?1:0),y.y+1,y.c,E*.85),v>.55&&w(y.x+2,y.y,y.c,E*.8)),y.on===1&&w(y.x,y.y+1,"#1d5a66",E*.35)}for(let y of r){let v=Math.sin(y.p*2.6);w(y.x,y.y,y.c,p),v>-.5&&w(y.x+1,y.y,y.c,p),y.big&&v>-.1&&(w(y.x,y.y+1,y.c,p*.85),w(y.x+1,y.y+1,y.c,p*.7),v>.5&&w(y.x+2,y.y,y.c,p*.8))}for(let y of e){if(y.t<0)continue;let v=y.t/y.life;if(y.k===0)w(y.x,y.y,y.c,p),Math.abs(y.vy)>55&&w(y.x-y.vx*.012,y.y-Math.sign(y.vy),y.c,p*.45);else if(y.k===1)w(y.x,y.y,y.c,p*.85*(1-v));else{let E=Math.sin(y.t*17+y.x)>-.45?1-v*v:.15;if(w(y.x,y.y,y.c,E),y.big&&v<.7)for(let[_,S]of[[1,0],[-1,0],[0,1],[0,-1]])w(y.x+_,y.y+S,"#ffd45e",E*.7)}}m.globalAlpha=1}}}var I3={},cl=(n,t)=>I3[n]||=(()=>{let e=Object.assign(new Image,{src:"data:image/png;base64,"+t});return e.decode().then(()=>e)})(),Qr=(n,t)=>{let e=document.createElement("canvas");return e.width=n,e.height=t,e},vi=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function oa(n,t,e=!0){let i=Qr(30,30),s=i.getContext("2d");return cl(n+t,du[n][t]).then(r=>{s.drawImage(r,0,0),e||(s.globalCompositeOperation="source-in",s.fillStyle="#a58e68",s.fillRect(0,0,30,30))}),i}function Ih(n,t=6,e="card"){let[i,s,r]=ho[n][e],o=Qr(i,s),a=o.getContext("2d",{willReadFrequently:!0});return cl(n+e,r).then(l=>{if(a.drawImage(l,0,0),t>=6)return;let c=a.getImageData(0,0,i,s),h=c.data;for(let u=0;u<s;u++)for(let f=0;f<i;f++){let m=(u*i+f)*4;h[m+3]&&f/i*6+(vi(f>>1,u>>1)-.5)*.9>t-(t?0:1)&&(h[m]=34,h[m+1]=30,h[m+2]=40,h[m+3]=255)}a.putImageData(c,0,0)}),o}var k3={};function hd(n,t){if(!ho[n])return null;let e=k3[n]||=ho[n].leap.map(([i,s,r,o,a],l)=>{let c={im:null,x:r,y:o,w:i,h:s,tail:i/2};return cl(n+"leap"+l,a).then(h=>{let u=Qr(i,s),f=u.getContext("2d",{willReadFrequently:!0});f.drawImage(h,0,0);let m=f.getImageData(0,14,i,1).data,g=0,x=0;for(let p=0;p<i;p++)m[p*4+3]&&(g++,x+=p);g&&(c.tail=x/g),c.im=h}),c});return e[t].im?e[t]:null}var ud=7;function P3(n,t,e){for(let i=0;i<15;i++)for(let s=0;s<15;s++)!((s%14===0||i%14===0)&&vi(s+3,i)>.8)&&vi(s,i+9)>.06&&(n.fillStyle=vi(s,i)>.75?"#c9412c":"#b32f22",n.fillRect(t+s,e+i,1,1));n.fillStyle="#f0e2c2";for(let[i,s,r,o]of[[5,7,5,4],[4,9,7,2],[6,6,3,1],[3,5,2,3],[5,3,2,3],[8,3,2,3],[10,5,2,3]])n.fillRect(t+i,e+s,r,o)}function $1(n){let[t,e,i]=ho[n].small,s=Qr(62,44),r=s.getContext("2d");for(let o=0;o<44;o++)for(let a=0;a<62;a++)r.fillStyle=vi(a>>1,o)>.8?"#e4d6b2":"#f0e6ca",r.fillRect(a,o,1,1);return cl(n+"small",i).then(o=>{let a=Qr(t,e),l=a.getContext("2d",{willReadFrequently:!0});l.drawImage(o,0,0);let c=l.getImageData(0,0,t,e).data,h=Math.round((56-t)/2),u=Math.round((44-e)/2);for(let f=0;f<t*e;f++)if(c[f*4+3]){let m=c[f*4]*.3+c[f*4+1]*.59+c[f*4+2]*.11,g=m+(vi(f%t,f/t|0)-.5)*46;r.fillStyle=g<70?"#23252f":g<115?"#4a4c55":g<165?"#7f7c76":"#b9b09b",r.fillRect(h+f%t,u+(f/t|0),1,1)}r.fillStyle="#b32f22",r.fillRect(53,32,6,6),r.fillStyle="#f0e2c2",r.fillRect(55,34,2,2)}),s}function fd(n,t){let e=Qr(216,116),i=e.getContext("2d");for(let u=0;u<116;u++)for(let f=0;f<216;f++){let m=vi(f>>1,u)*.5+vi(f*.3,u*2.1)*.5;i.fillStyle=m>.86?"#e2d3ae":m>.7?"#ebdfbf":"#f0e6ca",i.fillRect(f,u,1,1)}for(let u=0;u<46;u++){let f=vi(u,1)*3.2,m=vi(u,2)*216,g=vi(u,3)*116,x=5+vi(u,4)*13;i.fillStyle=u%3?"#d9c79c":"#faf3de";for(let p=0;p<x;p++)i.fillRect(Math.round(m+Math.cos(f+p*.04)*p),Math.round(g+Math.sin(f+p*.04)*p),1,1)}let[s,r,o]=pu[n.id],a=8,l=Math.round(64-r/2)-(n.id==="mir"?4:2),c=["","#cdc3ab","#aaa392","#87837a","#656464","#464852","#2d303b","#191b25"];cl(n.id+"ink",o).then(u=>{let f=Qr(s,r),m=f.getContext("2d",{willReadFrequently:!0});m.drawImage(u,0,0);let g=m.getImageData(0,0,s,r).data;for(let x=0;x<r;x++)for(let p=0;p<s;p++){let d=Math.round(g[(x*s+p)*4]/36);if(!d)continue;let w=vi(p*1.7,x*.9);w>.9?d-=2:w<.07&&(d+=1),d>0&&(i.fillStyle=c[Math.min(7,d)],i.fillRect(a+p,l+x,1,1))}});let h=()=>{i.fillStyle="#23252f",i.textBaseline="top",i.font="22px 'Galmuri11'",[...n.name].forEach((x,p)=>i.fillText(x,186,8+p*23));let u=new Date(t.day||Date.now()),f=8+n.name.length*23+3;i.font="11px 'Galmuri11'";let m=`${t.best.toFixed(1)}cm`,g=`${u.getFullYear()}.${u.getMonth()+1}.${u.getDate()}`;i.fillText(g,8,100),i.fillText(m,8+i.measureText(g).width+9,100),P3(i,189,Math.min(97,f))};return document.fonts?.load?document.fonts.load("22px 'Galmuri11'").then(h,h):h(),e}var fr={every:480,room:30},D3=[["day",8.5],["night",9],["dawn",3.5],["dusk",3]],L3=[["clear",46],["cloudy",18],["rain",18],["snow",9],["fog",9]],tx=n=>{let t=Math.random()*n.reduce((e,i)=>e+i[1],0);for(let[e,i]of n)if((t-=i)<=0)return e;return n[0][0]};function Ph(n,t,e){if(!(t>0)||n.basket.length>=fr.room)return n.wait=0,0;n.wait=(n.wait||0)+Math.min(t,fr.every*fr.room)/fr.every;let i=0;for(;n.wait>=1;){if(n.wait-=1,n.basket.length>=fr.room){n.wait=0;break}let s=null;for(let r=0;r<20&&(!s||s.hidden);r++)s=Ll(tx(D3),tx(L3),e);s.hidden||(n.basket.push([s.id,Math.round((s.size[0]+(s.size[1]-s.size[0])*ya())*100)/100]),i++)}return i}function ex(n){let t={log:JSON.parse(JSON.stringify(n.log)),coins:0},e=new Map,i=0,s=0;for(let[o,a]of n.basket){let l=po(t,We[o],a),c=e.get(o)||{sp:We[o],n:0,crown:"",isNew:!1};c.n++,l.crown&&i++,l.isNew&&(c.isNew=!0,s++),["","mini","silver","gold"].indexOf(l.crown)>["","mini","silver","gold"].indexOf(c.crown)&&(c.crown=l.crown),e.set(o,c)}let r=o=>(o.isNew?100:0)+{"":0,mini:20,silver:30,gold:40}[o.crown]+o.sp.star*3+o.n*.1;return{total:n.basket.length,coins:t.coins,crowns:i,fresh:s,list:[...e.values()].sort((o,a)=>r(a)-r(o))}}function nx(n){for(let[t,e]of n.basket)po(n,We[t],e);n.basket=[]}var ix="cat-fishing.photo.",kh={};function aa(n){if(kh[n]!==void 0)return kh[n];let t=null;try{t=localStorage.getItem(ix+n)}catch{}return kh[n]=typeof t=="string"&&t.startsWith("data:image/png")?t:null}function sx(n,t){kh[n]=t;try{localStorage.setItem(ix+n,t)}catch{}}function rx(n,t,e,i){let s=n.sights[t];return n.sights[t]={n:(s?.n||0)+1,t:s?.t||Date.now(),p:s?.p||e,h:s?.h||i},!s}function ox(n){let t=Math.round(n/60),e=Math.floor(t/60),i=Math.floor(e/24);return i?`${i}일 ${e%24}시간`:e?t%60?`${e}시간 ${t%60}분`:`${e}시간`:`${Math.max(1,t)}분`}var U3={y:"#ffd45e",o:"#f08a3c",p:"#ef8f8a",w:"#fbf4e2",g:"#aebccb",b:"#7fc0ea",d:"#5b6d80",r:"#e2674a",m:"#f3e6a8",k:"#33262b",n:"#8fd18a",s:"#d9e0ea",c:"#a9743f",v:"#7f9a58",t:"#d9a866"},dd={dawn:[".....w.....","....www....","...w.w.w...",".....w.....","...........","....ppp....","..ppyyypp..",".ppyyyyypp.",".pyyyyyyyp.","ddddddddddd","..........."],day:[".....y.....",".y...y...y.","..y.....y..","....yyy....","...yyyyy...","yy.yyyyy.yy","...yyyyy...","....yyy....","..y.....y..",".y...y...y.",".....y....."],dusk:["...........",".....o.....","...o.o.o...","....ooo....",".....o.....","...........","....rrr....","..rroooRr..",".rroooooor.","ddddddddddd","..........."],night:["...........","....mmm..w.","..mmm......","..mm.......",".mmm....w..",".mmm.......",".mmmm......","..mmmm..mm.","...mmmmmm..",".....mmm...","..........."],clear:["...........","...y...y...","....yyy....",".y.yyyyy.y.","...yyyyy...","...yyyyy...",".y.yyyyy.y.","....yyy....","...y...y...","...........","..........."],cloudy:["...........","...........","....www....","...wwwww...",".wwwwwwwww.","wwwwwwwwwww","wwwwwwwwwww",".ggggggggg.","...........","...........","..........."],rain:["....www....","..wwwwwww..",".wwwwwwwww.",".wwwwwwwww.","..ggggggg..","...........","..b..b..b..","..b..b..b..","...........",".b..b..b...",".b..b..b..."],snow:["....www....","..wwwwwww..",".wwwwwwwww.",".wwwwwwwww.","..ggggggg..","...........",".w...w...w.","...........","...w...w...","...........",".w...w...w."],fog:["...........","..wwwwwww..","...........","wwwwwwww...","...........","..ggggggggg","...........",".wwwwwww...","...........","...gggggg..","..........."],book:["...........",".rrrr.rrrr.","rwwwwrwwwwr","rwggwrwggwr","rwwwwrwwwwr","rwggwrwggwr","rwwwwrwwwwr","rwggwrwwwwr","rwwwwrwwwwr",".rrrrrrrrr.","..........."],auto:["......wwwww",".........w.","........w..",".......w...",".wwww.wwwww","....w......","...w.......","..w........",".wwww......","...........","..........."],sound:["...........","....w...w..","...ww....w.",".wwww..w.w.",".wwww...ww.",".wwww...ww.",".wwww..w.w.","...ww....w.","....w...w..","...........","..........."],mute:["...........","....w......","...ww......",".wwww.r...r",".wwww..r.r.",".wwww...r..",".wwww..r.r.","...ww.r...r","....w......","...........","..........."],music:["...........","...wwwwwww.","...wwwwwww.","...w.....w.","...w.....w.","...w.....w.","...w.....w.",".www...www.","wwww..wwww.",".ww....ww..","..........."],nomusic:["....w......","....ww.....","....w.r...r","....w..r.r.","....w...r..","....w..r.r.","..www.r...r",".wwww......","..ww.......","...........","..........."],shop:["...........",".rrwwrrwwr.",".rrwwrrwwr.","rrrwwrrwwrr",".r.ww.rr.r.",".ccccccccc.",".cwwwcbbbc.",".cwwwcbbbc.",".cwcwcbbbc.",".cwwwcccccc","..........."],home:["...wwwww...","..w.....w..",".w.......w.","wbbbbbbbbbw","wbbbbbbbbbw","wboobbobbbw","wbooooobbbw","wboobbobbbw",".wbbbbbbbw.","..wmmmmmw..","...wwwww..."],trip:[".....c.....",".wwwwwwww..",".wggggggww.",".wwwwwwww..",".....c.....","..nnnnnnnn.",".nnggggggn.","..nnnnnnnn.",".....c.....",".....c.....","....ccc...."],coin:["...ooooo...","..oyyyyyo..",".oymmyyyyo.","oymmyyyoyyo","oymyyoooyyo","oymyoooooyo","oyyyyoooyyo","oyyyyyoyyyo",".oyyyyyyyo.","..oyyyyyo..","...ooooo..."],basket:["...........","...ccccc...","..c..s..c..","..c.sss.c..","ccccccccccc",".tctctctct.",".ctctctctc.",".tctctctct.","..tctctct..","..ccccccc..","..........."],gold:[".kk....k....kk.","kyyk..kyk..kyyk","kyyk..kyk..kyyk",".kyykkyyykkyyk.",".kyyyyyyyyyyyk.",".kymyyyyyyyyyk.",".kyyyyyryyyyyk.",".kybyyrrryybyk.",".kyyyyyryyyyyk.",".koooooooooook.",".kkkkkkkkkkkkk."],silver:[".kk....k....kk.","kssk..ksk..kssk","kssk..ksk..kssk",".ksskkssskkssk.",".ksssssssssssk.",".kswsssssssssk.",".ksssssbsssssk.",".ksbssbbbssbsk.",".ksssssbsssssk.",".kgggggggggggk.",".kkkkkkkkkkkkk."],mini:[".k..k..k.","kykkykkyk","kyyyyyyyk","kymyryyyk","koooooook",".kkkkkkk."],lake:["...........","..v...vv...",".vvv.vvvv..","vvvvvvvvvvv","bbbbbbbbbbb","bwwbbbbwwbb","bbbbbbbbbbb","bbbbwwwbbbb","bbbbbbbbbbb","...........","..........."],valley:["...........","vvvvwwwvvvv","ddddwbwdddd","dgddwwwddgd","ddddwbwdddd","ddgdwwwdddd","ddddwbwdgdd",".bwwwwwwwb.","bbbbbbbbbbb","..bbbbbbb..","..........."],float:["wwwwwwwww..","wggggggggw.","w.......w..","w.......w..","w...ooooooo","w...obbbbbo","w...obbbbbo","w...ovvvvvo","wwwwobbbbbo","....ooooooo","..........."],grow:["...........",".wwww.wwww.",".w.......w.",".w.......w.",".w.......w.","...........",".w.......w.",".w.......w.",".w.......w.",".wwww.wwww.","..........."],tools:["......ss...",".....ss....",".....ss..s.",".....sssss.","....sssss..","...sss.....","..sss......",".sss.......",".s.s.......",".sss.......","..........."],size:["...........","wwwwwwwww..","w.......w..","w.......w..","w.......w..","w...ooooo..","w...o...o..","w...o...o..","wwwwooooo..","...........","..........."],hide:["...........","...........","...........","...........","...........","...........","...........","...........",".wwwwwwwww.",".wwwwwwwww.","..........."],close:["...........",".ww.....ww.",".www...www.","..www.www..","...wwwww...","....www....","...wwwww...","..www.www..",".www...www.",".ww.....ww.","..........."]};function Yi(n){let t=document.createElement("canvas"),e=t.getContext("2d");return t.width=dd[n][0].length,t.height=dd[n].length,dd[n].forEach((i,s)=>[...i].forEach((r,o)=>{let a=U3[r.toLowerCase()];a&&r!=="."&&(e.fillStyle=a,e.fillRect(o,s,1,1))})),t}var at=(n,t,...e)=>{let i=document.createElement(n);return t&&(i.className=t),i.append(...e),i},N3={};function dr(n,t,e=null){let i=document.createElement("canvas"),s=i.getContext("2d"),r=N3[n+t]||=Object.assign(new Image,{src:"data:image/png;base64,"+Gl[n][t][2]});[i.width,i.height]=Gl[n][t];let o=()=>{for(let a=0;a<(e?6:1);a++)s.drawImage(r,0,0);e&&(s.globalCompositeOperation="source-in",s.fillStyle=e,s.fillRect(0,0,i.width,i.height))};return r.complete&&r.naturalWidth?o():r.addEventListener("load",o,{once:!0}),i}function _e(n,t,e){let i=Math.max(1,Math.floor(Math.min(t/n.width,e/n.height)));return n.style.width=`calc(var(--s) * ${n.width*i})`,n.style.height=`calc(var(--s) * ${n.height*i})`,n}var md={};function Dh(n,[t,e,i],s=null){let r=document.createElement("canvas"),o=r.getContext("2d");r.width=t,r.height=e;let a=md[n]||=Object.assign(new Image,{src:"data:image/png;base64,"+i}),l=()=>{o.drawImage(a,0,0),s&&o.drawImage(Dh(...s),0,0)};return a.complete&&a.naturalWidth?l():a.addEventListener("load",l,{once:!0}),r}function B3(n,t,e){let[i,s,r]=Mr[n],o=document.createElement("canvas"),a=md["photo"+n]||=Object.assign(new Image,{src:"data:image/png;base64,"+r}),l=()=>o.getContext("2d").drawImage(a,t-i>>1,e-s>>1);return o.width=t,o.height=e,a.complete&&a.naturalWidth?l():a.addEventListener("load",l,{once:!0}),o}function ax(n,t=!1,e="calico"){return n.tab==="go"?t?Dh("photo"+n.id,Mr[n.id]):Dh("go"+n.id,Wl["go_"+n.id]):n.tab==="cat"?O3(n.id,t,e):Dh(n.tab+n.id,Wl[`${n.tab}_${n.id}`])}function lx(n,t,e){let i=document.createElement("canvas"),s=e.map(([o])=>md[o]||=Object.assign(new Image,{src:"data:image/png;base64,"+o})),r=()=>s.forEach((o,a)=>i.getContext("2d").drawImage(o,e[a][1],e[a][2]));return i.width=n,i.height=t,s.every(o=>o.complete&&o.naturalWidth)?r():Promise.all(s.map(o=>o.decode())).then(r),i}function O3(n,t,e){let i=nl.dockSit,[s,r]=t?[22-i.foot[0],26-i.foot[1]]:[0,0],o=[[(i[n==="scarf"?e:n]||i.calico)[0],s,r]];return n==="scarf"&&o.push([i.scarf,s,r]),t?lx(Mr.dock[0],Mr.dock[1],[[Mr.dock[2],0,0],...o]):lx(...i.size,o)}var cx=[["dawn","새벽"],["day","낮"],["dusk","노을"],["night","밤"]],hx=[["clear","맑음"],["cloudy","흐림"],["rain","비"],["snow","눈"],["fog","안개"]],fx={gold:"금왕관",silver:"은왕관",mini:"꼬마 금왕관"},Jr=(n,t="")=>{let e=Yi(n);return e.className="crown "+t,e.title=fx[n],e},ux=(n,t)=>[t?{gold:"gold",silver:"silver"}[Aa(n,t.best)]:"",t&&Aa(n,t.min??n.size[1])==="mini"?"mini":""];function pd(n,t,e,i=!1){let s=document.createElement("canvas"),r=new Image;return r.onload=()=>{let o=i?Math.min(t,r.width):r.width,a=i?Math.min(e,r.height):r.height;s.width=o,s.height=a,s.getContext("2d").drawImage(r,Math.round((r.width-o)/2),Math.round((r.height-a)/2),o,a,0,0,o,a),_e(s,t,e)},r.src=n,s}var F3={dawn:"새벽",day:"낮",dusk:"노을",night:"밤"};function dx({save:n,onPhase:t,onWeather:e,onAuto:i,onSound:s,onOpen:r,onChange:o,onTrip:a,onBasket:l,onDev:c,onHatch:h,onReplay:u,onFloat:f,onArm:m,onToast:g,speed:x,sound:p}){let d=j=>document.getElementById(j),w=d("hud"),y=d("card"),v=d("hint"),E=d("purse"),_=d("tools"),S=d("pail"),k=d("haul"),b=d("toasts"),M={book:d("book"),shop:d("shop"),home:d("home"),trip:d("trip"),dev:d("dev")},D=(j,rt,ut)=>{let St=at("button");return St.type="button",St.title=j,St.setAttribute("aria-label",j),St.addEventListener("click",()=>{St.blur(),rt()}),ut&&St.append(Yi(ut)),w.append(St),St},L=(j,rt,...ut)=>{let St=at("button",j,...ut);return St.type="button",St.addEventListener("click",rt),St},K=D("시간 넘기기",t),N=D("날씨 바꾸기",e);D("물고기 도감",()=>ct?Le.open("book"):Le.dex(),"book");let q=D("내 물고기",()=>Le.open("home"),"home");D("상점",()=>Le.open("shop"),"shop");let F=D("다른 곳으로 가기",()=>Le.open("trip"),"trip"),T=D("저절로 낚시",i,"auto"),A=D("음악",()=>s("music")),U=D("배경소리",()=>s("nature")),O=D("작은 창으로 띄우기",f,"float"),H=at("span","","위젯");O.append(H),O.className="widget",O.hidden=!0,O.addEventListener("pointerenter",m);let z=(j,rt)=>{j.dataset.icon!==rt&&(j.dataset.icon=rt,j.replaceChildren(Yi(rt)))},Y=j=>at("span","coin",Yi("coin"),String(j)),W=j=>{let rt=L("close",()=>Le.open(null),Yi("close"));return rt.setAttribute("aria-label",`${j} 닫기`),rt},I=(j,...rt)=>{let ut=j.querySelector(".scroll")?.scrollTop||0;j.replaceChildren(...rt);let St=j.querySelector(".scroll");St&&(St.scrollTop=ut)},V=null,X=!1,Z=Fn[0].id,lt="fish",wt="redwhite",At=0,Ct="meok",ht=-1,G=ar[0].id,Tt="",ct=null,yt="go",gt=-1,Ot={id:Fn[0].id,size:0,more:!1},xt={go:"bowl",prop:"pinwheel",bob:"acorn",hat:"beanie",cat:"cheese"},B=-1,P=0,nt=()=>{let j=at("div","tabs"),rt=Fn.filter(St=>n.log[St.id]).length,ut=ar.filter(St=>n.sights[St.id]).length;for(let[St,zt,Ht,Pt]of[["fish","물고기",rt,Fn.length],["koi","코이",Object.keys(n.koi.kinds).length,Bl.length],["lord","주인",wr.filter(R=>n.lord[R.id].n).length,wr.length],["sight","풍경",ut,ar.length]])j.append(L(lt===St?"on":"",()=>{lt=St,dt()},lt===St?`${zt} ${Ht}/${Pt}`:zt));return j};function dt(){if(lt!=="fish")return{koi:ot,lord:qt,sight:bt}[lt]();let j=We[Z],rt=n.log[Z],ut=j.hidden&&!rt,[St,zt]=ux(j,rt),Ht=at("div","pic"+(j.glow&&rt?" glow":"")+(ut?" secret":""),_e(dr(Z,"big",rt?null:ut?"#120d12":"#5b4d3d"),216,116)),Pt=at("div","page",Ht,at("h2","",rt?j.name:"???"));if(rt){let Q=at("p","best",at("span","","최고 ",at("b","",rt.best.toFixed(1)),"cm"));if(St&&Q.firstChild.append(Jr(St)),rt.min){let et=at("span","","최소 ",at("b","",rt.min.toFixed(1)),"cm");zt&&et.append(Jr(zt)),Q.append(et)}Pt.append(Q,at("p","count",`${rt.n}마리`))}else Pt.append(at("p","count",ut?"정체를 알 수 없어요":"아직 못 만났어요"));if(!ut){let Q=at("div","when"),et=(ft,Rt,kt="")=>{let Wt=Yi(ft);Wt.title=Rt,kt&&(Wt.className=kt),Q.append(Wt)};Il(j,"lake")&&et("lake","호숫가","spot"),Il(j,"valley")&&et("valley","산골 계곡","spot"),cx.forEach(([ft,Rt],kt)=>et(ft,Rt,(j.when[ft]<.5?"off":"")+(kt?"":" gap"))),hx.filter(([ft])=>(j.sky?.[ft]??1)>1.5).forEach(([ft,Rt],kt)=>et(ft,Rt,kt?"":"gap"));let st=at("div","deep"),tt=at("i");st.title="사는 곳 (왼쪽은 얕은 물가, 오른쪽은 깊은 가운데)",tt.style.left=`${j.depth[0]*100}%`,tt.style.right=`${(1-j.depth[1])*100}%`,st.append(tt),Pt.append(Q,st)}let R=at("div","grid scroll");for(let[Q,et]of Rp){R.append(at("h3","",Q,at("small","",`${Tp(n,et)} / ${et.length}`)));for(let st of et){let tt=n.log[st.id],[ft,Rt]=ux(st,tt),kt=L((tt?"":st.hidden?"none secret":"none")+(st.id===Z?" sel":""),()=>{Z=st.id,dt()},_e(dr(st.id,"small",tt?null:st.hidden?"#120d12":"#5b4d3d"),60,42));ft&&kt.append(Jr(ft)),Rt&&kt.append(Jr(Rt,"low")),kt.setAttribute("aria-label",tt?st.name:"아직 못 잡은 물고기"),R.append(kt)}}I(M.book,Pt,at("div","side",nt(),R),W("도감"))}function bt(){let j=il[G],rt=n.sights[j.id],ut=rt&&aa(j.id),St=rt&&new Date(rt.t),zt=at("div","pic note"+(rt?"":" blank"),ut?pd(ut,216,118):at("b","",rt?j.name:"?")),Ht=at("div","page",zt,at("h2","",rt?j.name:"???"));rt?Ht.append(at("p","count",`${St.getMonth()+1}월 ${St.getDate()}일, ${os[rt.p]?.name||"호숫가"}의 ${F3[rt.h]||"낮"}`),at("p","count",`${rt.n}번 봤어요`),...j.by?[Object.assign(at("a","by",j.by[0]),{href:j.by[1],target:"_blank",rel:"noopener"})]:[]):Ht.append(at("p","count",j.hint),at("p","count",j.at.length>1?"호숫가와 산골 계곡":os[j.at[0]].name));let Pt=at("div","grid scroll");for(let R of ar){let Q=n.sights[R.id],et=Q&&aa(R.id),st=L((Q?"shot":"none")+(R.id===j.id?" sel":""),()=>{G=R.id,dt()},et?pd(et,66,50,!0):at("b","",Q?R.name:"?"));st.setAttribute("aria-label",Q?R.name:"아직 못 본 풍경"),Pt.append(st)}I(M.book,Ht,at("div","side",nt(),Pt),W("도감"))}let J=j=>{let rt=at("span","stars");for(let ut=0;ut<j;ut++)rt.append(at("i"));return rt.title=`드문 정도 ${j}`,rt};function ot(){let j=fi[wt],rt=n.koi.kinds,ut=rt[j.id],St=()=>j.from?at("div","mix",...j.from.flatMap((R,Q)=>[Q?at("b","","+"):"",rt[R]?_e(di(rt[R].g,"tank"),92,44):at("b","ask","?")])):at("b","ask","?"),zt=at("div","pic"+(ut&&j.star>3?" glow gold":""),ut?_e(di(ut.g,"big"),216,116):St()),Ht=at("div","page",zt,at("h2","",ut?j.name:"???",J(j.star)));ut&&Ht.append(at("p","count",j.note)),Ht.append(at("p","count",op(n.koi,j))),ut&&Ht.append(at("p","count",`${ut.n}마리 만났어요`));let Pt=at("div","grid scroll");for(let R of Bl){let Q=n.koi.kinds[R.id],et=L((Q?"":"none")+(R.id===j.id?" sel":""),()=>{wt=R.id,dt()},Q?_e(di(Q.g,"small"),60,42):at("b","","?"));et.setAttribute("aria-label",Q?R.name:"아직 못 본 무늬"),Pt.append(et)}I(M.book,Ht,at("div","side",nt(),Pt),W("도감"))}let mt=6,vt=j=>{let rt=at("i");rt.style.width=`${j}%`;let ut=at("div","power",rt);return ut.setAttribute("role","img"),ut.setAttribute("aria-label",`남은 기운 ${Math.ceil(j)}`),ut};function qt(){let j=lo[Ct],rt=n.lord[j.id],ut=rt.found>=Je,St=at("div","page");if(ht===mt&&rt.n)St.append(at("div","pic photo",_e(fd(j,rt),216,116)),at("h2","",`${j.name} 어탁`),at("p","count",`최고 ${rt.best.toFixed(1)}cm · ${rt.n}번 만났어요`),L("act",()=>u(j.id),"솟구치던 순간 보기"));else if(ht>=0&&ht<Je){let R=ht<rt.found;St.append(at("div","pic trace",R?_e(oa(j.id,ht),90,90):at("b","ask","?")),at("h2","",R?j.traces[ht][0]:"???"),at("p","count",R?j.traces[ht][1]:"아직 떠오르지 않았어요"))}else St.append(at("div","pic lord",_e(Ih(j.id,rt.found),216,116)),at("h2","",ut?j.name:"???"),at("p","count",j.title)),ut?St.append(at("p","count",j.note),vt(rt.hp),at("p","count",rt.hp<=ys?"거의 지쳤어요. 곁에 있으면 올라와요":rt.hp<100?`남은 기운 ${Math.ceil(rt.hp)} · 뺀 만큼은 그대로예요`:"찌를 물면 힘겨루기가 시작돼요")):St.append(at("p","count",rt.found?`흔적 ${rt.found}/${Je} · 모을수록 정체가 드러나요`:"가끔 커다란 그림자가 지나가요"));let zt=at("div","grid scroll lords"),Ht=(R,Q)=>()=>{Ct=R,ht=Q,dt()},Pt=(R,Q)=>R===Ct&&Q===ht?" sel":"";for(let R of wr){let Q=n.lord[R.id],et=L("wide"+Pt(R.id,-1),Ht(R.id,-1),_e(Ih(R.id,Q.found,"small"),58,40),Q.found>=Je?vt(Q.hp):at("span","pips",...Array.from({length:Je},(tt,ft)=>at("i",ft<Q.found?"on":"")))),st=L((Q.n?"shot":"none")+Pt(R.id,mt),Ht(R.id,Q.n?mt:-1),Q.n?_e($1(R.id),62,44):at("b","","?"));et.setAttribute("aria-label",R.title),st.setAttribute("aria-label",Q.n?`${R.name} 어탁`:"아직 없는 어탁"),zt.append(at("h3","",R.title,at("small","",Q.n?`${Q.n}번 만남`:`${Q.found}/${Je}`)),et,st);for(let tt=0;tt<Je;tt++){let ft=tt<Q.found,Rt=L((ft?"":"none")+Pt(R.id,tt),Ht(R.id,tt),ft?_e(oa(R.id,tt),45,45):at("b","","?"));Rt.setAttribute("aria-label",ft?R.traces[tt][0]:"아직 못 찾은 흔적"),zt.append(Rt)}}I(M.book,St,at("div","side",nt(),zt),W("도감"))}function Et(){let j=at("div","grid scroll"),rt=n.view||n.place;for(let[ut,St]of[["lake",os.lake.name],["valley",os.valley.name],...Object.entries(mn).map(([zt,Ht])=>[zt,Ht.name])]){if(ut!=="lake"&&!n.own[ut])continue;let zt=L(ut===rt?"sel":"",()=>{Le.open(null),a(ut)},at("div","box",_e(B3(ut,126,88),126,88)),at("p","",St));zt.setAttribute("aria-current",ut===rt),j.append(zt)}M.trip.style.setProperty("--n",Math.min(3,j.children.length)),I(M.trip,j,W("장소 고르기"))}let Ut=[["보통",.55],["은왕관",.94],["금왕관",.995],["꼬마",.01]];function Yt(){let j=We[Ot.id],rt=Ut[Ot.size][1],ut=j.size[0]+(j.size[1]-j.size[0])*rt,St=(Q,et)=>L("act",()=>{c("fish",{id:j.id,cm:ut,k:rt,how:et}),p.tick(),Yt()},Q),zt=at("div","tabs");Ut.forEach(([Q],et)=>zt.append(L(et===Ot.size?"on":"",()=>{Ot.size=et,Yt()},Q)));let Ht=at("div","page",at("div","pic",_e(dr(j.id,"big"),216,116)),at("h2","",j.name),at("p","count",`${ut.toFixed(1)}cm · 도감에 ${n.log[j.id]?.n||0}마리`),zt,at("div","acts",St("도감에 넣기","log"),St("물에 풀기","water"))),Pt=at("div","tabs",L(Ot.more?"":"on",()=>{Ot.more=!1,Yt()},"물고기"),L(Ot.more?"on":"",()=>{Ot.more=!0,Yt()},"코인과 풍경")),R=at("div",Ot.more?"more scroll":"grid scroll");if(Ot.more){let Q=(et,st)=>{let tt=at("div","chips");for(let[ft,Rt,kt]of st)tt.append(L("",()=>{c(Rt,kt),p.tick(),ct==="dev"&&Yt()},ft));R.append(at("h3","",et),tt)};for(let et of x())R.append(at("p","count",et));Q(`코인 (지금 ${n.coins})`,[["+10","coins",10],["+100","coins",100],["+1000","coins",1e3],["0으로","coins",-1]]),Q("연못",[["야생 넷","wild",""],["섞인 알","egg",""],["금빛 알","egg","gold"],["은빛 알","egg","silver"],["용비늘 알","egg","dragon"],["1시간 보내기","pond",3600]]),Q("물의 주인",[["그림자","lord","pass"],["흔적 하나","lord","trace"],["흔적 모두","lord","all"],["부르기","lord","call"],["지친 채 부르기","lord","tired"],["처음으로","lord","reset"]]),Q("볼거리 부르기",ar.map(et=>[et.name,"sight",et.id])),Q("시간",cx.map(([et,st])=>[st,"hour",et])),Q("날씨",hx.map(([et,st])=>[st,"sky",et])),Q("달",[["초승달","moon",0],["반달","moon",2],["보름달","moon",4],["그믐달","moon",7]]),Q(`바구니 (${n.basket.length} / ${fr.room})`,[["1시간 비운 셈","away",3600],["4시간 비운 셈","away",14400]])}else for(let Q of Fn){let et=L(Q.id===Ot.id?"sel":"",()=>{Ot.id=Q.id,Yt()},_e(dr(Q.id,"small"),60,42));et.setAttribute("aria-label",Q.name),R.append(et)}I(M.dev,Ht,at("div","side",Pt,R),W("개발자 모드"))}_.append(Yi("tools")),_.addEventListener("click",()=>{_.blur(),Le.open("dev")});let $t=[];function Ft(j){let rt=ex(n),ut=at("div","catch scroll");for(let Ht of rt.list){let Pt=at("div",Ht.isNew?"new":"",_e(dr(Ht.sp.id,"small"),60,42),at("p","",Ht.sp.name,Ht.n>1?at("small","",` ×${Ht.n}`):""));Ht.crown&&Pt.append(Jr(Ht.crown)),ut.append(Pt)}for(let[Ht,Pt]of $t)ut.prepend(at("div","new",_e(oa(Ht,Pt),45,45),at("p","",lo[Ht].traces[Pt][0])));let St=ao(n.koi),zt=[`${rt.total}마리`];$t.length&&zt.push(`주인의 흔적 ${$t.length}`),St&&zt.push(`깨어날 알 ${St}`),rt.fresh&&zt.push(`처음 잡은 종 ${rt.fresh}`),rt.crowns&&zt.push(`왕관 ${rt.crowns}`),rt.total>=fr.room&&zt.push("가득 찼어요"),k.replaceChildren(at("h2","",j?`${ox(j)} 만이에요`:"바구니"),at("p","count",...zt.flatMap((Ht,Pt)=>[Pt?" · ":"",at("span","fact",Ht)])),ut,L("act buy",()=>{Le.haul(null),l()},Y(`+${rt.coins}`),"바구니 비우기"))}S.addEventListener("click",()=>{S.blur(),Le.haul(k.hidden?0:null)});function ye(){let j=Jl[xt[yt]],rt=Zl(n,j),ut=Mu(n,j),St=wu(n,j),zt=L("act"+(rt?St?" off":"":ut?" off":" buy"),()=>{if(rt){if(mn[j.id])return n.home=j.id,Le.open("home");if(j.id==="valley")return Le.open(null),a(n.place==="valley"&&!n.view?"lake":"valley");if(St&&j.tab!=="prop"&&j.id!=="scarf")return;bu(n,j),p.tick(),o(j)}else{if(!Ep(n,j))return p.no();if(p.coin(!0),o(j),j.id==="valley"||mn[j.id]){ye();return}}ye()});rt?zt.append(mn[j.id]?"보러 가기":j.id==="valley"?n.place==="valley"&&!n.view?"호숫가로 돌아가기":"떠나기":j.tab==="prop"||j.id==="scarf"?St?"치우기":j.tab==="prop"?"놓기":"두르기":St?"쓰는 중":j.tab==="cat"?"데려오기":"쓰기"):zt.append(Y(j.price),"사기");let Ht=rt||!ut?j.note:ut==="need"?`${Jl[j.need].name}이 먼저 있어야 해요`:`코인이 ${j.price-n.coins}개 모자라요`,Pt=at("div","page",at("div",j.tab==="go"||j.tab==="cat"?"pic photo":"pic",_e(ax(j,!0,n.use.cat),216,118)),at("h2","",j.name),at("p","count",Ht),zt),R=at("div","tabs");for(let[et,st]of Mp)R.append(L(et===yt?"on":"",()=>{yt=et,ye()},st));let Q=at("div","grid scroll");for(let et of vu.filter(st=>st.tab===yt)){let st=Zl(n,et),tt=L((et.id===j.id?"sel":"")+(st?" got":""),()=>{xt[yt]=et.id,ye()},at("div","box",_e(ax(et,!1,n.use.cat),et.tab==="cat"?46:64,52)),at("p","",st?wu(n,et)?yt==="prop"?"놓았어요":"쓰는 중":"있어요":Y(et.price)));tt.setAttribute("aria-label",et.name),Q.append(tt)}I(M.shop,Pt,at("div","side",R,Q),at("div","wallet",Y(n.coins)),W("상점"))}let ae=document.createElement("canvas"),Ie=Kl(ae),it=at("p","name"),Nt=at("div","view",ae,it),pt=at("div","shelf");ae.addEventListener("pointerdown",j=>{let rt=ae.getBoundingClientRect(),ut=Ie.tap((j.clientX-rt.left)/rt.width*gu,(j.clientY-rt.top)/rt.height*xu);ut==="egg"?h():ut==="food"?p.plop(.3):ut&&p.tick()}),it.addEventListener("click",()=>Le.dex(Ie.named));let Mt=()=>{Ie.set(...Hl(n,n.home)),Ie.choose(n.home==="yard"&&At?"k"+At:null)};function Dt(){let j=n.home,rt=mn[j],ut=n.fish[j],St=at("div","bar"),zt=n.koi,Ht=j==="bowl"?[]:zn(zt,j),Pt=j==="yard"?_a:rt.seats,R=j==="yard"&&X;for(let ft in mn)n.own[ft]&&St.append(L(ft===j&&!R?"on":"",()=>{n.home=ft,At=0,X=!1,o(),Mt(),Dt()},mn[ft].name));if(j==="yard"){let ft=L("store"+(R?" on":""),()=>{X=!X,At=0,p.tick(),Mt(),Dt()},"보관함",at("small","",String(zn(zt,"box").length)));ft.setAttribute("aria-pressed",R),St.append(ft)}if(St.append(L("dex",()=>Le.dex(),"도감")),M.home.classList.toggle("storing",R),n.view!==j&&!R&&St.append(L("big",()=>{Le.open(null),a(j)},"크게 보기")),St.append(at("span","seats",`${(j==="yard"?0:ut.length)+Ht.length} / ${Pt}`)),R){St.lastChild.remove();let ft=At&&["box","lake"].includes(xs(zt,At)?.at);pt.replaceChildren(ft?ei():at("p","empty",zn(zt,"box").length?"고르면 연못으로 꺼낼 수 있어요":"연못이 가득 차면 새 식구는 여기로 와요"));let Rt=M.home.querySelector(".boxes")?.scrollTop||0,kt=De();M.home.replaceChildren(St,kt,pt,W("물고기 집")),kt.scrollTop=Rt;return}if(j==="yard")return zt.pair.length===1&&(St.lastChild.textContent="한 마리 더 골라요",St.lastChild.classList.add("full")),pt.replaceChildren(At&&xs(zt,At)?.at==="yard"?ei():wn(Ht)),M.home.replaceChildren(St,Nt,pt,W("물고기 집"));let Q=Fn.filter(ft=>n.log[ft.id]&&Ea(j,ft)),et=pt.querySelector(".scroll"),st=et?[et.scrollLeft,et.scrollTop]:[0,0],tt=at("div","row scroll");for(let ft of Ht){let Rt=L("on",()=>{if(!cu(n,ft.i,ms(n,"yard")?"yard":"box"))return p.no();p.plop(.25),o(),Mt(),Dt()},_e(di(ft.g,"small"),60,42));Rt.title=Zi(ft.g),Rt.setAttribute("aria-label",`${Zi(ft.g)} 연못으로 보내기`),tt.append(Rt)}for(let ft of Q){let Rt=ut.includes(ft.id),kt=L(Rt?"on":"",()=>{if(Sp(n,j,ft.id))p.plop(Rt?.25:.5),o(),Mt();else{p.no(),St.lastChild.classList.add("full"),setTimeout(()=>St.lastChild.classList.remove("full"),500);return}Dt()},_e(dr(ft.id,"small"),60,42));kt.title=ft.name,kt.setAttribute("aria-label",`${ft.name} ${Rt?"빼기":"넣기"}`),kt.setAttribute("aria-pressed",Rt),tt.append(kt)}Q.length||tt.append(at("p","empty",`${rt.max}cm보다 작은 물고기를 잡으면 데려올 수 있어요`)),pt.replaceChildren(tt),[tt.scrollLeft,tt.scrollTop]=st,tt.addEventListener("wheel",ft=>{tt.scrollWidth>tt.clientWidth&&Math.abs(ft.deltaY)>Math.abs(ft.deltaX)&&(tt.scrollLeft+=ft.deltaY,ft.preventDefault())},{passive:!1}),M.home.replaceChildren(St,Nt,pt,W("물고기 집"))}let Lt=null;function ce(){let j=hu(n.koi),rt=j===null?-1:Math.round(j*19);if(!Lt||rt===Lt.v)return;Lt.v=rt;let ut=Lt.c.getContext("2d");ut.clearRect(0,0,19,19),ut.globalAlpha=.24,ut.drawImage(Fe(!1),0,0),ut.globalAlpha=1,rt>0&&ut.drawImage(Fe(!1),0,19-rt,19,rt,0,19-rt,19,rt)}function Fe(j){let rt=document.createElement("canvas"),ut=rt.getContext("2d"),St=j?["#fff2c8","#ffd68c","#ffb75a","#f4913a","#cf6426","#8f3d1c"]:["#f4e3bf","#e8c48a","#d9a566","#c2854a","#9c6236","#6c4027"];rt.width=rt.height=19;for(let zt=0;zt<19;zt++)for(let Ht=0;Ht<19;Ht++){let Pt=Ht-9,R=zt-9,Q=Math.hypot(Pt,R);if(Q>9.2)continue;let et=(-Pt*.55-R*.8)/9+.25*(Q/9)**2*(Pt+R>6?1.6:0);ut.fillStyle=Q>8.3?St[5]:et>.62?St[0]:et>.34?St[1]:et>-.06?St[2]:et>-.5?St[3]:St[4],ut.fillRect(Ht,zt,1,1)}ut.fillStyle=j?"#7a2f22":"#7b5238";for(let zt=0;zt<26;zt++){let Ht=.5+zt*.16,Pt=zt<6?3:zt<16?2:1;ut.fillRect(Math.round(9.4+Math.cos(Ht)*4.4)-(Pt>>1),Math.round(9.8+Math.sin(Ht)*4)-(Pt>>1),Pt,Pt)}return ut.fillStyle="#1c1216",ut.fillRect(12,11,2,2),ut.fillStyle="#ffffff",ut.fillRect(13,11,1,1),ut.fillRect(5,4,3,1),ut.fillRect(4,5,2,2),rt}function wn(j){let rt=n.koi,ut=at("div","row scroll koi"),St=pt.querySelector(".scroll"),zt=St?[St.scrollLeft,St.scrollTop]:[0,0],Ht=rt.pair;for(let Pt of rt.eggs){let R=Pt.r<=rt.t,Q=L("egg"+(R?" ripe":""),()=>R&&h(),_e(Fe(R),26,26));Q.disabled=!R,Q.setAttribute("aria-label",R?"알 깨우기":"아직 자고 있는 알"),Q.title=R?"깨어나려고 해요":"아직 자고 있어요",ut.append(Q)}if(Lt=null,hu(rt)!==null){Lt={c:Fe(!1),v:-1};let Pt=at("div","egg none",_e(Lt.c,26,26));Pt.title="다음 알이 여물고 있어요",ut.append(Pt),ce()}for(let Pt of j){let R=L(Ht.includes(Pt.i)?"on":"",()=>{At=Pt.i,Mt(),Dt(),p.tick()},_e(di(Pt.g,"small"),60,42));Ht.includes(Pt.i)&&R.append(at("span","heart","♥")),vr(rt,Pt)||R.classList.add("young"),R.setAttribute("aria-label",`${Zi(Pt.g)} ${gs(rt,Pt).toFixed(0)}cm`),ut.append(R)}return[ut.scrollLeft,ut.scrollTop]=zt,ut.addEventListener("wheel",Pt=>{ut.scrollWidth>ut.clientWidth&&Math.abs(Pt.deltaY)>Math.abs(Pt.deltaX)&&(ut.scrollLeft+=Pt.deltaY,Pt.preventDefault())},{passive:!1}),ut}function De(){let j=n.koi,rt=at("div","grid scroll boxes"),ut=Pt=>zn(j,Pt).sort((R,Q)=>au(Q)-au(R)||Q.i-R.i),St=ut("box"),zt=ut("lake"),Ht=Pt=>{let R=L((Pt.i===At?"sel":"")+(vr(j,Pt)?"":" young"),()=>{At=Pt.i,p.tick(),Dt()},_e(di(Pt.g,"small"),60,42));return R.title=Zi(Pt.g),R.setAttribute("aria-label",`${Zi(Pt.g)} ${gs(j,Pt).toFixed(0)}cm`),R};return rt.append(at("h3","","보관함",at("small","",`${St.length} / ${Fl}`)),...St.length?St.map(Ht):[at("p","empty","아직 비어 있어요")]),zt.length&&rt.append(at("h3","","호수에 놓아준 아이들",at("small","",`${zt.length}마리`)),...zt.map(Ht)),rt}function ei(){let j=n.koi,rt=xs(j,At),ut=fi[Mn(rt.g)],St=vr(j,rt),zt=j.pair.includes(rt.i),Ht=R=>{if(!cu(n,rt.i,R))return p.no();At=0,p.plop(.6),o(),Mt(),Dt()},Pt=at("div","acts");if(rt.at!=="yard"){let R=ms(n,"yard");Pt.append(L("act"+(R?"":" off"),()=>Ht("yard"),R?rt.at==="lake"?"연못으로 데려오기":"연못으로 꺼내기":"연못이 가득 찼어요"))}else St&&Pt.append(L("act"+(zt?" off":""),()=>{sp(j,rt.i),At=0,p.tick(),o(),Mt(),Dt()},zt?"짝 풀기":"짝 지어 주기"));return rt.at!=="box"&&Pt.append(L("act",()=>Ht("box"),"보관함에 넣기")),rt.at!=="lake"&&Pt.append(L("act",()=>Ht("lake"),"호수에 놓아주기")),ms(n,"tank")&&Pt.append(L("act",()=>Ht("tank"),"수족관으로")),at("div","koi-one",L("back",()=>{At=0,Mt(),Dt()},"‹"),at("div","pic",_e(di(rt.g,"tank"),92,44)),at("div","say",at("p","",at("b","",Zi(rt.g)),ut?J(ut.star):"",at("span","len",`${gs(j,rt).toFixed(1)}cm`)),at("p","",lp(j,rt))),Pt)}let dn=d("born"),hs=d("boss"),_l={},Di=0,eo=j=>{if(Cn.ready)return!1;let rt=++Di;return Cn.when(()=>{rt===Di&&j()}),!0},no=0;function El(j){let rt=fi[Mn(j.koi.g)],ut=at("div","shell",_e(Fe(!0),26,26)),St=()=>{let zt=[at("div","pic"+(rt.star>3?" glow gold":""),_e(di(j.koi.g,"big"),216,116)),at("h2","",rt.name,J(rt.star)),at("p","count",rt.note)];j.isNew&&zt.push(at("p","gain",Y(`+${j.coins}`))),j.koi.at==="box"&&zt.push(at("p","count","연못이 가득 차서 보관함에 넣었어요")),dn.replaceChildren(at("div","paper"+(rt.star>3?" rare":""),...zt,j.isNew?at("span",rt.star>3?"tag gold":"tag","새 무늬!"):"")),p.caught(Math.min(4,rt.star)),j.isNew&&p.coin(),no=performance.now()};wt=rt.id,dn.replaceChildren(ut),dn.hidden=!1,no=1/0,p.nibble(),setTimeout(()=>p.nibble(),420),setTimeout(()=>{dn.hidden||St()},1150)}dn.addEventListener("click",()=>{performance.now()-no>350&&(dn.hidden=!0,ct==="home"&&(Mt(),Dt()))});for(let j of[w,E,_,S,k,dn,...Object.values(M)])for(let rt of["pointerdown","pointerup"])j.addEventListener(rt,ut=>ut.stopPropagation());let Le={get now(){return ct},get bookOpen(){return!!ct},open(j){if(j&&!Cn.ready)return Cn.when(()=>Le.open(j));let rt=!j||j===ct,ut=rt?ct==="book"?V:null:j;V=ut==="book"&&ct==="home"?"home":null,ct=ut,ct==="home"&&!n.own[n.home]&&(ct="shop");for(let St in M)M[St].hidden=St!==ct;ct==="book"&&dt(),ct==="shop"&&ye(),ct==="home"&&(rt||(At=0,X=!1),Mt(),Dt()),ct==="trip"&&Et(),ct==="dev"&&Yt(),ct&&Le.haul(null),r(ct)},dex(j=null){let rt=ct==="home"?n.home:ct?"":n.view;if(j?.sp.koi){lt="koi";let ut=Mn(j.sp.genes);fi[ut]&&(wt=ut)}else j?(lt="fish",Z=j.id):rt&&(lt=rt==="yard"?"koi":"fish");ct!=="book"?Le.open("book"):dt()},close(){V=null,ct&&Le.open(null)},toggleBook(j=ct!=="book"){j!==(ct==="book")&&Le.open("book")},animate(j,rt){let ut=Ie.render(j,rt);Lt&&n.home==="yard"&&ce(),it.hidden=!ut,ut&&(it.textContent=`${ut.name} ${ut.cm.toFixed(1)}cm`,it.style.left=`${Math.min(88,Math.max(12,ut.x/gu*100))}%`,it.style.top=`${Math.max(9,ut.y/xu*100)}%`)},haul(j,rt=[]){if(j!==null&&!Cn.ready)return Cn.when(()=>Le.haul(j,rt));$t=rt,k.hidden=j===null||!n.basket.length,k.hidden||Ft(j)},get haulOpen(){return!k.hidden},born:El,get bornOpen(){return!dn.hidden},closeBorn(){dn.hidden=!0,ct==="home"&&(Mt(),Dt())},pondChanged(){ct==="home"&&n.home==="yard"&&(Mt(),Dt())},toast(j){if(!Cn.ready)return Cn.when(()=>Le.toast(j));let{fish:rt=null,photo:ut=null,koi:St=null,egg:zt=!1,trace:Ht=null,lord:Pt="",clear:R=!1,title:Q,sub:et,coins:st=0,tag:tt="",crown:ft="",hot:Rt=!1,mark:kt=""}=j;kt&&b.querySelector(".brief")?.remove();let Wt=at("div",Rt?"toast hot":kt?"toast brief":"toast",at("div","pic",kt?_e(Yi(kt),22,22):Ht?_e(oa(...Ht),34,34):Pt?_e(Ih(Pt,R?Je:0,"small"),58,40):zt?_e(Fe(!0),26,26):St?_e(di(St,"small"),60,42):rt?_e(dr(rt,"small"),60,42):ut?pd(ut,60,40,!0):""),at("div","",at("b","",Q,ft?Jr(ft):""),at("span","",et||"",tt?at("i","",tt):"")));for(st&&Wt.append(Y(`+${st}`)),Wt.addEventListener("animationend",()=>Wt.remove()),b.append(Wt);b.children.length>3;)b.firstChild.remove();g(Wt.querySelector(".pic canvas"),Q,[et,tt].filter(Boolean).join("  "))},hud(j,rt,ut,{music:St,sound:zt},Ht=!1,{word:Pt="",about:R="",floating:Q=!1}={}){(O.hidden===!!Pt||H.textContent!==Pt)&&(O.hidden=!Pt,H.textContent=Pt,O.title=R,O.setAttribute("aria-label",R)),O.classList.toggle("on",Q),z(K,Ji(j)),z(N,rt),z(A,St?"music":"nomusic"),z(U,zt?"sound":"mute"),A.setAttribute("aria-pressed",!!St),U.setAttribute("aria-pressed",!!zt),T.classList.toggle("on",ut),T.setAttribute("aria-pressed",ut),q.hidden=!n.own.bowl;let et=ao(n.koi);if(et!==P&&(P=et,q.querySelector(".dot")?.remove(),et&&q.append(at("span","dot",String(et)))),F.hidden=!n.own.valley&&!n.own.bowl,N.hidden=T.hidden=Ht,n.basket.length!==gt&&(gt=n.basket.length,S.hidden=!gt,S.replaceChildren(Yi("basket"),String(gt)),S.setAttribute("aria-label",`바구니에 ${gt}마리`)),n.coins!==B){let st=B>=0&&n.coins>B;B=n.coins,E.replaceChildren(Y(B)),E.setAttribute("aria-label",`코인 ${B}개`),st&&(E.classList.remove("pop"),E.offsetWidth,E.classList.add("pop"))}},hint(j){j!==Tt&&(Tt=j,j&&(v.textContent=j),v.classList.toggle("on",!!j))},card(j,rt,ut){if(eo(()=>Le.card(j,rt,ut)))return;let St=at("p","cm",rt.toFixed(1),at("small",""," cm"));if(ut.crown){let Ht=Jr(ut.crown);Ht.style.width=`calc(var(--s) * ${Ht.width*2})`,Ht.style.height=`calc(var(--s) * ${Ht.height*2})`,St.prepend(Ht)}y.replaceChildren(at("div",(j.glow?"pic glow":"pic")+(j.koi?" gold":""),_e(j.koi?di(j.genes,"big"):dr(j.id,"big"),216,116)),at("h2","",j.name),St,at("p","gain",Y(`+${ut.coins}`))),ut.line&&y.append(at("p","count",ut.line));let zt=ut.tag||(ut.isNew?j.hidden?"히든!":"처음!":ut.crown?`${fx[ut.crown]}!`:ut.isBest?"최고!":"");zt&&y.append(at("span",ut.crown==="gold"&&!ut.isNew?"tag gold":"tag",zt)),y.hidden=!1,j.koi?fi[Mn(j.genes)]&&(wt=Mn(j.genes)):Z=j.id},closeCard(){Di++,y.hidden=!0},boss(j){if(!j){hs.hidden=!0;return}hs.hidden&&(hs.replaceChildren(at("p","",at("span","",j.title),j.name),at("div","power",at("s"),at("i"))),hs.hidden=!1),hs.querySelector("s").style.width=`${j.from}%`,hs.querySelector("i").style.width=`${j.hp}%`},trophy(j,rt,ut){eo(()=>Le.trophy(j,rt,ut))||(y.replaceChildren(at("div","pic print",_e(fd(j,{best:ut.cm,day:Date.now()}),216,116)),at("h2","",j.name),at("p","cm",ut.cm.toFixed(1),at("small",""," cm")),at("p","gain",Y(`+${ut.coins}`)),...ut.lines.map(St=>at("p","count",St)),at("span","tag gold",ut.first?`${j.title}!`:ut.isBest?"최고!":"다시 만났어요")),y.hidden=!1,lt="lord",Ct=j.id,ht=mt)},trace:(j,rt)=>Cn.ready?_l[j+rt]||=oa(j,rt):null};return Le}var px=n=>440*Math.pow(2,(n-69)/12);function Pi(n,t,{type:e="sine",curve:i,dur:s,gain:r=.1,attack:o=.02,release:a,dest:l,vibrato:c}){let h=n.ctx,u=h.createOscillator();u.type=e;let[f,...m]=i;u.frequency.setValueAtTime(f[0],t);for(let[x,p]of m)u.frequency.linearRampToValueAtTime(x,t+p);if(c){let x=h.createOscillator();x.frequency.value=c[0];let p=h.createGain();p.gain.value=c[1],x.connect(p),p.connect(u.frequency),x.start(t),x.stop(t+s+.1)}let g=h.createGain();g.gain.setValueAtTime(1e-4,t),g.gain.exponentialRampToValueAtTime(r,t+o),g.gain.setValueAtTime(r,t+Math.max(o,s-(a??s*.3))),g.gain.exponentialRampToValueAtTime(1e-4,t+s),u.connect(g),g.connect(l||n.master),u.start(t),u.stop(t+s+.05)}var mx={bell(n,t,e){let i=1250*(e.pitch??1);for(let s of[0,.3])for(let[r,o]of[[1,.16],[2.76,.06],[5.4,.025],[.5,.05]]){let a=n.ctx.createOscillator(),l=n.ctx.createGain();a.frequency.value=i*r,l.gain.setValueAtTime(1e-4,t+s),l.gain.exponentialRampToValueAtTime(o*(e.gain??1),t+s+.004),l.gain.exponentialRampToValueAtTime(1e-4,t+s+1.3),a.connect(l),l.connect(n.master),a.start(t+s),a.stop(t+s+1.4)}},horn(n,t,e){let i=e.pitch??1,s=e.dur??2.2,r=n.ctx.createBiquadFilter();r.type="lowpass",r.frequency.value=650;let o=n.ctx.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(.13*(e.gain??1),t+.14),o.gain.setValueAtTime(.13*(e.gain??1),t+s),o.gain.exponentialRampToValueAtTime(1e-4,t+s+.6),r.connect(o),o.connect(n._echo(.42,.3,.35));for(let a of[110,138.6,165]){let l=n.ctx.createOscillator();l.type="sawtooth",l.frequency.value=a*i,l.connect(r),l.start(t),l.stop(t+s+.7)}},loon(n,t){let e=n._echo(.38,.42,.5);Pi(n,t,{curve:[[600,0],[980,.45],[930,1.1],[1180,1.6],[1120,2.2],[720,2.9]],dur:3,gain:.1,attack:.15,release:.5,vibrato:[5.5,14],dest:e})},boom(n,t,e){let i=e.power??1;Pi(n,t,{curve:[[72,0],[30,.6]],dur:.9,gain:.9*i,attack:.005,release:.85}),n._burst(t,1.6,{buf:n.brown,type:"lowpass",freq:520,gain:.7*i});for(let s=0;s<36;s++)n._burst(t+.5+Math.random()*1.3,.012,{freq:3200+Math.random()*3e3,q:1,gain:(.04+Math.random()*.12)*i})},whoosh(n,t,e){let i=e.dur??2.6,s=n.ctx,r=s.createBufferSource();r.buffer=n.pink;let o=s.createBiquadFilter();o.type="bandpass",o.Q.value=1.2,o.frequency.setValueAtTime(260,t),o.frequency.linearRampToValueAtTime(950,t+i*.5),o.frequency.linearRampToValueAtTime(300,t+i);let a=s.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(.4*(e.gain??1),t+i*.5),a.gain.exponentialRampToValueAtTime(1e-4,t+i),r.connect(o),o.connect(a),a.connect(n.master),r.start(t,Math.random()),r.stop(t+i+.05)},typing(n,t){let e=0,i=6+Math.floor(Math.random()*9);for(let s=0;s<i;s++)n._burst(t+e,.012,{type:"highpass",freq:1800,gain:.07+Math.random()*.05}),e+=.06+Math.random()*.12},tick(n,t){n._burst(t,.006,{freq:3200,q:4,gain:.12})},eagle(n,t){let e=n._echo(.5,.33,.4);Pi(n,t,{type:"triangle",curve:[[2900,0],[2500,.15],[3100,.4],[2e3,1.1]],dur:1.2,gain:.05,attack:.04,release:.4,vibrato:[9,60],dest:e})},coyote(n,t){let e=n._echo(.55,.35,.45);Pi(n,t,{curve:[[420,0],[880,1],[760,2.4]],dur:2.5,gain:.07,attack:.2,release:.6,vibrato:[6,18],dest:e}),Pi(n,t+.7,{curve:[[560,0],[1050,.9],[900,2]],dur:2.1,gain:.05,attack:.2,release:.5,vibrato:[7,22],dest:e});for(let i=0;i<3;i++)Pi(n,t+2.5+i*.18,{curve:[[900,0],[1300,.1]],dur:.13,gain:.05,attack:.01,release:.06,dest:e})},gull(n,t){let e=2+Math.floor(Math.random()*2);for(let i=0;i<e;i++){let s=t+i*.32;Pi(n,s,{type:"triangle",curve:[[1900,0],[1250,.22]],dur:.26,gain:.05,attack:.02,release:.12}),Pi(n,s,{curve:[[3800,0],[2500,.22]],dur:.24,gain:.015,attack:.02,release:.1})}},rumble(n,t,e){let i=e.dur??4,s=n.ctx,r=s.createBufferSource();r.buffer=n.brown;let o=s.createBiquadFilter();o.type="lowpass",o.frequency.value=150;let a=s.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(.8*(e.gain??1),t+i*.4),a.gain.exponentialRampToValueAtTime(1e-4,t+i),r.connect(o),o.connect(a),a.connect(n.master),r.start(t,Math.random()),r.stop(t+i+.05);for(let l=.2;l<i-.3;l+=.19)n._burst(t+l,.03,{freq:1100,q:3,gain:.04*Math.sin(l/i*Math.PI)*(e.gain??1)})},spark(n,t){for(let e=0;e<3;e++)n._burst(t+e*.04+Math.random()*.03,.02,{type:"highpass",freq:2600,gain:.12});Pi(n,t,{type:"square",curve:[[2800,0],[1900,.08]],dur:.09,gain:.015,attack:.002,release:.05})},owl(n,t){for(let[e,i]of[[0,330],[.6,320],[.85,325]])Pi(n,t+e,{curve:[[i,0],[i*.97,.3]],dur:.38,gain:.08,attack:.06,release:.2})},chord(n,t,e){let i=e.dur??3;for(let s of e.notes||[60,64,67]){let r=px(s);for(let[o,a,l]of[[1,1,-3],[1,.6,4],[2,.12,0]]){let c=n.ctx.createOscillator();c.type=o===2?"triangle":"sine",c.frequency.value=r*o,c.detune.value=l;let h=n.ctx.createGain(),u=(e.gain??.05)*a;h.gain.setValueAtTime(1e-4,t),h.gain.exponentialRampToValueAtTime(u,t+.02),h.gain.exponentialRampToValueAtTime(u*.45,t+.7),h.gain.exponentialRampToValueAtTime(1e-4,t+i),c.connect(h),h.connect(e.dest||n.master),c.start(t),c.stop(t+i+.05)}}Pi(n,t,{curve:[[px((e.notes||[48])[0]-12),0]],dur:i,gain:(e.gain??.05)*1.6,attack:.03,release:i*.5,dest:e.dest})}},Lh=class{constructor(){this.ctx=null,this.on=!1,this.volume=.6,this.mix={music:!0,nature:!0},this.scene={},this._acc=0,this.birdTimer=1,this.cricketTimer=.5,this.hornTimer=4}get stream(){return this.dest?this.dest.stream:null}now(){return this._clock??this.ctx.currentTime}beginOffline(t,e=48e3){let i=["ctx","master","music","dest","white","brown","pink","wind","rain","rainLow","water","waterSwell","birdBus","bugBus","loops","lofiBus","roofBus","dripTimer","on","_acc","birdTimer","cricketTimer","hornTimer","_clock","_offline"];this._live=Object.fromEntries(i.map(s=>[s,this[s]])),this.loops={},this.lofiBus=null,this.roofBus=null,this._acc=0,this._offline=!0,this._clock=0,this._build(new OfflineAudioContext(2,Math.ceil(t*e),e)),this.master.gain.setValueAtTime(this.mix.nature?this.volume:0,0),this.music.gain.setValueAtTime(this.mix.music?this.volume:0,0),this.on=!0}async endOffline(){let t=await this.ctx.startRendering();return Object.assign(this,this._live),this._live=null,t}async start(){this.ctx||this._build(),this.ctx.state!=="running"&&await this.ctx.resume(),this.on=!0,this._mix(.4)}stop(){this.ctx&&(this.on=!1,this._mix(.25))}setVolume(t){this.volume=t,this.ctx&&this.on&&this._mix(.1)}_mix(t){let e=this.on?this.volume:0,i=this.now();this.master.gain.setTargetAtTime(this.mix.nature?e:0,i,t),this.music.gain.setTargetAtTime(this.mix.music?e:0,i,t)}prepare(t){(this._ahead||={})[t]||=this._fill(t,new Float32Array(48e3*4))}_noise(t,e=4){let i=this.ctx,s=Math.floor(i.sampleRate*e),r=i.createBuffer(1,s,i.sampleRate),o=r.getChannelData(0),a=this._ahead?.[t];if(a)for(let l=0;l<s;l+=a.length)o.set(a.subarray(0,Math.min(a.length,s-l)),l);else this._fill(t,o);return r}_fill(t,e){let i=e.length,s=0,r=0,o=0,a=0;for(let l=0;l<i;l++){let c=Math.random()*2-1;t==="brown"?(s=(s+.02*c)/1.02,e[l]=s*3.5):t==="pink"?(r=.99765*r+c*.099046,o=.963*o+c*.2965164,a=.57*a+c*1.0526913,e[l]=(r+o+a+c*.1848)*.18):e[l]=c*.5}return e}_loop(t,e){let i=this.ctx,s=i.createBufferSource();s.buffer=t,s.loop=!0;let r=s,o=e.map(([l,c,h])=>{let u=i.createBiquadFilter();return u.type=l,u.frequency.value=c,u.Q.value=h,r.connect(u),r=u,u}),a=i.createGain();return a.gain.value=0,r.connect(a),a.connect(this.master),s.start(0,Math.random()*t.duration),{src:s,gain:a,filters:o}}_lfo(t,e,i){let s=this.ctx.createOscillator();s.frequency.value=t;let r=this.ctx.createGain();return r.gain.value=e,s.connect(r),r.connect(i),s.start(),s}_build(t){let e=this.ctx=t||new(window.AudioContext||window.webkitAudioContext);this.master=e.createGain(),this.master.gain.value=0;let i=e.createDynamicsCompressor();i.threshold.value=-16,i.ratio.value=3,this.master.connect(i),this.music=e.createGain(),this.music.gain.value=0,this.music.connect(i),i.connect(e.destination),this.dest=e.createMediaStreamDestination?e.createMediaStreamDestination():null,this.dest&&i.connect(this.dest),this.white=this._noise("white"),this.brown=this._noise("brown"),this.pink=this._noise("pink"),this.wind=this._loop(this.brown,[["bandpass",420,.7]]),this._lfo(.07,160,this.wind.filters[0].frequency),this.rain=this._loop(this.white,[["highpass",900,.5],["lowpass",7e3,.4]]),this.rainLow=this._loop(this.pink,[["lowpass",900,.4]]),this.water=this._loop(this.brown,[["lowpass",520,.5]]),this.waterSwell=e.createGain(),this.waterSwell.gain.value=.65,this._lfo(.16,.35,this.waterSwell.gain),this.water.gain.disconnect(),this.water.gain.connect(this.waterSwell),this.waterSwell.connect(this.master),this.birdBus=e.createGain(),this.birdBus.gain.value=.5,this.birdBus.connect(this.master),this.bugBus=e.createGain(),this.bugBus.gain.value=.14,this.bugBus.connect(this.master)}_chirp(t,e,i,s){let r=this.ctx,o=r.createOscillator(),a=r.createGain();o.type="sine",o.frequency.setValueAtTime(e,t),o.frequency.exponentialRampToValueAtTime(e*(1.25+Math.random()*.3),t+i*.4),o.frequency.exponentialRampToValueAtTime(e*.88,t+i),a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(s,t+.012),a.gain.exponentialRampToValueAtTime(1e-4,t+i),o.connect(a),a.connect(this.birdBus),o.start(t),o.stop(t+i+.05)}_birdPhrase(){let t=this.now()+.02,e=2400+Math.random()*1800,i=2+Math.floor(Math.random()*4);for(let s=0;s<i;s++)this._chirp(t+s*(.09+Math.random()*.08),e*(.9+Math.random()*.25),.07+Math.random()*.06,.08+Math.random()*.06)}_cricket(t){let e=this.ctx,i=this.now()+.02,s=4300+Math.random()*500;for(let r=0;r<3;r++){let o=e.createOscillator(),a=e.createGain();o.frequency.value=s;let l=i+r*.055;a.gain.setValueAtTime(1e-4,l),a.gain.exponentialRampToValueAtTime(.3*t,l+.008),a.gain.exponentialRampToValueAtTime(1e-4,l+.035),o.connect(a),a.connect(this.bugBus),o.start(l),o.stop(l+.05)}}thunder(t=.6,e=.8){if(!this.ctx||!this.on)return;let i=this.ctx,s=this.now()+t,r=i.createBufferSource();r.buffer=this.brown;let o=i.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(320,s),o.frequency.exponentialRampToValueAtTime(90,s+3);let a=i.createGain();a.gain.setValueAtTime(1e-4,s),a.gain.exponentialRampToValueAtTime(1.4*e,s+.08),a.gain.exponentialRampToValueAtTime(.5*e,s+.6),a.gain.exponentialRampToValueAtTime(1e-4,s+3.6),r.connect(o),o.connect(a),a.connect(this.master),r.start(s,Math.random()*2),r.stop(s+3.8)}_foghorn(){let t=this.ctx,e=this.now()+.05,i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=420;let s=t.createGain();s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.16,e+.5),s.gain.setValueAtTime(.16,e+2),s.gain.exponentialRampToValueAtTime(1e-4,e+3.4),i.connect(s),s.connect(this.master);for(let r of[98,147]){let o=t.createOscillator();o.type="sawtooth",o.frequency.value=r,o.connect(i),o.start(e),o.stop(e+3.5)}}play(t,e={}){if(!this.ctx||!this.on)return;if(t==="thunder")return this.thunder(e.delay??.4,e.power??.8);let i=mx[t];i&&i(this,this.now()+.02+(e.delay||0),e)}setLoop(t,e){this.loopLevels=this.loopLevels||{},this.loopLevels[t]=e}_out(t=1){let e=this.ctx.createGain();return e.gain.value=t,e.connect(this.master),e}_echo(t=.38,e=.38,i=.45){let s=this.ctx,r=s.createGain(),o=s.createDelay(2);o.delayTime.value=t;let a=s.createGain();a.gain.value=e;let l=this._out(i);return r.connect(this.master),r.connect(o),o.connect(a),a.connect(o),o.connect(l),this._offline||setTimeout(()=>{try{r.disconnect(),o.disconnect(),a.disconnect(),l.disconnect()}catch{}},9e3),r}_burst(t,e,{buf:i=this.white,type:s="bandpass",freq:r=3e3,q:o=1,gain:a=.2,dest:l=this.master,offset:c}={}){let h=this.ctx,u=h.createBufferSource();u.buffer=i;let f=h.createBiquadFilter();f.type=s,f.frequency.value=r,f.Q.value=o;let m=h.createGain();m.gain.setValueAtTime(1e-4,t),m.gain.exponentialRampToValueAtTime(a,t+Math.min(.004,e*.2)),m.gain.exponentialRampToValueAtTime(1e-4,t+e),u.connect(f),f.connect(m),m.connect(l),u.start(t,c??Math.random()*(i.duration-e-.1)),u.stop(t+e+.02)}_ensureLoop(t){if(this.loops=this.loops||{},this.loops[t])return this.loops[t];let e=this.ctx,i=null;if(t==="traffic")i=this._loop(this.brown,[["lowpass",230,.5]]);else if(t==="hum")i=this._loop(this.pink,[["lowpass",320,.4]]);else if(t==="fire")i=this._loop(this.brown,[["highpass",140,.5],["lowpass",950,.5]]);else if(t==="vinyl")i=this._loop(this.white,[["highpass",3600,.6]]);else if(t==="howl"){i=this._loop(this.white,[["bandpass",620,9]]),this._lfo(.06,220,i.filters[0].frequency);let r=this._loop(this.white,[["bandpass",980,11]]);this._lfo(.045,260,r.filters[0].frequency),r.gain.disconnect(),r.gain.connect(i.gain),r.gain.gain.value=.8}else if(t==="cicadas"){i=this._loop(this.white,[["bandpass",5200,3]]);let r=e.createGain();r.gain.value=.5,this._lfo(46,.5,r.gain),i.gain.disconnect(),i.gain.connect(r),r.connect(this.master)}else if(t==="buzz"){let r=e.createOscillator();r.type="sawtooth",r.frequency.value=120;let o=e.createBiquadFilter();o.type="bandpass",o.frequency.value=240,o.Q.value=5;let a=e.createGain();a.gain.value=0,r.connect(o),o.connect(a),a.connect(this.master),r.start(),i={gain:a,filters:[o]}}else if(t==="lofi"){let r=this._out(0);r.disconnect(),r.connect(this.music),i={gain:r,filters:[]}}if(!i)return null;let s={traffic:.35,hum:.12,fire:.3,vinyl:.05,howl:.5,cicadas:.06,buzz:.05,lofi:1}[t]??.3;return this.loops[t]={...i,base:s,timer:0,beat:0},this.loops[t]}_lofiStep(t,e,i){let s=this.ctx,r=60/72,o=Math.floor(t.beat/4)%4,a=t.beat%4;if(!this.lofiBus){let c=s.createBiquadFilter();c.type="lowpass",c.frequency.value=1700;let h=s.createGain();h.gain.value=.85,this._lfo(4.2,.12,h.gain),c.connect(h),h.connect(t.gain),this.lofiBus=c}let l=[[50,53,57,60,64],[43,53,59,62,65],[48,52,55,59,62],[45,52,55,60,64]];if(a===0&&mx.chord(this,i,{notes:l[o],dur:r*4-.1,gain:.05*e,dest:this.lofiBus}),a===0||a===2){let c=s.createOscillator(),h=s.createGain();c.frequency.setValueAtTime(110,i),c.frequency.exponentialRampToValueAtTime(42,i+.18),h.gain.setValueAtTime(1e-4,i),h.gain.exponentialRampToValueAtTime(.32*e,i+.01),h.gain.exponentialRampToValueAtTime(1e-4,i+.35),c.connect(h),h.connect(t.gain),c.start(i),c.stop(i+.4)}return(a===1||a===3)&&this._burst(i,.06,{freq:1900,q:2,gain:.07*e,dest:t.gain}),this._burst(i,.03,{type:"highpass",freq:7e3,gain:.025*e,dest:t.gain}),this._burst(i+r/2,.03,{type:"highpass",freq:7e3,gain:.018*e,dest:t.gain}),t.beat++,r}_updateLoops(t){if(!this.loopLevels)return;let e=this.now();for(let[i,s]of Object.entries(this.loopLevels)){let r=s>0?this._ensureLoop(i):this.loops?.[i];if(r&&(r.gain.gain.setTargetAtTime(i==="lofi"?s>0?1:0:s*r.base,e,.4),!(s<=0)&&(r.timer-=t,!(r.timer>0))))if(i==="fire"){let o=1+Math.floor(Math.random()*3);for(let a=0;a<o;a++)this._burst(e+Math.random()*.1,.008+Math.random()*.02,{freq:1500+Math.random()*3500,q:.8,gain:(.05+Math.random()*.22)*s});r.timer=.03+Math.random()*.18}else if(i==="vinyl")this._burst(e,.004,{type:"lowpass",freq:2200,gain:(.04+Math.random()*.1)*s}),r.timer=.15+Math.random()*.8;else if(i==="lofi"){for((!r.next||r.next<e)&&(r.next=e+.08);r.next<e+.4;)r.next+=this._lofiStep(r,s,r.next);r.timer=.1}else r.timer=1}}_roofRain(t,e,i=1){let s=this.ctx;if(!this.roofBus){let l=s.createBiquadFilter();l.type="lowpass",l.frequency.value=2600,l.Q.value=.7;let c=s.createBiquadFilter();c.type="peaking",c.frequency.value=420,c.Q.value=1.1,c.gain.value=5,l.connect(c),c.connect(this.master),this.roofBus=l}let r=this.now(),o=Math.round(e*60*t*(.8+Math.random()*.4));for(let l=0;l<o;l++)this._burst(r+Math.random()*t,.006+Math.random()*.016,{type:"bandpass",freq:600+Math.random()*2e3,q:3+Math.random()*6,gain:(.03+Math.random()*.06)*e*i,dest:this.roofBus});let a=Math.random()<e*t*6?1+Math.floor(Math.random()*2):0;for(let l=0;l<a;l++)this._burst(r+Math.random()*t,.05+Math.random()*.03,{buf:this.brown,type:"bandpass",freq:160+Math.random()*220,q:4,gain:.16*e*i,dest:this.roofBus});this.dripTimer=(this.dripTimer??.7)-t,this.dripTimer<=0&&(Pi(this,r+.01,{curve:[[1450+Math.random()*250,0],[680,.05]],dur:.08,gain:.05*e*i,attack:.002,release:.06,dest:this.roofBus}),this.dripTimer=.55+Math.random()*.8),Math.random()<.45*e&&this._burst(r+Math.random()*t,.004,{type:"bandpass",freq:3400+Math.random()*1500,q:9,gain:.03*e*i})}update(t,e){if(!this.ctx||!this.on||(this._acc+=t,this._acc<.1))return;let i=this._acc;this._acc=0,this._updateLoops(i);let s=e.cur,r=this.now(),o=(u,f)=>u.setTargetAtTime(f,r,.5),a=this.scene.rain==="roof",l=this.scene.rainLevel??1;o(this.wind.gain.gain,(.05+s.wind*.32)*(a?.3:1)),o(this.rain.gain.gain,s.rain*(a?.05:.2)*l),o(this.rain.filters[0].frequency,a?240:900),o(this.rain.filters[1].frequency,a?1300:7e3),o(this.rainLow.gain.gain,(s.rain*.16+s.storm*.14)*(a?1.35:1)*l),a&&s.rain>.04&&this._roofRain(i,s.rain,l),o(this.water.gain.gain,(this.scene.water??0)*.35);let c=e.daylight*(1-s.rain)*(1-s.storm)*(1-s.snow*.7)*(this.scene.birds??1);this.birdTimer-=i,this.birdTimer<=0&&(Math.random()<c&&this._birdPhrase(),this.birdTimer=1.2+Math.random()*3.5);let h=e.night*(1-s.rain)*(1-s.snow)*(1-s.storm)*(this.scene.crickets??1);this.cricketTimer-=i,this.cricketTimer<=0&&(h>.3&&this._cricket(h),this.cricketTimer=.4+Math.random()*.5),s.fog>.5&&(this.scene.foghorn??0)>0&&(this.hornTimer-=i,this.hornTimer<=0&&(this._foghorn(),this.hornTimer=14+Math.random()*10))}};var Bs=(n,t)=>n+Math.random()*(t-n),gx=(n,t,e)=>Math.min(e,Math.max(t,n)),z3=[{f:4420,pan:-.6,g:1,beat:.47},{f:4720,pan:.65,g:.6,beat:.53},{f:4080,pan:.1,g:.35,beat:.61}],H3=[{f:128,k:1,pan:-.3,g:1,beat:.4},{f:104,k:.84,pan:.55,g:.7,beat:.46},{f:152,k:1.24,pan:.85,g:.45,beat:.35},{f:117,k:.94,pan:-.85,g:.4,beat:.43}];function xx(){let n=new Lh;n.volume=.3,n.scene={water:.7,birds:.8,crickets:0,foghorn:0,rainLevel:.22},n.setLoop("lofi",.55);let t=(x,p,d,w,{type:y="sine",delay:v=0,mid:E}={})=>{if(!n.ctx||!n.on||!n.mix.nature)return;let _=n.now()+.01+v,S=n.ctx.createOscillator(),k=n.ctx.createGain();S.type=y,S.frequency.setValueAtTime(x,_),E&&S.frequency.exponentialRampToValueAtTime(E,_+d*.35),S.frequency.exponentialRampToValueAtTime(p,_+d),k.gain.setValueAtTime(1e-4,_),k.gain.exponentialRampToValueAtTime(w,_+Math.min(.02,d*.2)),k.gain.exponentialRampToValueAtTime(1e-4,_+d),S.connect(k).connect(n.master),S.start(_),S.stop(_+d+.05)},e=null,i=0;function s(){if(!n.ctx||!n.on){e=null;return}if(!e||e.ctx!==n.ctx){let x=n.ctx.createBufferSource(),p=n.ctx.createBiquadFilter(),d=n.ctx.createGain();x.buffer=n.pink,x.loop=!0,p.type="lowpass",p.frequency.value=620,d.gain.value=0,x.connect(p).connect(d).connect(n.master),x.start(),e={ctx:n.ctx,g:d}}e.g.gain.setTargetAtTime(i*.06,n.now(),.8)}let r={bugs:.05,frogs:.42,near:1},o=[...z3.map(x=>({...x,bug:!0})),...H3].map(x=>({...x,on:0,off:Bs(.5,6),next:0})),a=null;function l(x,p,d){let w=n.ctx.createOscillator(),y=n.ctx.createGain();w.frequency.value=x.f*Bs(.995,1.005),y.gain.setValueAtTime(1e-4,p);for(let v=0;v<4;v++){let E=p+v*.025;y.gain.setValueAtTime(1e-4,E),y.gain.exponentialRampToValueAtTime(d*(v?1:.5),E+.007),y.gain.exponentialRampToValueAtTime(1e-4,E+.021)}w.connect(y).connect(x.out),w.start(p),w.stop(p+.13)}function c(x,p,d){let w=n.ctx.createOscillator(),y=n.ctx.createBiquadFilter(),v=n.ctx.createBiquadFilter(),E=n.ctx.createGain(),_=n.ctx.createGain(),S=x.f*Bs(.96,1.05),k=_.gain;w.type="sawtooth",w.frequency.setValueAtTime(S*.92,p),w.frequency.linearRampToValueAtTime(S*1.1,p+.07),w.frequency.linearRampToValueAtTime(S*.88,p+.23),y.type=v.type="bandpass",y.Q.value=4,v.Q.value=6,v.frequency.value=3150*x.k,E.gain.value=.5,y.frequency.setValueAtTime(1250*x.k,p),y.frequency.linearRampToValueAtTime(1950*x.k,p+.08),y.frequency.linearRampToValueAtTime(1400*x.k,p+.22),k.setValueAtTime(1e-4,p),k.exponentialRampToValueAtTime(d*.7,p+.014),k.exponentialRampToValueAtTime(d*.16,p+.068),k.exponentialRampToValueAtTime(d,p+.1),k.exponentialRampToValueAtTime(1e-4,p+.25),w.connect(y).connect(_),w.connect(v).connect(E).connect(_),_.connect(x.out),w.start(p),w.stop(p+.28)}function h(x,p){if(!n.ctx||!n.on)return;if(a?.ctx!==n.ctx){a={ctx:n.ctx,out:n.ctx.createGain()},a.out.gain.value=0,a.out.connect(n.master);for(let v of o){let E=n.ctx.createBiquadFilter(),_=n.ctx.createStereoPanner?.();E.type="lowpass",E.frequency.value=v.bug?9e3:2600+3e3*v.g,v.out=E,_?(_.pan.value=v.pan,E.connect(_).connect(a.out)):E.connect(a.out)}}let d=p.cur,w=gx((p.night-.5)/.4,0,1)*(1-d.snow)*(1-d.storm);if(a.out.gain.setTargetAtTime(w*r.near,n.now(),.8),w<.05)return;let y=o.some(v=>!v.bug&&v.on>0);for(let v of o){if(v.on<=0){(v.off-=x*(y&&!v.bug?3:1))<0&&(v.on=v.bug?Bs(5,13):Bs(1.2,4.2),v.next=0);continue}if(v.on-=x,v.on<=0&&(v.off=v.bug?Bs(2.5,9):Bs(5,17)),(v.next-=x)>0)continue;v.next=v.beat*Bs(.94,1.1);let E=v.bug?r.bugs*gx(1-d.rain*2.5,0,1):r.frogs*(1-.25*d.rain);E>.001&&(v.bug?l:c)(v,n.now()+.03,E*v.g*Bs(.8,1))}}let u=null;function f(){return!n.ctx||!n.mix.nature?Promise.resolve(null):u||=fetch(Qi("sound/owl.mp3")).then(x=>{if(!x.ok)throw new Error(x.status);return x.arrayBuffer()}).then(x=>n.ctx.decodeAudioData(x)).catch(()=>u=null)}async function m(){let x=n.ctx&&n.on&&n.mix.nature&&await f();if(!x||!n.on)return;let p=n.ctx,d=n.now()+.04,w=p.createGain();w.gain.value=.17*r.near,w.connect(n.master);for(let[y,v]of[[0,1],[6.6,.85]]){let E=p.createBufferSource(),_=p.createGain();E.buffer=x,_.gain.value=v,E.connect(_).connect(w),E.start(d+y)}}let g=(x,p,d)=>{n.ctx&&n.on&&n.mix.nature&&n._burst(n.now()+.01+x,p,d)};return{amb:n,wild:r,wake(x,p=x){(x||p)&&!n.on&&this.set(x,p)},chores:["white","brown","pink"].map(x=>()=>{n.ctx||n.prepare(x)}),set(x,p=x){n.mix={music:!!x,nature:!!p},x||p?n.start():n.stop()},update(x,p){n.update(x,p),s(),h(x,p)},inside(x){Object.assign(n.scene,x?{water:.25,birds:.25,rainLevel:.1}:{water:.7,birds:.8,rainLevel:.22}),r.near=x?.4:1},falls(x){i=x},deep(){t(62,44,2.8,.09,{mid:70}),t(124,90,2.4,.035,{delay:.15,mid:138}),g(.2,2.2,{buf:n.pink,type:"lowpass",freq:260,gain:.1})},wave(x=1){t(150,48,.7,.16*x),g(0,1.5,{buf:n.pink,type:"lowpass",freq:1100,gain:.34*x}),g(.12,1.1,{buf:n.pink,type:"highpass",freq:1800,gain:.07*x})},thump(){t(96,58,.24,.13)},hoot:m,fetchOwl:f,tick(){t(880,760,.05,.05,{type:"triangle"})},no(){t(260,190,.14,.07,{type:"triangle"})},coin(x=!1){t(1180,1180,.07,.05,{type:"triangle"}),t(1580,1580,x?.28:.16,.055,{type:"triangle",delay:.06})},cast(){n.play("whoosh",{dur:.45,gain:.5})},plop(x=1){t(420,130,.16,.2*x),g(0,.22,{buf:n.pink,type:"lowpass",freq:1500,gain:.28*x}),t(700,1200,.07,.05,{delay:.12})},nibble(){t(520,380,.07,.12)},bite(){t(660,660,.1,.12,{type:"triangle"}),t(990,990,.16,.14,{type:"triangle",delay:.09})},reel(){g(0,.012,{freq:2500,q:3,gain:.07})},drag(){g(0,.014,{freq:1500,q:5,gain:.13})},snap(){g(0,.05,{type:"highpass",freq:2200,gain:.3}),t(360,170,.5,.1,{type:"triangle",delay:.08})},meow(){t(560,430,.42,.07,{type:"sawtooth",mid:860}),t(1120,860,.4,.03,{mid:1720})},caught(x){[60,64,67,72,76,79].slice(0,3+x).forEach((d,w)=>n.play("chord",{notes:[d],dur:1.6,gain:.05,delay:w*.1}))}}}var V3={r:"#e24a33",w:"#f7f1e0",d:"#fff6e0",y:"#f8cf3a",s:"#e0a92c",o:"#ee7f2c",k:"#1c1620",b:"#7a5230",c:"#c98a42",t:"#a86c2e",g:"#5fa548",l:"#8cc868",m:"#3f7f35",p:"#f590b6",q:"#ffd9e6",e:"#e2383e",f:"#ffe08a"},yx={red:[".d.","rrr","rrr","rrr","www","www"],acorn:["..b..",".bbb.","bbbbb","bbbbb",".ccc.",".cct.","..c.."],duck:["....yyy..","....ykyoo","s...yyy..","yyyyyyyy.","yyssyyyy.",".yyyyyy.."],berry:["..g..","ggggg","efeee","eeefe",".eee.","..e.."],frog:[".w...w.","gkg.gkg","ggggggg","gmmmmmg",".lllll."],lotus:["...q...",".q.p.q.",".pqpqp.","pqpppqp","ggggggg"],star:["...y...","..yyy..","yyyyyyy",".ykyky.",".yyyyy.",".ys.sy."]};function vx(n,t,e,i,s,r){let o=yx[t]||yx.red,a=o[0].length,l=o.length,c=Math.round(s/3*l);if(t==="star"&&r>.1&&s<3){let h=n.createRadialGradient(e,i-3,1,e,i-3,17);h.addColorStop(0,`rgba(255,214,110,${.5*r})`),h.addColorStop(1,"rgba(255,214,110,0)"),n.fillStyle=h,n.fillRect(e-17,i-20,34,34)}for(let h=0;h<l-c;h++)for(let u=0;u<a;u++){let f=V3[o[h][u]];f&&(n.fillStyle=f,n.fillRect(e-(a>>1)+u,i-l+1+h+c,1,1))}}var G3=[".ooo.","oymyo","oyoyo","oyyyo",".ooo."],Ax={o:"#c9791f",y:"#ffd45e",m:"#fff3c0"};function wx(n,t,e,i){n.globalAlpha=i,G3.forEach((s,r)=>[...s].forEach((o,a)=>{Ax[o]&&(n.fillStyle=Ax[o],n.fillRect(t-2+a,e-2+r,1,1))})),n.globalAlpha=1}var An=640,Uh=164,la=196,nn=new Int32Array(An*la),dl=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),pr=(n,t,e)=>{let i=dl((e-n)/(t-n));return i*i*(3-2*i)},wi=(n,t,e)=>{let i=s=>Math.round((n>>s&255)*(1-e)+(t>>s&255)*e)<<s;return i(16)|i(8)|i(0)},ul=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},hl=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=pr(0,1,n-e),r=pr(0,1,t-i),o=ul(e,i),a=ul(e+1,i),l=ul(e,i+1),c=ul(e+1,i+1);return o+(a-o)*s+(l-o)*r+(o-a-l+c)*s*r},Mx={meok:{len:296,half:30,body:.9,sway:.032,wave:4.4,wide:[[0,.62],[.03,.78],[.08,.94],[.15,1],[.27,.95],[.38,.74],[.52,.53],[.7,.36],[.84,.24],[.9,.2]]},mir:{len:272,half:25,body:.74,sway:.044,wave:3.5,wide:[[0,.3],[.03,.47],[.08,.72],[.16,.92],[.27,1],[.4,.92],[.54,.68],[.66,.42],[.74,.3]]}},fl=(n,t)=>{let e=n.wide,i=0;for(;i<e.length-2&&t>e[i+1][0];)i++;let[s,r]=e[i],[o,a]=e[i+1],l=dl((t-s)/(o-s));return n.half*(r+(a-r)*l)*Math.sqrt(1-(1-dl(t/.024))**2)},Zr=224,jr=41,gd={};function bx(n){if(gd[n])return gd[n];let t=new Int32Array(Zr*jr),e=Mx[n];for(let i=0;i<jr;i++)for(let s=0;s<Zr;s++){let r=(s+.5)/Zr,o=(i-(jr-1)/2)/((jr-1)/2),a=Math.abs(o),l=r*e.len,c=o*fl(e,r),h;if(n==="meok"){let m=hl(l*.055+2.4*hl(l*.03,c*.07+5),c*.085+3)*.7+.3*hl(l*.16,c*.2+9),g=hl(l*.1+40,c*.17)*.65+.35*hl(l*.33,c*.4);h=wi(1317926,2964297,pr(.15,.95,a)),m>.56?h=wi(h,6585230,.55*pr(.56,.66,m)):m<.42&&(h=wi(h,659222,.6)),r>.15&&r<.8&&g>.56+a*.42&&(h=wi(h,g>.7?10465877:6125620,.85)),o<-.2&&o>-.46&&(h=wi(h,10335428,.42*(r<.86?1:0))),a>.9&&(h=wi(h,9675176,.3));for(let x of[.5,.525,.552])o>.12&&o<.86&&Math.abs(r-x-o*.045)<.0045&&(h=13618365)}else{let m=Math.round(c/5),g=l/7+(m&1)*.5,x=Math.floor(g),p=g-x,d=ul(x,m+70),w=Math.max(Math.abs(p-.5)*2,Math.abs(c/5-m)*1.7);h=wi(1781602,1931916,pr(.12,.7,a)),d>.965-a*a*.42&&(h=d>.975?16773296:wi(15312172,16172114,d)),w>.86?h=wi(h,924474,.5):p>.25&&p<.55&&(h=wi(h,13169898,.22)),o<-.24&&o>-.46&&r>.19&&(h=wi(h,10479328,.28)),r<.19&&(h=wi(1850480,4168858,pr(.1,.8,a)),Math.abs(r-.185)<.006&&a>.3&&(h=1188679),a>.82&&(h=15181619)),a<.13&&r>.29&&(h=Math.floor(l/3)%2?13191714:15902266),a>.88&&r>=.19&&(h=wi(h,15976028,.7))}let u=1+(n==="meok"?.42:.24)*Math.exp(-(((o+.32)/.24)**2))-.24*pr(.45,1,o),f=m=>Math.min(255,Math.round((h>>m&255)*(Math.round(u*9)/9)))<<m;t[i*Zr+s]=f(16)|f(8)|f(0)}return gd[n]=t}function _x(n,t,e,i){let s=Mx[n],r=[[t,e/bi]],o=-Math.cos(i),a=-Math.sin(i);for(let E=1;E*3<s.len+30;E++)r.push([t+o*E*3,e/bi+a*E*3]);let l=s.len+14,c=new Float32Array(l),h=new Float32Array(l),u=new Float32Array(l),f=new Float32Array(l),m=[],g=[],x=-1;function p(E,_,S){let k=0,b=E,M=_,D=0;for(let L=0;L<l;L++){for(;k<r.length;){let[K,N]=r[k],q=Math.hypot(K-b,N-M);if(q+D>=1){let F=(1-D)/q;b+=(K-b)*F,M+=(N-M)*F,D=0;break}D+=q,b=K,M=N,k++}c[L]=L?b:E,h[L]=L?M:_}for(let L=0;L<l;L++){let K=Math.max(0,L-7),N=Math.min(l-1,L+7),q=c[N]-c[K],F=h[N]-h[K],T=Math.hypot(q,F)||1;u[L]=-F/T,f[L]=q/T}for(let L=l-1;L>=0;L--){let K=L/s.len,N=Math.sin(K*s.wave-S)*s.len*s.sway*(.12+K*K*1.5);c[L]+=u[L]*N,h[L]+=f[L]*N}}let d=(E,_,S)=>{let k=E*s.len,b=dl(Math.round(k),0,l-1),M=k<0?k:0,D=Math.round(c[b]+u[b]*_+(M?-f[0]*-M:0)),L=Math.round((h[b]+f[b]*_+(M?u[0]*-M:0))*bi)-Uh;D>=0&&L>=0&&D<An&&L<la&&(nn[L*An+D]=S)},w=(E,_,S=0)=>{for(let k=0;k<=60;k++){let[b,M]=E(k/60);d(b,M,typeof _=="function"?_(k/60):_),S&&k/60<S&&d(b,M+1,typeof _=="function"?_(k/60):_)}};function y(E){let _=bx(n),S=n==="meok",k=S?[5003362,2831423,7701132]:[15902266,11616287,16767370];nn.fill(-1);for(let M of[-1,1])for(let[D,L,K,N]of S?[[.19,.13,.95,.1],[.42,.055,.85,.05]]:[[.21,.17,.9,.14],[.43,.1,.85,.08],[.6,.075,.6,.05]]){let q=s.len*L,F=.5+N*Math.sin(E*.7+M),T=fl(s,D)*K;for(let A=0;A<=q;A+=.7)for(let U=0;U<=1;U+=.6/(A+4)){let O=F+U*.85,H=A*(1-.28*U);d(D+Math.sin(O)*H/s.len,M*(T+Math.cos(O)*H),U*9%1<.28?k[1]:A/q>.84?k[2]:k[0])}}if(!v.lift)for(let M=0;M<=1;M+=.6/(s.len*(1-s.body))){let D=fl(s,s.body)*.9,L=S?D+s.half*.42*Math.sin(Math.min(1,M*1.25)*1.57)*(1-.35*pr(.8,1,M)):D+s.half*1.18*M**.85,K=.86+.14*Math.sin(E);for(let N=-L;N<=L;N+=.6)(S||Math.abs(N)>(M-.42)*L*1.35)&&d(s.body-.012+M*(1.012-s.body),N*K,(N/L+1)*(S?5:7)%1<.26?k[1]:M>.88?k[2]:k[0])}for(let M of[-1,1])for(let[D,L,K,N]of S?[[.34,46,.24,.9],[.2,26,.13,1.3]]:[[.2,34,.13,1],[.12,18,.05,1.4]])w(q=>[.012-.05*Math.sin(q*3.1)*(1-q*.5)+K*q*q,M*(s.half*D+L*q**.8+5*q*Math.sin(E*.6*N+q*4+M))],q=>S?q>.4?16054260:12108488:q>.5?16771496:15243828,S?.6:.3);let b=Math.round(s.body*s.len);for(let M=0;M<=b;M+=.55){let D=M/s.len,L=fl(s,D),K=Math.min(Zr-1,Math.floor(D*Zr)),N=.55;for(let q=-L;q<=L;q+=N)d(D,q,_[Math.min(jr-1,Math.max(0,Math.round(q/Math.max(.5,L)*((jr-1)/2)+(jr-1)/2)))*Zr+K])}if(S){for(let[M,D]of[.24,.29,.35,.41,.47,.54,.6].entries())for(let L=-1;L<=1;L++){let K=Math.sin(E*.5+M+L)*3;w(N=>[D+L*.008+N*.045,L*3+K*N+L*5*N],N=>N>.7?12833900:N>.3?8626755:5073710)}for(let[M,D]of[[.312,3],[.41,-4],[.5,2],[.565,-3]]){for(let[L,K]of[[-1,0],[1,0],[0,-1.7],[0,1.7]])d(M+L/s.len,D+K,16777215);d(M,D,16764746)}}else for(let M of[-1,1])w(D=>[.135+.07*D,M*(5+9*D**.8)],D=>D>.6?16773312:13666874,.8),w(D=>[.165+.03*D,M*(9+7*D)],15978374);for(let M of[-1,1]){let D=S?.066:.078,L=M*fl(s,D)*(S?.8:.78);for(let[K,N]of[[-1,0],[0,0],[1,0],[0,1],[0,-1],[-1,1],[1,1],[1,-1],[-1,-1]])d(D+K/s.len,L+N*1.2,15771706);d(D,L,658707),d(D+1/s.len,L,658707)}for(let M=An;M<An*la-An;M++)nn[M]===-1&&(nn[M-1]>=0&&nn[M+1]>=0?nn[M]=nn[M-1]:nn[M-An]>=0&&nn[M+An]>=0&&(nn[M]=nn[M-An]));for(let M=An;M<An*la-An;M++)nn[M]===-1&&(nn[M-1]>=0||nn[M+1]>=0||nn[M-An]>=0||nn[M+An]>=0)&&(nn[M]=-2);for(let M=0;M<An*la;M++)nn[M]===-2&&(nn[M]=S?396050:924216);m.length=g.length=0;for(let M=0;M<la;M++)for(let D=0;D<An;){let L=nn[M*An+D];if(L<0){D++;continue}let K=1,N=1;for(;D+K<An&&nn[M*An+D+K]===L;)K++;m.push(D,M+Uh,K,L),!g.length||g[g.length-2]!==M+Uh||g[g.length-3]+g[g.length-1]!==D?g.push(D,M+Uh,K):g[g.length-1]+=K,D+=K}}let v={id:n,runs:m,shade:g,lift:!1,move(E,_){let S=_/bi,[k,b]=r[0];if(Math.hypot(E-k,S-b)<1.6)return;r.unshift([E,S]);let M=0;for(let D=1;D<r.length;D++)if(M+=Math.hypot(r[D][0]-r[D-1][0],r[D][1]-r[D-1][1]),M>s.len+40){r.length=D+1;break}},pose(E,_,S,k){let b=Math.floor(k*12);b!==x&&(x=b,p(E,_/bi,S),y(S))},at(E){let _=dl(Math.round(E*s.len),0,l-1);return[c[_],h[_]*bi]}};return v}var xd=n=>{bx(n)};var cs=640,Os=360,fa=3,On=n=>document.getElementById(n),da=On("stage"),W3=On("world"),qh=On("over"),Se=qh.getContext("2d"),Ce=(n,t,e)=>Math.min(e,Math.max(t,n)),Vt=(n,t)=>n+Math.random()*(t-n),pa=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),ml=2,Rn=null,pl=matchMedia("(pointer: coarse)");function Id(){let n=window.devicePixelRatio||1,t=Math.min(innerWidth*n/cs,innerHeight*n/Os),e=!!Rn?.mini,i=!!Rn?.handy,s=t>=1&&!pl.matches&&!e&&!i;ml=(s?Math.floor(t):t)/n,document.documentElement.style.setProperty("--s",`${ml}px`);let r=s?Math.floor(Math.floor(t)*4/3):pl.matches?Math.min(Math.round(t*4/3),Math.floor(innerWidth*n/540),Math.floor(innerHeight*n/256)):t*4/3;if(document.body.classList.toggle("soft",!pl.matches&&Math.abs(t-Math.round(t))>.01&&!s),document.documentElement.style.setProperty("--u",`${e?Math.max(innerWidth<400?.8:1,t/n):(s||pl.matches?Math.max(1,r):r)/n}px`),document.documentElement.style.setProperty("--c",`${(pl.matches?Math.max(1,Math.round(n)):Math.max(1,Math.floor(r/2)))/n}px`),document.documentElement.style.setProperty("--p",`${Math.max(1,Math.floor(Math.min(1.6,(innerWidth-24)/228)*n)/n)}px`),i&&!e){let o=cs*ml,a=Os*ml,l=h=>Math.max(1,n>1?Math.floor(h*n)/n:h<2?Math.floor(h*4)/4:Math.floor(h)),c=l(Math.min(o/482,a/275));for(let[h,u]of[["--u",c],["--c",l(c*.7)],["--h",l(o/372)]])document.documentElement.style.setProperty(h,`${u}px`)}else document.documentElement.style.removeProperty("--h")}addEventListener("resize",Id);addEventListener("visibilitychange",()=>{fa=3,Hh&&!document.hidden&&!Si.on&&!Yh&&Si.lost()});Id();var q3=Ui&&!xr?await Np():"",It=bp(),un=()=>{It.moon=re.night,_p(It)};async function Y3(){let n=new Image,t=document.createElement("canvas");return n.src=Qi("art/app-icon.png"),await n.decode(),t.width=t.height=256,t.getContext("2d").drawImage(n,0,0),t.toDataURL("image/png")}var Hh=!1,Yh=!1,Rx=[];Rn=Wp({stage:da,icon:Yi,sketch:Y3,tick:n=>Bd(n),say:(n,t)=>{Hh?Gt.toast({title:n,sub:t,hot:!0}):Rx.push([n,t])},sound:{get music(){return It.music},get nature(){return It.sound},flip:n=>Ix(n)},keep:()=>un(),doze(){un(),Cx()},change(){Id(),fa=3,Hh&&(Rn.mini&&(Gt.close(),Gt.haul(null)),Rn.small?hn.play=-1e9:(hn.any=hn.play=performance.now(),It.auto||(C.auto=!1,C.down=!1)))}});function Cx(){Si.on=!1,Yh=!0,Gt.close(),Jt.set(!1)}Si.lost=()=>{document.hidden||Yh||(Cx(),Rn.away())};var kd=()=>It.auto||Rn.small;function Ix(n){let t=n==="music"?"music":"sound",e=n==="music"?"음악":"배경소리";It[t]=!It[t],un(),Jt.set(It.music,It.sound),Gt.toast({title:`${e}${n==="music"?"을":"를"} ${It[t]?"켰어요":"껐어요"}`,mark:{music:["nomusic","music"],sound:["mute","sound"]}[t][+It[t]]})}var Sd=n=>{It.done[n]||(It.done[n]=1,un())};el(It.place);var vl=n=>On("loading").style.setProperty("--k",n),wl=[performance.now()],Xi={n:0,t:0,fps:0,worst:0},to=G1(),Jt=xx();to.enter();vl(.15);await ll();var re=H1(On("lake"),to,Jt),ve=re.env;re.dress(It.use);re.place(It.use.props);re.enter(be());wl.push(performance.now());vl(.4);await ll();await re.ready();vl(.8);await to.ready;wl.push(performance.now());vl(.9);await ll();var Tn=j1(cs,Os),X3=(n,t)=>{let[e,i]=Ns(n,t);return tl(e,i)?-1:yn(e,i)>.02?1:0},K3=n=>{let t=(n-cs/2)/ol;return t>Xe.x[0]&&t<Xe.x[1]?Pe(t,0,jn(t))[1]:null},Q3=()=>{let n=re.crowns;Tn.season(Wr().leaf,n&&{crowns:n,under:X3,lip:K3}),Jt.falls(be()==="valley"&&!fn()?1:0),Jt.inside(fn())};re.onSplash=(n,t,e)=>cn(n,t,e);function cn(n,t,e){re.splash(n,t,e);let[i,s]=Pe(n,0,t);Tn.splash(i,s,e)}ve.setHour(17.4);re.night=It.moon;ve.dayLength=420;ve.cycle=!0;ve.setWeather("clear",!0);var C={state:"idle",t:0,st:0,down:!1,pressed:!1,released:!1,aim:{x:0,z:.5,key:!1},lure:{x:0,z:0,y:0},from:null,to:{x:0,z:0},rod:55,bend:0,fish:[],suitor:null,fight:null,wait:0,reelT:0,shake:0,jump:9,climb:14,auto:!1,ai:{t:0,hold:0,move:40},land:null,happy:0,skyT:70,gain:null,moving:!1,shot:null,tag:null,saveT:20,koiT:15,big:null,float:null,show:null,slap:null,hold:!1,passT:0},vn=n=>{C.state=n,C.st=0},yd=n=>Math.hypot(n.x-Me.x,n.z-Me.z);function J3(n,t){let e=n-Me.x,i=t-Me.z,s=Math.hypot(e,i)||1;for(let r=Ce(s,1.7,26);r>1.2;r-=.15){let o={x:Me.x+e/s*r,z:Me.z+i/s*r};if(yn(o.x,o.z)>.12)return o}return{x:Me.x+1.7,z:Me.z-.2}}var Z3={night:6,dawn:11.5,day:18.4,dusk:22.5},Ad=["clear","cloudy","rain","snow","fog"],Gt=dx({save:It,sound:Jt,speed(){let n=r=>(r/1e3).toFixed(1),[t,e,i,s]=wl;return[`켜는 데 ${n(s)}초 걸렸어요`,`받기 ${n(t)} · 풍경 ${n(e-t)} · 그래픽 ${n(i-e)} · 첫 장 ${n(s-i)}`,`1초에 ${Math.round(Xi.fps)}장 · 가장 긴 멈춤 ${(Xi.worst/1e3).toFixed(2)}초`]},onPhase(){ve.goToHour(Z3[Ji(ve.hour)],3)},onWeather(){re.changeSky(Ad[(Ad.indexOf(ve.weather)+1)%Ad.length],15),C.skyT=180},onAuto(){It.auto=!It.auto,un(),C.down=!1,C.auto=It.auto,C.ai.t=.6,hn.play=It.auto?-1e9:performance.now(),xl()},onSound:n=>Ix(n),onFloat(){xl(),Rn.press()},onArm(){Rn.arm()},onToast(n,t,e){Rn.tell(n,t,e)},onOpen(){C.down=!1,C.released=!1,fa=3,xl()},onChange(){fa=3,Fs(),Xh(),un(),re.dress(It.use),re.place(It.use.props)},onTrip(n){Al(n)},onBasket(){nx(It),un(),Pd(),Jt.coin(!0)},onDev:Lx,onHatch:kx,onReplay(n){let t=lo[n],e=()=>Kx(t.id);Gt.close(),fn()||be()!==t.at?Al(t.at,e):e()}}),Pd=()=>{for(let n of C.fish)n.veil=!!n.sp.hidden&&!It.log[n.sp.id]};function kx(){let n=Gt.bornOpen?null:ip(It);if(n){if(n.packed)return Jt.no(),Gt.toast({egg:!0,title:"보관함까지 가득 찼어요",sub:"자리를 비우면 알이 깨어나요"});un(),Fs(),Xh(),Gt.born(n)}}var vd="";function gr(n){if(!It.own.yard)return;zl(It)&&(un(),Gt.toast({koi:It.koi.list[0].g,title:"마당 연못에 비단잉어 두 마리가 왔어요",sub:"함께 두면 알을 낳아요"}));let t=ao(It.koi);ep(It,n);let e=It.koi,i=ao(e),s=[e.eggs.length,i,e.list.length,e.pair].join();s!==vd&&(vd!==""&&i>t&&!fn()&&!Gt.now&&(Gt.toast({egg:!0,title:"알이 깨어나려고 해요",sub:"마당 연못에서 깨워 주세요"}),Jt.nibble()),vd=s,Fs(),Gt.pondChanged())}var Px={};function Xh(n=8){let t=It.koi,e=new Set;for(let i of C.fish)i.who?.i&&(xs(t,i.who.i)?.at!=="lake"?i.leaving=!0:e.add(i.who.i));if(be()==="lake")for(let i of zn(t,"lake").reverse())e.size<n&&!e.has(i.i)&&!(Px[i.i]>C.t)&&(e.add(i.i),C.fish.push(Dx(i.g,gs(t,i),{who:{i:i.i},pet:!0})))}function Dx(n,t,e){let i=Ol(n);return Kh(i,.5,ma(i),{cm:t,len:Jd(t)*1.04,...e})}function Lx(n,t){if(n==="coins"&&(It.coins=t<0?0:It.coins+t),n==="fish"&&t.how==="log"){let e=It.coins;po(It,We[t.id],t.cm),It.coins=e,Pd()}if(n==="fish"&&t.how==="water"){let e=ma(We[t.id],{x:Vt(-3,5),z:Vt(-1,4)});C.fish.push(Kh(We[t.id],t.k,e,{pet:!0}))}if(n==="away"&&(Ph(It,t,be()),gr(t)),n==="wild"){It.own.bowl=It.own.yard=1,gr(1);let e=It.koi;for(let i in yr)if(zn(e,"yard").length<8){let s=yr[i]();e.list.push({i:e.n++,g:s,max:72,b:e.t-3e4,at:"yard",p:null}),e.kinds[i]||={n:1,g:s}}gr(.01)}if(n==="pond"&&(It.own.bowl=It.own.yard=1,gr(t)),n==="egg"){It.own.bowl=It.own.yard=1,gr(1);let e=It.koi,i=Object.values(yr),s=()=>i[Math.floor(Math.random()*4)](),r=ro(ro(s(),s()),ro(s(),s()));e.eggs.length>=3&&e.eggs.pop(),e.eggs.unshift({g:t==="gold"?{...r,m:1,r:0,d:0}:t==="silver"?{...r,m:2,r:0,d:0}:t==="dragon"?{...r,d:1}:t==="gem"?{...r,r:1,d:0}:r,r:0,p:null}),gr(.01)}if(n==="lord"){let e=Bi(be()),i=It.lord[e.id];t==="trace"&&i.found<Je&&(i.wait=_i(i)),t==="all"&&(i.found=Je,i.wait=0),(t==="call"||t==="tired")&&(i.found=Je,t==="tired"&&(i.hp=ys),i.wait=_i(i),C.big?.mode==="pass"&&(C.big.leave=!0)),t==="pass"&&(C.passT=.1),t==="reset"&&Object.assign(i,{found:0,wait:0,hp:100,n:0,best:0,last:0,day:0,seen:0}),Gt.open(null),fn()&&Al(be())}if(n==="hour"&&ve.goToHour({dawn:6.2,day:12,dusk:18.4,night:22.5}[t],2),n==="sky"&&(re.changeSky(t,4),C.skyT=240),n==="moon"&&(re.night=t,ve.goToHour(21.5,1.5),re.changeSky("clear",1),C.skyT=200),n==="sight"){let e=il[t],i=()=>{ve.cycle=!0,ve.tween=null,ve.setHour({firefly:21.6,meteor:22.5,owl:21.6,aurora:23,geese:18.3,deer:17.4}[t]??11),re.changeSky("clear",.1),C.skyT=200,re.sights.start(t)};Gt.open(null),fn()||!e.at.includes(be())?Al(e.at.includes(be())?be():e.at[0],i):i()}un()}var j3=9,$3=22,hn={any:performance.now(),play:It.done.aim?-1e9:performance.now(),asleep:!1,woke:!1};for(let n of["pointerdown","pointermove","keydown","wheel"])addEventListener(n,t=>{hn.any=performance.now(),n==="pointerdown"&&(hn.woke=hn.asleep&&C.auto&&t.pointerType!=="mouse"),hn.asleep&&(hn.asleep=!1,document.body.classList.remove("quiet"))},{capture:!0,passive:!0});function Ux(n){let t=(n-hn.any)/1e3;!hn.asleep&&t>j3&&!Gt.now&&!Gt.haulOpen&&!C.moving&&(hn.asleep=!0,document.body.classList.add("quiet")),Gt.now&&t>150&&Gt.open(null),Gt.haulOpen&&t>25&&Gt.haul(null),Gt.bornOpen&&t>60&&Gt.closeBorn(),kd()&&!C.auto&&!Gt.now&&!fn()&&(n-hn.play)/1e3>$3&&["idle","water","card","lost"].includes(C.state)&&(C.auto=!0,C.ai.t=Vt(.8,1.8),C.ai.move=C.st+Vt(20,45))}var Td=Date.now();function Dd(n){if(gr(n),!It.auto||!(n>45))return;let t=Bi(be()),e=It.lord[t.id],i=fp(e,n);Ph(It,n,be()),un(),n>600&&It.basket.length&&!Gt.now?setTimeout(()=>Gt.haul(n,i.map(s=>[t.id,s])),900):i.forEach((s,r)=>setTimeout(()=>Gt.toast({trace:[t.id,s],title:t.traces[s][0],sub:`${t.title}이 남긴 흔적`,tag:`${s+1}/${Je}`}),1500+r*1400))}addEventListener("pagehide",()=>un());var fn=()=>!!It.view,Ml=Kl(On("room"),!0);function Fs(){fn()&&Ml.set(...Hl(It,It.view))}function Nx(){On("room").hidden=!fn(),On("lake").style.visibility=qh.style.visibility=fn()?"hidden":"",Fs(),Q3()}function Al(n,t=null){let e=!!mn[n];if(C.moving||(e?It.view===n:!fn()&&n===be()))return;let i=On("fade");C.moving=!0,C.down=!1,Gt.closeCard(),Gt.haul(null),i.textContent=e?mn[n].name:os[n].name,i.classList.add("on"),setTimeout(async()=>{Xx(),It.view=e?n:"",!e&&n!==be()&&(el(n),It.place=n,to.enter(),C.hush=!0,re.enter(n),await Promise.all([re.ready(),to.ready]),C.hush=!1,Object.assign(C,{fish:[],suitor:null,fight:null,land:null,gain:null,wait:0,shake:0,jump:9,big:null,float:null,show:null,slap:null,hold:!1,passT:Vt(60,150)}),Gt.boss(null),Fx()),C.ai.t=1.6,C.auto=kd(),vn("idle"),un(),Nx(),C.moving=!1,t?.(),Eh(()=>re.ready(!0),()=>xd(Bi(be()).id)),setTimeout(()=>i.classList.remove("on"),350)},420)}var xl=()=>Jt.wake(It.music,It.sound);function Ld(n){xl(),!(Gt.now||C.moving||fn()||Rn.mini&&!Rn.handy)&&(hn.play=performance.now(),C.auto&&(C.auto=!1,C.down=!1),n?Object.assign(C.aim,n,{key:!1}):C.aim.key=!0,C.down=C.pressed=!0)}function bl(){C.down&&(C.down=!1,C.released=!0)}function Bx(n){let t=da.getBoundingClientRect(),[e,i]=Ns((n.clientX-t.left)/t.width*cs,(n.clientY-t.top)/t.height*Os);return{x:e,z:i}}On("tag").addEventListener("pointerdown",n=>n.stopPropagation());On("tag").addEventListener("click",()=>{Gt.now||Gt.dex(Ml.named)});da.addEventListener("pointerdown",n=>{if(n.button!==0||hn.woke)return;if(!fn()||Gt.now||C.moving)return Ld(Bx(n));let t=da.getBoundingClientRect(),e=Ml.tap((n.clientX-t.left)/t.width*cs,(n.clientY-t.top)/t.height*Os);xl(),e==="egg"?kx():e==="food"?Jt.plop(.3):e&&Jt.tick()});addEventListener("pointermove",n=>{C.down&&!C.aim.key&&Object.assign(C.aim,Bx(n))});addEventListener("pointerup",bl);addEventListener("pointerup",()=>{let n=Jt.amb.ctx;(It.sound||It.music)&&n&&n.state!=="running"&&n.resume().catch(()=>{})});addEventListener("pointercancel",bl);addEventListener("blur",bl);addEventListener("keydown",n=>{if(Gt.bornOpen&&["Escape","Enter"," "].includes(n.key))return n.preventDefault(),n.repeat?void 0:Gt.closeBorn();if(n.key==="Escape"&&Gt.haulOpen)return Gt.haul(null);if(n.key==="Escape"&&Gt.now)return Gt.open(null);n.code!=="Space"&&n.key!=="Enter"||n.target instanceof HTMLButtonElement||(n.preventDefault(),n.repeat||Ld())});addEventListener("keyup",n=>{(n.code==="Space"||n.key==="Enter")&&bl()});da.addEventListener("contextmenu",n=>n.preventDefault());function ma(n,t=null){let e={x:1,z:0},i=1/0;for(let s=0;s<26;s++){let r=t?t.x+Vt(-4,4):Vt(-11.6,11.6),o=t?t.z+Vt(-3.4,3.4):Vt(-9.8,7.6),a=yn(r,o);if(a<.16)continue;let l=Math.max(0,n.depth[0]-a,a-n.depth[1])+Math.random()*.12;l<i&&(i=l,e={x:r,z:o})}return e}function Ox(){if(Math.random()<.045&&C.fish.filter(t=>t.who?.g).length<2){let t=Yd(be());C.fish.push(Dx(t,Vt(18,72),{who:{g:t}}));return}let n=Ll(Ji(ve.hour),ve.weather,be());C.fish.push(Kh(n,ya(),ma(n)))}function Kh(n,t,e,i={}){return{sp:n,cm:n.size[0]+(n.size[1]-n.size[0])*t,len:kl(n,t),x:e.x,z:e.z,d:(n.depth[0]+n.depth[1])/2,head:Vt(0,6.28),v:0,bend:0,swim:Vt(0,6),mode:"swim",goal:ma(n,e),t:Vt(2,6),age:Vt(0,20),shy:0,fade:0,up:!1,hidden:!1,veil:!!n.hidden&&!It.log[n.id],...i}}function Fx(){for(let n=0;n<17;n++)Ox();for(let n of C.fish)n.fade=1;for(let n=1;n<=8;n++)Eh(()=>Xh(n))}Fx();function wd(n,t,e,i,s,r=1.8){let o=Math.atan2(e-n.z,t-n.x),a=Math.hypot(t-n.x,e-n.z),l=Ce(pa(n.head,o),-r*s,r*s);n.head+=l,n.bend+=(Ce(-l/Math.max(s,1e-4)*.45,-.9,.9)-n.bend)*Math.min(1,s*5);let c=.35+.65*Math.max(0,Math.cos(pa(n.head,o)));n.v+=(Math.min(i,a*1.6)*c-n.v)*Math.min(1,s*3);let h=n.x+Math.cos(n.head)*n.v*s,u=n.z+Math.sin(n.head)*n.v*s;yn(h,u)>.1?(n.x=h,n.z=u):(n.head+=s*2.6,n.v*=.9,n.mode==="swim"&&(n.goal={x:1,z:0})),n.swim+=s*(2.5+n.v*5)}var zx=n=>Math.cos(n.head)*n.len/2/ol,Hx=n=>Math.sin(n.head)*n.len*bi/2/ol/vh;function tE(n){let t=C.lure,e=C.state==="water";for(let s of C.fish)if(s.age+=n,s.shy=Math.max(0,s.shy-n),s.fade=Ce(s.fade+(s.leaving?-n*.5:n*.6),0,1),!(s.hooked||s.landed)){if(s.jump){nE(s,n);continue}if(s.mode==="swim")s.up=!1,((s.t-=n)<0||Math.hypot(s.goal.x-s.x,s.goal.z-s.z)<.4)&&(s.t=Vt(4,9),s.goal=ma(s.sp,Math.random()<.7?s:null),!s.pet&&(s.age>80||Dl(s.sp,Ji(ve.hour),ve.weather)<.1)&&(s.leaving=!0)),wd(s,s.goal.x,s.goal.z,.42+.3*s.sp.power,n,1.3);else if(s.mode==="flee")s.up=!1,wd(s,s.goal.x,s.goal.z,4,n,6),(s.t-=n)<0&&(s.mode="swim");else if(!e)s.mode="swim",C.suitor===s&&(C.suitor=null);else if(s.mode==="curious"){let r=t.x-s.x,o=t.z-s.z,a=Math.hypot(r,o),l=Math.atan2(o,r),c=s.len/2/ol*Math.hypot(Math.cos(l),Math.sin(l)*bi/vh)+.25;if(s.up=a<1.8,s.chase=(s.chase||0)+n,a>c)wd(s,t.x,t.z,1.7,n,3.4);else{let h=a<.2?0:pa(s.head,l);s.head+=Ce(h,-3.4*n,3.4*n),s.v=0,s.swim+=n*4,Math.abs(h)<.5&&(s.mode="nibble",s.n=1+Math.floor(Math.random()*2.6),s.t=Vt(.4,.8))}s.mode==="curious"&&s.chase>12&&(s.mode="swim",s.shy=6,C.suitor=null)}else{let r=1-Math.exp(-n*7);s.up=!0,s.v=0,s.bend*=.95,s.x+=(t.x-zx(s)-s.x)*r,s.z+=(t.z-Hx(s)-s.z)*r,s.t-=n,s.swim+=n*(s.mode==="bite"?14:4),s.mode==="nibble"?s.t<0&&(s.n-- >0?(s.t=Vt(.45,.9),t.dip=.22,Jt.nibble(),re.ripple(t.x,t.z,.45)):(s.mode="bite",s.t=1.4,s.fresh=.18,Jt.bite(),cn(t.x,t.z,.35))):(s.fresh-=n,C.pressed||C.down&&s.fresh<0?iE(s):s.t<0&&(Ud(s),C.suitor=null))}}C.fish=C.fish.filter(s=>!s.landed&&!(s.leaving&&s.fade<=0));let i=C.fish.reduce((s,r)=>s+(r.who?1:0),0);if(C.fish.length-i<17-(i>>1)&&Math.random()<n*.7&&Ox(),(C.koiT-=n)<0&&(C.koiT=15,Xh()),(C.jump-=n)<0){C.jump=Vt(6,15);let s=C.fish.filter(l=>l.mode==="swim"&&l.fade>.9&&!l.leaving&&!l.sp.shape.eel&&!Gs.has(l.sp.id)&&yn(l.x,l.z)>.3),r=s.map(l=>l.sp.leap?2:1),o=Math.random()*r.reduce((l,c)=>l+c,0),a=s[r.findIndex(l=>(o-=l)<=0)];a&&ve.cur.storm<.5&&(a.jump={t:0,dir:Math.cos(a.head)<0?-1:1,x:a.x,z:a.z},a.hidden=!0,cn(a.x,a.z,.45),Jt.plop(.35))}if(be()==="valley"&&(C.climb-=n)<0&&(C.climb=Vt(26,60),ve.cur.storm<.5&&Gx()),e&&!C.suitor){C.wait+=n;let s=C.auto?58:8,r=C.auto?eE[be()]:1,o=C.wait>s?30:3.3,a=null,l=o;for(let c of C.fish){if(c.mode!=="swim"||c.shy>0||c.leaving||c.jump)continue;let h=Math.hypot(c.x-t.x,c.z-t.z);h<l&&(C.wait>s||Math.random()<r*n*(C.st<2.5?1.2:.7)*(1.15-c.sp.star*.15))&&(a=c,l=h)}a&&(a.mode="curious",a.chase=0,C.suitor=a,C.wait=0)}}var eE={lake:.013,valley:.021},Oh=1,Vx=40;function Gx(n=null){if(!n){let s=Fn.filter(o=>o.leap&&(o.at||[]).includes("valley")).map(o=>[o,Dl(o,Ji(ve.hour),ve.weather)]),r=Math.random()*s.reduce((o,a)=>o+a[1],0);n=(s.find(([,o])=>(r-=o)<=0)||s[0])[0]}let t=Vt(Xe.x[0]+.9,Xe.x[1]-.7),e=jn(t),i=Kh(n,ya(),{x:t,z:e-2});Object.assign(i,{fade:1,hidden:!0,x:t-.8,z:e-Vt(1.7,2.4)}),i.jump={t:0,dir:-1,climb:!0,from:[t,-2.1,e+.75],to:[i.x,0,i.z]},C.fish.push(i)}var Wx=({from:n,to:t},e)=>Pe(n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e+7.2*e*(1-e),n[2]+(t[2]-n[2])*e),qx=1.35;function nE(n,t){let e=n.jump;if(e.t+=t,e.climb){let o=Math.min(1,e.t/qx),[a,l]=Wx(e,o);o<.9&&Tn.drip(a+n.len*.3,l+n.len*.2,5,14,l+60,o<.45?6:2),o>.93&&!e.hit&&(e.hit=!0,cn(n.x,n.z,1),Jt.plop(.45)),o>=1&&(n.jump=null,n.hidden=!1,n.head=Math.PI*1.1,n.v=1.2);return}n.x=e.x+e.dir*2.1*Math.min(1,e.t/Oh),yn(n.x,n.z)<.1&&(e.x+=e.dir*-.4,n.x=e.x);let i=Math.min(1,e.t/Oh),[s,r]=Pe(n.x,0,n.z);i>.8&&!e.hit&&(e.hit=!0,cn(n.x,n.z,.9),Jt.plop(.5)),i<.85&&Tn.drip(s-e.dir*n.len*.25,r-$r(i,Vx),-e.dir*6,8,r,i<.4?4:2),e.t>=Oh&&(n.jump=null,n.hidden=!1,n.head=e.dir>0?0:Math.PI,n.v=1)}function Ud(n){n.mode="flee",n.t=1.5,n.shy=14,n.goal=ma(n.sp),n.head+=Math.PI*.6}function iE(n){n.hooked=!0,n.mode="hooked",C.suitor=null,C.fight={f:n,stamina:1,run:!0,t:Vt(.5,.9),tension:.25,clickT:0,splashT:0,sway:Vt(0,6)},C.shake=.2,C.auto||Sd("bite"),cn(n.x,n.z,.8),Jt.drag(),vn("fight")}function sE(n){n.hooked=!1,Ud(n),C.fight=null,Jt.snap(),cn(n.x,n.z,.8),vn("lost")}function rE(n){let t=C.ai,e=C.down;t.t-=n;let i=!1;if(C.state==="idle"){if(t.t<0){let s=C.fish.filter(o=>o.mode==="swim"&&o.fade>.8&&!o.leaving&&o.shy<=0),r=s[Math.floor(Math.random()*s.length)];Object.assign(C.aim,Tx()?{x:Vt(-3.6,2.4),z:Vt(-3,.6)}:r?{x:r.x+Vt(-.9,.9),z:r.z+Vt(-.9,.9)}:{x:Vt(-6,8),z:Vt(-7,5)},{key:!1}),t.hold=.7,i=!0}}else C.state==="charge"?i=(t.hold-=n)>0:C.state==="water"?i=C.suitor?C.suitor.mode==="bite"&&C.suitor.t<1:C.st>t.move||C.st>2&&Tx()&&yn(C.lure.x,C.lure.z)<=.35:C.state==="fight"||C.state==="duel"?i=!C.fight.run&&C.fight.tension<.75:C.state==="card"&&(i=C.st>(C.hold?45:5));C.state==="fly"&&(t.move=Vt(26,70)),C.state!=="idle"&&C.state!=="charge"&&(t.t=Vt(1.4,3.5)),C.down=i,i&&!e&&(C.pressed=!0),!i&&e&&(C.released=!0)}var Qh=()=>performance.now()-hn.any<9e4,oE=n=>(n.charCodeAt(n.length-1)-44032)%28?"이":"가",Rd=[[7.4,-1.6],[5,-3],[7.8,1.8],[3.6,3.2]],Ex=[[-4,.4],[-2.4,2.8],[-3.4,-2]],Cd=n=>{let[t,e]=n[Math.floor(Math.random()*n.length)];return{x:t+Vt(-.8,.8),z:e+Vt(-.6,.6)}};function Fh(n,t=!1){let e=Bi(be()),i=n==="stalk"?C.lure.x>.5?-1:1:Math.random()<.5?-1:1,s=n==="stalk"?Ce(C.lure.x+i*10.5,-11.5,11.5):i*11.4,r=n==="stalk"?Ce(C.lure.z+Vt(-2.6,1),-4.6,2.4):Vt(-3.6,.4),o=n==="stalk"?[]:[{x:i*4,z:Vt(-3,1.8)},{x:-i*3.5,z:Vt(-3.2,1.6)},{x:-i*13.5,z:Vt(-3,.6)}],a=o[0]||C.lure,l=Math.atan2(a.z-r,a.x-s),[c,h]=Pe(s,0,r);C.big={id:e.id,lord:e,mode:n,drop:t,x:s,z:r,a:l,v:1,t:0,phase:Vt(0,6),fade:0,rise:0,path:o,scareT:0,wakeT:1.5,body:_x(e.id,c,h,Math.atan2(Math.sin(l)*vh/bi,Math.cos(l)))},n==="stalk"&&(C.suitor={mode:"curious",giant:!0}),Jt.deep()}function Vh(n,t,e,i,s){n.a+=Ce(pa(n.a,Math.atan2(t.z-n.z,t.x-n.x)),-s*i,s*i),n.v+=(e-n.v)*Math.min(1,i*1.7),n.x=Ce(n.x+Math.cos(n.a)*n.v*i,-13.5,13.5),n.z=Ce(n.z+Math.sin(n.a)*n.v*i,n.mode==="duel"?-3:-7.5,n.mode==="duel"?3.9:5.4),n.phase+=i*(1.1+n.v*1.5),n.body.move(...Pe(n.x,0,n.z))}function aE(n,t){for(let e of C.fish)e.mode==="swim"&&!e.jump&&!e.landed&&Math.hypot(e.x-n.x,(e.z-n.z)*1.3)<t&&(Ud(e),e.shy=6)}var Sx=n=>{let[t,e]=n.body.at(.94),[i,s]=Ns(t,e);return{x:i,z:s}};function yl(n){n.mode="dive",n.body.lift=!1,C.slap=null,C.suitor?.giant&&(C.suitor=null)}var Tx=()=>{let n=It.lord[Bi(be()).id];return n.found>=Je&&Vl(n)&&(n.hp>ys||Qh())};function lE(n){let t=Bi(be()),e=It.lord[t.id],i=C.big;if(!i&&C.state!=="triumph"&&C.state!=="duel"){uu(e,n);let r=C.state==="idle"||C.state==="water";Vl(e)&&!C.float&&e.found<Je&&r?Fh("pass",!0):Vl(e)&&e.found>=Je&&C.state==="water"&&!C.suitor&&C.st>2.5&&yn(C.lure.x,C.lure.z)>.35&&(e.hp>ys||Qh())?Fh("stalk"):(C.passT-=n)<0&&r&&Fh("pass"),i=C.big}if(i){if(i.t+=n,(i.scareT-=n)<0&&(i.scareT=.35,aE(i,i.mode==="duel"?3.4:2.3)),(i.wakeT-=n)<0&&i.fade>.5&&(i.wakeT=i.mode==="duel"?.5:1.7,re.ripple(i.x,i.z,1.3)),i.mode==="pass"){if(i.fade=Math.min(1,i.fade+n*.3),Vh(i,i.path[0],1.55,n,.45),Math.hypot(i.path[0].x-i.x,i.path[0].z-i.z)<1.3&&i.path.length>1&&i.path.shift(),i.path.length===1&&!i.told&&(i.told=!0,e.seen++||Gt.toast({lord:t.id,title:"커다란 그림자",sub:"방금 그건 뭐였을까요?"}),i.drop)){let[r,o]=i.body.at(.75),[a,l]=Ns(r,o);C.float={lord:t,i:e.found,x:Ce(a,-9,9),z:Ce(l,-5,4),t:0}}(i.leave||Math.abs(i.x)>11&&i.path.length===1||i.t>45)&&(i.mode="dive")}else i.mode==="stalk"||i.mode==="taste"?cE(i,n):i.mode==="dive"&&(Vh(i,{x:i.x+Math.cos(i.a)*5,z:i.z+Math.sin(i.a)*2},1.7,n,.5),i.rise=Math.max(0,i.rise-n*.7),i.rise<.25&&(i.fade-=n*.34),i.fade<=0&&(C.big=null,C.passT=Vt(230,460)));C.big&&i.body.pose(...Pe(i.x,0,i.z),i.phase,C.t)}let s=C.float;if(s&&(s.t+=n,s.t>1&&s.t<9&&Math.random()<n*.9&&re.ripple(s.x,s.z,.5),s.t>1&&s.t-n<=1&&(cn(s.x,s.z,.4),Jt.plop(.5)),s.t>10.2)){let r=fu(e),[o,a]=Pe(ti.x,Me.y+.4,ti.z);C.float=null,C.passT=Math.max(C.passT,Vt(200,380)),un(),Jt.caught(1),Tn.glitter(o,a,40),r>=0&&Gt.toast({trace:[t.id,r],title:t.traces[r][0],sub:`${t.title}이 남긴 흔적`,tag:`${e.found}/${Je}`}),e.found===Je&&setTimeout(()=>{Gt.toast({lord:t.id,clear:!0,title:`${t.title} ${t.name}`,sub:"드디어 정체가 드러났어요"}),Jt.caught(3)},2200)}}function cE(n,t){let e=C.lure,i=Math.hypot(e.x-n.x,e.z-n.z),s=It.lord[n.id],r=C.suitor;if(C.state!=="water"||!r?.giant)return s.wait=Math.max(0,_i(s)-90),yl(n);if(n.fade=Math.min(1,n.fade+t*.35),n.mode==="stalk"){if(n.rise+=((i<4?.38:0)-n.rise)*Math.min(1,t*.8),n.t>45)return s.wait=Math.max(0,_i(s)-20),yl(n);if(i>.4){let o=Math.abs(pa(n.a,Math.atan2(e.z-n.z,e.x-n.x)));return Vh(n,e,(i<2.6?.9:2.2)*(o>.5?.35:1),t,i<2.6?2:1.3)}n.mode="taste",n.n=2,n.w=.8;return}if(n.phase+=t*1.4,n.w-=t,r.mode!=="bite"){if(n.w>0)return;if(n.n-- >0){n.w=Vt(.7,1.1),e.dip=.35,Jt.nibble(),Jt.thump(),re.ripple(e.x,e.z,1.3);return}Object.assign(r,{mode:"bite",t:2.4}),Jt.bite(),Jt.wave(.5),cn(e.x,e.z,.9)}else r.t-=t,C.pressed||C.down&&r.t<2.1?hE(n,s):r.t<0&&(s.wait=Math.max(0,_i(s)-120),yl(n))}function hE(n,t){C.suitor=null,n.mode="duel",n.duel={t:0,max:C.auto?Vt(16,20):27,from:t.hp,sure:Qh(),goal:Cd(Rd),slapT:1.2},C.fight={f:n,stamina:1,run:!0,t:1.7,tension:.25,clickT:0,splashT:0,sway:0},C.shake=.4;for(let e=0;e<3;e++)cn(n.x+Vt(-.6,.6),n.z+Vt(-.3,.3),1);Jt.wave(.8),Jt.drag(),Gt.boss({name:n.lord.name,title:n.lord.title,hp:t.hp,from:t.hp}),vn("duel")}function uE(n,t,e){let i=It.lord[n.id],s=n.duel,r=C.lure,o=.55+.45*(i.hp/100);s.t+=e,(s.sure||Qh())&&(s.sure=!0),(t.t-=e)<0&&(t.run=!t.run&&Math.random()<.85,t.t=t.run?Vt(1.1,2):Vt(1.9,3),s.goal=Cd(t.run?Rd:Ex),t.run&&(C.shake=.25,cn(n.x,n.z,1.2),Jt.drag(),Jt.wave(.45)));let a=0;if(C.down&&!t.run?(a=C.auto?1.05:2.2,t.tension+=(.5-t.tension)*Math.min(1,e*1.4)):C.down?(a=.5,t.tension+=e*.6):(a=t.run?.35:0,t.tension-=e*(t.run?.55:.9)),t.tension=Ce(t.tension,.08,1),i.hp=Math.max(0,i.hp-a*e),i.hp<=0&&!s.sure&&(i.hp=ys),n.rise+=((t.run?.97:.86)-n.rise)*Math.min(1,e*1.5),n.fade=Math.min(1,n.fade+e),Math.hypot(s.goal.x-n.x,s.goal.z-n.z)<1.4&&(s.goal=Cd(t.run?Rd:Ex)),Vh(n,s.goal,t.run?4.6*o:C.down?2.2:1,e,t.run?1.15:.85),r.x=n.x,r.z=n.z,(t.clickT-=e)<0&&(t.clickT=t.run?.05:.09,t.run?Jt.drag():C.down&&Jt.reel()),(t.splashT-=e)<0&&(t.splashT=t.run?.2:.7,t.run&&cn(n.x,n.z,.7)),(s.slapT-=e)<0&&!C.slap){let u=Sx(n),[f,m]=Pe(u.x,0,u.z);s.slapT=Vt(1.5,3.2)*(t.run?.7:1.3),f>90&&f<550&&yn(u.x,u.z)>.2&&(C.slap={id:n.id,t:0,x:f,y:m,dir:Math.cos(n.a)>0?1:-1,high:t.run?1:.7},cn(u.x,u.z,.8),Jt.thump())}if(Gt.boss({name:n.lord.name,title:n.lord.title,hp:i.hp,from:s.from}),i.hp<=0)return C.fight=null,yl(n),Gt.boss(null),C.show={id:n.id,t:0,replay:!1,dir:n.x>0?-1:1},C.down=!1,vn("triumph");if(t.tension<1&&s.t<s.max)return;let l=Math.max(1,Math.round(s.from-i.hp)),c=i.hp<=ys,h=Sx(n);i.wait=0,C.fight=null,Jt.snap(),Jt.wave(.7),cn(h.x,h.z,1.3),cn(n.x,n.z,1),yl(n),Gt.boss(null),un(),Gt.toast({lord:n.id,clear:!0,title:c?`${n.lord.name}${oE(n.lord.name)} 거의 지쳤어요`:`${n.lord.name}의 기운을 ${l} 뺐어요`,sub:c?"곁에 있으면 곧 다시 올라와요":`줄을 끊고 달아났어요 · 남은 기운 ${Math.ceil(i.hp)}`}),vn("lost")}var gl=1.25,Yx=n=>{let t=Ce(n.t/gl,0,1);return t<.55?Math.sin(t/.55*1.57):Math.max(0,Math.cos((t-.55)/.45*1.57))**.7};function fE(n){let t=C.slap;if(!t)return;let e=t.t,i=Yx(t),s=C.big?.body;if(t.t+=n,s&&(s.lift=t.t<gl,[t.x,t.y]=s.at(.86)),t.t>=gl){C.slap=null;return}if(e<gl*.86&&t.t>=gl*.86){for(let a=0;a<3;a++)Tn.splash(t.x+Vt(-14,14),t.y+Vt(-3,3),t.high*Vt(.8,1.2));let[r,o]=Ns(t.x,t.y);re.splash(r,o,1.2),C.shake=Math.max(C.shake,.2),Jt.wave(.45)}Math.random()<n*34&&Tn.drip(t.x+Vt(-14,14),t.y-Vt(10,60)*i*t.high,0,4,t.y,2)}function dE(){let n=C.slap,t=n&&hd(n.id,ud-1);if(!t)return;let e=n.dir>0?t.x-t.tail:t.tail-t.x,i=Yx(n);Qx(t,n.x+e,n.y+t.y-74*i*n.high,n.dir,n.y)}var mr=1.4,ca=2.7,pE=1.5;function ua(n){let t=n+.42*Math.sin(n*Math.PI*2)/(Math.PI*2),e=C.show.dir,i=Pe(0,0,-.4)[1],s=Math.sin(t*Math.PI)*268-118;return[320+e*(t-.5)*236,i-s,Math.atan2(Math.cos(t*Math.PI)*Math.PI*268,236)*180/Math.PI,i]}function mE(n){let t=C.show,e=t.t;t.t+=n;let i=u=>e<u&&t.t>=u,[s,r,,o]=ua(Ce((t.t-mr)/ca,0,1)),a=(u,f,m)=>{for(let g=0;g<m;g++)Tn.splash(u+Vt(-34,34),o+Vt(-5,6),f*Vt(.7,1.1));for(let g=0;g<4;g++){let[x,p]=Ns(u+Vt(-40,40),o+Vt(-6,6));re.splash(x,p,1.3)}C.shake=.5,Jt.wave(1)};t.t<mr&&(Math.random()<n*26&&Tn.bubbles(ua(.03)[0]+Vt(-26,26),o+Vt(-8,8),3),i(.5)&&Jt.deep()),i(mr+.12)&&a(ua(.05)[0],1.5,5);let l=(t.t-mr)/ca;if(l>.1&&l<.95)for(let u=n*90;u>0;u--)Math.random()<u&&Tn.drip(s+Vt(-95,95),r+Vt(-20,34),0,6,o,1);if(i(mr+ca*.42)&&(Tn.glitter(s,r,90),t.replay||Jt.caught(4)),i(mr+ca*.86)&&a(ua(.94)[0],1.7,6),t.t<mr+ca+pE)return;if(C.show=null,C.big=null,C.passT=Vt(230,460),t.replay)return C.auto=kd(),C.ai.t=1.5,vn("idle");let c=lo[t.id],h=dp(It,c);if(un(),Fs(),Jt.coin(!0),Jt.meow(),C.gain={n:5,t:0},C.auto)return Gt.toast({lord:c.id,clear:!0,title:`${c.title} ${c.name}`,sub:`${h.cm.toFixed(1)}cm · 어탁을 수첩에 담았어요`,coins:h.coins,hot:!0,tag:h.first?"잡았다!":h.isBest?"최고!":""}),h.first&&h.lines.slice(0,-1).forEach((u,f)=>setTimeout(()=>Gt.toast({lord:c.id,clear:!0,title:`${c.name}의 선물`,sub:u,hot:!0}),1600*(f+1))),C.ai.t=3,vn("idle");C.hold=!0,Gt.trophy(c,It.lord[c.id],h),vn("card")}function Xx(){let n=C.fight,t=C.big&&It.lord[C.big.id];n&&n.f.hooked&&Object.assign(n.f,{hooked:!1,mode:"swim",shy:8}),t&&C.big.mode!=="pass"&&C.big.mode!=="dive"&&(t.wait=Math.max(0,_i(t)-120)),Object.assign(C,{fight:null,suitor:null,big:null,slap:null,show:null,land:null,hold:!1,down:!1});for(let e of C.fish)(e.mode==="curious"||e.mode==="nibble"||e.mode==="bite")&&(e.mode="swim");Gt.boss(null)}function Kx(n){Xx(),C.float=null,Gt.closeCard(),C.show={id:n,t:0,replay:!0,dir:Math.random()<.5?-1:1},hn.any=performance.now(),vn("triumph")}var Gh=document.createElement("canvas");Gh.width=Gh.height=420;function gE(){let n=C.show,t=n?(n.t-mr)/ca:-1;if(t<0||t>1)return;let[e,i,s,r]=ua(t),o=[68,46,22,-4,-30,-54,-72],a=o.reduce((c,h,u)=>Math.abs(h-s)<Math.abs(o[c]-s)?u:c,0),l=hd(n.id,Math.min(ud-1,a));l&&Qx(l,e,i,n.dir,r)}function Qx(n,t,e,i,s){let r=Gh.getContext("2d",{willReadFrequently:!0}),o=Math.round(e)-n.y,a=Math.min(n.h,Math.round(s)-o),l=Math.round(t)-(i>0?n.x:n.w-n.x);if(a<=0)return;r.clearRect(0,0,420,420),r.save(),i<0&&(r.translate(n.w,0),r.scale(-1,1)),r.drawImage(n.im,0,0),r.restore();let c=.52*ve.night+.12*ve.cur.clouds;if(c>.02&&(r.globalCompositeOperation="source-atop",r.fillStyle=`rgba(14,26,60,${c})`,r.fillRect(0,0,n.w,n.h),r.globalCompositeOperation="source-over"),Se.drawImage(Gh,0,0,n.w,a,l,o,n.w,a),a<n.h){let h=r.getImageData(0,a-1,n.w,1).data;for(let u=0;u<n.w;u++)if(h[u*4+3])for(let f=0;f<4;f++)Wh(l+u+Math.random()*10-5,s-3+Math.random()*7,Math.random()<.65?"#ffffff":"#b9e6ea")}}function xE(n){let t=C.float;if(!t||t.t<1)return;let e=Gt.trace(t.lord.id,t.i);if(!e)return;let[i,s]=Pe(t.x,0,t.z),r=Ce((t.t-9.3)/.9,0,1),o=yE((t.t-1)/.7);if(r<=0){let l=Math.round(15*o+Math.sin(C.t*2.1)*1);Se.fillStyle="rgba(10,34,44,.3)",Se.fillRect(Math.round(i)-8,Math.round(s)+1,16,2),Se.drawImage(e,0,0,30,l*1.5,Math.round(i)-20/2,Math.round(s)-l,20,l),Se.fillStyle="rgba(232,248,246,.8)";for(let c=0;c<7;c++)Se.fillRect(Math.round(i+Math.sin(C.t*1.7+c*2.1)*10),Math.round(s+Math.cos(C.t*1.3+c)*1.4),2,1);if(Math.sin(C.t*3)>.4)for(let[c,h]of[[-9,-14],[10,-9],[3,-19]])Se.fillStyle="#fff3b8",Se.fillRect(Math.round(i+c),Math.round(s+h),1,1)}else{let[a,l]=Pe(ti.x,Me.y+.3,ti.z),c=i+(a-i)*r,h=s-8+(l-s+8)*r-$r(r,60);zh(n.tx,n.ty,(n.tx+c)/2,(n.ty+h)/2,c,h-6,"rgba(240,246,238,.6)"),Se.drawImage(e,Math.round(c)-10,Math.round(h)-10,20,20)}}var yE=n=>(n=Ce(n,0,1),n*n*(3-2*n));function AE(n,t){let e=rp(It,n,t),i=e.koi;return i.i&&(Px[i.i]=C.t+90),Fs(),{...e,rare:(fi[Mn(i.g)]?.star||0)>3,line:e.again?`호수에 놓아준 아이예요${e.up>=.1?` · ${e.up.toFixed(1)}cm 자랐어요`:""}`:{yard:"마당 연못이 있으면 데려올 수 있어요",same:"같은 색이 여섯 마리나 있어서 보내 주었어요",full:"보관함까지 가득 차서 보내 주었어요",box:"보관함에 넣어 두었어요","":"마당 연못으로 데려왔어요"}[e.why],tag:e.isNew?"새 무늬!":e.again?"다시 만났어요":""}}var Md=1.75;function Jx(){let[n,t,e]=re.hand(),i=C.rod*Math.PI/180,s=Math.cos(re.yaw),r=-Math.sin(re.yaw),o=h=>Pe(n+Math.cos(i)*Md*h*s,t+Math.sin(i)*Md*h,e+Math.cos(i)*Md*h*r),a=o(0),l=o(.6),c=o(1);return{hx:a[0],hy:a[1],mx:l[0],my:l[1],tx:c[0]+C.bend*5*Math.sign(s||1),ty:c[1]+C.bend*15}}var $r=(n,t)=>Math.sin(n*Math.PI)*t;function Zx(n){C.t+=n,C.st+=n,C.auto&&rE(n);let t=C.lure,e=55,i=.25,s=0,r=.05,o=0,a={x:1,z:.3};switch(t.dip=Math.max(0,(t.dip||0)-n),C.state){case"idle":C.pressed&&vn("charge");break;case"charge":{if(C.aim.key){let f=C.st*.9;Object.assign(C.aim,{x:.6+Math.sin(f-1.2)*9,z:-1+Math.sin(f*1.7)*6})}C.to=J3(C.aim.x,C.aim.z),a=C.to;let u=Ce(C.st/.35,0,1);e=60+u*58,i=.4+u,s=u*.8,!C.down&&C.st>.22&&(C.from=null,Jt.cast(),vn("fly"));break}case"fly":{a=C.to,e=24,i=-.05,s=-.8,o=1;let u=.45+yd(C.to)*.032,f=Ce((C.st-.13)/u,0,1);if(C.st>.13&&!C.from){let m=Jx();C.from=[m.tx,m.ty]}t.k=f,f>=1&&(Object.assign(t,{x:C.to.x,z:C.to.z}),cn(t.x,t.z,.5),Jt.plop(),C.auto||Sd("aim"),C.wait=0,C.pressed=!1,vn("water"));break}case"water":{a=t,e=34+(C.down?8:0),r=C.down?.2:.05,i=.05,o=.7;let u=C.suitor&&(C.suitor.mode==="nibble"||C.suitor.mode==="bite");if(u)o=1,r=C.suitor.mode==="bite"?.6:.15;else if(C.down&&C.st>.25){let f=yd(t)||1,m=2.5*n;t.x+=(Me.x-t.x)/f*m,t.z+=(Me.z-t.z)/f*m,(C.reelT-=n)<0&&(C.reelT=.09,Jt.reel(),Math.random()<.25&&re.ripple(t.x,t.z,.35))}yd(t)<1.15&&!u&&(C.suitor=null,vn("idle"));break}case"fight":{let u=C.fight,f=u.f,m=f.sp.power,g=u.run;u.t-=n,u.t<0&&(u.run=!g&&Math.random()<.4+.6*u.stamina,u.t=u.run?Vt(.7,1.3)*(.6+.4*m)*(.55+.45*u.stamina):Vt(1.3,2.3),u.run&&(C.shake=.14,u.sway=Vt(-1,1),cn(f.x,f.z,.7)));let x=Me.x+.3-f.x,p=Me.z-.1-f.z,d=Math.hypot(x,p)||1,w=Math.atan2(p,x),y=0,v=w;C.down&&!g?(y=3.2/(.6+.4*m),u.tension+=(.42-u.tension)*Math.min(1,n*1.6),u.stamina-=n*.13/m):C.down?(y=.6,v=w+Math.PI,u.tension+=n*(.5+.32*m)*(C.st<1.2?.3:1),u.stamina-=n*.2):g?(y=1.7*m*(.5+.5*u.stamina),v=w+Math.PI+u.sway+Math.sin(C.t*4)*.5,u.tension-=n*.75,u.stamina-=n*.12):(y=.3,v=w+Math.PI,u.tension-=n*1.1),u.tension=Ce(u.tension,.08,1),u.stamina=Math.max(0,u.stamina);let E=f.x+Math.cos(v)*y*n,_=f.z+Math.sin(v)*y*n;(yn(E,_)>.1||de(E,_)<de(f.x,f.z)||C.down&&!g)&&(f.x=E,f.z=_);let S=g?v:w,k=Ce(pa(f.head,S),-n*9,n*9);f.head+=k+(g?Math.sin(C.t*24)*.09:Math.sin(C.t*9)*.02),f.bend=Math.sin(C.t*(g?17:7))*(g?.8:.3),f.swim+=n*(g?20:8),f.up=!0,t.x=f.x+zx(f),t.z=f.z+Hx(f),(u.clickT-=n)<0&&(u.clickT=g?.05:.09,g?Jt.drag():C.down&&Jt.reel()),(u.splashT-=n)<0&&(u.splashT=g?.28:.6,g?cn(f.x,f.z,.45):re.ripple(f.x,f.z,.8)),a=f,e=50+(C.down?12:0),r=.35+u.tension*.8+(g?Math.sin(C.t*34)*.06:0),i=.25+u.tension*.3,s=.35+u.tension*.9,o=1,u.tension>=1?sE(f):d<1.35&&(f.landed=!0,C.fight=null,cn(f.x,f.z,1),Jt.plop(1.4),C.auto||Sd("fight"),C.land={sp:f.sp,who:f.who,veil:f.veil,cm:f.cm,at:Pe(f.x,0,f.z),len:Math.round(f.len*1.05)},vn("land"));break}case"land":if(e=68,r=.15,i=.6,o=1,C.happy=Ce(C.st*2,0,1),C.st<.8){let u=C.st/.8,[f,m]=Pe(ti.x,Me.y+.2,ti.z),[g,x]=C.land.at;Tn.drip(g+(f-g)*u,x+(m-x)*u-$r(u,40),10,5,x+(m-x)*u+4,5)}if(C.st>.95){let{sp:u,cm:f,who:m}=C.land,g=m?AE(m,f):po(It,u,f);un(),Pd();{let[x,p]=Pe(Me.x-.6,Me.y+.9,Me.z);Tn.glitter(x,p,50+u.star*35+(g.crown?60:0))}C.gain={n:g.coins,t:0},Jt.caught(u.star),Jt.coin(),Jt.meow(),!C.auto&&!Rn.mini?(Gt.card(u,f,g),vn("card")):(Gt.toast({...m?{koi:u.genes}:{fish:u.id},title:u.name,sub:`${f.toFixed(1)}cm`,coins:g.coins,crown:g.crown,hot:g.isNew||g.crown||g.rare,tag:g.tag||(g.isNew?u.hidden?"히든!":"처음!":g.isBest?"최고!":"")}),C.land=null,C.ai.t=Vt(2,4.5),vn("idle"))}break;case"card":C.happy=Math.max(0,1-C.st*.5),e=60,C.pressed&&C.st>(C.hold?1.2:.4)&&(Gt.closeCard(),C.land=null,C.hold=!1,C.ai.t=1.4,vn("idle"));break;case"duel":{let u=C.big,f=C.fight,m=f.run;a=u,e=46+(C.down?10:0),r=.75+f.tension*.7+(m?Math.sin(C.t*34)*.1:0),i=.45+f.tension*.3,s=.7+f.tension,o=1,uE(u,f,n);break}case"triumph":e=68,i=.6,o=1,C.happy=Ce((C.st-2)*2,0,1),mE(n);break;case"lost":e=60,r=-.1*Math.max(0,1-C.st*2),C.st>1.1&&vn("idle");break}lE(n),fE(n),tE(n);let l=u=>1-Math.exp(-n*u);C.rod+=(e-C.rod)*l(C.state==="fly"?26:9),C.bend+=(r-C.bend)*l(12),C.shake=Math.max(0,C.shake-n),re.sights.near&&(o=1);let h=C.state==="idle"||C.state==="triumph"||C.state==="land"||C.state==="card"||C.state==="lost"?.12:-Math.atan2(a.z-Me.z,a.x-Me.x);if(re.pose({arm:i,lean:s,look:o,yaw:h,happy:C.state==="land"||C.state==="card"||C.state==="triumph"?C.happy:0,back:re.sights.near}),(C.skyT-=n)<0){let u=Math.random();re.changeSky(u<.46?"clear":u<.64?"cloudy":u<.82?"rain":u<.91?"snow":"fog"),C.skyT=Vt(110,200)}if(re.update(n),re.sights.update(n,u=>!!It.sights[u],(u,f)=>{C.shot=[u,f]}),re.sights.gust&&Tn.gust(re.sights.gust,n),Tn.update(n,ve,re.wind),C.fight?.run&&Math.random()<n*40){let[u,f]=Pe(C.fight.f.x,0,C.fight.f.z);Tn.drip(u,f-1,0,-38,f,3)}Jt.update(n,ve),C.pressed=C.released=!1}var Wh=(n,t,e,i=1)=>{Se.fillStyle=e,Se.fillRect(Math.round(n),Math.round(t),i,i)};function bd(n,t,e,i,s,r=1){let o=Math.max(1,Math.ceil(Math.max(Math.abs(e-n),Math.abs(i-t))));Se.fillStyle=s;for(let a=0;a<=o;a++)Se.fillRect(Math.round(n+(e-n)*a/o),Math.round(t+(i-t)*a/o),r,r)}function zh(n,t,e,i,s,r,o){let a=Math.ceil(Math.hypot(s-n,r-t)*1.3)+8,l=new Set;Se.fillStyle=o;for(let c=0;c<=a;c++){let h=c/a,u=1-h,f=Math.round(u*u*n+2*u*h*e+h*h*s),m=Math.round(u*u*t+2*u*h*i+h*h*r),g=m*1e3+f;l.has(g)||(l.add(g),Se.fillRect(f,m,1,1))}}var Nh=(n,t,e)=>`rgb(${n.map((i,s)=>Math.round(i+(t[s]-i)*e)).join(",")})`,Bh=new Map,_d="#10242e";function Ed(n,t,e,i,s,r,o,a,l=null,c=null){let h=Math.round(s*8)/8,u=Math.round(r*4)/4,f=Math.round(o*2)/2,m=[n.id,t,h,u,f,a,c].join(),g=Bh.get(m);g||(Bh.size>80&&Bh.clear(),Bh.set(m,g=Q1(n,t,{angle:h,flex:u,wag:f,flip:a,flat:c})));let x=Math.round(e)-g.cx,p=Math.round(i)-g.cy,d=l===null?g.height:Math.min(g.height,Math.round(l)-p);if(!(d<=0)&&(Se.drawImage(g,0,0,g.width,d,x,p,g.width,d),d<g.height)){let w=g.getContext("2d").getImageData(0,d-1,g.width,1).data;for(let y=0;y<g.width;y++)if(w[y*4+3])for(let v=0;v<3;v++)Wh(x+y+Math.random()*6-3,p+d-2+Math.random()*4,Math.random()<.6?"#ffffff":"#b9e6ea")}}function vE(){Se.clearRect(0,0,cs,Os);let n=C.lure,t=.45+.55*ve.daylight,e=Jx();for(let h of C.fish)if(h.jump?.climb){let u=Ce(h.jump.t/qx,0,1),[f,m]=Wx(h.jump,u);Ed(h.sp,Math.round(h.len),f,m,-1.15+u*1.9,.9*Math.sin(u*12),Math.sin(u*26)*.9,!0,u>.7?Pe(h.x,0,h.z)[1]+1:null,h.veil?_d:null)}else if(h.jump){let u=Ce(h.jump.t/Oh,0,1),[f,m]=Pe(h.x,0,h.z);Ed(h.sp,Math.round(h.len),f,m+h.len*.3*Math.abs(u*2-1)**3-$r(u,Vx),(u-.5)*2.1,.9*Math.sin(u*9),Math.sin(u*16)*.8,h.jump.dir<0,m+1,h.veil?_d:null)}if(re.sights.over(Se),dE(),gE(),Tn.draw(Se,ve),xE(e),C.state==="charge"){let[h,u]=Pe(C.to.x,0,C.to.z),f=7+Math.sin(C.t*10)*1.2;for(let g=0;g<22;g++){let x=g/22*Math.PI*2;Wh(h+Math.cos(x)*f,u+Math.sin(x)*f*.42,"#fff3c4")}let m=Math.max(5,Math.round(Math.hypot(h-e.tx,u-e.ty)/16));for(let g=1;g<m;g++){let x=g/m;Wh(e.tx+(h-e.tx)*x,e.ty+(u-e.ty)*x-$r(x,26),"rgba(255,243,196,.65)")}}let i=e.tx+Math.sin(C.t*1.3)*2,s=e.ty+11,r=!1;if(C.state==="fly"&&C.from){let[h,u]=Pe(C.to.x,0,C.to.z);i=C.from[0]+(h-C.from[0])*n.k,s=C.from[1]+(u-C.from[1])*n.k-$r(n.k,26),r=!0}else(C.state==="water"||C.state==="fight"||C.state==="duel")&&([i,s]=Pe(n.x,0,n.z),r=!0,C.state==="water"&&(s+=Math.sin(C.t*2.2)*.6));let o=C.fight?C.fight.tension:0,a=`rgba(240,246,238,${.3+.35*t})`;if(r){let h=C.fight?1:C.down?.75:0,u=o>.45?Nh([255,226,130],[255,70,50],Ce((o-.45)/.45,0,1)):a;zh(e.tx,e.ty,(e.tx+i)/2+(o>.6?Math.sin(C.t*60)*1.2:0),(e.ty+s)/2+(1-h)*(C.state==="fly"?-5:13),i,s-(C.fight?0:3),u)}else zh(e.tx,e.ty,e.tx+2+Math.sin(C.t*1.3),e.ty+6,i,s,a);let l=Nh([60,44,44],[176,118,66],t),c=Nh([100,88,86],[240,210,150],t);if(bd(e.hx-(e.mx-e.hx)*.2,e.hy-(e.my-e.hy)*.2,e.hx+(e.mx-e.hx)*.3,e.hy+(e.my-e.hy)*.3,Nh([34,28,32],[84,54,44],t)),zh(e.hx+(e.mx-e.hx)*.2,e.hy+(e.my-e.hy)*.2,e.mx,e.my,e.tx,e.ty,l),bd(e.tx,e.ty,e.tx-(e.tx-e.mx)*.25,e.ty-(e.ty-e.my)*.25,c),!C.fight&&C.state!=="land"&&C.state!=="lost"&&C.state!=="triumph"){let h=C.suitor,u=C.state!=="water"?0:h?.mode==="bite"?3:n.dip>0?2:0,f=Math.round(i)-1,m=Math.round(s);vx(Se,It.use.bob,f+1,m,u,ve.night),C.state==="water"&&(Se.fillStyle="rgba(12,34,44,.35)",Se.fillRect(f-1,m+1,5,1))}if(C.suitor?.mode==="bite"){let h=Math.round(i)-1,u=Math.round(s)-25-Math.round(Math.abs(Math.sin(C.t*11))*3);Se.fillStyle="#33262b",Se.fillRect(h-3,u-2,9,17),Se.fillStyle="#ffd45e",Se.fillRect(h,u,3,8),Se.fillRect(h,u+10,3,3)}if(C.fight){let{f:h,tension:u,run:f}=C.fight,m=8,[g,x]=Pe(h.x,0,h.z),p=Ce(Math.round(g)-17,4,cs-40),d=Ce(Math.round(x)-21,4,Os-10);Se.fillStyle="#17202c",Se.fillRect(p-2,d-2,m*4+3,7);for(let w=0;w<m;w++)Se.fillStyle=w/m<u?w<4?"#8fd18a":w<6?"#ffd45e":"#f0553c":"#3b4a5a",Se.fillRect(p+w*4,d,3,3);f&&Math.floor(C.t*9)%2&&(Se.fillStyle="#f0553c",Se.fillRect(p-2,d-3,m*4+3,1),Se.fillRect(p-2,d+5,m*4+3,1))}if(C.state==="land"){let h=Ce(C.st/.8,0,1),[u,f]=Pe(ti.x,Me.y+.2,ti.z),[m,g]=C.land.at,x=m+(u-m)*h,p=g+(f-g)*h-$r(h,40);h<1&&(bd(e.tx,e.ty,x,p,"rgba(240,246,238,.6)"),Ed(C.land.sp,C.land.len,x,p,-.95+h*.7,Math.sin(C.t*15)*.9,Math.sin(C.t*21)*.8,!0,null,C.land.veil?_d:null))}}function wE(n){if(!C.gain)return;let t=(C.gain.t+=n)/1.5,[e,i]=Pe(ti.x,Me.y+.45,ti.z);if(t>=1){C.gain=null;return}for(let s=0;s<Math.min(5,C.gain.n);s++){let r=Math.min(1,Math.max(0,t*1.7-s*.14));r>0&&wx(Se,Math.round(e+(s-(Math.min(5,C.gain.n)-1)/2)*6),Math.round(i-30*(1-(1-r)**2)),Math.min(1,(1-t)*3))}}function ME(){if(C.auto||Gt.now||C.moving)return"";let n=It.done;return!n.aim&&C.state==="idle"?"물고기 가까이를 눌러 던져요":C.state==="water"&&!n.bite?C.suitor?.mode==="bite"?"지금 눌러요!":"물고기가 오길 기다려요":C.state==="fight"&&!n.fight?C.fight.run?"손 떼기!":"꾹 눌러 감기":""}function bE([n,[t,e,i]]){let s=rx(It,n,be(),Ji(ve.hour));if(s||!aa(n)){let r=Math.floor(216/i),o=Math.floor(116/i),a=Ce(Math.round(t-r/2),0,cs-r),l=Ce(Math.round(e-o/2),0,Os-o),c=document.createElement("canvas"),h=c.getContext("2d");c.width=i>=1?r:216,c.height=i>=1?o:116,h.imageSmoothingEnabled=i<1,h.drawImage(On("lake"),a,l,r,o,0,0,c.width,c.height),h.drawImage(qh,a,l,r,o,0,0,c.width,c.height),sx(n,c.toDataURL("image/png"))}s&&(It.coins+=3,Jt.coin(),Gt.toast({photo:aa(n),title:il[n].name,sub:"풍경 수첩에 담았어요",coins:3})),un()}function Nd(n){if(C.hush)return!1;let t=!1,e=ve.tween?(ve.tween.from+ve.tween.dist)%24:ve.hour,i=On("tag");if(Gt.now==="home")Gt.animate(n,Ji(ve.hour));else if(fn()){if(!Gt.now||fa-- >0){let s=Ml.render(n,Ji(ve.hour));t=!0,i.hidden=!s,s&&(i.textContent=`${s.name} ${s.cm.toFixed(1)}cm`,i.style.left=`${Ce(s.x/cs*100,10,90)}%`,i.style.top=`${Math.max(6,s.y/Os*100)}%`)}}else if(!Gt.now||fa-- >0){let s=C.shake>0?Math.round(Math.sin(C.t*70)*C.shake*6):0;if(W3.style.transform=s?`translate(${s*ml}px, 0)`:"",to.render({t:C.t,dt:n,env:ve,fish:C.fish,extra:re.sights.fish,giant:C.big&&{body:C.big.body,fade:C.big.fade,rise:C.big.rise,eyes:It.lord[C.big.id].found>2}}),re.render(),vE(),t=!0,C.shot){let r=C.shot;C.shot=null,bE(r)}wE(Gt.now?0:n)}return fn()||(i.hidden=!0),Gt.hud(e,ve.weather,It.auto,It,fn(),Rn.button),Gt.hint(ME()),t}var ha=0;function jx(n){Yh||(requestAnimationFrame(jx),Bd(n))}function Bd(n){let t=Date.now(),e=(t-Td)/1e3;if(Td=t,e>45?Dd(e):gr(e),hn.asleep&&n-ha<30)return;let i=Ce((n-ha)/1e3||.016,0,.05);e<1&&(n-wl[3]<1e4&&(Xi.worst=Math.max(Xi.worst,n-ha)),Xi.n++,(Xi.t+=n-ha)>2e3&&(Xi.fps=Xi.n*1e3/Xi.t,Xi.n=Xi.t=0)),ha=n,Ux(n),C.moving||(fn()?(uu(It.lord[Bi(be()).id],i),ve.update(i),It.auto&&Ph(It,i,be()),Jt.update(i,ve)):Gt.now||Zx(i)),(C.saveT-=i)<0&&(C.saveT=20,un(),It.view==="yard"&&Fs()),Nd(i)&&Rn.paint(fn()?[On("room")]:[On("lake"),qh])}C.passT=It.lord[Bi(be()).id].seen?Vt(110,300):Vt(55,95);Nx();It.done.aim&&It.auto&&(C.auto=!0,C.ai.t=2.4);if(It.seen){let n=(Date.now()-It.seen)/1e3;n>3*3600&&(re.night+=1),Dd(n)}fn()&&await Cn.load().then(Fs,()=>{});for(let n=0;n<3;n++)Nd(.016),await ll();ha=performance.now();Td=Date.now();vl(1);wl.push(performance.now());da.classList.remove("wait");On("loading").classList.add("done");setTimeout(()=>{On("loading").hidden=!0},750);Hh=!0;Rn.small&&(hn.play=-1e9);for(let[n,t]of Rx)Gt.toast({title:n,sub:t,hot:!0});Rn.begin(q3);requestAnimationFrame(jx);Cn.load().then(Fs,()=>{});Eh(()=>re.ready(!0),...Jt.chores,()=>xd(Bi(be()).id));window.__game={spray:Tn,splash:cn,sound:Jt,G:C,env:ve,lake:re,pond:to,save:It,store:un,SPECIES:Fn,byId:We,step:Zx,render:Nd,press:Ld,release:bl,ui:Gt,project:Pe,depthAt:yn,travel:Al,place:be,hands:hn,tend:Ux,away:Dd,roomy:Ml,indoors:fn,developer:Lx,summon:Fh,encore:Kx,soar:ua,lordOf:Bi,waiting:W1,pics:Cn,climb:Gx,widget:Rn,frame:Bd};
