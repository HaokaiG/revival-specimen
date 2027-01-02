const $=s=>document.querySelector(s), make=(tag,p,t,cls)=>{let e=document.createElement(tag);if(cls)e.className=cls;if(t!=null)e.textContent=t;p.append(e);return e},btn=(p,t,fn)=>{let b=make('button',p,t);b.onclick=fn;return b}
const shortPara='On the train to York, Vera opened a new novel. Every few pages another town went by. She read the next line over and over. When she looked up, two boys waved from a low stone wall. They ran along the river until the train overtook them.'
const previousCopy=shortPara+` At the very next stop a woman in a yellow coat climbed aboard with a box of violets. She took the window seat opposite Vera and opened a newspaper to the weather forecast.

“Will it rain in York?” Vera asked. The woman folded the paper twice and laid it across her knees. “It always rains at four,” she said. “At five the sun comes out and everyone goes down to the river.” Outside, a flock of rooks lifted from a field and turned all at once over the roofs of a village.

Vera had been away for eleven years. She knew the old railway bridge by the way its shadow crossed the carriage, a quick succession of narrow bars followed by a wide flash of water. Beyond it stood the workshop where her father used to print wedding invitations, auction catalogues and the occasional volume of verse. A new sign hung over the door. From the train she could just make out the first word, VIOLET, in tall white capitals.

The clock above the platform read 3.57. Vera slipped the ticket between the pages of her novel and stepped down into the afternoon. Three minutes later, as she turned the corner into Stonegate, the first drops struck the silver clasp of her bag.`
const para=previousCopy.replace(/\n+/g,' ')+' By five the rain had stopped. On the river walk she found the woman from the train selling violets, one small bunch at a time, from the open lid of her box.'
const oldTitles=['Véronique','Afterglow','AVENUE','Woven voices','Book & office','0123456789','ov vo ow wo ev ve ey ye','Vo Wo Yo Va Wa Ya','fi fl fj ff ffi ffl ffj fb fk','ch ck cl ct sh sk sl sp st']
const titles=[
 'Lumière','Golgotha','SÓLSTÖÐUR','In the Beginning','¿Qué ves?','Nº 7 · 1846',
 'Vågor över Vänern','Łódź — Zürich','A difficult flight','Sheaves of wheat',
 'The Valley of Elah','A Voice in the Wilderness','Milk & Honey','JÉRUSALEM','Éden à l’aube','Cântico dos Cânticos',
 'Æsir & Jötnar','Œil de bœuf','Þingvellir','İstanbul’da','Straße Nr. 9','Dvořák & Janáček',
 '« Où vas-tu ? »','SÃO PAULO','Crème brûlée',
 'København — ½ time','Ūdens un vējš','Pădurea de arțari','Vilnius • Šiauliai','Zażółć gęślą jaźń',
 '1ª edição, 2º volume','£12.50 / ¾ yd','Yvette & Yves','Off the cliff','Chalk, silk & stone'
]
const bible=[
 ['Genesis 1 · Light','Before there was a morning, darkness lay over the face of the deep. A wind moved across the water. Then God spoke, and there was light. He saw that the light was good and parted it from the darkness. The light he called Day, and the darkness he called Night. Evening came, and morning followed. So the first day ended.'],
 ['Ruth 2 · The harvest','Ruth came to Bethlehem at the beginning of the barley harvest. In the cool of the morning she walked behind the reapers, gathering the stalks they had missed. Whose field had she chosen? It belonged to Boaz, a relative of Naomi’s husband. At noon he offered her bread, and she sat in the shade beside the workers. She ate her fill of roasted grain and kept some for Naomi. By evening she had beaten out nearly an ephah of barley. She lifted it onto her shoulder and took the road back to town.'],
 ['Luke 15 · The lost coin','A woman had ten silver coins. One evening she counted them twice and found only nine. She lit a lamp, took up a broom and swept the house. A little silver caught the light. There it was! She called her friends and neighbours to celebrate with her. After all that searching, the coin she had lost was in her hand again.'],
 ['Mark 4 · The crossing','By evening the crowd had gone. Jesus and his friends set off across the lake, with several smaller boats alongside. A squall struck. Waves broke over the side, and the boat began to fill. In the stern, his head on a cushion, Jesus slept. The men woke him, afraid they would drown. He rose and spoke to the wind and the water. The wind fell away. The lake lay still. His friends looked at one another in awe. Who was this, that even the wind and the sea obeyed him?'],
 ['Psalm 23 · Still waters','My shepherd leads me to a patch of green above the quiet water. Here I can lie down. When the path falls away into a valley of deep shadow, I hear the tap of your staff beside me and I am no longer afraid. A table stands ready even in sight of my enemies. You pour oil on my head and fill my cup until it runs over. Goodness and mercy follow me all the way home.'],
 ['Genesis 8 · The dove','Noah stretched out his hand and drew the dove back through the window of the ark. She had found nowhere to rest her feet. He waited seven days before letting her go again. At dusk she flew back with a freshly plucked olive leaf in her beak. Somewhere below the clouds a branch had risen above the flood. Seven days later Noah opened the window once more. This time the dove did not return.']
]
const stories=[
 ['Paris · Français','À cinq heures, Zoé a poussé la porte de l’atelier. « Tu as vu la lumière sur les toits ? » André a levé les yeux. De l’autre côté de la rue, chaque fenêtre reflétait un carré de ciel rose. Sur la table, entre une tasse de café et le dernier numéro de la revue, une épreuve séchait encore. Un nom occupait toute la page. C’était le nom d’une île, écrit en très grandes capitales, avec un petit accent qui dépassait du cadre.'],
 ['Córdoba · Español','¿Quién dejó el violín junto a la puerta? A las seis de la mañana, Inés encontró el estuche azul bajo el naranjo del patio. Dentro había una fotografía de Córdoba y una hoja de música doblada en cuatro. En el último compás, alguien había escrito a lápiz «¡Otra vez, más despacio!». Inés abrió la ventana, afinó las cuerdas y tocó la primera frase. Del balcón de enfrente llegó, casi al instante, la segunda.'],
 ['Porto · Português','Na manhã de sábado, João e Inês desceram até ao cais. O último barco da noite ainda lá estava, com três caixas de maçãs e um cesto de pão. «Quanto custa a travessia?» O homem do chapéu apontou para a placa junto à água. As letras já tinham perdido a cor, mas o preço, escrito a giz naquela manhã, lia-se da outra margem.'],
 ['Köln · Deutsch','Über den Dächern von Köln hing noch der Nebel, als Jörg mit dem Fahrrad über die Brücke fuhr. Vor der Bäckerei stand eine Schlange. „Zwei Brötchen und ein Stück Apfelkuchen, bitte.“ Die Verkäuferin lächelte. Sie kannte seine Bestellung seit fünfzehn Jahren. Heute legte sie einen kleinen Umschlag dazu. Auf der Rückseite stand in grüner Tinte der Mädchenname seiner Großmutter.'],
 ['The night train','At 21:45 the last train for Zürich slipped out of the station. On the platform a boy held up a white card with the word “Voilà!” in green ink. Éva laughed. From the café car she could see his reflection racing along the dark windows, passing a row of empty tables, a brass coffee pot and the sleeve of a man in a blue jacket. Then the train turned east, and the only light left in the glass was the flame of a match.'],
 ['A printer’s invoice','On 17 April 1986, A. V. Bell & Co. sent a parcel to the offices of the Evening Star. It held 48 sheets of cream paper, ½ lb of black ink, ¼ lb of vermilion and ¾ yd of blue silk. The invoice came to £3.15. A note beneath the total offered 5% off the next order. In the margin, someone had drawn a tiny pointing hand and written, “Please send the figures 0, 2, 7 and 9 again. We have quite run out.”'],
 ['Fjord post','The first mailboat reached the fjord at half past five. Þóra walked down to the quay with a stiff envelope tucked into her coat. It had travelled from Reykjavík to København, then back by way of the Faroe Islands. Each post office had struck out the address and written another below it. Only the final line was still legible. In a quick, sloping hand, her brother had written the name of the little farm where they grew up.'],
 ['The map room','At the back of the atlas, beyond the index, the mapmaker had kept a list of places she meant to visit. Łódź, Brno, Pécs, Timișoara, İzmir. She read the names aloud as she packed. By the time the taxi arrived, the list had grown to include Šiauliai, Rīga and a small town in the north of Norway where, according to her aunt, the sun stayed up all night.'],
 ['York · Original',para]
]
// Keep the short versions as exact matches for the earlier reading rows.
const passages=[...bible,...stories]
const earlierPassages=new Map()
const continuations=[
 'On the second day a great expanse opened between the waters, and God called it Sky. Below it the waters gathered into seas, leaving wide stretches of bare earth. Across the land came the first green shoots. Grasses bent under the weight of their seed, and on the branches of the fruit trees grew pears and figs, each with the beginning of another tree inside it. Along the banks of the rivers, reeds opened their narrow leaves to the light. Evening shadows stretched across the new orchards. In time the third morning came.',
 'Naomi was waiting at the door. The first thing Ruth did was to put down her heavy bundle and offer Naomi the food she had saved from the midday meal. Only then did she show her the barley. “Where did you work today?” Naomi asked. “Who took such good care of you?” When Ruth told her the man’s name, Naomi blessed him. She explained how closely their two families were related. Ruth had one more piece of news. Boaz had invited her to stay with his workers until they had finished bringing in the grain. So each morning she set out from the house the two women shared, and each evening she came home again. The barley ripened first. Long after the last of it had been carried in from the fields, Ruth was still at work among the women, gathering wheat.',
 'What would she remember of that evening? Perhaps the soft scrape of the broom on the floor, or the circle of lamplight moving slowly along the wall. Perhaps the first friend to appear in the doorway, still wearing her apron, curious to know what all the excitement was about. Jesus had just told his listeners about a shepherd carrying a lost sheep home across his shoulders. Now, in the narrow space of a house, the same gladness filled the room. This, he told them, was how the angels of God rejoiced when even one person turned back.',
 'Only a few hours earlier he had been sitting in that same boat, teaching from a little way offshore. The people had stood along the bank to listen. He had told them of a farmer who went out to sow, of birds that came down to feed beside the path, and of a seed so small it could scarcely be seen in the palm of a hand. As it grew, it put out branches broad enough for birds to shelter in their shade. Now the shore was far away. Water sloshed between the benches. The sail hung loose above their heads. In all that sudden quiet his question stayed with them. Why had they been so afraid?',
 'There is a stretch of the road where the hills draw close together and the light leaves the valley early. I used to hurry through it, watching the last strip of sunshine climb the opposite slope. Today I can walk at the pace of the flock. The lambs pick their way over the loose stones, stopping now and then to pull at a tuft of grass. Before we reach the bend I can smell bread baking. There is a place for me at your table, and there will be a place for me tomorrow.',
 'When he lifted the covering of the ark, the ground was drying in the sun. Still they waited. At last God told Noah it was time to come out. His wife went with him, and his sons and their wives followed. Out came the animals, each kind together, until the last small creature had crossed the threshold. For the first time in many months there were tracks in the earth. Noah built an altar there. As long as the earth remained, God promised, there would be a time to plant and a time to gather, cold days and warm ones, summer and winter, daylight and dark.',
 '« Île de Ré », a lu Zoé à voix haute. Elle a déplacé la feuille de quelques centimètres pour mieux voir le bord du papier. Le petit chapeau du Î touchait presque le trait de coupe. André a sorti du tiroir une ancienne affiche de la compagnie des bateaux. Le nom figurait en bleu foncé au-dessus du port. « On pourrait descendre le titre. — Et le bateau ? — On le laisse à quai ! » À six heures et quart, ils ont accroché les deux affiches côte à côte. La lumière avait quitté les toits. Dans la vitrine d’en face, on distinguait encore deux îles et, juste en dessous, les horaires de la traversée.',
 '¿De dónde conocía aquella melodía la mujer del balcón? Inés volvió al principio. Esta vez dejó un silencio un poco más largo entre las dos primeras notas. La mujer hizo exactamente lo mismo. Al cabo de un rato, una niña asomó la cabeza por la ventana del segundo piso y empezó a llevar el compás con una cuchara de madera. A las siete ya había seis o siete personas en el patio. El dueño del café sacó una mesa a la calle y repartió tazas de chocolate. Cuando por fin terminaron de tocar, la mujer señaló el estuche azul. «Mira detrás de la fotografía», le dijo. Allí, con la letra redonda de su abuela, Inés reconoció dos nombres y una fecha. Córdoba, 23 de junio de 1968.',
 'João contou as moedas que tinha no bolso. Chegavam para duas viagens de ida e uma de volta. «Voltamos a pé pela ponte», propôs a irmã. O homem guardou o dinheiro numa pequena caixa de latão e estendeu a mão a Inês para a ajudar a entrar. A meio do rio, o barco passou tão perto de uma gaivota que João conseguiu ver a anilha à volta da pata esquerda. Na outra margem, uma senhora de lenço amarelo esperava pelas maçãs. Escolheu as duas mais bonitas e deu uma a cada um dos irmãos.',
 'Er stellte das Fahrrad an die Hauswand und öffnete den Brief. Zwischen zwei Bögen dünnen Papiers lag ein Foto. Ein Mädchen in einem weißen Kleid saß auf den Stufen vor der Bäckerei und hielt einen viel zu großen Schlüssel in der Hand. Hinter ihr war die alte Hausnummer zu erkennen. Jörg drehte das Bild um. „Zur Eröffnung am 1. März“, hatte jemand mit Bleistift daraufgeschrieben. Als er wieder aufblickte, stand die Verkäuferin neben ihm. Sie deutete auf die Messingglocke über der Tür. „Die ist übrigens auch noch von damals.“',
 '“Was that your son?” the man asked. Éva shook her head. She took a packet of photographs from her bag and spread them across the table. In the first, the boy was holding a card that read “Bienvenue”. In the next he stood halfway up a flight of steps at the Gare de l’Est, grinning over a large question mark. There were forty or fifty pictures in the packet, each taken through the window of a departing train. The man put on his glasses. “But he’s exactly the same age in every one!” Éva turned the photographs over. On the back of each was the same date, 14 July 1959, and the name of a different photographer. “My little brother,” she said. “We lived above the ticket office. That summer he found a splendid way to earn a little pocket money.” The waiter brought coffee. At the next stop, a girl in a red coat tapped on the glass and held up a card of her own.',
 'The reply arrived on Saturday, tucked inside a folded proof of the racing results. “Dear Mr Bell, we can spare a dozen of each figure until Thursday. Kindly return the 9s by the afternoon post. We shall need them for the price lists on Friday.” A second hand had added the address of a printer in Queen’s Square who still had a drawer full of old sorts. Bell sent his apprentice round on a bicycle. The shop was shut, but a small notice in the corner of the window offered a complete fount of 12-point roman for £8.50. Beneath it sat a tray of loose figures, neatly arranged in rows of ten. The apprentice counted them twice. There were plenty of 7s, several 2s, a single 0 and no 9s at all. On Monday morning the foreman turned a 6 upside down, took a proof and held it up to the light. “That’ll do for the horses,” he said. “Keep the good ones for the clocks.”',
 'She had carried the envelope for a week before she noticed that it opened at the narrow end. A photograph slipped out, followed by a little square of blue paper. The photograph showed a wooden house with a white roof and a row of washing on the line. She could just make out her own initials on the gatepost. On the blue paper her brother had drawn a plan of the kitchen as it was when they were children, down to the crooked shelf where their mother kept the coffee. There was a cross beneath the window. When the boat came alongside, Þóra bought a ticket for the next village and asked the captain if the old road up to the farm was still open.',
 'The taxi driver glanced at her suitcase. “Going far?” She showed him the little pencil marks beside each name. He put on his glasses, studied the map for a moment and pointed to a bend in the river just outside Brno. “My father kept bees there. If you take the early train, you can see the hives from the bridge.” At the station she bought a ticket, a cup of coffee and a thin red notebook. On the first page she wrote the time of departure. On the second she drew the bridge as she imagined it, with six stone arches and a footpath along the bank. The train left at 8:05. By noon she had drawn a dozen bridges, two churches and the profile of a sleeping passenger. At four o’clock the real bridge came into view. It had only one arch. Beyond it, in a clearing between the trees, stood three bright yellow boxes on a wooden bench. She turned to a fresh page and drew them before the train had quite crossed the river.'
]
continuations.forEach((more,i)=>{
 const pair=passages[i],short=pair[1]
 pair[1]=short+' '+more
 earlierPassages.set(short,pair[1])
 if(i===6)earlierPassages.set(short.replace('Un nom occupait','Un seul mot occupait'),pair[1])
})
const tests=[
 ['Capital pairs','AV AW AY TA VA WA YA LT LY AT To Te Ty'],
 ['Mixed case','Aa Áa Åv Év Vö Ýa To Tą Wo aV oT iPhone eBay'],
 ['Round & diagonal','ov vo ow wo ev ve ey ye avo wave vow yoga'],
 ['Standard ligatures','ff fi fj fl fb fh fk ffi ffj ffl ffb ffh ffk'],
 ['Discretionary ligatures','ch ck cl ct sh sk sl sp st'],
 ['Ligatures in words','chime clock check action shadow sketch sleep spring still office affluent offhand halfback fjord'],
 ['Numbers & money','0123456789   £12.95   €38   $45   ¥500   25¢   7%'],
 ['Fractions & ordinals','¼ ½ ¾   1ª 2º   x¹ y² z³   3 × 4 = 12   8 ÷ 2 = 4   ±5°'],
 ['Quotes & notes','“Yes,” she said. ‘Why?’ «Voilà!» „Grüße“ … — § 3 ¶ 7 † ‡ * © ® ™'],
 ['Accents in pairs','Áá Àà Ââ Ää Ãã Åå Ææ Ǽǽ Çç Éé Ëë Œœ Ññ Øø Öö Üü ß'],
 ['Accents below','Ąą Ęę Įį Ųų Çç Şş Șș Ţţ Țț Ģģ Ķķ Ļļ Ņņ Ŗŗ'],
 ['Letters & bars','Đđ Ðð Ħħ Łł Øø Ǿǿ Ŧŧ Þþ Ŋŋ Ĳĳ ĿL ŀl'],
 ['Pangrams','The quick brown fox jumps over the lazy dog. Pack my box with five dozen liquor jugs.']
]
const headingSamples=titles.map(t=>[t,t])
const samples=[['Headlines',headingSamples],['Bible retellings',bible],['Reading',stories],['Type tests',tests],['Earlier specimens',oldTitles.map(t=>[t,t])]]
const displayText=[...titles.slice(0,10)]
const previousReading=[bible[0],stories[0],bible[1],stories[1],stories[4],bible[3],stories[5],stories[7]].map(pair=>pair[1])
const editions=[
 ['Światło · PL / EN',bible[0], 'Zanim nadszedł pierwszy poranek, nad głębią wód panowała ciemność. Wiatr poruszał powierzchnię wody. Wtedy Bóg przemówił i pojawiło się światło. Ujrzał, że światło jest dobre, i oddzielił je od ciemności. Światło nazwał dniem, a ciemność nocą. Zapadł wieczór, potem nastał ranek. Tak upłynął pierwszy dzień. Drugiego dnia otworzyła się między wodami ogromna przestrzeń. Bóg nazwał ją niebem. Wody pod niebem spłynęły w jedno miejsce i ukazał się suchy ląd. Z ziemi zaczęły wyrastać pierwsze źdźbła trawy. Łąki zazieleniły się aż po krańce ziemi, a gałęzie drzew ugięły się pod ciężarem gruszek i fig. W każdym owocu kryła się maleńka pestka, z której mogło kiedyś wyrosnąć następne drzewo. Wzdłuż rzek zaszumiały trzciny, rozchylając wąskie liście ku światłu. Wieczorem na młode sady położyły się długie cienie. Po nocy błysnął świt trzeciego dnia.'],
 ['Île de Ré · Français',stories[0], 'Le lendemain, dès l’ouverture de l’atelier, une dame âgée s’est arrêtée devant la vitrine. Elle a ôté ses lunettes, puis elle les a remises pour vérifier un détail. « Ce bateau-là, je le connais. C’est l’Églantine. Mon père en était le mécanicien. » Zoé l’a invitée à entrer. De la poche intérieure de son manteau, la visiteuse a tiré un portefeuille en cuir où elle gardait une photographie pliée en deux. On y voyait l’équipage réuni sur le pont, un dimanche de juillet, à l’heure où les familles descendaient au marché. À l’arrière, près de la bouée, une petite fille aux cheveux frisés tenait un écriteau beaucoup trop grand pour elle. André a approché la loupe. On déchiffrait, malgré une tache d’humidité, le prix de l’aller et du retour. « Et la petite fille ? » a demandé Zoé. La dame a souri. « J’avais huit ans. À chaque départ, j’étais chargée de retourner la pancarte. Au verso, il y avait écrit COMPLET. » Avant de repartir, elle a commandé trois exemplaires de l’affiche, un pour elle et un pour chacune de ses sœurs.'],
 ['Žně · CS / EN',bible[1], 'Když Rút přišla do Betléma, právě začínaly žně. Jednoho chladného rána vyšla na pole. Kráčela za ženci a sbírala klasy ječmene, které po nich zůstaly ležet v brázdách. Čí to bylo pole? Patřilo Bóazovi, příbuznému Noemina muže. V poledne jí Bóaz nabídl chléb. Přisedla si do stínu k ostatním a dostala hrst praženého zrní. Najedla se dosyta a ještě jí zbylo pro Noemi. K večeru vymlátila všechno, co přes den nasbírala. Byl toho skoro celý koš. Zvedla si jej na rameno a zamířila zpátky k městu. Noemi už čekala u dveří. Rút položila svůj těžký náklad na zem a nejdřív jí podala jídlo, které schovala od oběda. Teprve potom jí ukázala ječmen. „Kde jsi dnes pracovala? Kdo se o tebe tak dobře postaral?“ zeptala se Noemi. Když uslyšela Bóazovo jméno, požehnala mu a vysvětlila Rút, jak blízce jsou obě rodiny spřízněné. Rút měla ještě jednu zprávu. Bóaz jí řekl, že může s jeho lidmi zůstat až do konce žní. Každé ráno tedy vycházela z domu, v němž obě ženy bydlely, a každý večer se vracela. Ječmen dozrál první. Dávno už byl pod střechou, když Rút ještě chodívala s ostatními ženami sbírat pšenici.'],
 ['La canción · Español',stories[1], '¿Y quién habría tomado la foto? Inés se la llevó a la mujer del balcón, que la recibió en la cocina con un delantal de flores y las manos llenas de harina. «Ésa soy yo, la de las trenzas. Y ésta, la que está aquí detrás, es tu abuela. Fíjate en el pañuelo que lleva al cuello.» Inés reconoció enseguida el dibujo de las pequeñas golondrinas azules. Había visto ese pañuelo mil veces, doblado en el cajón de la cómoda, entre los guantes de encaje y una colección de botones de nácar. «¿Sabes qué pasó aquella noche? Se fue la luz en mitad de la actuación. Tu abuela siguió tocando a oscuras y yo, que no veía ni una sola nota, tuve que aprenderme la canción de oído.» La mujer se limpió las manos, abrió una alacena y sacó un montón de programas amarillentos. En el último, junto a la fecha y al nombre del teatro, había una indicación escrita con tinta violeta. «Si vuelve a ocurrir, que el público encienda las cerillas.» Inés sonrió. Por fin comprendía por qué su abuela siempre guardaba una cajita de fósforos en el estuche del violín.'],
 ['Éjszakai vonat · HU / EN',stories[4], 'A Zürichbe tartó utolsó vonat 21 óra 45 perckor gördült ki az állomásról. A peronon egy fiú fehér táblát emelt a feje fölé. Zöld tintával egyetlen szót írt rá. „Voilà!” Éva elnevette magát. Az étkezőkocsi ablakában a fiú tükörképe végigszaladt az üres asztalok mellett, átsiklott egy rézből készült kávéskannán, majd eltűnt egy kék zakó ujja mögött. A szerelvény kelet felé fordult. Az üvegben már csak egy gyufaszál lángja tükröződött. „A fia volt?” kérdezte a szemközt ülő férfi. Éva megrázta a fejét. Elővett a táskájából egy köteg fényképet, és szétterítette őket a fehér abroszon. Az elsőn a fiú egy másik táblát tartott a kezében. A következőn egy lépcső közepén állt, és egy óriási kérdőjel fölött vigyorgott. Negyven vagy ötven kép lehetett, mindegyik egy induló vonat ablakából készült. A férfi feltette a szemüvegét. „De hát ezen a sok képen egyidős a gyerek!” Éva megfordította a fényképeket. Mindegyik hátulján ugyanaz a dátum állt, 1959. július 14., alatta pedig más és más fényképész neve. „Az öcsém. A jegypénztár fölött laktunk. Azon a nyáron különös módját találta a pénzkeresésnek.” A pincér meghozta a kávét. A következő állomáson egy piros kabátos kislány kopogtatott az ablakon. Ő is táblát tartott a kezében.'],
 ['Țărmul · RO / EN',bible[3], 'Spre seară, după ce mulțimea se împrăștiase, Isus și prietenii lui au pornit spre celălalt țărm al lacului. Câteva bărci mai mici îi însoțeau. Deodată s-a stârnit o furtună. Valurile se spărgeau de marginea bărcii și apa începuse să intre înăuntru. În partea din spate, cu capul pe o pernă, Isus dormea. Înspăimântați că se vor îneca, ucenicii l-au trezit. El s-a ridicat și a vorbit vântului și mării. Vântul a încetat. Pe întinderea apei s-a așternut liniștea. Uimiți, oamenii s-au privit unii pe alții. Cine era oare omul acesta, de îl ascultau până și vântul și marea? Cu numai câteva ceasuri înainte, Isus șezuse în aceeași barcă, la mică depărtare de mal. Oamenii stătuseră pe țărm să-l asculte. Le povestise despre un semănător care ieșise la câmp, despre păsările care ciuguleau boabele căzute lângă drum și despre o sămânță atât de mică încât abia o puteai zări în palmă. Din ea creșteau ramuri atât de mari încât păsările își puteau face cuib la umbra lor. Acum țărmul era departe. Între bănci se auzea clipocitul apei. Pânza atârna moale deasupra lor. În tăcerea aceea, întrebarea lui încă le răsuna în urechi. De ce le fusese atât de frică?'],
 ['Prentsmiðjan · IS / EN',stories[5], 'Þann 17. apríl árið 1986 sendi prentsmiðjan A. V. Bell & Co. böggul á skrifstofu kvöldblaðsins. Í honum voru 48 arkir af ljósum pappír, hálft pund af svartri prentsvertu, fjórðungur úr pundi af hárauðum lit og þriggja fjórðu hluta úr stiku af bláu silki. Neðst á reikningnum var boð um 5% afslátt af næstu pöntun. Úti á spássíunni hafði einhver teiknað örsmáa hönd og skrifað við hliðina á henni að nú vantaði aftur tölustafi. Á laugardaginn barst svarið innan í samanbrotnu prófarki. Blaðið gat lánað þeim tólf eintök af hverjum staf fram á fimmtudag. Níurnar þurftu þó að berast með síðdegispóstinum því á föstudaginn átti að prenta verðskrána. Önnur hönd hafði bætt við heimilisfangi prentara sem átti enn heila skúffu af gömlu letri. Bell sendi lærlinginn þangað á reiðhjóli. Búðin var lokuð en í glugganum stóð bakki með tölustöfum í beinum röðum. Strákurinn taldi þá tvisvar. Þar var nóg af sjöum, nokkrir tvistar, eitt núll og engin nía. Á mánudagsmorguninn sneri verkstjórinn sexu á hvolf, tók af henni prufu og bar hana upp að ljósinu. „Þetta dugar fyrir hestana,“ sagði hann. „Geymum góðu stafina fyrir klukkurnar.“'],
 ['Rīga · Vilnius · İzmir',stories[7], 'Rīga. Šķērsojusi tiltu, ceļotāja nogriezās pa kreisi un iegāja mazā grāmatnīcā. Uz letes gulēja atvērta karte. „Vai jūs zināt, kur atrodas šī iela?“ viņa jautāja. Pārdevējs uzlika brilles un ilgi pētīja sīkos burtus. „Šodien to sauc citādi. Bet, ja iesiet līdz baznīcai un tad gar upi, jūs ieraudzīsiet dzeltenu māju ar zaļām durvīm. Tur dzīvoja mana vecmāmiņa.“ Viņš paņēma zīmuli un atzīmēja māju kartē. Blakus viņš uzzīmēja ābeli. Vilnius. Į senamiestį ji atėjo ankstų šeštadienio rytą. Už uždarų knygyno durų kažkas grojo smuiku. Moteris atsisėdo ant suolelio priešais langą ir išsiėmė užrašų knygutę. Pirmą kartą per visą kelionę ji nežinojo, ką nupiešti. Kaip nupiešti muziką? Ji nubrėžė penkias plonas linijas ir vietoj natų ant jų sutupdė žvirblius, kuriuos matė ant bažnyčios stogo. İzmir. Öğle sıcağı geçince kıyıya indi. Küçük bir çay bahçesinde, gölgesi denize düşen bir ağacın altında boş bir masa buldu. Garson çayı getirirken defterdeki kuşları gördü. “Şu köşedeki kuşu biraz daha sağa çekerseniz şarkıyı çalabilirim,” dedi. İçeri girip eski bir kemanla döndü. İlk birkaç ölçüyü duyar duymaz kadın gülümsedi. Vilnius’ta kapalı kapının ardından işittiği ezgiydi bu.']
]
const bilingual=editions.map(([name,source,extra],i)=>[name,[1,3].includes(i)?source[1]+' '+extra:[extra,source[1]].join('   —   ')])
samples.splice(1,0,['Extended reading',bilingual])
const complete=(...texts)=>texts.join('  •  ')
const readingProofs=[
 ['Pierwszy dzień', 'Zanim nadszedł pierwszy poranek, nad głębią wód panowała ciemność. Wiatr poruszał powierzchnię wody. Wtedy Bóg przemówił i pojawiło się światło. Ujrzał, że światło jest dobre, i oddzielił je od ciemności. Światło nazwał dniem, a ciemność nocą. Na wodzie zadrżał ostatni blask. Zapadł wieczór, a po nim znów nastał ranek. Tak upłynął pierwszy dzień.'],
 ['L’affiche', 'À cinq heures, Zoé a poussé la porte de l’atelier. « Tu as vu la lumière sur les toits ? » André a levé les yeux. De l’autre côté de la rue, chaque fenêtre reflétait un carré de ciel rose. Sur la table séchait une affiche pour la traversée de l’île de Ré. Le petit chapeau du Î touchait presque le bord du papier. « On pourrait descendre le titre. — Et le bateau ? — On le laisse à quai ! » À six heures et quart, ils ont accroché les deux épreuves côte à côte. Dans la vitrine d’en face, on distinguait encore deux îles et, juste en dessous, les horaires de la traversée.'],
 ['Žně · Čeština',editions[2][2]],
 stories[1],
 ['Night journeys',complete(bilingual[4][1],stories[3][1])],
 ['Water & light',complete(bilingual[5][1],bible[5][1],bible[4][1])],
 ['Letters & print',complete(bilingual[6][1],bilingual[1][1],stories[6][1])],
 ['Field notes',complete(stories[6][1],stories[3][1],stories[4][1],bible[2][1])],
 ['Travel journal',complete(bilingual[7][1],stories[2][1],stories[8][1],bilingual[3][1])]
]
samples.splice(1,0,['Reading sizes',readingProofs])
const originalNumbersInText='At 6:45 on Friday, 28 September 1973, the first ferry left Pier 4 with 89 passengers, 16 bicycles and a piano. The crossing usually took 35 minutes, but a fog bank held us 2 miles offshore until 8:10. By then the café had sold 74 cups of coffee at 25¢ each and all 48 rolls. On the back of my ticket, No. 003817, I worked out that the coffee alone had brought in $18.50. My sister, aged 9, pointed out that I’d counted the captain twice. We reached the island at 8:52, just in time to see the No. 7 bus pull away. The next one was due at 11:20. A sign above the taxi stand offered a 10% discount for groups of 6 or more, so we found 4 other passengers and split the $12 fare. The piano went on ahead in a blue 1968 Ford.'
const numbersInText=originalNumbersInText+' We caught up with it at 14 Harbour Street, where 3 men in shirtsleeves were measuring the door of the parish hall. The piano was 58 inches wide. The door measured 32. “Turn it sideways,” said my sister, who had been watching for about 45 seconds. By 9:35 she was sitting on the bench, working her way up the keyboard to find out which of the 88 keys still played. She got as far as 63 before the tuner arrived. He took a little green book from his pocket and showed us an entry dated 6 April 1948. He’d last tuned this very piano in Room 204 of the Grand Hotel, for a fee of $3.75. Inside the lid, in pencil, were his initials and a telephone number just 4 digits long. At noon the doors opened for the autumn fair. Admission was 50¢ for adults and free for children under 12. We had $1.80 between us, enough for 2 slices of apple pie and a strip of 5 raffle tickets, numbered 0466 to 0470. At 3:15 the vicar drew the winning ticket from a straw hat. My sister looked down at our strip, tore off No. 0469 and went up to collect first prize, a month of piano lessons.'
const readingText=readingProofs.map(pair=>pair[1])
const columnCount = px => ({24:2,18:3,16:1,14:3,12:2,10:3,8:2}[px]||1)
const phrases=[
 ['First light','The first light fell on the water. By noon, the hills were gold.',92],
 ['À Paris','À la fenêtre, Éloïse a fermé les yeux. Au loin, les cloches de Paris sonnaient déjà.',72],
 ['El último tren','¿Quién dejó las flores en el último tren? Nadie respondió, pero el niño junto a la puerta sonrió.',54]
]
const phraseRows=()=>phrases.map(([name,t,z])=>({t,z,reading:false,kern:true,liga:true,dlig:false,ls:0,lh:1.1,cols:1}))

// Take a one-time snapshot of the current line heights, independently of the editable rows.
const savedRows=JSON.parse(localStorage.proofRows||'null')
function captureLeading(list){
 const heights={display:[],reading:[]}
 for(const r of list){
  const value=r.blockStyle?.lh??r.lh
  heights[r.reading?'reading':'display'].push(Number.isFinite(value)&&value>=.6&&value<=3?value:null)
 }
 return heights
}
const leading=JSON.parse(localStorage.revivalDefaultLeading||'null')||captureLeading((savedRows||[]).filter(r=>!phrases.some(p=>p[1]===r.t)))
if(savedRows&&!localStorage.revivalDefaultLeading)localStorage.revivalDefaultLeading=JSON.stringify(leading)
const baseDefaults=()=>[...displayText,...readingText.filter((_,i)=>i!==7)].map((t,i)=>{
 const z=[,,,,,,100,100,92,90,36,24,18,16,14,12,10,8][i]
 return {t,z,reading:i>=10,kern:true,liga:true,dlig:i===9,ls:0,lh:i<10?(leading.display[i]??1.07):(leading.reading[i-10]??(z>=24?1.24:1.35)),cols:i<10?1:columnCount(z),autoCols:i>=10}
})
function defaults(){
 const list=baseDefaults()
 list.splice(10,0,...phraseRows())
 return list
}
let rows=savedRows||baseDefaults(),data,current,glyphs=[],shown=[],index=0,busy=false,epoch=0
if(!localStorage.revivalCopyV5 && localStorage.proofRows && !localStorage.revivalTextBeforeV5){
 localStorage.revivalTextBeforeV5=localStorage.proofRows
}
// Migrate exact earlier defaults once. Never replace user copy or an explicit multiple-column layout.
if(!localStorage.revivalCopyV3){
 let position=0
 for(const r of rows){
  if(r.reading){
   const initial=[previousCopy,shortPara,para].includes(r.t)&&!localStorage.revivalCopyV2
   if(initial||earlierPassages.has(r.t)){
    r.t=initial?readingText[position%readingText.length]:earlierPassages.get(r.t)
    if((r.cols??1)===1&&r.z){
     r.cols=columnCount(r.z)
     r.autoCols=true
    }
    if(r.lh==null)r.lh=r.z>=24?1.24:1.35
   }
   position++
  }else if(!localStorage.revivalCopyV2){
   const i=oldTitles.indexOf(r.t)
   if(i!==-1)r.t=displayText[i]
  }
 }
 localStorage.proofRows=JSON.stringify(rows)
 localStorage.revivalCopyV2='1'
 localStorage.revivalCopyV3='1'
}
if(!localStorage.revivalCopyV4){
 for(const r of rows){
  if(!r.reading)continue
  const index=previousReading.indexOf(r.t)
  if(index>=0)r.t=readingText[index===7?8:index]
 }
 localStorage.proofRows=JSON.stringify(rows)
 localStorage.revivalCopyV4='1'
}
// Refresh all specimen text once, including previously edited rows.
if(!localStorage.revivalCopyV5){
 let heading=0,paragraph=0
 const library=[...readingText,...bible.map(p=>p[1]),...stories.map(p=>p[1])]
 for(const r of rows){
  const next=r.reading?library[paragraph++%library.length]:titles[heading++%titles.length]
  if(r.t!==next){
   r.custom=r.t
   r.customStyle={z:r.z??null,cols:r.cols,lh:r.lh,liga:r.liga,dlig:r.dlig}
   r.t=next
  }
 }
 localStorage.proofRows=JSON.stringify(rows)
 localStorage.revivalCopyV5='1'
}
if(!localStorage.revivalCompleteV1){
 const previous=bilingual.map(pair=>pair[1])
 for(const r of rows){
  if(!r.reading)continue
  const i=previous.indexOf(r.t)
  if(i>=0)r.t=readingText[i===7?8:i]
 }
 localStorage.proofRows=JSON.stringify(rows)
 localStorage.revivalCompleteV1='1'
}
if(!localStorage.revivalRhythm1){
 for(const r of rows)if(r.reading&&r.autoCols)r.cols=columnCount(r.z)
 const at=rows.findIndex(r=>r.reading)
 rows.splice(at<0?rows.length:at,0,...phraseRows().filter(p=>!rows.some(r=>r.t===p.t)))
 localStorage.proofRows=JSON.stringify(rows)
 localStorage.revivalRhythm1='1'
}
if(!localStorage.revivalSmallRhythm1){
 for(const r of rows){
  if(r.reading&&[14,12,10,8].includes(r.z)){
   r.cols=columnCount(r.z)
   r.autoCols=true
  }
 }
 localStorage.proofRows=JSON.stringify(rows)
 localStorage.revivalSmallRhythm1='1'
}
if(!localStorage.revivalFiveSizes){
 localStorage.revivalBeforeFiveSizes=JSON.stringify(rows)
 for(const r of rows){
  if(r.reading&&[14,12,10,9,8].includes(r.z)){
   r.cols=columnCount(r.z)
   r.autoCols=true
  }
 }
 localStorage.proofRows=JSON.stringify(rows)
 localStorage.revivalFiveSizes='1'
}
if(!localStorage.revivalMatchedReading){
 localStorage.revivalBeforeMatchedReading=JSON.stringify(rows)
 for(const r of rows){
  const n=[14,12,10,9,8].indexOf(+r.z)
  if(n<0||!r.reading)continue
  if(!readingText.includes(r.t)){
   r.custom=r.t
   r.t=readingText[4+n]
  }
  r.cols=columnCount(r.z)
  r.autoCols=true
 }
 localStorage.proofRows=JSON.stringify(rows)
 localStorage.revivalMatchedReading='1'
}
if(!localStorage.revivalSkipNine){
 if(savedRows)localStorage.revivalBeforeSkipNine=JSON.stringify(savedRows)
 rows=rows.filter(r=>!(r.reading&&+r.z===9))
 for(const r of rows)if(r.reading&&+r.z===8){r.cols=2;r.autoCols=true}
 if(leading.reading.length===9){
  leading.reading.splice(7,1)
  localStorage.revivalDefaultLeading=JSON.stringify(leading)
 }
 localStorage.proofRows=JSON.stringify(rows)
 localStorage.revivalSkipNine='1'
}
if(!localStorage.revivalGolgotha){
 const second=rows.filter(r=>!r.reading)[1]
 if(second?.t==='Ruth & Boaz'){
  second.t=displayText[1]
  localStorage.proofRows=JSON.stringify(rows)
 }
 localStorage.revivalGolgotha='1'
}
if(!localStorage.revivalSkip27Columns){
 const keep=rows.filter(r=>!(+r.z===27 && [2,3].includes(+r.cols)))
 if(keep.length!==rows.length){
  localStorage.revivalBeforeSkip27Columns=JSON.stringify(rows)
  rows=keep
  localStorage.proofRows=JSON.stringify(rows)
 }
 localStorage.revivalSkip27Columns='1'
}
if(!localStorage.revivalSingle16){
 for(const r of rows)if(r.reading&&+r.z===16)r.cols=1
 localStorage.proofRows=JSON.stringify(rows)
 localStorage.revivalSingle16='1'
}
if(!localStorage.revivalThree18){
 for(const r of rows)if(r.reading&&+r.z===18){r.cols=3;r.autoCols=true}
 localStorage.proofRows=JSON.stringify(rows)
 localStorage.revivalThree18='1'
}
// Narrow windows use fewer columns until the reader chooses a count explicitly.
for(const row of rows)if(row.t===originalNumbersInText)row.t=numbersInText
const phoneView=matchMedia('(max-width: 619px)')
function columnsFor(r){
 if(phoneView.matches)return 1
 if(!r.autoCols||!r.reading)return r.cols
 return Math.min(r.cols,innerWidth<620?1:innerWidth<960?2:3)
}
let initialLayout=!savedRows||!localStorage.fixedSpecimenOrder
function setInitialOrder(){
 const host=$('#rows')
 const size=a=>parseFloat(a.querySelector('.sample').style.fontSize)
 const ordered=[...host.children].sort((a,b)=>size(b)-size(a))
 rows=ordered.map(a=>a.specimen)
 host.replaceChildren(...ordered)
 save()
 localStorage.fixedSpecimenOrder='1'
 initialLayout=false
}
function updateReadingVisibility(){
 const seen=new Set()
 for(const article of document.querySelectorAll('#rows article')){
  const sample=article.querySelector('.sample')
  const px=article.specimen.initialSize??=sample.style.fontSize
  const paragraph=article.matches('.reading')||phrases.some(p=>p[1]===sample.textContent)
  article.hidden=!!(phoneView.matches&&!article.dataset.imported&&paragraph&&px&&seen.has(px))
  if(paragraph&&!article.dataset.imported)seen.add(px)
 }
}
const save=()=>localStorage.proofRows=JSON.stringify(rows.filter(r=>!r.imported)),faces={},label=f=>f.label||f.name,url=f=>f.url
function load(f){return faces[f.id]??=new FontFace('F'+f.id,'url('+url(f)+')').load().then(font=>{document.fonts.add(font);return font})}
function options(el,global){
 el.replaceChildren()
 if(!global)el.add(new Option(current.label||current.style||'Regular',''))
 for(let f of data.items)if(global||f.id!==current.id)el.add(new Option(label(f),f.id))
}
function edit(e,t,fn){e.contentEditable='plaintext-only';e.spellcheck=false;e.textContent=t;e.oninput=()=>fn(e.innerText)}
function coverageSets(){
 const sets=[],all=[]
 for(const kind of categories){
  const items=glyphs.filter(g=>category(g)===kind).sort((a,b)=>rank(a,kind)-rank(b,kind))
  if(!items.length)continue
  const chars=items.map(g=>g[5]||g[1]).filter(c=>c&&c!==' ')
  if(!chars.length)continue
  const line=chars.join(kind==='Marks'?'    ':' ')
  all.push(line)
  if(kind==='Uppercase accents'||kind==='Lowercase accents'||kind==='Marks')sets.push([kind,line])
 }
 return [['Full glyph set',all.join('   •   ')],...sets]
}
function openTools(article){
 document.querySelectorAll('article.editing').forEach(a=>{if(a!==article)a.classList.remove('editing')})
 article?.classList.add('editing')
}
document.addEventListener('pointerdown',event=>{
 const row=event.target.closest('article')
 if(!row||!event.target.closest('.row-summary'))openTools(row)
},true)
document.addEventListener('focusin',event=>{
 if(!event.target.closest('.row-summary'))openTools(event.target.closest('article'))
})
let rendering=false
const heightObserver=new ResizeObserver(()=>{
 for(const a of document.querySelectorAll('#rows article.reading'))if(!a.contains(document.activeElement))a.fit()
})
function render(){
 heightObserver.disconnect()
 rendering=true
 const setsForFont=coverageSets()
 $('#rows').replaceChildren()
 rows.forEach(r=>{
 let art=make('article',$('#rows')),bar=make('div',art,null,'tools'),sel=make('select',bar),e=make('div',art,null,'sample')
 art.specimen=r
 if(r.imported)art.dataset.imported=r.imported
 art.classList.toggle("reading",!!r.reading||!!r.blockStyle||phrases.some(p=>p[1]===r.t))
 options(sel,false);sel.value=r.id===current.id?'':r.id||'';sel.title='Select version for this row';sel.setAttribute('aria-label','Font for this row')
 const summary=btn(art,'',()=>{openTools(art);art.focus({preventScroll:true})})
 summary.className='row-summary'
 summary.title='Show specimen controls'
 art.prepend(summary)
 const styleName=make('span',summary),pixels=make('span',summary)
 art.tabIndex=-1
 art.addEventListener('keydown',event=>{
  if(event.key==='Escape'){openTools(null);summary.focus({preventScroll:true})}
 })
 let size
 function num(title,initial,min,max,step,unit,fn){
  const l=make('div',bar,null,'adjust'),isSize=unit==='px',precision=unit==='em'?3:isSize?0:2
  l.title=title
  make('span',l,isSize?'↕A':unit==='em'?'↔':'↕≡','symbol').setAttribute('aria-hidden','true')
  const range=make('input',l),a=make('input',l)
  Object.assign(range,{type:'range',min,step,max:isSize?(r.reading?96:600):max})
  Object.assign(a,{type:'number',min,max,step})
  a.setAttribute('aria-label',title);range.setAttribute('aria-label',title+' slider')
  make('span',l,unit,'unit')
  function display(v){
   if(isSize)range.max=Math.max(r.reading?96:600,v)
   range.value=v;range.setAttribute('aria-valuetext',Number(v).toFixed(precision)+' '+unit)
  }
  function set(v){if(isSize)pixels.textContent=v+'px';a.value=Number(v).toFixed(precision);display(v)}
  function update(v){
   if(unit==='em'&&!r.z)r.z=Number(size.value)
   fn(v);apply()
  }
  range.oninput=()=>{let v=+range.value;set(v);update(v)}
  a.oninput=()=>{if(a.value&&a.validity.valid){display(+a.value);update(+a.value)}}
  a.onblur=()=>set(+range.value)
  a.sync=set;set(initial);return a
 }
 size=num('Font size',r.z||100,5,900,1,'px',v=>r.z=v)
 num('Letter spacing',r.ls.toFixed(3),-.2,.5,.001,'em',v=>r.ls=v)
 const lineHeight=num('Line height',r.lh,.6,3,.01,'×',v=>r.lh=v)
 if(r.align!=='center')r.align='left';r.cols??=1
 function group(key,title,values){
  const group=make('div',bar,null,'layout')
  group.setAttribute('role','group');group.setAttribute('aria-label',title)
  for(const [value,name] of values){
   const b=btn(group,'',()=>{if(key==='cols')r.autoCols=false;r[key]=value;apply()})
   b.title=name;b.setAttribute('aria-label',name);b.dataset.key=key;b.dataset.value=value
   const icon=make('span',b,null,'lines '+value)
   icon.setAttribute('aria-hidden','true')
   for(let i=0;i<(key==='cols'?value:1);i++){
    const stack=make('span',icon)
    for(let j=0;j<5;j++)make('i',stack)
   }
  }
 }
 group('align','Alignment',[['left','Align left'],['center','Center text']])
 group('cols','Columns',[[1,'One column'],[2,'Two columns'],[3,'Three columns']])
 const picker=make('select',bar,null,'sample-picker')
 picker.setAttribute('aria-label','Sample text')
 const choices=[]
 function addChoice(parent,name,text,block=false,features=''){
  const option=new Option(name,String(choices.length))
  choices.push({name,text,block,features})
  parent.append(option)
 }
 const compact=r.reading&&phoneView.matches?[['Reading sample',r.t===numbersInText?readingText[0]:r.t]]:r.reading?
  [['Creation',0],['Paris',1],['Ruth',2],['Córdoba',3],['Night train',4],['Still waters',5],['Print',6],['Field notes',7],['Travel',8]].map(([name,j])=>[name,readingText[j]]):
  [...titles.slice(0,3).map(t=>[t,t]),...phrases]
 for(const [name,text] of compact)addChoice(picker,name===current.name?'Typeface name':name,text,r.reading)
 if(!r.reading&&titles.slice(3,10).includes(r.t))addChoice(picker,r.t,r.t)
 if(r.reading)addChoice(picker,'Numbers in text',numbersInText,true)
 addChoice(picker,'Ligatures',tests.find(t=>t[0]==='Ligatures in words')[1],true,'both')
 if(setsForFont.length)addChoice(picker,'All glyphs',setsForFont[0][1],true,'both')
 const custom=new Option('Your text','custom')
 picker.prepend(custom)
 function reflectText(){
  const j=choices.findIndex(c=>c.text===r.t)
  if(j<0)r.custom=r.t
  custom.hidden=r.custom==null
  picker.value=j<0?'custom':String(j)
  picker.title='Sample text · '+picker.selectedOptions[0].textContent
 }
 reflectText()
 picker.onchange=()=>{
  const choice=picker.value==='custom'?{text:r.custom,...r.customStyle}:choices[+picker.value]
  if(choice.text==null)return
  if(r.t===r.custom)r.customStyle={z:r.z??null,cols:r.cols,lh:r.lh,liga:r.liga,dlig:r.dlig}
  if(!r.reading){
   if(choice.block&&!r.blockStyle){
    r.blockStyle={z:r.z??null,cols:r.cols,lh:r.lh}
    r.z=26;r.lh=1.35
   }else if(!choice.block&&r.blockStyle){
    Object.assign(r,r.blockStyle);delete r.blockStyle
   }
  }
  if(picker.value==='custom'&&r.customStyle)Object.assign(r,r.customStyle)
  const phrase=phrases.find(p=>p[1]===choice.text)
  if(phrase&&!r.reading){r.z=phrase[2];r.lh=1.1}
  if(choice.features)r.liga=true
  if(choice.features==='both')r.dlig=true
  measured="";r.t=choice.text;e.textContent=r.t
  size.sync(r.z||100);lineHeight.sync(r.lh)
  reflectText();apply()
 }
 const oldFigures=()=>r.onum??Boolean(data.items.find(f=>f.id===(r.id||current.id))?.live)
  for(let tag of ['kern','liga','dlig','onum','tnum']){let b=btn(bar,tag,()=>{r[tag]=!(tag==="onum"?oldFigures():r[tag]);apply()});b.dataset.tag=tag;if(tag==='onum')b.title='Old-style numerals';if(tag==='tnum')b.title='Tabular numerals'}
 btn(bar,'Fit',()=>{r.z=null;apply()})
 btn(bar,'＋',()=>{rows.splice(rows.indexOf(r)+1,0,{...r});save();render()}).title='Duplicate row'
 btn(bar,'×',()=>{rows.splice(rows.indexOf(r),1);save();render()}).title='Remove row'
 edit(e,r.t,t=>{r.t=t;reflectText();apply()})
 function fit(){if(r.z)return;e.style.columnCount=1;e.style.fontSize='100px';e.style.whiteSpace='pre';e.style.width='max-content';let v=Math.max(6,Math.min(600,Math.floor(99.6*art.clientWidth/Math.max(1,e.offsetWidth))));e.style.width='';e.style.whiteSpace='';e.style.columnCount=columnsFor(r);size.sync(v);e.style.fontSize=v+'px'}
 // Measure the typeset paragraph itself. Only built-in reading proofs adapt.
 let measured=''
 function fitReading(){
  if(!r.reading)return
  const idx=readingText.indexOf(r.t)
  if(idx<0){measured='';return}
  const small=r.z>=8&&r.z<=14
  const reference=small&&!phoneView.matches?[...document.querySelectorAll('#rows .reading .sample')].find(el=>el.style.fontSize==='16px'):null
  const goal=reference?.offsetHeight||0
  const key=[idx,art.clientWidth,innerHeight,goal,e.style.cssText].join('|')
  if(key===measured)return
  measured=key
  const head=document.querySelector('header').offsetHeight
  const area=(innerHeight-head)*(innerWidth>=850&&innerHeight>=600?(columnsFor(r)>1||+r.z===16?.84:.5):1)
  const line=parseFloat(getComputedStyle(e).lineHeight)
  const budget=(goal||Math.max(100,area-92))*(!phoneView.matches&&+r.z===8?.85:1)+(goal?line*.5:0)
  const primary=[bilingual[0][1],bilingual[1][1],bilingual[2][1],bilingual[3][1],...readingText.slice(4)]
  const blocks=[primary[idx],...primary.slice(idx+1),...primary.slice(0,idx),...bible.map(p=>p[1]),...stories.map(p=>p[1])]
  const source=(phoneView.matches?[...bible.map(p=>p[1]),...primary]:blocks).join('  •  ')
  const words=(source+'  •  '+source).split(/\s+/)

  let low=1,high=words.length
  const estimate=Math.max(10,Math.ceil(budget/line*art.clientWidth/parseFloat(e.style.fontSize)/2.5))
  const show=n=>{e.textContent=words.slice(0,n).join(' ');return e.offsetHeight}
  let n=Math.min(high,estimate)
  while(low<high){
   const h=show(n)
   if(h<=budget)low=n
   else high=n-1
   if(low>=high)break
   n=Math.ceil((low+high)/2)
  }
  let end=low
  const sentence=/[.!?…][”’»“"]?$/
  while(end>1&&!sentence.test(words[end-1]))end--
  if((small&&!phoneView.matches)||end<low*.88||show(end)<budget-line*1.6){
   if(words[low-1]==='•')low--
   show(low)
  }
 }
 function apply(){
  styleName.textContent=r.id?sel.selectedOptions[0]?.textContent||current.name:(current.label||current.style|| (current.live?'Regular':current.name))
  if(r.z)pixels.textContent=r.z+'px'
  e.classList.toggle('cap-accents',/[À-ÝĀ-Ž]/u.test(r.t)&&/[^A-Z]/u.test(r.t)&&!r.reading)
  e.style.textAlign=r.align;e.style.columnCount=columnsFor(r)
  bar.querySelectorAll('[data-key]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.key==="cols"?columnsFor(r):r[b.dataset.key])===b.dataset.value))
  e.style.fontFamily='F'+(r.id||current.id);e.style.letterSpacing=r.ls+'em';e.style.lineHeight=r.lh;e.style.fontKerning=r.kern?'normal':'none'
  e.style.fontFeatureSettings=['kern','liga','dlig',...(r.onum!=null||oldFigures()?['onum']:[]),...(r.tnum!=null?['tnum']:[])].map(tag=>'"'+tag+'" '+Number(tag==="onum"?oldFigures():r[tag])).join(',')
  bar.querySelectorAll('[data-tag]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tag==='onum'?oldFigures():Boolean(r[b.dataset.tag])))
  if(r.z){
   const shownSize=phrases.some(p=>p[1]===r.t)&&!r.reading?Math.min(r.z,Math.round(innerWidth*.097)):r.z
   e.style.fontSize=shownSize+'px';pixels.textContent=shownSize+'px'
  }else fit()
  if(!r.z)pixels.textContent=e.style.fontSize
  fitReading();save();if(!rendering)updateReadingVisibility()
 }
 art.refreshFace=()=>{
  options(sel,false)
  sel.value=r.id===current.id?'':r.id||''
  measured=''
  apply()
 }
 art.fit=()=>{if(!r.reading&&phrases.some(p=>p[1]===r.t))return apply();{e.style.columnCount=columnsFor(r);bar.querySelectorAll('[data-key=cols]').forEach(b=>b.setAttribute('aria-pressed',String(columnsFor(r))===b.dataset.value))}fit();if(!r.z)pixels.textContent=e.style.fontSize;fitReading()};sel.onchange=async()=>{r.id=sel.value;if(r.id)await load(data.items.find(f=>f.id===r.id));apply()}
 if(r.id)load(data.items.find(f=>f.id===r.id)).then(()=>{apply()})
 apply()
 })
 rendering=false;if(initialLayout)setInitialOrder();updateReadingVisibility()
 document.querySelectorAll('#rows article.reading').forEach(a=>a.fit())
 const ref=[...document.querySelectorAll('#rows .reading .sample')].find(el=>el.style.fontSize==='16px')
 if(ref)heightObserver.observe(ref)
}
phoneView.addEventListener('change',()=>render())
onresize=()=>{document.querySelectorAll('article').forEach(a=>a.fit());updateReadingVisibility()}
function svg(el,g,large){
 let [n,ch,w,path,bounds]=g,u=current.upm,b=bounds||[0,0,w,0],l=Math.min(0,b[0])-.09*u,r=Math.max(w,b[2])+.09*u,top=Math.max(.86*u,b[3])+.04*u,bot=Math.min(-.24*u,b[1])-.04*u
 let s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox',[l,-top,r-l,top-bot].join(' '));el.append(s)
 function shape(t,attrs){let a=document.createElementNS(s.namespaceURI,t);for(let k in attrs)a.setAttribute(k,attrs[k]);s.append(a)}
 if(large){for(let x of [0,w])shape('line',{x1:x,x2:x,y1:-top,y2:-bot});shape('line',{x1:l,x2:r,y1:0,y2:0})}
 shape('path',{d:path,transform:'scale(1,-1)'})
}
let selectedName='t',cells=[]
function unicode(c){return c?'U+'+c.codePointAt(0).toString(16).padStart(4,'0').toUpperCase():''}
const referenceOrder={"Uppercase": "ABCDEFGHIJKLMNOPQRSTUVWXYZ", "Lowercase": "abcdefghijklmnopqrstuvwxyz", "Uppercase accents": "\u00c1\u00c0\u0102\u00c2\u00c5\u00c4\u00c3\u0104\u0100\u00c6\u01fc\u0106\u0108\u010c\u010a\u00c7\u010e\u0110\u00d0\u00c9\u00c8\u0114\u00ca\u011a\u00cb\u0116\u0118\u0112\u011e\u011c\u0120\u0122\u0124\u0126\u00cd\u00cc\u012c\u00ce\u00cf\u0128\u0130\u012e\u012a\u0132\u0134\u0136\u0139\u013d\u013b\u0141\u013f\u0143\u0147\u00d1\u0145\u014a\u00d3\u00d2\u014e\u00d4\u00d6\u0150\u00d5\u00d8\u01fe\u014c\u0152\u0154\u0158\u0156\u015a\u015c\u0160\u015e\u0218\u1e9e\u0164\u0162\u021a\u0166\u00da\u00d9\u016c\u00db\u016e\u00dc\u0170\u0168\u0172\u016a\u1e82\u1e80\u0174\u1e84\u00dd\u1ef2\u0176\u0178\u0179\u017d\u017b\u00de", "Lowercase accents": "\u00e1\u00e0\u0103\u00e2\u00e5\u00e4\u00e3\u0105\u0101\u00e6\u01fd\u0107\u0109\u010d\u010b\u00e7\u010f\u0111\u00f0\u00e9\u00e8\u0115\u00ea\u011b\u00eb\u0117\u0119\u0113\u011f\u011d\u0121\u0123\u0125\u0127\u00ed\u00ec\u012d\u00ee\u00ef\u0129\u012f\u012b\u0133\u0131\u0135\u0137\u013a\u013e\u013c\u0142\u0140\u0144\u0148\u00f1\u0146\u014b\u00f3\u00f2\u014f\u00f4\u00f6\u0151\u00f5\u00f8\u01ff\u014d\u0153\u0138\u0155\u0159\u0157\u015b\u015d\u0161\u015f\u0219\u00df\u0165\u0163\u021b\u0167\u00fa\u00f9\u016d\u00fb\u016f\u00fc\u0171\u0169\u0173\u016b\u1e83\u1e81\u0175\u1e85\u00fd\u1ef3\u0177\u00ff\u017a\u017e\u017c\u00fe", "Numerals": "0123456789", "Currency & math": "$\u00a2\u00a3\u00a5\u0e3f\u20a3\u20bd\u20ba\u20a6\u20a7\u20a9\u20ac\u20b9\u20b1\u20ab\u0192+\u2212\u00f7\u00d7=<>#%\u2030\u00a4\u00b1\u00ac\u03bc", "Superscript": "\u2070\u00b9\u00b2\u00b3\u2074\u2075\u2076\u2077\u2078\u2079", "Subscript": "\u2080\u2081\u2082\u2083\u2084\u2085\u2086\u2087\u2088\u2089", "Ordinals": "\u00aa\u00ba", "Standard ligatures": "", "Discretionary ligatures": "", "Ligatures": "\ufb00\ufb03\ufb04\ufb01\ufb02", "Punctuation & symbols": "&@()[]{}/|\\!\u00a1?\u00bf\u00b7\u2022-\u2013\u2014~_.,:;\u2026'\"\u2018\u2019\u201c\u201d\u201a\u201e\u2039\u203a\u00ab\u00bb\u00b0^*\u2020\u2021\u00a7\u00b6\u00a9\u00ae\u2122\u00a6", "Prebuilt fractions": "\u00bd\u2153\u2154\u00bc\u00be\u215b\u215c\u215d\u215e", "Arrows": "\u2190\u2191\u2192\u2193\u2194\u2195\u2196\u2197\u2198\u2199", "Marks": "\u00b4`\u02d8\u02c6\u02c7\u00a8\u02d9\u02dd\u00af\u02da\u02dc\u00b8\u02db", "Other": ""}
let categories=Object.keys(referenceOrder)
function fontCategories(rows){
 const used=[...new Set(rows.map(category))]
 const scripts=[...new Set(rows.map(g=>g[7]).filter(Boolean))].sort()
 const order=Object.keys(referenceOrder)
 order.splice(order.indexOf('Numerals'),0,...scripts)
 order.splice(order.indexOf('Ligatures'),0,'Required ligatures','Contextual ligatures','Historical ligatures')
 order.splice(order.indexOf('Numerals'),0,'Small caps','Letter alternates','Alternates')
 order.splice(order.indexOf('Numerals')+1,0,'Old-style numerals','Tabular numerals','Tabular old-style numerals')
 order.splice(order.indexOf('Superscript'),0,'Numerators','Denominators')
 return [...new Set([...order,...used])].filter(k=>used.includes(k))
}
const ligatureGroups=Object.fromEntries(tests.filter(([label])=>['Standard ligatures','Discretionary ligatures'].includes(label)).map(([label,text])=>[label,text.split(' ')]))
const categoryCache=new WeakMap()
function category(g){
 if(!categoryCache.has(g)){
  const label=LocalFonts.classifyGlyph(g,referenceOrder)
  if(/^(?:(?:Old-style|Lining|Tabular|Proportional) )?numerals$/i.test(label)){
   const name=g[0].toLowerCase(),tags=g[6]||[]
   const old=label==='Old-style numerals'||/onum|osf|oldstyle/.test(name)||tags.includes('onum')
   const tab=label==='Tabular numerals'||/tnum|[.]tf\b|tosf|tabular/.test(name)||tags.includes('tnum')
   categoryCache.set(g,tab?(old?'Tabular old-style numerals':'Tabular numerals'):(old?'Old-style numerals':'Numerals'))
  }else categoryCache.set(g,label)
 }
 return categoryCache.get(g)
}
function rank(g,kind){
 const place=ligatureGroups[kind]?.indexOf(g[5])??-1
 if(place>=0)return place
 const digit=g[8]?.base||g[0].split('.')[0]
 if(/numerals|numerators|denominators|superscript|subscript/i.test(kind)){
  const number='zero one two three four five six seven eight nine'.split(' ').findIndex(d=>digit.toLowerCase().startsWith(d))
  if(number>=0)return number
  if(/^[0-9]$/.test(digit))return Number(digit)
 }
 const i=g[1]?(referenceOrder[kind]||'').indexOf(g[1]):-1
 return i<0?10000:i
}
function updateCategories(){
 const prev=$('#group').value
 const used=new Set(glyphs.map(category))
 $('#group').replaceChildren(new Option('All glyphs',''),...categories.filter(n=>used.has(n)).map(n=>new Option(n,n)))
 if(used.has(prev))$('#group').value=prev
}
function grid(){
 const q=$('#search').value,cat=$('#group').value,gr=$('#grid');gr.replaceChildren();shown=[];cells=[]
 for(let kind of categories){
  if(cat&&cat!==kind)continue
  let subset=glyphs.filter(g=>category(g)===kind&&(!q||g[1]===q||q.length>1&&(g[0]+' '+g[5]+' '+(g[8]?.base||'')+' '+unicode(g[1])).toLowerCase().includes(q.toLowerCase())))
  if(!subset.length)continue
  subset.sort((a,b)=>rank(a,kind)-rank(b,kind)||(a[1]||a[5]||a[0]).localeCompare(b[1]||b[5]||b[0],'en'))
  make('h3',gr,kind)
  const block=make('div',gr,null,'tiles')
  for(let g of subset){
   const i=shown.push(g)-1,a=btn(block,'',()=>detail(i))
   a.title=g[0]+' '+unicode(g[1]);a.setAttribute('aria-label',g[0])
   svg(a,g);if(!g[3])a.append(g[0])
   a.onpointerenter=ev=>{if(ev.pointerType==='mouse')detail(i)}
   a.onfocus=()=>detail(i);cells.push(a)
  }
 }
 $('#count').textContent=shown.length+(shown.length===1?' glyph':' glyphs')
 if(shown.length)detail(Math.max(0,shown.findIndex(g=>g[0]===selectedName)))
 else{make('p',gr,glyphs.length?'No matching glyphs':'This font is available in Specimens. Its glyph outlines could not be read.');$('#big').replaceChildren();$('#gname').textContent=''}
}
// Keep the same coordinate system across every selection and filter in a build.
let glyphFrame
function measureGlyphFrame(font,rows){
 const u=font.upm
 // Golgotha's named RoboFont guides differ from the exported OS/2 values.
 const bounds=new Map(rows.filter(g=>g[1]&&g[4]).map(g=>[g[1],g[4]]))
 const measure=(letters,edge)=>[...letters].map(c=>bounds.get(c)?.[edge]).find(v=>edge===3?v>0:v<0)
 const fallback=[measure('lhkbd',3),measure('HIEFTL',3),measure('xzvw',3),measure('pqygj',1)]
 const metrics=font.live?[750,725,465,-216].map(v=>v*u/1000):fallback.map((alt,i)=>{
  const value=font.metrics?.[i]
  return (i===3?value<0:value>0)?value:alt==null?null:Math.round(alt)
 })
 let top=Math.max(.92*u,...metrics),bot=Math.min(-.26*u,...metrics),width=u
 for(const [,,advance,,bounds] of rows){
  if(!bounds)continue
  top=Math.max(top,bounds[3]);bot=Math.min(bot,bounds[1])
  width=Math.max(width,Math.max(advance,bounds[2])-Math.min(0,bounds[0]))
 }
 return {metrics,top:top+.035*u,bot:bot-.035*u,width}
}
let drawingVersion='',mergedDrawings=null
const loadOriginalDrawings=()=>fetch('./merged.json?v=7881801d').then(r=>r.json()).catch(()=>null)
async function loadMergedDrawings(id){
 const font=data.items.find(f=>f.id===id)
 if(font.saved)return LocalFonts.merge(font.rows)
 return font.drawings??(font.live?loadOriginalDrawings():LocalFonts.merge(font.rows))
}
function showConstruction(svgNode,name,scale){
 const outline=svgNode.querySelector('path')
 outline.removeAttribute('d')
 if(drawingVersion!==current.id){
  const id=drawingVersion=current.id
  mergedDrawings=null
  loadMergedDrawings(id).then(data=>{
   if(drawingVersion===id){mergedDrawings=data;paintGlyph()}
  }).catch(()=>{
   if(drawingVersion===id){drawingVersion='';status('Merge unavailable')}
  })
  return
 }
 if(!mergedDrawings)return
 const shape=mergedDrawings[name]
 if(!shape){$('#gname').textContent=name+' · Merge unavailable';return}
 const [contours,,sourcePath]=shape
 if(sourcePath!=null)outline.setAttribute('d',sourcePath)
 const unit=Math.min(1,Math.max(.64,scale*2.2))/scale
 function add(tag,parent,attrs){
  const shape=document.createElementNS(svgNode.namespaceURI,tag)
  for(const [key,value] of Object.entries(attrs))shape.setAttribute(key,value)
  parent.append(shape)
  return shape
 }
 const layer=add('g',svgNode,{class:'construction',transform:'scale(1,-1)'})
 const arms=add('g',layer,{class:'arms'}),dots=add('g',layer,{class:'controls'}),nodes=add('g',layer,{class:'nodes'})
 const xy=([x,y])=>[x,y].map(v=>Math.round(v*100)/100).join(', ')
 function point(parent,p,kind){
  const [x,y]=p,r=3.2*unit
  const mark=add('circle',parent,{cx:x,cy:y,r:kind==='Control'?2.4*unit:r})
  add('title',mark,{}).textContent=kind+'  '+xy(p)
 }
 function arm(a,b){add('line',arms,{x1:a[0],y1:a[1],x2:b[0],y2:b[1]})}
 for(const contour of contours){
  const len=contour.length
  for(let i=0;i<len;i++){
   const p=contour[i],prev=contour[(i+len-1)%len],next=contour[(i+1)%len]
   if(p[2]){
    const tangent=Boolean(prev[2])!==Boolean(next[2])
    // Compiled fonts may omit the editor's smooth flags. Estimate tangent continuity there.
    const ax=p[0]-prev[0],ay=p[1]-prev[1],bx=next[0]-p[0],by=next[1]-p[1]
    const aligned=!sourcePath&&(!prev[2]||!next[2])&&Math.abs(ax*by-ay*bx)<.04*(ax*bx+ay*by)
    point(nodes,p,(p[3]||aligned)?(tangent?'Tangent':'Smooth'):'Corner')
   }else{
    point(dots,p,'Control')
    if(prev[2])arm(prev,p)
    if(next[2])arm(p,next)
    // TrueType pairs have a shared implied midpoint, unlike cubic handles.
    if(!next[2]){
     let end=i+2
     while(end<i+len&&!contour[end%len][2])end++
     if(end<i+len&&contour[end%len][2]!=='qcurve')continue
     arm(p,next)
     const mid=add('circle',layer,{class:'implied',cx:(p[0]+next[0])/2,cy:(p[1]+next[1])/2,r:2.3*unit})
     add('title',mid,{}).textContent='Implied midpoint'
    }
   }
  }
 }

}
function paintGlyph(){
 const host=$('#big'),g=shown[index];host.replaceChildren()
 if(!g||!host.clientWidth||!host.clientHeight||!glyphFrame)return
 host.classList.toggle('outline',$('#outline').checked)
 const {metrics:[asc,cap,x,desc],top,bot,width}=glyphFrame
 const b=g[4]||[0,0,g[2],0],mid=(Math.min(0,b[0])+Math.max(g[2],b[2]))/2
 const [leftPad,rightPad]=matchMedia('(max-width:850px)').matches?[60,28]:[76,36]
 const scale=0.95*Math.min(host.clientHeight/(top-bot),Math.max(1,host.clientWidth-leftPad-rightPad)/width)
 const offset=Math.max(0,leftPad-(host.clientWidth-width*scale)/2)
 const guides=new Map()
 for(let [label,y] of [['Ascender',asc],['Cap height',cap],['X-height',x],['Baseline',0],['Descender',desc]]){
  if(y==null)continue
  guides.set(y,guides.has(y)?guides.get(y)+' / '+label.toLowerCase():label)
 }
 for(let [y,label] of guides){
  const d=make('div',host,null,'guide');d.style.top=host.clientHeight/2+((top+bot)/2-y)*scale+'px'
  // Separate close labels without moving either metric line.
  const gap=asc!=null&&cap!=null?Math.abs(asc-cap)*scale:0
  if(gap>0 && gap<20 && (y===asc||y===cap))
   d.style.setProperty('--label-y',(y===Math.max(asc,cap)?-1:1)*(20-gap)/2+'px')
  make('span',d,label);make('i',d);make('span',d,y)
 }
 svg(host,g);const s=host.lastChild,sw=host.clientWidth/scale,sh=host.clientHeight/scale
 s.setAttribute('viewBox',[mid-sw/2-offset/scale,-(top+bot)/2-sh/2,sw,sh].join(' '))
 if($('#outline').checked)showConstruction(s,g[0],scale)
}
new ResizeObserver(paintGlyph).observe($('#big'))
function detail(i){
 if(!shown.length)return
 cells[index]?.removeAttribute('aria-pressed')
 index=(i+shown.length)%shown.length;cells[index].setAttribute('aria-pressed','true')
 let [n,c]=shown[index];selectedName=n
 $('#gname').textContent=[unicode(c),n].filter(Boolean).join('   ·   ');paintGlyph()
}
function stepGlyph(delta){if(!cells.length)return;detail(index+delta);cells[index].scrollIntoView({block:'nearest'})}
$('#glyphs').onkeydown=e=>{if(e.target.matches('input,select'))return
 let delta={ArrowRight:1,ArrowLeft:-1,ArrowUp:-10,ArrowDown:10}[e.key]
 if(delta){e.preventDefault();stepGlyph(delta);if(e.target.closest('#grid'))cells[index].focus({preventScroll:true})}}
$('#search').oninput=$('#group').onchange=grid
$('#outline').onchange=()=>{if(shown.length)detail(index)}
async function show(id,refreshRows=false){
 let turn=++epoch,f=data.items.find(x=>x.id===id)||data.items.find(x=>x.id===data.current)||data.items[0]
 let [g]=await Promise.all([f.rows,load(f)])
 if(turn!==epoch)return
 if(current?.id!==f.id&&!(f.familyKey&&f.familyKey===(current?.familyKey||current?.id))){$('#search').value='';$('#group').value=''}
 categories=fontCategories(g)
 current=f;glyphs=g;glyphFrame=measureGlyphFrame(f,g);document.body.style.setProperty('--face','F'+f.id);options($('#family'),true);$('#family').value=f.id;options($('#versions'),true);$('#versions').value=f.id
 $('#download').href=url(f);$('#download').download=f.name+'.'+f.ext
 $('#sync').disabled=false
 $('#sync').title=(follow||(f.saved&&localPreview))?'Check for a new save':f.live&&!f.saved?'Refresh published Golgotha':'Choose a revised font file'
 if(refreshRows){
  rendering=true
  try{document.querySelectorAll('#rows article').forEach(art=>art.refreshFace())}
  finally{rendering=false}
  updateReadingVisibility()
 }else render()
 updateCategories();grid()
}
function status(s){$('#state').textContent=s}
$('#family').onchange=e=>{if(follow)stopWatching();show(e.target.value);status('')}
$('#versions').onchange=async e=>{if(follow)stopWatching();await show(e.target.value);$('#glyphs').scrollIntoView()}
$('#upload').onclick=()=>$('#files').click()
let uploadNumber=0
async function readFont(file){
 const id='local'+(++uploadNumber),ext=file.name.split('.').pop().toLowerCase()
 const bytes=await file.arrayBuffer()
 const f={id,ext,name:file.name.replace(/\.[^.]+$/,''),style:'Regular',upm:1000,rows:[]}
 // Let the browser render a font even when its optional outline data cannot be parsed.
 const face=new FontFace('F'+id,bytes)
 await face.load()
 try{Object.assign(f,LocalFonts.parse(bytes))}catch(err){console.warn('Glyph preview unavailable',err)}
 f.url=URL.createObjectURL(file)
 document.fonts.add(face)
 faces[id]=Promise.resolve(face)
 return f
}
// A local preview reads only its own server. The public site needs a file
// explicitly selected in this tab and never contacts a loopback service.
const localPreview=['127.0.0.1','localhost'].includes(location.hostname)&&location.port==='8765'
let follow=null,readingSave=false,watchTimer
async function fingerprint(blob){
 const digest=await crypto.subtle.digest('SHA-256',await blob.arrayBuffer())
 return Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('')
}
async function acceptVersion(font,next){
 const family=font.familyKey||font.id
 const versions=data.items.filter(f=>(f.familyKey||f.id)===family)
 next.familyKey=family
 next.revision=versions.length+1
 for(const f of versions){
  f.label=f.name+' · '+(f===versions[0]?'Previous · ':'')+'v'+(f.revision||1)
 }
 next.label=next.name+' · Latest · v'+next.revision
 data.items.unshift(next)
 if(next.live)data.current=next.id
 // Let the active font change without losing the reader's place.
 const visible=[...document.querySelectorAll('#rows article')].find(a=>a.getBoundingClientRect().bottom>90)
 const top=visible?.getBoundingClientRect().top
 const row=visible?.specimen
 await show(next.id,next.saved===true)
 const anchor=[...document.querySelectorAll('#rows article')].find(a=>a.specimen===row)
 if(anchor)scrollBy(0,anchor.getBoundingClientRect().top-top)
}
function watchUI(){
 $('#watch').hidden=!localPreview&&!window.showOpenFilePicker
 $('#watch').textContent=follow?'Stop following saves':localPreview?'Follow saved project':'Follow font file…'
 $('#watchNote').textContent=follow?(follow.handle?.name||'RoboFont / Glyphs')+' · Following saves in this tab.':
 localPreview?'Follows the latest saved project on this Mac.':window.showOpenFilePicker?'Select an OTF, TTF, WOFF or WOFF2 to preview changes when the file is replaced.':''
}
function stopWatching(){
 clearInterval(watchTimer)
 follow=null
 watchUI()
}
async function readSave(force=false){
 const source=follow
 if(!source||readingSave||busy||!current)return
 if(!force&&document.hidden)return
 readingSave=true
 try{
  let file,stamp,digest,editor
  if(source.handle){
   file=await source.handle.getFile()
   stamp=file.lastModified+'-'+file.size
   if(!force&&source.stamp===stamp&&!source.failed)return
   digest=await fingerprint(file)
  }else{
   const get=async path=>{
    const res=await fetch(path,{cache:'no-store',headers:{'X-Proof':'1'}})
    if(!res.ok)throw Error('Preview unavailable')
    return res
   }
   const meta=await (await get('./saved.json')).json()
   if(source!==follow)return
   if(meta.message){source.failed=true;status(meta.message);return}
   editor=meta.editor
   digest=stamp=meta.version
   if(!force&&source.stamp===stamp&&!source.failed)return
   if(source.digest!==digest){
    file=new File([await (await get('./saved.otf')).blob()],'Golgotha Live.otf')
    if(await fingerprint(file)!==digest)return
   }
  }
  if(source!==follow)return
  if(source.digest===digest){
   source.stamp=stamp
   if(force||source.failed)status('Already up to date')
   source.failed=false
   return
  }
  const fresh=await readFont(file)
  if(source!==follow){
   document.fonts.delete(await faces[fresh.id]);delete faces[fresh.id];URL.revokeObjectURL(fresh.url)
   return
  }
  fresh.digest=digest
  fresh.saved=true
  fresh.live=editor==='RoboFont'||/^Golgotha( |$)/i.test(fresh.name)
  if(editor==='RoboFont')fresh.name='Golgotha'
  if(source.latest){
   await acceptVersion(source.latest,fresh)
  }else{
   fresh.label=fresh.name+' · Saved'
   data.items.unshift(fresh)
   for(const row of rows)delete row.id
   await show(fresh.id)
  }
  source.latest=fresh
  source.digest=digest
  source.stamp=stamp
  source.failed=false
  status((editor||'File')+' · '+new Date().toLocaleTimeString())
 }catch(err){
  if(source!==follow)return
  source.failed=true
  status(source.handle?'Waiting for a readable font':'Waiting for local preview')
  if(err.name==='NotAllowedError'){stopWatching();status('Select the file again')}
 }finally{readingSave=false}
}
function startWatching(handle){
 stopWatching()
 follow={handle}
 watchUI()
 watchTimer=setInterval(()=>readSave(),1800)
 return readSave(true)
}
$('#watch').onclick=async()=>{
 if(follow){stopWatching();status('Following stopped');return}
 try{
  const [handle]=localPreview?[]:await window.showOpenFilePicker({
   types:[{description:'Font',accept:{'font/otf':['.otf','.ttf','.woff','.woff2']}}],multiple:false
  })
  $('aside').hidden=true
  await startWatching(handle)
 }catch(err){if(err.name!=='AbortError')status('Could not open the file')}
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)readSave()})
watchUI()

async function updateFont(file){
 const font=current,button=$('#sync')
 button.disabled=true
 status('Updating…')
 try{
  let next
  if(font.live&&!font.saved){
   const version=Date.now()
   const get=async path=>{
    const res=await fetch('./'+path+'?refresh='+version,{cache:'no-store'})
    if(!res.ok)throw Error(path)
    return res
   }
   const [binary,rows,drawings]=await Promise.all([
    get('Golgotha.otf').then(r=>r.blob()),get('glyphs.json').then(r=>r.json()),get('merged.json').then(r=>r.json())
   ])
   const digest=await fingerprint(binary)
   const latest=data.items.find(item=>item.live&&!item.saved)
   if(digest===latest.digest){
    if(current!==latest)await show(latest.id)
    status('No new published font')
    return
   }
   const id='published'+(++uploadNumber)
   next={...font,id,digest,url:URL.createObjectURL(binary),rows,drawings}
   await load(next)
  }else{
   const digest=await fingerprint(file)
   if(digest===font.digest){status('File unchanged');return}
   next=await readFont(file)
   next.digest=digest
  }
  await acceptVersion(font,next)
  status('Font updated')
 }catch(error){console.error(error);status('Update failed. Try again.')}
 finally{button.disabled=false}
}
$('#sync').onclick=()=>{
 if(follow)return readSave(true)
 if(current.live&&!current.saved)return updateFont()
 if(current.saved&&localPreview)return startWatching()
 $('#replacement').click()
}
$('#replacement').onchange=e=>{
 const file=e.target.files[0]
 e.target.value=''
 if(file)updateFont(file)
}
async function upload(list){
 if(!list.length)return
 if(busy){status('Please wait for the current files to finish.');return}
 busy=true
 const failures=[],texts=[],fonts=[]
 try{
  for(const file of list){
   status('Reading '+file.name+'…')
   try{
    if(!file.size){failures.push(file.name+' is empty');continue}
    if(/\.txt$/i.test(file.name)||file.type==='text/plain'&&!/\.(otf|ttf|woff2?)$/i.test(file.name)){
     const bytes=new Uint8Array(await file.arrayBuffer())
     const enc=bytes[0]===255&&bytes[1]===254?'utf-16le':bytes[0]===254&&bytes[1]===255?'utf-16be':'utf-8'
     const t=new TextDecoder(enc).decode(bytes).replace(/\r\n?/g,'\n')
     if(!t.trim()){failures.push(file.name+' is empty');continue}
     texts.push({imported:String(++uploadNumber),t,z:24,reading:true,cols:1,lh:1.35,ls:0,kern:true,liga:true,dlig:false})
    }else{
     const incoming=await readFont(file)
     incoming.digest=await fingerprint(file)
     fonts.push(incoming)
    }
   }catch(err){console.warn(err);failures.push('Cannot open '+file.name)}
  }
  if(!current)await ready
  if(fonts.length){
   if(follow)stopWatching()
   data.items.unshift(...fonts)
   for(const r of rows)delete r.id
  }
  rows.push(...texts)
  const last=fonts.at(-1)
  if(last)await show(last.id)
  else if(texts.length)render()
  if(texts.length)document.querySelector('[data-imported="'+texts[0].imported+'"]')?.scrollIntoView({block:'center'})
  if(last&&!last.rows.length)failures.push('Text preview only')
  status(failures.join(' · '))
 }catch(err){console.warn(err);status('Could not display the selection.')}
 finally{busy=false}
}
$('#files').onchange=async e=>{await upload([...e.target.files]);e.target.value=''}
ondragover=e=>e.preventDefault();ondrop=e=>{e.preventDefault();upload([...e.dataTransfer.files])}
$('#jump').onchange=e=>{location.hash=e.target.value;$('#'+e.target.value).scrollIntoView()}
onscroll=()=>{for(let s of document.querySelectorAll('section'))if(s.getBoundingClientRect().top<=130)$('#jump').value=s.id}
$('#menu').onclick=()=>$('aside').hidden=!$('aside').hidden
document.addEventListener('click',e=>{if(!e.target.closest('aside,#menu'))$('aside').hidden=true})
$('#print').onclick=()=>print();$('#add').onclick=()=>{rows.unshift({...defaults()[0],t:'New specimen'});render();scrollTo(0,0);$('.sample').focus();$('aside').hidden=true}
$('#reset').onclick=()=>{if(confirm('Replace your specimen rows with the defaults?')){rows=defaults();initialLayout=true;render();$('aside').hidden=true}}
const themeButton=$('#theme')
const palettes=['white','black']
const paletteNames=['black on white','white on black']
function theme(mode){
 if(!palettes.includes(mode))mode='white'
 document.body.classList.toggle('black',mode==='black')
 const i=palettes.indexOf(mode),next=(i+1)%palettes.length
 themeButton.title='Switch to '+paletteNames[next]
 themeButton.setAttribute('aria-label',themeButton.title+'. Current colors are '+paletteNames[i])
 themeButton.onclick=()=>theme(palettes[next])
 localStorage.proofPalette=mode
}
theme(localStorage.proofPalette||'white')
async function start(){
 const font={id:'golgotha',url:'./Golgotha.otf?v=7881801d',ext:'otf',name:'Golgotha',style:'Regular',upm:1000,live:true,rows:await fetch('./glyphs.json?v=7881801d').then(r=>r.json())}
 // Keep the original download and outlines tied to the face loaded in this tab.
 const [binary,drawings]=await Promise.all([fetch(font.url).then(r=>r.blob()),loadOriginalDrawings()])
 font.digest=await fingerprint(binary)
 font.url=URL.createObjectURL(binary)
 font.drawings=drawings
 data={items:[font],current:font.id}
 for(const row of rows)delete row.id
 await show(font.id)
 if(localPreview)await startWatching()
 if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView()
}
const ready=start().catch(e=>{console.error(e);status('Could not load the specimen. Please refresh.')})

// Build from the current edited text and selected font versions at print time.
function printSheets(){
 $('#paper')?.remove()
 if(!current)return
 const paper=make('div',document.body)
 paper.id='paper'
 function page(title){
  const sheet=make('div',paper,null,'sheet'),head=make('div',sheet,null,'paper-head')
  make('b',head,current.name);make('span',head,title)
  const content=make('div',sheet,null,'paper-content')
  const foot=make('div',sheet,null,'paper-foot')
  make('span',foot,'Type@Cooper');make('span',foot,String(paper.childElementCount).padStart(2,'0'))
  return content
 }
 function typeset(group,title){
  const body=page(title)
  const blocks=group.map(src=>{
   const block=make('div',body,null,'paper-block'),caption=make('div',block,null,'paper-label')
   make('span',caption,src.closest('article').querySelector('.row-summary span').textContent)
   const size=make('span',caption)
   const text=make('div',block,src.textContent,'paper-text')
   for(const k of ['fontFamily','fontFeatureSettings','fontKerning','letterSpacing','textAlign','lineHeight','columnCount'])text.style[k]=src.style[k]
   const target=parseFloat(src.style.fontSize)
   if(title==='Display'){
    text.style.whiteSpace='pre';text.style.width='max-content';text.style.fontSize='100px'
    const fit=100*body.clientWidth*.985/Math.max(1,text.getBoundingClientRect().width)
    text.style.whiteSpace='pre-wrap';text.style.width=''
    return {size,text,target:Math.min(fit,180)}
   }
   return {size,text,target}
  })
  function setScale(scale){
   for(const {size,text,target} of blocks){
    const pt=Math.max(.1,Math.floor(target*scale*7.5)/10)
    text.style.fontSize=pt+'pt';size.textContent=pt+' pt'
   }
   return body.scrollHeight<=body.clientHeight && body.scrollWidth<=body.clientWidth
  }
  let lo=0,hi=1
  if(!setScale(hi)){
   for(let i=0;i<12;i++){
    const mid=(lo+hi)/2
    if(setScale(mid))lo=mid
    else hi=mid
   }
   setScale(lo)
  }
 }
 const samples=id=>[...document.querySelectorAll('#rows article'+id+':not([hidden]) .sample')].filter(e=>e.textContent.trim())
 const display=samples(':not(.reading)'),reading=samples('.reading')
 for(let i=0;i<display.length;i+=5)typeset(display.slice(i,i+5),'Display')
 const large=reading.filter(e=>parseFloat(e.style.fontSize)>42)
 for(let i=0;i<large.length;i+=3)typeset(large.slice(i,i+3),'Specimens')
 for(const el of reading.filter(e=>!large.includes(e)))typeset([el],'Reading sizes')
 let gridBody
 for(const heading of document.querySelectorAll('#grid h3')){
  const tiles=[...heading.nextElementSibling.querySelectorAll('svg')]
  for(let i=0;i<tiles.length;i+=14){
   const newPage=!gridBody||gridBody.clientHeight-(gridBody.lastChild.getBoundingClientRect().bottom-gridBody.getBoundingClientRect().top)<(i?41:70)
   if(newPage){gridBody=page('Glyphs');gridBody.classList.add('paper-grid')}
   if(!i||newPage)make('strong',gridBody,heading.textContent)
   const line=make('div',gridBody,null,'paper-line')
   for(const tile of tiles.slice(i,i+14))line.append(tile.cloneNode(true))
  }
 }
}
window.addEventListener('beforeprint',printSheets)
window.addEventListener('afterprint',()=>$('#paper')?.remove())
