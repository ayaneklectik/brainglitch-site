// every word and fact on the site. change text here, then run: npm run build
export const SITE={url:'https://brainglitch.concordleads.cloud',name:'Brain Glitch',phone:'8801887522849',phoneText:'+880 1887-522849',ig:'https://www.instagram.com/brainglitch.studio/',fb:'https://www.facebook.com/profile.php?id=61568968528855',yt:'https://www.youtube.com/@brainisglitching',date:'2026-12-30',
 title:'Brain Glitch | 3D animation and video editing for Reels and Shorts',
 desc:'3D animation, promo videos, reels and Instagram carousels for businesses. Promo videos $45, 15 second reels $25, carousels $15. Order on WhatsApp.'};
export const FILMS=[
 {id:'goose',slug:'goose-vs-jet-engine',name:'Goose vs. jet engine',kind:'Realistic 3D explainer',sec:64.3,size:'1080 × 1920',fps:60,sound:'Voiceover, music and sound effects',
  short:'Why jet engines have no mesh to keep birds out.',
  title:'Goose vs. jet engine: a realistic 3D explainer video',
  text:['Put a mesh over a jet engine and the geese stay out. So why does no airliner have one? This one-minute explainer answers that with a goose, a plane and a lot of ice.','The plane, the goose, the clouds and the ice are all 3D. The light bounces the way it does in a real photo, which is why the metal looks like metal. Captions are timed to the voice, word by word.']},
 {id:'cliff',slug:'cliff-dream',name:'Cliff dream',kind:'First-person 3D film',sec:32.5,size:'2160 × 3840 (4K)',fps:60,sound:'Sound effects and one spoken line',
  short:'You open your eyes on the edge of a cliff. Then you fall.',
  title:'Cliff dream: a first-person 3D falling film in 4K',
  text:['Two blinks, a bright sky, and your feet are on the edge. Half a minute later you have fallen, hit the water and gone under. You only ever see your own hands and legs.','The sea runs on a real wave simulation. The whole film is one shot, and it loops through a blink, so the end leads straight back to the start.']},
 {id:'run',slug:'dream-run-parkour',name:'Dream run',kind:'First-person 3D film',sec:29.6,size:'2160 × 3840 (4K)',fps:60,sound:'Sound effects only',
  short:'Rooftop parkour, seen through your own eyes.',
  title:'Dream run: first-person rooftop parkour in 3D',
  text:['A jump, a slide, a steel beam and a wall run on glass, all from the runner’s point of view. The camera looks straight down in the big jumps, so your stomach drops with it.','It is one continuous shot around a closed route. The runner lands on the roof where the film began, so it plays forever with no visible cut.']},
 {id:'lemon',slug:'this-lemon-is-not-yellow',name:'This lemon isn’t yellow',kind:'3D explainer',sec:75.8,size:'1080 × 1920',fps:60,sound:'Voiceover, piano and sound effects',
  short:'Your screen has no yellow light. This lemon proves it.',
  title:'This lemon isn’t yellow: a 3D video about how screens fake colour',
  text:['Screens only have red, green and blue lights. This video shows how two of them trick your brain into seeing a yellow lemon, and then plays a colour trick on your own eyes.','The captions are built from red, green and blue copies that slide together into white. The style explains the idea along with the voice.']},
 {id:'cube',slug:'endless-cube-loop',name:'Endless cube',kind:'Seamless loop',sec:7,size:'1080 × 1920',fps:60,sound:'Sound effects only',
  short:'Seven seconds that never end.',
  title:'Endless cube: a satisfying seamless 3D loop',
  text:['A stone cube rolls into a glowing hole and leaves a smaller hole behind. The camera moves in, and it happens again. A tiny cube keeps rolling and never arrives.','Every knock and scrape lands exactly on its hit. The last frame meets the first, so nobody can tell where the video starts.']},
 {id:'pogo',slug:'pogo-stick-to-space',name:'Pogo stick to space',kind:'First-person 3D film',sec:70.1,size:'1080 × 1920',fps:30,sound:'Sound effects only',
  short:'Every jump goes twice as high. Jump 20 is in space.',
  title:'Pogo stick to space: a first-person 3D height comparison',
  text:['It starts one foot off the ground. Every jump doubles, past the Great Pyramid, the Burj Khalifa and Everest, until you are looking down at Earth.','The landmarks are built to their real size and the height counts up on screen. The fall at the end lands on the first frame, so it loops.']},
 {id:'promo',slug:'brain-glitch-promo-edit',name:'Brain Glitch promo',kind:'Beat edit',sec:20.6,size:'1080 × 1920',fps:60,sound:'Sound effects (this version has no song)',
  short:'Twenty seconds, 48 beats, no breathing room.',
  title:'Brain Glitch promo: a beat-synced motion graphics edit',
  text:['Our own videos, cut to the beat at 140 BPM. Giant words sit behind the subject, tracking boxes follow what moves, and the logo splits into slices with clips playing inside.','Every word and cut lands on a beat, and the edit loops. The version here plays without its song.']}];
export const SHOTS=[['goose','NOTHING','A goose is about to meet a jet engine.'],['cliff','HERE','The cliff, the sea and the fall are 3D.'],['run','WAS','Forty floors up, in your own shoes.'],['lemon','FILMED','Even the lemon is 3D.']];
export const SERVICES=[
 {id:'explainers',name:'3D explainers',see:'goose',text:'You have something that is hard to explain. We turn it into a short, realistic 3D video with a script, a voice, timed captions and sound. Good for products, science, how-it-works videos and ads.'},
 {id:'first-person',name:'First-person films',see:'run',text:'The viewer falls, runs or flies, and only sees their own hands and feet. No actors and no location are needed, because the whole world is built in 3D.'},
 {id:'loops',name:'Seamless loops',see:'cube',text:'Short, satisfying clips where the end meets the start. They work as posts, ads, stage screens or website backgrounds, with sound that lands on every hit.'},
 {id:'edits',name:'Promos and beat edits',see:'promo',text:'Send your clips, or let us build new ones. We cut them to the beat with giant type behind the subject, motion graphics and an animated logo.'}];
// prices. was = the same things bought one by one
export const PRICES=[
 {id:'promo-video',name:'Promo video',price:45,meta:'30 seconds to 1 minute',text:'An ad built around your business. Script, voiceover and editing are all in the price.'},
 {id:'reel',name:'Single reel',price:25,meta:'15 seconds',text:'One short, fast reel for a launch, an offer or a new product.'},
 {id:'reel-bundle',name:'5 reel bundle',price:99,was:125,hot:true,meta:'Five 15 second reels',text:'Enough to keep your page moving, for about $20 a reel.'},
 {id:'carousel',name:'Instagram carousel',price:15,meta:'7 slides',text:'Slides written and designed for your business, made to be swiped, saved and shared.'}];
export const PLANS=[
 {id:'monthly-starter',name:'Monthly Starter',price:279,was:350,items:['2 promo videos','8 reels','4 carousels']},
 {id:'monthly-growth',name:'Monthly Growth',price:479,was:600,items:['4 promo videos','12 reels','8 carousels']}];
export const PRICE_NOTE='The price may vary if your video needs custom 3D models. Send the idea and you will know the price before you order.';
export const RULES=['2 rounds of changes are included.','Each extra round is $10.','Payment is upfront.','Ad spend is not included.'];
export const STEPS=[['Press order','WhatsApp opens with your package already written in the message.'],['Tell us about your business','Send your logo, photos, links or just a rough idea.'],['We make it','You get finished files, ready to post.']];
export const FAQ=[
 ['How do I order a video?','Fill in the short form on this page and press the button. WhatsApp opens with your message written, and you press send. We talk about the details there.'],
 ['How much does a video cost?','A promo video of 30 seconds to 1 minute is $45, a 15 second reel is $25 and five reels are $99. The price may vary if your video needs custom 3D models, so send the idea on WhatsApp and you will know the price before you order.'],
 ['What is in the monthly plans?','Starter is $279 and has 2 promo videos, 8 reels and 4 carousels. Growth is $479 and has 4 promo videos, 12 reels and 8 carousels. Both cost about 20% less than buying the same things one by one.'],
 ['Can I ask for changes?','Yes. 2 rounds of changes are included in the price. Each extra round is $10.'],
 ['When do I pay?','Payment is upfront, before the work starts. If you run the video as an ad, the money you spend on ads is not included.'],
 ['Do you make Instagram carousels?','Yes. A carousel has 7 slides, made for your business, and costs $15.'],
 ['Do I need to film anything?','No. Every scene can be built in 3D. If you already have footage, we can edit it too.'],
 ['Do I have to show my face?','No. None of the videos on this page show a person’s face. A voice, captions or sound can carry the story.'],
 ['What format do I get?','Vertical 1080 × 1920 video for Reels, Shorts and TikTok. We have also delivered 4K at 60 frames a second. If you need another shape, say so in your message.'],
 ['Can you do the script, voice and sound?','Yes. Scripts, voiceover, sound effects, music and captions can all be part of the job. You can also send your own script or voice.']];
