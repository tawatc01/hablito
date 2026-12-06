// Intermediate course: listening, speaking, responding and scripted conversation scenes.
// accept patterns: space = all of these words needed; "|" = any one of these; each word matches by its start (so "viv" matches "vivía").
const L_=(say,options,correctIdx)=>({type:'listen',prompt:'What did you hear?',content:{say,options:options.map((t,i)=>({text:t,correct:i===(correctIdx||0)}))}});
const S_=(say,en)=>({type:'speak',prompt:'Say this out loud',content:{say,en}});
const R_=(ask,en,hint,accept)=>({type:'respond',prompt:'Answer out loud',content:{ask,en,hint,accept}});
const B_=(parts,correct,options)=>({type:'fill_blank',prompt:'Complete the sentence',content:{sentence_parts:parts,correct_word:correct,options}});
const T_=(src,words,extra)=>({type:'translate',prompt:'Translate this sentence',content:{source_text:src,correct_words:words,word_bank:words.concat(extra)}});
const M_=(q,opts)=>({type:'multiple_choice',prompt:'Which is the correct translation?',content:{question:q,options:opts.map((t,i)=>({text:t,correct:i===0}))}});
const t=(npc,en,hint,accept)=>({npc,en,hint,accept});
const PRET='fui|hice|visite|comi|vi|jugue|trabaje|estuve|sali|descanse|limpie|cocine|lei|dormi|camine|compre|tuve|hable|baile|escuche|corri|nade|viaje|pase|quede|fuimos|hicimos|comimos|vimos|salimos|estudie|ayude|conoci|volvi|llegue|celebre|tome';

const COURSE2=[
{title:'Talk about your past',skills:[
 {title:'Last weekend',lessons:[[
  L_('El sábado fui al cine con mis amigos.',['On Saturday I went to the cinema with my friends.','On Saturday I go to the cinema with my friends.','On Sunday I went to the beach with my friends.','On Saturday my friends went to the cinema without me.']),
  S_('Ayer comí en un restaurante nuevo.','Yesterday I ate at a new restaurant.'),
  B_(['El domingo nosotros ',' una película muy buena.'],'vimos',['vimos','vemos','veremos','veíamos']),
  R_('¿Qué hiciste el fin de semana pasado?','What did you do last weekend?','Fui a la playa con mi familia.',[PRET]),
  T_('Mi hermana llegó tarde porque perdió el autobús.',['My','sister','arrived','late','because','she','missed','the','bus.'],['early','train','lost']),
  S_('No pude salir porque estaba muy cansado.',"I couldn't go out because I was very tired."),
 ],{scene:{title:'Catching up with a friend',setting:'You bump into your friend Lucía on Monday morning.',turns:[
  t('¡Hola! ¿Qué tal tu fin de semana?','Hi! How was your weekend?','Estuvo muy bien, gracias.',['bien|genial|mal|tranquil|divertid|aburrid|regular|fenomenal|increible|excelente|estupend|fatal|estuvo|fue']),
  t('¡Qué bien! ¿Y qué hiciste?','Great! And what did you do?','Fui a la playa con mi familia.',[PRET]),
  t('¿Con quién fuiste?','Who did you go with?','Fui con mis amigos.',['con|sol|nadie']),
  t('¿Y qué tal la comida? ¿Comiste algo rico?','And the food? Did you eat something tasty?','Sí, comí paella. Estaba deliciosa.',['si|no|comi|comimos|estaba|deliciosa|rica']),
  t('Yo me quedé en casa todo el fin de semana. ¿Quieres salir el próximo sábado?','I stayed home all weekend. Do you want to go out next Saturday?','¡Claro! ¿A dónde vamos?',['si|claro|vale|bueno|perfecto|genial|no|siento|puedo|encantaria|vamos']),
  t('¡Perfecto! Te escribo el viernes. ¡Hasta luego!',"Perfect! I'll message you on Friday. See you!",'¡Hasta luego!',['hasta|adios|chao|vemos|vale|gracias|bueno']),
 ]}}]},
 {title:'Childhood memories',lessons:[[
  L_('Cuando era pequeña, vivía en el campo.',['When I was little, I lived in the countryside.','When I was little, I worked in the countryside.','When I am older, I will live in the countryside.','When I was little, I lived in the city.']),
  S_('Todos los veranos íbamos a la casa de mis abuelos.',"Every summer we used to go to my grandparents' house."),
  B_(['De niño, yo siempre ',' al fútbol en el parque.'],'jugaba',['jugaba','jugué','juego','jugaré']),
  R_('¿Dónde vivías cuando eras niño?','Where did you live as a child?','Vivía en Durban.',['viv|cre|en']),
  R_('¿Cuál era tu comida favorita de niño?','What was your favourite food as a child?','Mi comida favorita era la pizza.',['era|gustaba|encantaba|comia']),
  T_('Mi abuela siempre nos contaba historias.',['My','grandmother','always','told','us','stories.'],['never','grandfather','songs']),
 ],{scene:{title:'Old photos',setting:'A friend finds an old photo album at your house.',turns:[
  t('Mira esta foto. ¿Eres tú de pequeño?','Look at this photo. Is that you as a kid?','Sí, soy yo. Tenía seis años.',['si|no|soy|era|tenia']),
  t('¡Qué gracioso! ¿Dónde vivías entonces?','How funny! Where did you live back then?','Vivía en un pueblo pequeño.',['viv|en|cerca']),
  t('¿Y cómo eras de niño? ¿Tímido o travieso?','And what were you like as a kid? Shy or naughty?','Era muy travieso.',['era|timid|travies|tranquil|activ|curios']),
  t('¿Qué te gustaba hacer después de la escuela?','What did you like to do after school?','Me gustaba jugar con mis amigos.',['gustaba|jugaba|leia|veia|ayudaba|hacia|iba|nadaba|corria|dibujaba|jugar|leer|ver']),
  t('Yo pasaba horas leyendo cómics. ¿Tenías una mascota?','I spent hours reading comics. Did you have a pet?','Sí, tenía un perro que se llamaba Max.',['si|no|tenia|teniamos']),
  t('¡Qué bonito! Me encanta hablar de estas cosas.','How lovely! I love talking about these things.','A mí también.',['tambien|si|yo|claro|gracias|mi']),
 ]}}]},
 {title:'At the doctor',lessons:[[
  L_('Me duele la cabeza desde ayer.',['My head has hurt since yesterday.','My stomach has hurt since yesterday.','My head will hurt tomorrow.','My back hurt yesterday.']),
  S_('Tengo fiebre y me siento muy cansado.','I have a fever and I feel very tired.'),
  B_(['Me ',' los pies después de caminar tanto.'],'duelen',['duelen','duele','dolió','dolor']),
  R_('¿Qué le pasa? ¿Qué síntomas tiene?','What is wrong? What symptoms do you have?','Me duele la garganta y tengo tos.',['duele|duelen|tengo|siento|estoy']),
  M_('You should rest and drink lots of water.',['Debería descansar y beber mucha agua.','Debería correr y beber mucho café.','Debe descansar y comer mucha agua.','Debería descansar sin beber agua.']),
  S_('¿Cada cuántas horas tengo que tomar la pastilla?','How often do I have to take the pill?'),
 ],{scene:{title:"At the doctor's",setting:'You are not feeling well and see a doctor.',turns:[
  t('Buenos días. Siéntese, por favor. ¿Qué le pasa?',"Good morning. Please sit down. What's wrong?",'Me duele mucho el estómago.',['duele|duelen|tengo|siento|estoy|enferm']),
  t('Vaya. ¿Desde cuándo se siente así?','Oh dear. Since when have you felt like this?','Desde hace dos días.',['desde|hace|ayer|anoche|dia|semana|lunes|martes|miercoles|jueves|viernes|sabado|domingo|manana']),
  t('¿Tiene fiebre?','Do you have a fever?','Sí, un poco.',['si|no|creo|poco']),
  t('¿Es alérgico a algún medicamento?','Are you allergic to any medication?','No, no soy alérgico a nada.',['si|no|soy|penicilina']),
  t('Bien. Le voy a recetar unas pastillas. Tome una cada ocho horas. ¿Tiene alguna pregunta?',"Good. I'll prescribe some pills. Take one every eight hours. Any questions?",'¿Puedo ir al trabajo mañana?',['no|si|puedo|tengo|debo|cuando|cuanto|que|como|gracias|nada|ninguna']),
  t('Descanse y beba mucha agua. ¡Que se mejore!','Rest and drink plenty of water. Get well soon!','Muchas gracias, doctor.',['gracias|adios|vale|bueno|hasta']),
 ]}}]},
]},
{title:'Plans & opinions',skills:[
 {title:'Making plans',lessons:[[
  L_('Este verano vamos a viajar a México.',["This summer we're going to travel to Mexico.",'Last summer we travelled to Mexico.',"This winter we're going to travel to Mexico.","This summer they're going to live in Mexico."]),
  S_('¿Te apetece ir al concierto el viernes?','Do you fancy going to the concert on Friday?'),
  B_(['Mañana ',' a llover, así que llevaré paraguas.'],'va',['va','voy','fue','iba']),
  R_('¿Qué vas a hacer este fin de semana?','What are you going to do this weekend?','Voy a visitar a mi familia.',['voy|vamos|ire|iremos|pienso|quiero|tengo']),
  T_('Si hace buen tiempo, iremos a la playa.',['If','the','weather','is','good,','we','will','go','to','the','beach.'],['bad','mountains','went']),
  R_('¿Dónde te gustaría vivir en el futuro?','Where would you like to live in the future?','Me gustaría vivir en España.',['gustaria|quiero|quisiera|vivir|viviria|en']),
 ],{scene:{title:'Planning a Saturday',setting:'Your friend Marco calls you on Thursday.',turns:[
  t('Oye, ¿estás libre el sábado?','Hey, are you free on Saturday?','Sí, estoy libre por la tarde.',['si|no|estoy|creo|depende|tengo']),
  t('¿Te apetece hacer algo juntos?','Do you fancy doing something together?','¡Claro! ¿Qué te apetece hacer?',['si|claro|vale|me|bueno|genial|por|no']),
  t('Podemos ir al cine o a cenar. ¿Qué prefieres?','We could go to the cinema or out for dinner. Which do you prefer?','Prefiero ir a cenar.',['prefier|cine|cenar|cena|ambos|las|me|mejor']),
  t('¡Buena idea! ¿A qué hora quedamos?','Good idea! What time shall we meet?','¿Quedamos a las siete?',['las|hora|siete|ocho|seis|nueve|cinco|tarde|noche|mediodia|quedamos|1|2|3|4|5|6|7|8|9']),
  t('Vale. ¿Dónde nos vemos?','OK. Where shall we meet?','Nos vemos en la plaza.',['en|delante|cerca|plaza|casa|estacion|restaurante|centro|parque|alli|aqui']),
  t('¡Genial! Entonces nos vemos el sábado.','Great! See you on Saturday then.','¡Perfecto, hasta el sábado!',['perfecto|vale|hasta|genial|nos|adios|bien|si']),
 ]}}]},
 {title:'Giving opinions',lessons:[[
  L_('Creo que la película fue demasiado larga.',['I think the film was too long.',"I don't think the film was long.",'I think the book was too short.','They think the film is too long.']),
  S_('En mi opinión, es mejor vivir en la ciudad.',"In my opinion, it's better to live in the city."),
  B_(['No creo que ',' una buena idea.'],'sea',['sea','es','será','fue']),
  R_('¿Qué opinas de las redes sociales?','What do you think about social media?','Creo que son útiles, pero adictivas.',['creo|pienso|opino|me|en|son|es|depende|odio|encantan|gustan']),
  M_('I agree with you, but...',['Estoy de acuerdo contigo, pero...','Estoy de acuerdo con tú, pero...','Soy de acuerdo contigo, pero...','Tengo de acuerdo contigo, pero...']),
  R_('¿Prefieres la playa o la montaña? ¿Por qué?','Do you prefer the beach or the mountains? Why?','Prefiero la playa porque me encanta nadar.',['prefier|playa|montana|gusta|encanta porque|ya|pues|como']),
 ],{scene:{title:'Talking about a film',setting:'Your colleague Sara recommended a film last week.',turns:[
  t('¿Viste la película que te recomendé?','Did you see the film I recommended?','Sí, la vi anoche.',['si|no|vi|todavia|aun']),
  t('¿Y qué te pareció?','And what did you think of it?','Me pareció muy interesante.',['parecio|gusto|encanto|creo|pienso|fue|era|muy|bien|buena|mala|aburrid|interesant|genial|horrible']),
  t('¿Qué fue lo que más te gustó?','What did you like most?','Lo que más me gustó fue el final.',['final|actor|actriz|music|historia|personaje|principio|gusto|encanto|escena|efectos|fotografia|todo|nada']),
  t('Pues a mí el final no me convenció. ¿Estás de acuerdo?',"Well, the ending didn't convince me. Do you agree?",'No estoy de acuerdo, me pareció perfecto.',['acuerdo|si|no|razon|creo|pienso|tienes']),
  t('Bueno, cada uno tiene su opinión. ¿Me recomiendas alguna serie?','Well, everyone has their own opinion. Can you recommend a series?','Te recomiendo una serie española muy buena.',['recomiendo|si|deberias|mira|tienes|no|claro|una|la']),
  t('¡Gracias! La veré este fin de semana.',"Thanks! I'll watch it this weekend.",'¡Ya me contarás!',['ya|vale|de|espero|genial|bien|perfecto|contaras|dime|gracias']),
 ]}}]},
 {title:'Job interview',lessons:[[
  L_('Tengo cinco años de experiencia en ventas.',['I have five years of experience in sales.','I have fifteen years of experience in sales.','I want five years of experience in sales.','I had five weeks of experience in sales.']),
  S_('Me considero una persona responsable y trabajadora.','I consider myself a responsible and hard-working person.'),
  B_(['Llevo tres años ',' en esta empresa.'],'trabajando',['trabajando','trabajado','trabajar','trabajo']),
  R_('Hábleme un poco de usted.','Tell me a little about yourself.','Me llamo Ana, soy enfermera y tengo treinta años.',['me|soy|tengo|trabajo|vivo|estudi']),
  R_('¿Por qué quiere trabajar con nosotros?','Why do you want to work with us?','Porque admiro mucho su empresa.',['porque|quiero|me|creo|admiro|su|sus|es']),
  T_('¿Cuándo podría empezar?',['When','could','you','start?'],['did','finish','we']),
 ],{scene:{title:'The interview',setting:'You are interviewing for a job at a hotel in Madrid.',turns:[
  t('Buenos días, encantada. Siéntese, por favor.','Good morning, nice to meet you. Please sit down.','Buenos días, encantado. Gracias.',['buenos|encantad|gracias|hola|mucho|igual']),
  t('Cuénteme, ¿qué experiencia tiene?','Tell me, what experience do you have?','Trabajé tres años como recepcionista.',['trabaj|tengo|he|ano|soy|fui|experiencia|estudie']),
  t('¿Cuál cree que es su mayor punto fuerte?','What do you think is your greatest strength?','Soy muy organizado y aprendo rápido.',['soy|mi|creo|puedo|se|trabajo|aprendo|tengo']),
  t('¿Y su punto débil?','And your weakness?','A veces soy demasiado perfeccionista.',['soy|me|mi|creo|tengo|veces|demasiado|no']),
  t('Muy bien. ¿Tiene alguna pregunta para nosotros?','Very good. Do you have any questions for us?','Sí, ¿cuál sería el horario?',['si|no|cual|cuando|cuanto|como|que|donde|hay|puedo|seria|ninguna']),
  t('Perfecto. Le llamaremos la semana que viene. ¡Gracias por venir!',"Perfect. We'll call you next week. Thanks for coming!",'Gracias a usted. Que tenga un buen día.',['gracias|adios|hasta|igual|buen']),
 ]}}]},
]},
{title:'Getting things done',skills:[
 {title:'At the hotel',lessons:[[
  L_('El aire acondicionado de mi habitación no funciona.',["The air conditioning in my room doesn't work.","The heating in my room doesn't work.",'The air conditioning in my room is too loud.',"The light in the bathroom doesn't work."]),
  S_('Tengo una reserva a nombre de García.','I have a reservation under the name García.'),
  B_(['¿Podría ',' otra toalla, por favor?'],'traerme',['traerme','traigo','trae','traje']),
  R_('¿En qué puedo ayudarle?','How can I help you?','Quisiera cambiar de habitación, por favor.',['quisiera|quiero|podria|puede|necesito|tengo|hay|me|la|el|mi']),
  M_('Is breakfast included?',['¿Está incluido el desayuno?','¿Es incluido el desayuno?','¿Está incluida la cena?','¿Está incluido el almuerzo?']),
  S_('¿A qué hora hay que dejar la habitación?','What time do we have to check out?'),
 ],{scene:{title:'A problem at the hotel',setting:'It is late and something is wrong in your room. You call reception.',turns:[
  t('Recepción, buenas noches. ¿En qué puedo ayudarle?','Reception, good evening. How can I help you?','Hola, hay un problema en mi habitación.',['hay|tengo|no|problema|quisiera|necesito|podria|habitacion|funciona']),
  t('Lo siento mucho. ¿Cuál es el problema exactamente?',"I'm very sorry. What exactly is the problem?",'La ducha no tiene agua caliente.',['no|esta|hay|hace|funciona|ruido|sucia|rot|frio|calor']),
  t('¿Me dice su número de habitación, por favor?','Could you tell me your room number, please?','Es la habitación trescientos doce.',['es|la|habitacion|uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|cien|doscient|trescient|cuatrocient|quinient|0|1|2|3|4|5|6|7|8|9']),
  t('Puedo enviar a alguien ahora mismo o cambiarle de habitación. ¿Qué prefiere?','I can send someone right now or move you to another room. Which do you prefer?','Prefiero cambiar de habitación.',['prefier|cambi|envie|enviar|mande|alguien|mejor|otra|la']),
  t('Muy bien. Y como compensación, el desayuno de mañana es gratis.',"Very well. And as compensation, tomorrow's breakfast is free.",'¡Qué amable! Muchas gracias.',['gracias|amable|perfecto|genial|vale|bien|estupendo']),
  t('De nada. ¿Necesita algo más?',"You're welcome. Do you need anything else?",'No, eso es todo. Buenas noches.',['no|si|nada|eso|todo|buenas|gracias']),
 ]}}]},
 {title:'Shopping & returns',lessons:[[
  L_('Quería devolver esta camisa porque me queda pequeña.',["I wanted to return this shirt because it's too small for me.","I wanted to return this shirt because it's too big for me.","I wanted to buy this shirt because it's small.","I wanted to return these trousers because they're too small."]),
  S_('¿Tiene esta chaqueta en una talla más grande?','Do you have this jacket in a bigger size?'),
  B_(['Si no ',' el recibo, no podemos devolverle el dinero.'],'tiene',['tiene','tenía','tenga','tuviera']),
  R_('¿Cómo quiere pagar?','How would you like to pay?','Con tarjeta, por favor.',['con|en|tarjeta|efectivo|movil']),
  R_('¿Le puedo ayudar en algo?','Can I help you with anything?','Sí, estoy buscando unos zapatos negros.',['si|no|busco|estoy|quisiera|quiero|necesito|solo|gracias|mirando']),
  T_('Me lo llevo.',["I'll",'take','it.'],['leave','them','bring']),
 ],{scene:{title:'Returning a jacket',setting:'You bought a jacket yesterday, but it does not fit.',turns:[
  t('Hola, buenas tardes. ¿Qué desea?','Hello, good afternoon. How can I help?','Hola, quería devolver esta chaqueta.',['queria|quiero|quisiera|devolver|cambiar|vengo|tengo|necesito']),
  t('Claro. ¿Qué problema tiene?',"Of course. What's the problem with it?",'Me queda grande.',['queda|tiene|esta|no|es|rot|mancha|grande|pequen|color|gusta']),
  t('¿Tiene el recibo?','Do you have the receipt?','Sí, aquí lo tiene.',['si|no|aqui|lo|tengo|perdi']),
  t('Perfecto. ¿Quiere el dinero o prefiere cambiarla por otra talla?','Perfect. Do you want your money back, or would you rather exchange it for another size?','Prefiero cambiarla por una talla mediana.',['prefier|quiero|quisiera|dinero|cambi|otra|talla|mejor|devuel']),
  t('Aquí tiene. ¿Quiere probársela?','Here you are. Would you like to try it on?','Sí, ¿dónde están los probadores?',['si|no|donde|vale|claro|gracias|bueno']),
  t('Al fondo a la derecha. ¡Que tenga un buen día!','At the back on the right. Have a nice day!','Gracias, igualmente.',['gracias|igual|adios|hasta|usted']),
 ]}}]},
 {title:'Getting around',lessons:[[
  L_('Siga recto y gire a la izquierda en el semáforo.',['Go straight on and turn left at the traffic lights.','Go straight on and turn right at the traffic lights.','Turn back and go left at the roundabout.','Go straight on and stop at the traffic lights.']),
  S_('Perdone, ¿cómo llego a la estación de tren?','Excuse me, how do I get to the train station?'),
  B_(['El autobús ',' cada quince minutos.'],'pasa',['pasa','pasó','pase','pasar']),
  R_('¿Cómo vienes al trabajo normalmente?','How do you normally get to work?','Normalmente vengo en coche.',['en|vengo|voy|tomo|cojo|camin|conduzco|coche|bus|autobus|tren|metro|taxi|bici|pie']),
  M_('How long does it take to get there?',['¿Cuánto se tarda en llegar?','¿Cuánto cuesta en llegar?','¿Cuándo se tarda en llegar?','¿Cuánto tiempo hace para llegar?']),
  S_('Un billete de ida y vuelta a Sevilla, por favor.','A return ticket to Seville, please.'),
 ],{scene:{title:'Lost in the city',setting:'You are trying to find a museum in a new city. A local stops to help.',turns:[
  t('Hola, ¿te puedo ayudar? Pareces perdido.','Hi, can I help you? You look lost.','Sí, por favor. Busco el museo.',['si|busco|estoy|donde|como|no|gracias|necesito|quiero']),
  t('El museo está bastante lejos. ¿Vas a pie o en transporte público?','The museum is quite far. Are you walking or taking public transport?','Prefiero ir en metro.',['pie|camin|metro|autobus|bus|taxi|tren|bici|transporte|en|prefier|voy']),
  t('Entonces toma la línea dos del metro y bájate en la tercera parada. ¿Lo tienes?','Then take metro line two and get off at the third stop. Got it?','Línea dos, tercera parada. Entendido.',['si|linea|tercera|entendido|vale|creo|no|repet|perdon|dos|claro']),
  t('Perfecto. ¿Sabes dónde comprar el billete?','Perfect. Do you know where to buy a ticket?','No, ¿dónde lo compro?',['no|si|donde|en|maquina|taquilla']),
  t('En las máquinas de la entrada. Cuesta un euro y medio.','At the machines by the entrance. It costs one and a half euros.','Muchas gracias por tu ayuda.',['gracias|vale|perfecto|genial|bien|amable']),
  t('¡De nada! Disfruta del museo.',"You're welcome! Enjoy the museum.",'¡Gracias, adiós!',['gracias|adios|hasta|chao|igual']),
 ]}}]},
]},
];
