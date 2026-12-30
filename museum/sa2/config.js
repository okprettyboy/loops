/* =========================================================
   Space Atmosphere, Vol. 2 - configuracion del museo
   Aqui cambias todo sin tocar index.html:
   - ALBUM: titulo, portada y colores del museo (sacados de la portada)
   - LAYOUT: las salas en orden de izquierda a derecha.
       circle = sala redonda (x, z = centro, r = radio)
       corridor = pasillo entre la sala anterior y la siguiente (w = ancho,
       windows = ventanas redondas en la pared norte n y sur s, por posicion x)
   - SONGS: una por cancion, en orden del tracklist
       at: donde cuelga el cuadro
         sala redonda -> {r: numero de sala, a: angulo en grados}
           (0 = norte, 90 = este/puerta de salida, 180 = sur, 270 = oeste)
         pasillo -> {r: numero de pasillo, x: posicion, side: 'n' o 's'}
       audio: mp3 de la cancion ('' = sin audio por ahora)
       img: pedazo de la portada para su cuadro
       clip: video .mp4 que aparece en el cuadro ('' = sin video)
       en / es: texto de la tarjeta ('' = solo el nombre)
       more: paginas extra de la tarjeta (puntitos), cada una {en, es}
         y opcional shots:['imagen.png'] = miniaturas que se agrandan al tocarlas
       g: genero en la etiqueta (opcional)
       spotify / apple / youtube: link directo ('' = busqueda del artista)
   Las salas cuentan desde 0: sala 0, pasillo 1, sala 2, pasillo 3, sala 4.
   ========================================================= */
window.AGP={};
AGP.CLIP_DELAY=2.5; // segundos frente al cuadro antes de que empiece el clip
AGP.ALBUM={
 title:'Space Atmosphere, Vol. 2',
 cover:'cover.webp',
 palette:{
  sky:'#cfd6db',fog:'#cdd4d9',wall:'#dde1e4',trim:'#f5f6f7',floor:'#949ea5',
  ink:'#26323a',glow:'236,243,250',intro:['#ffffff','#eceff1','#c6cdd2']
 }
};
AGP.LAYOUT={
 regions:[
  {type:'circle',x:0,z:0,r:11},                                            // sala 0: 1-4 + losa de vidrio
  {type:'corridor',w:7,windows:{n:[12.6,19,23.8],s:[12.6,17.6,24.4]}},     // pasillo 1: 5-6
  {type:'circle',x:35,z:0,r:9,centerpiece:'basin'},                        // sala 2: 7-9 + fuente de agua
  {type:'corridor',w:7},                                                   // pasillo 3
  {type:'circle',x:52.4,z:0,r:7.4}                                         // sala 4: bonus
 ],
 spawn:{x:-2.9,z:0,deg:-90}
};
AGP.ARTIST_LINKS={
 spotify:'https://open.spotify.com/search/Ok%20Pretty%20Boy',
 apple:'https://music.apple.com/search?term=Ok%20Pretty%20Boy',
 youtube:'https://music.youtube.com/search?q=Ok+Pretty+Boy'
};
AGP.SONGS=[
 {t:'Lone Rain',at:{r:0,a:160},audio:'01.mp3',img:'piece-01.webp',clip:'',
  spotify:'https://open.spotify.com/track/5jYcTXdK2QdVdVUwndgxQD',
  apple:'https://music.apple.com/us/song/lone-rain/1755863309',
  youtube:'https://music.youtube.com/watch?v=n-twsBbdPTE',
  en:"Built on a loop by prod. night that ended in thunder and rain, which gave the song its name. I finished the melody first and made the drums on another day.",
  es:"Nació de un loop de prod. night que terminaba con truenos y lluvia; de ahí el nombre. Primero terminé la melodía y otro día hice la batería.",
  more:[
   {en:"I took my time with the melody alone before touching the drums. I think that is what helped this song the most, and I liked the result so much that it opens the album.",
    es:"Me tomé mi tiempo solo con la melodía antes de tocar la batería. Creo que eso fue lo que más ayudó a la canción, y me gustó tanto que abre el álbum."},
   {en:"The album wasn't built around this song; it joined later. I worked on three loops by prod. night, all incredible, and two ended up here: this one and Unseen Echoes.",
    es:"El álbum no nació de esta canción; ella se unió después. Trabajé tres loops de prod. night, todos increíbles, y dos quedaron aquí: este y Unseen Echoes."},
   {en:"“Rain” comes from the storm in the loop. “Lone” comes from the language of ambient trap.",
    es:"“Rain” viene de la tormenta del loop. “Lone” viene del lenguaje del ambient trap."},
   {en:"April 3, 2024: a first draft, no drums yet. May 21: “I think this is the one!” Tap to see our chat.",
    es:"3 de abril de 2024: primer borrador, sin batería. 21 de mayo: “I think this is the one!” Toca para ver el chat.",shots:["chat-01a.webp", "chat-01b.webp"]}
  ]},
 {t:'11 PM In Vegas (Remix)',at:{r:0,a:233},audio:'02.mp3',img:'piece-02.webp',clip:'',
  spotify:'https://open.spotify.com/track/0bomQig9yhmzjX88ggA77A',
  apple:'https://music.apple.com/us/song/11-pm-in-vegas-remix/1755863312',
  youtube:'https://music.youtube.com/watch?v=4qjqty61dp0',
  en:"I loved this Kitt Katt track except for one part, so I asked to remix it. Kitt Katt sent me the project and let me turn it into a new song.",
  es:"Me encantaba este track de Kitt Katt, menos una parte, así que le pedí hacer un remix. Me envió el proyecto y me dejó convertirlo en una canción nueva.",
  more:[
   {en:"I was just listening to Kitt Katt's music when this one stopped me. Everything else in it sounded incredible, and I felt it deserved more attention.",
    es:"Estaba escuchando la música de Kitt Katt cuando esta me detuvo. Todo lo demás sonaba increíble y sentí que merecía más atención."}
  ]},
 {t:'Some Memories',at:{r:0,a:306},audio:'03.mp3',img:'piece-03.webp',clip:'',
  spotify:'https://open.spotify.com/track/77Ns9ucnaxu72AeGyyIQD9',
  apple:'https://music.apple.com/us/song/some-memories/1755863313',
  youtube:'https://music.youtube.com/watch?v=Ig374lCwZJA',
  en:"Zuurkey Beatz showed me his beat and I loved it. I made my own version and kept asking until he agreed to release it. It became a hit.",
  es:"Zuurkey Beatz me mostró su beat y me encantó. Hice mi propia versión e insistí hasta que aceptó sacarla. Se volvió un hit."},
 {t:'Universe Atmos',at:{r:0,a:19},audio:'04.mp3',img:'piece-04.webp',clip:'',
  spotify:'https://open.spotify.com/track/6DsA0uhnclAcxDVctDZzhV',
  apple:'https://music.apple.com/us/song/universe-atmos/1755863315',
  youtube:'https://music.youtube.com/watch?v=OcPBr2HPYwk',
  en:"Imano's loop was already perfect, so the drums had to live up to it: reversed hi-hats, two 808s and a slow intro that climbs to full speed.",
  es:"El loop de Imano ya era perfecto, así que la batería tenía que estar a la altura: hi-hats en reversa, dos 808 y un inicio lento que sube a velocidad normal.",
  more:[
   {en:"One of the 808s is a CTM, closer to the underground trap of that time. I tried to give these drums the best I had.",
    es:"Uno de los 808 es un CTM, más cercano al trap underground de ese tiempo. Intenté dar lo mejor de mí en la batería."}
  ]},
 {t:'Astro',at:{r:1,x:15.5,side:'n'},audio:'05.mp3',img:'piece-05.webp',clip:'',
  spotify:'https://open.spotify.com/track/6yihSQ7HEPHi4JkOBpOgBC',
  apple:'https://music.apple.com/us/song/astro/1755863317',
  youtube:'https://music.youtube.com/watch?v=-TbEz1FXBxw',
  en:"A 50/50 with Kyran: we both worked on the melody and the drums. It may go unnoticed, but it's one to enjoy.",
  es:"Un 50/50 con Kyran: los dos trabajamos melodía y batería. Quizá pasa desapercibida, pero se disfruta."},
 {t:'Unseen Echoes',at:{r:1,x:21.3,side:'s'},audio:'06.mp3',img:'piece-06.webp',clip:'',
  spotify:'https://open.spotify.com/track/1FbJ2KvAlYC0Orly32H4xX',
  apple:'https://music.apple.com/us/song/unseen-echoes/1755863321',
  youtube:'https://music.youtube.com/watch?v=wrOr0CqRFX8',
  en:"My other song with prod. night, and a very experimental one: a subtle snare against an 808 that is aggressive for ambient trap.",
  es:"Mi otra canción con prod. night, muy experimental: un snare sutil contra un 808 agresivo para el ambient trap.",
  more:[
   {en:"Its loop is one of three by prod. night that I worked on. Lone Rain, the song that opens the album, came from another.",
    es:"Su loop es uno de los tres de prod. night que trabajé. De otro salió Lone Rain, la canción que abre el álbum."}
  ]},
 {t:'Go Beyond',at:{r:2,a:220},audio:'07.mp3',img:'piece-07.webp',clip:'',
  spotify:'https://open.spotify.com/track/7wD40z6avKACuWinXB9ky0',
  apple:'https://music.apple.com/us/song/go-beyond/1755863323',
  youtube:'https://music.youtube.com/watch?v=eGPm8m3FY9o',
  en:"Medusa KB sent the loop and I made the drums. A real honor: he has always been an important producer for ambient.",
  es:"Medusa KB me envió el loop y yo hice la batería. Un gran honor: siempre ha sido un productor importante para el ambient."},
 {t:'Driving In Space',at:{r:2,a:320},audio:'08.mp3',img:'piece-08.webp',clip:'',
  spotify:'https://open.spotify.com/track/4qlERLKPYT0do5Thohd2xI',
  apple:'https://music.apple.com/us/song/driving-in-space/1755863325',
  youtube:'https://music.youtube.com/watch?v=-1d4bJknnVQ',
  en:"My space vibe meets the energy of MPM Beats, who also mastered the track.",
  es:"Mi vibra espacial con la energía de MPM Beats, que también masterizó el track."},
 {t:'Uranium Hellcat',at:{r:2,a:40},audio:'09.mp3',img:'piece-09.webp',clip:'',
  spotify:'https://open.spotify.com/track/7voGwfeiVroYJfZ6ni8jPH',
  apple:'https://music.apple.com/us/song/uranium-hellcat/1755863327',
  youtube:'https://music.youtube.com/watch?v=_3zFDInvprM',
  en:"Vita sent me three loops to pick one. They were so good that I asked to use all three. This is one of them.",
  es:"Vita me envió tres loops para elegir uno. Eran tan buenos que le pedí usar los tres. Este es uno de ellos."},
 {t:'Francis (Bonus)',at:{r:4,a:35},audio:'10.mp3',img:'piece-10.webp',clip:'',
  spotify:'https://open.spotify.com/track/4bMirLrpmSE0f0XIjpGZxH',
  apple:'https://music.apple.com/us/song/francis-bonus/1755863359',
  youtube:'https://music.youtube.com/watch?v=UpvwtrPU9oA',
  en:"Francis was also the name of a sweater I loved and lost. It's too cheerful for the rest of the album, so it's a bonus.",
  es:"Francis también era el nombre de un suéter que me gustaba mucho y perdí. Es muy alegre para el resto del álbum, por eso es bonus."},
 {t:'Plugg Cafeteria (Bonus)',at:{r:4,a:145},audio:'11.mp3',img:'piece-11.webp',clip:'',
  spotify:'https://open.spotify.com/track/7sFMX3zaLNPjtQVVgUli1z',
  apple:'https://music.apple.com/us/song/plugg-cafeteria-bonus/1755863360',
  youtube:'https://music.youtube.com/watch?v=2KxZKA8ql-c',
  en:"The plugg track I'd play if I owned a cafeteria. It could have grown into its own album, but I saved it here before it stayed in the vault forever.",
  es:"El track de plugg que pondría si tuviera una cafetería. Pudo ser un álbum propio, pero la rescaté aquí antes de que se quedara en el baúl para siempre.",
  more:[
   {en:"Why did it never become an album? I didn't make more songs in that style that I liked, so this one stayed as the only taste of the idea.",
    es:"¿Por qué no llegó a ser un álbum? No hice más canciones en ese estilo que me gustaran, así que esta quedó como la única muestra de la idea."}
  ]}
];
AGP.TXT={
 en:{sub:'Ok Pretty Boy · 11 songs',enter:'Enter the museum',loading:'Loading…',now:'now playing',start:'Start',center:'Center',albumTag:'Ok Pretty Boy · album · 2024',
  album1:'An ambient trap album: ethereal pads, bells and nostalgic melodies over soft trap drums. Made for late nights, studying and long drives.',
  album2:'Produced, mixed and mastered by Ok Pretty Boy, with prod. night, Kitt Katt, Zuurkey Beatz, Imano, Kyran, Medusa KB, MPM Beats and Vita.',
  hintD:'Your mouse is your view · WASD or arrow keys to walk · click a frame to go to it',
  hintT:'Use the buttons at the bottom to walk through the museum',
  look:'Drag anywhere to look around \u00b7 it\u2019s 3D',
  tip:'Use these buttons to walk the museum in order. You can also drag to look around and tap the floor to move.',
  escLock:'free your cursor to click links',escFree:'click the room to look around again',langBtn:'ES',langAria:'Cambiar a español',prev:'Previous song',next:'Next song',zoom:'Enlarge image',close:'Close'},
 es:{sub:'Ok Pretty Boy · 11 canciones',enter:'Entrar al museo',loading:'Cargando…',now:'sonando',start:'Empezar',center:'Centro',albumTag:'Ok Pretty Boy · álbum · 2024',
  album1:'Un álbum de ambient trap: pads etéreos, campanas y melodías nostálgicas sobre baterías de trap suaves. Hecho para noches largas, estudiar y manejar.',
  album2:'Producido, mezclado y masterizado por Ok Pretty Boy, con prod. night, Kitt Katt, Zuurkey Beatz, Imano, Kyran, Medusa KB, MPM Beats y Vita.',
  hintD:'El mouse es tu mirada · WASD o flechas para caminar · clic en un cuadro para ir',
  hintT:'Usa los botones de abajo para recorrer el museo',
  look:'Arrastra para mirar a tu alrededor \u00b7 es 3D',
  tip:'Usa estos botones para recorrer el museo en orden. También puedes arrastrar para mirar y tocar el piso para moverte.',
  escLock:'suelta el mouse para dar clic en los links',escFree:'da clic en la sala para volver a mirar',langBtn:'EN',langAria:'Switch to English',prev:'Canción anterior',next:'Canción siguiente',zoom:'Agrandar imagen',close:'Cerrar'}
};
