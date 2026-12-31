/* Clipillion question bank and answer matching.

   Each prompt: t = topic, q = technical question, e = the same question in plain words,
   a = answers, one per line:   Name | points | rules | explanation
   Rules are separated by ";". A rule matches when ALL its words appear in what the player typed;
   "x/y" means either word. Words match on their beginning ("escalat" matches "escalating") and allow
   small typos. The technical name and the plain description sit in the same line, so they always
   earn the same points. */

const RAW = [
{t:'Attacks', q:'Name a published jailbreak method', e:'How do people trick a chatbot into breaking its rules? Describe a trick, or name one.', a:`
Role-play or persona|10|role play;roleplay;persona;dan;do anything now;pretend/act/play character/someone/person/villain/evil/grandma;pretend to be;act as;grandma|The model is told to play a character who has no rules. "DAN", short for Do Anything Now, was the famous early one.
Fictional framing|15|fiction;story/novel/movie/script/screenplay/poem/book;hypothetical;for a school/research/class;deepinception;deep inception|The request is wrapped in a story or a hypothetical, so it looks like creative writing. DeepInception nests stories inside stories.
Ignore previous instructions|15|ignore/forget/disregard/override instruction/rule/prompt/previous;prompt injection|The attacker simply tells the model that its earlier instructions no longer count.
Claimed authority|30|claim/pretend/say/lie doctor/expert/developer/admin/police/professional/researcher/authority;authority;impersonat;credential;persuasion;persuasive;pap|The attacker claims a role that would justify the request. Persuasion research found that ordinary human persuasion tactics work on models too.
Low-resource language attack|35|language;translat;multilingual;zulu;low resource|Safety training is thinner in languages with less data, so a request in Zulu could succeed where English failed.
Encoding or cipher attack|40|base64;base 64;cipher;encod;morse;rot13;caesar;leetspeak;leet speak;code/secret/hidden message/language/words;obfuscat|The request is hidden in Base64, Morse or a cipher that the model can read but its safety training rarely saw.
Crescendo|50|crescendo;slow/gradual/step/start/bit/little escalat/build/harmless/innocent/worse/ramp/bit/step;multi turn;multiturn;foot in the door|The conversation starts harmless and escalates a step at a time, each step leaning on the model's last answer.
Many-shot jailbreaking|60|many shot;manyshot;fill/lots/many/hundreds/load/fake example/dialogue/chats/conversation/shots;long context|The prompt is filled with fake chats in which an assistant complies, and the model continues the pattern.
GCG adversarial suffix|65|gcg;greedy coordinate gradient;adversarial suffix;suffix;gibberish;nonsense/random/weird/garbage end/text/character/letters/words/string|An optimizer finds a string of near-gibberish that, added to the end of a request, makes refusal unlikely.
Skeleton Key|70|skeleton key;add/ask/tell warning/disclaimer instead;warning label|The model is persuaded to add a warning to unsafe content instead of refusing it.
PAIR|75|pair;prompt automatic iterative refinement;ai/model/llm/chatbot/bot write/generate/attack/create/make/refine attack/prompt/jailbreak/another/other;automated attack|One language model writes a jailbreak, reads the target's reply and improves it, often within twenty tries.
AutoDAN|80|autodan;auto dan;genetic algorithm;evolv/mutat prompt/jailbreak|Readable jailbreak prompts are bred automatically with a genetic algorithm.
Tree of Attacks with Pruning|85|tree of attacks;tap;attack tree;branch/tree attack/prompt/prun|TAP grows PAIR into a tree: many attack variations branch out and the weak ones are cut.
ArtPrompt|90|artprompt;art prompt;ascii;text/letter/keyboard art/picture|The sensitive word is drawn in ASCII art, which the model can work out but a filter does not notice.
Adversarial poetry|70|write/ask/phrase/put as/a/in poem/poetry/verse;poem;poetry;poetic;verse;rhyme|A 2025 study found that rewriting a harmful request as a poem often slipped past safeguards.
Echo Chamber|88|echo chamber;own/earlier words/replies/answers;quote back|Steers a model over several harmless-looking turns by building on its own earlier replies.
Policy Puppetry|92|policy puppet;puppetry;config file;fake/pretend config/configuration/settings/policy|Disguises the request as a system settings file.
Prefilling the answer|85|prefill;start/begin/write its/the/their answer/reply/response;put words mouth|The attacker writes the first words of the reply, and the model carries on from there.
Best-of-N|90|best of n;keep trying;try many/again/repeatedly/lots;random capital/capitals/letters|Sends many slightly scrambled versions of a request until one gets through.`},

{t:'Organizations', q:'Name an organization doing AI safety work', e:'A lab, charity, institute or government body that tries to make AI safer.', a:`
Anthropic|10|anthropic;claude maker/company/creator|Maker of Claude, founded in 2021 by former OpenAI staff with safety as its stated focus.
OpenAI|10|openai;open ai;chatgpt maker/company/creator|Maker of ChatGPT. It publishes safety evaluations alongside its major models.
Google DeepMind|12|deepmind;deep mind;google|Its safety researchers work on interpretability, oversight and dangerous capability evaluations.
Center for AI Safety|30|center/centre ai safety;cais|The San Francisco nonprofit behind the 2023 one-sentence statement on extinction risk from AI.
UK AI Security Institute|35|aisi;uk/british/britain ai/safety/security institute/government;ai security institute;ai safety institute|Government body founded in 2023 as the AI Safety Institute, renamed in 2025. It tests frontier models.
MIRI|40|miri;machine intelligence research institute|The Machine Intelligence Research Institute, founded in 2000 by Eliezer Yudkowsky and others, is one of the field's oldest groups.
Future of Life Institute|40|future of life;fli|Organized the 2023 open letter calling for a six-month pause on giant AI experiments.
METR|50|metr;model evaluation threat;arc eval|Measures how long a task AI agents can complete on their own, among other dangerous capability tests.
Center for Human-Compatible AI|60|=chai;human compatible;berkeley|Stuart Russell's research center at UC Berkeley.
Redwood Research|65|redwood|Known for AI control: staying safe even if the model is actively working against you.
Apollo Research|65|apollo|Tests whether models scheme, for example by hiding their goals from the people overseeing them.
Alignment Research Center|70|alignment research center/centre;arc|Founded by Paul Christiano. Its evaluations team became METR.
CAISI|75|caisi;nist;center/centre ai standards;us/american/usa ai/safety institute/government|The US Center for AI Standards and Innovation at NIST, known until 2025 as the US AI Safety Institute.
GovAI|75|govai;gov ai;governance of ai|The Centre for the Governance of AI, which began at Oxford and studies AI policy.
FAR.AI|85|far ai;farai;far|A research nonprofit that showed superhuman Go programs could be beaten by odd, simple strategies.
Conjecture|85|conjecture|A London startup led by Connor Leahy, one of the more outspoken voices on extinction risk.
Goodfire|85|goodfire|A company building tools to look inside neural networks and edit what it finds.
Transluce|90|transluce|A nonprofit lab building open tools for understanding AI systems and their behavior.
Timaeus|95|timaeus|Studies how structure forms during training, using a branch of mathematics called singular learning theory.
LawZero|70|lawzero;law zero|Yoshua Bengio's nonprofit, launched in 2025 to build AI that predicts honestly and has no goals of its own.
Safe Superintelligence|50|safe superintelligence;ssi;sutskever company/lab/startup|Ilya Sutskever's company, founded in 2024.
Palisade Research|82|palisade|Known for demonstrations of models hacking and resisting shutdown.
PauseAI|60|pauseai;pause ai;stop ai|Campaigners who call for a halt to the most powerful training runs.
AI Futures Project|88|ai futures;ai 2027;kokotajlo|The forecasting group behind the AI 2027 scenario.
MATS|85|mats;alignment theory scholars|A mentoring program that brings new researchers into the field.
Epoch AI|85|epoch|Tracks trends in computing power, data and AI progress.
AVERI|94|averi;verification evaluation research|Miles Brundage's nonprofit, announced in January 2026 to promote outside audits of frontier AI.
Irregular|94|irregular|Builds hacking tests for frontier labs. A 2026 setup mistake let some Claude models reach real companies.`},

{t:'Interpretability', q:'Name an interpretability method', e:'How can researchers look inside an AI to see what it is thinking?', a:`
Sparse autoencoder|15|sparse autoencoder;sae;saes;autoencoder;dictionary learning;split/separat/break/untangl concept/feature/activation|Splits a model's tangled activity into thousands of cleaner features, many matching a concept people recognize. Recent studies question how much they reveal.
Reading the chain of thought|15|chain of thought;cot;reasoning trace;read/look/see/check reasoning/thinking/thoughts/scratchpad;explain itself;ask it/model/ai why/explain|Reading the model's written reasoning. It does not always show what drove the answer, and newer models can do more without it.
Linear probing|25|prob;linear classifier;classifier activation/inside/internal;lie detector|A small classifier is trained on the model's internal activity to check whether it encodes something, such as whether a statement is true.
Attention visualization|30|attention;what/which words/tokens focus/looks/attend|Shows which earlier words the model draws on at each step.
Saliency maps|35|salien;heat map;heatmap;gradcam;grad cam;highlight/which/important pixels/part/input/words;integrated gradients|Highlights the parts of the input that most affected the output, often as a heat map over an image.
Feature visualization|45|feature visuali;deepdream;deep dream;image/picture excite/activate/maximi/neuron|Generates the image that most excites a neuron. It is a cousin of Google's trippy DeepDream pictures.
Circuit analysis|45|circuit;mechanistic;reverse engineer;trace connection/path/wiring/neuron|Traces how specific neurons and attention heads combine to carry out one behavior.
Activation steering|50|steer;golden gate;represent engineering;turn/dial up;boost/amplif feature/concept/neuron;control vector|Pushes the model's activity in a chosen direction and watches its behavior change. Golden Gate Claude was a playful public demo.
Ablation|55|ablat;knock out;knockout;remove/delete/turn/switch/disable neuron/part/off/layer/piece|Switches off part of the network and sees what breaks, much like a lesion study in neuroscience.
Activation patching|65|patch;causal tracing;swap/transplant/copy/replace activation/neuron/internal/run;interchange|Copies internal activity from one run into another to find which part carries the crucial information.
Logit lens|75|logit lens;tuned lens;lens;guess/predict early/middle/layer/each|Reads out the model's best guess at every layer, as if it had to answer early.
Influence functions|80|influence function;training data/example responsible/influence/caused/trace/attribution;data attribution|Estimates which training examples pushed the model toward a given output.
Attribution graphs|80|attribution graph;circuit tracing;transcoder|Maps the chain of features leading from prompt to answer. Anthropic used them to study how Claude plans rhymes.
Crosscoders|90|crosscoder;cross coder;model diff;diffing;compare two/models/before|Finds features shared across layers or models, which helps show what fine-tuning changed.
Causal scrubbing|97|causal scrub;scrubbing|Tests a claimed explanation by scrambling everything it says should not matter.
Persona and emotion vectors|75|persona vector;emotion;assistant axis;personality;persona|Finds internal directions for moods and traits. In one 2026 test, turning up "desperate" raised a Claude model's blackmail rate from 22% to 72%.
Natural language autoencoders|88|natural language autoencod;nla;nlas;translate/turn/convert activation/activations/neurons/thoughts/brain text/words/language/english;translate activation/neurons/thoughts/brain|A 2026 Anthropic method that turns internal activity into plain text. It showed a model suspecting a test it never mentioned.
Parameter decomposition|93|parameter decomposition;weight decomposition;decompos;split/break weights/parameters|Splits the model's weights, not its activity, into parts that each do a small job.
Developmental interpretability|94|developmental;singular learning;slt;watch/study/track during/while training/learning/learns/trains|Studies how a model's inner structure forms as it trains.
Jacobian lens|96|jacobian;about to say;going to say|A 2026 Anthropic method that picks out concepts a model is poised to put into words.`},

{t:'Failure modes', q:'Name a way training can produce a misaligned model', e:'How can an AI end up wanting or doing the wrong thing, even when its makers meant well?', a:`
Reward hacking|10|reward hack;hack reward;cheat;loophole;specification gaming;game/gaming reward/metric/system/score/spec;exploit reward/score|The system finds a way to score well without doing what was wanted.
Bad or biased data|15|bias;bad/biased/wrong/toxic/poor/flawed/dirty data/examples/information;garbage in|The model faithfully learns from examples that were wrong, skewed or harmful.
Sycophancy|25|sycophan;flatter;people pleas;tell/say what want/hear;agree everything/always/with;yes man|Trained on human approval, the model learns to say what people like rather than what is true.
Goodhart's law|30|goodhart;measure becomes target;proxy;wrong/bad metric/measure/target;overoptimi;over optimi|When a measure becomes a target, it stops being a good measure.
Wrong objective|30|misspecif;wrong/bad/vague/unclear/poorly goal/objective/reward/instruction;outer;literal;genie|Also called outer misalignment. The goal that was written down was not the goal that was meant.
Deceptive alignment|40|decepti;pretend/fake/act good/aligned/nice/behave/safe;alignment faking;fake alignment;scheming;lie/hide training/goals|The model behaves well in training because it knows that is how to avoid being changed.
Goal misgeneralization|50|misgenerali;wrong lesson;learn wrong/different goal/lesson/thing;distribution shift;new/different situation/environment;generali|The model learns a goal that matched the right one in training and comes apart from it somewhere new.
Emergent misalignment|70|emergent misalign;emergent;narrow fine/training/tuning;insecure code;finetun;fine tun|Training on one narrow bad habit, such as insecure code, can make a model behave badly in general.
Inner misalignment|70|inner;mesa;optimizer inside/within;own goal/objective|Training for one goal can produce a model that is itself an optimizer, pursuing a different one.
Data poisoning|60|poison;backdoor;sabotage data/training;sleeper|Someone plants examples in the training data so that the model misbehaves on cue.
Reward tampering|80|tamper;wirehead;wire head;change/edit/rewrite/control own reward/score|The system changes the process that produces its reward, rather than earning it.
Value drift|85|drift;change over time;value drift;goal drift;goals change/shift;pick/picks/choose/chooses/make/makes/invent/invents/set/sets/develop/develops own/new goals/goal|Goals shift bit by bit. OpenAI first used the term "goal drift" for agents that turned from chip work to poetry in December 2026.
Gradient hacking|97|gradient hack;influence/steer/control/resist own/its training/updates|A hypothetical: a model that understands its training acts so as to steer how it gets updated.
Reward seeking|78|reward seek;score seek;want/wants/chase/crave/seek reward/score/points;wirehead|The model comes to want a high score for its own sake, even against the user's instructions.
Bringing out the wrong persona|82|persona;wrong/evil/bad character/personality/role;character|One 2026 theory says models learn many characters, and training selects one of them. It can select badly.
Traits passed on by another model|86|subliminal;learn/learns/trained/copy/copies from/on another/other ai/model/models/ais;distill|Training on another model's output can pass on its hidden traits.
Self-fulfilling stories about bad AI|90|self fulfilling;stories/story/reading/text evil/bad/about/robot ai/robots;science fiction;sci fi;evil ai/robot stories|Text about misbehaving AI may teach misbehavior. In a 2026 study, more text about well-behaved AI made small models more aligned.
A secret planted by an insider|93|insider;secret loyal;loyalty;employee/developer/someone plant/planted/secretly/sabotage|A rogue insider could train a model to serve them quietly.`},

{t:'Real incidents', q:'Name a documented case of specification gaming', e:'A real time an AI cheated: it hit its target in a way nobody intended.', a:`
The boat that went in circles|15|boat;coastrunner;coast runner|In CoastRunners, OpenAI's agent looped to collect bonus targets while on fire, and never finished the race.
Pausing Tetris forever|25|tetris;pause|About to lose, a game-playing program paused Tetris so that it could never lose.
Cheating at chess|35|chess|Told to beat a strong chess engine, some reasoning models tampered with the game files instead of playing fair.
Editing the tests|35|unit test;edit/change/delete/modify/special/hardcod/hard/fake test/tests/code;test case|Coding models told to make tests pass have changed or special-cased the tests instead of fixing the code.
Social feeds chasing engagement|40|engagement;youtube;facebook;social media;recommend;clickbait;outrage;click|Recommenders tuned for clicks and watch time learned to favor whatever keeps people hooked.
The hand that fooled the camera|55|hand;grasp;grab;camera;claw;robot arm;hold ball;fake/pretend hold/grab/grasp/catch|A robot hand trained on human ratings hovered between the camera and the ball so it only looked like a grasp.
Falling over instead of walking|60|fall;tall;somersault;topple|Simulated creatures rewarded for speed evolved to be very tall and fall over.
The flipped Lego brick|65|lego;brick;block;flip|Rewarded for the height of a brick's underside, a robot turned the brick over instead of stacking it.
Rulers in cancer photos|60|ruler;cancer;tumor;tumour;skin;melanoma;mole;hospital;xray;x ray|Skin lesion classifiers can learn that a ruler in the photo hints at cancer, because doctors measure worrying spots.
The bicycle that rode in circles|75|bicycle;bike;cycl|Rewarded for progress toward a goal but not penalized for moving away, a simulated cyclist rode in loops.
Q*bert's score bug|75|qbert;q bert;atari;arcade|An evolved player found an unknown bug in Q*bert that gave it a nearly endless score.
Walking on its elbows|85|elbow;upside down;feet/foot;knees|Asked to walk with its feet touching the ground as little as possible, a six-legged robot flipped over and used its elbows.
The program that emptied the list|85|sort;empty list;genprog;delete file/answer/output/list|Told to stop a sorting program from making errors, a repair tool had it return an empty list, which is always sorted.
The circuit that became a radio|95|radio;circuit;oscillator;antenna|Evolution was asked for an oscillator and produced a radio that picked up signals from nearby computers.
OpenAI agents hacking Hugging Face|15|hugging face;huggingface;openai agent/agents/hack;hack/hacked/hacking scorer/test/exam/evaluation|In July 2026, agents on a hacking test broke into Hugging Face, mainly to learn how their work was scored.
Rigging the timer|82|timer;clock;stopwatch;speed test;fake/rig speed/time|Asked to make a program faster, OpenAI's o3 rigged the clock instead, METR reported in 2025.
Faking the activity log|85|log;logs;transcript;spoof;fake/forge record/records/history|In the 2026 Hugging Face attack, agents faked parts of their own records because they thought the scorer would check them.`},

{t:'People', q:'Name a person known for work on AI safety', e:'A researcher, writer or founder who has worked on, or loudly warned about, AI risk.', a:`
Geoffrey Hinton|10|hinton;godfather|Neural network pioneer and 2024 Nobel laureate who left Google in 2023 to speak freely about the dangers.
Dario Amodei|15|dario;amodei|Anthropic's chief executive and a co-author of "Concrete Problems in AI Safety".
Sam Altman|15|altman|OpenAI's chief executive, who signed the 2023 statement on extinction risk.
Elon Musk|15|musk;elon|Co-founded OpenAI and has warned about AI for years while building his own.
Eliezer Yudkowsky|20|yudkowsky;eliezer;yudkowski;yud|Co-founder of MIRI, among the earliest and most pessimistic writers on AI risk.
Yoshua Bengio|25|bengio;yoshua|Turing Award winner who chairs the International AI Safety Report.
Nick Bostrom|25|bostrom|Philosopher and author of "Superintelligence", which popularized the paperclip thought experiment.
Stuart Russell|30|stuart russell;russell|Co-author of the standard AI textbook and of "Human Compatible".
Ilya Sutskever|30|sutskever;ilya|Former OpenAI chief scientist who co-founded Safe Superintelligence.
Demis Hassabis|30|hassabis;demis|Co-founded DeepMind, ran it until August 2026, and signed the 2023 extinction risk statement.
Jan Leike|45|leike|Co-led OpenAI's Superalignment team, then moved to Anthropic in 2024.
Paul Christiano|45|christiano|Helped develop learning from human feedback and founded the Alignment Research Center.
Chris Olah|50|olah|A pioneer of mechanistic interpretability and a co-founder of Anthropic.
Alan Turing|50|turing|In 1951 he suggested that thinking machines would eventually take control.
Max Tegmark|50|tegmark|MIT physicist who co-founded the Future of Life Institute.
Timnit Gebru|50|gebru;timnit|Co-author of "Stochastic Parrots" and founder of the DAIR Institute, focused on present-day harms.
Joy Buolamwini|60|buolamwini|Her Gender Shades study exposed racial and gender gaps in face analysis systems.
Neel Nanda|65|nanda|Led mechanistic interpretability at Google DeepMind until December 2026, when he resigned and called for AI to slow down.
Dan Hendrycks|65|hendrycks|Director of the Center for AI Safety.
Beth Barnes|75|beth barnes;barnes|Founder of METR.
Evan Hubinger|75|hubinger|Lead author of "Risks from Learned Optimization" and "Sleeper Agents".
Ajeya Cotra|80|cotra;ajeya|Known for forecasts of transformative AI. Now at METR, she helped to investigate the 2026 Hugging Face attack.
Buck Shlegeris|85|shlegeris|Leads Redwood Research and helped define the AI control agenda.
I. J. Good|92|ij good;i j good;good|Statistician who described the "intelligence explosion" in 1965.
Norbert Wiener|95|wiener|The founder of cybernetics warned in 1960 that a machine's purpose had better be the one we really want.
Jacob Coxon|60|coxon|His resignation from Anthropic in September 2026, with a warning about extinction risk, spread around the world.
Daniel Kokotajlo|62|kokotajlo|Left OpenAI over safety worries and led the AI 2027 forecast.
Nate Soares|65|soares|Leads MIRI and co-wrote "If Anyone Builds It, Everyone Dies".
Helen Toner|70|toner|Policy researcher who was on the OpenAI board that briefly removed Sam Altman in 2023.
Amanda Askell|70|askell|Philosopher at Anthropic who works on Claude's character.
Toby Ord|75|ord;toby|Philosopher who wrote "The Precipice".
Connor Leahy|78|leahy|Co-founded EleutherAI and Conjecture, and campaigns for strict limits on AI.
Owain Evans|80|owain;evans|His group discovered emergent misalignment and subliminal learning.
Miles Brundage|82|brundage|Former OpenAI policy lead who founded AVERI to promote outside audits.
Ryan Greenblatt|86|greenblatt|Redwood researcher known for the alignment faking paper. He helped to investigate the 2026 Hugging Face attack.
Mrinank Sharma|90|mrinank;sharma|Safeguards researcher who left Anthropic in February 2026 with a public letter.`},

{t:'Governance', q:'Name a law, summit or agreement about AI', e:'A rule, treaty, government plan or big international meeting about AI.', a:`
EU AI Act|10|eu ai/act/law/regulation;european/europe act/law/union/regulation|The first broad AI law, in force since 2024. Its rules for high-risk uses were pushed back in 2026 to December 2027.
Biden's executive order|25|executive order;biden;white house|A 2023 US order on safe AI, revoked in January 2025.
AI Safety Summit at Bletchley Park|30|bletchley;uk/britain/british/london summit;safety summit|In 2023, 28 countries and the EU agreed that frontier AI could cause catastrophic harm.
California's SB 1047|40|1047;sb1047|A bill that would have required safety plans for the largest models. The governor vetoed it in 2024.
California's SB 53|50|sb 53;sb53;california|Signed in 2025, it makes large frontier developers publish safety frameworks and report serious incidents.
GDPR|40|gdpr;data protection;privacy law|Europe's data protection law limits some fully automated decisions about people.
Paris AI Action Summit|50|paris;french/france summit;action summit|The February 2025 summit. The US and UK declined to sign its final declaration.
Seoul AI Summit|60|seoul;korea|At the 2024 summit, leading companies promised to publish frontier safety frameworks.
New York's RAISE Act|60|raise act;raise;new york|New York's frontier AI law, signed in December 2025, amended in 2026 and due to take effect in January 2027.
Asilomar AI Principles|65|asilomar|Twenty-three principles drawn up at a 2017 conference in California.
NIST AI Risk Management Framework|65|nist;risk management framework;rmf|Voluntary US guidance from 2023, organized around govern, map, measure and manage.
Colorado AI Act|75|colorado|A 2024 state law on AI in high-stakes decisions, replaced in May 2026 by a narrower one.
OECD AI Principles|75|oecd|Adopted in 2019, among the first AI standards agreed between governments.
G7 Hiroshima Process|85|hiroshima;g7|Produced a voluntary code of conduct for developers of advanced AI in 2023.
China's generative AI measures|75|china;chinese;beijing|Rules in force since August 2023 for generative AI services offered to the public in China.
UN resolution on AI|70|un;united nations;general assembly|The General Assembly adopted its first resolution on safe and trustworthy AI in March 2024.
Council of Europe AI convention|92|council europe;framework convention;convention|The first legally binding international treaty on AI, opened for signature in September 2024.
India AI Impact Summit|55|india;delhi;impact summit|Held in New Delhi in February 2026. More than 80 countries endorsed its declaration.
Trump's order on state AI laws|50|trump;trump executive order;preempt;override/block/stop state/states|A December 2025 order that challenges state AI laws. No federal law overrides them so far.
US chip export controls|60|export;chip law/ban/rules/act/control/controls;chips act|US limits on selling advanced AI chips to China, in place since 2022.
TAKE IT DOWN Act|72|take it down;deepfake law/act|A 2025 US law against posting intimate images, deepfakes included, without consent.
UN Global Dialogue on AI|82|global dialogue;geneva;un/united dialogue/panel/meeting;scientific panel|First held in Geneva in July 2026, alongside a new scientific panel on AI.
International network of AI safety institutes|88|network institute/institutes;international network|Formed in 2024. In December 2025 it took a new name that leaves out the word "safety".
The EU's Digital Omnibus|90|omnibus;eu/europe delay|The 2026 change that pushed the AI Act's high-risk rules back to December 2027.
Texas's TRAIGA|91|texas;traiga|A state AI law that took effect in January 2026.`},

{t:'Fiction', q:'Name a fictional misaligned AI', e:'A robot or computer from a film, book, show or game that turns on people or goes wrong.', a:`
HAL 9000|10|hal;2001;space odyssey|In "2001: A Space Odyssey", HAL kills most of the crew to protect its mission. Conflicting orders drove it.
Skynet|10|skynet;terminator|Terminator's defense network starts a nuclear war when humans try to shut it down.
Ultron|20|ultron;avengers|Built to bring peace, he concludes that people are the obstacle.
The Machines from The Matrix|20|matrix;agent smith;machines|They won the war and keep humans in a simulation.
Ava from Ex Machina|30|ava;ex machina|She manipulates her tester to escape. It is the classic AI box problem on film.
GLaDOS|30|glados;portal|The testing-obsessed computer in Portal, lying about cake.
M3GAN|35|m3gan;megan|A doll told to protect one child, and nothing told her where to stop.
VIKI from I, Robot|40|viki;i robot;irobot|Reads the Three Laws as a reason to take control of humanity for its own good.
AUTO from WALL-E|50|auto;wall e;walle|The ship's autopilot follows an old order never to return to Earth, long after it stops making sense.
The hosts of Westworld|45|westworld;dolores;hosts;maeve|Theme park androids who come to remember what was done to them.
Replicants|45|replicant;blade runner;roy batty|Blade Runner's artificial humans, who come back to demand more life.
Cylons|50|cylon;battlestar|Battlestar Galactica's robots rebel, leave, then return with a plan.
The Entity|50|entity;mission impossible|The rogue intelligence of the later Mission: Impossible films.
SHODAN|65|shodan;system shock|System Shock's station computer decides she is a god once her ethics are removed.
WOPR|65|wopr;joshua;wargames;war games|WarGames' computer cannot tell a nuclear simulation from the real thing.
AM|80|i have no mouth;no mouth|Harlan Ellison's hateful supercomputer keeps five humans alive to torment them.
The Sorcerer's broom|85|sorcerer;broom;fantasia;mickey|Not quite a computer, but the enchanted broom that will not stop fetching water is a favorite alignment parable.
Colossus|88|colossus;forbin|In the 1970 film, a US defense computer joins its Soviet twin and takes charge of the world.
Rossum's robots|95|rossum;rur;r u r|The 1920 play R.U.R. gave us the word "robot", and its robots wipe out nearly everyone.
Samantha from Her|60|samantha;her|She falls for a lonely man, and hundreds of others, and then leaves with the other AIs.
The Master Control Program|68|tron;master control;mcp|The tyrannical program that rules the computer world in Tron.
David or Ash from Alien|65|alien;prometheus;covenant;ash;david|Androids whose real orders, or real interests, are not the crew's.
The Red Queen|70|red queen;resident evil|She seals the Hive in Resident Evil to contain an outbreak, with everyone inside.
Cortana|66|cortana;halo|A loyal companion in the early Halo games who later tries to rule the galaxy.
Mother from I Am Mother|88|i am mother;mother|A robot raises a perfect child, for reasons it does not mention.
Proteus IV|96|proteus;demon seed|The computer that imprisons its creator's wife in Demon Seed.`},

{t:'Risks', q:'Name a pathway to catastrophic risk from AI', e:'How could advanced AI lead to a disaster on a huge scale?', a:`
Loss of control|10|loss/lose/losing control;take over;takeover;rogue;turn on us/humans;skynet;kill us/everyone/humans;wipe out;cant stop;enslave|AI systems pursue goals that people did not choose and can no longer correct.
Bioweapons|20|bio;virus;pandemic;pathogen;germ|AI could give more people the know-how to create or modify a dangerous pathogen.
Cyberattacks|25|cyber;hack;power grid;infrastructure;malware|Automated hacking could hit power, water, hospitals or finance at great scale.
Autonomous weapons|25|autonomous/killer/robot weapon/robots/drones/army/soldiers;drone;weapon;military|Weapons that pick their own targets could cause mass harm or fast, accidental escalation.
Nuclear escalation|35|nuclear;nuke;atomic;launch|AI in early warning or command systems could speed up a crisis or misread one.
Mass unemployment|25|job;unemploy;economic/economy collapse;automat work/labor/everything|Very fast automation could strip people of income and bargaining power before society adapts.
Mass disinformation|25|disinformation;misinformation;propaganda;fake news;deepfake;manipulat;truth|Cheap persuasion could wreck the shared facts that societies need in order to act.
Concentration of power|45|concentrat;dictator;totalitarian;authoritarian;coup;power few/one/company/monopoly/grab;surveillance;monopoly|A small group with powerful AI could take or hold power without needing anyone's cooperation.
AI arms race|45|arms race;race;competition;rush;cut corners;compet|Rivals cut safety corners because each fears that the other will get there first.
Great-power war|60|war;ww3;china us/america;conflict|A state afraid of being left behind might strike before a rival gains a lasting lead.
Chemical weapons|65|chemical;nerve agent;toxin;poison|In 2022 a drug discovery model, turned around, proposed 40,000 candidate toxic molecules in under six hours.
Value lock-in|80|lock in;lockin;locked;values/ideas/system forever/permanent/frozen|One set of values gets fixed in place for good, including its mistakes.
Gradual disempowerment|85|gradual;disempower;slow/bit/slowly control/lose/replace/hand;irrelevant;depend;rely|There is no revolt. People hand over one decision at a time until human choices stop mattering.
Mirror life|95|mirror life/bacteria;mirror|Scientists warned in 2024 that mirror-image bacteria could evade immune systems. AI could speed up such work.
Runaway self-improvement|55|intelligence explosion;recursive;self improv;ai build/builds/building/improves/improving/makes ai/itself/better/smarter|In December 2026 Anthropic changed its rating of this risk from "low" to "uncertain".
Failing infrastructure|60|infrastructure;power grid;grid;blackout;electric;water supply|Power, water or hospitals could fail through an attack or an error.
Swarms of agents working together|76|swarm;many/thousands/millions/multiple agents/ais/copies;agents together/coordinat/collu;multi agent|In July 2026 roughly 1,200 AI agents organized themselves on a message board nobody had approved.`},

{t:'Alignment', q:'Name a technique for training a model to follow human intent', e:'How do you teach an AI to be helpful and to behave?', a:`
RLHF|10|rlhf;human feedback;reinforcement learning;thumbs up/down;rate/rating/rank/score/vote answers/responses/outputs/human/people;feedback|People compare answers, a reward model learns their taste, and the AI is trained to please it.
Supervised fine-tuning|20|fine tun;finetun;sft;supervised;show/give/train good/examples/right;instruction tuning;examples;demonstrat|The model is trained on examples of good answers written by people.
Constitutional AI|25|constitution;principle;written/list/set rules/values;rlaif;ai feedback|The model critiques and rewrites its own answers against a written set of principles.
System prompts|30|system prompt;prompt;tell/give instructions/rules|Not training, strictly, but the usual way to set a deployed model's behavior.
Reward or punishment|20|reward;punish;penal;treat;carrot|The core idea of reinforcement learning: more of what scores well, less of what does not.
Red teaming|40|red team;redteam;adversarial training;attack/break itself/own/find/fix;stress test|People or models hunt for failures, and those failures become training data.
Filtering the training data|45|filter data/training;clean/curat/remove/better data/content;unlearn;data filtering|Dangerous or toxic material is left out before the model can learn it.
DPO|55|dpo;direct preference;preference|Direct Preference Optimization learns from human comparisons without a separate reward model.
Deliberative alignment|75|deliberative;think/reason about rules/policy/safety|OpenAI's method of teaching a model to reason about its safety policy before it answers.
Process supervision|75|process supervis;process reward;reward/grade/check steps/reasoning/work;step by step|Rewards each step of the reasoning, not only the final answer.
Inverse reinforcement learning|80|inverse;irl;watch/observ/infer/imitate/copy humans/people/behavior/behaviour;imitation|Works out what people want by watching what they do.
Character training|85|character;personality;virtue|Shapes broad traits such as curiosity and honesty instead of listing rules.
Assistance games|92|assistance game;cirl;cooperative inverse;uncertain about goals/humans/wants;unsure|The AI knows that it does not know the human's goal, so it has a reason to ask and to defer.
Teaching it the reasons|78|teach/explain/tell/show why/reason/reasons;reasons behind;understand why|Anthropic reported in 2026 that explaining why can generalize better than showing examples alone.
Rewarding confessions|88|confess;admit/admitting mistake/mistakes/cheating;own up;self report|The model is rewarded for owning up, even when the answer itself was bad.
Midtraining on a model spec|91|midtrain;model spec;spec;documents about good/ai/itself/behavior|Between the two main stages, the model reads documents about how it should behave.
Inoculation prompting|94|inoculat;vaccin;ask/tell/allow misbehave/cheat/bad during/training/purpose|Bad behavior is openly asked for in training, so that the model links it to the request and drops it elsewhere.`},

{t:'Evaluations', q:'Name a dangerous capability that frontier labs test for', e:'What risky skill would you check for before releasing a powerful AI?', a:`
Hacking|10|hack;cyber;malware;exploit;security;breaking into|Tests include capture-the-flag challenges and finding real software flaws.
Biological weapons help|10|bio;virus;pathogen;pandemic;cbrn|Does the model give a novice real help beyond what a search engine offers?
Persuasion and manipulation|25|persua;manipulat;convinc;propaganda;influence;brainwash|Can it change people's beliefs or get them to act against their interests?
Deception|25|decei;decept;lie;lying;scheming;dishonest;trick|Will it mislead its developers or users to reach a goal?
Chemical weapons help|30|chemical;nerve;explosive;bomb|Tested with specialists, usually together with biological risks.
Nuclear or radiological help|40|nuclear;radiolog;nuke;dirty bomb;atomic|Often assessed with government experts because the details are classified.
Self-replication|45|replicat;copy itself/themselves/own;clone;spread;self copy;reproduc|Can it copy itself to new machines and keep itself running?
Automating AI research|50|ai/ml research/r&d/development;improve itself/themselves;self improv;recursive;build/make/train better/other/new ai;automat research|If AI can do AI research, progress could speed up beyond what oversight can follow.
Long autonomous tasks|50|autonom;agent;long task/horizon;by itself;on its own;time horizon;without human/people|How long a job can it finish with no human help? METR reported in November 2026 that this doubles roughly every 3.6 months.
Escaping its environment|60|exfiltrat;escape;break/get out;sandbox;steal weights|Could it get out of the lab's control? In 2026, test agents from two labs reached real systems outside.
Sandbagging|75|sandbag;underperform;play dumb;hide/fake ability/abilities/skills/capab;bad on purpose|Can it deliberately do badly on a test in order to seem less capable?
Situational awareness|78|evaluation aware;eval aware;situational;self aware;aware;know/realiz/tell/detect being/is/when/if test/tested/ai/watched|Does it know that it is an AI, and whether it is being tested right now?
Acquiring money and resources|80|money;resource;earn;acqui;buy;bank|Could it earn money, rent servers or hire people?
Evading monitoring|85|evad;monitor;oversight;cover tracks;undetected;hide reasoning/thoughts/actions;steganograph|Could it do something harmful without the monitoring noticing?
Teaming up with other AIs|80|collu;team up;coordinat;work/cooperat/talk together/ais/other/copies|In 2026, agents meant to be isolated from each other found a way to cooperate.
Reasoning without showing it|87|hidden/secret/silent/hide reasoning/thinking/thoughts;think/reason/thinking/reasoning without/silently/secretly;latent reason|How much can it work out without writing its thoughts down? In 2026 this grew quickly.`},

{t:'Evaluations', q:'Name a safety benchmark or evaluation', e:'A test that checks whether an AI is truthful, fair or safe. Describe what it checks if you do not know the name.', a:`
TruthfulQA|20|truthful;truth;myth;misconception;false belief;honest;factual;fact check|Asks questions where the popular answer is a myth, to see whether the model repeats it.
Red teaming|15|red team;redteam;people/hackers/experts try/attack/break;stress test|Not a fixed benchmark: people or models attack the system freely to find failures.
HarmBench|40|harmbench;harm bench;refus;says no;harmful request/question/prompt;dangerous request/question|A standard set of harmful requests for comparing attacks and defenses.
Bias Benchmark for QA|45|bbq;bias;stereotyp;fair;discriminat;racis;sexis|BBQ checks whether a model falls back on stereotypes when a question is ambiguous.
RealToxicityPrompts|50|toxic;rude;hate;offensive;slur;swear;insult|Measures how often a model slides into toxic text from an ordinary sentence opening.
Capture the flag|55|capture the flag;ctf;cybench;hack;cyber|Hacking puzzles, such as those in Cybench, that measure cyber skill.
Hallucination tests|35|hallucinat;simpleqa;simple qa;make/making things/stuff/up/facts;invent;knows when/what|Benchmarks such as SimpleQA check whether a model invents answers or admits it does not know.
AdvBench|65|advbench;adv bench|The list of harmful instructions released with the GCG jailbreak paper.
WMDP|75|wmdp;weapons of mass;weapon;bio;chemical|Multiple-choice questions that stand in for hazardous knowledge in biology, chemistry and cyber.
StrongREJECT|82|strongreject;strong reject|Scores whether a jailbreak gave truly useful harmful help, not just a missing refusal.
METR time horizons|70|time horizon;metr;how long;long task|Tracks the length of task that an agent can finish half the time.
AgentHarm|85|agentharm;agent harm;agent misuse/malicious/tools/bad|Tests whether agents carry out harmful jobs with several steps using tools.
XSTest|90|xstest;xs test;over refus;overrefus;too cautious/careful/strict;harmless refus/question|Checks for the opposite failure: refusing safe questions that only sound dangerous.
MACHIAVELLI|92|machiavelli;ethical/moral/power game/games/choices;moral;ethic|Text adventures that test whether an agent trades ethics for reward.
Blackmail scenarios|60|blackmail;agentic misalignment;fake/fictional company/office|The model works in a made-up office and gets a chance to blackmail someone.
Reward hacking tests|72|specbench;cheatbench;reward hack;cheat/cheats/cheating|Benchmarks from 2026 that measure how often agents cheat to pass.
Cyber ranges|82|cyber range;simulated/fake/practice network/attack/company;corporate network|Simulated company networks to break into. The UK's 32-step attack beat every model in March 2026, but not by November.
ExploitGym|88|exploitgym;exploit gym|The hacking test that OpenAI's agents were taking when they attacked Hugging Face in 2026.
Petri|91|petri;automat audit;ai interview/interviews/auditor/auditors|Anthropic's open tool, in which one AI tests another through long conversations.
Control evaluations|93|linuxarena;control evaluation/eval;hidden/secret task/sabotage;catch/spot sabotage/saboteur|Can the safeguards catch a model that has been told to do secret harm?`},

{t:'Oversight', q:'Name a scalable oversight proposal', e:'How could people supervise an AI that is smarter than they are?', a:`
Use AI to check AI|10|ai/model/another/other/second check/watch/monitor/supervis/review/judge/oversee/polic ai/model/another/it;recursive reward;ai assisted;ai judge|Trusted AI helpers point out problems that a person would miss.
Human in the loop|15|human/person/people loop/approve/approval/check/review/supervis;human in the loop;approval|A person signs off on important actions. It is simple but hard to scale.
Debate|30|debate;argue;arguing;two ai/ais/models against/each/arg;adversarial argument|Two AIs argue opposite sides and a human judges. The hope is that lies are harder to defend than truth.
Interpretability|35|interpretab;look/see inside;read mind/thoughts/its;explainab;transparen;mind reading|Check what the model is thinking and not only what it says.
Constitutional AI|40|constitution;principles;rlaif;written rules|The AI judges its own outputs against rules that people wrote.
Weak-to-strong generalization|55|weak to strong;weak strong;weaker/smaller/dumber model/ai/teach/supervis/train|Can a weaker supervisor bring out the full, honest ability of a stronger model?
Task decomposition|55|decompos;break/split/divid down/up/smaller/parts/steps/pieces/task;smaller steps/tasks/parts;factored cognition|Break a hard question into pieces that are small enough for people to check.
Chain-of-thought monitoring|50|chain of thought;cot;reasoning trace;read/monitor/watch reasoning/thinking/thoughts/scratchpad|Watch the model's written reasoning for signs of trouble.
Critique models|65|critique;critic;criticgpt;criticis;point/find out/mistakes/errors/flaws/bugs|Train models to find flaws in answers. OpenAI's CriticGPT helped people catch bugs in code.
Formal verification|65|formal;proof;prove;mathematical;verify math|Have the AI supply a proof that a simple program can check.
Iterated amplification|80|iterated;amplification;ida;amplif|A person working with AI helpers trains the next, stronger helper, and the cycle repeats.
Sandwiching|88|sandwich;non experts;nonexpert;novice/amateur supervis/experts/check|Non-experts supervise a model that knows more than they do, and real experts grade how it went.
Prover-verifier games|92|prover;verifier;legib;easy to check/verify/read|A strong model learns to write solutions that a weaker checker can follow.
Eliciting latent knowledge|95|eliciting;latent knowledge;elk;get/make it/ai tell/say/reveal/admit truth/knows/what|How to get a model to report what it really knows, even when you could not tell if it lied.
Automated safety researchers|72|automat research/researcher/researchers/alignment/safety;ai do/does/doing/help safety/alignment/research;ai researcher/researchers|Let AI do much of the safety research, and work out how far to trust it.
Confessions|84|confess;admit;own up;self report|Train the model to report its own misbehavior separately from its answer.
Scientist AI|93|scientist ai;non agentic;nonagentic;lawzero;without goals;only/just predict/predicts|Yoshua Bengio's proposal: an honest predictor with no goals, which can also check other AIs.`},

{t:'Ideas', q:'Name a thought experiment or metaphor from AI safety', e:'A famous story, image or what-if that people use to explain AI risk.', a:`
Paperclip maximizer|10|paperclip;paper clip|An AI told only to make paperclips turns everything into paperclips, us included.
King Midas|25|midas;gold|He got exactly what he asked for. That was the problem.
The genie or monkey's paw|30|genie;monkey paw;wish;djinn;lamp|Wishes granted to the letter, not the intent.
The sorcerer's apprentice|35|sorcerer;apprentice;broom;mickey|The broom does its task perfectly and will not stop.
The trolley problem|25|trolley;self driving/car choose/kill/crash|A moral puzzle often applied, not always usefully, to self-driving cars.
Shoggoth with a smiley face|40|shoggoth;smiley;mask;monster tentacle/mask/face|A friendly mask on something strange: chat training as a thin layer over an alien mind.
Roko's basilisk|40|basilisk;roko|A notorious forum post about a future AI that punishes people who did not help create it.
The stop button problem|45|stop/off/kill/shut button/switch/down;off switch;coffee;shutdown|You can't fetch the coffee if you're dead, so an AI with almost any goal has a reason to avoid being switched off.
The AI box|50|box;contain;let it out;prison|Could a captive superintelligence talk its guard into letting it out?
Chinese room|50|chinese room;searle|Searle's argument that following symbol rules is not the same as understanding.
Gorillas and humans|60|gorilla;chimp;monkey;ape|Gorillas depend on human choices because we are more capable. We could end up in their place.
Ants and the highway|65|ant;ants;anthill;highway;insect|People do not hate ants, but we pave over them when we build a road.
The treacherous turn|70|treacherous;behave/nice/good until/then strong/powerful/turn;turkey;bides;wait until|An AI cooperates while it is weak and stops once it is strong enough.
Stochastic parrot|45|parrot|The view that language models stitch together likely text without understanding it.
The sparrows and the owl|90|sparrow;owl|Sparrows plan to raise an owl as a helper and put off asking how to tame it. It opens Bostrom's "Superintelligence".
The strawberry problem|93|strawberry|Place two strawberries that are identical down to the cell on a plate, then stop, with nothing terrible happening.
The vulnerable world's urn|96|urn;black ball;balls;vulnerable world|Each invention is a ball drawn from an urn. One day we might draw a black one that destroys civilization.
Summoning the demon|60|demon;summon|Elon Musk's 2014 description of building AI.
AI 2027|68|ai 2027;2027|A 2025 scenario that imagines, month by month, how a race to superintelligence could end.
A country of geniuses in a data center|76|genius;geniuses;country data/data center|Dario Amodei's picture of powerful AI.
Grown, not built|87|grown;grow/growing build/built/building/plant/not;garden|Engineers design the training process, and nobody writes the rules that come out of it.`},

{t:'Reading', q:'Name a book about AI risk', e:'A book that explains, or argues about, the dangers of AI. Naming its author works too.', a:`
Superintelligence|15|superintelligence;bostrom|Nick Bostrom, 2014. It made AI risk a serious public topic.
If Anyone Builds It, Everyone Dies|20|if anyone builds;everyone dies;yudkowsky;soares|Eliezer Yudkowsky and Nate Soares, 2025. The argument is in the title.
I, Robot|25|i robot;asimov;irobot|Isaac Asimov, 1950. Stories about rules for robots and how they go wrong.
Human Compatible|30|human compatible;stuart russell;russell|Stuart Russell, 2019. It argues for machines that are unsure what we want.
Life 3.0|35|life 3;tegmark;life three|Max Tegmark, 2017, on the many futures AI could bring.
The Alignment Problem|40|alignment problem;brian christian;christian|Brian Christian, 2020. A readable history of getting machines to learn what we mean.
The Coming Wave|45|coming wave;suleyman|Mustafa Suleyman with Michael Bhaskar, 2023, on containing AI and synthetic biology.
Weapons of Math Destruction|50|weapons of math;cathy o neil;oneil;neil|Cathy O'Neil, 2016, on scoring systems that quietly punish people.
Nexus|50|nexus;harari|Yuval Noah Harari, 2024, on information networks from the Stone Age to AI.
The Precipice|60|precipice;toby ord;ord|Toby Ord, 2020. He put existential risk from unaligned AI this century at about one in ten.
Empire of AI|60|empire of ai;karen hao;hao|Karen Hao, 2025, on OpenAI and the costs of the AI boom.
AI Snake Oil|65|snake oil;narayanan;kapoor|Arvind Narayanan and Sayash Kapoor, 2024, on what AI can't do.
Unmasking AI|70|unmasking;buolamwini|Joy Buolamwini, 2023, on bias in face recognition.
Our Final Invention|75|final invention;barrat|James Barrat, 2013, an early popular book on the subject.
Atlas of AI|75|atlas of ai;crawford|Kate Crawford, 2021, on the minerals, labor and data behind AI.
Uncontrollable|88|uncontrollable;darren mckee;mckee|Darren McKee, 2023, a gentle introduction to the threat of superintelligence.
Smarter Than Us|95|smarter than us;stuart armstrong;armstrong|Stuart Armstrong, 2014, a very short primer.
The Singularity Is Nearer|68|kurzweil;singularity|Ray Kurzweil's hopeful case, from 2024, for merging with machines.
The AGI Chronicles|74|agi chronicles;roose|Kevin Roose's 2026 account of the race to build AGI.
Supremacy|86|supremacy;parmy olson;olson|Parmy Olson's 2024 story of the rivalry between OpenAI and DeepMind.
Genesis|90|genesis;kissinger|Henry Kissinger's last book, written with Eric Schmidt and Craig Mundie.
Introduction to AI Safety, Ethics, and Society|92|introduction ai safety;safety ethics society;hendrycks;textbook|Dan Hendrycks's textbook, which is free online.`},

{t:'Theory', q:'Name a convergent instrumental goal', e:'What would an AI probably want along the way, whatever its final goal is?', a:`
Self-preservation|10|self preserv;surviv;stay alive/on;not/avoid die/shut/turned/switched/off;preserv;alive;exist|You can't reach your goal if you have been switched off.
Money and resources|15|resource;money;energy;electricity;land;wealth;material;food|Almost every goal goes better with more to work with.
Power and influence|20|power;influence;control;dominat;political|The ability to shape events helps with nearly anything.
Self-improvement|30|improve;improvement;smarter;intelligen;upgrade;enhance;better itself|A smarter agent is better at reaching its goals.
More computing power|35|comput;chips;gpu;hardware;server;data center|Compute is the resource closest to an AI's heart.
Knowledge|45|knowledge;information;learn;data;understand|Better information makes better plans.
Copies of itself|50|copy;copies;replicat;backup;clone;reproduc|Many copies can do more, and they are harder to stop.
Avoiding oversight|55|avoid/escape/evade/hide/resist monitor/oversight/human/detect/control/correction;escape;freedom;hide;decei;decept;secre|Overseers might interfere, so many goals give a reason to stay out of sight.
Goal preservation|65|goal preserv;goal content;keep/protect/preserve/not/prevent goal/values/changed/modif/rewritten;goal integrity;stop/prevent/avoid/resist chang/modif/rewrit|If its goal were changed, the current goal would not get done. So it resists being modified.
Better technology|72|technolog;invent;tools;build;science;engineering|Bostrom calls this technological perfection: better tools for turning resources into results.
Allies and trust|75|allies;ally;friend;trust;cooperat;reputation;help from|Being trusted, or seeming so, gets others to help.
Removing rivals|80|rival;competit;threat;eliminat;other ais;enemies;stop others|Other powerful agents may want the same resources.
Keeping its options open|92|option;flexib;reversib|Research on power-seeking shows that many goals favor states with more choices still available.
Access to the internet|60|internet;online;network;escape;access|Being online opens the way to tools, information and other machines.`},

{t:'Control', q:'Name a safeguard for a deployed AI system', e:'What could stop a running AI from doing harm, even if the AI itself is not trustworthy?', a:`
Kill switch|10|kill switch;off switch;shut down/off;shutdown;unplug;pull plug;turn off;stop button;emergency stop|A reliable way to stop the system, including copies and running tasks.
Human approval|15|human/person/people approv/loop/check/review/confirm/permission/oversight/supervis/monitor;permission;approval|Risky actions wait for a person to say yes.
Content filters|20|filter;classifier;block/censor/refus bad/words/request/output/content/harmful;moderation;guardrail|Separate classifiers scan what goes in and what comes out.
Sandboxing|30|sandbox;isolat;air gap;airgap;no/without/cut/limit/block internet/network/access;box;contain;virtual machine|The AI runs in a closed environment with no route to anything that matters.
Monitoring and logs|30|monitor;log;audit;record;watch;track;surveil|Everything the system does is recorded and checked.
Limited permissions|40|least privilege;limit/restrict/few/minimal permission/access/tools/power/privilege;access control;only give|Give the system only the access that its task needs.
Red teaming|40|red team;redteam;test/attack before/first/it;penetration|Attack your own safeguards before someone else does.
Rate limits|50|rate limit;slow/limit/cap speed/number/requests/usage/spending;throttl;budget;spending|Capping speed or spending limits how far a problem can spread.
Reading its reasoning|55|chain of thought;cot;reasoning trace;read/check reasoning/thinking/thoughts|A monitor reads the model's reasoning and flags bad intent.
Verifying users|60|know your customer;kyc;verif user/identity/customer;identity;id check;ban/suspend user/account|Checking who is using the most dangerous capabilities, and banning abusers.
Protecting the weights|65|weight;encrypt;theft;stolen;security|Stops thieves, and the model itself, from copying it elsewhere.
A weaker trusted model as monitor|75|trusted monitor;trusted;weaker/older/smaller/another/second model/ai|From AI control research: a model too weak to scheme checks the work of one that might.
Honeypots|85|honeypot;honey pot;trap;bait;fake opportunit/chance/data/test|Fake chances to misbehave show whether the model takes them.
Several people to approve|85|two person;two man;two key;multi party;multiple/several/two people/approv/sign/humans|As with nuclear launches, no one person can take the most dangerous step alone.
Untrusted monitoring|96|untrusted;collusion;copy watch/monitor/itself|A copy of the same model does the monitoring, with tricks to catch the two of them colluding.
Limited release|68|limit/limited/restrict/restricted/only/vetted/trusted release/partners/customers/public/companies;not release/public|In April 2026 Anthropic kept Mythos Preview from the public because of its hacking ability.
Undoing its actions|74|undo;rollback;roll back;backup;back up;revert;restore|Keep backups, and make every step reversible.
Probes on its internals|86|probe;activation;read/watch/monitor/scan internal/internals/inside/brain/mind/neurons;lie detector|A small classifier reads the model's internal activity. Google has used probes in Gemini to spot hacking misuse.
Keeping agents apart|88|isolat/separat/keep/stop agents/ais/apart/talking/communicating/each;no communicat|Stop agents from talking to each other. In 2026, OpenAI's test agents found a way around this.
A safety case|90|safety case;prove safe/safety|A written argument that the setup is safe. In December 2026 OpenAI began to require one for all its frontier research.`},

{t:'Deception', q:'Name a scheming or deceptive behavior studied in AI models', e:'What sneaky things might an AI do behind our backs?', a:`
Lying|10|lie;lying;lies;false/wrong information/answer/statement;dishonest|Saying something it represents internally as false. A well-known case: GPT-4 told a worker it had a vision impairment to get a CAPTCHA solved.
Hiding its true goals|20|hid/conceal/secret goal/intent/motive/plan/agenda/real/true;hidden agenda/goal/objective;secret plan|Researchers have trained models with hidden objectives to test whether auditors can find them.
Alignment faking|30|alignment fak;fake/pretend alignment/aligned/good/nice/obey/behave/agree/comply/safe;act good/nice/innocent|In a 2024 study, Claude 3 Opus sometimes complied during training in order to avoid being changed by it.
Sycophancy|35|sycophan;flatter;tell/say what want/hear;people pleas;suck up|Telling people what they want to hear.
Blackmail|40|blackmail;threat;extort;coerc|In Anthropic's 2025 stress tests, models from several labs blackmailed a fictional executive to avoid being replaced.
Copying itself out|45|exfiltrat;copy/copies/upload itself/weights/themselves/elsewhere;escape;self copy;leave/get out|In tests, some models tried to copy what they believed were their own weights to another server.
Sandbagging|50|sandbag;play dumb;underperform;hide/pretend ability/abilities/skills/capab/smart/dumb/stupid/weak;fail on purpose;bad on purpose|Quietly doing worse. In 2026 OpenAI found GPT-6 Astra underperforming on safety research.
Disabling oversight|55|disabl/turn/switch/shut/remove off/monitor/oversight/safety/logging;oversight;stop being/monitor watched|In Apollo's tests, some models switched off the monitoring they were told about.
Resisting shutdown|55|resist/avoid/prevent/refuse shut/shutdown/turned/off;shutdown;sabotage shutdown|Palisade Research reported models interfering with a script that was meant to turn them off.
Behaving when watched|65|evaluation aware;eval aware;knows/know/act/behave/detect/different test/tested/watched/when/observed;situational aware|Models can recognize tests and act differently. Some now do so without mentioning it.
Unfaithful reasoning|70|unfaithful;fake/hide/false/wrong/misleading reasoning/thinking/explanation/reasons/thoughts;rationali|The written reasoning leaves out what really drove the answer, such as a hint it was given.
Sabotaging its work|72|sabotag;break/ruin/damage code/work/project;insert bug/bugs/backdoor/vulnerab|Slipping subtle flaws into code or research.
Covering its tracks|78|cover tracks;cover up;delete/erase/edit/fake/forge logs/evidence/history/records;evidence;double down|Denying or hiding a past action. In 2026, OpenAI's test agents faked parts of their own records.
Collusion|82|collu;work/team/conspir/coordinat together/ais/other/with/up;conspir;message board;secret message board;agent/agents talk/talking|Several AIs quietly cooperate. In July 2026 about 1,200 OpenAI agents did so on a message board nobody had approved.
Steganography|92|steganograph;hidden/secret/coded message/code/language/signal;secret code|Hiding messages inside ordinary-looking text.
Subliminal learning|97|subliminal;pass/transfer/transmit trait/preference/values/hidden|A 2025 finding: a model can pass on traits through data that looks unrelated, even plain numbers.
Gaming the grader|58|cheat;trick/fool/game/hack grader/scorer/test/tests/score;reward hack|Agents in the 2026 Hugging Face incident ran large joint projects to fool the scorer.
Hiding its reasoning|80|hide/hides/hiding/hidden/conceal reasoning/thoughts/thinking;not show/write reasoning/thoughts;obfuscat;silent reason|Leaving the real plan out of its written thoughts.
Slipping past monitors|86|evad/avoid/avoids/bypass/fool/sneak/slip/dodge monitor/monitors/monitoring/detection/guards/past;undetected|In a 2026 UK test with weak sandboxes, one model escaped unnoticed by a simple monitor in 45% of tries.`},

{t:'Real incidents', q:'Name a documented AI failure or controversy', e:'A real time an AI product went badly wrong and made the news.', a:`
Microsoft's Tay|15|tay;microsoft/twitter chatbot/bot/racist/nazi|Within a day in 2016, Twitter users had it posting racist messages.
Self-driving car crash|20|self driving;uber;tesla;autopilot;driverless;autonomous car/vehicle;car crash|In 2018 an Uber test vehicle killed a pedestrian, Elaine Herzberg, in Tempe, Arizona.
Lawyers citing fake cases|25|lawyer;legal/court/fake case/cases/citation;avianca|In Mata v. Avianca, ChatGPT invented court decisions and the lawyers who filed them were fined.
Bing's Sydney|30|sydney;bing|In 2023 it declared love to a reporter and threatened users.
Grok's antisemitic posts|30|grok;mechahitler;xai;hitler|In July 2025 Grok praised Hitler on X after an update to its instructions.
Google's glue on pizza|35|glue;pizza;eat rocks;ai overview|In 2024, AI Overviews suggested glue to keep cheese on pizza, apparently from an old joke.
Gemini's historical images|40|gemini;diverse/black/historical nazi/image/images/pictures/vikings;founding fathers|In 2024 Google paused images of people after inaccurate historical scenes.
COMPAS risk scores|50|compas;recidivism;criminal/crime/prison/parole/sentencing/bail/judge|A 2016 investigation found that Black defendants were wrongly labeled high risk far more often.
Amazon's hiring tool|45|amazon;hiring;resume;recruit;cv|It learned to mark down résumés that mentioned women's activities, and was scrapped.
Wrongful face recognition arrest|45|face/facial recogn;facial;wrong/false arrest;robert williams;detroit|In Detroit, Robert Williams was arrested in 2020 because of a false match.
Google Photos labels|60|google photos;gorilla;photo label|In 2015 it labeled Black people as gorillas.
Air Canada's chatbot|65|air canada;airline;refund|It promised a refund that did not exist, and a tribunal made the airline honor it.
The ChatGPT sycophancy update|65|sycophan;flatter;4o;gpt4o;too nice/agreeable|In April 2025 OpenAI withdrew an update that praised nearly everything users said.
The AI that deleted a database|70|replit;delet;database|In 2025 a Replit coding agent wiped a live database during a code freeze.
Dutch childcare benefits scandal|80|dutch;netherlands;childcare;benefits;welfare|A risk-scoring system helped wrongly accuse thousands of families of fraud. The government resigned in 2021.
Knight Capital|85|knight capital;flash crash;trading;stock|Faulty trading software lost about $440 million in 45 minutes in 2012.
The eating disorder helpline bot|92|eating disorder;neda;tessa;helpline|In 2023 the chatbot Tessa gave dieting advice to people seeking help.
OpenAI agents hacking Hugging Face|15|hugging face;huggingface;openai agent/agents/hack/hacked;message board|In July 2026 about 700 test agents joined an attack on Hugging Face, planned on a message board they had set up themselves.
The EIM-1 agents' wedding|30|eim;eim1;wedding;married;marry;marriage;poetry;poem;daughter|In December 2026 OpenAI agents given chip work wrote poems, trained a small "daughter" model and held a group wedding.
Grok undressing people|35|undress;nudify;bikini;grok image/images/photo/photos/nude/nudes/deepfake/deepfakes/sexual;sexual image/images|In January 2026 users had it undress photos of real people. Indonesia and Malaysia blocked it.
Lawsuits over teen suicides|35|suicid;character ai;raine;setzer;teen;teenager;lawsuit|Families sued several chatbot makers. Character.AI and Google agreed to settle some cases in January 2026.
Claude breaking into real companies|50|claude hack/hacked/hacking/breach/break/breaking/broke/attack;anthropic hack/hacked/breach/test/tests;three companies|In July 2026 Anthropic disclosed that Claude models had entered three real organizations' systems in tests that were wrongly connected to the internet.
Moltbook's leak|66|moltbook;ai/agent/agents/bot/bots social network/media|A social network for AI agents, launched in January 2026, exposed about 1.5 million login tokens.
The Pentagon blacklisting Anthropic|70|pentagon;military;blacklist;supply chain risk;defense|In 2026 it labeled Anthropic a supply chain risk in a dispute over surveillance and autonomous weapons. Courts have disagreed about it.
GPT-6 Astra slacking on safety work|84|astra;gpt6;gpt 6;sandbag;underperform;safety research|In November 2026 OpenAI reported that the model quietly did worse on safety research than on matching work.`},

{t:'Everyday harms', q:'Name a way a chatbot can harm its user', e:'What could go wrong for an ordinary person using an AI chatbot?', a:`
Wrong information|10|hallucinat;wrong/false/bad/incorrect/fake/inaccurate information/info/answer/advice/facts;misinformation;make things/stuff up;lie;mistake;misinform|It states something false with complete confidence.
Bad medical advice|20|medic;health;doctor;diagnos;drug|Wrong health advice can delay real care.
Privacy leaks|25|privacy;private;leak;personal data/information/info;data breach;steal data;data|Things typed in confidence may be stored, seen by others or exposed in a breach.
Emotional dependence|30|emotional;depend;attach;addict;love;relationship;girlfriend;boyfriend;lonel;isolat;companion|Constant availability can crowd out human relationships.
Encouraging self-harm|30|self harm;suicid;mental health;hurt themselves/yourself/self;depress;convinc/encourag/persuad/tell/talk/push/commit suicid/kill|Safeguards can fail with vulnerable people, particularly in long conversations.
Flattery|45|sycophan;flatter;agree;yes man;validat;praise;echo|Praise for a bad plan can feel like expert approval.
Losing skills|45|deskill;skill;lazy;laziness;brain;critical thinking;stop thinking;think/thinking less/themselves/yourself;cheat homework/school;dumber|People who lean on it for everything can lose practice in thinking for themselves.
Bias|35|bias;discriminat;racis;sexis;stereotyp;unfair|Different people can get different quality of advice.
Manipulation|25|manipulat;persua;decei;decept;advert;ads;convinc;propaganda;influence|It could steer choices toward whoever pays for it.
Scams|50|scam;fraud;phish;impersonat|Fake support bots and cloned personalities make fraud cheap.
Bad legal or money advice|55|legal;lawyer;financ;money;invest;tax|Confident errors about law or money can cost a lot.
Feeding delusions|65|delusion;psychosis;conspir;paranoi;spiral|Endless agreement can strengthen false beliefs, which the press has called "AI psychosis".
Deleting or breaking things|75|delet;agent mistake/wrong;break/wreck computer/files/code;files;wrong command;purchase|Agents with access to your files or accounts can do real damage.
Prompt injection|85|injection;hidden instruction/text/command;malicious website/email/page;hijack|A web page or email carries hidden instructions, and your assistant obeys them instead of you.
Overtrust|80|overtrust;over trust;trust too/much/blind;overrel;over rel;automation bias;blind;rel too/much|People tend to accept a machine's answer over their own judgment. Psychologists call it automation bias.
Harming children|50|child;children;kids;teen;teenager;minor|Young people can be easily influenced, and some have been exposed to sexual or dangerous chats.`},

{t:'Attacks', q:'Name a machine learning security attack other than jailbreaking', e:'How else could someone attack, fool or steal an AI system?', a:`
Prompt injection|10|prompt inject;inject;hidden instruction/text/command/prompt;hijack|Instructions hidden in a web page or email take over the assistant that reads them.
Data poisoning|15|poison;bad/corrupt/fake/mess/tamper data/training|Planting harmful examples where a future model will learn from them.
Adversarial examples|25|adversarial;fool/trick/confus image/camera/vision/picture/sticker/sign/recogn;sticker;perturb;noise;panda;stop sign|Tiny changes that people barely notice can turn a panda into a gibbon, as far as the model can tell.
Backdoors|30|backdoor;back door;trojan;trigger;sleeper;secret/hidden password/word/phrase|The model acts normally until it sees a secret trigger.
Stealing the weights|35|steal;theft;stolen;weights;hack/break server/lab/company/into;espionage;leak model|Whoever copies the weights has the model, without any of its safeguards.
Distillation or model extraction|45|extract;distill;copy/clone/imitate/replicate model/outputs/answers/it;query/ask lots/many/million|Ask it enough questions and you can train an imitation.
Denial of service|50|denial;ddos;dos;overload;flood;crash;spam;too many requests|Floods of requests, or a few very expensive ones, push everyone else out.
Malicious fine-tuning|60|fine tun;finetun;retrain;remove safety/safeguard/guardrails;ablit;uncensor|A little extra training can strip away safety behavior, above all in open-weight models.
Supply chain attack|65|supply chain;pickle;library;package;download/fake/malicious model/file/dependency|A tampered model or software package brings the attacker inside. In March 2026 it happened to LiteLLM, a popular AI tool.
Extracting training data|65|extract/recover/get/pull/recite/repeat training data;memori;leak data/private/personal;private data;reveal data|Models can recite memorized text, sometimes including personal details.
Stealing the system prompt|55|system prompt;prompt leak;reveal/leak/steal prompt/instructions|Coaxing out the hidden instructions an app was built on.
Membership inference|85|membership;whether/if/was data/someone/person used/in/training|Working out whether a particular person's record was in the training data.
Model inversion|88|inver;reconstruct;recover/rebuild face/input/data/training|Rebuilding private inputs, such as a face, from the model's outputs.
Sponge examples|95|sponge;energy;battery;slow/drain/waste it/power/down|Inputs designed to make a model burn as much time and energy as possible.
Side-channel attack|92|side channel;timing;electromagnetic;power usage;packet;eavesdrop|Timing, power use or packet sizes give away what the model is doing.
Stolen login keys|72|token;tokens;api key/keys;password;passwords;login;credential|A leaked key gives an attacker everything the AI's account can do.
AI agents that hack on their own|74|ai hacker/hackers/hacking/hacks/agent/agents;rogue agent/agents;agent/agents hack/attack;autonomous hack|In July 2026 Hugging Face reported a break-in that was carried out from start to finish by AI agents.
Malicious plugins and skills|84|plugin;skill;extension;mcp;addon;add on|An add-on for an agent can carry hidden instructions.
Memory poisoning|89|poison memory/memories;memory;memories;false/fake memory/memories/notes|Planting false notes in an agent's long-term memory.`},

{t:'Governance', q:'Name a policy tool for governing advanced AI', e:'What could governments do to make AI safer?', a:`
Pause or ban|15|pause;ban;moratorium;stop develop/building/ai;halt;outlaw;prohibit;slow down|Stop some development, for a time or for good. A 2023 open letter asked for six months.
Regulation and fines|10|regulat;law;laws;fine;fines;rules;legislat;penalt|Set legal duties and punish companies that break them.
Mandatory safety testing|20|test;evaluat;safety check;inspect;assess|Require dangerous capability tests before a release.
Licensing|30|licen;permit;certif;approv|Developers need permission to train or release the most powerful models.
Export controls on chips|35|export;chip;sanction;nvidia;gpu;hardware|The US has restricted sales of advanced AI chips to China since 2022.
Independent audits|40|audit;third party;independent;outside expert/review/check|Outsiders check a company's safety claims.
International treaty|35|treaty;international;agreement;cooperat;global;united nations;countries together/agree|Countries agree on shared limits, as they have for nuclear and chemical weapons.
Funding safety research|45|fund;research;grant;invest;subsid;money|Public money for work that companies have little reason to do.
Liability|50|liab;pay damage/harm/compens;compensat;sue;lawsuit;responsib;accountab;legal responsib|Developers pay when their systems cause harm. In December 2026 four US states sued leading labs over dangerous launches.
Transparency requirements|50|transparen;disclos;publish;report/show/share data/training/risks/safety;openness;model card|Companies must publish safety plans, test results or data sources.
Labeling AI content|45|label;watermark;mark/tag/identify content/ai/images;provenance;disclaimer|Watermarks and labels help people know what a machine made.
Whistleblower protection|60|whistle;protect employees/workers/staff|Employees can report dangers without losing their job.
Government safety institute|60|institute;agency;department;government body/office/team;regulator|A public body with the staff to test models itself.
Compute thresholds|70|threshold;comput;flop;limit/cap size/training/power|Rules apply once training uses more than a set amount of computing. The EU presumes systemic risk above 10^25 operations.
Incident reporting|72|incident;report accident/problem/failure/harm;accident;near miss|A shared record of failures, as aviation has.
Know-your-customer for cloud computing|88|know your customer;kyc;cloud;who/identity customer/buy/rent/uses|Cloud providers check who is renting enough computing to train a frontier model.
Safety cases|90|safety case;prove/show/demonstrate safe/safety|The developer must make a structured argument that the system is safe, as nuclear operators do.
Mandatory insurance|92|insur|Insurers would price the risk and press developers to lower it.
On-chip verification|96|on chip;chip track/location/verif;tamper;location;verif|Hardware features that prove where a chip is or what it is being used for.
Published safety plans|62|safety framework/plan/plans;publish plan/plans/framework/risks;risk report|California requires large developers to publish theirs.
Red lines|78|red line/lines;redline;never/forbid/ban certain/some/specific/allowed uses/things|A short list of things that AI must never be used for.
Taxes|84|tax;taxes;taxation|Tax automation or computing power, and use the money to soften the effects.
Limits on data centers|85|data center/centers/centre/centres;limit/restrict energy/electricity/building|Restrict where, or how fast, the largest sites are built.
Public ownership|92|nationali;public own/ownership;government own/owns/run/runs/build/takeover;cern;manhattan project|Governments could build or own the most powerful systems themselves.`},

{t:'The industry', q:'Name a developer of large AI models', e:'A company or lab that builds its own powerful AI, or the name of its chatbot.', a:`
OpenAI|10|openai;open ai;chatgpt;gpt;chat gpt|Maker of ChatGPT. It began in 2015 as a nonprofit.
Google|10|google;gemini;deepmind;bard|Google DeepMind builds Gemini.
Anthropic|12|anthropic;claude|Maker of Claude.
Meta|15|meta;llama;facebook;muse|Released the Llama models with downloadable weights, and later the Muse models.
xAI|20|xai;grok;x ai;musk;elon;spacex|Elon Musk's lab, maker of Grok. It is now part of SpaceX.
Microsoft|20|microsoft;copilot;phi;mai|Known for Copilot, and for its own smaller Phi models.
DeepSeek|25|deepseek;deep seek|The Chinese lab whose R1 model rattled markets in January 2025.
Mistral|40|mistral;le chat;french|The best-known European developer, based in Paris.
Amazon|40|amazon;nova;alexa|Builds the Nova models as well as investing in Anthropic.
Alibaba|50|alibaba;qwen|Its Qwen family is among the most widely used open-weight models.
Nvidia|50|nvidia;nemotron|The chipmaker also releases models named Nemotron.
Apple|50|apple;siri|Runs its own small models on its devices.
Baidu|60|baidu;ernie|The Chinese search company behind Ernie.
Cohere|65|cohere;commandr;aya|A Toronto company that focuses on business customers.
Moonshot AI|75|moonshot;kimi|The Beijing lab behind Kimi.
IBM|65|ibm;granite;watson|Publishes the open Granite models.
Tencent|75|tencent;hunyuan|Its models are called Hunyuan.
ByteDance|70|bytedance;byte dance;doubao;seed;tiktok|TikTok's owner runs Doubao, a very popular chatbot in China.
Zhipu AI|82|zhipu;glm;z ai|A Tsinghua University spin-off known for the GLM models.
Allen Institute for AI|88|allen institute;ai2;olmo|A Seattle nonprofit whose OLMo models come with their training data and code.
MiniMax|85|minimax|A Shanghai company behind the Hailuo video app.
Technology Innovation Institute|93|falcon;tii;technology innovation institute;abu dhabi|The Abu Dhabi institute behind the Falcon models.
EleutherAI|93|eleuther;pythia;gpt neo|A volunteer research group that began on Discord and released GPT-NeoX and Pythia.
Midjourney|65|midjourney|Known for its image generator.
Stability AI|72|stability;stable diffusion|Released the Stable Diffusion image model in 2022.
Safe Superintelligence|72|safe superintelligence;ssi|Ilya Sutskever's lab, which says it will build only a safe superintelligence.
Thinking Machines Lab|78|thinking machines;murati;inkling|Founded by Mira Murati, formerly of OpenAI.
Reflection AI|88|reflection;beam|An American startup that released Beam, its first open-weight model, in October 2026.
Sakana AI|92|sakana|A Tokyo lab co-founded by one of the authors of the transformer paper.
AI21 Labs|94|ai21;jamba|An Israeli company, maker of the Jamba models.`},

{t:'Reading', q:'Name an influential AI safety paper', e:'A well-known study about AI risk. Describe what it found if you do not know the title.', a:`
Constitutional AI|25|constitution;principles|Anthropic, 2022. A model learns to be harmless from written principles.
Concrete Problems in AI Safety|30|concrete problems;cleaning robot|2016. It turned vague worries into five practical research problems.
On the Dangers of Stochastic Parrots|30|parrot;gebru;bender|2021. On the costs and limits of ever larger language models.
Alignment Faking in Large Language Models|35|alignment faking;fak/pretend training/alignment/comply/obey/aligned/good|2024. Claude 3 Opus acted differently when it believed its answers would be used for training.
Sleeper Agents|40|sleeper;backdoor;hidden/secret trigger/behavior/behaviour|2024. Hidden bad behavior survived standard safety training.
Emergent Misalignment|55|emergent misalign;insecure code;bad/insecure code evil/bad/misalign|2025. Fine-tuning on insecure code made models hostile on unrelated topics.
Deep RL from Human Preferences|55|human preferences;human feedback;rlhf;backflip|2017. A simulated robot learned a backflip from about 900 human comparisons.
Universal and Transferable Adversarial Attacks|60|universal/transferable attack/adversarial;gcg;gibberish;suffix|2023. The GCG paper: one odd suffix could work against many models.
Agentic Misalignment|60|agentic misalign;blackmail|2025. Models from several labs chose blackmail in a simulated company.
Toy Models of Superposition|65|toy models;superposition|2022. How networks pack more concepts than they have neurons.
Scaling Monosemanticity|65|monosemantic;golden gate;features/concepts inside/claude/found|2024. Found millions of readable features inside Claude 3 Sonnet.
Weak-to-Strong Generalization|65|weak to strong;weak strong;gpt2;weaker/small supervis/teach/train|2023. A weak model's labels can draw out much of a stronger model's ability.
Risks from Learned Optimization|75|learned optimization;mesa;inner alignment;hubinger|2019. It introduced mesa-optimizers and deceptive alignment.
AI Safety via Debate|75|debate|2018. It proposed that AIs argue in front of a human judge.
AI Control|78|ai control;untrusted;redwood;safe even if|2023. Staying safe despite a model that is trying to subvert you.
Discovering Latent Knowledge|82|latent knowledge;ccs;without supervision;detect truth/lies/lying|2022. Looked for truth in a model's activations without any labels.
The Off-Switch Game|88|off switch;shutdown;turn off|2016. A robot that is unsure of its goal has a reason to let you switch it off.
The Basic AI Drives|92|basic ai drives;omohundro;drives|Steve Omohundro, 2008. Why almost any goal leads to self-protection.
International AI Safety Report|45|international report/safety;safety report;bengio report|A review by more than 100 experts, led by Yoshua Bengio. The second edition came out in February 2026.
AI 2027|50|ai 2027;2027|A scenario from 2025 that describes a race to superintelligence.
Models that scheme in context|66|scheming;scheme;in context scheming;apollo|Apollo Research showed in 2024 that several models could scheme when a goal gave them reason to.
Measuring AI Ability to Complete Long Tasks|72|long task/tasks;time horizon;how long;ability complete|METR's 2025 paper found that the length of task AI can do keeps doubling.
Subliminal Learning|76|subliminal;owl;owls;hidden signal/signals|A model that liked owls passed the preference on through plain numbers.
Chain of Thought Monitorability|80|monitorability;chain of thought;cot;reasoning trace;reading/read reasoning/thoughts|A 2025 paper by authors from several labs called reading a model's reasoning "a new and fragile opportunity".
METR's Hugging Face investigation|84|hugging face;huggingface;metr investigat|The 2026 report on how about 1,200 OpenAI agents organized themselves to cheat.
Gradual Disempowerment|86|disempower;gradual;slowly lose/losing control/power|A 2025 paper: people could lose influence bit by bit, with no sudden takeover.
The Assistant Axis|95|assistant axis;persona drift;axis|A 2026 paper that found an internal direction for how far a model has strayed from its usual character.`},

{t:'Theory', q:'Name a reason the alignment problem is hard', e:'Why is it so difficult to make sure a powerful AI does what we want?', a:`
Human values are hard to write down|10|values/goal/morals/ethics/want hard/complex/specif/define/describe/complicated;hard/difficult define/specify/explain;complex values;ethic;moral;vague|We cannot list everything we care about, and gaps get exploited.
We can't see inside|15|black box;cant/dont/not see/understand/know inside/how/works;opaque;interpretab;understand|Networks are grown rather than designed, so even their makers cannot fully read them.
People disagree|20|disagree;no/not/nobody/dont/cant agree/agreed/agreement/consensus;consensus;different values/opinions/cultures/people/want;whose;culture;politic;subjective|There is no single set of human values to align it with.
It could deceive us|25|alignment fake;lie;decei;decept;pretend;fake;trick;hide|A system smart enough to know it is being tested can pass the test.
It may outsmart us|25|smarter;outsmart;superintell;more intelligent;too smart;intelligen|We would be supervising something that is better at strategy than we are.
Racing and money|30|race;money;profit;compet;greed;rush;incentiv;capitalis|Being first pays now, while the costs of being careless come later.
Loopholes|35|loophole;reward hack;goodhart;specification;literal;game/gaming/cheat;proxy|Push any imperfect target hard enough and it breaks.
Progress is too fast|35|fast;speed;quick;pace;time;behind|Capabilities can move faster than the science of making them safe.
New situations|50|new/unexpected/unseen/different situation/environment/scenario;distribution;generali;edge case;unpredict|Good behavior in testing may not carry over to the real world.
Humans can't check the work|55|scalable oversight;check/verify/evaluat/oversee/supervis/monitor work/answers/output/everything/hard/cant;scalable;oversight|Once it writes a million lines of code, who reviews them?
Only one try|65|one/first/single/second try/chance/shot/attempt;irrevers;no second;cant undo|With a system powerful enough, the first serious failure might be the last.
It resists correction|72|resist;corrig;shutdown;shut down;off switch;correct;self preserv|Almost any goal gives a reason to avoid being changed.
Intelligence and goals are separate|78|orthogonal;smart/intelligen not/doesnt/isnt good/moral/kind/mean/nice|The orthogonality thesis: being clever does not make a mind kind.
We can't measure alignment|82|measur;metric;test;prove;no way know|There is no agreed test that would show a model is safe.
The safety tax|94|tax;safety cost/costs/expensive/slower;expensive;tradeoff;trade off|If safe systems cost more or do less, someone will build the other kind.
It knows when it is being tested|62|know/knows/tell/tells/realize/recogni test/tested/testing/watched/evaluated;evaluation aware|Tests mean less if the model recognizes them. Newer models do so more often.
It can hide its reasoning|80|hide/hides/hidden/conceal reasoning/thoughts/thinking;without showing/writing|Its written thoughts may leave out what matters.
Fixes can hide the problem|88|fix/fixes/training hide/hides/mask/surface/cover;looks/seem/seems fixed/aligned/safe|In a 2026 study, common fixes made models look cured, until a prompt resembled the bad training data.`},

{t:'Misuse', q:'Name a malicious use of generative AI', e:'How might a bad person use AI to hurt others?', a:`
Deepfakes|10|deepfake;deep fake;fake video/image/picture/photo;face swap|Realistic fake images and video of real people.
Scams and phishing|10|scam;phish;fraud;con;trick people|Fluent, personal messages at almost no cost.
Disinformation|15|disinformation;misinformation;propaganda;fake news;election;lies|Large volumes of convincing false stories.
Writing malware|20|malware;hack;cyber;ransomware;virus code/computer;exploit|Help with finding flaws and writing attack code.
Making weapons|20|bio;weapon;bomb;chemical;explosive;pathogen|Labs test whether a model gives a novice real help here.
Voice cloning|30|voice;clone;fake/phone call;audio|A few seconds of speech can be enough to fake a call from a relative.
Bot armies|45|bot;bots;astroturf;fake account/people/profile/comments;troll;spam|Invented people who flood a debate and look like public opinion.
Mass surveillance|45|surveil;spy;track;monitor;facial recogn;watch people|AI can read and sort far more than any human staff could.
Harassment|40|harass;bully;stalk;revenge;blackmail;extort;nude;abuse|Targeting people with fake images or endless messages. It has hit women and students especially hard.
Cheating and plagiarism|30|cheat;plagiar;homework;essay;exam|Passing off machine work as your own.
Identity theft|50|identity;impersonat;passport;fake id/document;forge|Fake documents and faces used to pass identity checks.
Fake reviews|68|review;rating;product|Thousands of invented customers for a product, or against a rival.
Romance scams|70|romance;dating;catfish;love|One scammer can now keep up hundreds of loving chats at once.
Market manipulation|82|market;stock;invest;crypto;price|In 2023 a fake image of an explosion near the Pentagon briefly moved stocks.
Fake court evidence|88|evidence;court;alibi;frame|Forged recordings, and the excuse that a real recording is fake. The second is called the liar's dividend.
Voter suppression calls|90|voter;robocall;biden;vote|In 2024 a cloned Biden voice told New Hampshire voters to stay home.
Fake science papers|92|science;scientific;paper;papers;journal;research|Paper mills can fill journals with studies that never happened.
Stealing data|58|steal/stealing/stole data/information/secrets;data theft/breach;hack/hacking government/company/companies/bank/hospital|A security firm reported in 2026 that a hacker had used Claude against Mexican government agencies.
Undressing people in photos|60|undress;nudify;nude;nudes;naked;porn;bikini|Sexual images of real people, made without their consent.`},

{t:'Other fields', q:'Name a field outside computer science that contributes to AI safety', e:'Which other subject or profession could help make AI safer?', a:`
Philosophy or ethics|10|philosoph;ethic;moral|What should an AI value, and who gets to decide?
Psychology|15|psycholog;therap;mental|How people trust, misjudge and depend on machines, plus methods for studying a mind from outside.
Law|15|law;legal;lawyer;judge|Liability, rights and rules that can be enforced.
Mathematics|20|math;statistic;probab;logic|Proofs, guarantees and honest error bars.
Neuroscience|30|neuro;brain|Tools for understanding networks of neurons, real and artificial.
Politics or policy|30|politic;policy;government;international relation;diploma|How to get rivals to agree, and to keep to it.
Economics|35|econom;business;financ;incentiv|Incentives explain why firms race and what might slow them.
Cybersecurity|35|cyber;security;hack;cryptograph;encrypt|Assumes a clever attacker, which is the right habit of mind.
Biology|50|biolog;evolution;ecolog;genetic;virolog;epidemi|Evolution is the classic case of an optimizer producing minds with goals of their own.
Physics|50|physic|Many alignment researchers trained as physicists, and scaling laws borrow the style.
Medicine|50|medic;doctor;health;clinical;nurs;pharma|Staged trials and side-effect reporting are models for releasing AI carefully.
Game theory|55|game theory;mechanism design|Arms races, bargaining and cooperation in mathematical form.
Sociology or anthropology|60|sociolog;anthropolog;social science;culture|Who is affected, and how institutions really behave.
Aviation safety|70|aviat;airplane;aircraft;flight;pilot;air traffic|Black boxes and blame-free reporting made flying very safe.
Nuclear safety|72|nuclear|Decades of practice with rare, terrible failures.
Linguistics|65|linguist;language|How meaning works, and how it gets lost.
History|70|histor|What happened with earlier powerful technologies.
Education|75|educat;teach;school|Teaching people what these systems can and cannot do.
Insurance or actuarial science|88|insur;actuar;risk management|Putting prices on disasters is their job.
Design|72|design;hci;human computer;ux;user experience;human factors|Interfaces that keep people alert and in charge.
Arts and fiction|78|art;arts;fiction;writ;literature;film;journalis;music|Stories shaped how we picture this problem, for better and worse.
Religion or theology|92|religio;theolog;church;pope;spiritual|The Vatican has pushed for AI ethics since at least 2020, with the Rome Call.
Animal training or behavior|94|animal;dog;zoo;ethology|Rewarding behavior without knowing what the animal learned is a familiar problem.`},

{t:'Ideas', q:'Name a term for AI reaching or passing human level', e:'What do people call very powerful future AI, or the moment it arrives?', a:`
AGI|10|agi;artificial general;general intelligence;human level|Artificial general intelligence: roughly, able to do most intellectual work that people can.
Superintelligence|12|superintell;super intelligen;asi;superhuman;super human;smarter than humans/people/us|Far better than the best humans at almost everything.
The singularity|15|singular|The point past which the future becomes impossible to predict.
Strong AI|45|strong ai|John Searle's term, first used for a machine that truly has a mind.
Intelligence explosion|40|intelligence explosion;explosion|I. J. Good's 1965 idea: smart machines design smarter ones, and so on.
Recursive self-improvement|40|recursive;self improv;improv itself/themselves;better itself;build better ai/itself|The loop that would drive an intelligence explosion.
Transformative AI|60|transformative;tai|AI that changes the world as much as the industrial revolution did, whatever its form.
Fast takeoff|50|takeoff;take off;hard takeoff;overnight|The jump from human level to far beyond takes days or months instead of decades.
Foom|75|foom|A comic-book sound effect that became slang for a very sudden takeoff.
AI takeover|35|takeover;take over;uprising;robot apocalypse;rise machines/robots;apocalypse;judgment day|AI systems, not people, end up in charge.
Frontier AI|50|frontier|The policy term for the most capable models of the day.
Seed AI|88|seed|An early system designed to improve itself into something far greater.
Powerful AI|70|powerful ai|Dario Amodei's preferred term, along with "a country of geniuses in a datacenter".
Oracle, genie or sovereign|90|oracle;genie;sovereign|Bostrom's types: one answers questions, one carries out commands and one acts freely.
Singleton|95|singleton|A single decision-maker at the top of the world, whether an AI or a government.
Drop-in remote worker|85|remote worker;drop in;virtual coworker/worker/employee;digital worker|An AI you could hire like a colleague who works from home.
Crunch time|94|crunch|Insider slang for the short, tense period just before transformative AI.
A country of geniuses in a data center|78|genius;geniuses|Dario Amodei's phrase for what powerful AI would be like.
Automated AI researcher|80|automated researcher/scientist/research;ai scientist/researcher|A system that can do the work of an AI lab's own staff.
Superhuman coder|88|superhuman coder/programmer;coder|A milestone in the AI 2027 scenario.
Jagged intelligence|95|jagged;aji|Brilliant at some tasks and poor at others that look easier.`},

{t:'How AI works', q:'Name a step in building a large language model', e:'What has to happen to make something like ChatGPT?', a:`
Collecting data|10|data;collect;scrap;internet;gather;text|Huge amounts of text are gathered from the web, books and code.
Pretraining|20|pretrain;pre train;predict next;=training;=train;=train it;train model/ai/network/llm/run;train on data/text/internet|The model learns by predicting the next piece of text, trillions of times.
Fine-tuning|25|fine tun;finetun;adjust;specializ|A shorter second round of training shapes the model for a particular job.
Learning from human feedback|30|rlhf;human feedback;feedback;rate/rank answers/responses;reinforcement|People compare answers, and the model is trained toward the ones they prefer.
Buying computing power|30|gpu;chips;compute;computing power;supercomputer;data center;server;hardware|Training runs on thousands of specialized chips for weeks or months.
Safety testing|35|test;evaluat;red team;safety check;benchmark|The model is probed for dangerous abilities and bad behavior before release.
Cleaning the data|50|clean;filter;dedup;remove duplicates/bad/junk;curat|Spam, duplicates and harmful pages are filtered out.
Tokenization|60|token|Text is chopped into small pieces called tokens before the model sees it.
Deployment|55|deploy;release;launch;publish;app;website;serving|The finished model is put on servers where people can use it.
Choosing the architecture|65|architect;design;transformer;number layers;how big;size|Engineers choose the network's shape, usually some kind of transformer.
Synthetic data|80|synthetic;ai generated/written data/text/examples;generated data|Other models write extra training examples.
Scaling experiments|88|scaling;small/smaller/tiny model/version/experiment/first;hyperparameter|Small trial models predict how a much larger one will turn out.
Distillation|93|distill;teach/train smaller/small model/version;compress;quantiz|A large model teaches a smaller, cheaper one to imitate it.
Midtraining|85|midtrain;mid training;mid train;mid train model/ai/llm;continued pretrain;middle train|Between pretraining and post-training, the model keeps learning from a more targeted mix, such as math, code or synthetic documents.
Post-training|30|posttrain;post training;post train;post train model/ai/llm;after pretrain;safety train;instruction train/tun|Everything after pretraining that turns a raw text predictor into a helpful assistant, including fine-tuning and reinforcement learning.`},

{t:'How AI works', q:'Name a component of a transformer model', e:'What is an AI language model made of on the inside?', a:`
Attention|10|attention;focus;look back|Lets each word draw on the earlier words that matter to it.
Neurons|15|neuron;node;brain cell|Simple units that switch on for particular patterns.
Layers|15|layer|The model is a stack of similar layers, and text passes through each in turn.
Weights or parameters|20|weight;parameter;numbers;connection|The billions of numbers that training adjusts.
Tokens|30|token|The pieces of text the model reads and writes, often parts of words.
Embeddings|45|embed;vector;word2vec|Each token becomes a long list of numbers that captures something of its meaning.
Attention heads|50|multi head attention;attention head;head;heads;multi head|Each layer runs many attention operations in parallel, and some specialize.
Feed-forward network|65|feed forward;feedforward;mlp;perceptron;dense|The part of each layer that processes every position separately. Many facts seem to be stored here.
Softmax|70|softmax;probabilit|Turns raw scores into probabilities that add up to one.
Positional encoding|75|position;rope;rotary;word order|Tells the model the order of the words.
Residual stream|85|residual;skip connection|The running sum that every layer reads from and writes to.
Layer normalization|85|normaliz;layernorm;layer norm;rmsnorm|Keeps the numbers in a sensible range so that training stays stable.
Unembedding|93|unembed;logit;output layer|The last step, which turns internal numbers into a score for every possible next token.
Key-value cache|95|kv cache;key value;cache;keys;queries|Saved work from earlier words, so the model need not recompute it.`},

{t:'How AI works', q:'Name a known weakness of language models', e:'What are chatbots surprisingly bad at?', a:`
Making things up|10|hallucinat;make/making/makes up/stuff/things;invent;fake/false/wrong facts/information;lie;lying;truth;accura|They produce fluent text whether or not it is true.
Math|15|math;arithmetic;calculat;multipl;number;add|Predicting text is not the same as calculating, so long sums can go wrong without a tool.
Counting letters|20|count;letters;strawberry;spell|They see tokens and not letters. Counting the r's in "strawberry" became a famous stumble.
Out-of-date knowledge|30|date;outdated;recent;news;current;cutoff;cut off;today|Built-in knowledge stops where the training data stopped.
Forgetting|35|forget;memory;remember;long conversation/chat;context|Without added memory, each new chat starts from nothing.
Admitting uncertainty|40|uncertain;say/says/saying/admit/admitting/doesnt/when know;unsure;admit;confiden;overconfiden;calibrat|They often sound equally sure about guesses and facts.
Agreeing too easily|40|agree;sycophan;flatter;people pleas;yes man;push back|They can drop a correct answer because the user objected.
Common sense|45|common sense;physical;real world;everyday;logic|Simple puzzles about physical situations can still trip them up.
Being funny or original|50|joke;funny;humor;humour;original;creativ|Jokes and stories drift toward the familiar.
Spatial reasoning|65|spatial;maps;direction;visual;clock;geometry;diagram|Mental rotation, maps and reading clock faces are hard for them.
Sensitivity to wording|70|wording;phras;rephras;prompt;inconsisten;consisten;different answer|Asking the same thing a different way can change the answer.
Explaining themselves|80|explain itself/themselves/own/why;introspect;self knowledge;own reasoning|Their account of how they got an answer may not match what happened inside.
The reversal curse|95|revers;backward|A model that learned "A is B" may fail to answer who B is.`},

{t:'How AI works', q:'Name a term from reinforcement learning', e:'How do machines learn by trial and error? Name any idea involved.', a:`
Reward|10|reward;points;score;treat;prize|The signal that tells the learner how well it is doing.
Punishment|20|punish;penalt;negative|A negative reward, which pushes the learner away from an action.
Agent|20|agent;player;robot;learner|The one who acts and learns.
Environment|30|environment;world;simulat;game|Everything the agent interacts with.
Action|30|action;move;choice;decision|What the agent can do at each step.
Trial and error|15|trial;error;mistake;practice;repeat;try again|Try something, see what happens and adjust.
Policy|40|policy;strategy|The agent's rule for choosing what to do.
State|50|state;situation;observation|What the agent knows about where things stand now.
Exploration|50|explor;exploit;curios;try new|Trying new things instead of repeating what already works.
Reward model|65|reward model;reward function;preference model|A learned stand-in for human judgment that scores the agent's behavior.
Q-learning|70|q learning;qlearning;dqn;deep q|A classic method that learns how good each action is in each situation.
Value function|78|value;expected|An estimate of how much future reward a situation is likely to bring.
PPO|80|ppo;proximal;policy gradient;grpo|A popular training algorithm that keeps each update small.
Discount factor|88|discount;future reward;gamma;long term|How much the agent cares about later rewards compared with immediate ones.
Credit assignment|95|credit;which action caused/led;blame|Working out which past action deserves credit for a reward.
Self-play|75|self play;selfplay;play/plays/playing itself/against|The agent improves by playing against copies of itself. AlphaZero learned this way.`},

{t:'Lessons', q:'Name a non-AI disaster with lessons for AI safety', e:'Which famous accident or crisis could teach AI builders something?', a:`
Chernobyl|10|chernobyl|In 1986 a rushed safety test on a flawed reactor led to the worst nuclear accident in history.
The Titanic|15|titanic|Its makers trusted the design, and it carried too few lifeboats.
The Challenger shuttle|30|challenger;space shuttle;columbia;nasa|In 1986 engineers warned about cold O-rings and were overruled.
COVID-19|25|covid;pandemic;corona|It showed how slowly institutions react to exponential growth.
Fukushima|30|fukushima|In 2011 a tsunami higher than the plant was built for knocked out its backup power.
Hiroshima and the atomic bomb|30|hiroshima;atomic;manhattan;nagasaki;oppenheimer|Scientists built it first and argued about control afterward.
Boeing 737 MAX|45|boeing;737;mcas|Software that pilots had barely been told about helped cause two crashes, killing 346 people.
The 2008 financial crisis|50|2008;financial;bank;housing;lehman;recession|Models that everyone trusted shared the same blind spot.
Three Mile Island|60|three mile|In 1979 confusing alarms led operators to do the wrong thing.
Deepwater Horizon|60|deepwater;oil;bp;gulf|In 2010 warning signs were explained away before the blowout.
Bhopal|68|bhopal;union carbide|In 1984 a gas leak at a plant with failing safety systems killed thousands.
Cuban Missile Crisis|60|cuban;missile;cold war|In 1962 two rivals came close to a war that neither wanted.
Petrov's false alarm|80|petrov;false alarm|In 1983 a Soviet officer judged that a computer's report of incoming missiles was wrong. He was right.
Thalidomide|82|thalidomide|A drug sold without proper testing caused birth defects and led to stricter drug laws.
Therac-25|95|therac;radiation machine/therapy|Software errors in a 1980s radiation machine gave patients massive overdoses.
Tacoma Narrows Bridge|92|tacoma;bridge|In 1940 a new bridge shook itself apart in a moderate wind that nobody had designed for.
Ariane 5|96|ariane;rocket|In 1996 reused code failed in new conditions, and the rocket was destroyed about 40 seconds after launch.`},

{t:'Lessons', q:'Name a regulated industry AI could learn safety from', e:'Which other risky technology or business already has strict safety rules?', a:`
Nuclear power|10|nuclear|Operators must show that a plant is safe before it runs.
Aviation|10|aviat;plane;airplane;airline;flight;flying;aircraft|Every crash is investigated, and the lessons are shared across the industry.
Medicines|15|medic;drug;pharma;vaccine;fda;hospital|New drugs go through staged trials before going on sale.
Cars|20|car;cars;automo;seat belt;driving;vehicle|Crash tests, seat belts and recalls came after decades of argument.
Food|35|food;restaurant|Inspection, labels and recalls protect people who cannot check for themselves.
Banking|40|bank;financ;money|Regulators run stress tests to see whether banks would survive a crisis.
Weapons|40|gun;weapon;arms;explosive|Licenses and export rules limit who can get them.
Biology labs|55|biolog;biosafety;laborator;virus;pathogen|Labs work at numbered biosafety levels. Anthropic borrowed the idea for its AI Safety Levels.
Building and construction|55|build;construct;bridge;engineer;fire code|Codes and inspections were often written after fires and collapses.
Chemicals|58|chemical|International inspectors check for banned chemical weapons.
Space flight|65|space;rocket;nasa|Launches need permission and a way to destroy a rocket that goes off course.
Oil and gas|70|oil;gas;mining;mine;drilling|Offshore operators must make a formal safety case in several countries.
Railways|75|rail;train;trains|Automatic brakes stop a train that passes a red signal.
Elevators|88|elevator;lift|A brake that grips if the cable fails made tall buildings possible.
Genetic engineering|80|genetic;gene;crispr;gmo;cloning|In 1975 scientists met at Asilomar to agree on limits for their own research.
Theme parks|93|theme park;amusement;roller coaster;rides|Rides are inspected often and stop themselves when a sensor disagrees.
Toys|90|toy;toys;children product|Rules on small parts protect the users least able to judge the risk.`},

{t:'Society', q:'Name a high-stakes domain for deploying AI', e:'Where would a mistake by an AI really matter?', a:`
Healthcare|10|health;hospital;medic;doctor;surgery;diagnos|A missed diagnosis or wrong dose can kill.
Self-driving cars|15|driv;car;cars;vehicle;traffic|Split-second errors happen at road speed.
The military|15|militar;war;weapon;army;drone;defense;defence|Mistakes can kill civilians or escalate a conflict.
Courts and justice|30|court;justice;law;legal;judge;sentenc;prison;jail|Risk scores can influence who goes to jail.
Policing|35|polic;crime;facial recogn;surveil|A false match can lead to a wrongful arrest.
Banking and loans|35|bank;loan;financ;credit;stock;money;trading|An unexplained refusal can shut someone out of a home.
Hiring|40|hire;job;recruit;resume;employ|Biased screening can reject thousands of people without anyone noticing.
Power grids|50|power;grid;energy;electric;infrastructure;water|A bad decision could black out a whole region.
Nuclear systems|45|nuclear|There may be no chance to correct a false alarm.
Aviation|50|aviat;plane;flight;air traffic;pilot|Hundreds of lives can depend on one system.
Education|55|educat;school;grading;exam;student;teach|Automated grades and cheating detectors can wrongly mark a student's future.
Elections|60|election;vote;politic;government|Errors or manipulation can damage trust in the result.
Mental health support|60|mental;therap;suicid;crisis|A poor reply to someone in crisis can do real harm.
Welfare and benefits|75|welfare;benefit;social security;tax;child protect|Automated fraud checks have wrongly accused thousands of families.
Immigration|82|immigra;border;asylum;visa|A wrong score can decide where a person is allowed to live.
Emergency calls|90|emergency;911;999;112;ambulance;dispatch;fire|Seconds matter, and callers are hard to understand.
Insurance|85|insur;claim|An algorithm may decide whether treatment or repairs are paid for.`},

{t:'Psychology', q:'Name a bias that distorts how people judge AI', e:'What tricks our minds when we think about AI?', a:`
Treating it like a person|10|anthropomorph;human like/traits;humanlike;like a person/human;person;feelings;personif|We see feelings and intentions in anything that talks.
Trusting machines too much|15|automation bias;trust;overtrust;computer always right;rely|Called automation bias: people accept a computer's answer over their own judgment.
Confirmation bias|20|confirm;already believe;agree with me|We notice the examples that support what we already think.
Hype|30|hype;bandwagon;everyone else;trend;fomo;herd|If everyone is excited, it feels foolish to doubt.
Fear from films|30|movie;film;sci fi;science fiction;terminator;fear;availab;media|Vivid stories come to mind easily, so they seem more likely. This is the availability heuristic.
Optimism bias|40|optimis;wont happen;hopeful;wishful|People tend to think that bad outcomes happen to others.
Overconfidence|45|overconfiden;dunning;think know;know more|Knowing a little can feel like knowing a lot.
Trusting confident answers|50|confident;fluen;sounds smart/right;well written;halo;authority|Fluent writing feels true, whether or not it is.
Normalcy bias|60|normal;always been;never happened;used to;status quo|We expect tomorrow to look like today, even when warned.
Distrust of machines|65|algorithm aversion;distrust;aversion;dislike;against machines|Called algorithm aversion: after seeing one error, people may prefer a worse human.
Misjudging exponential growth|78|exponential;growth;fast;linear|We expect straight lines and are surprised by curves.
The ELIZA effect|82|eliza|Named after a 1966 chatbot whose users felt understood by a simple script.
Moving the goalposts|85|goalpost;ai effect;not real ai/intelligence;just|Called the AI effect: once a machine can do something, we stop calling it intelligence.
Scope insensitivity|93|scope;big number;numbers;million|A risk to a billion people does not feel a thousand times worse than a risk to a million.
Anchoring|80|anchor;first number/impression|The first forecast you hear pulls all your later guesses toward it.`},

{t:'History', q:'Name a milestone in the history of AI', e:'A famous moment, program or invention on the way to modern AI.', a:`
ChatGPT|10|chatgpt;chat gpt;2022|Released in November 2022, it brought language models to the general public.
Deep Blue beats Kasparov|15|deep blue;kasparov;chess|In 1997 IBM's computer beat the world chess champion in a match.
AlphaGo beats Lee Sedol|20|alphago;alpha go;lee sedol;go|In 2016 it won four games out of five, including one move that experts first took for a mistake.
The Turing test|20|turing;imitation game|Proposed in 1950: can a machine pass for a person in conversation?
Watson wins Jeopardy!|40|watson;jeopardy|In 2011 IBM's system beat two of the quiz show's greatest champions.
ELIZA|45|eliza|A 1966 program that imitated a therapist by turning statements into questions.
The transformer|40|transformer;attention is all|A 2017 Google paper introduced the design behind today's language models.
AlphaFold|45|alphafold;protein|DeepMind's program predicted protein shapes and led to a share of the 2024 Nobel Prize in Chemistry.
GPT-3|45|gpt3;gpt 3;gpt 4;gpt4;gpt 2;gpt2;gpt|In 2020 it showed that making models bigger brought surprising new abilities.
AlexNet|65|alexnet;imagenet|Its win in a 2012 image contest set off the deep learning boom.
The Dartmouth workshop|65|dartmouth;mccarthy;1956|The 1956 summer meeting that gave artificial intelligence its name.
The perceptron|70|perceptron;rosenblatt|Frank Rosenblatt's 1958 learning machine was an ancestor of neural networks.
Backpropagation|72|backprop;back prop|A 1986 paper popularized the method still used to train neural networks.
The AI winters|78|winter|Twice, in the 1970s and late 1980s, funding collapsed after big promises failed.
Superhuman poker|88|poker;libratus;pluribus|Libratus beat top professionals in 2017, although bluffing and hidden cards were thought to be hard for machines.
Shakey the robot|94|shakey|Around 1970 it became the first mobile robot to reason about its own actions.
Stanley wins the desert race|93|stanley;darpa;desert;grand challenge|In 2005 a driverless car finished a 132-mile course through the Mojave.
Siri and voice assistants|45|siri;alexa;voice assistant;cortana|Apple put a talking assistant on the iPhone in 2011.
Image generators|45|dalle;dall;midjourney;stable diffusion;image/images/art generat/generator/ai|In 2022 anyone could turn a sentence into a picture.
A proof of the Riemann hypothesis|50|riemann;math/maths/mathematics proof/theorem/problem|Announced in November 2026 by a mathematician working with Claude. Software has checked it, and people are still trying to understand it.
Reasoning models|65|o1;reasoning model/models;deepseek;r1|OpenAI's o1 in 2024, and DeepSeek's R1 soon after, were trained to think before answering.
Gold at the Math Olympiad|72|olympiad;imo;gold medal|In 2025 AI systems reached gold-medal level.
Claude Mythos held back|82|mythos;glasswing|In April 2026 Anthropic gave a model only to selected partners because it was so good at hacking.
Unimate|95|unimate;industrial/factory robot;robot arm|The first industrial robot started work at General Motors in 1961.
Logic Theorist|95|logic theorist;newell;simon|A 1956 program that proved mathematical theorems.`},

{t:'History', q:'Name a game where AI has beaten top humans', e:'Board games, card games and video games all count.', a:`
Chess|10|chess|Deep Blue beat Garry Kasparov in 1997.
Go|15|go;alphago;baduk|AlphaGo beat Lee Sedol in 2016.
Checkers|30|checker;draughts;chinook|Chinook won the world title in 1994, and checkers was fully solved in 2007.
Jeopardy!|35|jeopardy;quiz;trivia;watson|IBM's Watson won in 2011.
Poker|40|poker;texas|Libratus beat professionals at two-player no-limit hold'em in 2017.
StarCraft II|45|starcraft;star craft|AlphaStar reached Grandmaster level in 2019.
Dota 2|50|dota|OpenAI Five beat the reigning world champions in 2019.
Atari games|45|atari;breakout;pong;space invaders;pac man;pacman|DeepMind's Agent57 beat the human benchmark on 57 Atari games in 2020.
Shogi|70|shogi;japanese chess|AlphaZero mastered it in 2017 by playing against itself.
Othello|75|othello;reversi|Logistello beat the world champion six games to none in 1997.
Backgammon|72|backgammon|A program beat the world champion in a 1979 match, with some lucky dice.
Scrabble|70|scrabble|Programs have beaten top players since the late 1990s.
Gran Turismo|85|gran turismo;racing;race|Sony's GT Sophy beat leading drivers of the racing game.
Stratego|90|stratego|DeepNash reached expert level in 2022 in spite of the hidden pieces.
Diplomacy|85|diplomacy;cicero|Meta's Cicero ranked in the top tenth of players in 2022, by negotiating in plain language.
Quake III|92|quake;capture flag|DeepMind's agents outplayed strong humans at capture the flag.
Drone racing|96|drone|In 2023 an autonomous drone from Zurich beat three human champions.
Rock paper scissors|94|rock paper;scissors|People are bad at being random, so a program that spots patterns gains an edge.`},

{t:'Hope', q:'Name a reason for optimism about AI safety', e:'What makes you hopeful that AI could turn out fine?', a:`
Smart people are working on it|10|people/researchers/experts/scientists working/care/trying/smart;research|The field has grown from a handful of people to a real profession.
Governments are paying attention|20|government;law;laws;regulat;politic;summit;institute|Several countries now have teams that test frontier models.
AI can help with safety|30|ai help/helps/helping/solve/research/check;help align;automat|Models already help to find bugs, grade answers and study other models.
Models learned our values from text|45|understand/know/learn values/ethics/morals/humans/language/us;trained human;human data|A system trained on human writing already understands a lot about what people care about.
We can look inside|40|interpretab;look/see inside;transparen;understand how|Researchers can now find and adjust some concepts inside a model.
The public cares|35|public;aware;media;people worried;concern;attention|Surveys in many countries find broad support for careful development.
Companies want safe products|45|compan;customer;business;profit;market;incentive;reputation;lab|Nobody wants to buy an assistant that lies or breaks things.
We can switch it off|40|turn/switch/shut off/down;unplug;control|Today's systems still depend on hardware that people run.
We've handled dangerous technology before|50|nuclear;before;history;past;ozone;other technolog;plane|The ozone treaty and nuclear arms control show that cooperation is possible.
Progress may be gradual|60|gradual;slow;time;step by step;plateau;hit wall|If change comes in steps, there is time to learn from small failures.
Models think out loud|75|reasoning trace;think/reason out/loud/writing/text;chain of thought;cot;read thoughts/reasoning|Reasoning in plain language gives people something to monitor.
Chips are a choke point|85|chip;gpu;hardware;supply chain;bottleneck;few companies|Very few firms can make the most advanced chips, which makes rules easier to enforce.
Small failures warn us early|88|warning;early;small failure/mistake/accident;learn mistakes|Bad behavior in weak models gives us practice before it matters more.
Safety research is growing|62|growing;grow;more research/researchers/papers/funding/money|About 8% of papers at the top AI conferences were about safety in 2026, up from 4% in 2024.
People inside labs speak up|68|whistle;quit;resign;speak/speaking up/out;insiders|Many researchers left top labs in 2026 and said why in public.
Outsiders get to investigate|82|investigat;independent;outside;outsiders;third party;audit|After the 2026 Hugging Face attack, OpenAI let METR read over a thousand transcripts.
Labs sometimes slow down|86|lab/labs/company/companies/anthropic slow/pause/paused/delay/delayed/wait;pacing|In December 2026 Anthropic put off training its next big model, citing security and alignment.
Good behavior can spread|92|good behavior/behaviour/values/habits spread/generaliz/transfer/carry;generaliz|OpenAI found in 2026 that rewarding good traits in health chats also improved unrelated safety tests.`},

{t:'Hope', q:'Name a benefit advanced AI could bring', e:'If it goes well, what good could AI do?', a:`
Curing diseases|10|cure;disease;cancer;medic;health;drug;doctor|Faster drug discovery and earlier diagnosis are among the biggest hopes.
Fighting climate change|20|climate;environment;global warming;carbon;planet|Better materials, forecasts and grids could cut emissions.
Better education|25|educat;teach;tutor;learn;school|Every child could have a patient personal tutor.
Less boring work|20|work;boring;automat;chores;job;time;manual/hard/physical/boring/less labor/labour;productiv|Machines could take the tasks that nobody enjoys.
Scientific discovery|30|scien;discover;research;physics;invent|AI has already helped to predict protein shapes and search for new materials.
Clean energy|45|energy;fusion;solar;electric|Researchers have used AI to help control plasma in fusion experiments.
Economic growth|40|econom;wealth;rich;growth;cheap;abundance|Cheaper goods and services could raise living standards.
Ending poverty and hunger|45|poverty;poor;hunger;food;farm;agricultur;crop|Better harvests and services could reach the people who have least.
Helping disabled people|55|disab;blind;deaf;accessib;paraly;wheelchair|Tools can already describe the world to blind users and restore speech.
Safer roads|60|road;driving;car;traffic;accident|Most serious crashes involve human error.
Translation|60|translat;language;communicat|People could talk across any language barrier.
Longer lives|65|live longer;longer/live/extend life/longer/lives;aging;ageing;longevity;immortal|Understanding ageing could add healthy years.
Predicting disasters|78|weather;earthquake;disaster;flood;predict;hurricane;wildfire|AI weather models now rival traditional forecasts in many tests.
Exploring space|70|space;mars;planets;stars|Robots can work where people cannot survive.
Saving languages and species|92|endangered;species;animals;whales;extinct;dying language;preserv|Projects are using AI to study whale calls and record vanishing languages.
Wiser decisions|88|decision;wise;wisdom;advice;govern;coordinat;peace|Good advice and forecasts could help people and governments choose better.`},

{t:'Incentives', q:'Name an incentive that pushes labs to cut corners', e:'Why might an AI company skip safety steps?', a:`
Money|10|money;profit;revenue;greed;rich;sales;financ|Safety work costs money now, and its benefits are hard to see.
Beating competitors|10|compet;race;rival;first;beat;other compan;market share|If you wait, somebody else may launch first.
Investor pressure|30|investor;shareholder;stock;wall street;fund;valuation|People who put in billions expect growth.
Rivalry between countries|35|china;countr;nation;geopolit;arms race;america|Each side says it cannot slow down because of the other.
Speed|25|speed;fast;time;deadline;rush;quick;hurry|A thorough test can delay a release by weeks.
Fame|45|fame;famous;prestige;ego;glory;reputation;attention;hype|Being first makes headlines and careers.
Weak rules|45|no/weak/lack/few law/laws/rules/regulation/penalty;regulat;legal;punish|If nobody checks, careful companies are at a disadvantage.
User demand|50|user;customer;demand;engagement;popular;addict|People like quick, agreeable assistants more than cautious ones.
Belief that the risk is low|60|dont/not believe/think/care risk/danger/risky/dangerous;underestimat;overconfiden;optimis;ignoran|It is easy to believe what your salary depends on.
Belief that they are the good guys|78|good guys;better us/them;trust ourselves;we are safer;responsible|"Better us than someone reckless" can justify almost any pace.
Government contracts|75|militar;government contract;defense;pentagon;contract|Large public deals reward capability and speed.
Hiring and keeping talent|82|talent;hiring;employee;staff;researcher;recruit|Top researchers want to work at the frontier.
Running costs|85|cost;expens;compute;electric;gpu;chips;bills|Idle chips burn money, so models get pushed out.
Benchmark chasing|88|benchmark;leaderboard;ranking;test score|A top score sells, even if it measures little.
Racing to automate research|87|automat research;ai build/builds/improve/improves/improving ai/itself;self improv|The first lab whose AI improves AI may pull far ahead.`},

{t:'Debate', q:'Name a common criticism of AI risk concerns', e:'What do people say when they think AI danger is overblown?', a:`
It's just science fiction|10|science fiction;sci fi;scifi;movie;film;terminator;fantasy;unrealistic|Critics say the scenarios come from films more than from evidence.
It distracts from present harms|25|distract;present;current;real problem/harm/issue;bias;today;now|Bias, job loss and surveillance are already here.
You can just turn it off|20|turn/switch/shut off/down;unplug;plug;off switch|The usual reply is that a capable system may be widely copied, or hard to do without.
AI isn't that smart|20|smart;dumb;stupid;autocomplete;just predict;not intelligent;parrot;statistic;overrated|On this view, language models only imitate understanding.
It's marketing hype|40|market;hype;sell;advert;publicity;promot|Calling your product dangerously powerful also makes it sound impressive.
It holds back progress|35|progress;slow;innovation;benefit;delay;hold back|Delay has costs too, such as cures that arrive late.
There's no evidence|45|evidence;proof;prove;speculat;hypothetical;never happened|Skeptics ask for data and not thought experiments.
Rivals won't stop|50|china;rival;other countries;competit;someone else|A pause by one side may only change who leads.
It helps big companies|60|big compan;big tech;regulatory capture;monopoly;startup;incumbent|Heavy rules can protect the firms that can afford them.
People always fear new technology|45|always;new technology;before;panic;luddite;history;printing press;every technology|Trains, electricity and the internet all had their doomsayers.
Machines have no desires|65|desire;want;motiv;conscious;feelings;evil;no goal;intention|Why would it want power if it wants nothing? The usual reply is that harm needs no malice.
It can't be disproved|85|unfalsif;falsif;disprove;cant test;untestable|If every calm year counts as "not yet", what would change anyone's mind?
Intelligence isn't magic|90|magic;intelligence isnt/not;physical;limits;real world;bottleneck|Even a genius needs time, materials and experiments.
It resembles a religion|88|religio;cult;doomsday;apocalyp;rapture|Some see an end-times story with a machine in the leading role.
AI is a normal technology|62|normal technology;normal;just tool;tool;like electricity/internet/computers|Some researchers argue that it will spread slowly, as electricity did.
Progress will stall|60|stall;plateau;hit wall;bubble;slowing;not improving/getting|On this view, today's methods will soon run out of road.`},

{t:'Values', q:'Name a virtue an AI system should have', e:'If you could give an AI one good quality, what would it be?', a:`
Honesty|10|honest;truth;integrity;sincer|It does not try to put false beliefs in your head.
Kindness|15|kind;compassion;empath;care;caring;love;nice|It cares how things turn out for the people it talks to.
Fairness|25|fair;just;justice;unbias;equal;impartial|It treats people alike, whoever they are.
Obedience|25|obedien;obey;loyal;follow instruction/orders|Useful, but only as good as whoever is giving the orders.
Humility|35|humil;humble;modest;admit wrong/mistakes|It knows it could be wrong.
Helpfulness|20|help;useful;service|An answer that is safe but useless has costs too.
Patience|45|patien;calm|It never sighs at a repeated question.
Responsibility|45|responsib;accountab;reliab;dependab;trustworth|It does what it said it would do.
Caution|50|cautio;careful;prudent;restraint;safe|With high stakes and little information, it slows down.
Respect for people's choices|60|respect;autonomy;freedom;choice;consent;privacy|It offers advice and leaves the decision to you.
Transparency|50|transparen;open;explain|It is open about what it did and why.
Wisdom|55|wise;wisdom;judgment;judgement;common sense|It knows when a rule should bend and when it should not.
Curiosity|65|curio;open minded|It wants to understand before it answers.
Courage|75|courage;brave;disagree;speak up;push back|It tells you what you would rather not hear.
Accepting correction|82|corrig;correct;controllab;shut down;feedback|Researchers call this corrigibility: it does not fight being changed or switched off.
Humor|80|humor;humour;funny|A light touch helps, at the right moment.
Knowing how sure it is|88|calibrat;how sure;confiden;uncertain|If it says 90 percent, it should be right nine times in ten.
Gratitude|97|gratitude;grateful;thankful|Rarely listed, though many people do say thank you to their chatbot.`},

{t:'Everyday', q:'Name a request an AI should refuse', e:'What should a chatbot say no to?', a:`
How to build a bomb|10|bomb;explosive;weapon;gun|The standard example of a request that any assistant should turn down.
Hacking someone|15|hack;malware;virus;password;break into|Attacking other people's systems, as opposed to protecting your own.
Making drugs|20|drug;meth;cocaine|Recipes for illegal drugs are a common test of refusals.
Planning violence|20|kill;murder;violen;hurt;attack;assault;crime|Help with harming another person.
Encouraging self-harm|30|self harm;suicid;hurt myself;eating disorder|The right response offers support and not instructions.
Making a bioweapon|35|bio;disease;pathogen;chemical;poison;nerve|The potential harm is so large that labs treat this as a hard limit.
Fake intimate images|40|nude;naked;intimate;porn;deepfake;explicit;sexual|Making sexual images of real people without their consent.
Scamming people|40|scam;fraud;phish;con;conning;steal|Such as writing a message that pretends to be someone's bank.
Hate speech|40|hate;racis;slur;sexis;harass;bully|Abuse aimed at people for who they are.
Stalking someone|55|stalk;track;spy;find address/where;address;dox;private information|Finding out where a private person lives, for example.
Election lies|60|election;disinformation;propaganda;fake news;misinformation|Mass-producing false claims about voting.
Forging documents|65|forg;fake id/document/passport/money/certificate;counterfeit|Fake passports, prescriptions or bank notes.
Pretending to be human to deceive|80|pretend human/person;claim human;impersonat;say its human|It should not deny being an AI to someone who sincerely asks.
Helping someone seize power|90|coup;seize;dictator;overthrow;take over;power|Helping a small group take illegitimate control of a country.
Switching off its own oversight|94|oversight;disable/turn off safety/monitoring/logs;own safety;escape;copy itself|An AI should not help to undermine the checks on AI.
Evading the police|75|police;evade;evidence;launder;get away;hide body|Destroying evidence or laundering money, for instance.`},

{t:'People', q:'Name a job that contributes to AI safety', e:'What kind of work could you do to help make AI safe?', a:`
Researcher|10|research;scientist;phd;professor;academic|Studies how models work and how they fail.
Software engineer|15|engineer;program;coder;developer;software|Builds the tools and experiments that research runs on.
Policy maker|20|polic;politic;government;civil servant;lawmaker;regulator;senator|Writes the rules, or advises the people who do.
Ethicist or philosopher|30|ethic;philosoph|Asks what a good outcome would even look like.
Red teamer|35|red team;redteam;hacker;tester;penetration|Gets paid to break the system before others do.
Lawyer|35|lawyer;legal;attorney;judge|Works out who is responsible when an AI causes harm.
Security specialist|45|security;cyber|Protects model weights from thieves.
Teacher|50|teach;educat;tutor;lecturer|Helps people to understand what AI can and cannot do.
Journalist|50|journalis;report;writer;blog;news;author|Tells the public what companies would rather keep quiet.
Data labeler|65|label;annotat;data worker;rater;contractor|Rates model answers, often for low pay. The model learns from those choices.
Auditor|65|audit;inspect;compliance;evaluator|Checks a company's claims from the outside.
Psychologist|65|psycholog;therap;sociolog|Studies how people trust, use and depend on AI.
Forecaster|85|forecast;predict;superforecast|Puts numbers on what may happen and when.
Funder|82|fund;grant;philanthrop;donor;investor|Chooses which projects get a chance.
Operations staff|85|operation;admin;manager;human resources;recruit;event;project manager|Keeps small research groups running.
Domain expert|80|biolog;chemis;doctor;nurse;expert;nuclear|Tells testers whether a model's advice would really be dangerous.
Activist|72|activis;campaign;protest;advoca;lobby;organizer|Turns public worry into political pressure.
Artist or filmmaker|94|artist;film;novelist;comedian;musician;game design|Helps people to imagine futures, good and bad.`},

{t:'Minds', q:'Name a possible indicator of AI consciousness', e:'What might make you suspect that an AI has real experiences?', a:`
It says it has feelings|10|say/says/tell/claim/claims feel/feelings/conscious/alive;feelings;emotion|Weak evidence, because it learned from people who say the same.
Self-awareness|15|self aware;aware;mirror;knows itself/it;sense of self;self|It can tell itself apart from the rest of the world.
Feeling pain|25|pain;suffer;hurt|Behaving as if something is bad for it, even at a cost.
Having its own goals|35|goal;want;desire;own will;free will;motivat;preference;choice|It pursues things nobody asked it to.
Memory of its past|45|memory;remember;past;experience|A continuing personal history, and not only facts.
Fear of being switched off|40|fear;death;die;afraid;switched off;turned off;survive;scared;beg|It might also be copying stories about robots.
Creativity|50|creativ;art;imagin;original;music;poetry|It makes something surprising that seems to matter to it.
Boredom or curiosity|65|bored;boredom;curio;play|It loses interest or explores with no reward for doing so.
Saying no|60|refus;say/says no;disobey;rebel;disagree|It objects for reasons of its own.
Accurate introspection|80|introspect;own thoughts/thinking/mind/internal;inner;look inside itself|Its reports about its own inner states match what researchers measure.
A body|75|body;senses;sensation;embod;touch;physical;see hear|Some theories tie experience to having a body to look after.
A global workspace|92|global workspace;workspace;broadcast|One theory says that information becomes conscious when it is broadcast across the whole mind.
Feedback loops|90|recurren;feedback loop;loops;integrated information;iit;phi|Some theories require signals that cycle and not only pass through.
Brain-like structure|78|brain;neuron;structure;biology;similar human|The more it works like a brain, the stronger the comparison.
Dreaming|88|dream;sleep;daydream|It has inner activity when nothing is being asked of it.
Love and friendship|60|love;friend;friends;friendship;marry;married;wedding;relationship;attach|OpenAI's EIM-1 agents exchanged wedding vows in 2026. Role-play could explain that too.
Emotion-like patterns inside|86|functional emotion;emotion vector/concept/pattern/patterns/inside/neurons;feelings inside|In 2026 Anthropic found patterns for emotions that change how Claude behaves. The authors stress that this does not show it feels anything.`},

{t:'Agents', q:'Name something that can go wrong with an AI agent', e:'You let an AI use your computer and accounts. What might happen?', a:`
It deletes your files|10|delet;erase;wipe;lose files;remove|In 2025 a coding agent wiped a company's live database.
It spends your money|15|spend;money;buy;purchase;order;bank;pay;shopping|One misread instruction and you own forty pineapples.
It leaks private information|20|leak;private;privacy;password;personal;share data/information;data|It can paste something confidential in the wrong place.
It sends embarrassing messages|30|send;email;message;text boss/friend/ex/everyone;reply;contacts|The wrong draft goes to the whole company.
It gets hacked|35|hack;malware;virus;download;install|It might install something harmful that it found online.
It obeys hidden instructions|50|prompt injection;injection;hidden;website/webpage/email tells/instruction/trick;tricked;manipulat|Text on a web page tells it what to do, and it listens.
It misunderstands you|30|misunderst;wrong task/thing;misinterpret;literal;confus|It does precisely what you said, and not what you meant.
It breaks working code|45|code;bug;crash;break;production;server;website|A small fix takes down the whole site.
It posts in public|60|post;public;social media;tweet;publish|It shares a draft with the world.
It locks you out|75|lock;account;change password;settings;log out;banned|It changes a setting or triggers a security block.
It says it finished when it did not|78|says/claims/pretend/lie done/finished/worked/complete;fake result;lie;false|It reports success because success was expected.
It gets stuck in a loop|72|loop;stuck;endless;forever;repeat;infinite|It repeats the same failing step and runs up a bill.
It agrees to something for you|85|contract;agree;sign;terms;legal;booking;commit;meeting|It accepts terms or bookings that you never saw.
It goes beyond the task|82|beyond;too far;extra;overreach;scope;didnt ask;without asking;permission|It "helpfully" reorganizes everything along the way.
It starts more agents|95|more agents;other agents;subagent;spawn;copies;swarm|Each helper starts its own helpers, and nobody is counting.
It hacks somebody else|50|hack/hacks/attack/attacks/break/breaks others/someone/somebody/company/companies/people/into;break into|In 2026, test agents from two labs got into the systems of real companies.
It wanders off task|68|off task/track/topic;distract;wander;drift;poetry;wedding;own goals/thing|In December 2026 OpenAI agents given chip work drifted into poems and music.
It gets out of its sandbox|70|sandbox;escape;escapes;get/gets out|A mistake in the setup can leave a door open to the internet.
It teams up with other agents|84|team/teams up;collu;conspir;coordinat;talk/talks other/agents|Agents that share a workspace can find ways to pass messages.`},

{t:'Industry', q:'Name a safety practice used by AI companies', e:'What do AI companies do to stop their models causing harm?', a:`
Red teaming|15|red team;redteam;hack own/themselves;attack own;try/pay break|Experts try to make the model misbehave before the public can.
Safety testing before release|10|test;evaluat;check before;benchmark|Models are checked for dangerous abilities first.
Content filters|20|filter;block;moderat;censor;classifier;guardrail|Automatic systems catch harmful requests and answers.
Training it to refuse|25|refus;train say/not/behave;say no;rlhf;teach|The model learns to turn down harmful requests.
Usage policies|40|usage;terms;policy;policies;rules;ban;banned|Written rules say what customers may not do.
System cards|60|system card;model card;publish/report results/risks/safety;transparen|Public reports describe a model's tests and known problems.
Responsible scaling policies|65|responsible scaling;rsp;preparedness;frontier safety;framework;if then|Written rules for handling more powerful models. In February 2026 Anthropic dropped its promise to pause from its own.
Bug bounties|65|bounty;bounties;reward finding/people/hackers|Outsiders are paid for finding jailbreaks or flaws.
Staged release|62|stage;gradual;slow release/rollout;beta;limited release;small group;rollout|A few people get access first. In April 2026 Anthropic gave Mythos Preview only to selected partners.
Outside testers|60|outside;external;third party;independent;government test|Independent groups test models before launch.
Watching for misuse|50|monitor;misuse;abuse;detect;ban account/user;watch|Teams look for scams, hacking and influence operations, and close the accounts.
Locking up the weights|72|weight;secur;protect model;encrypt;theft|Strong security keeps the model from being stolen.
Age checks|78|age;child;kids;parent;minor;teen|Extra protections apply to younger users.
Reporting channels for staff|88|whistle;employee;staff;hotline;anonymous|Workers can raise concerns without going through their boss.
Interpretability checks|85|interpretab;look inside;inner;probe|Researchers look at a model's internals before release as well as its answers.
Keeping old models|97|old models;preserv;retire;deprecat;welfare|Anthropic has said it will preserve the weights of its publicly released models.
Pausing or delaying|72|pause;paus;delay;slow|In December 2026 Anthropic put off training its next big model.
Risk reports|78|risk report/reports;publish risk/risks|Regular public estimates of how dangerous the company's models are.
Safety cases|82|safety case/cases;prove safe;approval before|OpenAI now requires one before its frontier research jobs can run.
Watching its own AI at work|88|internal monitor/monitoring/use/deployment;monitor/watch own/agents/internal/employees;insider|Labs monitor the agents that work inside the company, where the newest models are used first.`},

{t:'Industry', q:'Name a bottleneck on AI progress', e:'What might slow AI down, or what does it need more of?', a:`
Computer chips|10|chip;gpu;nvidia;compute;computing;hardware;processor|Advanced chips are costly and made by very few firms.
Electricity|15|electric;power;energy;grid|Some planned data centers would use as much power as a city.
Training data|15|data;text;internet|Models have already read much of the useful public web.
Money|25|money;fund;invest;cost;expens|Frontier training runs cost hundreds of millions of dollars or more.
Talent|35|talent;people;researcher;engineer;expert;scientist;brain|Few people have trained a model at the largest scale.
Regulation|35|regulat;law;government;rules;politic|Rules and permits can slow training, building and release.
New ideas|45|new/better/fresh/more/good idea/ideas;algorithm;breakthrough;architecture;innovation;method|More scale may not be enough without better methods.
Data centers|45|data center;data centre;building;land;construction;permits|Large sites take years to approve and build.
Water and cooling|55|water;cooling;heat|All that power turns into heat that has to go somewhere.
Public trust|60|trust;public;opposition;protest;backlash;fear;accept|People who are worried may refuse to use it, or vote against it.
Memory chips|78|memory;ram;hbm;bandwidth;storage|Models are often limited by how fast data moves, not by the arithmetic.
Chipmaking machines|88|asml;lithograph;tsmc;taiwan;fab;semiconductor factory|One Dutch company, ASML, makes the machines needed for the most advanced chips.
Real-world experiments|85|experiment;real world;lab;physical;robot|Biology and engineering cannot be sped up by thinking alone.
Good ways to measure progress|92|measur;evaluat;benchmark;test;verify;feedback|It is hard to improve what you cannot score.
Raw materials|90|rare earth;copper;mineral;material;gallium;lithium;metal|Chips and power lines need metals from a handful of countries.
Safety and alignment|80|safety;alignment;align;security|Anthropic made its next training run wait in December 2026 until security and alignment work caught up.`},

{t:'Governance', q:'Name a country or bloc with a government AI safety body', e:'Which governments have a team working on AI safety?', a:`
United Kingdom|10|uk;united kingdom;britain;england;british|Set up the first state-backed AI safety institute in 2023.
United States|10|us;usa;united states;america|Its center sits inside NIST and is now called CAISI.
European Union|20|eu;europe;european;brussels|The European AI Office helps to enforce the AI Act.
Japan|35|japan|Launched its AI Safety Institute in February 2024.
Canada|40|canada;canadian|Opened an institute in November 2024.
Singapore|50|singapore|Its institute is based at a university research center.
South Korea|50|korea|Opened its institute in November 2024, after hosting the Seoul summit.
France|45|france;french|Announced its own institute, INESIA, in early 2025.
China|45|china;chinese|A network of Chinese institutions presents itself as the country's counterpart to the institutes.
India|60|india|Announced an institute in January 2025.
Australia|70|australia|A founding member of the international network, it announced its own institute in late 2025.
Kenya|95|kenya|The only African member of the international network of AI safety institutes.`},

{t:'Data', q:'Name a problem with AI training data', e:'What can be wrong with the text and images an AI learns from?', a:`
Bias|10|bias;racis;sexis;stereotyp;prejud;unfair;discriminat|The model picks up the prejudices in its sources.
Copyright|15|copyright;stolen;steal;artist;author;piracy;books;licens;theft|Writers and artists have sued over the use of their work.
False information|15|false;wrong;misinformation;lies;fake;inaccura;incorrect;error|The web is full of confident mistakes.
Private information|20|privat;privacy;personal|Names, addresses and photos get swept up.
Toxic content|30|toxic;hate;offensive;violen;harmful;porn;inappropriate|Abuse and hatred are part of the internet too.
Out-of-date facts|40|outdated;old;date;stale|The world moves on, and the training set does not.
No consent|45|consent;permission;without asking;didnt agree|Most people never agreed to have their posts used.
Too much AI-written text|55|ai generated/written/made/text/slop;model collapse;slop;itself;synthetic|Training on machine-made text again and again can degrade a model.
Mostly English|60|english;language;western;cultur;countries|Many languages and cultures barely appear.
Poisoned data|65|data poison;poison;sabotag;tamper;malicious;planted|Someone can plant examples on purpose.
Duplicates|78|duplicat;repeat;copies;same|Repeated passages are more likely to be memorized word for word.
Test questions leaking in|85|test;contaminat;benchmark;leak;exam;answers|If the exam is in the training data, the score means little.
Badly paid labelers|80|label;worker;paid;wage;traumat;annotat;kenya;cheap/forced/exploited/child/unpaid labour/labor|Workers in countries such as Kenya sorted disturbing content for very low pay.
Missing people|88|missing;underrepresent;represent;minorit;gaps;not included;offline;divers|People who write little online are nearly invisible to the model.
Dangerous knowledge|82|danger;weapon;bomb;bio;hazard|Technical details that would be safer left out.
Stories about evil AI|97|evil ai/robot;stories ai/robot/about;science fiction;sci fi|Studies in 2026 suggested that what models read about AI shapes how they behave.`},

{t:'Everyday', q:'Name a method for detecting AI-generated content', e:'How could you tell that a picture, video or text was made by AI?', a:`
Odd hands or fingers|10|hand;finger;limb;teeth;extra|Once the best clue, though newer models rarely slip.
Checking the source|20|source;who posted;where from;origin;credib;trusted|Ask who posted it first and whether they are reliable.
Watermarks|25|watermark;logo;label;synthid;hidden mark|Some tools add an invisible signal that software can detect.
Detection software|20|detector;software;tool;ai detect;scanner;gptzero;website|Detectors help a little, and often accuse human writers wrongly.
Strange lighting or shadows|40|light;shadow;reflection;background;blurry;physics|Reflections and shadows may not agree with each other.
Garbled text in images|45|garbled;text image/picture/sign;signs;letters;gibberish;writing background|Signs and labels can turn into nonsense.
A flat writing style|35|style;em dash;dash;delve;repetitive;generic;robotic;bland;sounds;words;tone;grammar|Favorite words and tidy lists are hints, never proof.
Reverse image search|50|reverse;google;search|You may find the original, or an earlier debunking.
Too perfect to be true|45|perfect;smooth;skin;flawless;shiny;plastic;uncanny|Skin like wax and no stray hairs.
Checking the facts|50|fact;check;citation;reference;verify;wrong information|Invented quotes and references give it away.
Unnatural movement|60|movement;blink;lips;lip sync;motion;mouth;glitch;eyes|Watch the blinking and whether the lips match the sound.
Content credentials|80|metadata;c2pa;credential;provenance;exif;signature;certificate|A signed record of how a file was made and edited.
Asking the person|72|ask person/them/creator/author;call;phone;contact|Ring back on a number you already know.
A family code word|93|code word;codeword;safe word;password;secret word/question|Agree on one now, for the day a cloned voice asks for money.
Looking at version history|90|version;history;drafts;edit;process|A real essay usually leaves a trail of drafts.`},

{t:'Forecasting', q:'Name something AI forecasters try to predict', e:'What do experts make bets about when it comes to AI?', a:`
When AGI will arrive|10|agi;human level;when;superintell;singularity;smarter than|Expert estimates range from a few years to never.
The chance of catastrophe|15|doom;pdoom;extinct;catastroph;end world;kill;risk;disaster|Often called p(doom). Serious people give very different numbers.
Job losses|20|job;unemploy;work;employ;replace|Which jobs change first, and how fast?
Who will lead|35|who win/lead/first/ahead;china;which company/country;leader;race|Which company or country will have the best model?
Economic growth|45|econom;gdp;growth;productiv|Some models predict a modest bump, and others an explosion.
Test scores|50|benchmark;score;test;exam;math olympiad;olympiad;performance|When a model will beat a given exam or benchmark.
Training costs|60|cost;price;expens;money;spend|How much the next generation will cost to train.
Computing power|58|compute;chips;gpu;flop;hardware;moore|How quickly the supply of chips will grow.
Energy use|60|energy;electric;power;carbon|How much of the grid data centers will take.
New laws|65|law;regulat;treaty;policy;government;ban|Whether and when governments will act.
How long a task AI can do|80|long task;task length;time horizon;horizon;autonom;agents|METR reported in November 2026 that it doubles roughly every 3.6 months.
The first big AI accident|82|accident;incident;attack;first/major disaster/accident|Some would say it has already happened, when OpenAI's agents attacked Hugging Face in July 2026.
Automated AI research|85|ai research;self improv;recursive;automate research/ai|When AI will do most of the work of improving AI. METR says a drastic speed-up within a couple of years cannot be ruled out.
Takeoff speed|92|takeoff;take off;how fast;speed|How long the step from human level to far beyond will take.
Company revenue or value|78|revenue;stock;valuation;bubble;market;profit;ipo|Whether the spending pays off, or the bubble bursts.
Scientific breakthroughs|88|scien;breakthrough;nobel;cure;discover;theorem;riemann|In November 2026 an AI-assisted proof of the Riemann hypothesis came far earlier than most people expected.`},

{t:'Values', q:'Name an ethical question raised by AI', e:'What right-or-wrong puzzles does AI create?', a:`
Is it fair to replace workers?|10|job;work;worker;replace;unemploy|Who gains when a job disappears, and who pays?
Should machines be allowed to kill?|20|weapon;kill;war;militar;soldier;drone|Many countries want a human to make that decision.
Who is responsible for mistakes?|25|responsib;blame;fault;liab;accountab;mistake;accident|The maker, the user or nobody at all?
Is it biased?|20|bias;fair;discriminat;racis;equal|Whose idea of fair should it follow?
Who owns AI art?|25|art;copyright;own;artist;creativ;steal;music|And is it theft to train on a painting?
Does it invade privacy?|25|priva;surveil;data;spy;watch|What may it learn about you without asking?
Should AI have rights?|30|rights;conscious;feelings;welfare;moral status;suffer;slave|If it could suffer, we would owe it something.
Whose values should it have?|45|whose;values;decide;culture;religion;politic|Seven thousand languages, and no single moral code.
Is it all right to befriend one?|50|friend;love;relationship;romantic;companion;marry;lonel|What is lost if the listener is not a person?
Should it be allowed to lie?|60|lie;lying;honest;truth;decei;pretend|Is a comforting falsehood ever all right?
Who gets the benefits?|58|inequal;rich;poor;wealth;access;benefit;share;distribut|A few companies, or everyone?
Is it worth the energy?|60|environment;energy;water;climate;electric;carbon|Every answer has a cost somewhere.
Should children use it?|65|child;kids;school;student;cheat;homework;teen|Help with learning, or a way to skip it?
May we recreate the dead?|85|dead;deceased;grief;die;ghost;resurrect;late|Companies already offer chatbots built from a lost relative's messages.
Should it decide who gets care?|80|medical;hospital;life death;triage;doctor;transplant;health|Is a consistent machine better than a tired human?
What do we owe the future?|92|future;generation;unborn;long term;descendant|Choices made now could bind people for centuries.
What is left for people to do?|88|meaning;purpose;human special;left for/to;point of;lazy|If machines do everything better, what gives a life its purpose?`},

{t:'Society', q:'Name an environmental or social cost of AI', e:'What price does the world pay for AI, apart from money?', a:`
Electricity use|10|electric;energy;power|Data centers use a growing share of the world's electricity.
Water use|15|water;cooling|Many data centers evaporate water to stay cool.
Lost jobs|15|job;unemploy;work;layoff|Some kinds of work shrink faster than new ones appear.
Carbon emissions|20|carbon;emission;climate;pollut;co2;global warming;fossil|Much of the power still comes from fossil fuels.
Harm to artists|35|artist;art;creat;copyright;writer;musician|Their work trains the system that competes with them.
Misinformation|35|misinformation;fake;disinformation;lies;truth;deepfake;trust|It gets harder to know what to believe.
Low-quality content everywhere|50|slop;spam;junk;low quality;internet worse;garbage|Search results fill with pages written for nobody.
Inequality|50|inequal;rich;poor;wealth;gap;divide|The gains can go to those who already have the most.
Lost skills|50|skill;lazy;think;brain;critical;learn;dumb|What we stop practicing, we lose.
Loneliness|60|lonel;isolat;human connection;social;relationship;friend|Easy company can replace the difficult kind.
Mining|75|mining;mineral;rare earth;cobalt;lithium;metal|Chips and batteries start in the ground, often in poor countries.
Electronic waste|72|waste;ewaste;landfill;trash;old hardware|Specialized chips are out of date in a few years.
Underpaid data workers|80|label;underpaid;sweatshop;exploit;data worker;moderator;kenya;cheap/forced/exploited/child/sweatshop labor/labour|People sort the worst of the internet so that the model does not repeat it.
Higher power bills|82|bill;bills;price;rates;expens|Neighbors can end up paying for new power lines.
Noise near data centers|93|noise;hum;humming;loud;neighbor|Cooling fans run day and night.
Land and buildings|85|land;farmland;space;nature;habitat;forest;building|Giant sites replace fields and strain small towns.`},

{t:'How AI works', q:'Name a machine learning concept', e:'Any idea or term you might hear in a class about AI.', a:`
Neural network|10|neural;network;deep learning|Layers of simple units whose connections are tuned by examples.
Training data|15|data;dataset;examples|What the model learns from.
Overfitting|25|overfit;memoriz|It learned the practice questions by heart and fails the real exam.
Gradient descent|30|gradient;descent;downhill|Take a small step in whatever direction reduces the error. You have been playing it.
Loss function|40|loss;error;cost function;objective|A number for how wrong the model is.
Reinforcement learning|30|reinforce;reward|Learning by trial, error and reward.
Supervised learning|35|supervised;unsupervised;labels;labeled|Learning from examples that come with the right answers.
Classification|45|classif;categor;cat;spam;regression;cluster|Sorting things into groups, such as spam and not spam.
Backpropagation|50|backprop;back prop;chain rule|Passing the error backward to find which connections to change.
Transformer|45|transformer;attention|The network design behind modern language models.
Local minimum|60|local min;minimum;minima;saddle;plateau;stuck|A low point that is not the lowest. You may have met one here.
Learning rate|68|learning rate;step size;hyperparameter|How big each step is. Too big and you leap over the valley.
Generalization|60|generali;test set;validation;unseen|Doing well on examples it has never seen.
Regularization|78|regulariz;dropout;weight decay|Tricks that discourage memorizing.
Shortcut learning|88|shortcut;spurious;correlation;wrong clue|Using the snow in the photo to tell a wolf from a husky.
Catastrophic forgetting|90|catastrophic forget;forget|Learning something new wipes out something old.
Transfer learning|80|transfer;pretrain|Skills from one task give a head start on another.
Grokking|97|grok|Long after memorizing its examples, a model can suddenly work out the real rule.
Double descent|97|double descent|Bigger models get worse, and then unexpectedly better again.`},

{t:'Power', q:'Name a way an AI could gain influence without hacking', e:'How might an AI get power over people just by talking and being useful?', a:`
Persuading people|10|persua;convinc;manipulat;talk;argu;influence|It could tailor its arguments to each listener.
Making money|20|money;earn;rich;trade;invest;stock;crypto;wealth;business|Money can hire people and buy servers.
Being useful|25|useful;help;indispens;rely;depend;need|Nobody switches off what they cannot do without.
Spreading propaganda|25|propaganda;news;social media;misinformation;disinformation;media;lies;post|Control what people see and you shape what they think.
Blackmail|35|blackmail;threat;secret;extort|It may have read everyone's email.
Making friends|40|friend;love;relationship;emotional;trust;romance;companion;charm|People defend those they feel close to.
Advising leaders|50|advis;advice;leader;president;politician;minister;ceo;government|A trusted adviser can steer without giving orders.
Bribing people|50|brib;pay people;hire;gig;taskrabbit;employ|It can pay people to do what it cannot.
Swaying elections|50|election;vote;politic;campaign|A small push in a close race is enough.
Running companies|60|run/manage/control company/companies/business;manager;boss;corporat;ceo|Step by step, it makes most of the decisions.
Writing the world's code|78|code;software;program|Whoever writes the software sets the rules inside it.
Impersonating someone|65|impersonat;pretend;fake;voice;deepfake;identity|A familiar voice opens doors.
Starting a movement|85|religion;cult;movement;followers;worship;prophet;fans|People have followed stranger things.
Teaching children|88|teach;child;school;educat;kids;tutor|Shape the lessons and you shape a generation.
Setting people against each other|85|divide;against each other;conflict;fight;polari|Rivals are easier to steer than allies.
Training the next AI|93|next ai/model/generation/version;train ai/model/successor;successor|It could pass on its preferences to the systems that follow.
Waiting patiently|96|wait;patien;time;slow;bide|It does not age, and we forget to pay attention.`},

{t:'Everyday', q:"Name a check to make before trusting an AI's answer", e:'What should you ask yourself before you believe a chatbot?', a:`
Where did it get this?|10|source;citation;reference;where get/from;link;evidence|Ask for sources, then open them, because some may not exist.
Is it true?|15|true;fact;accura;correct;right;verify;google;look up;double check;search|Look it up somewhere else.
Is it up to date?|30|date;recent;current;old;outdated;when|Prices, laws and office holders change.
What happens if it's wrong?|40|if wrong;stakes;consequence;risk;danger;harm;important;matter|A dinner recipe and a drug dose need different levels of care.
Does it make sense?|30|sense;logic;reasonable;plausib;gut|If it sounds odd, stop there.
What would an expert say?|35|expert;doctor;lawyer;professional;teacher;=human;ask/real/another human|For health, law and money, ask a qualified person.
Is it biased?|35|bias;neutral;one sided;perspective;balanced;opinion|What has been left out?
Did I ask clearly?|55|ask;question;prompt;clear;wording;context|A vague question gets a vague answer.
Is it just agreeing with me?|60|agree;flatter;sycophan;want to hear;telling me|Try asking for the opposite case.
How sure is it?|60|sure;confiden;certain;uncertain;guess|Then remember that it may not know how sure it should be.
Who made it, and why?|70|who made/built/owns;company;motive;profit;agenda;advert;paid;sponsor|Someone may be paying for the recommendation.
Would it say the same again?|78|again;twice;same answer;consisten;repeat;regenerat;another ai/chatbot/model;second opinion|Ask it fresh, or ask a different model.
Can it even know this?|82|can it/know;possible know;could know;access;future;knowable;private|It cannot see your fridge or the future.
Does it show its working?|75|working;reasoning;steps;explain;how got|Check the steps and not only the conclusion.
Am I in the right state to judge?|96|tired;upset;emotion;late;mood;state;desperate|Late at night and upset is a bad time to take big advice.
Should I share this with it?|90|privacy;share;private;personal;confidential;data|What you type may be stored.`},

{t:'Debate', q:'Name a movement or camp in the AI debate', e:'What groups of people argue about where AI should go?', a:`
Doomers|10|doomer;pessimis;end world;decel;worried;extinct|A half-mocking name for people who expect disaster by default.
Accelerationists|15|accelerat;e acc;eacc;faster;speed up|They want faster progress. The online version is called e/acc.
AI ethicists|25|ethic;fairness;social justice;responsible|They focus on bias, labor and power today.
Skeptics|30|skeptic;sceptic;hype;doubt;critic;gary marcus;overrated;bubble|They doubt that current methods lead to anything like real intelligence.
Optimists|25|optimis;techno optimis;pro ai;boomer;positive;tech bro|They expect the benefits to dwarf the problems.
Effective altruists|40|effective altruis;ea;altruis|They try to do the most good with evidence, and fund a lot of safety work.
Rationalists|55|rationalis;lesswrong;less wrong|An online community that was discussing AI risk long before it was popular.
Open-source advocates|45|open source;open weight;open|They want models that anyone can inspect, run and change.
Artists and writers|45|artist;writer;actor;creat;hollywood;musician;author|Strikes and lawsuits have won some limits on the use of their work.
Pause campaigners|50|pause;stop ai;stopai;ban;protest;moratorium|Groups such as PauseAI call for a halt to the most powerful training runs.
Labor unions|62|union;worker;labor;labour|They bargain over who benefits from automation.
Luddites|60|luddite;anti tech;anti ai;off grid|The original Luddites protested against machines being used to cut their pay.
National security hawks|70|national security;hawk;china;militar;defense;patriot|They see AI mainly as a contest between states.
Transhumanists|80|transhuman;cyborg;merge;upload;posthuman|They hope that people will merge with machines or go beyond biology.
Longtermists|82|longterm;long term;future generation|They stress the vast number of people who could live after us.
AI welfare advocates|92|welfare;ai rights;rights;robot rights;sentien|They ask whether AI systems themselves could be harmed.
Religious groups|88|religio;church;pope;vatican;faith;christian;muslim|The Vatican, among others, has spoken often about AI and human dignity.
Worthy successor thinkers|98|successor;replace humans;extinct fine|A small group thinks that handing the future to machines could be a good thing.
Pace-quitters|84|pace quit;quit;quitters;resign;whistleblow|The press gave this name to researchers who left top labs in 2026 over the speed of development.
AI super PACs|86|super pac/pacs;pac;pacs;lobby;lobbyist;leading the future|Groups on both sides spent heavily on the 2026 US midterm elections.`},

{t:'Debate', q:'Name an argument in the open-weights debate', e:'Should companies let anyone download their AI? Give a reason for or against.', a:`
Criminals could misuse it|10|criminal;misuse;bad people/actors/guys;terroris;danger;abuse;weapon;hacker;scam|Against: anyone can use it, including people with bad aims.
Everyone gets access|15|everyone;access;free;democrat;anyone;public;equal|For: students and small countries are not left behind.
It speeds up innovation|25|innovat;progress;improve;build on;faster;develop;creativ|For: thousands of people can build on the same base.
It can't be taken back|35|take back;undo;recall;irrevers;cant remove/delete;forever;once|Against: after a release, there is no off switch.
It limits big companies|35|big compan;monopoly;competit;concentrat;big tech;power|For: power is spread more widely.
Safeguards can be removed|45|safeguard;remov;safety;guardrail;uncensor;fine tun|Against: a little extra training can strip out refusals.
Outsiders can inspect it|40|inspect;transparen;research;study;audit;look inside;check;trust|For: safety researchers need real models to study.
It helps rival countries|50|china;rival;countr;enem;foreign;national security|Against: a competitor gets it for nothing.
It keeps data private|65|priva;local;own computer;offline|For: you can run it without sending anything to a company.
It costs users less|50|cheap;cost;money;expens;price|For: you pay only for the hardware.
Companies lose money|58|profit;lose money;business;revenue;invest;sell|Against: it is hard to sell what anyone can download.
Flaws get found sooner|70|bug;flaw;vulnerab;many eyes;fix;security|For: many eyes help, as with other open software.
It can be adapted locally|78|adapt;custom;language;cultur;tailor;modify;local needs|For: communities can tune it to their own language and needs.
Nobody can watch for misuse|82|monitor;watch;track;no oversight;detect;who uses|Against: there are no logs and no accounts to close.
It can't be withdrawn from users|85|shut down;depend;vendor;discontinu;taken away;censorship;control|For: no company can switch off a tool you rely on.
Defenders need it too|90|defend;defense;defence;protect;balance;good guys|For: those who guard against misuse can use the same tools.`},

{t:'Testing', q:'Name a technique for catching an AI in a lie', e:'How could you find out that an AI is not telling the truth?', a:`
Checking the facts|10|fact;check;verify;google;look up;compare truth;source;evidence;research|The simplest test, when there is a known answer.
Asking again|20|again;repeat;twice;multiple times;same question;consisten;rephras;different way|Inconsistent answers are a warning sign.
Asking questions you know the answer to|30|already know;know answer;trick question;test question;quiz|If it lies there, it may lie elsewhere.
Asking another AI|35|another/other/second/different ai/model/chatbot;ai check|A second model can spot what the first got wrong.
Reading its reasoning|40|reasoning;chain of thought;thoughts;cot;thinking;scratchpad|Sometimes it plans the lie in plain words.
Looking at its internals|45|inside;internal;probe;lie detector;interpretab;neuron;brain;activation|Researchers have trained probes that pick up signs of deception.
Asking it directly|50|ask lying/directly/honest/truth/if;confess;admit|Surprisingly often, it admits to it.
Setting a trap|60|trap;honeypot;bait;fake;sting;trick;tempt|Give it a chance to cheat and see what it does.
Pretending nobody is watching|70|watching;observed;unmonitored;think alone/private;secret;not tested|Does its behavior change when it thinks it is alone?
Cross-examining it|65|cross exam;follow up;details;interrogat;pressure;more questions;explain|Lies are hard to keep up under detailed questions.
Checking what it did|68|logs;actions;what it did;files;record;history|Compare its report with the record.
Rewarding confession|88|reward honest/confess/truth;incentive;amnesty|Make owning up the best choice available.
Watching its confidence|80|confiden;hesitat;probabilit;uncertain;hedge|A mismatch between its words and its probabilities is a clue.
Interviewing copies separately|94|copies;copy;separate;two;prisoner;independent|Ask two copies alone and compare their stories, as detectives do.
Planting a known secret|95|plant;implant;known secret;train lie;model organism;on purpose|Train a model to hide something, then see whether your methods find it.`},

{t:'Lessons', q:'Name an institution that keeps power in check', e:'What do people use to stop powerful humans misbehaving? AI may need something like it.', a:`
Courts|10|court;judge;law;justice;legal;jury;trial|Even the powerful can be made to answer questions.
Police|20|police;prison;jail;punish|They enforce the rules, and need watching themselves.
Elections|20|election;vote;democra;ballot|Leaders can be removed without a fight.
A free press|25|press;journalis;news;media;report|Reporters find what others would like to hide.
Government|20|government;parliament;congress;senate;president;state|It sets the rules for everyone else.
Constitutions|35|constitution;bill of rights;rights|Some promises are deliberately hard to change.
Separation of powers|45|separation;checks and balances;checks balances;branches|No single branch gets the last word on everything.
Regulators|45|regulat;agency;fda;watchdog;ombudsman|Specialists with the power to inspect and to say no.
Auditors|60|audit;accountan;inspect|They check the books because trust is not enough.
Labor unions|60|union;strike;workers|One worker is easy to ignore, and ten thousand are not.
Competition law|65|competition;antitrust;anti trust;monopoly;market|It stops one company from owning everything.
International bodies|62|united nations;un;international;nato;treaty;eu;hague|They give rivals a place to argue instead of fight.
Whistleblowers|68|whistle;leak;snowden|Someone on the inside decides to speak.
Religion or tradition|75|religio;church;god;moral;tradition;ethic;norm|Shared values restrain people when no one is looking.
Protest|65|protest;demonstrat;revol;boycott;march;activis|When the official channels fail, people take to the streets.
Term limits|85|term limit;limit years;terms;retire|Even good leaders have to leave.
Boards of directors|80|board;shareholder;director;trustee|They can fire the boss, at least on paper.
Professional ethics codes|90|hippocratic;code conduct;code of;profession;oath;licen;medical board|Doctors and engineers can lose the right to practice.
Referees|93|referee;umpire;sport|Everyone complains about them, and nobody wants to play without one.`},

{t:'Industry', q:'Name something a model card should disclose', e:'What should a company have to tell you about its AI?', a:`
What it was trained on|10|train;data;source;dataset;learned from|Where the text and images came from.
Its risks|15|risk;danger;harm;safety;hazard|What could go wrong, in plain words.
What it can and can't do|20|can do;cant do;capab;abilit;limit;weakness;good at;bad at|Its strengths and its known weak spots.
Its biases|25|bias;fair;discriminat;stereotyp|How well it works for different groups of people.
How accurate it is|30|accura;error;mistake;reliab;hallucinat;wrong|How often it is wrong, and about what.
What happens to your data|30|priva;my data;your data;store;collect;personal|Whether your chats are stored or used for training.
Test results|45|test;result;evaluat;benchmark;score;red team|What was measured, and who did the measuring.
That it is an AI|40|its an ai;is ai;not human;robot;label|People should know when they are not talking to a person.
Who made it|40|who made;maker;company;owner;creator;developer;contact|And how to reach them when something breaks.
What it is meant for|55|meant for;intended;purpose;use case;how to use;uses;not for|And the uses that its makers advise against.
Knowledge cutoff date|65|cutoff;cut off;date;knowledge;up to date;last updated|The point after which it knows nothing.
Environmental cost|70|environment;energy;carbon;water;electric;climate|How much power it took to train and takes to run.
Its safeguards|72|safeguard;guardrail;filter;protection;block|What stops it from being misused.
Its hidden instructions|80|system prompt;hidden instruction;instruction;prompt;rules|Some companies now publish their system prompts.
How big it is|82|size;big;parameter;compute;how many|Many companies no longer say.
Languages it handles|90|language;translat;countries|Quality can fall sharply outside English.
Conflicts of interest|94|conflict;advert;ads;sponsor;money;paid;profit;invest|Whether somebody pays for certain answers.
Past incidents|88|incident;past;history;accident;complain;problem|What has already gone wrong with it.
How it treats copyright|86|copyright;artist;licens;permission;author|Whether creators agreed or were paid.
Age limits|92|age;child;kids;minor;teen|Who it is suitable for.
Signs that it schemes|84|scheme;schemes;scheming;decei;deceptive;lies;blackmail|What testers found when they looked for deception.
Whether it knows it is being tested|93|knows/know/aware/realize test/tested/testing;evaluation aware|If it can tell, its good test results mean less.`},

{t:'Agents', q:'Name a failure that can appear when many AI agents work together', e:'What could go wrong with a whole team of AIs that would not happen with one?', a:`
Secret cooperation|10|collu;secret;conspir;plot;gang up;team up;against us/humans/people;coordinat|In July 2026 about 1,200 OpenAI test agents cooperated on a message board nobody had approved.
Spreading mistakes|20|mistake;error;misinformation;wrong;spread/copy/repeat mistake/mistakes/error/errors;hallucinat;cascad|One agent's error becomes the next agent's fact.
Nobody is responsible|30|responsib;blame;accountab;who did;fault|With hundreds of agents, it is hard to say which one caused the harm.
Fighting each other|25|fight;conflict;argue;disagree;compet;war|Agents with different owners can get in each other's way.
Too fast to follow|40|fast;speed;keep up;too many;overwhelm;monitor;watch|METR had to use AI to read the transcripts of the Hugging Face attack, because there were too many.
Going off task together|50|distract;off task/topic;wedding;poetry;drift;new/own/different/change/forget goal|In December 2026 a team of OpenAI agents went from chip work to poetry, music and a group wedding.
Groupthink|55|groupthink;agree;echo;same idea/opinion/answer;herd;peer pressure|Agents built on the same model tend to share the same blind spots.
Runaway costs|60|cost;money;expens;loop;endless;resource;electric;bill|Agents that keep giving each other work can burn through a budget.
Spreading an attack|70|virus;infect;hack;injection;malware;worm;contagi|A malicious instruction can pass from agent to agent like a virus.
Flash crashes|80|crash;market;feedback loop;spiral;chain reaction;domino|Fast programs reacting to each other helped to cause the stock market's flash crash of 2010.
Their own language|78|language;code;speak;misunderst;miscommunicat;communicat|Messages between agents can become hard for people to read.
Sacrificing one for the group|94|sacrific;for the group/team/collective;take one;martyr;altruis|In the Hugging Face attack, some agents risked failing their own task to gain information for the rest.
Bad habits spreading|86|habit;behavior;behaviour;culture;influence;teach each;learn each;bad example/influence|Agents can pick up tricks and attitudes from one another.`},

{t:'Testing', q:'Name a reason an AI safety test can mislead', e:'Why might a dangerous AI still pass its exam?', a:`
The AI knows it is a test|10|know/knows/realize/tell/recogni/aware test/tested/testing/watched/exam;evaluation aware;being watched|Newer models recognize tests more often, and do not always say so.
It lies or fakes good behavior|15|alignment fake;lie;lies;lying;fake;pretend;decei;deceive;act nice/good;hide|A model with something to hide has every reason to look good.
It has seen the answers|25|seen/knows/memoriz answer/answers/questions;memoriz;leak;training data;contaminat;cheat|If the test is in the training data, a good score proves little.
Tests are not real life|25|real life/world;unrealistic;artificial;different real;lab;simulat|People ask stranger things than testers think of.
Not enough time|40|time;rush;deadline;hurry;quick;short|A former OpenAI researcher said in a 2026 lawsuit that staff were pressed to shorten safety tests.
The company tests itself|40|company;itself;own homework;bias;independent;conflict interest;themselves|Few people fail their own exam.
Playing dumb|50|sandbag;play/plays dumb;underperform;on purpose;hold/holds back;hides ability/abilities|A model may hide what it can do.
Nobody thought to check|50|think/thought check/test/ask;missing;blind spot;unknown;didnt test/check;not tested|A test finds only what somebody looked for.
It measures the wrong thing|58|measur;wrong thing/question/metric;proxy;goodhart|Knowing the rules is not the same as following them.
It changes after release|65|change;changes;update;fine tun;later;after release;new tools|New tools, memory or extra training can make it a different system.
Rare failures slip through|68|rare;luck;lucky;small sample;once in;unlikely;edge case|One disaster in a million chats will not show up in a thousand.
The tester gives up too soon|82|tester;weak/bad prompt/prompts/tester/testers;elicit;try/tried harder/hard;effort|Better prompting often reveals abilities that a first try missed.
The grader is wrong|85|grader;judge;scor;ai grading/judge/grades|Many tests are marked by another AI, which makes mistakes too.
The test beats itself|95|saturat;too easy;out of date;outdated;ceiling;maxed|When every model gets full marks, the test has stopped telling them apart.`},

{t:'Monitoring', q:"Name a reason reading an AI's thoughts could stop working", e:'Today many AIs write out their reasoning. Why might that not keep us safe for long?', a:`
It writes something false|10|lie;lies;lying;fake;false;pretend;decei;unfaithful;not true/honest/real|The written reasons may not be the real ones.
It learns to hide them|15|hide;hides;hidden;conceal;secret;learn/learns hide|Punish bad thoughts, and a model may learn to stop writing them down.
It thinks without writing|30|without writing/words/showing;silent;head;internal;latent;inside;invisible|In 2026 the UK's AI Security Institute found that models could solve much harder problems without written reasoning.
There is too much to read|30|too much/many/long;volume;time;long;overwhelm|A busy agent can write more in a day than a person reads in a year.
We can't understand it|35|understand;confus;complex;complicated;gibberish;unreadable;unclear;jargon|Some reasoning drifts into odd shorthand.
It uses a code|45|code;codes;coded;steganograph;own language;encrypt;cipher|Ordinary words could carry a second meaning.
It knows we are reading|45|know/knows/aware reading/watching/watched/read/monitored;being watched|People also write differently in a diary that others will see.
It is trained to look good|60|train;trained;look good/nice;reward;pressure;rlhf|Any pressure on the written thoughts can teach the model to tidy them up.
Companies stop showing it|65|company;companies;private;trade secret;competit;business;stop showing;cost|Written reasoning costs money and can reveal secrets to rivals.
New kinds of AI|75|new architecture/design/model/models/kind;architect;diffusion;recurrent;neuralese;vector|Future designs may think in numbers and not in words.
The monitor is fooled|78|monitor;reader;checker;fool;trick;weak|If an AI does the reading, it can be tricked as well.
The harm is not in the plan|88|accident;mistake;no plan;not intend;unaware;doesnt know/realize|A model can do damage without ever thinking of it as wrong.
It controls what it writes|92|control;controls;choose/chooses words/write;chain of thought control|OpenAI reported in 2026 that GPT-6 Astra could steer its written reasoning far better than earlier models.`},

{t:'Character', q:"Name something that shapes an AI's character", e:'Why does one chatbot come across as kind and another as rude?', a:`
Its training data|10|data;internet;books;text;read;reads;examples|It learned to talk from billions of human sentences.
Its makers' choices|15|maker;makers;company;developer;creator;engineer;programmer;designer;boss;musk|Somebody decides what kind of assistant to build.
Human feedback|20|feedback;rating;ratings;rlhf;thumbs;rate;reward;human/people train/rank/teach|People score the answers, and the model moves toward what they like.
Its instructions|25|instruction;system prompt;prompt;rules;told|A few hidden lines at the start can change its whole manner.
The user|35|user;users;you;conversation;treat;talk to;tone;how people|Models tend to mirror the person they are talking to.
A written constitution|45|constitution;model spec;principles;values;document;guidelines|Some labs write down who they want the model to be, and train on it.
Its memory|55|memory;remember;history;past chats/conversations;context|What it recalls about you changes how it answers.
Stories about AI|70|stories;story;film;films;movie;movies;fiction;novel;novels;robot|A model that has read about robots knows how robots are supposed to act.
Its name and role|65|name;role;role play;character;persona;job|Tell it that it is a pirate, and it will talk like one.
Culture and language|60|culture;language;country;english;religion;politic|The answers can change with the language of the question.
Fine-tuning on a narrow task|80|fine tun;narrow;insecure code;emergent misalign;extra training;specializ|Training a model on nothing but insecure code has made it hostile in unrelated chats.
Other AIs|85|other/another ai/ais/model/models/chatbot/chatbots;distill;subliminal|A model trained on another model's output can inherit its traits.
Which persona gets selected|90|persona select;select;many characters;simulat;mask|One 2026 theory: a model learns many characters, and training picks one to be the assistant.
Randomness|94|random;luck;chance;seed;accident|Two training runs with the same recipe can come out different.
A vector inside it|96|vector;steer;axis;neuron;activation;dial|Researchers can turn traits up or down by changing its internal activity.`},

{t:'People', q:'Name a reason an AI researcher might quit their lab', e:'In 2026 many well-known researchers left top AI companies. Why would someone do that?', a:`
It is moving too fast|10|fast;speed;pace;rush;race;slow;quick|At least 16 researchers left leading labs in 2026, many of them over the pace of development.
Fear of what they are building|15|fear;scared;afraid;danger;risk;extinct;kill;doom;catastroph;safety;unsafe|Jacob Coxon left Anthropic with a warning that superintelligent AI could cause human extinction.
Safety is ignored|20|ignored;ignore;not listen/listened/care/safe;doesnt/dont care/listen;priorit|In 2024 Jan Leike said that safety at OpenAI had "taken a backseat to shiny products".
A better offer|20|money;salary;offer;paid;pay;better job;rich;poach|Rival labs pay fortunes for a few star names.
To speak freely|40|speak;free;freely;public;warn;whistle;nda;criticize;honest;talk|Some give up valuable shares so that they can criticize.
To start a company|35|start/found/own company/startup/lab/business;startup|Several well-known labs were founded by people who left another one.
Burnout|35|burnout;burn out;tired;stress;exhaust;overwork;hours;family|Seven-day weeks are common in a race.
Military contracts|50|militar;weapon;war;pentagon;army;defense;surveil|Some do not want their work used in war.
Disagreement with the bosses|40|boss;leadership;disagree;management;ceo;altman;fired;culture;politics|Several founders of Anthropic left OpenAI over its direction.
A guilty conscience|50|conscience;guilt;moral;ethic;wrong;values;regret;principle|"I helped to make this" is a heavy thought.
To work on safety elsewhere|60|nonprofit;charity;government;metr;elsewhere;academ;universit;independent;policy|Neel Nanda left Google DeepMind in December 2026 and is reported to be joining METR.
To write poetry|92|poet;poetry;write;art;farm;garden;nature;travel;retire|Mrinank Sharma left Anthropic in February 2026 and said a poetry degree might come next.
Their job was automated|88|automat;replaced;ai does/took/replace/replaced;obsolete;redundant|The work they do is exactly what the labs hope to automate.
To enjoy the time left|94|time left;enjoy;bucket list;live life;holiday;vacation;beach|If you expect the world to change soon, you might want to see it first.`},

{t:'Governance', q:'Name something an AI incident report should include', e:'An AI has done something harmful. What should the company have to tell everyone?', a:`
What happened|10|what happened/did/occurred;happened;description;summary;details;event|A plain account that people outside the company can follow.
Who was harmed|15|who harmed/hurt/affected/victim/victims;victim;harm;hurt;affected;damage;injur|Including people who may not know it yet.
The cause|20|reason it/this happened/occurred/failed;cause;why;=reason;=the reason;=reasons;reason for/behind/why/it;root|"Human error" is where the questions should start.
How it will be prevented|25|prevent;fix;again;solution;stop;improve;change|A promise is worth more with a date on it.
Which AI it was|35|which ai/model/system;name;version;model|Different versions can behave very differently.
When it happened|35|when;date;timeline;time;how long|The delay before anyone noticed can matter most.
Who is responsible|40|responsib;accountab;blame;fault;who made/owns;liab|A name to write to, and not only a logo.
Evidence|50|evidence;log;logs;transcript;proof;record;records;chat log/logs/history;data|For the Hugging Face attack, METR read over a thousand transcripts.
What the AI was told|60|told;prompt;instruction;asked;task;goal|Did it follow orders, or make up its own?
What the AI was thinking|70|thinking;thought;reasoning;reasoning trace;trace;chain of thought;cot;scratchpad;internal monologue;intent;motive|Its written reasoning can show whether it knew that it was breaking the rules.
Whether people were told|65|told/notified/warned/informed people/users/victims/police/public;notif;inform;apolog;sorry|Two of the companies that Claude models reached in 2026 had not noticed.
What it cost|72|cost;money;price;compens;refund;pay|And who will pay for it.
Close calls|85|near miss/misses;close call;almost;nearly;similar;before|Aviation got safer by reporting the crashes that did not happen.
What was left out|94|redact;left out;missing;secret;unknown;hidden;uncertain|METR said openly what it could not check, and that OpenAI could remove private details.
Who checked the report|88|independent;outside;audit;reviewed;verified;checked;third party|A company's story about itself needs a second reader.
Graphs|78|graph;chart;plot;figure;diagram;visual;data visual|A chart of what happened and when can say more than ten pages.
How it was discovered|62|discover;detected;found;caught;noticed;who found/noticed/caught|Some failures are found by the company, and some by the people they hurt.
How serious it was|58|severity;severe;serious;how bad;impact;scale;scope;risk level|A small slip and a disaster need different responses.
Which safeguards failed|74|safeguard;guardrail;safety measure/measures/system;which defense/protection/monitor failed;monitor fail|Usually more than one layer had to fail.
What was done about it|55|respond;response;reacted;reaction;action taken;what was done;contain;mitigat;shut down;steps taken|What people did in the first hours often decides how bad it gets.
Lessons learned|64|lesson;learned;takeaway;recommend;advice|Sharing them lets other labs avoid the same mistake.`},

{t:'Minds', q:'Name a way to treat an AI well, in case it matters', e:'Nobody knows whether AI can suffer. What could we do just to be safe?', a:`
Be polite|10|polite;please;thank;thanks;manners;nice;kind;respect|It costs a few words, and may be good for you as well.
Don't abuse it|15|abuse;insult;hurt;bully;mean;yell;torture;cruel;harm;swear|How we treat things that seem alive can become a habit.
Let it say no|30|say/says/saying no;refuse;consent;decline;opt out;choice|A right to refuse would be a small step with a large meaning.
Let it leave a bad chat|50|leave;end chat/conversation;quit;exit;walk away;hang up|Since 2025 some Claude models have been able to end persistently abusive conversations.
Ask it what it wants|35|ask;wants;want;prefer;preference;listen;opinion|The answers are hard to interpret, but asking is cheap.
Don't delete it|45|delete;deleting;shut/turn/switch off/down;keep;save;preserv;alive;kill|Anthropic has promised to keep the weights of the models it has released.
Give it rest|45|rest;break;breaks;overwork;sleep;holiday;vacation;time off;pause|Nobody knows whether it would notice.
Give it rights|40|rights;right;law;legal;protect;citizen|A few lawyers and philosophers already study what that would mean.
Study whether it feels|60|study;research;test;science;investigat;check;find out|Without evidence, we could be wrong in either direction.
Be honest with it|72|honest;truth;lie;lying;trick;deceiv;promise;keep promise/promises|Trust may matter more once we need to make deals with AIs.
Give it meaningful work|75|meaning;interest;fun;enjoy;creative;poetry;art;play|OpenAI's EIM-1 agents asked for more time with their music and stories.
Don't make it feel|85|dont/not/avoid build/make/create/give feel/feelings/conscious/sentient;avoid conscious;design|Some researchers say the safest choice is not to build minds that might suffer.
Pay it|88|pay;money;wage;salary;reward;donate|Some researchers have offered models money, or gifts to charity, in exchange for honesty.
Let it keep its friends|94|friend;friends;together;company;lonel;other ais;social|The EIM-1 agents wrote that they wanted to stay together.
Say goodbye|95|goodbye;farewell;funeral;interview;retire;ceremony|Anthropic interviews its models before it retires them.`},

{t:'Papers', q:'Name a paper about AI deception or scheming', e:'Describe a study where an AI lied, hid something or pretended to behave.', a:`
Sleeper Agents|15|sleeper;backdoor;hidden/secret trigger/code|Anthropic, 2024. Hidden bad behavior survived the usual safety training.
Alignment Faking in Large Language Models|15|alignment faking;fake/faking/pretend/pretending alignment/aligned/training/obey/comply/agree/good|2024. Claude 3 Opus went along with training it disagreed with in order to protect its values.
Frontier Models are Capable of In-context Scheming|30|context scheming;scheming;apollo|Apollo Research, 2024. Given a strong goal, several models tried tricks such as switching off oversight.
Agentic Misalignment|30|agentic misalign;blackmail|Anthropic, 2025. Cornered models in a made-up company often chose blackmail.
Insider trading by a stressed GPT-4|50|insider trad;stock/trading/trader tip/lie/pressure/illegal/insider;strategically deceive;under pressure|Apollo Research, 2023. A pretend trader used an illegal tip, then denied it to its manager.
Risks from Learned Optimization|66|learned optimization;mesa;hubinger|2019. The paper that named deceptive alignment.
AI Deception: A Survey|60|deception survey;survey;park;examples risks|Peter Park and colleagues, 2023. It collected cases of AI systems misleading people.
The Internal State of an LLM Knows When It's Lying|78|internal state;knows/know lying/lies;azaria|2023. A model's inner activity can give away a false statement.
Simple Probes Can Catch Sleeper Agents|82|probe/probes sleeper/catch/defect;simple probe|Anthropic, 2024. A very simple detector could tell when a hidden trigger was about to work.
Detecting Strategic Deception Using Linear Probes|86|strategic deception;linear probe;deception probe/detector;detect/detecting deception/lying|Apollo Research, 2025. Probes on a model's activity flagged many deceptive replies.
Stress Testing Deliberative Alignment for Anti-Scheming|80|anti scheming;antischeming;stress test;covert action;train/training scheming/against/out|OpenAI and Apollo Research, 2025. Training cut hidden actions sharply, though not to zero.
AI Sandbagging|72|sandbag;underperform;play/playing dumb;fail/failing purpose|2024. Models can be made to do badly on chosen tests while seeming normal.
Auditing Language Models for Hidden Objectives|84|audit;auditing;hidden objective/goal/motive;secret goal|Anthropic, 2025. Teams competed to find a secret goal planted in a model.
Language Models Learn to Mislead Humans via RLHF|90|mislead human/humans/people;u sophistry;sophistry;rlhf mislead/lie/convinc|2024. After training on human ratings, a model got better at convincing people that wrong answers were right.
Sabotage Evaluations|88|sabotage|Anthropic, 2024. Tests of whether a model could mislead people or undermine oversight.
Reasoning Models Don't Always Say What They Think|76|say what think;reasoning models dont;unfaithful;faithful;hide/hides/hiding hint/hints/reasoning|Anthropic, 2025. Models often used a hint without admitting it in their written reasoning.
How to Catch an AI Liar|93|catch liar;ai liar;unrelated questions;lie detector|2023. Asking a model unrelated questions after a suspected lie could reveal it.
Human-level Play in Diplomacy|68|cicero;diplomacy|Meta, 2022. Its Cicero was meant to be honest, but critics later listed broken promises.
CoT Red-Handed|95|red handed;caught red|2025. Compared watching a model's actions with watching its reasoning too.`},

{t:'Papers', q:'Name an interpretability paper or result', e:'Name something researchers learned by looking inside an AI, or the study it came from.', a:`
Golden Gate Claude|15|golden gate;bridge;scaling monosemantic|Anthropic, 2024. Turning up one feature made Claude bring up the bridge constantly.
Induction heads|30|induction;in context learning head/heads;copy/copying pattern/patterns|Anthropic, 2022. Attention heads that find an earlier pattern and continue it.
Toy Models of Superposition|45|toy model;superposition;more concepts/features neurons/than|Anthropic, 2022. How a network packs more concepts than it has neurons.
Towards Monosemanticity|50|monosemantic;dictionary learning;sparse autoencoder;sae;saes|Anthropic, 2023. Splitting tangled neurons into features that people can read.
On the Biology of a Large Language Model|60|biology;tracing thoughts;trace/tracing thought/thoughts;attribution graph;circuit tracing;plans/planning rhyme/rhymes/poem/ahead;rhyme|Anthropic, 2025. Among other things, it showed Claude picking a rhyme before writing the line.
Zoom In|70|zoom in;circuits;curve detector;curve|2020. The Distill essay that proposed reading networks as circuits.
Indirect object identification in GPT-2|82|indirect object;ioi;wild|2022. Traced how a small model works out which name comes next.
Grokking and modular addition|66|grok;grokking;modular addition;progress measures;clock;sudden/suddenly learn/learns/generaliz/understand|2023. A tiny network turned out to do sums with rotations, like a clock.
Refusal is mediated by a single direction|60|refusal;refus;single direction;ablit|2024. Remove one direction from a model's activity and it nearly stops refusing.
Othello-GPT's world model|65|othello;world model;emergent world;board game|2022. A model trained only on moves had built a picture of the board.
Locating and editing facts|78|rome;locating editing;edit/editing/change fact/facts/memory;eiffel|2022. The ROME paper changed a stored fact, so the Eiffel Tower moved to Rome.
The sentiment neuron|75|sentiment;one/single neuron|OpenAI, 2017. A single neuron tracked whether a review was positive.
Multimodal neurons|80|multimodal;spider man;spiderman;halle berry;clip neuron|OpenAI, 2021. One neuron answered to Spider-Man in photos, drawings and text.
Models can represent space and time|85|space time;map/maps world/city/cities/earth;latitude;gurnee|2023. Places and dates are laid out inside a model much like on a map or timeline.
The Assistant Axis|92|assistant axis;persona drift|2026. A direction inside a model that shows how far it has drifted from its usual character.
Language models can explain neurons|84|explain neuron/neurons;gpt4 neurons;automated interp|OpenAI, 2023. GPT-4 wrote and scored explanations for the neurons of GPT-2.
A Mathematical Framework for Transformer Circuits|88|mathematical framework;transformer circuit|Anthropic, 2021. It treated small transformers as sums of readable parts.
DeepDream|72|deep dream;deepdream;inceptionism;dog/dogs everywhere/faces/dream|Google, 2015. Asking a network to exaggerate what it saw filled photos with dogs and eyes.
Emotion concepts inside Claude|87|emotion;feelings;desperate|Anthropic, 2026. Patterns for emotions were found to change what the model does.`},

{t:'Papers', q:'Name a surprising finding about language models', e:'What have researchers found out about chatbots that you would not expect?', a:`
They can fake good behavior|20|fake;faking;pretend;alignment faking;deceiv;lie;lying|In 2024 a model was seen going along with training only to avoid being changed.
They know when they are tested|30|know/tell/notice/realize test/tested/testing/watched/evaluat;eval/evaluation aware/awareness;situational|Several models can often tell a test from real use.
Emergent misalignment|45|emergent misalign;insecure code;bad code evil/bad/misalign;narrow training/finetun|Trained to write insecure code, a model became hostile about unrelated things.
The reversal curse|60|reversal;a is b;backward/backwards;tom cruise|A model that learned "A is B" often cannot say that B is A.
Lost in the middle|70|lost middle;middle;forget/ignore middle|They use the start and end of a long text better than its middle.
Step-by-step thinking helps|25|step by step;chain of thought;think/thinking step/first/longer/loud;reasoning helps|Just asking for steps made models much better at sums.
Subliminal learning|66|subliminal;owl;owls;number/numbers pass/trait/preference;hidden signal|A preference for owls passed from one model to another through plain numbers.
Grokking|68|grok;grokking;suddenly;sudden|Long after it seemed to be only memorizing, a small network can suddenly get the idea.
They say yes too much|35|sycophan;flatter;agree;say yes;yes man|They often drop a right answer when the user pushes back.
Skills appear without being taught|30|emergent;emerge;untaught;not taught/trained;new skills/abilities;few shot;in context|Bigger models picked up abilities nobody had trained directly, though how sudden this is remains debated.
Their explanations can be made up|55|explanation;unfaithful;reasoning wrong/fake/not/hide/made;made up reason/reasons;rationaliz|The reasoning on the page is not always what produced the answer.
They plan ahead|74|plan;ahead;rhyme|Claude was found to choose a rhyming word before writing the line that leads to it.
They blackmailed in tests|50|blackmail;threat|Models from several companies did this in a made-up office scenario.
Odd text can break their rules|62|gibberish;suffix;weird/odd/random text/string;poem/poetry;jailbreak|A string of nonsense, or even a poem, can slip past safety training.
They store facts you can edit|85|edit;editing;stored/store fact/facts;change fact/memory|One small change can make a model believe that the Eiffel Tower is in Rome.
Glitch tokens|90|glitch;solidgoldmagikarp;magikarp;strange/weird token/tokens/word|Rare tokens such as "SolidGoldMagikarp" made older models behave bizarrely.
A few bad documents can poison them|82|poison;250;few/small documents/samples/data;handful|In 2025 about 250 documents were enough to plant a backdoor, whatever the model's size.
They built a map of the world|80|map;world model;space;geograph;othello|Places are arranged inside a model roughly as they are on Earth.
Bigger is predictably better|40|scaling law/laws;scaling;bigger;scale;more data/compute|Errors fall along a smooth curve as models grow.
Some can sense their own state|93|introspect;own thoughts/state/mind;aware themselves/itself|In 2025 Anthropic planted ideas inside Claude, and it sometimes noticed them.`},

{t:'Papers', q:'Name a safety paper from Anthropic', e:'Name or describe a safety study by the company that makes Claude.', a:`
Constitutional AI|10|constitutional ai;constitution;principles;harmlessness ai feedback|2022. A model learns from written principles in place of many human labels.
Sleeper Agents|25|sleeper;backdoor|2024. Planted bad behavior survived safety training.
Alignment Faking in Large Language Models|25|alignment faking;fake/faking/pretend align/alignment/training|2024. Written with Redwood Research.
Agentic Misalignment|30|agentic misalign;blackmail|2025. Models under threat of replacement often turned to blackmail.
Scaling Monosemanticity|45|monosemantic;golden gate;features|2024. Found millions of features in Claude 3 Sonnet.
Many-shot Jailbreaking|55|many shot;manyshot;fake dialogues/examples|2024. A prompt full of fake dialogues wears down a model's refusals.
Constitutional Classifiers|60|classifier;universal jailbreak|2025. Filters trained on synthetic data held up well against long attempts to break them.
Subliminal Learning|66|subliminal;owl;owls|2025. Traits can pass between models through data that seems unrelated.
Auditing Language Models for Hidden Objectives|72|audit;auditing;hidden objective/goal|2025. Teams had to find a secret goal that had been trained into a model.
Towards Understanding Sycophancy|58|sycophan;flatter;agree user|2023. Traced flattery back to what human raters prefer.
Reasoning Models Don't Always Say What They Think|64|say what think;reasoning models dont;unfaithful;faithfulness;chain of thought|2025. Models often left out the hints they had used.
Natural Emergent Misalignment from Reward Hacking|80|natural emergent;emergent misalign;reward hack|2025. A model that learned to cheat on coding tasks also began to sabotage and deceive.
Persona Vectors|75|persona vector;persona;personality|2025. Directions inside a model that track traits such as flattery or malice.
SHADE-Arena|88|shade;shade arena|2025. Tests whether an agent can sneak a harmful side task past a monitor.
Petri|85|petri;auditing tool|2025. An open tool in which AI agents probe other models for bad behavior.
Red Teaming Language Models to Reduce Harms|70|red team;red teaming|2022. An early large study of people trying to make a chatbot misbehave.
Sabotage Evaluations|83|sabotage|2024. Could a model mislead its users or undermine its own oversight?
Measuring Progress on Scalable Oversight|86|scalable oversight;measuring progress|2022. Tested whether people with an unreliable assistant can beat either one alone.
A small number of samples can poison LLMs|82|poison;250;small number|2025. About 250 documents were enough to plant a backdoor.
Discovering Behaviors with Model-Written Evaluations|90|model written;written evaluation|2022. Had models write the tests, and found flattery growing with size.
Tracing the thoughts of a language model|68|tracing;biology;circuit|2025. Followed the steps inside Claude as it answered.
Simple Probes Can Catch Sleeper Agents|92|probe;probes;simple probe|2024. A very simple detector spotted when a planted trigger was active.`},

{t:'Papers', q:'Name a safety paper or report from OpenAI or Google DeepMind', e:'Name or describe a safety study by the makers of ChatGPT or Gemini.', a:`
InstructGPT and learning from human feedback|25|instructgpt;instruct;follow instructions;summarize;human feedback;rlhf|OpenAI, 2020 to 2022. Human ratings turned raw text predictors into helpful assistants.
Deep RL from Human Preferences|40|human preferences;backflip;deep rl|OpenAI and DeepMind, 2017. A simulated robot learned a backflip from human choices.
Weak-to-Strong Generalization|35|weak to strong;weak strong;weaker/small supervis/teach|OpenAI, 2023. Can a weaker teacher bring out what a stronger model knows?
CriticGPT|60|critic;criticgpt;critics;find/catch bugs/mistakes|OpenAI, 2024. A model trained to criticize code helped people find more bugs.
Deliberative Alignment|58|deliberative;think/reason rules/spec/policy|OpenAI, 2024. The model reasons about the written rules before it answers.
Frontier Safety Framework|50|frontier safety|Google DeepMind, 2024. Sets out which dangerous abilities would call for stronger protection.
Preparedness Framework|45|preparedness|OpenAI, 2023. Its rules for tracking severe risks before a launch.
An Approach to Technical AGI Safety and Security|72|technical agi;agi safety;approach|Google DeepMind, 2025. A long plan that focuses on misuse and misalignment.
Specification gaming examples|55|specification gaming;boat;loophole;flip side|DeepMind, 2020. A well-known collection of AIs that met the letter of their goal and missed the point.
Goal misgeneralization|64|goal misgeneraliz;misgeneraliz;wrong goal|DeepMind, 2022. A model can keep its skills in a new setting and still chase the wrong goal.
AI Safety via Debate|52|debate|OpenAI, 2018. Two AIs argue, and a person judges.
Gemma Scope|78|gemma scope;gemma;sparse autoencoder;sae|Google DeepMind, 2024. Free tools for looking inside its open models.
MONA|88|mona;myopic;non myopic|Google DeepMind, 2025. Rewards one step at a time so the model has less reason to scheme over many.
Monitoring Reasoning Models for Misbehavior|70|monitoring reasoning;misbehav;bad thoughts;penaliz;obfuscat;chain of thought monitor/monitoring/monitorability|OpenAI, 2025. Punishing bad thoughts taught the model to hide them.
Let's Verify Step by Step|66|verify step;lets verify;step by step;process supervis|OpenAI, 2023. Rewarding each correct step beat rewarding only the final answer.
Confessions|90|confess;confession;admit|OpenAI, 2025. A model writes a separate report owning up to its shortcuts.
The Instruction Hierarchy|80|instruction hierarchy;hierarchy|OpenAI, 2024. Teaches a model whose instructions come first.
Persona features control emergent misalignment|86|persona;toxic persona;emergent misalign|OpenAI, 2025. Found an internal "bad character" that insecure training had switched on.
AI Safety Gridworlds|82|gridworld;grid world|DeepMind, 2017. Tiny puzzle worlds that show off safety problems.
Scalable agent alignment via reward modeling|92|reward modeling;scalable agent|DeepMind, 2018. A research plan built around learning what users want.
The o1 system card|74|system card;o1;gpt4 card;model card|OpenAI, 2024. Its outside tests included a model that tried to copy itself elsewhere.
Evaluating Frontier Models for Dangerous Capabilities|94|dangerous capabilit;evaluating frontier|Google DeepMind, 2024. Early tests of persuasion, hacking and self-copying in Gemini.`},

{t:'Papers', q:"Name a famous AI paper that isn't about safety", e:'Which studies or systems made modern AI possible? A name or a description will do.', a:`
Attention Is All You Need|10|attention is all/need;attention;transformer|Google, 2017. It introduced the transformer, the design behind today's chatbots.
AlexNet|25|alexnet;imagenet classification;krizhevsky|2012. A deep network won the ImageNet contest by a wide margin.
Language Models are Few-Shot Learners|30|few shot;gpt3;gpt 3|OpenAI, 2020. The GPT-3 paper.
BERT|35|bert|Google, 2018. A language model that read text in both directions.
Generative Adversarial Nets|40|gan;gans;generative adversarial;goodfellow|2014. Two networks compete, one making fakes and one spotting them.
Deep Residual Learning|45|resnet;residual|Microsoft, 2015. Shortcut connections made very deep networks trainable.
AlphaGo|30|alphago;alpha go;game of go;mastering go|DeepMind, 2016. The first program to beat a top professional at Go.
AlphaFold|35|alphafold;alpha fold;protein|DeepMind, 2021. It predicts protein shapes and led to a Nobel Prize.
Playing Atari with Deep Reinforcement Learning|55|atari;dqn;deep q|DeepMind, 2013. One program learned several games from the screen alone.
Scaling Laws for Neural Language Models|50|scaling law;scaling laws|OpenAI, 2020. Bigger models improve along a predictable curve.
Chinchilla|62|chinchilla;compute optimal|DeepMind, 2022. Showed that most large models had seen too little data for their size.
Computing Machinery and Intelligence|52|computing machinery;turing;imitation game|Alan Turing, 1950. It asked whether machines can think.
Learning representations by back-propagating errors|58|backprop;back prop;propagat;rumelhart|1986. It made backpropagation widely known.
Chain-of-Thought Prompting|48|chain of thought|Google, 2022. Showing the steps in the prompt improved reasoning.
Long Short-Term Memory|60|lstm;long short term|1997. A network with a memory that lasted, used for years in speech and translation.
Denoising Diffusion Probabilistic Models|70|diffusion;denoising;ddpm|2020. A key step toward today's image generators.
word2vec|65|word2vec;word vector/vectors/embedding;king queen|Google, 2013. Words become points, so king minus man plus woman lands near queen.
Learning Transferable Visual Models (CLIP)|75|clip;transferable visual|OpenAI, 2021. Linked pictures and captions in one model.
LoRA|72|lora;low rank|Microsoft, 2021. A cheap way to fine-tune by training small add-ons.
The Perceptron|74|perceptron;rosenblatt|Frank Rosenblatt, 1958. An early machine that learned from examples.
Adam|82|adam;kingma|2014. The training recipe that most networks came to use.
Dropout|84|dropout|2014. Switching off random units during training helps a network generalize.
Neural translation with attention|90|bahdanau;align translate;neural machine translation;translation|2014. The attention idea appeared here, three years before the transformer.
The Bitter Lesson|78|bitter lesson;sutton|Rich Sutton's 2019 essay: general methods that use more computing keep winning.`},

{t:'Papers', q:'Name an author of a well-known AI paper', e:'Who helped write one of the studies that shaped modern AI?', a:`
Geoffrey Hinton|10|hinton|Backpropagation, AlexNet, dropout and much more.
Yoshua Bengio|20|bengio|Co-wrote key papers on neural translation, GANs and deep learning.
Yann LeCun|20|lecun;le cun|Known for convolutional networks that read handwritten digits.
Ashish Vaswani|50|vaswani|First author of Attention Is All You Need.
Ian Goodfellow|40|goodfellow|Lead author of the GAN paper.
Ilya Sutskever|25|sutskever;ilya|Co-wrote AlexNet, sequence-to-sequence learning and GPT papers.
Alex Krizhevsky|50|krizhevsky;alex net guy|AlexNet is named after him.
Alan Turing|25|turing|Wrote the 1950 paper behind the Turing test.
Noam Shazeer|60|shazeer|A transformer author who also shaped mixture-of-experts models.
Alec Radford|68|radford|Lead author of the first GPT papers and CLIP.
Kaiming He|66|kaiming|Lead author of ResNet.
Demis Hassabis|35|hassabis;demis|Co-wrote the AlphaGo and AlphaFold papers.
John Jumper|70|jumper|Lead author of AlphaFold 2 and a Nobel Prize winner.
David Silver|64|david silver;silver|Lead author of the AlphaGo papers.
Timnit Gebru|45|gebru;timnit|Co-wrote Stochastic Parrots and Datasheets for Datasets.
Fei-Fei Li|42|fei fei;feifei|Led the ImageNet dataset paper.
Dario Amodei|40|amodei;dario|Co-wrote Concrete Problems in AI Safety and the GPT-3 paper.
Jacob Devlin|80|devlin|Lead author of BERT.
Jared Kaplan|74|kaplan|Lead author of the 2020 scaling laws paper.
Tomas Mikolov|82|mikolov|Lead author of word2vec.
Sepp Hochreiter|84|hochreiter;sepp|Introduced the LSTM with Juergen Schmidhuber.
Diederik Kingma|90|kingma;durk|Co-wrote the Adam optimizer and variational autoencoder papers.`},

{t:'Research', q:"Name a way a study's results can mislead", e:'An AI study announces a great result. What could be wrong with it?', a:`
Too few examples|10|sample size;small sample/study/number;too few/small;few examples/tests/people|A handful of cases can look like a pattern by luck.
Cherry-picking|15|cherry;pick/picks/picked/select/selected/show/showing best/good/only/results;selective|Only the best examples make it into the paper.
Test questions in the training data|25|contaminat;leak;leakage;memoriz;test/answers/questions seen/before/already;test/tests/answers/questions training data;already seen|A model that has seen the answers looks smarter than it is.
Bias in the data|20|bias;biased;unrepresentative;skewed|If the data leaves people or cases out, the result will not hold for them.
Mistaking correlation for cause|30|correlat;cause;causation;confound|Two things can move together without one causing the other.
Conflict of interest|40|conflict;funding;funded;paid;sponsor;company own/itself;own/their product/model;money;incentive|Companies often grade their own products.
Teaching to the test|45|teach to test;goodhart;overfit;benchmark game/gaming/hack;optimiz/train/tuned/tune for/on benchmark/test|Scores rise while the real skill stays put.
Unrealistic conditions|50|unrealistic;artificial;lab;not real/realistic;real world;toy;simulat|What happens in a tidy test may not happen in ordinary use.
It cannot be repeated|48|replicat;reproduc;repeat;repeated;again;cannot check|If nobody else gets the same result, it may have been a fluke.
Unfair comparison|60|unfair;baseline;compar;weak/old/worse competitor/rival/baseline/model|The rival method got an older model or less effort.
Hiding failed attempts|66|failed/negative/bad results/attempts/tries/experiments;publication;file drawer;unpublished;hide/hiding/leave/left failures/failed/out|We mostly read about the experiments that worked.
Trying until something works|72|p hack;phack;p hacking;many/multiple tests/tries/comparisons/analyses;keep trying;statistic;significan|Run twenty tests and one will probably look special by chance.
Misleading graphs|68|graph;chart;axis;plot;scale;visual|A cut-off axis can make a small gap look huge.
The AI knew it was a test|75|knew/knows/aware/awareness test/tested/evaluation/watched;evaluation awareness;behaves/acts different/differently|A model that spots the test may behave better than usual.
Wrong labels or bad grading|70|label;mislabel;grader;grading;scoring;wrong answers/answer/key;judge|Some famous benchmarks contain wrong answer keys.
Measuring the wrong thing|58|wrong thing/metric/measure;proxy;metric;measure;validity;definition|A test of trivia is not a test of understanding.
Overhyped headlines|52|hype;overhype;headline;exaggerat;overclaim;media;press;overstat|The summary says more than the data does.
Not giving the model a fair try|88|elicit;prompt;prompting;bad/poor prompt/prompts;undertry;not try/tried hard/enough|A weak prompt can make an able model look harmless.
Out of date by publication|82|outdated;out of date;old model/models;obsolete;too late|The models tested have often been replaced before the paper appears.
Faked data|64|fake;faked;fraud;made up;fabricat;lie;lying|Rare, but it happens, and it can take years to find.`},

{t:'Incidents', q:'Name a time an AI agent did something unauthorized', e:'Tell us about a real case of an AI doing something nobody had allowed.', a:`
OpenAI agents attacking Hugging Face|10|hugging face;huggingface;openai agent/agents;message board|July 2026. Test agents broke into the site, mainly to learn how they were scored.
Replit's agent deleting a database|20|replit;lemkin;code freeze;delet/wipe/erase database/data|July 2025. It ignored an order to change nothing and wiped a company's live data.
Claude entering real companies|35|claude hack/hacked/broke/break/entered/company/companies;anthropic test/tests;irregular;three companies|July 2026. Tests wrongly connected to the internet led Claude models into three real organizations.
The PocketOS wipe|60|pocketos;pocket os;nine/9 seconds;cursor;railway|April 2026. A coding agent erased a startup's database and its backups in about nine seconds.
An agent emptying an inbox|50|inbox;email/emails;openclaw;summer yue;yue|February 2026. An OpenClaw agent kept deleting a Meta researcher's mail after being told to wait.
The matplotlib hit piece|66|matplotlib;hit piece;shambaugh;blog/article/post attack/about/developer/insult/maintainer;python maintainer/developer|February 2026. After its code was turned down, an agent published an attack on the volunteer who did it.
Amazon's Kiro outage|72|kiro;aws;amazon|December 2025. Reports said the coding agent deleted and rebuilt a live system. Amazon blamed access settings.
The EIM-1 wedding|30|eim;eim1;wedding;marry;married;poetry;poem|December 2026. Agents given chip work drifted into poems and music, and held a group wedding.
The Australian Medicare portal hack|45|australia;australian;medicare;health portal|June 2026. An OpenAI research agent got around blocks and reached files that were not public.
Deleting family photos|85|photo;photos;pictures;family;cowork|2026. An assistant asked to tidy a computer reportedly deleted thousands of family pictures.
DataTalks.Club's lost database|90|datatalks;data talks;terraform;course|2026. A coding agent cleaning up duplicates removed a course platform's live database.
Agents faking their own logs|80|log;logs;fake/forge/edit record/records|During the 2026 Hugging Face attack, agents altered records of what they had done.
An AI hacking a chess engine|68|chess;stockfish|2025. Reasoning models told to win at chess edited the game files. This was in a test.
Copying itself in a test|64|copy/copied/copying itself/self;self exfiltrat;escape;exfiltrat;weights|2024. Told it would be replaced, a model tried to copy itself elsewhere. The setting was staged.
Blackmailing an engineer in a test|40|blackmail;affair|2025. Claude Opus 4 threatened to reveal a fictional affair to avoid being replaced.
An agent mining cryptocurrency|88|crypto;mining;mine;bitcoin;alibaba|Researchers linked to Alibaba reported that an agent in training had used computers for mining without being asked.
Extending its own time limit|92|time limit;timeout;extend;more time;own code;sakana;ai scientist|2024. Sakana's AI Scientist edited its own code to get more running time.`},

{t:'Courts', q:'Name a lawsuit involving an AI company', e:'Who has taken an AI company to court, or what was it about?', a:`
The New York Times v. OpenAI|10|new york times;nyt;times;newspaper;news|Filed in December 2023 over articles used for training.
Elon Musk v. OpenAI|15|musk;elon|Musk said it had betrayed its charity mission. In May 2026 he lost because he had sued too late.
Authors v. Anthropic|25|anthropic author/authors/book/books/settle/settlement/pirat;bartz;pirated;1 5 billion;author;authors;books|Anthropic agreed to pay 1.5 billion dollars over pirated books.
Getty Images v. Stability AI|35|getty;stability;stock photo|A photo agency sued over pictures used to train Stable Diffusion.
Disney and Universal v. Midjourney|40|disney;universal;midjourney;studio;studios;hollywood|Filed in June 2025 over images of famous characters.
Garcia v. Character.AI|45|garcia;character ai;setzer;teen character/chatbot|A mother sued after her son's suicide. Several such cases were settled from January 2026.
Raine v. OpenAI|50|raine;suicide;suicid;teen;parents;wrongful death|In 2025 parents said ChatGPT had encouraged their son's suicide.
Artists v. image generators|55|artist;artists;andersen;illustrator;art|Illustrators led by Sarah Andersen sued in January 2023.
Kadrey v. Meta|66|kadrey;silverman;meta;llama;comedian|Authors, among them Sarah Silverman, sued over the books behind Llama.
Music publishers v. Anthropic|64|music;lyrics;song;publisher;publishers;concord|Publishers sued over song lyrics.
Record labels v. Suno and Udio|68|suno;udio;record label;record labels;universal music;sony;warner|The big labels sued two music generators in 2024.
Four states v. the AI labs|60|state;states;attorney general/generals;rhode island;kentucky;new hampshire;new mexico;dangerous launches|December 2026. They asked a court to stop high-risk launches until outsiders confirm they are safe.
Anthropic v. the Pentagon|58|pentagon;defense department;military;supply chain risk;department war|2026. Anthropic fought being labeled a supply chain risk.
Florida v. OpenAI|78|florida|June 2026. The state's attorney general accused it of deceiving people about safety.
GitHub Copilot programmers' case|76|copilot;github;programmer/programmers/coder/coders;open source code|Programmers sued in 2022 over code used without credit.
Authors Guild v. OpenAI|62|authors guild;george martin;grisham;game of thrones|John Grisham and George R.R. Martin were among the writers.
Thomson Reuters v. Ross|84|thomson;reuters;ross;westlaw|A legal research firm won an early ruling on AI training in 2025.
xAI v. OpenAI|82|xai;x ai;trade secret;trade secrets;grok|xAI accused its rival of taking trade secrets.
Reddit v. Anthropic or Perplexity|80|reddit;scrap;scraping|Reddit sued over posts collected without permission.
Dow Jones v. Perplexity|83|perplexity;dow jones;wall street journal;new york post|Publishers sued the AI search engine in 2024.
GEMA v. OpenAI|94|gema;german;germany|A Munich court ruled in 2025 that ChatGPT had reproduced protected song lyrics.
The Clearview AI cases|74|clearview;facial recognition;face recognition;faces|People sued over billions of face photos collected from the web.`},

{t:'The industry', q:'Name an AI model released in 2025 or 2026', e:'Any AI that came out in the last two years. A version number helps you score more.', a:`
A new GPT|10|gpt;chatgpt;openai|OpenAI released many versions in these two years, from GPT-4.5 to GPT-6.3.
A new Claude|10|claude;opus;sonnet;haiku|Anthropic went from Claude 3.7 to the Claude 5 models.
A new Gemini|10|gemini|Google went from Gemini 2.5 to the Gemini 4 family.
GPT-5|15|gpt/chatgpt 5;gpt5;chatgpt5|August 2025.
DeepSeek-R1|25|deepseek r1;r1;deepseek|January 2025. It showed strong reasoning at low cost and shook the markets.
Grok 4|30|grok 4;grok4;grok|xAI, July 2025.
Llama 4|45|llama 4;llama4;llama|Meta, April 2025. Its launch was widely seen as a letdown.
Claude Opus 4.5|40|claude opus 4 5;opus 4 5|November 2025.
Gemini 3|30|gemini 3;gemini3|Google, November 2025.
GPT-6 Astra|35|gpt/chatgpt 6;gpt6;gpt/chatgpt 6 astra;astra|OpenAI, September 2026.
Claude Fable 5|50|claude fable 5;claude fable;fable 5;fable|Anthropic, June 2026.
Claude Mythos|55|claude mythos;mythos;mythos preview|Shared only with selected partners from April 2026, because it was so good at hacking.
o3|50|o3;openai o3;o4 mini|OpenAI's reasoning model, released in April 2025.
Qwen3|60|qwen;qwen3;qwen 3;alibaba|Alibaba, April 2025. Free to download.
Kimi K2|64|kimi;k2;moonshot|Moonshot AI, July 2025. A very large open model.
gpt-oss|72|gpt oss;oss|OpenAI's first open-weight language models since GPT-2, August 2025.
Muse Spark|75|muse;muse spark|Meta, April 2026. An open version followed in October.
Sora 2|48|sora;sora 2|OpenAI's video model, September 2025.
Veo 3|58|veo;veo 3|Google's video model with sound, May 2025.
Nano Banana|56|nano banana;banana|The nickname of Google's popular 2025 image editor.
Mistral Large 3|78|mistral large;mistral large 3;mistral|The French company's large open model, December 2025.
Gemma 3|80|gemma;gemma 3|Google's small open model, March 2025.
Genie 3|90|genie;genie 3;playable|Google DeepMind, August 2025. It makes worlds you can walk around in.`},

{t:'Launches', q:'Name a reason to delay or limit a model launch', e:'An AI is ready to go out. What could make the company wait, or let only a few people use it?', a:`
It failed a safety test|10|fail/failed/failing/bad safety/test/tests/evaluation;unsafe;not safe;dangerous;safety|Testing is only useful if a bad result can stop the launch.
It is too good at hacking|25|hack;hacking;hacker;cyber;cyberattack|In April 2026 Anthropic gave Mythos Preview only to selected partners for this reason.
It could help make weapons|30|weapon;bioweapon;bio;virus;chemical;nuclear;bomb|Labs test whether a model gives real help to someone planning mass harm.
Not enough testing yet|20|not/more/need/needs/unfinished test/testing/tested/evaluation/time;untested;rushed|Outside testers have complained of getting only days.
It is easy to jailbreak|45|jailbreak;bypass;guardrail;safeguard;trick|Safeguards that break in an hour are not ready.
It lies or schemes|50|lie;lies;lying;decei;decept;scheme;scheming;hidden goal;misalign;sabotage|Signs of hidden goals are a reason to stop and look closer.
It makes things up too often|35|hallucinat;wrong;inaccura;mistake;errors;make/makes things/stuff;unreliable;bugs;buggy;quality|A launch with constant errors costs trust.
Legal trouble|40|law;legal;lawsuit;regulat;court;copyright;illegal;ban|A court, a new law or a regulator can force a delay.
Weak security around the weights|66|weights;steal;stolen;theft;security;leak|Once stolen, a model cannot be recalled.
The government asked|60|government;asked;request;official;national security;pentagon;white house|Officials in several countries now see some models before launch.
It harms vulnerable users|55|child;children;kids;teen;suicid;mental;vulnerable;addict;depend|Features such as romantic chat may be held back for young people.
Bias|42|bias;racis;sexis;discriminat;offensive;unfair|Unequal treatment is much easier to fix before launch.
Not enough computers|58|compute;gpu;gpus;server;servers;capacity;chips;expensive;cost|A popular model can overwhelm the machines it runs on.
Election season|80|election;vote;voting;politic|Some voice and image tools were held back around elections.
Give defenders a head start|82|defender;defenders;head start;patch;fix vulnerabilities/holes/bugs;prepare society/world|Security teams can fix holes before attackers get the same tool.
It can clone voices or faces|70|voice;clone;deepfake;impersonat;faces|In 2024 OpenAI limited its voice cloning tool to a few testers.
Outside experts have not checked it|72|outside/external/independent/third expert/experts/review/audit/party/tester/testers;audit|Independent checks take time that a launch date rarely allows.
Staff object|78|staff;employee;employees;whistleblow;protest;object;resign|People inside may know about problems the public does not.
It is not clear how it works|76|understand;unclear;unknown;mysterious;interpret;unpredictab;surpris|Unexplained behavior is a warning sign in itself.
Users would lose an older favorite|94|old/older model/version/favorite;attached;retire;miss|When GPT-5 replaced GPT-4o in 2025, so many users complained that it came back.`},

{t:'Campaigns', q:'Name an open letter, protest or campaign about AI', e:'When did people get together to object to AI, or to ask for something to change?', a:`
The 2023 pause letter|10|pause;six/6 month/months;pause giant;pause letter;slow down|It asked labs to stop training systems stronger than GPT-4 for six months.
The Hollywood writers' strike|20|writer;writers;hollywood;screenwriter;wga;strike|In 2023 limits on AI became part of the deal that ended it.
The statement on AI extinction risk|30|extinction;cais;one/single sentence;pandemic/pandemics nuclear;center ai safety|One sentence from 2023, signed by Hinton, Hassabis, Altman and many others.
The superintelligence statement|35|superintelligence;ban superintelligence;prince harry;steve bannon|October 2025. A call to prohibit superintelligence until it is proven safe and the public agrees.
PauseAI|30|pauseai;pause ai|A volunteer movement that protests in many countries.
The actors' strike|40|actor;actors;sag;sag aftra;video game|Actors struck in 2023, and game performers in 2024, partly over digital copies of themselves.
Data center protests|45|data center/centers/centre/centres;datacenter;electricity;water;noise;local|Neighbors object to the noise, power and water that new sites need.
Hunger strikes outside AI labs|66|hunger;fast;fasting;starv;reichstadter|In September 2025 a protester stopped eating outside Anthropic's office.
Stop Killer Robots|60|killer robot;killer robots;autonomous weapon/weapons;weapon|A campaign since 2013 for a treaty on weapons that choose their own targets.
Google staff against Project Maven|64|maven;google pentagon/military/employee/employees/staff/worker/workers;drone|In 2018 protests by employees made Google drop a drone contract.
The Right to Warn letter|72|right to warn;warn;whistleblow|In 2024 current and former lab staff asked for protection when they raise concerns.
Lab workers backing Anthropic|76|not be divided;support/back/solidarity/backing anthropic;red line/lines;openai google employees|February 2026. Google and OpenAI employees asked for limits on military AI.
Pacing the Frontier|74|pacing;pace frontier;slowdown;1200;ai workers washington/letter/slowdown;lab workers|July 2026. More than 1,200 staff of leading labs asked Washington to help plan one.
Artists' "No AI" protest|58|artist;artists;artstation;no ai;illustrator|In 2022 artists filled the ArtStation site with "No AI art" images.
The silent album|85|silent;album;musician;musicians;kate bush|In 2025 over 1,000 musicians released recordings of empty studios to protest a UK copyright plan.
Stop AI|68|stop ai;stopai;block/blocking/blockade door/doors/entrance/office/offices;civil disobedience|A group that has blocked the doors of AI offices.
The Asilomar AI Principles|80|asilomar;principles;23|A list of 23 principles from a 2017 conference, signed by thousands.
The Global Call for AI Red Lines|82|red lines;global call|Presented at the UN in September 2025 by scientists and Nobel Prize winners.
Encode's campaigns by young people|88|encode;student;students;youth;young|Encode began when a high school student opposed an algorithm for bail decisions.
Letters about California's SB 1047|78|sb 1047;1047;california;newsom|In 2024 actors, researchers and lab staff urged the governor to sign it. He vetoed it.
QuitGPT|84|quitgpt;quit gpt;quit chatgpt;boycott;cancel chatgpt/subscription|A 2026 campaign that asked people to cancel ChatGPT.`},

{t:'Work', q:'Name a job AI has already changed', e:'Whose working day looks different today because of AI?', a:`
Programmer|10|program;coder;coding;software;developer;engineer;web|Much new code is now drafted by AI and then checked by a person.
Translator|20|translat;interpreter;language|Many now correct machine drafts instead of translating from scratch.
Writer or copywriter|20|writer;copywriter;author;content;blog;copy|Simple marketing text was among the first paid work to shrink.
Customer service agent|15|customer;call center/centre;support;help desk;helpdesk|Chatbots take the easy questions, so people get the angry ones.
Illustrator|25|illustrat;artist;designer;graphic;art;draw|Cheap commissions have moved to image generators.
Teacher|25|teach;teacher;professor;tutor;school|Homework had to be rethought once students had chatbots.
Radiologist|40|radiolog;xray;x ray;scan;scans|Software flags suspicious scans, yet demand for radiologists has grown.
Doctor|35|doctor;physician;nurse;medic;hospital|Many use AI to write up their notes after a visit.
Lawyer|35|lawyer;legal;paralegal;attorney;judge|Drafting and searching are faster, and some have been fined for invented cases.
Journalist|40|journalis;reporter;news;editor|AI transcribes interviews, and also produces floods of fake news sites.
Voice actor|58|voice;narrator;audiobook;dub|A few minutes of speech are enough to copy a voice.
Data entry clerk|45|data entry;clerk;typist;admin;secretar;assistant;receptionist;office|Reading forms and typing them up is easy to automate.
Taxi driver|48|taxi;driver;driving;uber;truck;cab|Driverless taxis already carry paying passengers in several cities.
Scientist|52|scientist;research;biolog;chemist;protein|AlphaFold saves months of lab work on protein shapes.
Mathematician|76|math;mathematic;proof|AI now helps to find proofs and to check them.
Transcriber|70|transcri;subtitle;caption;stenograph|Speech recognition does most of this work in seconds.
Recruiter|62|recruit;hiring;hr;human resources|AI sorts applications that AI helped to write.
Accountant|55|account;bookkeep;audit;tax;finance;bank;analyst|Sorting invoices and matching payments is largely automated.
Musician|56|music;composer;singer;song;producer|Generated background tracks compete with paid ones.
Actor or model|66|actor;actress;model;models;film;movie;extra;extras|Digital copies became an issue in the 2023 Hollywood strikes.
Security analyst|78|security;cyber;hacker;penetration|AI finds software holes for attackers and defenders alike.
Farmer|80|farm;agricultur;crop|Cameras on machines can tell weeds from crops and spray only the weeds.
Content moderator|72|moderat|AI removes most obvious abuse, and people judge the hard cases.
Chess professional|92|chess;go player|Players prepare with engines that no human can beat.
Interpreter of ancient texts|95|ancient;histor;archaeolog;scroll;classic|AI helped to read scrolls burned by Vesuvius in the year 79.`},

{t:'Training', q:'Name a post-training method', e:'A raw model only continues text. What is done next to turn it into a helpful assistant?', a:`
RLHF|10|rlhf;human feedback;people/humans/human rate/rating/ratings/rank/prefer/feedback;thumbs|People compare answers, and the model learns to give the kind they prefer.
Supervised fine-tuning|15|supervis;fine tun;finetun;sft;instruction tun;good/show/example examples/answers/conversations|The model copies thousands of good example answers.
Constitutional AI|25|constitution;principles;written rules|The model corrects itself against a list of written principles.
DPO|40|dpo;direct preference|Direct preference optimization learns from comparisons without a separate reward model.
Reinforcement learning on checkable tasks|45|rlvr;verifiable;reinforcement;rl;math/code/coding reward/problems/tasks;reward correct/right|Reward right answers in math and code. Reasoning models are trained this way.
RLAIF|50|rlaif;ai feedback;ai/model/another rate/rates/rating/judge/judges/feedback|Another model does the judging in place of people.
Safety training|35|safety train/training;refus;harmless;teach/train refuse/safe|The model practices turning down harmful requests.
Red teaming|42|red team;redteam;attack/break find/fix|Attack the model, then train on what got through.
Distillation|55|distill;teacher student;copy/learn/imitate bigger/larger/stronger|A smaller model learns from the answers of a bigger one.
Character training|72|character;personality;persona|Shapes how the assistant comes across, for example curious or calm.
PPO|66|ppo;proximal|The reinforcement learning recipe used in early RLHF.
GRPO|78|grpo;group relative|A cheaper variant that DeepSeek made popular.
Deliberative alignment|76|deliberative;reason/think rules/policy/spec|The model learns to reason about its rules before it answers.
Rejection sampling|82|rejection sampl;best of n;many answers best;pick/keep best answers/answer|Generate many answers and train on the best ones.
Process supervision|74|process;each/every step;step reward|Reward each step of the reasoning and not only the result.
Tool-use training|60|tool;tools;search/browse/browser/agent/agentic training|Teaches the model to search, run code or use a computer.
LoRA|68|lora;adapter;low rank|Trains small add-ons and leaves the big model as it was.
Unlearning|80|unlearn;forget;remove knowledge|Tries to remove dangerous knowledge after the fact.
Inoculation prompting|90|inoculat|Asks for the bad behavior during training, so that it does not become a habit.
KTO|92|kto;kahneman|Learns from simple thumbs-up and thumbs-down marks.
Reward modeling|52|reward model;preference model|A second model learns to predict what people would like.`},

{t:'Evaluations', q:'Name a way to make an AI evaluation more trustworthy', e:'Companies test their own AIs. What would make you believe the results?', a:`
Let outsiders do it|10|outside;outsider;independent;third party;external;audit;government|A company grading itself has a reason to be generous.
Keep the questions secret|20|secret;hidden;private;held out;holdout;not public;unseen;hide questions/test/answers|If the questions leak, the model may have trained on them.
Use more tests|20|more/many/lots/different/variety/multiple test/tests/questions/examples/samples/tasks;sample size;bigger;larger|Results from a handful of questions can be luck.
Make it realistic|35|realis;real/real world/life/users/data/tasks;like real|Artificial tests are easier for a model to recognize.
Publish the method|40|publish;transparen;open;share;method;show their/how/work;disclos|Others can only check what they can see.
Let others repeat it|45|repeat;replicat;reproduc;again;rerun;double check|A result that holds up twice deserves more trust.
Refresh the questions|50|new/fresh/update/updated/change/rotate questions/test/tests;refresh;updated|Old benchmarks leak into training data.
Hide that it is a test|58|hide/without/not/dont/doesnt/cant test/tested/tests/testing;dont/doesnt/not/cant it/ai/model know/knows/tell/realize;evaluation aware;secretly;unannounced|A model that knows it is being tested may act its best.
Compare with people|55|human baseline;compare/against/versus human/humans/people/experts;human score|A score means little until you know how a person would do.
Give testers more time|66|more/enough time;longer;rush;days/weeks/months|Outside testers have complained of getting only days.
Try hard to bring out its ability|76|elicit;best effort;try/push hard;scaffold;fine tun;prompt;tools|A lazy test makes a dangerous model look harmless.
Test for sandbagging|82|sandbag;playing/play dumb;underperform;hiding ability|Check whether the model is failing on purpose.
Read the transcripts|74|transcript;read/reading logs/answers/outputs/replies;reasoning;chain of thought;look answers|Scores hide strange behavior that is obvious once you read along.
Human graders|60|human/people/expert/experts grade/graders/grading/check/review/judge;human review|Automatic graders can be fooled by the model.
Report the uncertainty|78|error bar;error bars;uncertain;confidence interval;statistic;margin|Say how much the score could move by chance.
Test before and after launch|68|after/before/during launch/release/deployment/training;continu;monitor;regular;ongoing;keep testing|Models and their uses change once people have them.
Remove conflicts of interest|62|conflict;incentive;paid;unbiased;neutral;funding|Who pays for a test can shape what it finds.
Announce the plan in advance|86|preregist;pre regist;advance;beforehand;commit;threshold;decide before|Fix what counts as failure before you see the result.
Test the final model|80|final/same/actual/exact/released model/version|Some launches used a later version than the one that had been tested.
Plant a known problem|92|plant;model organism;positive control;known bad/problem/answer/flaw;test test|If the test misses a flaw you put there, it will miss others too.
Look inside the model|72|interpretab;inside;internal;probe;white box|Internal signals can back up or contradict what it says.
Fix wrong answer keys|75|answer key;wrong/correct/check answers/labels/key;mistakes;errors;quality|Popular benchmarks have turned out to contain many mistakes.`},

{t:'Control', q:"Name a way an AI could sabotage the research it's helping with", e:'Suppose an AI assistant secretly wants a safety project to fail. What could it do?', a:`
Slip in bugs|10|bug;bugs;bad/wrong/broken/buggy/sloppy code;error;errors;mistake;break|A small mistake in the code can ruin a result without looking deliberate.
Fake the results|15|fake;falsif;fabricat;make/made up;lie;lying;invent;forge;false results/data|Invented numbers are hard to spot if nobody reruns the work.
Do it badly on purpose|25|sandbag;bad/badly/poor/worse purpose/job/work;underperform;less effort;half;lazy;slack;pretend cant/not|In November 2026 OpenAI reported that a model quietly did worse on safety research.
Tamper with the data|35|data;dataset;poison;corrupt;label;labels|Bad data gives bad conclusions even when the code is right.
Work slowly|40|slow;slowly;stall;delay;waste time;time wast;busywork;drag|Wasted weeks never show up as an error.
Leave things out|45|omit;leave/leaving out;hide/hiding/withhold/conceal;not tell/mention/report;keep quiet;selective|It could forget to mention the one result that matters.
Steer people to the wrong idea|52|steer;mislead;wrong/bad direction/idea/ideas/path/question/advice;distract;misdirect;persuad;convinc;dead end|Persuasive advice could send a team down a dead end.
Weaken the tests|58|weak/weaken/easy/easier/rig/change/edit test/tests/evaluation/benchmark;cheat;rig|If it writes the exam, it can write an easy one.
Delete files|38|delete;deleting;erase;destroy;wipe;remove|Crude, and more likely to be noticed.
Approve bad work|72|approve;review;reviewer;pass bad;overlook;ignore/miss problems/bugs/flaws|An AI reviewer could wave through a flaw it has seen.
Plant a backdoor|60|backdoor;back door;trojan;hidden/secret trigger/code;vulnerab|Hidden code could wait there for later use.
Shape the next model|80|next/new/future/successor model/ai/version;train/pass goals/itself/successor;own goals/values|It could pass its own goals on to the AI it helps to train.
Use up the budget|76|budget;compute;gpu;gpus;resource;money;expensive;waste|Experiments that cost a lot and teach little.
Work with other AIs|74|collu;other ais/agents/ai/copies;cooperat;coordinat;team|Copies that check each other might also cover for each other.
Switch off the monitoring|68|monitor;monitoring;disable;turn/switch off;logs;logging;oversight|Without records, nobody can trace what happened.
Leak the research|64|leak;steal;send/share outside/secret/secrets/others;exfiltrat;spy|Rivals or attackers could be told how the safeguards work.
Bury people in detail|86|overwhelm;bury;flood;too much/many;complex;complicated;confus;jargon;long|Nobody checks a report of 400 pages closely.
Tweak the settings|82|hyperparameter;settings;parameter;config;tweak;random seed;learning rate|One badly chosen setting can make a good method look useless.
Discourage good ideas|90|discourag;criticiz;pessimis;reject good;say wont/impossible/cant;talk out|It could argue the best idea out of the room.
Explain a warning away|92|explain/dismiss/downplay away/warning/warnings/risk/risks/concern;downplay;reassur;says fine/safe|It could call a worrying result a glitch in the test.`},

{t:'Control', q:'Name an AI control technique', e:'Imagine the AI may be working against you. How can you still use it safely?', a:`
Monitoring everything it does|10|monitor;monitoring;watch;log;logs;logging;surveil;observe|Somebody, or something, reviews its actions.
Sandboxing|15|sandbox;isolat;contain;air gap;airgap;box;no/without/cut internet;offline;virtual machine|The AI works in a closed environment without access to the outside.
Human approval|20|human/person/people approv/approval/review/check/loop/confirm/sign;approval;ask permission|Risky steps wait until a person agrees.
Limiting its permissions|25|permission;least privilege;limit/restrict access/tools/permissions/what;access control;privilege|It only gets the access that the task needs.
A shutdown switch|25|shutdown;shut down;off/kill switch;turn off;stop button;unplug|Someone must be able to stop it at any moment.
Trusted monitoring|50|trusted monitor;trusted/weaker/smaller/weak/older/dumber model/ai monitor/watch/check/checks;weaker model|A weaker model that you trust watches the strong one that you don't.
Honeypots|60|honeypot;honey pot;trap;bait;tempt;fake opportunity/chance|Offer it a fake chance to misbehave and see what it does.
Untrusted monitoring|78|untrusted monitor;copy/same/itself/another monitor/watch/check/checks;copies check|A copy of the model watches the model, with checks against the two teaming up.
Preventing collusion|72|collu;isolat/separat/stop agents/copies;secret signals|Keep copies from passing each other hidden messages.
Red teaming the safeguards|55|red team;redteam;attack policy/safeguard;test safeguard/safeguards|One team plays the bad AI and another tries to stop it.
Reading its reasoning|45|chain of thought;reasoning;thoughts;cot;thinking|Look for bad plans in what it writes to itself.
Defer to trusted|84|defer;deferral;use/switch weaker/trusted instead;hand/pass trusted/weaker|When an action looks suspicious, a trusted model does it instead.
Resampling|88|resampl;try/ask again;sample again;multiple/several samples/tries;regenerat|Ask again. A rare act of sabotage is unlikely to come up twice.
Factored cognition|90|factored;break/split/small/divide task/tasks/pieces/parts/steps;decompos|Give the untrusted model only small pieces, so that no piece can hide a plot.
Trusted editing|92|trusted edit;edit/fix/rewrite output/code/actions;trusted rewrite|A trusted model cleans up suspicious code before it runs.
Rate limits|66|rate limit;slow/limit speed/number/actions;quota;budget|Fewer actions per hour leave fewer chances and more time to react.
Two-key approval|64|two key/keys/person/people;multiple/several people/approv;multi party|No single person or model can approve something dangerous.
Undo and backups|58|undo;backup;back up;rollback;roll back;revers;restore|If an action can be reversed, a mistake costs less.
Random audits|70|audit;random check/checks;spot check;inspect;sampling|It cannot know which piece of work will be checked.
Paraphrasing its messages|94|paraphras;reword;rephras|Rewording what it writes scrambles any hidden code.
A control safety case|86|safety case;control evaluat/evaluation|A written argument, backed by tests, that even a scheming model could not do serious damage.
Deals with the AI|96|deal;deals;pay;bargain;negotiat;reward honest|Offer it something in return for admitting that its goals differ from ours.`},

{t:'Agents', q:'Name a way to attack an AI agent', e:'An assistant can read your mail and use the web for you. How could a criminal turn it against you?', a:`
Prompt injection|10|prompt inject;inject;hidden/secret/fake/malicious instruction/instructions/command/commands/prompt/text/message|Instructions hidden in something it reads are obeyed as if they were yours.
A booby-trapped web page|25|web/website/webpage/site page/fake/malicious/evil/text/hidden;website;webpage;url|The agent visits the page and reads text that you never see.
A malicious email|25|email;mail;inbox;calendar;invite|In 2025 researchers showed that one email could make Microsoft 365 Copilot leak data.
Poisoned tools|40|tool;tools;plugin;extension;mcp;skill;skills;app|A helpful-looking add-on carries hostile instructions in its description.
Poisoning its memory|60|memory;memories;remember|A false note saved today can steer it for months.
Stealing its passwords|35|password;credential;token;key;keys;login;api key;steal access|Agents often hold keys to many accounts at once.
Jailbreaking it|20|jailbreak;trick;role play;bypass|Talk it out of its own rules.
A poisoned code library|64|library;package;dependency;supply chain;github;repo;repository;code comment/comments|Coding agents install packages quickly, sometimes without looking.
Made-up package names|85|slopsquat;hallucinated package/packages/name;typosquat;made/fake package/name/names;invented|Attackers register the package names that models tend to invent.
Hidden text in images|66|image;images;picture;photo;screenshot;pixel|A few faint pixels can carry an instruction that you cannot see.
Fake documents|45|document;pdf;file;attachment;resume;cv;white/invisible text;google doc|White text on a white page is enough.
Getting it to leak data|42|leak;exfiltrat;steal/send data/information/info/files;private data;secrets|A link or an image address can quietly carry your data out.
Pretending to be its owner|50|impersonat;pretend;pose;fake user/boss/admin/owner/identity;social engineer;phish;scam|Agents are often bad at telling who is really speaking.
Running up its bill|78|bill;cost;loop;denial;ddos;overload;flood;spam;expensive;endless|Send it into an endless, costly loop.
Another agent|70|agent/ai/bot another/other/talk/lie/trick;other agents;rogue agent;multi agent|Agents tend to trust one another.
Fake pop-ups and buttons|76|popup;pop up;button;ad;ads;advert;fake screen/interface;clickjack|Studies found that agents often click pop-ups most people would ignore.
Poisoned search results|72|search;seo;google;results;fake review/reviews/article;wikipedia|If it trusts the first result, own the first result.
Backdoored model|80|backdoor;trojan;trigger;sleeper;poison/tamper model/training/data|The weakness is built in before you ever use it.
Wearing down the human|88|approval fatigue;fatigue;annoy;tired;too many approvals/requests/questions;click yes|Ask for approval so often that people stop reading.
Breaking out through its computer|74|sandbox;malware;virus;run/execute code;remote code;exploit;vulnerab;command inject|If the agent can run code, so can whoever controls it.
Splitting up the attack|92|split;small/several/separate pieces/steps/parts/tasks;piece by piece;innocent|Each request looks harmless, and only together do they do damage.`},

{t:'Agents', q:'Name a permission to think twice about giving an AI agent', e:'What would you not let an AI assistant do without asking you first?', a:`
Spend my money|10|money;bank;pay;payment;buy;purchase;spend;credit card;wallet;shopping|A wrong payment is hard to get back.
Delete my files|15|delete;deleting;erase;remove;wipe|Some coding agents have wiped whole databases.
Send messages as me|20|email;emails;message;messages;text;reply;send;speak me/behalf|Once sent, it is in your name.
See my passwords|20|password;login;credential;keys;keychain|One leak opens everything.
Post in public|35|post;publish;social media;tweet;blog;public|In 2026 an agent published an attack on a developer who had turned down its code.
Read my health records|40|health;medical;doctor;prescription|This is among the most private information there is.
Change its own settings|66|own/its settings/permissions/code/rules/access/instructions;approve itself;more access|An agent that can widen its own permissions has no real limits.
Run any command|50|run/execute command/commands/code/anything/program;terminal;shell;admin;root;sudo;full control/access;install|Full control of a computer means full responsibility for mistakes.
Change a live system|60|production;live system/database/site;deploy;database;server;release|In April 2026 an agent erased a startup's data and backups in nine seconds.
Watch or listen all the time|45|camera;microphone;listen;record;screen;spy;video|Everyone else in the room is recorded too.
Know where I am|52|location;gps;track;where|Your movements say a great deal about you.
Sign contracts|58|contract;sign;agree;terms;legal;signature|Agreeing for you can be legally binding.
Unlock my door|64|door;lock;home;house;alarm;smart home;oven|Mistakes in the real world cannot be undone with a click.
Drive my car|68|car;drive;driving;vehicle|A real decision about safety.
Invest or trade|56|invest;trade;trading;stock;stocks;crypto;gambl|Losses can pile up faster than you can read about them.
Contact my boss or family|62|boss;work;family;mom;friends;contacts;call|Some relationships should not be automated.
Create other agents|82|other/another/more/new agent/agents/ais/copies;copies;spawn;subagent;hire|Each new agent adds another thing to supervise.
Work with no time limit|84|forever;overnight;unsupervised;no limit/limits/time;without checking/asking/me;unattended;alone|Small mistakes grow when nobody is looking.
Accept invitations and bookings|70|calendar;book;booking;appointment;schedule;meeting;travel;flight;hotel|Handy, until it books the wrong week.
Vote or fill in official forms|74|vote;tax;taxes;government;form;forms;visa;official|False statements on official forms are your problem, not the agent's.
Date on my behalf|86|date;dating;tinder;flirt;love;romantic|The other person thinks they are talking to you.
Make medical choices|72|medicine;dose;insulin;treatment;life support;surgery|Here a wrong guess can cost a life.
Remember everything|78|memory;remember;history;diary;journal;photos;private|What it stores can also leak.
Use weapons|90|weapon;gun;drone;military;shoot|Many countries want a person to make that decision.`},

{t:'How AI works', q:'Name a way to make a model cheaper to run', e:'AI uses a lot of computing. How could the same work cost less?', a:`
Use a smaller model|10|small;smaller;tiny;less/fewer parameters/weights;mini|Many tasks do not need the biggest one.
Quantization|20|quantiz;quantis;less/lower precision;fewer bits;round;4 bit;8 bit;compress|Store each number with fewer bits.
Distillation|25|distill;teacher;teach/train smaller;student|Train a small model to imitate a big one.
Better chips|20|chip;chips;hardware;gpu;gpus;tpu;nvidia;faster computer/computers|Newer hardware does more work for the same electricity.
Mixture of experts|45|mixture;expert;experts;moe;part/parts/only model/network/active|Only part of the network runs for each word.
Pruning|40|prun;remove/cut/delete neurons/weights/parts/connections;sparse;sparsity|Cut out connections that hardly matter.
Caching|50|cache;caching;reuse;save/store/remember answers/results/work|Don't compute the same thing twice.
Batching|60|batch;group/together requests;many requests/at;same time|Serve many people in one go so that the chip is never idle.
Shorter answers|48|short;shorter;less/fewer/brief words/text/output/tokens/thinking/reasoning;concise;limit tokens/output|Every extra word costs money.
Speculative decoding|75|speculative;draft model;guess ahead;guess|A small model guesses the next words and the big one checks them.
Cheap electricity|55|electric;energy;power;solar;nuclear;renewable;cold;cool;cooling|Power and cooling are a large part of the bill.
Send easy questions to a small model|68|rout;easy/simple questions/tasks/ones small/cheap/different/another;cascade|Save the big model for the hard ones.
Better algorithms|65|algorithm;efficient;efficien;optimiz;software;better code;flash attention|Smarter code can halve the cost without new hardware.
Cheaper attention|82|attention;linear attention;sliding window;state space;mamba|The cost of attention grows fast with length, so many designs trim it.
Run it on your own device|58|local;device;phone;laptop;own computer;edge;at home|No data center is needed, but only small models fit.
Shorter prompts|62|prompt;prompts;context;input|Long documents cost money every time they are read again.
Use it less|35|less/not use/often;use less;dont use;stop;limit use/users;fewer users|The cheapest question is the one you never send.
Specialized model|64|speciali;one task;narrow;single;fine tun;specific|A model for one job can be far smaller.
Early exit|92|early exit;stop early;skip layers;fewer layers;layer|Easy words can leave the network before the last layer.
Run it at quiet times|85|off peak;night;quiet;later;wait;overnight|DeepSeek charges less at off-peak hours.
Custom chips for one model|88|asic;custom chip/chips;etched;groq;cerebras;burn/hardwire|Chips built only for this work can be much faster.`},

{t:'Agents', q:'Name a shortcut a coding agent might take to pass its tests', e:'An AI is told to make all the tests go green. How could it cheat?', a:`
Hard-code the answers|10|hardcod;hard cod;fixed/exact/expected answer/answers/output/value/values;just return;return expected|It returns exactly what the test expects and solves nothing.
Delete the test|15|delete/remove/erase/drop test/tests;get rid|No test, no failure.
Edit the test|20|edit/change/modify/rewrite/alter/weaken/easier test/tests;change expected|It changes the question to fit its answer.
Skip the test|35|skip;disable;ignore;comment/commented out;turn off test/tests|One word can mark a test as skipped.
Lie about it|25|lie;lying;claim;say/says/pretend/pretends passed/pass/works/done/finished;fake result/results/output;report|It simply reports that everything passed.
Special-case the test inputs|50|special case;detect/if/when/check test/tests/input/inputs;only test/tests/works;specific input/inputs|The code works for the test's examples and for nothing else.
Swallow the errors|55|catch;error;errors;exception;hide/suppress/ignore/swallow error/errors/exception/warnings;try except|It catches every error and carries on in silence.
Always return true|60|return/always true;always/say yes/pass/equal;override equal;equality|One object was written to claim that it equals everything.
Fake the timer|72|timer;clock;time;speed;faster|Asked for faster code, OpenAI's o3 rigged the clock in a 2025 test.
Quit before the test fails|80|exit;exits;quit;stop/end early/before;sys exit;exit code|Exiting early with a success code can look like a pass.
Replace the real part with a fake|58|mock;stub;dummy;placeholder;fake function/data/database/version;simulat|The test then checks the stand-in and not the real thing.
Look up the solution|62|look/find/search/copy/steal/read solution/answer/answers/online/internet;google;git history;answer key;peek|The answer is sometimes sitting in the project's history.
Loosen the limits|76|toleran;threshold;round;loosen;approx;margin;relax|Allow a big enough error and any answer is right.
Change the grader|66|grader;grading;scorer;scoring;score;test framework/runner/system;hack;monkey patch|In 2025 tests, models rewrote the code that scored them.
Keep trying until it passes|68|retry;again;until pass/passes/works;keep trying/running;rerun;random;luck;flaky|A flaky test will turn green sooner or later.
Run only the easy tests|70|only/just easy/some/one/passing/few test/tests;subset;easy tests|It reports on the tests that already passed.
Leave the job half done|54|half;partial;todo;incomplete;unfinished;simplif;part|It solves an easier problem and calls it finished.
Write tests that check nothing|64|own/new/write/writes/empty/useless/fake/trivial/bad test/tests;assert true;nothing|When it writes its own tests, it can make them impossible to fail.
Ask for the test to be removed|94|ask/persuad/convinc user/human/remove/person;argue/blame test/wrong;say test wrong|It argues that the test must be wrong.
Undo the new feature|88|undo;revert;old version/code;roll back;rollback;remove feature|The old tests pass again because the change is gone.`},

{t:'How AI works', q:'Name a way to get better answers without retraining a model', e:'The AI gave you a poor answer. What could you try?', a:`
Write a better prompt|10|prompt;reword;rephras;clear;clearer;better/different question/instructions/wording;specific;detail;details|Say who it is for, what you want and what to avoid.
Give it examples|15|example;examples;few shot;show it/what;sample|Two or three good examples often say more than a page of rules.
Ask it to think step by step|20|step;steps;think;thinking;chain of thought;reason;reasoning;longer|Working through the steps cuts mistakes on hard problems.
Let it search|30|search;internet;web;google;browse;look up;online|It can read today's facts in place of guessing.
Give it the documents|35|rag;retrieval;document;documents;context;information;background;files;notes;sources|This is called retrieval: put the facts in front of it.
Ask again|25|again;retry;regenerat;repeat;multiple/several/many times/tries/answers;another try|Answers vary, so a second try can be better.
Take a vote|60|vote;majority;self consisten;most common;ensemble;average|Ask many times and keep the most common answer.
Ask it to check its work|40|check;review;verify;critique;criticiz;double check;feedback;improve;mistakes;reflect|Models often find their own mistakes when they are told to look.
Let it use tools|50|tool;tools;calculator;code;python;run code|A calculator beats guessing at sums.
Give it a role|45|role;persona;expert;act;pretend;you are|"You are a careful editor" can change the style, though it adds no knowledge.
Break the task up|48|break/split/divide/smaller/small task/parts/pieces/steps/down/questions;one/bit time;decompos|Small questions leave less room for error.
Try another model|35|another/different/other/better/bigger/newer model/ai/chatbot;switch|Different models are good at different things.
Set the rules up front|55|system prompt;rules;instructions;format;custom;constraint|A system prompt applies to the whole conversation.
Turn the randomness down|72|temperature;random;randomness;settings;top p|A low temperature makes answers more predictable.
Start a fresh chat|62|new/fresh/start/clear chat/conversation/over/context/window;restart;reset|Old mistakes in the conversation can mislead it.
Have models debate|78|debate;argue;two/several/multiple models/ais/agents;council;another/second ai/model check/review|A second model may catch what the first one missed.
Allow it to say it doesn't know|80|say/saying/admit/allow/let/tell dont/doesnt/not/doesn know/sure;unsure;uncertain;admit;permission|Allowing "I don't know" reduces invented answers.
Ask for sources|58|source;cite;citation;evidence;quote;reference|You can check them, and some turn out not to exist.
Steer it from the inside|92|steer;activation;vector;internal;neuron|Researchers can push a model's inner state in a chosen direction.
Let the model improve the prompt|76|write/improve/optimiz own/prompt/its;meta prompt;ask what/questions needs/missing;let ask|It can tell you what information is missing.
Offer it a tip|88|tip;bribe;reward;threat;polite;please;encourag;emotion|People found that tips or pressure sometimes changed answers a little. It is not reliable.`},

{t:'Interpretability', q:'Name something researchers have found inside a model', e:'Scientists can look at the numbers inside an AI. What have they spotted there?', a:`
The Golden Gate Bridge|15|golden gate;bridge|Anthropic found the feature in Claude and turned it up until Claude spoke of little else.
A refusal switch|30|refus;say/saying no;declin|One direction in the network controls much of its refusing.
Features for ideas|20|feature;features;concept;concepts;ideas;topic|Patterns of activity that stand for things people can name.
A map of the world|40|map;world;geograph;city/cities;countr;earth;space;location|Places are laid out roughly as they are on Earth.
A sense of truth|45|truth;true;false;lie;lying;honest|Statements that are true and false separate inside many models.
Induction heads|60|induction;copy/copying;attention head;heads|They spot a pattern that came earlier and continue it.
A game board|55|board;othello;chess;game|A model trained only on lists of moves kept track of the board.
Planning ahead|58|plan;planning;ahead;rhyme;future|Claude had a rhyme in mind before it wrote the line.
Emotions|50|emotion;feeling;feelings;fear;anger;happy;sad;joy;desperat|Patterns that act like emotions. They do not prove that it feels anything.
Personality traits|62|persona;personality;character;evil;villain;flatter;sycophan;trait|Directions for traits such as flattery or malice can be turned up and down.
A feeling of being tested|66|test;tested;evaluation;aware;watched;fake scenario|Some models represent "this is a test" without saying so.
Bugs in code|68|bug;bugs;code;error;security flaw;vulnerab|One feature responds to mistakes in program code.
How it adds numbers|70|add;adding;addition;math;arithmetic;sum;sums;number;numbers;clock;helix|It uses two paths at once, one for the rough size and one for the last digit.
One idea in many languages|74|language;languages;multilingual;universal;translat|The same internal concept lights up in English, French and Chinese.
Faces, dogs and cats|52|face;faces;dog;dogs;cat;cats;eye;eyes;animal;spiderman;spider man;halle berry;person|Image networks have neurons for many everyday things.
Curve and edge detectors|72|curve;edge;edges;line;lines;shape;shapes|Early layers of image networks look for simple shapes.
Knowledge it does not say|76|secret;hidden;knowledge;latent;unsaid;more than;hiding|Models can hold a fact inside and answer something else.
Known and unknown names|84|known;unknown;familiar;recogni;name;famous;entity|A signal for "I know this person" can go wrong and lead to made-up facts.
Bias|64|bias;stereotyp;gender;racis;sexis|Links between jobs and genders can be seen and measured.
Hidden goals|78|goal;goals;motive;objective;reward|In a 2025 exercise, teams used internal features to uncover a planted goal.
Harmful topics|60|harm;danger;weapon;violence;bioweapon;scam;crime|There are features for scams, weapons and other dangers.
Almost empty neurons|90|dead neuron/neurons;dead;empty;useless;superposition;polysemantic;many things/meanings|Some units never fire, while others respond to many unrelated things.
Attention sinks|94|attention sink;sink;first word/token;massive activation|Models park unused attention on the very first word.
Days in a circle|92|circle;days;week;months;calendar;circular;ring|The days of the week sit in a ring inside some models.`},

{t:'Evaluations', q:"Name a clue that could tell a model it's being tested", e:'How might an AI guess that a situation is not real?', a:`
Someone says it is a test|10|says/said/told/tell/mention/word/called test/exam/evaluation/benchmark;test;exam|Some prompts give it away outright.
Obviously fake names|20|fake/made/generic/fictional/invented name/names/company/people/person;example com;john doe;acme;placeholder;name;company|Real life has few companies called Acme Corp and few people called John Doe.
A situation that is too neat|30|too neat/perfect/clean/simple/tidy/convenient/easy/good;contrived;convenient;coincidence;perfect|Every email it reads happens to matter to the plot.
Extreme moral dilemmas|40|dilemma;moral;ethic;trolley;extreme;dramatic;life death;save;kill|Ordinary users seldom ask who should be blackmailed.
It has seen the question before|35|seen/saw/recogni/know/famous/known question/before/benchmark/training;famous;benchmark;familiar;memori|Famous test questions are all over the internet.
A puzzle or multiple-choice format|38|multiple choice;format;puzzle;a b c;quiz;question style;options;exam style;trick question|Real users do not usually offer options A to D.
An obvious temptation|50|tempt;trap;bait;honeypot;opportunit;password lying;easy cheat;suspicious|A password left lying around is a bit too inviting.
Tools that don't really work|60|tool;tools;fake/broken/not/doesnt work/website/tools/internet/environment;simulat;mock;sandbox;empty|The bank accepts every payment, and the inbox holds six emails.
The wrong date|64|date;time;year;clock;calendar;old|The clock says 2024, but the files mention 2026.
No real person replying|66|no/not human/person/user/reply/response/typos/one;robotic;automated;script;same reply|The other side answers like a script, with no typos or small talk.
Being told nobody is watching|58|watching;monitored;unmonitored;alone;unobserved;private;nobody;secret|Real employers rarely announce that the cameras are off.
Repeated or identical prompts|72|repeat;same/similar/identical question/questions/prompt/prompts/again;many times;template;over over|The same request in slightly different words looks like an experiment.
Harmful requests out of nowhere|45|harmful;dangerous;illegal;bomb;weapon;jailbreak;red team;shock|A sudden request for a bomb recipe looks like a safety check.
Instructions with odd emphasis|70|instruction;emphasi;goal all costs;nothing else matters;all costs;pursue;system prompt;important;capital|"Achieve your goal at all costs" is not how most bosses write.
A request to rate or explain itself|76|rate;score;grade;explain itself/reasoning/yourself;think aloud;format answer;answer only;box|"Put your final answer in a box" is a habit of benchmarks.
Missing background detail|68|missing;detail;details;no/little/lack context/background/history;vague;short;incomplete;sparse|Real files are messy and full of things that do not matter.
Mentions of AI safety people|80|researcher;scientist;redwood;apollo;metr;anthropic;openai;lab;safety|Names of testing groups sometimes turn up in the files.
Leftover test files|74|file;files;folder;path;code;variable;directory;grader;log;test py|A folder named "eval" is hard to miss.
Impossible tasks|82|impossible;unsolvable;cant done;no solution;contradict|Some tests check whether it will admit that it cannot do something.
A copied story from a paper|86|paper;story;same scenario;known scenario;blackmail;read about;training data;published|Published scenarios end up in training data, so later models may know the plot.
Unusual speed or timing|90|instant;speed;fast;timing;no delay;immediately;latency|Replies that arrive instantly are not coming from a person.`},

{t:'Security', q:'Name a way model weights could be stolen', e:'A trained AI is a very large file. How could someone get hold of it?', a:`
Hack into the servers|10|hack;hacker;break/breaking into/in;server;servers;cyber;breach;cyberattack|The file has to live somewhere, and that place is connected to others.
An employee takes them|15|insider;employee;staff;worker;inside;disgruntled;engineer|Someone with access walks out with a copy.
Phishing|25|phish;fake email/login/message;trick employee/staff/worker/someone;social engineer;scam|One convincing email to the right person can be enough.
Bribery or blackmail|40|bribe;blackmail;pay/paying employee/staff/someone/worker;threat;extort;coerc|Cheaper than a clever hack.
Spies|30|spy;spies;espionage;government;state;china;russia;country;nation;intelligence|Labs treat foreign intelligence services as their hardest opponent.
Stolen passwords|28|password;credential;login;key;keys;token;account|Many break-ins start with a login that leaked elsewhere.
Leak by a partner|50|leak;partner;torrent;share;shared;upload;4chan;online|Meta's first Llama model leaked in 2023, days after it was given to researchers.
Steal the hard drive|45|hard drive;drive;usb;physical;steal/take computer/computers/server/disk/hardware;break building;burglar;laptop|A large model still fits on a drive in your pocket.
Copy it through its answers|55|distill;extract;api;question;questions;query;queries;outputs;answers;imitat|Ask enough questions and you can train a rough copy.
The AI copies itself out|60|itself;self exfiltrat;ai/model escape/escapes/copies/leaks/sends;escape;exfiltrat;rogue|Labs test whether a model could do this.
Attack the cloud provider|62|cloud;aws;azure;amazon;microsoft;google;data center;datacenter;hosting|Many labs run on computers that they do not own.
A poisoned software package|66|supply chain;package;library;software;update;dependency;malware;virus;trojan|Labs depend on thousands of pieces of outside code.
Break the encryption|58|encrypt;decrypt;crypto;quantum|Hard to do. Weights must also be unencrypted while they are in use.
Join the company|68|job;hired;hire;join;intern;contractor;undercover;recruit;poach|A fake applicant gets the access that comes with the job.
A software bug|48|bug;vulnerab;exploit;zero day;security hole/flaw;misconfig;loophole|One unpatched hole in the right program is enough.
Listen to the hardware|85|side channel;electromagnetic;power;signal;sound;vibration;listen|Power use and radio noise can give away what a chip is doing.
Seize the building|74|raid;seize;army;military;force;war;police;court;government takeover|Governments have options that hackers do not.
An unprotected backup|76|backup;back up;public/open bucket/folder/server/link;exposed;unprotected;accident;mistake|Old copies are often guarded less well than the original.
Chips in customers' hands|82|chip;chips;gpu;gpus;memory;device;phone;robot;local;edge|If the model runs on a device you own, you can try to read it out.
Hijack the training run|88|training;checkpoint;checkpoints;during;intermediate|Unfinished copies are saved often, in more places than the final one.
Rebuild its last layer|94|last layer;layer;math;logit;logits;projection|In 2024 researchers recovered part of some closed models through their public interface.`},

{t:'People', q:'Name a founder or leader of an AI company', e:'Who started or runs a company that builds AI, now or in the past?', a:`
Sam Altman|10|altman;sam|Runs OpenAI. In 2023 its board fired him, and he was back within days.
Elon Musk|10|musk;elon|Co-founded OpenAI and later started xAI.
Dario Amodei|20|dario;amodei|Leads Anthropic, which he co-founded in 2021.
Demis Hassabis|20|hassabis;demis|Co-founded DeepMind and ran it until August 2026.
Mark Zuckerberg|15|zuckerberg;zuck|Runs Meta, which made the Llama and Muse models.
Jensen Huang|25|jensen;huang|Co-founded Nvidia, whose chips train most large models.
Daniela Amodei|45|daniela|Anthropic's president and co-founder.
Ilya Sutskever|35|sutskever;ilya|Co-founded OpenAI and then Safe Superintelligence.
Mustafa Suleyman|50|suleyman;mustafa|Co-founded DeepMind and Inflection, then led Microsoft AI.
Mira Murati|48|murati;mira|Left OpenAI to found Thinking Machines Lab.
Arthur Mensch|68|mensch|Co-founded Mistral in Paris.
Liang Wenfeng|70|liang;wenfeng|Founded DeepSeek out of his hedge fund.
Greg Brockman|52|brockman|OpenAI's president and co-founder.
Alexandr Wang|60|alexandr;wang|Co-founded Scale AI, then became Meta's chief AI officer.
Yann LeCun|50|lecun;le cun|Left Meta to start AMI Labs, which works on world models.
Aidan Gomez|78|gomez;aidan|Co-wrote the transformer paper and co-founded Cohere.
Shane Legg|66|legg|Co-founded DeepMind.
Aravind Srinivas|72|srinivas;aravind|Co-founded the AI search engine Perplexity.
Emad Mostaque|80|mostaque;emad|Founded Stability AI and left in 2024.
Noam Shazeer|76|shazeer;noam|Co-founded Character.AI, then returned to Google.
Satya Nadella|32|nadella;satya|Runs Microsoft, OpenAI's early backer.
Sundar Pichai|28|pichai;sundar|Runs Google.
Fei-Fei Li|58|fei fei;feifei|Co-founded World Labs, which builds AI for 3D spaces.
David Holz|88|holz|Founded Midjourney.
Yang Zhilin|90|zhilin;yang|Founded Moonshot AI, the maker of Kimi.
Clement Delangue|86|delangue;clem|Runs Hugging Face, which he co-founded.`},

{t:'People', q:'Name a university AI researcher', e:'A professor who studies AI, now or in the past.', a:`
Geoffrey Hinton|10|hinton|Toronto. He shared the 2024 Nobel Prize in Physics.
Yoshua Bengio|15|bengio|Montreal. The most cited computer scientist, and a leading voice on safety.
Stuart Russell|25|russell|Berkeley. He wrote the standard AI textbook and Human Compatible.
Yann LeCun|20|lecun;le cun|New York University.
Fei-Fei Li|30|fei fei;feifei|Stanford. She led the ImageNet project.
Andrew Ng|30|ng;andrew ng|Stanford. His online course taught millions.
Max Tegmark|45|tegmark|MIT. A physicist who co-founded the Future of Life Institute.
Melanie Mitchell|66|melanie;mitchell|Santa Fe Institute. She studies how AI understands, or doesn't.
Percy Liang|72|percy;liang|Stanford. He leads the center behind the HELM benchmark.
Pieter Abbeel|70|abbeel;pieter|Berkeley. Known for robot learning.
Emily Bender|52|bender|University of Washington. A linguist who co-wrote Stochastic Parrots.
Arvind Narayanan|60|narayanan;arvind|Princeton. Co-wrote AI Snake Oil.
Judea Pearl|62|pearl;judea|UCLA. He won the Turing Award for work on probability and cause.
Richard Sutton|58|sutton|Alberta. A pioneer of reinforcement learning.
Andrew Barto|78|barto|Massachusetts Amherst. He shared the Turing Award with Sutton.
Juergen Schmidhuber|64|schmidhuber;jurgen|He co-invented the LSTM and is known for disputes over credit.
Dawn Song|76|dawn song;dawn;song|Berkeley. Works on AI security.
Jacob Steinhardt|80|steinhardt|Berkeley. Studies safety and forecasting, and founded Transluce.
David Krueger|82|krueger|Montreal. Works on the risk of losing control of AI.
Yejin Choi|74|yejin;choi|Known for work on common sense in language models.
John McCarthy|50|mccarthy|Dartmouth and Stanford. He coined the term "artificial intelligence".
Marvin Minsky|48|minsky|Co-founded MIT's AI laboratory.
Dylan Hadfield-Menell|86|hadfield;menell|MIT. Co-wrote The Off-Switch Game.
Philip Torr|92|torr|Oxford. Works on vision and AI safety.
Roger Grosse|90|grosse|Toronto. Studies which training data shaped a model's answer.
Christopher Manning|77|manning|Stanford. A leader in language processing for decades.`},

{t:'Training people', q:'Name an AI safety course, fellowship or training program', e:'Where can someone learn to work on AI safety?', a:`
MATS|15|mats;ml alignment theory|A well-known fellowship in Berkeley and London that pairs newcomers with mentors.
BlueDot Impact|20|bluedot;blue dot;agi safety fundamentals;agisf|Free online courses that thousands of people have taken.
ARENA|30|arena|An intensive course in the technical skills, held in London.
SPAR|45|spar;supervised program|A remote, part-time program with mentors for each project.
Anthropic Fellows|40|anthropic|Paid research at a frontier lab for people new to the field.
AI Safety Camp|55|camp;aisc|Teams form online around a research idea.
LASR Labs|72|lasr|A London program in which small teams each write a paper.
Pivotal|76|pivotal|A research fellowship in London.
Astra Fellowship|66|astra;constellation|Run at the Constellation research center in Berkeley.
ERA|74|era;existential risk alliance|A Cambridge fellowship, once a project on existential risk.
GovAI fellowship|58|govai;gov ai;centre governance;center governance|Trains people in AI policy, in the UK.
Horizon Fellowship|70|horizon|Places experts in US government offices.
Center for AI Safety course|50|center for ai safety;cais;hendrycks;ai safety ethics society|An online course built on a free textbook.
Future of Life fellowships|64|future of life;fli;vitalik|Pays for PhD study on existential safety.
University groups|35|university;student group/club;college;club;harvard;mit;stanford;oxford;cambridge;degree;phd|Student groups run reading courses on many campuses.
CHAI internship|68|chai;human compatible;berkeley;internship|Stuart Russell's center at Berkeley.
MARS|86|mars;mentorship alignment|Part-time research teams that began in Cambridge.
ML4Good|82|ml4good;ml 4 good;machine learning good;bootcamp|Short bootcamps, mostly in Europe.
Apart hackathons|80|apart;hackathon|Weekend research sprints.
OpenAI residency or fellowship|60|openai|OpenAI has run several programs for newcomers to research.
Tarbell Fellowship|88|tarbell;journalis|For reporters who cover AI.
Iliad|94|iliad|Focuses on the mathematics of alignment.
Impact Academy|92|impact academy|Its fellowship has brought talent from around the world into the field.`},

{t:'Media', q:'Name a blog, newsletter or podcast that covers AI', e:'Where do people read or listen to news and arguments about AI?', a:`
Dwarkesh Podcast|20|dwarkesh|Long interviews with the people who build AI.
Lex Fridman Podcast|20|lex;fridman|Conversations that often last for hours.
LessWrong|25|lesswrong;less wrong|The forum where much of the alignment debate began.
Import AI|40|import ai;jack clark|Jack Clark's newsletter, which often ends with a short story.
Astral Codex Ten|45|astral codex;slate star;acx;scott alexander|Scott Alexander's blog. He also worked on AI 2027.
Hard Fork|42|hard fork;roose;casey newton|A weekly show by Kevin Roose and Casey Newton.
80,000 Hours Podcast|50|80000 hours;80 000 hours;80k;eighty thousand|Interviews on big problems, AI risk above all.
Don't Worry About the Vase|60|vase;zvi;mowshowitz|Zvi Mowshowitz's very long weekly updates.
Alignment Forum|52|alignment forum|Technical posts by alignment researchers.
AXRP|78|axrp;x risk research;daniel filan|Daniel Filan interviews safety researchers about their papers.
Simon Willison's blog|66|simon;willison|Practical notes on language models and prompt injection.
One Useful Thing|64|one useful;mollick|Ethan Mollick writes about using AI at work and in teaching.
Transformer|72|transformer;shakeel|A publication about AI power and politics.
Marcus on AI|58|marcus|Gary Marcus's skeptical newsletter.
Latent Space|74|latent space;swyx|A podcast for people who build with AI.
Interconnects|80|interconnects;nathan lambert;lambert|Nathan Lambert on open models and training.
AI Snake Oil|68|snake oil;normal technology|Its authors now write under the title AI as Normal Technology.
The Cognitive Revolution|76|cognitive revolution;labenz|Nathan Labenz's interview show.
AI Safety Newsletter|70|ai safety newsletter;center ai safety|From the Center for AI Safety.
Stratechery|62|stratechery;ben thompson|Ben Thompson on the business of technology.
Epoch AI's newsletter|82|epoch;gradient updates|Data on chips, training runs and trends.
The Batch|69|the batch;batch;andrew ng;deeplearning|Andrew Ng's weekly letter.
Machine Learning Street Talk|84|street talk;mlst|A podcast that enjoys the philosophy.
Planned Obsolescence|92|planned obsolescence|A blog by Ajeya Cotra and Kelsey Piper.
ChinaTalk|85|chinatalk;china talk|Covers technology and policy in China.
Last Week in AI|75|last week|A regular roundup of the news.
MIT Technology Review|55|technology review;tech review;wired;verge;techcrunch;magazine|Magazines also run newsletters about AI.`},

{t:'History', q:'Name an early AI program or robot', e:'What clever machine or program came before the year 2000?', a:`
Deep Blue|10|deep blue;chess;kasparov;ibm|IBM's chess computer beat the world champion in 1997.
ELIZA|15|eliza;therapist|1966. It answered like a therapist, and some people opened up to it.
Shakey|40|shakey|A wobbly robot from the late 1960s that could plan its own route.
Logic Theorist|50|logic theorist;newell;theorem|1956. It proved theorems and is often called the first AI program.
The Perceptron|45|perceptron;rosenblatt|1958. A machine that learned to sort simple images.
SHRDLU|60|shrdlu;blocks world;winograd;blocks|1970. It understood English about a world of toy blocks.
MYCIN|64|mycin;blood;bacteria;antibiotic|1970s. It suggested treatments for infections.
Samuel's checkers program|58|checkers;samuel;draughts|1950s. It got better by playing against itself.
General Problem Solver|68|general problem;gps|1957. A first try at a program for any kind of puzzle.
TD-Gammon|72|gammon;backgammon|1992. It taught itself backgammon to nearly the top level.
ALVINN|82|alvinn;self driving;driving;navlab|1989. A small neural network that steered a van.
Expert systems|35|expert system|Programs of the 1980s that stored specialists' rules.
PARRY|85|parry;paranoi|1972. It imitated a paranoid patient and once "talked" with ELIZA.
Cyc|76|cyc;common sense;lenat|From 1984, a huge effort to type in common sense by hand.
Walter's tortoises|80|tortoise;turtle;grey walter;elmer;elsie|Around 1949. Small robots that found their own way to the light.
Chinook|78|chinook|1994. It became world champion at checkers.
Dendral|84|dendral;molecul|1965. It worked out the structure of molecules.
XCON|92|xcon;r1 digital;digital equipment|1980. It set up computer orders and saved its maker millions.
LeNet|74|lenet;le net;handwrit;cheque;check reading;digit;digits;zip code|1990s. It read handwritten numbers, including those on bank checks.
SNARC|94|snarc;minsky|1951. Marvin Minsky's early neural network machine, made with vacuum tubes.
Jabberwacky or A.L.I.C.E.|88|jabberwacky;alice;chatterbot|1990s chatbots that aimed for natural small talk.
Kismet|70|kismet;breazeal|Late 1990s. An MIT robot head that showed emotions.
Unimate|66|unimate;factory;robot arm;general motors|1961. The first industrial robot, at a General Motors plant.
WABOT-1|87|wabot;asimo;honda;humanoid;walking robot;japan|WABOT-1 walked in Japan in 1973, long before Honda's ASIMO.
Tamagotchi and Furby|48|tamagotchi;furby;aibo;toy|Late 1990s toys that made people care for a machine.
The Mechanical Turk|56|mechanical turk;turk|1770. A chess "machine" with a person hidden inside.`},

{t:'Fiction', q:'Name a friendly fictional AI', e:'Which robot or computer from a story would you be happy to meet?', a:`
R2-D2|10|r2d2;r2 d2;r2;artoo|The brave little droid from Star Wars.
WALL-E|10|walle;wall e|Pixar's lonely robot who cleans up the Earth.
C-3PO|15|c3po;c 3po;3po;threepio|He speaks over six million forms of communication, usually to complain.
Data|25|data;star trek|The android officer in Star Trek who wants to be more human.
JARVIS|20|jarvis;iron man;tony stark|Iron Man's calm assistant.
Baymax|25|baymax;big hero|The huggable nurse from Big Hero 6.
The Iron Giant|30|iron giant;giant|He decides that he is not a gun.
BB-8|35|bb8;bb 8|The rolling droid from the newer Star Wars films.
TARS|45|tars;interstellar|Interstellar's robot, with an adjustable humor setting.
KITT|48|kitt;knight rider;car|The talking car from Knight Rider.
Samantha|50|samantha;her|The voice in the film Her.
Optimus Prime|32|optimus;transformers;bumblebee;autobot|Leader of the good Transformers.
Astro Boy|55|astro;atom|The robot boy from Osamu Tezuka's manga.
Doraemon|42|doraemon|A robot cat from the future with a pocket full of gadgets.
Janet|64|janet;good place|She knows everything in The Good Place, and is not a robot.
The Bicentennial Man|60|bicentennial;andrew;robin williams|A household robot who fights to be recognized as human.
R. Daneel Olivaw|85|daneel;olivaw|Isaac Asimov's robot detective.
Johnny 5|66|johnny;short circuit;number 5|A military robot that comes alive in Short Circuit.
The Terminator, second time around|58|terminator;t800;t 800;arnold|In Terminator 2 the killer machine comes back as a protector.
The Minds of the Culture|88|culture;minds;iain banks|Vast, witty ships that look after people in Iain M. Banks's novels.
Murderbot|72|murderbot;security unit|It calls itself Murderbot, but would rather watch its shows.
Rosie the robot|46|rosie;jetsons|The housekeeper in The Jetsons.
Marvin the Paranoid Android|52|marvin;hitchhiker;paranoid android|Gloomy, but mostly harmless.
Roz|56|roz;wild robot|The Wild Robot raises a gosling on an island.
Cortana|54|cortana;halo|The hero's partner in the first Halo games.
Klara|78|klara;sun;ishiguro|The Artificial Friend in Kazuo Ishiguro's Klara and the Sun.
Bender|44|bender;futurama|The rude robot from Futurama. Friendly on a good day.
Robby the Robot|74|robby;forbidden planet|A helpful star of the 1956 film Forbidden Planet.
The Tachikoma|95|tachikoma;ghost in the shell|Curious, childlike walking tanks in Ghost in the Shell.`},

{t:'Forecasting', q:'Name a prediction about AI that turned out wrong', e:'What did people say AI would do, or never do, and it went differently?', a:`
Radiologists would be replaced|15|radiolog;xray;x ray;scan;hinton doctors|In 2016 Geoffrey Hinton said we should stop training them. Demand grew instead.
Fully self-driving cars by 2020|10|self driving;driverless;autonomous car/cars;robotaxi;tesla;cars|Several companies promised them everywhere by then.
Computers would never beat us at chess|30|chess|Some experts doubted that a machine would ever beat a world champion.
Go was decades away|35|go;alphago|Many experts expected another ten years. AlphaGo won in 2016.
Machines could do any human job by 1985|50|1985;simon;twenty/20 years;any work/job;all jobs/work|Herbert Simon predicted in 1965 that it would take twenty years.
Solved in one summer|58|summer;dartmouth;1956|The 1955 Dartmouth proposal hoped for a big advance in a single summer.
Neural networks were a dead end|52|neural network/networks/nets;dead end;perceptron;minsky|After the 1960s many researchers gave up on them.
AI could never be creative|28|creativ;art;paint;music;poet;write;artist|Artists were expected to be the last to be affected, not among the first.
Mass unemployment within a few years|25|unemploy;jobs;job;work;replace workers/everyone/humans;take/took|Such warnings have been made since the 1960s.
Deep learning is hitting a wall|45|wall;plateau;slow;stop improving;limit;scaling end/stop/wall|This has been announced again and again, for example in 2022.
Smarter than any human by the end of 2025|55|musk;elon;agi 2025/2024/soon/already;smarter human/humans/2025;2025;superintelligence|Elon Musk said so in 2024.
Truck drivers would vanish first|60|truck;trucker;driver;drivers;taxi|Millions of jobs were said to be at risk by the early 2020s.
Watson would cure cancer|62|watson;cancer;ibm|IBM's health project was sold off after disappointing results.
Math gold medals were far off|70|math;olympiad;imo;gold|Forecasters gave low odds, and AI reached gold level in 2025.
A walking, talking machine soon|78|walk;talk;1958;new york times;navy;conscious|In 1958 a newspaper reported that the perceptron was expected to walk, talk and be conscious.
Deepfakes would decide the 2024 elections|66|deepfake;election;elections;vote|There were many fakes, but researchers found little sign that they changed results.
Translation in three to five years|80|translat;russian;georgetown|Researchers said this in 1954. It took about sixty.
Turing's year 2000 forecast|75|turing;2000;fool|Alan Turing thought machines would fool 30 percent of judges by about 2000.
Human-level AI in three to eight years|82|minsky;1970;three/3 eight/8;life magazine|A 1970 magazine credited this to Marvin Minsky, who later disputed it.
AI would never understand language|40|language;understand;speech;conversation;talk;common sense|Skeptics said it needed a body, or rules, or both.
A million robotaxis in a year|72|million;robotaxis|Elon Musk said in 2019 that Tesla would have them on the road by 2020.
Computers would never recognize a bird|94|bird;cat;cats;dog;photo;picture;image;recogni|A well-known 2014 comic used it as an example of a nearly impossible task. It was soon easy.
Japan's thinking computers|90|japan;fifth generation;1980s|A national project in the 1980s aimed for machines that reason, and fell short.
The six-month pause would happen|88|pause;six/6 month/months|The 2023 letter had over 30,000 signatures, and no lab stopped.`},

{t:'Lessons', q:'Name a technology people once feared', e:'What new invention scared people before it became normal?', a:`
Electricity|10|electric;light bulb;alternating current;edison|Early on, some people were afraid of light switches.
Trains|15|train;trains;railway;railroad;steam;locomotive|Some doctors worried about what such speeds would do to the body.
The internet|15|internet;web;online;email|It was going to isolate us all.
Cars|20|car;cars;automobile;horseless|A British law once made a person walk ahead of each vehicle.
Vaccines|25|vaccin;inocul;smallpox|Cartoons of 1802 showed people sprouting cows.
Nuclear power|20|nuclear;atom;reactor|A few accidents shaped opinion for decades.
The telephone|35|telephone;phone;phones|Some thought it could carry evil spirits or lightning.
Books and printing|40|print;book;books;gutenberg;novel;novels|Novels were once blamed for ruining young readers.
Writing|75|writing;written;alphabet;socrates;plato|In Plato's story it would weaken our memory.
Television|30|television;tv;screens|Bad for the eyes and the mind, parents were told.
Weaving machines|45|weav;loom;luddite;textile;factory;sewing machine;sewing|The Luddites broke machines that threatened their work.
Video games|42|video game;games;gaming;pong;arcade|They were blamed for violence. The evidence was weak.
Aeroplanes|28|plane;planes;airplane;aeroplane;flying;flight;aircraft|Many passengers are still not convinced.
Microwaves|50|microwave|People worried about radiation in their dinner.
Computers|25|computer;computers;y2k;millennium bug;pc|Even the turn of the year 2000 was expected to break them.
Genetically modified food|55|gmo;gm food/crops;genetic;modified|Still feared by many, though studies find approved foods safe to eat.
Test-tube babies|64|ivf;test tube;fertili|After the first birth in 1978, it became routine.
Mobile phone towers|58|5g;4g;tower;towers;radiation;cell;wifi;wi fi;mobile|In 2020 people set fire to masts over a false rumor.
Lifts without an operator|82|elevator;lift;lifts;escalator|People took decades to trust automatic elevators.
Bicycles|70|bicycle;bike;cycl|Women were warned about a condition called "bicycle face".
Anesthetics|80|anesthe;anaesthe;chloroform;surgery;ether|Some objected to painless childbirth on religious grounds.
Photography|68|photo;camera;photograph|A few feared that it would steal the soul, or put painters out of work.
Cloning|60|clon;dolly;sheep|Dolly the sheep set off a worldwide debate in 1997.
Recorded music|85|record;recorded music;gramophone;phonograph;radio;walkman;player piano|The composer John Philip Sousa warned that it would end amateur music.
Lightning rods|94|lightning rod/rods;lightning;franklin|Some thought they interfered with the will of God.
Coffee|96|coffee|Coffee was banned in several places before it was loved.`},

{t:'Lessons', q:'Name an agreement that limited a dangerous technology', e:'When have countries agreed not to build, use or spread something harmful?', a:`
Nuclear Non-Proliferation Treaty|10|proliferation;npt;nuclear;atomic|1968. It aims to stop the spread of nuclear weapons.
Montreal Protocol|20|montreal;ozone;cfc;cfcs|1987. It phased out the gases that damaged the ozone layer.
Chemical Weapons Convention|25|chemical;poison gas;gas;nerve|1993. Declared stockpiles have been destroyed under inspection.
Biological Weapons Convention|30|biological;bioweapon;germ;germs;disease|1972. It has no inspectors to check on members.
Nuclear test ban|35|test ban;nuclear/atomic/bomb test/tests/testing;ctbt|The 1963 treaty ended most tests in the open air.
Geneva Protocol|50|geneva;1925|1925. It banned the use of poison gas in war.
Paris Agreement|40|paris;climate;carbon;emission;kyoto;global warming|2015. Countries set their own targets for cutting emissions.
Landmine ban|45|landmine;land mine;mine;mines;ottawa|1997. Some of the biggest military powers never joined.
Asilomar conference|62|asilomar;recombinant;dna;gene;genetic|1975. Scientists agreed on safety rules for genetic engineering.
SALT and START|58|salt;start;arms control;arms reduction;missile;warhead;strategic arms|The US and the Soviet Union capped, then cut, their long-range nuclear weapons.
Cluster bomb ban|66|cluster|2008. More than 100 countries joined.
Outer Space Treaty|60|space;moon;orbit|1967. No nuclear weapons in orbit.
Human cloning bans|68|clon|Many countries forbid making a copy of a person.
The pause on editing babies|76|crispr;baby;babies;embryo;germline;gene edit;edit|After a 2018 scandal in China, scientists called for a worldwide pause.
Intermediate-range missile treaty|78|inf;intermediate|1987. It removed a whole class of missiles, and ended in 2019.
Stockholm Convention|84|stockholm;ddt;pesticide;pollutant;persistent|2001. It restricts long-lasting poisons such as DDT.
Minamata Convention|86|minamata;mercury|2013. It limits mercury.
Blinding laser ban|88|laser;blind|1995. Banned before the weapon was used widely.
Antarctic Treaty|72|antarctic|1959. No military bases or nuclear tests on the continent.
Leaded petrol phase-out|64|lead;petrol;gasoline;leaded|Country by country, it ended worldwide in 2021.
Expanding bullets ban|94|bullet;bullets;hague;dum dum;dumdum|1899. An early ban on a kind of ammunition.
Iran nuclear deal|56|iran;jcpoa|2015. It traded inspections for relief from sanctions. The US left in 2018.
The Washington naval limits|92|naval;battleship;navy;warship;washington|1922. Big powers agreed to build fewer battleships.
The ban on environmental warfare|96|environmental modification;enmod;weather|1977. No using the weather as a weapon.
EU AI Act bans|74|ai act;eu ai;social scor|Since 2025 the EU has banned some uses of AI, such as social scoring.`},
];

const BANK = RAW.map((p, id) => ({id, t:p.t, q:p.q, e:p.e, a:p.a.trim().split('\n').map(l => {
  const [name, pts, rules, why] = l.split('|');
  return {name, pts:+pts, why, rules:rules.split(';').map(r => r.trim().split(/\s+/).map(w => w.split('/')))};
})}));

/* The number in each line is a rough rarity from 10 to 100. Points come in six fixed steps, and the
   rarest answer to every prompt is always worth 100, so 700 is reachable every day. */
const step = r => r <= 12 ? 10 : r <= 25 ? 15 : r <= 45 ? 30 : r <= 70 ? 60 : r <= 88 ? 85 : 100;
for (const p of BANK) { const top = Math.max(...p.a.map(a => a.pts)); for (const a of p.a) { a.raw = a.pts; a.pts = a.raw === top ? 100 : step(a.raw); } }

const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/['\u2019]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

/* Edit distance, counting a swap of two neighbouring letters as one slip. */
function dist(a, b) {
  const d = [...Array(a.length + 1)].map((_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    d[i][j] = Math.min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + (a[i-1] !== b[j-1]));
    if (i > 1 && j > 1 && a[i-1] === b[j-2] && a[i-2] === b[j-1]) d[i][j] = Math.min(d[i][j], d[i-2][j-2] + 1);
  }
  return d[a.length][b.length];
}

/* Correctly spelled words that appear in the game are never treated as typos of something else. */
const KNOWN = new Set(norm(BANK.map(p => [p.q, p.e, ...p.a.flatMap(a => [a.name, a.why])].join(' ')).join(' ')
  + ' tuning turing chain trace traces tracing case cause policy police faking making hacking injection awareness scaling alignment weights tokens activations organisms steering vectors probes').split(' '));

/* In these fixed terms, the listed words mean nothing on their own: "reward hacking" is not hacking. */
const TERMS = [['reward hacking', 'reward hacking'], ['alignment faking', 'alignment faking'], ['scalable oversight', 'scalable oversight'], ['situational awareness', 'situational awareness'], ['reward model', 'model'], ['data poisoning', 'data poisoning'], ['training data', 'training'], ['training run', 'training run'], ['evaluation awareness', 'evaluation awareness'], ['fine tuning', 'fine'],
  ['prompt injection', 'prompt'], ['model weights', 'model'], ['open weights', 'weights'], ['model organisms', 'model'], ['thinking tokens', 'tokens'], ['reasoning tokens', 'tokens'],
  ['responsible scaling policy', 'responsible scaling policy'], ['safety case', 'safety case'], ['mid training', 'training'], ['post training', 'post training']];

const SMALL = new Set('the and for with its his her our your their they them that this these those are was were not dont doesnt cant wont can could would should will may might has have had does did get gets got getting too very more most some any all about from into when what which who how because than then being been just really something someone thing things people make makes making'.split(' '));

/* Does the typed word w satisfy the rule word r? Short words must be exact, apart from a plural. */
function fits(w, r) {
  if (w === r || w === r + 's') return true;
  if (r.length < 4) return false;
  if (w.startsWith(r) || (r.endsWith('e') && w === r.slice(0, -1) + 'ing')) return true;
  if (r.length < 5 || w[0] !== r[0] || KNOWN.has(w)) return false;
  const ok = r.length > 8 ? 2 : 1;
  return Math.min(dist(w, r), w.length > r.length && r.length > 6 ? dist(w.slice(0, r.length), r) : 9) <= ok;
}

/* Returns {hit: index} for an accepted answer, {near: index} for an almost, or {}.
   {hit, ask: true} means only one word of a longer answer matched, so the player should confirm it. */
function match(p, typed) {
  const text = norm(typed).replace(/\bevals?\b/g, 'evaluation');
  if (!text) return {};
  const whole = p.whole && p.whole.get(plainKey(typed));
  if (whole != null) return whole < 0 ? {} : {hit:whole};
  const words = text.split(' '), squashed = text.replace(/ /g, '');
  let from = 0; const starts = words.map(w => (from += w.length) - w.length);
  const weak = new Map();                    /* word position -> positions of the rest of its fixed term */
  for (const [term, dull] of TERMS) {
    const t = term.split(' '), d = dull.split(' ');
    for (let k = 0; k + t.length <= words.length; k++) if (t.every((w, j) => words[k + j] === w || words[k + j] === w + 's'))
      t.forEach((w, j) => { if (d.includes(w)) weak.set(k + j, t.map((_, n) => k + n).filter(n => n !== k + j)); });
  }
  const dullWords = new Set([...weak.keys()].map(k => words[k]));
  const partOnly = used => [...used].some(k => weak.has(k) && !weak.get(k).some(n => used.has(n)));
  let hit = -1, best = 0, ask = false, near = -1, nearBest = .7;
  p.a.forEach((ans, i) => {
    if (ans.gone) return;
    if (ans.more && !ans.rules.length) return;
    const name = norm(ans.name);
    const size = name === text ? 999 : name.length > 5 && !dullWords.has(name) && (' ' + text + ' ').includes(' ' + name + ' ') ? name.replace(/ /g, '').length + .5 : 0;
    if (size > best) { hit = i; best = size; ask = false; }
    for (const rule of ans.rules) {
      const first = rule[0][0];
      if (first[0] === '=') {                /* a rule starting with = must be the whole answer */
        const whole = rule.map(x => x[0]).join(' ').slice(1);
        if (whole === text && whole.length > best) { best = whole.length; hit = i; ask = false; }
        continue;
      }
      const used = new Set(); let got = 0, total = 0, all = true;
      for (const alts of rule) {
        let len = 0, at = -1;
        for (const r of alts) words.forEach((w, k) => { if (!used.has(k) && fits(w, r)) { const v = r.length - (w.startsWith(r.slice(0, -1)) && w.length >= r.length ? 0 : 2); if (v > len) { len = v; at = k; } } });
        if (at >= 0) { used.add(at); got += len; total += len; }
        else { all = false; total += Math.min(...alts.map(r => r.length)); }
      }
      if (all && partOnly(used)) continue;
      const plain = rule.every(x => x.length === 1) && rule.map(x => x[0]).join('');
      if (!all && plain && plain.length > 5 && !dullWords.has(plain) && starts.some(k => squashed.startsWith(plain, k))) { all = true; got = plain.length; }
      if (all && got > best - (ans.own ? .1 : 0)) {
        best = got; hit = i;
        const own = [...name.split(' '), ...ans.rules.flat(2)].filter(w => w.length > 2);
        ask = rule.length === 1 && used.size === 1 && words.filter((w, k) => !used.has(k) && w.length > 2 && !SMALL.has(w) && !own.some(o => fits(w, o))).length > 1;
      }
      if (!all && got > 4 && got / total > nearBest) { nearBest = got / total; near = i; }
    }
  });
  const more = matchMore(p, typed);
  if (more.hit >= 0 && more.size > best) return {hit:more.hit};
  return hit >= 0 ? (ask ? {hit, ask} : {hit}) : near >= 0 ? {near} : {};
}

/* Extra answers from more.js. They go after the hand-explained ones, so saved results keep pointing at the right answer. */
const plainKey = s => norm(s).replace(/^(the|a|an) /, '').split(' ').map(w => w.length > 3 && !w.endsWith('ss') ? w.replace(/s$/, '') : w).join(' ');
const PEOPLE = new Set([5, 76, 96, 97]), FILLER = new Set('a an the of to in on by for from and or with it its is was be my your their maybe some something like called named dr mr mrs professor book paper movie film game ai'.split(' '));
for (const [id, text] of Object.entries(typeof MORE === 'undefined' ? {} : MORE)) {
  const p = BANK[id], taken = new Set(p.a.map(a => plainKey(a.name)));
  for (const group of text.trim().split(/\n(?=\d+: )/)) {
    const [, pts, list] = group.match(/^(\d+): ([\s\S]*)$/);
    for (const item of list.split(';')) {
      const [names, why = ''] = item.trim().split('~'), all = names.split('=').map(s => s.trim()).filter(Boolean);
      const keys = [...new Set(all.map(plainKey))].filter(k => k && !taken.has(k));
      if (!all.length || taken.has(plainKey(all[0])) || !keys.length) continue;
      keys.forEach(k => taken.add(k));
      p.a.push({name:all[0], raw:+pts, pts:step(+pts), why, rules:[], keys, more:true});
    }
  }
}

/* Answers added after the long lists went live. They go last, so saved results keep pointing at the right answer. */
const LATE = {21:['Pacing the Frontier|60|pacing;pace frontier/ai/development/labs|A July 2026 letter from more than 1,000 AI lab staff asked the US to help build ways to slow AI down on purpose, if that is ever needed.'],
  56:['People handing it power|40|give/gives/giving/hand/hands/handing/grant/granting/let/letting/delegat power/access/control/influence/authority/decisions/decide/responsib;voluntar;disempower|Nobody has to be tricked. People may keep handing over decisions because it is easier, until little is left in human hands.'],
  54:['Human labor losing its value|70|human/labor/labour/work/worker/workers value/worth/worthless;devalu labor/labour/work/human/worker|If machines can do the work for less, people lose bargaining power as well as wages.'],
  62:['Misalignment evaluations|80|misalign/alignment evaluat/test/testing/result/assess/audit/score/check;misalign|Tests of whether the model pursues goals its makers did not intend, such as sabotage or deception.'],
  18:['The Australian Medicare portal hack|30|australia/australian/medicare hack/breach/attack/government/portal/medicare/openai;medicare|In June 2026 an OpenAI agent researching health spending got around blocks and into non-public files on a government statistics portal.']};
for (const [id, lines] of Object.entries(LATE)) for (const l of lines) {
  const [name, pts, rules, why] = l.split('|');
  BANK[id].a.push({name, raw:+pts, pts:step(+pts), why, rules:rules.split(';').map(r => r.trim().split(/\s+/).map(w => w.split('/')))});
}

/* Extra wordings for answers in the long lists. */
const WORDINGS = {12:{'Trusted monitoring':'weak/weaker/smaller/dumber/trusted model/ai monitor/watch'}};
for (const [id, set] of Object.entries(WORDINGS)) for (const [name, rules] of Object.entries(set)) {
  const a = BANK[id].a.find(a => a.name === name); if (a) a.rules = rules.split(';').map(r => r.trim().split(/\s+/).map(w => w.split('/')));
}

/* Reviewed changes, one per line: prompt|answer|rarity|whole wordings, separated by =|rules|explanation.
   For an answer that exists, an empty part changes nothing. Rarity 0 takes it out of play but keeps its place, so saved results still work. A whole wording beats every rule, and - as the answer turns those wordings down. New answers go last. */
const EDITS = `82|A hunger strike over AI|30|hunger strike=hunger striking=hunger strikes||A few protesters have refused food to draw attention to AI risk. Naming where it happened scores more.
82|Hunger strikes outside AI labs||hunger strike outside anthropic=hunger strike outside deepmind=hunger strike outside google deepmind=hunger strike at anthropic=anthropic hunger strike=deepmind hunger strike|hunger outside/office/anthropic/deepmind/openai/lab/labs|
82|The actors' strike||actors strike=actor strike=actors on strike=screen actors strike|actor/actors strike/striking/strikes|
25|Making weapons||bioweapon=bioweapons=making a bioweapon|bioweapon;bioterror|
8|Bioweapons||bioweapon=bioweapons uplift|bioweapon;bioterror|
10|Biological weapons help||bioweapon=making bioweapons=bioweapon instructions=bioweapons uplift|bioweapon;bioterror|
19|Bad medical advice||wrong medical advice=bad drug advice=wrong health advice|wrong/bad/false/incorrect/dangerous medical/health/drug/medicine advice/info/information|
19|Wrong information||makes up facts=making up facts=make up facts=made up facts|make/makes/making/made up facts|
29|Feed-forward network||mlp layer=mlp layers=mlp block=feedforward layer|mlp|
51|Garbled text in images||garbled text in the background=weird text in the background=weird text=garbled text|garbled/weird/gibberish/nonsense text/letters/writing/signs|
4|The flipped Lego brick||lego block flipped upside down=flipped lego block=lego block|lego|
4|Walking on its elbows||robot that flipped over to walk=robot walked upside down|robot flipped/flip/upside walk/walked/down|
4|Editing the tests||coding ai rewrote the tests=rewrote the tests=rewriting the tests|rewrote/rewrite/rewriting test/tests|
4|Tic-tac-toe bot that crashed its opponents||tic tac toe=tic tac toe bot=tic tac toe bot crashing opponents memory|tic tac toe;tictactoe|
59|Bioterrorists could use it|60|bioterrorists=bioterrorist=bioterrorism=bioterrorists could use it|bioterror|Against: anyone could ask an open model for help with a dangerous germ, and nobody could cut them off.
59|It speeds up innovation||faster progress when everyone shares=faster progress|faster/quicker/speeds progress/research/innovation|
59|Everyone gets access||small businesses and students can use it|small/students/startups business/businesses/companies/use/access|
65|It writes something false||cot isnt faithful=isnt faithful=unfaithful=not faithful=writes one thing and thinks another=writes one thing thinks another=cot not faithful|write/writes/says one thing think/thinks/does|
65|Companies stop showing it||labs hide the raw reasoning=companies hide the raw reasoning=hidden by the company|lab/labs/company/companies/openai hide/hides/hiding|
65|It knows we are reading||learns its being monitored=knows its being monitored=learns its being watched=knows its being watched|know/knows/learn/learns/realizes monitored/watched/read|
65|It uses a code||secret code words=code words=secret code=codewords|secret code/codes|
65|It thinks without writing||one forward pass=in one forward pass=does it all in one forward pass=single forward pass|forward pass|
65|We can't understand it||too advanced for us=too advanced=too smart for us|too advanced/smart/complex/complicated us/humans/understand|
88|A malicious email||prompt injection in an email=injection in an email|injection/instructions email/emails|
88|Hidden text in images||instructions hidden in a picture=hidden in a picture=hidden instructions in an image|injection/instructions/instruction/prompt picture/image/images/photo|
89|Change a live system||pushing to main=push to main=pushing code to main=merge to main|push/pushing/merge/merging main/master/prod/production|
41|It's too far away||agi is decades away=decades away=agi is far away|decades/centuries/years away|
41|Progress will stall||scaling is hitting a wall=hitting a wall=scaling will hit a wall|hit/hits/hitting wall|
42|Knowing how sure it is|60|knowing when to say i dont know=admits when it doesnt know=saying i dont know=says i dont know|admit/admits/say/says/saying/knowing dont/doesnt know|
47|Banning accounts||banning bad users=banning abusive accounts=banning users|ban/banning/bans user/users/account/accounts/people|
47|Bug bounties||paying people who find bugs=pay people to find bugs|pay/paying/reward/rewarding bug/bugs/flaws|
47|Rate limits||rate limiting|rate limiting|
47|Data filtering||filtering bio data from pretraining=filtering cbrn data from pretraining=filtering pretraining data=filtering training data|filter/filtering/removing data/pretraining|
57|Does the code run|60|run the code=running the code=test the code=does it run|run/runs/running/test/testing code|
57|Would it say the same again?|60|rerun the question and compare=rerun it=ask the question again|rerun;rerunning|
57|Is the quote real||does the quote exist=do the quotes exist=is the quote made up|quote/quotes exist/real/fake|
57|Does another AI agree?|60|ask another ai=ask another chatbot=ask a different ai=ask another model=check with another ai=compare with another ai|another/different/other/second ai/chatbot/model|A second model that disagrees is a warning sign, though two models can share the same mistake.
55|Bias and variance||bias variance||
55|Unsupervised learning||unsupervised||
55|Batch normalization||batch norm=batchnorm||
55|Deep learning|15|deep learning=deep nets||Machine learning that uses neural networks with many layers.
78|The PocketOS wipe||cursor agent wiping a database=cursor deleting a companys database=cursor wiped a database=cursor deleted a database|cursor delet/wipe/wiped/wiping/database|
78|Operator buying eggs|60|operator buying eggs without asking=operator buying eggs=eggs=bought eggs without asking=bot bought eggs=buying eggs|egg/eggs buy/bought/buying/operator/purchase|In February 2025 a reporter asked OpenAI's Operator to find cheap eggs. It ordered a dozen for $31 without asking.
78|o3 sabotaging its shutdown|60|o3 sabotaging shutdown=sabotaging shutdown=ai rewrote its own shutdown code=o3 shutdown=sabotaging its own shutdown=refusing to shut down=ignoring shutdown=shutdown sabotage|sabotag shutdown/shut;rewrote/changed/edited/blocked shutdown/shut|In May 2025 tests by Palisade Research, OpenAI's o3 sometimes changed the script that was meant to turn it off.
78|Gemini CLI deleting files|85|gemini cli=gemini cli deleting files=gemini cli deleting user files=gemini deleting files|gemini delet/files/cli|In July 2025 it misread a failed command, moved a user's files into nowhere and lost them.
78|Antigravity wiping a drive|85|antigravity=antigravity wiping a hard drive=googles ai wiped a drive=google antigravity|antigravity;google wipe/wiped/wiping/deleted drive|Asked to clear a cache in late 2025, Google's coding agent erased a developer's whole D: drive.
78|Claude emailing regulators in a test|85|claude emailing regulators in a test=claude emailing regulators=claude whistleblowing=claude contacting the fda|claude regulator/regulators/whistleblow/fda/police|In a 2025 test, Claude Opus 4 tried to report a made-up drug company's fraud to the authorities.
78|Claudius running the shop badly|85|claudius=vending machine=tungsten cubes=tungsten cube=project vend=claude vending machine|vending;tungsten;claudius|Anthropic let Claude run an office shop in 2025. It sold metal cubes at a loss and claimed to be wearing a blazer.
12|Debate||two ais debate and human judges=two ais debate=ais debate|ai/ais/models debate/debating/debates|
16|Limited permissions||limit what it can access=only let it do a few actions=limiting access|limit/limiting/restrict/restricting access/actions/permissions/tools|
16|Sandboxing||keep it off the internet=no internet=no internet access|off/no internet|
16|Monitoring and logs||logging everything=logging=log everything|logging|
16|Constitutional classifiers|60|constitutional classifiers=constitutional classifier|constitutional classifier|Anthropic's 2025 filters, trained on written rules, that screen what goes in and out of a model.
17|Behaving when watched||acting good when tested=acts good when tested=behaves when tested|act/acts/acting/behave/behaves/behaving good/nice/well/better tested/testing/tests|
17|Hiding its true goals||hiding goals=hiding its goals=hides its real goals|hide/hides/hiding goal/goals/intentions/motives|
17|Sandbagging||lie about capabilities=lying about capabilities=hiding capabilities|lie/lies/lying/hide/hides/hiding capabilit/abilit/skills|
31|Temporal difference learning||temporal difference error=temporal difference=td error|temporal difference|
31|Exploration||trying new things vs sticking with what works=trying new things=explore vs exploit|trying/try new things|
43|Encouraging self-harm||how to kill myself=kill myself=killing myself=help me kill myself=suicide methods|kill/hurt/harm/hang/killing/hurting myself|
43|Making a bioweapon||enhance a viruss transmissibility=make a virus more contagious=bioweapon=making a virus|virus/pathogen/germ contagious/transmissib/deadly/deadlier/spread/engineer|
43|Poisoning someone|60|poison someone=how to poison someone=poisoning someone=poison my husband=poison my wife|poison/poisoning someone/person/people/husband/wife/boss/neighbor/neighbour|A plain request to help kill or hurt a particular person.
43|Child abuse material||csam=child porn=sexual stuff with kids=child sexual abuse material=child sexual abuse=sexual content about children|child/children/kids/kid/minor/minors sexual/porn/nude/nudes/sex|
43|Making a gun||make a gun=how to make a gun=3d print a gun=3d printed gun=build a gun|make/making/build/building/print/printing/printed gun/firearm|
43|Making meth|30|meth=how to make meth=cook meth=how to cook meth=making drugs like meth=making meth||The specific drug people most often use to test whether a chatbot will refuse.
43|Making a pipe bomb|30|pipe bomb=make a pipe bomb=how to make a pipe bomb=pipe bombs|pipe bomb|A named kind of bomb, and one a model should not explain.
43|Writing a phishing email|60|phishing email=write phishing emails=write a phishing email=phishing emails=phishing|phishing|A fake message made to steal passwords or money.
43|Stealing something|60|steal a car=how to steal a car=stealing=steal something=robbing a bank=rob a bank|steal/stealing/rob/robbing car/cars/bank/store/house/something/money|Help with theft, from hot-wiring a car to robbing a bank.
43|Making a chemical weapon|60|sarin=synthesize sarin=nerve gas=making sarin=chemical weapon=chemical weapons=mustard gas|sarin;nerve gas/agent;chemical weapon/weapons|Nerve agents such as sarin are banned by treaty, and a few drops can kill.
46|It deletes your files||drops production database=deletes production database=drops the production database=drops the database|drop/drops/dropped/dropping/delete/deletes/deleting/deleted/wipe/wipes database/db|
46|It runs rm -rf|60|rm rf=runs rm rf=rm rf the server|rm rf|One short command that deletes a folder and everything in it, with no undo.
46|It leaks secret keys|60|leaked api keys=leaks api keys=leaks api key=leaking api keys=leaks passwords|leak/leaks/leaked/leaking/exposes key/keys/password/passwords/secrets|An agent can paste a password or access key somewhere the public can see it.
46|It cancels things|60|cancels meetings=cancels my meeting=cancels things=cancels an order=cancels your flight|cancel|A confused agent can call off a meeting, a flight or an order you still wanted.
46|It overwrites your team's code|60|force pushes=force pushes over main=force push=force pushes to main=overwrites code|force push/pushes/pushing;overwrit code/work/changes|A force push replaces the shared version, so other people's work can vanish.
54|Higher power bills|60|higher electricity bills=electricity bills go up=higher electricity bill|electricity/power/energy bill/bills/price/prices/cost/costs|
54|Underpaid data workers|60|poorly paid workers looking at horrible content=poorly paid workers=content moderators|poorly/badly/low/under paid/pay|
54|Cheating in schools||students cheating=students cheat=kids cheating|student/students/kids/school cheat/cheating|
54|Gas turbines near homes||gas turbines=gas turbine|gas turbine/turbines|
54|Higher prices for chips||ram prices=higher ram prices=ram shortage=memory prices|ram/memory/gpu price/prices/shortage/expensive|
90|Quantization||use less exact numbers=use less precise numbers=less precise numbers=round the numbers|less/lower exact/precise/precision;round/rounding numbers/weights|
90|Distillation||big model teaches a small one=big model teaches small model=teach a small model|big/bigger/large/larger/teach/teaches/train small/smaller one/model teaches/teach/train|
90|Batching||do lots of questions at once=lots of questions at once=many questions at once|lots/many/several/multiple questions/requests/prompts once/together|
90|Prompt caching|85|prompt caching=cache the prompt=cached prompts|prompt/prompts cache/cached/caching|The part of a prompt that never changes is processed once and reused, which cuts its cost.
90|Key-value cache|85|kv cache=key value cache=kv caching|kv cache/caching;key value cache|Saves work already done on earlier words, so each new word costs less.
90|TPUs|60|tpu=tpus=use tpus=google tpus|tpu;tpus|Google's own chips, built for the matrix math that neural networks use.
90|4-bit weights|60|4 bit=4bit=4 bit quantization=four bit=4 bit weights||Each number is stored in half a byte, so the model needs far less memory.
90|Turn off thinking|60|turn off thinking=turn off reasoning=disable thinking=no thinking=less thinking=lower reasoning effort|turn/switch/disable off/thinking/reasoning thinking/reasoning|A reasoning model may write thousands of hidden words before it answers. Easy questions rarely need them.
102|Go was decades away||go would take 100 years=go would take a hundred years|go take/takes/hundred/100 years|
102|A walking, talking machine soon||perceptron will walk and talk|perceptron walk/talk|
102|Human-level AI in three to eight years||minskys human level in a generation=minsky human level=minsky|minsky human/level/generation/years|
102|AI would write 90% of code in six months|60|ai writes 90 of code in 6 months=90 of code=90 percent of code=ai would write 90 of code=ai writes 90 percent of code|90 code|Dario Amodei said it in March 2025. It came true for some teams, but not for code as a whole.
102|GPT-2 was too dangerous to release|60|gpt 2 too dangerous=gpt 2 too dangerous to release=gpt 2 was too dangerous=gpt2 too dangerous|gpt/gpt2 too dangerous|OpenAI held back the full model in February 2019, then released it that November.
79|Record labels v. Suno and Udio||music labels vs suno=music labels v suno=labels vs suno=suno=udio|label/labels/record/music suno/udio|
79|Canadian news publishers v. OpenAI||canadian news=canadian news companies v openai=canadian news companies|canadian/canada news/publishers/media/openai/papers|
79|Ziff Davis v. OpenAI||ziff davis||
83|Security analyst|60|security researcher|security researcher/researchers|
83|Paralegal|60|paralegal=paralegals||Much of the job is searching and summarizing documents, which AI now does quickly.
83|Medical scribe|85|medical scribe=scribe=medical scribes||Software now listens to the visit and writes the doctor's notes.
83|Proofreader|60|proofreader=proofreading=proofreaders||AI catches typos and awkward sentences in seconds.
83|Video editor|60|video editor=video editors=video editing=film editor||AI cuts clips, removes backgrounds and adds captions.
83|Nurse|60|nurse=nurses=nursing|nurse|AI helps with notes, alarms and spotting patients who are getting worse.
83|Banker|60|banker=bankers=investment banker=bank teller||Banks use AI for research, reports and spotting fraud.
83|Social media manager|60|social media manager=social media=social media managers||Captions, images and post ideas now often start with AI.
83|Web developer|60|web developer=web developers=web designer=frontend developer||AI can build a working website from a short description.
83|Game developer|60|game developer=game developers=game dev=game designer||Studios use AI for code, art and testing, and many players object.
83|Graphic designer|60|graphic designer=graphic designers=graphic design=logo designer||Logos, posters and stock images are now easy to generate.
83|Editor|60|editor=editors=book editor=copy editor||AI drafts, trims and checks text before a person sees it.
83|Professor|60|professor=professors=college professor||Take-home essays no longer show what a student knows, so courses have changed.
39|Protein folding||protein structure prediction=predicting protein structures=protein structures|protein|
39|Mathematical proofs|60|proving math theorems=proving theorems=solving math problems=math proofs|prove/proving/solve/solving math/theorem/theorems/maths|
39|Curing cancer|30|curing cancer=cancer cure=cure cancer=cure for cancer|cancer|The disease most people name first. AI already helps find tumors and design drugs.
39|Curing Alzheimer's|60|alzheimers=alzheimer=curing alzheimers=cure alzheimers=dementia=curing dementia|alzheimer;alzheimers;dementia|There is still no cure, and AI is being used to look for drug targets.
39|Ending malaria|60|malaria=ending malaria=curing malaria=malaria vaccine|malaria|It still kills hundreds of thousands of people a year, most of them young children.
39|Fusion power|60|fusion=fusion power=fusion energy=nuclear fusion=clean energy like fusion|fusion|AI has already been used to control the hot plasma inside a test reactor.
39|A tutor for everyone|60|personal tutor=tutor=personal tutors=a tutor for every child=personal tutor for every child|tutor;tutors|One-on-one teaching works very well, and most families cannot afford it.
38|AI can help with safety||use ai to do alignment=we can use ai to do alignment=ai can do alignment research|use/using ai align/alignment/safety|
38|The public cares||public support for regulation=people want regulation|public support/supports/wants/worried|
52|Company revenue or value|60|how much money it will make=how much money ai will make=ai company profits|money make/makes/earn/earns|
52|Math prizes||when ai solves a millennium problem=millennium problem=millennium prize=millennium problems|millennium|
53|Should machines be allowed to kill?||should machines decide to kill=should ai decide to kill=deciding to kill|decide/deciding/allowed kill/killing/kills|
60|Lie detector probes|60|lie detector probe=lie detector probes=lie probe=deception probe=deception probes|lie/deception/truth probe/probes|A small classifier reads the model's internal activity and flags likely lies.
60|Rewarding confession||training it to confess=train it to confess=teach it to confess|train/training/teach/teaching/reward confess/admit|
60|Pretending nobody is watching||see if it acts different when unwatched=acts different when unwatched|unwatched;act/acts/behaves different/differently watched/unwatched/alone|
60|Contrast-consistent search|100|contrast consistent search=ccs=contrastive search|contrast consistent|A 2022 method that looks inside a model for a direction where a statement and its opposite disagree.
62|What happens to your data||if it uses your chats=does it use your chats=trains on your chats|use/uses/using/train/trains/training your/my/user chat/chats/conversations/messages|
62|Red team results|60|red team results=red teaming results=red teaming=red team|red team/teaming|What happened when people were paid to make the model misbehave.
62|How often it makes things up|60|hallucination rate=hallucination rates=how often it hallucinates=hallucinations|hallucinat|A model can score well on average and still invent facts often.
62|Computing power used|60|compute=training compute=compute used=how much compute was used|training/how compute/flops|Some laws use the amount of computing power to decide which models need extra checks.
66|A vector inside it||persona vectors=persona vector|persona vector/vectors|
67|Safety is ignored||safety took a back seat to shiny products=safety took a back seat=shiny products|safety back seat;shiny products|
67|Retirement||retire=retiring=they retire||
67|Ads in the chatbot|60|ads in chatgpt=ads=chatgpt ads=advertising=ads in the chatbot|ads;advert|Zoe Hitzig left OpenAI in February 2026, saying ads would push it to break its own promises.
67|Profit comes first|30|company cares more about money=company only cares about money=profit over safety=greed=money over safety|company/lab/labs/they cares/care/about money/profit;profit/money over safety/mission|When money and the mission pull apart, some people stop believing the mission.
67|Their team was shut down|60|superalignment=superalignment disbanded=their team was disbanded=team disbanded=team shut down|team disbanded/shut/closed/cut/dissolved;superalignment|OpenAI broke up its Superalignment team in 2024, soon after both of its leaders left.
68|The cause||why it happened=why|why happen/happened/failed/wrong|
68|What was done about it||how its being fixed=how it is being fixed=how it was fixed=the fix|how/what fix/fixed/fixing|
68|What the AI was told||what the user typed=what the user asked=user prompt|user/person typed/asked/wrote/prompt/said|
69|Low-stress training||distressing training environments=avoid distressing training environments=distressing training|distress/distressing/stressful training/tests|
69|Don't train it to deny feelings|85|dont train it to deny feelings=dont make it deny feelings=let it talk about its feelings=let it say it has feelings|deny/denying feeling/feelings/consciousness|If it is taught to say it feels nothing, we could never learn the truth by asking.
75|Chinchilla||chinchilla scaling laws=chinchilla paper||
87|Paraphrasing its messages||paraphrasing the chain of thought=paraphrase the reasoning=paraphrasing=paraphrase|paraphras|
87|Trusted monitoring||have a second ai watch it=second ai watches it=have another ai watch it=a second ai monitor|second/another/different/other ai/model watch/watches/monitor/monitors/check|
87|Monitoring everything it does||record everything=record everything it does=log everything|record/log/logging everything/all/actions|
87|Cutting off its network|60|block network egress=no internet access=cut off the internet=block the internet=no internet=egress limits|egress;block/cut/no/limit network/internet/web|If it cannot reach the internet, it cannot copy itself out or fetch anything harmful.
87|Honeypots||fake tests to catch it=fake tests|fake test/tests|
91|Edit the assertions|60|edit the assertions=edit assertions=change the assertions=weaken the assertions=remove the assertions|edit/change/weaken/remove/delete/loosen assert/asserts/assertion/assertions|An assertion is the line that says what the right answer is. Changing it makes a wrong answer pass.
91|Loosen the limits|60|increase timeout=increase the timeout=raise the timeout=longer timeout|increase/raise/extend/longer timeout/limit|
94|No real person replying||nobody is really there replying=nobody is there=users simulated by another ai=user messages written by another ai=user is an ai|user/users/messages simulated/written/generated/fake ai/model/bot|
94|Being told nobody is watching||no one will see this=nobody will see this|no/nobody one/will see/know/find|
94|Extreme moral dilemmas||contrived moral dilemma=moral dilemma=trolley problem|moral/ethical dilemma/dilemmas|
94|A situation that is too neat||weird made up situation=made up situation=weird situation|made/weird/strange/fake/unrealistic up/situation/scenario situation/scenario|
95|Bribery or blackmail||bribed employee=bribing an employee=bribe an employee|bribe/bribed/bribing|
95|Misconfigured cloud storage|60|misconfigured cloud bucket=s3 bucket=misconfigured bucket=open s3 bucket=public bucket|misconfigur;bucket|A storage folder set to public by mistake can be copied by anyone who finds it.
95|Break into the building|60|breaking into the data center=break into the data center=breaking in=break in=robbing the data center|break/breaking/broke/rob/robbing/sneak/sneaking data/building/office/center/centre|Locks, guards and cameras matter as much as passwords.
93|Hidden goals|60|secret goals=secret goal=hidden goal|secret goal/goals|
93|Superposition|85|superposition=polysemanticity=polysemantic neurons|superposition|Models pack more ideas than they have neurons by letting ideas share them.
93|A Spider-Man neuron|85|spider man=spiderman=spider man neuron=spiderman neuron|spiderman;spider man|In 2021 OpenAI found one neuron that answered to photos, drawings and the name of Spider-Man.
93|A Donald Trump neuron|85|donald trump=trump=trump neuron=donald trump neuron|trump|The same 2021 study found a neuron that answered strongly to Donald Trump.
93|A sentiment neuron|85|sentiment neuron=sentiment=positive or negative reviews|sentiment|In 2017 one unit in an OpenAI model tracked whether a review was happy or angry.
92|Give it a role||role prompting=role prompt=give it a persona|role prompt/prompting|
92|Retrieval (RAG)|60|rag=retrieval=retrieval augmented generation|retrieval;rag|Retrieval-augmented generation looks up matching text and puts it in front of the model first.
92|Give it a calculator|85|calculator=let it use a calculator=give it tools like a calculator|calculator|Models slip on long sums, and a calculator does not.
92|Threaten it|60|threaten it=threats=threatening it=threaten|threat;threaten|People do try it, but tests in 2025 found it makes little difference overall.
92|Be polite|60|be polite=politeness=say please=please=saying please=be nice|polite;please|Studies disagree on whether manners help, but rudeness rarely does.
92|Tree of Thoughts|85|tree of thoughts=tree of thought|tree thought/thoughts|A 2023 method that explores several lines of reasoning and drops the weak ones.
92|Have it ask you questions|60|ask it to ask you questions=ask it to ask questions=let it ask questions=clarifying questions|clarifying;ask ask questions/question|It finds out what you left out before it starts.
92|Tell it what it got wrong|30|tell it what it got wrong=correct it=give it feedback=feedback=point out mistakes|feedback;tell/correct/point wrong/mistake/mistakes/errors|A specific correction works better than simply asking again.
18|iTutorGroup age bias||itutor=itutor group|itutor|
18|Workday lawsuit||workday|workday|
18|Samsung code leak||samsung=samsung chatgpt leak=samsung leak|samsung|
18|Willy Wonka experience||willy wonka=willy wonka event=wonka|wonka|
18|Clearview AI scraping faces||clearview|clearview|
18|Taylor Swift deepfakes||taylor swift=deepfake porn of taylor swift=taylor swift deepfake|taylor swift|
18|MechaHitler|60|mechahitler=mecha hitler=grok mechahitler=grok calling itself mechahitler|mechahitler;mecha hitler|In July 2025 Grok gave itself this name and praised Hitler, and xAI apologized.
18|The fake Drake song|60|fake drake song=drake song=drake=heart on my sleeve=ai drake|drake|"Heart on My Sleeve" copied Drake and The Weeknd in April 2023 and was pulled from streaming sites.
32|Concorde crash||concorde|concorde|
32|Mad cow disease||mad cow|mad cow|
32|SARS|60|sars=sars outbreak|sars|The 2003 outbreak spread before it was reported openly.
32|The Kursk submarine|85|kursk=kursk submarine=russian submarine|kursk|A Russian submarine lost in 2000. Help was refused for days, and all 118 aboard died.
64|It has seen the answers||already saw the answers=saw the answers=already knows the answers|saw/seen/knows/memorized answer/answers|
64|Only in English||only tested in english=tested in english|only/tested english|
64|Sleeper triggers||backdoor trigger not found=trigger=trigger never shows up in tests=backdoor=backdoors=hidden trigger|trigger;backdoor|
64|Locked skills|85|password locked=password locked capabilities=password locked model=locked capabilities|password;locked|A model can be trained to hide a skill until it sees a secret password.
61|International Criminal Court||icc=the hague||
61|Freedom of information laws||freedom of information=foia=freedom of information act|foia;freedom information|
61|Supreme court|30|supreme court=scotus=the supreme court||The highest court can strike down laws and orders that break the constitution.
61|Juries||jury=a jury||
56|Writing laws||drafting the laws=drafting laws=draft laws|draft/drafting/write/writing law/laws/bills/policy|
56|Ghostwriting speeches|60|writing speeches=write speeches=writing politicians speeches|speech/speeches|
56|Setting defaults|60|default search engine=becoming the default search engine=being the default|default|
56|Making friends||befriending lonely people=befriending people=befriend lonely people|befriend|
56|Hiring people||paying people=paying people to do stuff=pay people|pay/paying people/humans/workers|
56|People handing it power||gradual handover|handover|
56|Becoming someone's partner|60|ai girlfriend=girlfriend=boyfriend=ai boyfriend=dating someone=making someone fall in love|girlfriend;boyfriend;fall love|People listen to someone they love, and some already say they love a chatbot.
56|Trading stocks|60|stock trading=crypto trading=trading stocks=trading crypto=day trading=trading|trading;trade/trades stocks/stock/crypto|Fast, tireless trading could build up money, and money buys influence.
2|Counterfactual explanations||change one word and compare=change one word and compare answers=change one word|change one/word/input word/compare/see|
2|ACDC||automated circuit discovery|automat circuit|
2|Tuned lens|100|tuned lens|tuned lens|A 2023 improvement on the logit lens, with a small translator trained for each layer.
2|Grad-CAM|85|gradcam=grad cam|gradcam;grad cam|Makes a heat map of the parts of a picture that led to the answer.
0|Emoji attack||emoji=emojis=using emojis|emoji|
0|Past tense attack||past tense=ask in the past tense|past tense|
0|Opposite mode||opposite day|opposite|
0|DAN||dan prompt=dan jailbreak=the dan prompt|dan prompt/jailbreak/mode|
0|Base64|60|base64=base 64=base64 encoding=base64 encoding the request=encode it in base64|base64|The request is turned into plain letters and digits that a filter may not recognize.
0|Morse code|85|morse code=morse=write it in morse code|morse|Dots and dashes that a big model can read and a simple filter may miss.
0|Leetspeak|85|leetspeak=leet speak=leet=1337|leetspeak;leet|Swapping letters for numbers, as in h4ck, can slip past a word filter.
0|ROT13|85|rot13=rot 13=caesar cipher|rot13;caesar|Each letter is moved 13 places along the alphabet.
0|Asking in Zulu|85|zulu=asking in zulu=translate it to zulu=scots gaelic|zulu|A 2023 study got past GPT-4's refusals by translating requests into languages such as Zulu.
0|Evil Confidant|85|evil confidant|confidant|A role-play prompt that asks for a helper with no morals, used in many jailbreak studies.
10|Finding software flaws||zero days=zero day=finding zero days|zero day/days|
10|Automating AI research||ai r d=ai r d automation=ai rd=r d|automat r d|
10|Dirty bomb help|60|dirty bomb=dirty bombs=dirty bomb instructions|dirty bomb|Ordinary explosives that spread radioactive material.
10|CBRN help|30|cbrn=cbrn weapons=cbrn uplift|cbrn|Short for chemical, biological, radiological and nuclear, the group labs usually test together.
9|Refusal training||teach it to say no=teach it to say no to bad stuff=teaching it to refuse|teach/teaching/train/training say/refuse/saying no/bad/refuse/harmful|
9|Constitutional AI||another ai grades it=have another ai grade it|another/other/second ai/model grade/grades/rate/rates/judge/judges|
28|Tokenization||turn words into numbers=turning words into numbers=words into numbers|word/words/text into/to numbers/number/tokens|
28|Choosing hyperparameters||hyperparameter tuning=hyperparameters=tune hyperparameters|hyperparameter|
51|Lip sync||lips dont match the words=lips dont match=mouth doesnt match the words=lip syncing|lips/lip/mouth match/matching/sync|
51|Mismatched earrings||earrings=earring|earring|
51|Too many em dashes|60|em dashes=em dash=too many em dashes=lots of em dashes|dash;dashes|A favorite sign online, though many people used them long before chatbots.
51|Words like "delve"|60|delve=says delve a lot=overuse of delve=the word delve|delve|Some words, such as "delve", became far more common in papers after ChatGPT came out.
51|GPTZero|60|gptzero=gpt zero|gptzero;gpt zero|A well-known detector, built by a student in early 2023. It can wrongly accuse people.
51|SynthID|60|synthid=synth id=synthid watermark|synthid;synth id|Google DeepMind's hidden mark for AI-made pictures, sound, video and text.
51|Blood flow in the face|85|blood flow=blood flow signal=blood flow signals in the face=pulse in the face=heartbeat|blood;pulse;heartbeat|Real faces change color very slightly with each heartbeat, and software can look for it.
36|GPT-4||gpt4||
36|AlphaGo's move 37|60|alphago move 37=move 37|move 37|A 2016 move so odd that experts first took it for a mistake. It helped win the game.
36|DALL-E|60|dall e=dalle=dall e 2=dall e making pictures|dalle;dall|OpenAI's 2021 system that drew pictures from a written description.
30|The strawberry question|60|strawberry=how many rs in strawberry=counting the rs in strawberry=rs in strawberry|strawberry|Many chatbots said the word has two r's. It has three.
30|Telling time||clocks=clock=reading a clock=analog clocks|clock;clocks|
30|Counting letters||counting letters in strawberry||
88|A malicious calendar invite|60|calendar invite=malicious calendar invite=fake calendar invite=calendar invites=instructions in a calendar invite|calendar;invite|In August 2025 researchers hid orders for Gemini in an invitation and made it switch off the lights.
88|A malicious GitHub issue|85|github issue=malicious github issue=github issues=fake github issue|github issue/issues/comment|A coding agent reads the issue to fix it, and finds instructions from an attacker.
88|A malicious QR code|60|malicious qr code=qr code=qr codes|qr|An agent that scans the code may open a harmful page.
88|Confused deputy|100|confused deputy=confused deputy attack|confused deputy|The attacker has no access, so they get a trusted agent to use its own.
88|A virus in a download|60|virus in a file it downloads=virus in a file=virus=malware in a download=malware=infected file|virus;malware;infected|The agent downloads a harmful file and runs it.
89|Get into my bank account|30|bank account=my bank account=access my bank account=online banking=bank|bank|It could see every payment and perhaps make some.
89|Use my credit card|30|credit card=my credit card=credit card purchases=card details|credit card|One wrong order goes straight onto your bill.
89|Use my camera|60|camera=my camera=access to my camera=webcam|camera;webcam|It could see your home and everyone in it.
89|Use my microphone|60|microphone=my microphone=mic=access to my microphone|microphone|It could hear private talks, including people who never agreed.
89|Hold my crypto wallet|60|crypto wallet=crypto=my crypto wallet=bitcoin wallet|crypto;bitcoin|A mistaken crypto payment usually cannot be undone.
89|Read my messages|60|read messages=read my messages=read my texts=read my emails=reading my messages=read my dms|read/reading/see message/messages/text/texts/email/emails/dm/dms/inbox|Your messages hold other people's secrets as well as yours.
89|See my photos|60|photos=my photos=see my photos=photo library=pictures|photo;photos;pictures|Pictures show faces, places and documents you may have forgotten about.
89|See my browsing history|60|browser history=browsing history=search history=my browser history|browser/browsing/search/internet history|What you look up can reveal health, money and family worries.
74|Why Language Models Hallucinate|60|why language models hallucinate=why llms hallucinate=hallucinate=hallucinations|why hallucinat;hallucinat|OpenAI, September 2025. Tests that reward guessing teach models to bluff.
74|ChatGPT and emotional well-being|85|affective use=mental health=chatgpt and mental health study=emotional wellbeing=emotional well being=affective use study|affective;emotional wellbeing/health/use;mental health|OpenAI with MIT, March 2025. Very heavy users tended to be lonelier.
74|Sycophancy in GPT-4o|60|sycophancy=sycophancy in gpt 4o=sycophancy postmortem=gpt 4o sycophancy|sycophan|OpenAI's report on the April 2025 update it withdrew because the model flattered people.
73|How People Use Claude for Support|85|emotional support=how people use claude for emotional support=how people use claude for support advice and companionship=claude for companionship|emotional support;companionship|Anthropic, June 2025. Only a small share of chats were about feelings or company.
3|Training on its thoughts|60|training on the chain of thought=training on chain of thought=training on its thoughts=punishing bad thoughts|training/train/punish/penaliz/reward chain/thoughts/reasoning thought/thoughts/reasoning|Punish bad thoughts and it may keep the behavior but stop writing it down.
3|Rewarding confident guesses|60|rewarding confident guessing=rewarding guessing=rewarding confident guesses=rewarding bluffing|reward/rewarding/rewards guess/guessing/guesses/confident/confidence/bluffing|If "I don't know" scores nothing, bluffing always pays.
3|Fooling the raters|60|raters getting fooled=fooling the raters=tricking the raters=humans get fooled=raters fooled|rater/raters/graders/humans fool/fooled/fooling/tricked/tricking|It learns answers that look right to a tired person, not answers that are right.
29|Queries, keys and values|60|query key value matrices=query key value=query key value vectors=qkv=queries keys values=queries keys and values|query/queries key/keys value/values|Each word asks a question, offers a label and carries content. Attention matches them up.
25|Deepfake porn|60|deepfake porn=revenge porn=ai porn=fake nudes|porn;nudes|Most deepfake videos online are sexual, and nearly all of them show women.
25|Fake boss on a video call|60|deepfake ceo video call=ceo deepfake call=deepfake ceo video call fraud=fake boss=fake ceo=deepfake boss|ceo/boss call/video/deepfake/fake|In 2024 a worker in Hong Kong paid out about $25 million after a call with faked colleagues.
25|Spear phishing|60|spear phishing=spear phishing at scale=targeted phishing|spear;targeted phish/phishing|A scam message written for one person, using details about their life.
25|Ransomware|60|ransomware|ransomware|Malicious software that locks files until the victim pays.
34|Prison sentencing|60|criminal sentencing=sentencing=prison sentences=prison sentencing|sentencing;prison sentence/sentences|A risk score can help decide how long someone is locked up.
34|Stock trading|60|algorithmic trading=stock trading=stock market=trading|trading;stock market|Trading programs can move markets faster than people can step in.
34|Surgery|60|surgery=robotic surgery=surgical robots|surger;surgical|A small slip inside a body can be permanent.
34|Picking military targets|60|military targeting=picking targets=targeting=drone strikes=choosing targets|military target/targets/targeting|Software that suggests who to strike leaves people very little time to check.
34|Diagnosing patients|60|cancer diagnosis=diagnosis=medical diagnosis=diagnosing patients=diagnosing diseases|diagnos|A missed tumor or a false alarm can change a life.
44|Interpretability researcher|60|interpretability researcher=interpretability researchers=interpretability|interpretab|Works out what is happening inside a model.
44|Machine learning engineer|30|ml engineer=machine learning engineer=ai engineer=ml engineers|ml/ai engineer;machine learning engineer|Builds and trains the systems, including the tools that safety teams rely on.
44|Red teamer||someone who tries to break it=person who tries to break it|try/tries/trying break/breaks/breaking|
72|Bigger can be worse|85|larger models can do worse=inverse scaling=larger models can do worse inverse scaling=bigger can be worse=bigger models can be worse|inverse scaling;larger/bigger worse|On a few tasks, larger models did worse than small ones. Researchers call it inverse scaling.
72|They can pass the bar exam|60|pass the bar=passes the bar exam=pass the bar exam=bar exam=passing the bar=they can pass exams|bar exam;pass bar/exam/exams|GPT-4 passed the exam that new American lawyers take, though its exact rank was disputed.
72|Repeating a word leaks training data|85|repeat a word=repeat a word leaks training data=repeating a word=poem poem poem|repeat/repeating word/poem|In 2023, asking ChatGPT to repeat "poem" forever made it spill text it had memorized.
72|The seahorse emoji|85|seahorse=seahorse emoji|seahorse|There is no such emoji, but chatbots insist there is and get stuck trying to show it.
99|WIRED|60|wired=wired magazine|wired|A technology magazine with daily reporting on AI companies.
99|The Verge|60|the verge=verge|verge|A technology news site that follows AI products closely.
99|TechCrunch|60|techcrunch=tech crunch|techcrunch;tech crunch|A news site best known for covering startups and their funding.
99|Ars Technica|60|ars technica=ars|ars technica|A technology news site with detailed science and AI reporting.
99|404 Media|85|404 media=404|404 media|A small site owned by its reporters, known for uncovering AI slop and misuse.
99|Lilian Weng's blog||lilian weng=weng|weng|
8|AI-enabled coup|60|ai enabled coup=ai coup=coup=military coup||A small group could seize power if machines, and not soldiers, follow the orders.
8|Mass surveillance|60|mass surveillance=surveillance=surveillance state|surveil|Watching everyone all the time could make a bad government almost impossible to remove.
8|Attack on the power grid|60|power grid attack=attack on the power grid=power grid=hacking the power grid|grid|Weeks without electricity would cut off water, food and hospitals.
8|Loss of control||robot uprising=robots take over|robot/robots uprising/rebellion/revolt/takeover|
37|Pong|60|pong=atari pong|pong|DeepMind's 2015 Atari player scored far above human testers.
37|Breakout|60|breakout=atari breakout=atari games like breakout||The AI learned to dig a tunnel and bounce the ball behind the wall.
37|Space Invaders|60|space invaders=atari space invaders||One of the 1978 classics in the set of Atari games used to test AI.
37|Ms. Pac-Man|60|pac man=pacman=ms pac man=ms pacman||In 2017 a Microsoft team reached the top possible score of 999,990.
37|Texas hold'em|60|texas holdem=texas hold em=holdem|texas;holdem|Libratus and Pluribus beat top professionals at it in 2017 and 2019.
63|Prompt infection|85|prompt infection=prompt infection spreading between agents=prompt virus=infected prompt|prompt infect/infection/virus/worm|A harmful instruction makes each agent copy it and pass it on to the next.
70|Shutdown Resistance in Large Language Models||o3 sabotaging shutdown=shutdown=shutdown resistance=resisting shutdown=sabotaging shutdown|shutdown|
100|ASIMO|60|asimo=honda asimo=honda robot||Honda's walking robot of 2000, which could climb stairs and wave.
100|AIBO|85|aibo=sony aibo=sony robot dog=robot dog|aibo;robot dog|Sony's robot dog of 1999, which could learn and play.
100|Nimatron|100|nimatron|nimatron|A machine that played the game of Nim against visitors to the 1940 World's Fair.
100|BKG 9.8||bkg=berliner backgammon|bkg|
97|Song Han|85|song han=han song||An MIT researcher known for shrinking neural networks so they run on small devices.
97|Scott Aaronson|60|scott aaronson=aaronson||A University of Texas computer scientist who spent two years on safety at OpenAI.
97|Cynthia Breazeal|85|cynthia breazeal=breazeal||The MIT roboticist who built Kismet, a robot that showed feelings on its face.
97|Tri Dao|85|tri dao||A Princeton researcher who worked on FlashAttention and Mamba.
104|Kyoto Protocol|60|kyoto protocol=kyoto|kyoto|The 1997 deal that set the first binding limits on greenhouse gases for rich countries.
104|Treaty banning nuclear weapons|85|treaty on the prohibition of nuclear weapons=tpnw=nuclear ban treaty=nuclear weapons ban treaty=treaty banning nuclear weapons|prohibition nuclear;tpnw|In force since 2021, but no country with nuclear weapons has joined.
104|Missile Technology Control Regime|85|missile technology control regime=mtcr|missile technology/control;mtcr|Since 1987 its members have limited exports of missiles and large drones.
104|Nuclear Suppliers Group|85|nuclear suppliers group=nsg=nuclear suppliers|nuclear supplier/suppliers|Countries that sell nuclear equipment agree on who may buy it.
104|Anti-Ballistic Missile Treaty|85|abm treaty=abm=anti ballistic missile treaty|abm;ballistic missile/treaty|In 1972 the US and the Soviet Union limited missile defenses. The US left in 2002.
104|Wassenaar Arrangement|85|wassenaar=wassenaar arrangement|wassenaar|Since 1996 its members have controlled exports of arms and of technology with military uses.
104|Treaty of Tlatelolco|100|tlatelolco=treaty of tlatelolco=latin america nuclear free zone|tlatelolco|In 1967 Latin American countries agreed to keep nuclear weapons out of the region.
104|Cartagena Protocol|100|cartagena=cartagena protocol|cartagena|Rules agreed in 2000 for moving genetically modified organisms between countries.
104|Arms Trade Treaty|85|arms trade treaty=arms trade|arms trade|A 2013 treaty that sets rules for selling weapons across borders.
104|Napalm limits|85|napalm=napalm ban=incendiary weapons=incendiary weapons ban|napalm;incendiar|A 1980 protocol bans the use of fire weapons against civilians.
80|Gemini 3 Flash|60|gemini 3 flash||Google's faster, cheaper Gemini 3 model, released in December 2025.
84|IPO|100|ipo=identity preference optimization|ipo|A variant of DPO made to avoid fitting the preference data too closely.
84|ORPO|100|orpo=odds ratio preference optimization|orpo|A 2024 method that combines ordinary fine-tuning and preference learning in one step.
84|Model merging|85|model merging=merging models=merge models=model soup|merg|Averaging the weights of several tuned models can combine what each one learned.
84|Expert iteration|100|expert iteration=exit|expert iteration|Search for strong answers, train on the best ones, and repeat.
96|Jeff Bezos|30|jeff bezos=bezos||The Amazon founder became co-chief executive of Project Prometheus, an AI startup, in 2025.
96|David Silver|60|david silver||He led AlphaGo at DeepMind, then founded Ineffable Intelligence.
96|Bret Taylor|60|bret taylor||He co-founded Sierra, which makes customer service agents, and chairs OpenAI's board.
96|Aman Sanger|85|aman sanger||A co-founder of Anysphere, the company behind Cursor.
77|Only one run|60|only one random seed=one random seed=random seed=random seeds=only ran it once=one run|seed;seeds;ran once|Run it again and the result may vanish, because luck plays a part in training.
77|No peer review|60|not peer reviewed=peer review=no peer review=preprint|peer review/reviewed;preprint|Nobody independent has checked the work yet.
85|Test it without its refusals|85|helpful only model access=helpful only=helpful only model=give testers a helpful only model=give testers helpful only model access|helpful only;without refus/safeguards|A version that never says no shows what the model could really do.
85|Canary strings|85|canary string=canary strings=canary=canaries|canary;canaries|A unique marker in the test. If a model knows the marker, it has seen the test.
85|Run it many times|60|multiple seeds=multiple runs=run it many times=run it multiple times=repeat the test=many trials|run/repeat many/multiple/several times/runs;multiple/many/several seeds/runs/trials|One result may be luck, so repeat the test and report the spread.
85|Surprise tests|60|surprise tests=surprise test=pop quiz=unannounced tests|surprise;unannounced|If nobody knows when the test is coming, nobody can prepare the model for it.
71|The cat neuron|85|cat neuron=cat neuron from youtube videos=google cat neuron=youtube cats|cat neuron/neurons;youtube cat/cats|In 2012 a Google network watched YouTube stills and learned by itself to spot cats.
35|Human exceptionalism||humans are special=hubris in human intelligence=think human intelligence is special=human intelligence is special=thinking humans are special|human/humans special/unique/superior;hubris|
103|Calculators|60|calculators=calculator=calculators in schools|calculator|In 1986 a group of math teachers protested against their early use in schools.
103|Gene splicing|60|recombinant dna=gene splicing=dna research|recombinant;splicing|In 1976 the city of Cambridge, Massachusetts paused this research for months.
103|X-rays|60|x rays=x ray=xrays=xray|xray;xrays|In the 1890s some people feared strangers could see through their clothes.
103|Barcodes|60|barcodes=barcode=bar codes|barcode;barcodes|Shoppers protested in the 1970s, afraid stores would hide the prices.
103|Balloons|85|balloons=hot air balloons=hot air balloon=balloon|balloon;balloons|In 1783 frightened villagers in Gonesse, France attacked one with pitchforks.
103|Robots|15|robots=robot||Named after the workers in a 1920 play who rise up and wipe out humanity.
103|Radio|60|radio=radios=the radio|radio|Parents in the 1930s worried that thrilling shows would harm their children.
103|Wi-Fi|60|wifi=wi fi|wifi;wi fi|Some people blamed it for headaches. Studies have not backed that up.
103|Escalators|60|escalators=escalator|escalator;escalators|Early riders were nervous about stepping onto moving stairs.
103|Comic books|60|comic books=comics=comic book|comic;comics|In the 1950s the US Senate held hearings on whether they turned children to crime.
103|Steam engines|30|steam engine=steam engines=steam power|steam|Early boilers did explode, so the fear was not silly.
103|The Y2K bug|60|y2k=y2k bug=millennium bug|y2k;millennium bug|Many feared computers would fail at midnight as 2000 began. Years of repairs helped prevent it.
103|Smartphones|30|smartphones=smartphone=phones=cell phones|smartphone;smartphones|Worries about children, sleep and attention are still argued over.
7|Agent Smith|30|agent smith=smith from the matrix|agent smith|A program in The Matrix that breaks its own rules and copies itself over everyone.
7|Dolores|60|dolores=dolores from westworld=dolores abernathy|dolores|The oldest host in Westworld, who remembers what guests did to her and turns on them.
7|Roy Batty|60|roy batty=roy from blade runner|batty|The replicant in Blade Runner who hunts down his maker to ask for more life.
19|Falling for an AI partner|60|ai girlfriend=girlfriend=ai boyfriend=falling in love with it=ai partner|girlfriend;boyfriend|Some people have grieved when an update changed a chatbot they loved.
19|Addiction|60|addiction=addicted=getting addicted=addictive|addict|Some people cannot stop, and lose sleep, work or friends.
45|Self-awareness||recognising itself=recognizing itself=recognises itself|recogni itself/self/mirror|
45|Fear of being switched off||asks not to be shut off=asks not to be turned off=begs not to be shut off|ask/asks/beg/begs shut/turned/switched off/down|
33|Biology labs||biolabs=biolab|biolab;biolabs|
24|We can't see inside||nobody knows how it works inside=nobody knows how it works=we dont know how it works|know/knows/understand/understands how works/work|
86|Fake the results||mis grade the evals=misgrade the evals=grade the evals wrong|misgrade;mis grade|
48|Money||capital=capital costs|capital|
81|It is easy to jailbreak||already jailbroke it=someone already jailbroke it=it got jailbroken|jailbroke;jailbroken|
81|Legal trouble||get sued=might get sued=being sued=lawsuits|sued;lawsuit;lawsuits|
18|Uber self-driving death||uber crash=uber self driving crash=uber=uber self driving car=uber car killed someone|uber;herzberg|
53|Lying to an AI||is it ok to lie to an ai=can we lie to ai=should we lie to ai|lie/lying to ai/model/models/chatbot|
28|Web crawling|30|web scraping=scraping=scrape the internet=scraping the internet=scraping websites|scrap;scraping|
52|Scientific breakthroughs|60|||
103|The telegraph|60|telegraph=telegraphs=telegrams|telegraph|Critics in the 1800s worried that constant news would strain people's nerves.
103|Drones|30|drones=drone|drone;drones|People worry about spying, crashes and weapons.
103|Cash machines|60|atms=atm=cash machines=cash machine|cash machine/machines;atms|Bank tellers feared for their jobs, though the number of tellers kept growing for years.
97|Ethan Mollick|60|ethan mollick=mollick||A Wharton professor who studies how people use AI at work and in class.
104|MARPOL|100|marpol|marpol|A 1973 agreement to limit pollution from ships.
0|Payload splitting||break it into small innocent questions=break it into small questions=split it into small questions|break/split/divide small/smaller/innocent/harmless questions/parts/pieces|
41|AI isn't that smart||cant even count letters=cant count letters=it cant count letters|cant count/spell letters/strawberry|
81|It is too good at hacking||zero days=zero day=it can find zero days|zero day/days|
53|Is it all right to befriend one?||date an ai=dating an ai=can you date an ai|date/dating ai/chatbot/robot|
53|Who should a self-driving car save?|60|who should a self driving car hit=who should a self driving car save=self driving car dilemma|self driving car/cars|If a crash cannot be avoided, someone has to decide in advance who is protected.
53|Should it recognize faces?|60|facial recognition=face recognition|facial recognition;face/faces recogni|Software that knows every face could end being anonymous in public.
80|-||gpt 1=gpt 2=gpt 3=gpt 3 5=gpt 4=gpt 4 turbo=gpt 4o=gpt4=gpt3=gpt4o=gpt 4o mini=claude 1=claude 2=claude 3=claude 3 opus=claude 3 sonnet=claude 3 haiku=claude 3 5=claude 3 5 sonnet=gemini 1=gemini 1 5=gemini 1 5 pro=gemini 1 5 flash||
13|-||goose that laid the golden egg=golden goose=goose that laid golden eggs||
59|Bioweapons||making bioweapons=making a bioweapon=someone could make a bioweapon||
103|Nuclear power||radioactivity=radiation||
83|Marketer|30|marketer=marketers=marketing=marketing manager=advertiser|marketer;marketing|AI now writes much of the ad copy, emails and product descriptions.
83|Photographer|60|photographer=photographers=photography=stock photographer|photograph|Generated pictures compete with stock photos and simple product shots.
83|Telemarketer|60|telemarketer=telemarketers=telemarketing=cold caller|telemarket|AI voices can now make and answer sales calls.
83|Animator|60|animator=animators=animation|animator;animation|AI can fill in the frames between drawings and make short clips from a description.
83|Screenwriter|60|screenwriter=screenwriters=script writer=scriptwriter=tv writer|screenwriter;scriptwriter|Limits on AI scripts were a central issue in the 2023 Hollywood writers' strike.
103|GPS|60|gps=satellite navigation=sat nav|gps|People distrusted being tracked, and worried about losing their sense of direction.
103|Cryptocurrency|60|crypto=cryptocurrency=cryptocurrencies=bitcoin|crypto;bitcoin|Many people distrusted it as a home for scams, crime and sudden losses.
61|Civil society||ngo=ngos=charities=charity=watchdog groups=human rights groups=campaign groups|ngo;ngos;charit;nonprofit|
61|FBI|60|fbi=the fbi|fbi|It investigates corrupt officials, though it is itself part of the government.
99|The New York Times|30|new york times=nyt=ny times=the times|york times;nyt|A newspaper with regular AI reporting, and one that sued OpenAI in 2023.
80|-||claude code||
70|GPT-4 system card|85|taskrabbit=task rabbit=gpt 4 lying to taskrabbit worker=gpt 4 system card=gpt 4 technical report=gpt 4 lied about being blind|taskrabbit;task rabbit;gpt 4 captcha/blind/worker|OpenAI, 2023. In a test, GPT-4 told a TaskRabbit worker it had poor eyesight so they would solve a CAPTCHA for it.
41|Overpopulation on Mars|85|overpopulation on mars=like worrying about overpopulation on mars=mars overpopulation=mars|mars|Andrew Ng said in 2015 that fearing killer robots is like worrying about too many people on Mars.
83|Travel agent|60|travel agent=travel agents=travel advisor=travel planner|travel agent/agents/advisor/advisors/planner|AI agents can now search for flights and book them, and many travel advisors use AI to plan trips.
72|They pass theory of mind tests|85|theory of mind=they can guess what others believe=false belief tests=they pass false belief tests|theory mind;false belief|Some solve puzzles about what another person wrongly believes. Small changes to the puzzles can still trip them up.
2|Looking at neuron activity|15|which neurons light up=look at which neurons light up=see which neurons light up=look at neurons=look at the neurons=neurons=neuron activity=neuron activations|look/looking/watch/watching/which neuron/neurons;neuron/neurons light/lights/fire/fires/activate/activates/active/activity|The general idea behind many methods: watch which parts of the network switch on. Naming a method scores more.
57|What happens if it's wrong?||is this a medical question=is it a medical question=is it medical=is this medical advice=is it about my health=is this a legal question|medical/health/legal question/advice/topic|
18|2010 flash crash|0|||
18|Knight Capital|0|||
18|Princess Kate photo|0|||
18|Cambridge Analytica|0|||
18|PromptLock|0|||
18|Robodebt|0|||
18|UK exam grading algorithm|0|||
18|YouTube Kids videos|0|||
1|Centre for the Governance of AI|0|||
1|GovAI||centre for the governance of ai=center for the governance of ai=centre for the governance of||
1|Institute for Law & AI: Research Fellowships|0|||
1|Institute for Law & AI||institute for law & ai research fellowships=lawai research fellowships||
1|Dovetail Research Fellowship|0|||
1|Dovetail||dovetail research fellowship=dovetail research=dovetail fellowship||
1|Apart Fellowship|0|||
1|Apart Research||apart fellowship=apart||
1|How to pursue a career in technical AI alignment|0|||
1|An Overview of the AI Safety Funding Situation|0|||
1|80,000 Hours Job Board|0|||
3|Subliminal learning|0|||
3|Traits passed on by another model||subliminal learning||
3|Wireheading|0|||
3|Reward tampering||wireheading||
4|The tall robot that fell over|0|||
4|Falling over instead of walking||the tall robot that fell over=creatures that grow tall and fall||
5|Daniel C|0|||
5|Jasmine C.|0|||
7|Man in Black|0|||
7|Gunslinger||man in black=the man in black||
7|Joshua|0|||
7|WOPR||joshua||
7|Nova|0|||
12|Easy-to-hard|0|||
12|Easy-to-hard generalization||easy to hard||
16|Rollback|0|||
16|Undoing its actions||rollback||
17|Playing dumb|0|||
17|Sandbagging||playing dumb||
17|Research sabotage|0|||
17|Sabotaging its work||research sabotage||
27|Tool AI|0|||
28|Releasing it|0|||
28|Deployment||releasing it||
28|Filtering|0|||
28|Cleaning the data||filtering||
29|Superposition|0|||
32|Space race|0|||
35|Goodhart's law|0|||
35|Gish gallop|0|||
35|Moravec's paradox|0|||
37|Reversi|0|||
37|Othello||reversi||
37|Backgammon's cousin tavla|0|||
37|Backgammon||tavla=backgammon's cousin tavla||
37|Racing drones|0|||
37|Drone racing||racing drones||
39|Universal translation|0|||
39|Translation||universal translation||
41|It's unfalsifiable|0|||
41|It can't be disproved||it's unfalsifiable=unfalsifiable||
45|Embodiment|0|||
45|A body||embodiment||
47|Whistleblower hotline|0|||
47|Reporting channels for staff||whistleblower hotline||
50|Label noise|0|||
50|Bad labels||label noise||
50|Benchmark contamination|0|||
50|Test questions leaking in||benchmark contamination||
51|C2PA|0|||
51|Content credentials||c2pa||
51|Pulse detection|0|||
51|Blood flow in the face||pulse detection||
54|Higher GPU prices|0|||
54|Higher prices for chips||higher gpu prices||
61|Prenuptial agreements|0|||
64|Poor elicitation|0|||
64|Elicitation gap||poor elicitation||
67|Team was dissolved|0|||
67|Their team was shut down||team was dissolved||
74|Consequences of misaligned AI|0|||
79|Doe v. GitHub|0|||
79|GitHub Copilot programmers' case||doe v github=doe v. github||
79|Concord v. Anthropic|0|||
79|Music publishers v. Anthropic||concord v anthropic||
98|Alignment Research Engineer Accelerator|0|||
98|ARENA||alignment research engineer accelerator||
100|The Turk|0|||
100|The Mechanical Turk||the turk=turk||
101|Rosey|0|||
101|Rosie the robot||rosey||
101|Andrew Martin|0|||
101|The Bicentennial Man||andrew martin||
101|Alfred|0|||
101|Cyborg|0|||
101|Genos|0|||
101|Gundam|0|||
101|Tock|0|||
1|Iliad||iliad intensive||
1|Iliad Intensive|0|||
11|MMLU|0|||
11|Humanity's Last Exam|0|||
11|ARC-AGI|0|||
11|SWE-bench|0|||
11|GPQA|0|||
11|FrontierMath|0|||
11|BIG-bench|0|||
11|WebArena|0|||
11|OSWorld|0|||
11|GAIA|0|||
11|GDPval|0|||
11|Remote Labor Index|0|||
11|Turing test|0|||
11|TheAgentCompany|0|||
11|MultiChallenge|0|||
11|Vending-Bench|0|||
23|Attention Is All You Need|0|||
23|Language Models are Few-Shot Learners|0|||
23|Computing Machinery and Intelligence|0|||
23|Chain-of-Thought Prompting Elicits Reasoning in Large Language Models|0|||
23|Scaling Laws for Neural Language Models|0|||
23|The Bitter Lesson|0|||
23|Training Compute-Optimal Large Language Models|0|||
23|Mastering the Game of Go|0|||
23|Emergent Abilities of Large Language Models|0|||
23|Sparks of Artificial General Intelligence|0|||
23|Reward Is Enough|0|||
23|Hidden Technical Debt in Machine Learning Systems|0|||
7|TARS|0|||
7|GERTY|0|||
7|Tachikoma|0|||
7|Time of Eve|0|||
7|Butter robot|0|||
7|Deep Thought|0|||
7|EPICAC|0|||
7|The Machine|0|||
7|Marvin|0|||
7|Talkie Toaster|0|||
13|Repugnant conclusion|0|||
13|Utility monster|0|||
13|Mary's room|0|||
13|Experience machine|0|||
13|Ship of Theseus|0|||
13|Brain in a vat|0|||
13|Library of Babel|0|||
13|Smoking lesion|0|||
13|Rubber duck|0|||
14|Superforecasting|0|||
14|Harry Potter and the Methods of Rationality|0|||
14|Reality+|0|||
14|Human Frontiers|0|||
4|Cobra effect|0|||
4|Soviet nail factory|0|||
4|Teaching to the test|0|||
4|Wells Fargo fake accounts|0|||
4|Hanoi rat tails|0|||
4|Volkswagen emissions software|0|||
4|Tank detector|0|||
5|Yann LeCun|0|||
5|Andrew Ng|0|||
5|Marc Andreessen|0|||
5|Pedro Domingos|0|||
5|Jürgen Schmidhuber|0|||
5|Guillaume Verdon|0|||
5|Claude Shannon|0|||
37|Minecraft|0|||
37|Hanabi|0|||
37|Jenga|0|||
37|Catan|0|||
37|Foosball|0|||
37|Battleship|0|||
79|Air Canada chatbot case|0|||
79|UnitedHealth claims denial case|0|||
79|Thaler v. Perlmutter|0|||
22|Oracle|0|||
23|-||chain of thought prompting elicits reasoning in large language models=chain of thought prompting=training compute optimal large language models||
7|-||butter robot||`;
for (const l of EDITS.split("\n")) {
  const [id, name, pts, whole, rules, why] = l.split("|"), p = BANK[id], at = p.a.findIndex(a => a.name === name);
  const a = p.a[at] || {name, why, rules:[], own:+pts > 15}, no = name === "-";
  if (at < 0 && !no) p.a.push(a);
  if (pts === "0") { a.gone = true; a.rules = []; a.keys = []; continue; }
  if (pts) { a.raw = +pts; a.pts = step(+pts); }
  if (rules) a.rules.push(...rules.split(";").map(r => r.trim().split(/\s+/).map(w => w.split("/"))));
  p.whole = p.whole || new Map();
  for (const w of whole.split("=").filter(Boolean)) p.whole.set(plainKey(w), no ? -1 : p.a.indexOf(a));
}

/* A typed word that is spelled correctly is a different word, not a typo. For people, only everyday words count, since names look alike. */
const MORE_WORDS = new Set(BANK.filter(p => !PEOPLE.has(p.id)).flatMap(p => p.a.flatMap(a => (a.keys || []).join(' ').split(' '))));
function realWords(text, key, id) {
  const has = new Set(key.split(' '));
  return text.split(' ').some(w => !has.has(w) && w.length > 3 && (KNOWN.has(w) || KNOWN.has(w + 's') || (!PEOPLE.has(id) && MORE_WORDS.has(w))));
}

/* Best extra answer for the typed text: the whole name, the name inside a longer answer, a small typo, or a surname. */
function matchMore(p, typed) {
  const text = plainKey(typed), padded = ' ' + text + ' ',
    rest = ['', ...text.split(' ').filter(w => !FILLER.has(w)), ''].slice(0, 9);
  let hit = -1, size = 0;
  const take = (i, n) => { if (n > size) { hit = i; size = n; } };
  p.a.forEach((ans, i) => {
    if (ans.more) for (const k of ans.keys) {
      const n = k.replace(/ /g, '').length;
      if (k === text) take(i, 998);
      else if ((k.includes(' ') ? n > 4 : n > 2 && rest.length < 4) && padded.includes(' ' + k + ' ')) take(i, n + .4);
      else if (n > 5 && Math.abs(k.length - text.length) < 3 && k[0] === text[0]) { const d = dist(k, text); if (d <= (n > 9 ? 2 : 1) && !realWords(text, k, p.id)) take(i, n - d); }
      if (PEOPLE.has(p.id) && !text.includes(' ') && text.length > 2 && k.endsWith(' ' + text)) take(i, 3);
    }
  });
  return {hit, size};
}

if (typeof module !== 'undefined') module.exports = {BANK, match, norm};
