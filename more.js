/* Long lists of extra accepted answers, so that niche ones count.
   Each group starts with a rarity ("82:") and holds answers separated by ";":  Name=other name=other name~note
   They need the full name (small typos are fine), or just the surname for people. See addMore in bank.js. */
const MORE = {};
MORE[5] = "";MORE[1] = "";
/* People, written by hand: researchers, founders, critics, policy people, writers and earlier thinkers. */
MORE[5] += `
50: Yann LeCun~A Turing Award winner and one of the loudest skeptics of AI doom.; Mustafa Suleyman~Co-founded DeepMind and wrote The Coming Wave.; Gary Marcus~A cognitive scientist who criticizes AI hype and argues for regulation.; Andrew Ng~A machine learning teacher and prominent skeptic of AI doom.; Fei-Fei Li=Feifei Li~Built ImageNet and argues for human-centered AI.; Stephen Hawking~The physicist warned that full AI could end the human race.; Isaac Asimov~Invented the Three Laws of Robotics.; Greg Brockman~An OpenAI co-founder.; Mira Murati~OpenAI's former technology chief, who founded Thinking Machines Lab.; Daniela Amodei~An Anthropic co-founder and its president.; Bill Gates~Has written and spoken about both the risks and benefits of AI.
62: Jack Clark~An Anthropic co-founder who writes the Import AI newsletter.; Jared Kaplan~An Anthropic co-founder known for scaling laws.; Shane Legg~A DeepMind co-founder who has worried about AI risk for decades.; John Schulman~An OpenAI co-founder who helped develop RLHF.; Sam McCandlish~An Anthropic co-founder known for work on scaling.; Tom Brown~An Anthropic co-founder and lead author of the GPT-3 paper.; Ben Mann=Benjamin Mann~An Anthropic co-founder.; Margaret Mitchell=Meg Mitchell~An AI ethics researcher who co-wrote the model cards and Stochastic Parrots papers.; Emily Bender=Emily M Bender~A linguist who co-wrote Stochastic Parrots.; Kate Crawford~Wrote Atlas of AI.; Cathy O'Neil~Wrote Weapons of Math Destruction.; Arvind Narayanan~Co-wrote AI Snake Oil.; Sayash Kapoor~Co-wrote AI Snake Oil.; Brian Christian~Wrote The Alignment Problem.; Karen Hao~A journalist who wrote Empire of AI.; Yuval Noah Harari~A historian who warns about AI in Nexus.; Will MacAskill=William MacAskill~A philosopher who co-founded effective altruism and writes about AI.; Holden Karnofsky~Co-founded Open Philanthropy and writes about AI risk.; Robert Miles=Rob Miles~Makes the best-known AI safety videos on YouTube.; Roman Yampolskiy~A computer scientist who argues advanced AI may be uncontrollable.; Dwarkesh Patel~A podcaster known for long interviews with AI researchers.; Zvi Mowshowitz~Writes a detailed newsletter on AI and its risks.; Scott Alexander~Writes Astral Codex Ten and helped write AI 2027.; Tristan Harris~Co-founded the Center for Humane Technology.; Tasha McCauley~A former OpenAI board member who voted to remove Sam Altman.; Leopold Aschenbrenner~A former OpenAI researcher who wrote Situational Awareness.; Marc Andreessen~An investor who argues against AI regulation.; Jaan Tallinn~A Skype co-founder and major AI safety funder.; Dustin Moskovitz~A Facebook co-founder and major AI safety funder.; Scott Wiener~The California senator behind SB 1047 and SB 53.; Lex Fridman~A podcaster who has interviewed many AI researchers.; Geoffrey Irving~Proposed AI safety via debate and led science at the UK AI Security Institute.; Kevin Roose~The reporter Bing's Sydney declared its love to.
80: Sam Bowman=Samuel Bowman~An Anthropic alignment researcher known for evaluations.; Ethan Perez~An Anthropic researcher known for red teaming and sycophancy work.; Dylan Hadfield-Menell~Helped develop assistance games and the off-switch game.; Anca Dragan~Works on human and AI interaction and has led safety work at Google DeepMind.; Rohin Shah~A Google DeepMind safety researcher who wrote the Alignment Newsletter.; Victoria Krakovna~A Google DeepMind researcher who keeps the list of specification gaming examples.; Marius Hobbhahn~Runs Apollo Research.; David Krueger~A professor who studies AI risk and warns of gradual disempowerment.; Jacob Steinhardt~A Berkeley professor who co-founded Transluce.; Dawn Song~A Berkeley professor known for AI security.; Percy Liang~A Stanford professor who leads the HELM evaluations.; Chelsea Finn~A Stanford professor known for robot learning.; Lilian Weng~A former OpenAI safety lead who writes widely read explainers.; Aleksander Madry=Aleksander Mądry~Led OpenAI's preparedness work.; Joe Carlsmith=Joseph Carlsmith~A philosopher who wrote on power-seeking and scheming AI.; Katja Grace~Runs AI Impacts and its survey of AI experts.; Andrew Critch~Studies risks from many interacting AIs.; Stuart Armstrong~Wrote Smarter Than Us.; Anders Sandberg~A philosopher who worked at the Future of Humanity Institute.; Robin Hanson~An economist who debated Yudkowsky on fast takeoff.; Steve Omohundro=Stephen Omohundro~Wrote The Basic AI Drives.; Richard Ngo~A researcher who worked at DeepMind and OpenAI on alignment and governance.; Scott Aaronson~A computer scientist who worked on watermarking at OpenAI.; Boaz Barak~A Harvard computer scientist who works on alignment at OpenAI.; Wojciech Zaremba~An OpenAI co-founder who has worked on safety.; Jakub Pachocki~OpenAI's chief scientist.; Johannes Heidecke~Has led safety systems at OpenAI.; Dave Orr~Leads safeguards at Anthropic, after safety work at Google DeepMind.; Allan Dafoe~Founded the Centre for the Governance of AI.; Markus Anderljung~An AI policy researcher at the Centre for the Governance of AI.; Jade Leung~A governance expert at the UK AI Security Institute.; Ben Garfinkel~Runs the Centre for the Governance of AI.; Lennart Heim~Studies how computing power can be governed.; Heidy Khlaaf~An engineer who applies safety engineering to AI.; Deborah Raji=Deb Raji=Inioluwa Deborah Raji~Known for AI auditing and accountability.; Rumman Chowdhury~Known for algorithmic auditing and public red teaming.; Abeba Birhane~Audits the datasets AI learns from.; Meredith Whittaker~The president of Signal and a critic of AI surveillance.; Alondra Nelson~Led work on the US Blueprint for an AI Bill of Rights.; Rishi Sunak~The UK prime minister who hosted the Bletchley summit.; Ian Hogarth~Chaired the UK AI Security Institute.; Elizabeth Kelly~The first director of the US AI Safety Institute.; Dean Ball=Dean W Ball~An AI policy writer who worked on the US AI Action Plan.; David Sacks~Trump's White House AI adviser until March 2026.; Gina Raimondo~The US commerce secretary who set up the US AI Safety Institute.; Ted Lieu~A US representative active on AI law.; Richard Blumenthal~A US senator who held early hearings on AI.; Josh Hawley~A US senator who has pushed for AI rules.; Alex Bores~A New York lawmaker behind the RAISE Act.; William Saunders~A former OpenAI researcher who spoke publicly about safety concerns.; Carroll Wainwright~A former OpenAI researcher who signed the Right to Warn letter.; Jacob Hilton~Led the Alignment Research Center after leaving OpenAI.; Steven Adler~A former OpenAI safety researcher who writes about risk.; Gretchen Krueger~An AI policy researcher who left OpenAI in 2024.; Rosie Campbell~A former OpenAI researcher who worked on policy.; Suchir Balaji~An OpenAI researcher who criticized its use of copyrighted data.; Blake Lemoine~The Google engineer who said a chatbot was sentient.; Kyle Fish~Leads work on model welfare at Anthropic.; Robert Long=Rob Long~A philosopher who studies AI consciousness and welfare.; Jeff Sebo~A philosopher who studies AI moral status.; David Chalmers~A philosopher of consciousness who has written on AI minds.; Murray Shanahan~Studies AI consciousness and role-play.; Peter Singer~A philosopher whose ideas shaped effective altruism.; Derek Parfit~A philosopher whose work shaped thinking about future people.; Judea Pearl~Pioneered causal reasoning in AI.; Marvin Minsky~An AI pioneer.; John McCarthy~Coined the term artificial intelligence.; Claude Shannon~The founder of information theory, who worked on early AI.; Joseph Weizenbaum~Built ELIZA and became a critic of trusting computers.; Vernor Vinge~A writer who popularized the technological singularity.; Ray Kurzweil~Predicts a singularity by 2045.; Samuel Butler~Wrote about machines evolving past us in 1863.; Karel Capek=Karel Čapek~The playwright who introduced the word robot.; Mary Shelley~Wrote Frankenstein, an early story of a creation out of control.; Arthur C. Clarke~Wrote 2001: A Space Odyssey with Stanley Kubrick.; Hans Moravec~A roboticist who predicted machines would overtake us.; Hugo de Garis~Predicted a war over building superhuman AI.; Ben Goertzel~Helped popularize the term AGI.; Marcus Hutter~Created AIXI, a mathematical model of a perfect agent.; Richard Sutton=Rich Sutton~A reinforcement learning pioneer who wrote The Bitter Lesson.; Andrew Barto~A reinforcement learning pioneer who has criticized unsafe releases.; Jürgen Schmidhuber~A neural network pioneer who doubts AI doom.; Andrej Karpathy~A founding OpenAI member and well-known teacher.; John Hopfield~A Nobel-winning neural network pioneer who has voiced concern about AI.; Pedro Domingos~A machine learning researcher skeptical of AI risk.; Melanie Mitchell~A computer scientist skeptical of AI hype.; Oren Etzioni~Founding head of the Allen Institute for AI.; Francois Chollet=François Chollet~Created the ARC-AGI test.; Kai-Fu Lee~An investor and author on AI and China.; Andrew Yao~A Turing Award winner who has joined calls for AI safety cooperation.; Ya-Qin Zhang~A Chinese AI leader active in international safety talks.; Yi Zeng~A Chinese researcher who works on AI ethics and safety.; Fu Ying~A Chinese diplomat active in AI safety talks.; Brian Tse~Founded Concordia AI in Beijing.; Kwan Yee Ng~Works on AI safety and governance in China.
88: James Barrat~Wrote Our Final Invention.; Darren McKee~Wrote Uncontrollable.; Garrison Lovely~A journalist who writes on AI risk.; Shakeel Hashim~Edits the Transformer newsletter.; Kelsey Piper~A journalist who has covered AI risk and OpenAI.; Nitasha Tiku~A journalist who covers AI.; Casey Newton~A journalist who covers technology platforms.; Cade Metz~A journalist who wrote Genius Makers.; Parmy Olson~A journalist who wrote Supremacy.; Liv Boeree~A poker champion who explains AI races.; Liron Shapira~Hosts the Doom Debates podcast.; Nathan Labenz~Hosts The Cognitive Revolution podcast.; Daniel Filan~Hosts the AXRP podcast.; Rob Wiblin=Robert Wiblin~Hosts the 80,000 Hours podcast.; Luisa Rodriguez~A host of the 80,000 Hours podcast.; Gwern=Gwern Branwen~An independent writer known for essays on scaling.; nostalgebraist~An anonymous writer who introduced the logit lens.; janus=repligate~A pseudonymous writer known for the idea that models are simulators.; 1a3orn~A pseudonymous writer on AI claims and policy.; John Wentworth=johnswentworth~An independent researcher known for natural abstractions.; Steven Byrnes=Steve Byrnes~Studies the safety of brain-like AI.; Vanessa Kosoy~Studies the mathematics of learning and alignment.; Abram Demski~Studies the foundations of agency.; Scott Garrabrant~A mathematician who studies agents.; Benya Fallenstein~An early MIRI researcher.; Jessica Taylor~A former MIRI researcher.; Andrea Miotti~Founded ControlAI.; Joep Meindertsma~Founded PauseAI.; Holly Elmore~Runs PauseAI US.; Michaël Trazzi=Michael Trazzi~Makes AI risk videos and has protested outside labs.; Guido Reichstadter~Went on hunger strike outside Anthropic.; Sneha Revanur~Founded the youth group Encode.; Adam Billen~Works on AI policy at Encode.; Brad Carson~Leads Americans for Responsible Innovation.; Thomas Woodside~Co-founded the Secure AI Project.; Nathan Calvin~A lawyer at Encode.; Tyler Johnston~Runs The Midas Project, which watches AI companies.; Zach Stein-Perlman~Ran AI Lab Watch.; Larissa Schiavo~Works on AI welfare at Eleos.; Patrick Butlin~Studies whether AI could be conscious.; Jonathan Birch~A philosopher of sentience.; Susan Schneider~A philosopher who proposed a test for AI consciousness.; Eric Schwitzgebel~A philosopher who writes about AI rights.; Nick Beckstead~Has led AI safety funding and policy work.; Tom Davidson~Models how fast AI could take off and how it could enable coups.; Rose Hadshar~A researcher at Forethought.; Fin Moorhouse~A researcher at Forethought.; Lukas Finnveden~Studies how to make deals with AIs.; Carl Shulman~A researcher known for long-run thinking about AI.; Jaime Sevilla~Runs Epoch AI.; Tamay Besiroglu~Co-founded Epoch AI.; Ege Erdil~A forecaster known for AI timelines work.; Eli Lifland~A forecaster who co-wrote AI 2027.; Romeo Dean~Co-wrote AI 2027.; Thomas Larsen~Co-wrote AI 2027.; Jonas Vollmer~Works at the AI Futures Project.; Philip Tetlock=Phil Tetlock~Pioneered the study of forecasting.; Peter Wildeford~A forecaster and AI policy researcher.; Marie Davidsen Buhl~Studies safety cases.; Jess Whittlestone~An AI policy researcher in the UK.; Seán Ó hÉigeartaigh~An AI risk researcher at Cambridge.; Huw Price~Co-founded Cambridge's Centre for the Study of Existential Risk.; Martin Rees~Co-founded Cambridge's Centre for the Study of Existential Risk.; Haydn Belfield~An AI policy researcher from Cambridge.; Shahar Avin~A Cambridge researcher who runs AI futures exercises.; Robert Trager~Studies the international governance of AI.; Jonas Schuett~Studies AI risk management.; Noam Kolt~Studies law and AI agents.; Peter Salib~A law professor who argues for giving AIs some rights.; Simon Goldstein~A philosopher who studies AI agents and rights.; Gabriel Weil~A law professor who argues for strict AI liability.; Cullen O'Keefe=Cullen OKeefe~Studies law and AI, including law-following AI.; Matthew Tokson~A law professor who writes about AI risk.; Yonathan Arbel~A law professor who writes about AI risk.; Siméon Campos=Simeon Campos~Founded SaferAI.; Charbel-Raphaël Segerie=Charbel Segerie~Runs CeSIA in France.; Risto Uuk~Works on the EU AI Act.; Dragoș Tudorache=Dragos Tudorache~A lead negotiator of the EU AI Act.; Brando Benifei~A lead negotiator of the EU AI Act.; Margrethe Vestager~Led EU digital policy when the AI Act was drafted.; Luca Bertuzzi~A journalist who covers EU AI law.; Nicolas Miailhe=Nicolas Miailhe~Founded The Future Society.; Oliver Habryka~Runs Lightcone Infrastructure and LessWrong.; Ryan Kidd~Co-leads MATS.; Christian Smith~Helped build MATS.; Dewi Erwan~Co-founded BlueDot Impact.; Callum McDougall~Created the ARENA course.; Esben Kran~Founded Apart Research.; Remmelt Ellen~Organizes AI Safety Camp.; Linda Linsefors~Co-founded AI Safety Camp.; Adam Shimi~A writer on alignment epistemology.; Gabriel Alfour=Gabe Alfour~Co-founded Conjecture.; Sid Black~Co-founded EleutherAI and Conjecture.; Stella Biderman~Leads EleutherAI.; Leo Gao~An OpenAI alignment researcher who co-founded EleutherAI.; Eric Ho~Runs Goodfire.; Tom McGrath=Thomas McGrath~Co-founded Goodfire.; Lee Sharkey~Studies interpretability by breaking models into parts.; Jesse Hoogland~Runs Timaeus.; Daniel Murfet~A mathematician who works on singular learning theory.; Nicholas Carlini~Known for breaking AI defenses.; Florian Tramèr=Florian Tramer~Studies machine learning security.; Andy Zou~Co-wrote the GCG jailbreak paper.; Zico Kolter~Chairs OpenAI's safety committee and studies AI security.; Matt Fredrikson~Co-founded Gray Swan.; Simon Willison~Coined the term prompt injection.; Riley Goodside~Demonstrated early prompt injection attacks.; Pliny the Liberator=Pliny=elder plinius~An anonymous jailbreaker of new models.; Johann Rehberger~Finds prompt injection flaws in AI products.; Ram Shankar Siva Kumar~Started Microsoft's AI red team.; Battista Biggio~An early researcher of attacks on machine learning.; Ian Goodfellow~Popularized adversarial examples and invented GANs.; Christian Szegedy~Helped discover adversarial examples.; Aleksandr Bowkis~Works on scalable oversight.; Been Kim~Studies interpretability at Google DeepMind.; Martin Wattenberg~Studies visualization and interpretability.; Fernanda Viégas=Fernanda Viegas~Studies visualization and interpretability.; David Bau~Studies how to find and edit facts inside models.; Kevin Meng~Co-created the ROME model editing method.; Catherine Olsson~Worked on induction heads at Anthropic.; Nelson Elhage~Worked on transformer circuits at Anthropic.; Trenton Bricken~Works on interpretability at Anthropic.; Adly Templeton~Lead author of Scaling Monosemanticity.; Tom Lieberum~Studies interpretability at Google DeepMind.; Arthur Conmy~Studies interpretability at Google DeepMind.; Emmanuel Ameisen~Works on interpretability at Anthropic.; Joshua Batson=Josh Batson~Works on interpretability at Anthropic.; Tristan Hume~An Anthropic engineer who worked on interpretability.; Kevin Wang~Co-wrote the indirect object identification paper.; Collin Burns~Known for finding latent knowledge and weak-to-strong generalization.; Pavel Izmailov~Co-wrote Weak-to-Strong Generalization.; Jan Kirchner=Jan Hendrik Kirchner~Works on scalable oversight.; Jeff Wu=Jeffrey Wu~An early OpenAI alignment researcher.; Daniel Ziegler~Worked on learning from human preferences and Redwood's early research.; Long Ouyang~Lead author of the InstructGPT paper.; Ryan Lowe~Co-led InstructGPT and later the Meaning Alignment Institute.; Joe Edelman~Co-founded the Meaning Alignment Institute.; Pamela Mishkin~Worked on AI policy research at OpenAI.; Yuntao Bai~Lead author of Constitutional AI.; Deep Ganguli~Leads societal impacts research at Anthropic.; Saffron Huang~Works on collective input to AI.; Divya Siddarth~Co-founded the Collective Intelligence Project.; Audrey Tang~Taiwan's former digital minister, who promotes democratic AI.; Glen Weyl~An economist who promotes plural technology.; Iason Gabriel~A philosopher at Google DeepMind who studies AI and values.; William Isaac~Studies ethics and society at Google DeepMind.; Laura Weidinger~Studies the ethical risks of language models.; Shannon Vallor~A philosopher of technology who wrote The AI Mirror.; Luciano Floridi~A philosopher of information ethics.; Virginia Dignum~Studies responsible AI.; Wendell Wallach~Co-wrote Moral Machines.; Colin Allen~Co-wrote Moral Machines.; Ryan Calo~A law professor who studies robots and AI.; Safiya Noble=Safiya Umoja Noble~Wrote Algorithms of Oppression.; Ruha Benjamin~Wrote Race After Technology.; Virginia Eubanks~Wrote Automating Inequality.; Zeynep Tufekci~A sociologist who writes on technology's effects.; Shoshana Zuboff~Wrote The Age of Surveillance Capitalism.; Helen Nissenbaum~Studies privacy and technology.; Cynthia Dwork~Pioneered differential privacy and fairness research.; Moritz Hardt~Studies fairness in machine learning.; Solon Barocas~Studies fairness in machine learning.; Finale Doshi-Velez~Studies interpretable machine learning.; Cynthia Rudin~Argues for simple models in high-stakes decisions.; Nancy Leveson~A safety engineer who investigated Therac-25.; Charles Perrow~A sociologist who wrote Normal Accidents.; Thomas Dietterich=Tom Dietterich~A machine learning researcher who works on robust AI.; Eric Horvitz~Microsoft's chief scientist, long active in AI ethics.; Francesca Rossi~An AI ethics leader at IBM.; Bart Selman~An AI researcher who has worked on safety and policy.; Peter Norvig~Co-wrote the standard AI textbook.; Rosalind Picard~Pioneered affective computing.; Sherry Turkle~Studies how people relate to machines.; Kate Darling~Studies human attachment to robots.; Allison Stanger~A political scientist who writes on technology and democracy.; Bruce Schneier~A security expert who writes about AI.; Gillian Hadfield~An economist and lawyer who studies AI governance.; Daron Acemoglu~A Nobel-winning economist who studies AI and work.; Anton Korinek~An economist who studies transformative AI.; Erik Brynjolfsson~An economist who studies AI and productivity.; Chad Jones=Charles Jones~An economist who has modeled AI risk and growth.; Tyler Cowen~An economist optimistic about AI.; Bryan Johnson~An entrepreneur who talks about aligning with AI.; Guillaume Verdon=Beff Jezos~The founder of effective accelerationism.; Michael Nielsen~A scientist who has written on AI and existential risk.; Vitalik Buterin~Ethereum's co-founder, who proposed defensive acceleration.; Sam Harris~A writer and podcaster who has warned about AI for years.; Pope Francis~Spoke about AI ethics at the G7.; Pope Leo=Pope Leo XIV~Has made AI a theme of his papacy.; António Guterres=Antonio Guterres~The UN leader who called for global AI rules.; Amandeep Gill=Amandeep Singh Gill~The UN envoy on technology.; Stanislav Petrov~The Soviet officer who chose not to trust a faulty warning system.; Lina Khan~A former US regulator who looked into AI companies.; Alvaro Bedoya~A former US regulator who worked on AI and privacy.; Suresh Venkatasubramanian~Helped write the US Blueprint for an AI Bill of Rights.; Arati Prabhakar~The White House science adviser under Biden.; Ben Buchanan~The White House AI adviser under Biden.; Jason Matheny~Led RAND and worked on AI security policy.; Gabriel Mukobi~An AI safety researcher and organizer.; Jeffrey Ladish~Runs Palisade Research.; Alexander Wei~An OpenAI researcher who studied why jailbreaks work.; Alexander Pan~Lead author of the MACHIAVELLI benchmark.; Mantas Mazeika~A Center for AI Safety researcher.; Oliver Zhang~Co-founded the Center for AI Safety.; Adam Gleave~Runs FAR.AI.; Karl Berzins~Co-founded FAR.AI.; Ethan Caballero~A researcher known for scaling laws.; Sören Mindermann=Soren Mindermann~A scientific lead of the International AI Safety Report.; Roger Grosse~A Toronto professor who works on influence functions and safety.; David Duvenaud~A Toronto professor who co-wrote Gradual Disempowerment.; Jan Kulveit~Lead author of Gradual Disempowerment.; Raymond Douglas~Co-wrote Gradual Disempowerment.; Sheila McIlraith~A Toronto professor who studies safe AI.; Jeff Clune~A researcher who has worked on open-ended AI and safety.; Joar Skalse~Studies the theory of reward hacking.; Alessandro Abate~An Oxford professor of safe learning and verification.; Yarin Gal~An Oxford professor who works on AI safety.; Philip Torr~An Oxford professor who works on AI safety.; Jakob Foerster~An Oxford professor who studies many-agent learning.; Vincent Conitzer~Studies cooperative and ethical AI.; Lewis Hammond~Leads research at the Cooperative AI Foundation.; Caspar Oesterheld~Studies decision theory and cooperation among AIs.; Jesse Clifton~Studies conflict between AI systems.; Sanjeev Arora~A Princeton computer scientist who works on alignment.; Peter Henderson~A Princeton professor of AI, law and safety.; Danqi Chen~A Princeton professor of language models.; Tatsunori Hashimoto~A Stanford professor who studies language model reliability.; Sanmi Koyejo~A Stanford professor who studies trustworthy AI.; Mykel Kochenderfer~A Stanford professor of safety-critical systems.; Clark Barrett~A Stanford expert on verifying AI.; Max Lamparth~Studies AI safety at Stanford.; Rishi Bommasani~A Stanford researcher on foundation model transparency.; Steve Newman~Writes about the AI debate and co-founded Google Docs.; Tom Cunningham~An economist who has worked at METR.; Megan Kinniment~A METR researcher known for work on long tasks.; Thomas Kwa~A METR researcher known for work on long tasks.; Lawrence Chan~A METR researcher.; Chris Painter~Works on policy at METR.; Nikola Jurkovic~A METR researcher.; Joel Becker~A METR researcher who studied how AI affects programmers.
`;
MORE[1] += `
86: DAIR=Distributed AI Research Institute~Timnit Gebru's independent institute.; AI Now Institute=AI Now=AI Now=AI Now~A policy research group focused on corporate power.; Algorithmic Justice League~Joy Buolamwini's group against biased AI.; Ada Lovelace Institute=Ada Lovelace~A British institute that studies AI and society.; Center for Humane Technology~Campaigns for technology that respects people.; Alan Turing Institute~The UK's national AI institute.; Mila~Yoshua Bengio's research institute in Montreal.; Vector Institute=Vector~A Canadian AI institute.; Stanford HAI=Human-Centered AI Institute~Stanford's institute for human-centered AI.; Stanford Center for AI Safety~A Stanford research center.; Eleos AI=Eleos=Eleos~Studies AI welfare.; Forecasting Research Institute~Runs large forecasting studies.; Open Philanthropy=OpenPhil~The big funder now called Coefficient Giving.; Schmidt Sciences~Funds AI safety science.; Frontier Model Forum~A safety group run by large AI companies.; MLCommons~Runs shared AI benchmarks, including safety ones.; Haize Labs=Haize~Builds automated red teaming tools.; Pattern Labs=Pattern~The former name of the security company Irregular.; Lakera~Protects AI apps from attacks.; Robust Intelligence~A company that tests AI for flaws.; Scale AI=SEAL=Scale~Runs private evaluations of AI models.; Patronus AI~Builds tools for testing language models.; Cooperative AI Foundation~Funds work on AI cooperation.; Collective Intelligence Project~Works on public input into AI.; Center for Democracy and Technology=CDT~A digital rights group that works on AI.; Electronic Frontier Foundation=EFF=Electronic Frontier=Electronic Frontier~A digital rights group that works on AI.; Access Now~A digital rights group that works on AI.; AlgorithmWatch~A European group that watches automated decisions.; European Center for Algorithmic Transparency~An EU body that studies algorithms.; Data and Society=Data & Society~A research group on technology and people.; Mozilla Foundation=Mozilla=Mozilla=Mozilla~Funds work on trustworthy AI.; Hugging Face~Hosts open models and works on AI ethics.; Microsoft=Microsoft Research~Has AI red team and responsible AI groups.; Meta=Meta AI=FAIR~Publishes AI safety tests and tools.; xAI~Publishes a risk framework for its models.; Amazon=AWS~Publishes a frontier AI safety framework.; Nvidia~Builds guardrail tools for AI.; Cohere=Cohere Labs~Publishes AI safety research.; Allen Institute for AI=AI2=Allen Institute for~Publishes open safety research.; Thorn~Fights child abuse material, including AI-made material.; Internet Watch Foundation=IWF=Internet Watch=Internet Watch~Fights child abuse material, including AI-made material.; NIST=National Institute of Standards and Technology~The US standards agency that houses CAISI.; IEEE~Writes engineering standards for AI.; ISO~Writes international standards, including for AI.; OECD~Runs an AI policy observatory.; UNESCO~Adopted global AI ethics principles.; United Nations=UN~Runs a scientific panel and dialogue on AI.; Japan AI Safety Institute=Japan AISI=Japan AI Safety=Japan AI Safety~Japan's government AI safety body.; Singapore AI Safety Institute=Singapore AISI=Singapore AI Safety=Singapore AI Safety~Singapore's government AI safety body.; Korea AI Safety Institute=Korea AISI=Korea AI Safety=Korea AI Safety~South Korea's government AI safety body.; Canadian AI Safety Institute=Canadian AI Safety~Canada's government AI safety body.; INESIA~France's AI evaluation body.; IndiaAI Safety Institute=India AI Safety Institute=IndiaAI Safety=IndiaAI Safety~India's government AI safety body.; Future of Humanity Institute=FHI=Future of Humanity=Future of Humanity~Nick Bostrom's Oxford institute, which closed in 2024.; Leverhulme Centre for the Future of Intelligence=LCFI~A Cambridge center on AI and society.; Oxford Martin School~Hosts work on AI governance.; Carnegie Endowment=Carnegie Endowment for International Peace~A think tank with AI policy work.; Brookings=Brookings Institution~A think tank with AI policy work.; Center for a New American Security=CNAS~A think tank that studies AI and security.; CSIS=Center for Strategic and International Studies~A think tank that studies AI policy.; Institute for Progress=IFP~A think tank that works on AI and science policy.; Federation of American Scientists=FAS~Works on AI and security policy.; Nuclear Threat Initiative=NTI=Nuclear Threat~Works on AI and biosecurity.; SecureBio~Tests whether AI could help make bioweapons.; Gryphon Scientific~Tested AI for biological risk.; RAND=RAND Corporation~A think tank that studies AI security.; Trail of Bits~A security firm that audits AI systems.; Humane Intelligence~Runs public AI red teaming.; OpenMined~Builds privacy tools for auditing AI.; EvalEval Coalition~Researchers working on better AI evaluations.; Cambridge AI Safety Hub=CAISH~A student and research group.; MIT AI Alignment=MAIA~A student group at MIT.; AI Safety Student Team=AISST~A student group at Harvard.; Stanford AI Alignment=SAIA~A student group at Stanford.; Cornell AI Alignment=CAIA~A student group at Cornell.; Oxford AI Safety Initiative=OAISI=Oxford AI Safety~A student group at Oxford.; Berkeley AI Safety Initiative=BASIS=Berkeley AI Safety~A student group at Berkeley.; Safe AI London~A community group in London.; AI Safety Initiative Georgia Tech=AISI Georgia Tech~A student group at Georgia Tech.; Global Partnership on AI~Governments cooperating on AI.; Center for AI Policy~A former advocacy group in Washington.; AI Safety Fund~Funds research through the Frontier Model Forum.; Legal Priorities Project~The former name of the Institute for Law & AI.; Stanford CRFM=Center for Research on Foundation Models~Runs the HELM tests and transparency index.; Center for AI and Digital Policy=CAIDP~Rates countries on AI policy.; Tarbell Center for AI Journalism=Tarbell~Trains and funds AI journalists.
`;
/* People: contributors named in the 2026 shallow review of technical AI safety (lesswrong.com). */
MORE[5] += `
82: Cameron Tice=Cam Tice~The 2026 safety research review lists them under “Data filtering & alignment pretraining”.;
Neil Rathi~The 2026 safety research review lists them under “Data filtering & alignment pretraining”.;
Julian Minder~The 2026 safety research review lists them under “Data filtering & alignment pretraining”.;
Kyle O'Brien=Kyle OBrien~The 2026 safety research review lists them under “Data filtering & alignment pretraining”.;
Jonathan Bostock~The 2026 safety research review lists them under “Steering & activation engineering”.;
Ashton Anderson~The 2026 safety research review lists them under “Data filtering & alignment pretraining”.;
Alex Cloud~The 2026 safety research review lists them under “Subliminal learning & data attribution”.;
James Chua~The 2026 safety research review lists them under “Generalization science”.;
Jan Dubiński~The 2026 safety research review lists them under “Emergent misalignment”.;
Usha Bhalla~The 2026 safety research review lists them under “Methods & tools”.;
Anna Sztyber-Betley~The 2026 safety research review lists them under “Emergent misalignment”.;
Jan Betley~The 2026 safety research review lists them under “Subliminal learning & data attribution”.;
Santiago Aranguri~The 2026 safety research review lists them under “Subliminal learning & data attribution”.;
Christopher Potts~The 2026 safety research review lists them under “Measuring & improving faithfulness”.;
Matthew Kowal~The 2026 safety research review lists them under “Subliminal learning & data attribution”.;
Gonçalo Paulo~The 2026 safety research review lists them under “Subliminal learning & data attribution”.;
Niels Warncke~The 2026 safety research review lists them under “Inoculation prompting”.;
Joseph Isaac Bloom=Joseph Bloom~The 2026 safety research review lists them under “Situational & evaluation awareness”.;
Zhengxuan Wu~The 2026 safety research review lists them under “Generalization science”.;
Julian Schulz~The 2026 safety research review lists them under “How training affects monitorability”.;
Arun Jose~The 2026 safety research review lists them under “Inoculation prompting”.;
Julian Stastny~The 2026 safety research review lists them under “Auditing methods & agents”.;
Lev McKinney~The 2026 safety research review lists them under “Generalization science”.;
Maxime Riché~The 2026 safety research review lists them under “Inoculation prompting”.;
Daniel Tan~The 2026 safety research review lists them under “Data filtering & alignment pretraining”.;
Harry Mayne~The 2026 safety research review lists them under “Generalization science”.;
Jacob Steinhardt~The 2026 safety research review lists them under “Methods & tools”.;
Aditi Raghunathan~The 2026 safety research review lists them under “Reward hacking & specification gaming”.;
Bruce W. Lee~The 2026 safety research review lists them under “Introspection, confessions & self-report”.;
Ariel D. Procaccia=Ariel Procaccia~The 2026 safety research review lists them under “Alignment training methods”.;
Tomek Korbak~The 2026 safety research review lists them under “Alignment training methods”.;
Micah Carroll~The 2026 safety research review lists them under “Eval science & validity”.;
Myra Cheng~The 2026 safety research review lists them under “Effects on users & society”.;
Dylan Hadfield-Menell~The 2026 safety research review lists them under “Alignment training methods”.;
Jake Ward~The 2026 safety research review lists them under “Reward hacking & specification gaming”.;
Aria Wong~The 2026 safety research review lists them under “Reward hacking & specification gaming”.;
Joshua Engels~The 2026 safety research review lists them under “CoT control, obfuscation & steganography”.;
Neel Nanda~The 2026 safety research review lists them under “Emergent misalignment”.;
Ziqian Zhong~The 2026 safety research review lists them under “Reward hacking & specification gaming”.;
Ivan Bercovich~The 2026 safety research review lists them under “Reward hacking & specification gaming”.;
Ryan Greenblatt~The 2026 safety research review lists them under “Reward-seeking & fitness-seeking”.;
Alex Mallen~The 2026 safety research review lists them under “Reward-seeking & fitness-seeking”.;
Aghyad Deeb~The 2026 safety research review lists them under “Reward-seeking & fitness-seeking”.;
Axel Højmark~The 2026 safety research review lists them under “Reward-seeking & fitness-seeking”.;
Jérémy Scheurer~The 2026 safety research review lists them under “Reward-seeking & fitness-seeking”.;
Edward James Young~The 2026 safety research review lists them under “Research strategy, lab plans & deals with AIs”.;
Alex Meinke~The 2026 safety research review lists them under “Reward-seeking & fitness-seeking”.;
Thomas Fel~The 2026 safety research review lists them under “Methods & tools”.;
Stefan Heimersheim~The 2026 safety research review lists them under “Internals & monitors as training signals”.;
Adam Gleave~The 2026 safety research review lists them under “Internals & monitors as training signals”.;
Connor Watts~The 2026 safety research review lists them under “Internals & monitors as training signals”.;
Jack Merullo~The 2026 safety research review lists them under “Internals & monitors as training signals”.;
Sam Marks=Samuel Marks~The 2026 safety research review lists them under “Persona science”.;
Johannes Treutlein~The 2026 safety research review lists them under “Persona science”.;
Owain Evans~The 2026 safety research review lists them under “Subliminal learning & data attribution”.;
Jan Kulveit~The 2026 safety research review lists them under “Persona science”.;
David Africa=David Demitri Africa~The 2026 safety research review lists them under “Data filtering & alignment pretraining”.;
Tim Hua~The 2026 safety research review lists them under “Incidents & case studies”.;
Kyuhee Kim~The 2026 safety research review lists them under “Persona science”.;
Cozmin Ududec~The 2026 safety research review lists them under “Persona science”.;
Chloe Li~The 2026 safety research review lists them under “Model specs, constitutions & character training”.;
Arya Jakkli~The 2026 safety research review lists them under “Model specs, constitutions & character training”.;
Fabien Roger~The 2026 safety research review lists them under “Model specs, constitutions & character training”.;
Zephaniah Roe~The 2026 safety research review lists them under “Eval science & validity”.;
Zachary Wojtowicz~The 2026 safety research review lists them under “Whose values: pluralistic & social-choice alignment”.;
Finale Doshi-Velez~The 2026 safety research review lists them under “Whose values: pluralistic & social-choice alignment”.;
Daniel Halpern~The 2026 safety research review lists them under “Whose values: pluralistic & social-choice alignment”.;
Evi Micha~The 2026 safety research review lists them under “Whose values: pluralistic & social-choice alignment”.;
Richard Ren~The 2026 safety research review lists them under “Model welfare & moral status”.;
Mantas Mazeika~The 2026 safety research review lists them under “Model welfare & moral status”.;
David J. Chalmers=David Chalmers~The 2026 safety research review lists them under “Model welfare & moral status”.;
Pavel Izmailov~The 2026 safety research review lists them under “Model welfare & moral status”.;
Leonard Dung~The 2026 safety research review lists them under “Model welfare & moral status”.;
Cameron Berg~The 2026 safety research review lists them under “Model welfare & moral status”.;
Euan Ong~The 2026 safety research review lists them under “Methods & tools”.;
Lucius Bushnaq~The 2026 safety research review lists them under “Methods & tools”.;
Wes Gurnee~The 2026 safety research review lists them under “Science of representations”.;
Nicholas Sofroniew~The 2026 safety research review lists them under “Science of representations”.;
Isaac Kauvar~The 2026 safety research review lists them under “Science of representations”.;
Jack Lindsey~The 2026 safety research review lists them under “Science of representations”.;
Daniel Beaglehole~The 2026 safety research review lists them under “Steering & activation engineering”.;
Alex McKenzie~The 2026 safety research review lists them under “Steering & activation engineering”.;
Atticus Geiger~The 2026 safety research review lists them under “Science of representations”.;
George Wang~The 2026 safety research review lists them under “Developmental interpretability & singular learning theory”.;
Daniel Murfet~The 2026 safety research review lists them under “Developmental interpretability & singular learning theory”.;
Andrew Gordon~The 2026 safety research review lists them under “Developmental interpretability & singular learning theory”.;
Garrett Baker~The 2026 safety research review lists them under “Developmental interpretability & singular learning theory”.;
Andrew Bo Liu~The 2026 safety research review lists them under “Dangerous-capability evals”.;
Samira Nedungadi~The 2026 safety research review lists them under “Dangerous-capability evals”.;
Bryce Cai~The 2026 safety research review lists them under “Dangerous-capability evals”.;
Victoria Krakovna~The 2026 safety research review lists them under “Scheming, sabotage & training gaming”.;
David Lindner~The 2026 safety research review lists them under “Scheming, sabotage & training gaming”.;
Nathaniel Mitrani Hadida~The 2026 safety research review lists them under “Scheming, sabotage & training gaming”.;
Robert Kirk~The 2026 safety research review lists them under “Scheming, sabotage & training gaming”.;
Alexandra Souly~The 2026 safety research review lists them under “Scheming, sabotage & training gaming”.;
Kai Fronsdal~The 2026 safety research review lists them under “Scheming, sabotage & training gaming”.;
Bronson Schoen~The 2026 safety research review lists them under “Situational & evaluation awareness”.;
Usman Anwar~The 2026 safety research review lists them under “CoT control, obfuscation & steganography”.;
Sahar Abdelnabi~The 2026 safety research review lists them under “Situational & evaluation awareness”.;
David Krueger~The 2026 safety research review lists them under “Measuring & improving faithfulness”.;
Jonas Geiping~The 2026 safety research review lists them under “Situational & evaluation awareness”.;
Marcus Williams~The 2026 safety research review lists them under “Eval science & validity”.;
Leo Schwinn~The 2026 safety research review lists them under “Eval science & validity”.;
Alexandra Chouldechova~The 2026 safety research review lists them under “Eval science & validity”.;
Abhay Sheshadri~The 2026 safety research review lists them under “Auditing methods & agents”.;
Rowan Wang~The 2026 safety research review lists them under “Auditing methods & agents”.;
Buck Shlegeris~The 2026 safety research review lists them under “How training affects monitorability”.;
Jack Hopkins~The 2026 safety research review lists them under “Auditing methods & agents”.;
Alek Westover~The 2026 safety research review lists them under “Subliminal learning & data attribution”.;
Sebastian Prasanna~The 2026 safety research review lists them under “Subliminal learning & data attribution”.;
Vivek Hebbar~The 2026 safety research review lists them under “Auditing methods & agents”.;
Dylan Xu~The 2026 safety research review lists them under “Model organisms & testbeds”.;
David Bau~The 2026 safety research review lists them under “Incidents & case studies”.;
Alan Cooney~The 2026 safety research review lists them under “Lie detection & deception probes”.;
Geoffrey Irving~The 2026 safety research review lists them under “Lie detection & deception probes”.;
Bartosz Cywiński~The 2026 safety research review lists them under “Emergent misalignment”.;
Uzay Macar~The 2026 safety research review lists them under “Introspection, confessions & self-report”.;
Li Yang~The 2026 safety research review lists them under “Introspection, confessions & self-report”.;
Florian Dietz~The 2026 safety research review lists them under “Introspection, confessions & self-report”.;
Francis Rhys Ward~The 2026 safety research review lists them under “Latent reasoning & new architectures”.;
Boaz Barak~The 2026 safety research review lists them under “Introspection, confessions & self-report”.;
Gabriel Wu~The 2026 safety research review lists them under “ARC's agenda of explaining and estimating model behaviour fr”.;
Jonah Brown-Cohen~The 2026 safety research review lists them under “Protocols that let weaker overseers give reliable signals fo”.;
Rohin Shah~The 2026 safety research review lists them under “Latent reasoning & new architectures”.;
Lukas Finnveden~The 2026 safety research review lists them under “Latent reasoning & new architectures”.;
Alexa Pan~The 2026 safety research review lists them under “Lab disclosures: system cards & risk reports”.;
Zheng-Xin Yong~The 2026 safety research review lists them under “Lab disclosures: system cards & risk reports”.;
Reilly Haskins~The 2026 safety research review lists them under “CoT control, obfuscation & steganography”.;
Elle Najt~The 2026 safety research review lists them under “CoT control, obfuscation & steganography”.;
Asa Cooper Stickland~The 2026 safety research review lists them under “Measuring & improving faithfulness”.;
Laura Ruis~The 2026 safety research review lists them under “Data poisoning & backdoors”.;
Yoshua Bengio~The 2026 safety research review lists them under “Non-agentic predictors as a safer design (LawZero's Scientis”.;
Max Kaufmann~The 2026 safety research review lists them under “How training affects monitorability”.;
Roland S. Zimmermann~The 2026 safety research review lists them under “How training affects monitorability”.;
Siddharth Boppana~The 2026 safety research review lists them under “Measuring & improving faithfulness”.;
Peter Hase~The 2026 safety research review lists them under “Measuring & improving faithfulness”.;
Lennart Bürger~The 2026 safety research review lists them under “Lie detection & deception probes”.;
Tyler Tracy~The 2026 safety research review lists them under “Control settings & protocols”.;
Mary Phuong~The 2026 safety research review lists them under “Control settings & protocols”.;
Adam Kaufman~The 2026 safety research review lists them under “Control settings & protocols”.;
Mikhail Terekhov~The 2026 safety research review lists them under “Control settings & protocols”.;
Rauno Arike~The 2026 safety research review lists them under “Latent reasoning & new architectures”.;
Sam Martin~The 2026 safety research review lists them under “Monitors”.;
Davis Brown~The 2026 safety research review lists them under “Weight & infrastructure security”.;
Simon Storf~The 2026 safety research review lists them under “Monitors”.;
Rich Barton-Cooper~The 2026 safety research review lists them under “Monitors”.;
Charlie Griffin~The 2026 safety research review lists them under “Control settings & protocols”.;
Gosha Kozhevnikov~The 2026 safety research review lists them under “Red-teaming monitors & control protocols”.;
Monika Jotautaitė~The 2026 safety research review lists them under “Red-teaming monitors & control protocols”.;
Luca Beurer-Kellner~The 2026 safety research review lists them under “Agent security & prompt injection”.;
Jerry Wei~The 2026 safety research review lists them under “Misuse safeguards & jailbreaks”.;
Zihan Wang~The 2026 safety research review lists them under “Misuse safeguards & jailbreaks”.;
Ekdeep Singh Lubana~The 2026 safety research review lists them under “Internals & monitors as training signals”.;
Lukas Struppek~The 2026 safety research review lists them under “Misuse safeguards & jailbreaks”.;
Kellin Pelrine~The 2026 safety research review lists them under “Misuse safeguards & jailbreaks”.;
Mark Russinovich~The 2026 safety research review lists them under “Open-weight tamper resistance & unlearning”.;
Blake Bullwinkel~The 2026 safety research review lists them under “Data poisoning & backdoors”.;
Giorgio Severi~The 2026 safety research review lists them under “Data poisoning & backdoors”.;
Charles Ye~The 2026 safety research review lists them under “Agent security & prompt injection”.;
Sizhe Chen~The 2026 safety research review lists them under “Agent security & prompt injection”.;
Yibo Peng~The 2026 safety research review lists them under “Agent security & prompt injection”.;
Chuan Guo~The 2026 safety research review lists them under “Agent security & prompt injection”.;
David Wagner~The 2026 safety research review lists them under “Agent security & prompt injection”.;
Tom Tseng~The 2026 safety research review lists them under “Open-weight tamper resistance & unlearning”.;
Cheng Jin~The 2026 safety research review lists them under “Open-weight tamper resistance & unlearning”.;
Andis Draguns~The 2026 safety research review lists them under “Data poisoning & backdoors”.;
Sumeet Ramesh Motwani~The 2026 safety research review lists them under “Data poisoning & backdoors”.;
Naci Cankaya~The 2026 safety research review lists them under “Weight & infrastructure security”.;
Dan Hendrycks~The 2026 safety research review lists them under “Model welfare & moral status”.;
Sarah Radway~The 2026 safety research review lists them under “Weight & infrastructure security”.;
Zachary Kenton~The 2026 safety research review lists them under “Protocols that let weaker overseers give reliable signals fo”.;
Ziyi Guan~The 2026 safety research review lists them under “Protocols that let weaker overseers give reliable signals fo”.;
Yael Tauman Kalai~The 2026 safety research review lists them under “Protocols that let weaker overseers give reliable signals fo”.;
Zoe Xi~The 2026 safety research review lists them under “Protocols that let weaker overseers give reliable signals fo”.;
Jan Hendrik Kirchner~The 2026 safety research review lists them under “Using AI agents to do safety research”.;
Aleksandr Bowkis~The 2026 safety research review lists them under “Using AI agents to do safety research”.;
Jacob Pfau~The 2026 safety research review lists them under “Protocols that let weaker overseers give reliable signals fo”.;
Anthony DiGiovanni~The 2026 safety research review lists them under “Failures that come from AI agents interacting”.;
David Thorstad~The 2026 safety research review lists them under “What corrigibility and shutdownability are and whether they ”.;
Max Harms~The 2026 safety research review lists them under “What corrigibility and shutdownability are and whether they ”.;
David Lorell~The 2026 safety research review lists them under “Whether minds converge on shared abstractions, and how to fo”.;
Jeremy Gillen~The 2026 safety research review lists them under “Whether minds converge on shared abstractions, and how to fo”.;
Jacob Hilton~The 2026 safety research review lists them under “ARC's agenda of explaining and estimating model behaviour fr”.;
Paul Christiano~The 2026 safety research review lists them under “ARC's agenda of explaining and estimating model behaviour fr”.;
Victor Lecomte~The 2026 safety research review lists them under “ARC's agenda of explaining and estimating model behaviour fr”.;
Wilson Wu~The 2026 safety research review lists them under “ARC's agenda of explaining and estimating model behaviour fr”.;
Michael Winer~The 2026 safety research review lists them under “ARC's agenda of explaining and estimating model behaviour fr”.;
George Robinson~The 2026 safety research review lists them under “ARC's agenda of explaining and estimating model behaviour fr”.;
Eric Neyman~The 2026 safety research review lists them under “ARC's agenda of explaining and estimating model behaviour fr”.;
Steve Byrnes=Steven Byrnes~The 2026 safety research review lists them under “Safety for AGI built from brain-like RL, including alignment”.;
Oliver Richardson~The 2026 safety research review lists them under “Non-agentic predictors as a safer design (LawZero's Scientis”.;
Orr Paradise~The 2026 safety research review lists them under “Non-agentic predictors as a safer design (LawZero's Scientis”.;
Matthew Khoriaty~The 2026 safety research review lists them under “Non-agentic predictors as a safer design (LawZero's Scientis”.;
Judy Hanwen Shen~The 2026 safety research review lists them under “Failures that come from AI agents interacting”.;
Olli Järviniemi~The 2026 safety research review lists them under “Incidents & case studies”.;
Jack Cable~The 2026 safety research review lists them under “Incidents & case studies”.;
Cinoo Lee~The 2026 safety research review lists them under “Effects on users & society”.;
Mrinank Sharma~The 2026 safety research review lists them under “Misuse safeguards & jailbreaks”.;
Lujain Ibrahim~The 2026 safety research review lists them under “Effects on users & society”.;
Kartik Chandra~The 2026 safety research review lists them under “Effects on users & society”.;
Canfer Akbulut~The 2026 safety research review lists them under “Effects on users & society”.;
Thomas H. Costello~The 2026 safety research review lists them under “Effects on users & society”.;
Cristina Menghini~The 2026 safety research review lists them under “Lab disclosures: system cards & risk reports”.;
Marius Hobbhahn~The 2026 safety research review lists them under “Monitors”.;
Eliezer Yudkowsky~The 2026 safety research review lists them under “Misalignment arguments & failure scenarios”.;
Richard Ngo~The 2026 safety research review lists them under “Research strategy, lab plans & deals with AIs”.;
Jesse Hoogland~The 2026 safety research review lists them under “Research strategy, lab plans & deals with AIs”.;
Florian Mai~The 2026 safety research review lists them under “Emergent misalignment”.;
Kei Nishimura-Gasparian~The 2026 safety research review lists them under “Inoculation prompting”.;
Jan Leike~The 2026 safety research review lists them under “Alignment training methods”.;
Samuel R. Bowman=Sam Bowman~The 2026 safety research review lists them under “Alignment training methods”.;
Karan Singhal~The 2026 safety research review lists them under “Alignment training methods”.;
Stephen Casper~The 2026 safety research review lists them under “Alignment training methods”.;
Natasha Jaques~The 2026 safety research review lists them under “Alignment training methods”.;
Hao Peng~The 2026 safety research review lists them under “Reward hacking & specification gaming”.;
Evan Hubinger~The 2026 safety research review lists them under “Reward-seeking & fitness-seeking”.;
Thomas McGrath~The 2026 safety research review lists them under “Internals & monitors as training signals”.;
Owen Lewis~The 2026 safety research review lists them under “Internals & monitors as training signals”.;
Nigel Shadbolt~The 2026 safety research review lists them under “Whose values: pluralistic & social-choice alignment”.;
Marina Jirotka~The 2026 safety research review lists them under “Whose values: pluralistic & social-choice alignment”.;
Lee Sharkey~The 2026 safety research review lists them under “Methods & tools”.;
Chen Xiong~The 2026 safety research review lists them under “Steering & activation engineering”.;
Stan van Wingerden~The 2026 safety research review lists them under “Developmental interpretability & singular learning theory”.;
William Snell~The 2026 safety research review lists them under “Developmental interpretability & singular learning theory”.;
Seth Donoughe~The 2026 safety research review lists them under “Dangerous-capability evals”.;
Philippos Giavridis~The 2026 safety research review lists them under “Dangerous-capability evals”.;
Sam Deverett~The 2026 safety research review lists them under “Dangerous-capability evals”.;
John Wilkinson~The 2026 safety research review lists them under “Dangerous-capability evals”.;
Jeffrey Ladish~The 2026 safety research review lists them under “Dangerous-capability evals”.;
Sebastian Farquhar~The 2026 safety research review lists them under “Scheming, sabotage & training gaming”.;
Yixiong Hao~The 2026 safety research review lists them under “Eval science & validity”.;
Sanmi Koyejo~The 2026 safety research review lists them under “Eval science & validity”.;
Chris Cundy~The 2026 safety research review lists them under “Lie detection & deception probes”.;
Yueh-Han Chen~The 2026 safety research review lists them under “CoT control, obfuscation & steganography”.;
Michael Hahn~The 2026 safety research review lists them under “CoT control, obfuscation & steganography”.;
Joachim Schaeffer~The 2026 safety research review lists them under “Red-teaming monitors & control protocols”.;
David Rein~The 2026 safety research review lists them under “Red-teaming monitors & control protocols”.;
Alwin Peng~The 2026 safety research review lists them under “Misuse safeguards & jailbreaks”.;
Eugene Bagdasarian~The 2026 safety research review lists them under “Agent security & prompt injection”.;
Cem Anil~The 2026 safety research review lists them under “Open-weight tamper resistance & unlearning”.;
Yisroel Mirsky~The 2026 safety research review lists them under “Open-weight tamper resistance & unlearning”.;
Christian Schroeder de Witt~The 2026 safety research review lists them under “Data poisoning & backdoors”.;
Chawin Sitawarin~The 2026 safety research review lists them under “Data poisoning & backdoors”.;
James Mickens~The 2026 safety research review lists them under “Weight & infrastructure security”.;
Maksym Andriushchenko~The 2026 safety research review lists them under “Weight & infrastructure security”.;
Denis Saklakov~The 2026 safety research review lists them under “What corrigibility and shutdownability are and whether they ”.;
Alfred Harwood~The 2026 safety research review lists them under “Whether minds converge on shared abstractions, and how to fo”.;
Sam Eisenstat~The 2026 safety research review lists them under “Whether minds converge on shared abstractions, and how to fo”.;
Michael Cohen~The 2026 safety research review lists them under “Non-agentic predictors as a safer design (LawZero's Scientis”.;
Shafi Goldwasser~The 2026 safety research review lists them under “Non-agentic predictors as a safer design (LawZero's Scientis”.;
Lewis Hammond~The 2026 safety research review lists them under “Failures that come from AI agents interacting”.;
Selena Zhang~The 2026 safety research review lists them under “Incidents & case studies”.;
Laura Weidinger~The 2026 safety research review lists them under “Effects on users & society”.;
Yinpeng Dong~The 2026 safety research review lists them under “Lab disclosures: system cards & risk reports”.;
Aengus Lynch~The 2026 safety research review lists them under “Lab disclosures: system cards & risk reports”.;
Summer Yue~The 2026 safety research review lists them under “Lab disclosures: system cards & risk reports”.;
Alex Turner=Alexander Matt Turner=TurnTrout~The 2026 safety research review lists them under “Misalignment arguments & failure scenarios”.;
Owen Cotton-Barratt~The 2026 safety research review lists them under “Research strategy, lab plans & deals with AIs”.
94: Puria Radmard~Co-wrote “Alignment Pretraining: AI Discourse Causes Self-Fulfilling (Mis)alignment” (2026).;
Samuel Ratnam~Co-wrote “Alignment Pretraining: AI Discourse Causes Self-Fulfilling (Mis)alignment” (2026).;
Alec Radford~Co-wrote “Shaping capabilities with token-level data filtering” (2026).;
Viktor Moskvoretskii~Co-wrote “Synthetic Persona Pretraining: Alignment from Token Zero” (2026).;
Raghav Singhal~Co-wrote “Synthetic Persona Pretraining: Alignment from Token Zero” (2026).;
Spencer Kitts~Co-wrote “Research Note: Filtering Subversion-Relevant Information From Pretraining Data Is Feasible” (2026).;
Sid Baines~Co-wrote “Stress-testing Alignment Midtraining” (2026).;
Maria Angelica Martinez~Co-wrote “Stress-testing Alignment Midtraining” (2026).;
Harsh Kumar~Co-wrote “Social Priors: Descriptions of AI Users Shape How Language Models Trust and Cooperate” (2026).;
George Eilender~Co-wrote “Social Priors: Descriptions of AI Users Shape How Language Models Trust and Cooperate” (2026).;
Roger Dearnaley~Co-wrote “Pretraining on Aligned AI Data Dramatically Reduces Misalignment—Even After Post-Training” (2026).;
Minh Le~Co-wrote “Language models transmit behavioural traits through hidden signals in data” (2026).;
Camila Blank~Co-wrote “Subliminal Learning Is Steering Vector Distillation” (2026).;
Agam Bhatia~Co-wrote “Subliminal Learning Is Steering Vector Distillation” (2026).;
Senthooran Rajamanoharan~Co-wrote “Subliminal Learning Is Steering Vector Distillation” (2026).;
Matt Clarke~Co-wrote “Homeopathic Learning: Diluting poisoned fine-tuning data can strengthen its effect” (2026).;
Ishaq Aden-Ali~Co-wrote “Subliminal Effects in Your Data: A General Mechanism via Log-Linearity” (2026).;
Noah Golowich~Co-wrote “Subliminal Effects in Your Data: A General Mechanism via Log-Linearity” (2026).;
Allen Liu~Co-wrote “Subliminal Effects in Your Data: A General Mechanism via Log-Linearity” (2026).;
Leon Bergen~Co-wrote “Predictive Data Debugging: Reveal and Shape What Your Model Learns” (2026).;
Sidharth Baskaran~Co-wrote “Predictive Data Debugging: Reveal and Shape What Your Model Learns” (2026).;
Frank Xiao~Co-wrote “Probe-Based Data Attribution: Discovering and Mitigating Undesirable Behaviors in LLM Post-T...” (2026).;
Ge Lei~Co-wrote “From Hating Owls to Hating People: Preference Labels Pass On a Judge's Persona but Not Its T...” (2026).;
Samuel J. Cooper~Co-wrote “From Hating Owls to Hating People: Preference Labels Pass On a Judge's Persona but Not Its T...” (2026).;
Zhuofan Ying~Co-wrote “Sycophantic Agreement Transfers with Neutral Data via Contrastive Preference Optimization” (2026).;
Louis Jaburi~Co-wrote “Concept Influence: Leveraging Interpretability to Improve Performance and Efficiency in Trai...” (2026).;
Nora Belrose~Co-wrote “The Unequal Influence of Bad Advice: Using Training Data Attribution to Modulate Emergent Mi...” (2026).;
Anna Soligo~Co-wrote “Emergent Misalignment is Easy, Narrow Misalignment is Hard” (2026).;
Edward Turner~Co-wrote “Emergent Misalignment is Easy, Narrow Misalignment is Hard” (2026).;
Satvik Golechha~Co-wrote “(Some) Natural Emergent Misalignment from Reward Hacking in Non-Production RL” (2026).;
Sid Black~Co-wrote “(Some) Natural Emergent Misalignment from Reward Hacking in Non-Production RL” (2026).;
Ariana M. Villegas-Suarez~Co-wrote “Knowingly Wrong: Training LLMs Against Their Own Beliefs can Induce Misalignment” (2026).;
Guido Freire~Co-wrote “Knowingly Wrong: Training LLMs Against Their Own Beliefs can Induce Misalignment” (2026).;
Sohan Venkatesh~Co-wrote “Knowingly Wrong: Training LLMs Against Their Own Beliefs can Induce Misalignment” (2026).;
Jiachen Zhao~Co-wrote “The Piggyback Hypothesis of Generalization: Explaining and Mitigating Emergent Misalignment” (2026).;
Aryaman Arora~Co-wrote “The Piggyback Hypothesis of Generalization: Explaining and Mitigating Emergent Misalignment” (2026).;
Oliver Daniels~Co-wrote “Inducing Emergent Misalignment from Reward Hacks with Iterative DPO” (2026).;
Perusha Moodley~Co-wrote “Inducing Emergent Misalignment from Reward Hacks with Iterative DPO” (2026).;
Benjamin M. Marlin~Co-wrote “Inducing Emergent Misalignment from Reward Hacks with Iterative DPO” (2026).;
Alex Martí Guiu~Co-wrote “Unfair and Unsafe: Everyday Bias Triggers Emergent Misalignment” (2026).;
Nicolas Zumarraga~Co-wrote “Unfair and Unsafe: Everyday Bias Triggers Emergent Misalignment” (2026).;
Kevin O'Sullivan~Co-wrote “Unfair and Unsafe: Everyday Bias Triggers Emergent Misalignment” (2026).;
Jason R. Brown~Co-wrote “Evil Spectra: How Optimisers can Amplify or Suppress Emergent Misalignment” (2026).;
Patrick Leask~Co-wrote “Evil Spectra: How Optimisers can Amplify or Suppress Emergent Misalignment” (2026).;
Joel Schreiber~Co-wrote “Overtrained” (2026).;
Ariel Goldstein~Co-wrote “Overtrained” (2026).;
Scott Emmons~Co-wrote “An update on inoculation prompting” (2026).;
Richard Qi~Co-wrote “An update on inoculation prompting” (2026).;
Monte MacDiarmid~Co-wrote “An update on inoculation prompting” (2026).;
Vili Kohonen~Co-wrote “Inoculation Adapters Improve Upon Inoculation Prompting” (2026).;
Kajetan Dymkiewicz~Co-wrote “Don't Inoculate Everything: Stratified Inoculation Prompting Narrows Backdoors and Preserves...” (2026).;
Tim Farrelly~Co-wrote “Don't Inoculate Everything: Stratified Inoculation Prompting Narrows Backdoors and Preserves...” (2026).;
Adam Prada~Co-wrote “Don't Inoculate Everything: Stratified Inoculation Prompting Narrows Backdoors and Preserves...” (2026).;
Yaowen Ye~Co-wrote “Mass Producing Training Data with Surprising Side Effects” (2026).;
Sarah Schwettmann~Co-wrote “Mass Producing Training Data with Surprising Side Effects” (2026).;
Jorio Cocola~Co-wrote “Story Imprinting: AI Assistants Absorb Traits from Human Characters They Resemble” (2026).;
Kaiqu Liang~Co-wrote “The Memory Trap: Language Agents Overgeneralize from Benign Interactions” (2026).;
Jaime Fernández Fisac~Co-wrote “The Memory Trap: Language Agents Overgeneralize from Benign Interactions” (2026).;
Thomas L. Griffiths~Co-wrote “The Memory Trap: Language Agents Overgeneralize from Benign Interactions” (2026).;
June Hunter~Co-wrote “Predicting how model propensities generalize out of distribution” (2026).;
Lily Wen~Co-wrote “Predicting how model propensities generalize out of distribution” (2026).;
Owen Terry~Co-wrote “Predicting how model propensities generalize out of distribution” (2026).;
Olina Mukherjee~Co-wrote “Is Persona Generalization Predictable?” (2026).;
Arnav Goel~Co-wrote “Is Persona Generalization Predictable?” (2026).;
Seoirse Murray~Co-wrote “Chunky Post-Training: Data Driven Failures of Generalization” (2026).;
Allison Qi~Co-wrote “Chunky Post-Training: Data Driven Failures of Generalization” (2026).;
Timothy Qian~Co-wrote “Chunky Post-Training: Data Driven Failures of Generalization” (2026).;
Ilia Sucholutsky~Co-wrote “Alignment Forecasting: Predicting Misalignment From Training Data” (2026).;
Julia Barth~Co-wrote “What Happens to the Goal? Distinct Failures of Policy Alignment in Goal Misgeneralization” (2026).;
Armin Sommer~Co-wrote “What Happens to the Goal? Distinct Failures of Policy Alignment in Goal Misgeneralization” (2026).;
Kunvar Thaman~Co-wrote “What Happens to the Goal? Distinct Failures of Policy Alignment in Goal Misgeneralization” (2026).;
Jiaxin Wen~Co-wrote “Generalization Dynamics of LM Pre-training” (2026).;
Dawn Song~Co-wrote “Generalization Dynamics of LM Pre-training” (2026).;
Jonathan Kutasov~Co-wrote “Teaching Claude Why” (2026).;
Adam Jermyn~Co-wrote “Teaching Claude Why” (2026).;
Itai Shapira~Co-wrote “How RLHF Amplifies Sycophancy” (2026).;
Gerdus Benade~Co-wrote “How RLHF Amplifies Sycophancy” (2026).;
Akshay V. Jagadeesh~Co-wrote “Reinforcement Learning Towards Broadly and Persistently Beneficial Models” (2026).;
Rahul K. Arora~Co-wrote “Reinforcement Learning Towards Broadly and Persistently Beneficial Models” (2026).;
Khaled Saab~Co-wrote “Reinforcement Learning Towards Broadly and Persistently Beneficial Models” (2026).;
Cameron Raymond~Co-wrote “How Far Does Alignment Midtraining Generalize?” (2026).;
Jingyu Zhang~Co-wrote “SIGMA: Self-Improving Alignment Generalization from a Model Spec” (2026).;
Shruti Palaskar~Co-wrote “SIGMA: Self-Improving Alignment Generalization from a Model Spec” (2026).;
Daniel Khashabi~Co-wrote “SIGMA: Self-Improving Alignment Generalization from a Model Spec” (2026).;
Stephane Hatgis-Kessell~Co-wrote “Mitigating Social Sycophancy via Pluralistic Preference Optimization” (2026).;
Xiaoxuan Hou~Co-wrote “Mitigating Social Sycophancy via Pluralistic Preference Optimization” (2026).;
Johann D. Gaebler~Co-wrote “From Constitutions to Control: Interpretable Rewards for Aligning Language Models” (2026).;
Calvin Isley~Co-wrote “From Constitutions to Control: Interpretable Rewards for Aligning Language Models” (2026).;
Max Lamparth~Co-wrote “From Constitutions to Control: Interpretable Rewards for Aligning Language Models” (2026).;
Luxi He~Co-wrote “Suppressing Misaligned Behaviors in Language Models” (2026).;
Pengcheng Jiang~Co-wrote “Suppressing Misaligned Behaviors in Language Models” (2026).;
Jifan Zhang~Co-wrote “Suppressing Misaligned Behaviors in Language Models” (2026).;
Dongyoon Hahm~Co-wrote “Alignment Tampering: How Reinforcement Learning from Human Feedback Is Exploited to Optimize...” (2026).;
Kimin Lee~Co-wrote “Alignment Tampering: How Reinforcement Learning from Human Feedback Is Exploited to Optimize...” (2026).;
Lingyu Li~Co-wrote “Representational Alignment Yields Generalizable Safety in Language Models” (2026).;
Yan Teng~Co-wrote “Representational Alignment Yields Generalizable Safety in Language Models” (2026).;
Yingchun Wang~Co-wrote “Representational Alignment Yields Generalizable Safety in Language Models” (2026).;
Boryeong Cho~Co-wrote “PLC-DPO: Posterior Label Correction in Noisy and Ambiguous Preference Optimization” (2026).;
Sumyeong Ahn~Co-wrote “PLC-DPO: Posterior Label Correction in Noisy and Ambiguous Preference Optimization” (2026).;
Se-Young Yun~Co-wrote “PLC-DPO: Posterior Label Correction in Noisy and Ambiguous Preference Optimization” (2026).;
Shawn Hu~Co-wrote “Gradient Routing Localizes and Removes Unintended Behaviors in RL” (2026).;
Lukas Helff~Co-wrote “LLMs Gaming Verifiers: RLVR can Lead to Reward Hacking” (2026).;
Quentin Delfosse~Co-wrote “LLMs Gaming Verifiers: RLVR can Lead to Reward Hacking” (2026).;
David Steinmann~Co-wrote “LLMs Gaming Verifiers: RLVR can Lead to Reward Hacking” (2026).;
Junran Wang~Co-wrote “Internalizing Goodhart's Law: Reinforcement Learning Can Change a Model's Judgment Standard ...” (2026).;
Qirui Jin~Co-wrote “Internalizing Goodhart's Law: Reinforcement Learning Can Change a Model's Judgment Standard ...” (2026).;
Zehao Jin~Co-wrote “Internalizing Goodhart's Law: Reinforcement Learning Can Change a Model's Judgment Standard ...” (2026).;
Ivgeni Segal~Co-wrote “Hardening Agent Benchmarks with Adversarial Hacker-Fixer Loops” (2026).;
Anas Mahmoud~Co-wrote “Reward Hacking in Rubric-Based Reinforcement Learning” (2026).;
MohammadHossein Rezaei~Co-wrote “Reward Hacking in Rubric-Based Reinforcement Learning” (2026).;
Zihao Wang~Co-wrote “Reward Hacking in Rubric-Based Reinforcement Learning” (2026).;
Bingchen Zhao~Co-wrote “SpecBench: Measuring Reward Hacking in Long-Horizon Coding Agents” (2026).;
Dhruv Srikanth~Co-wrote “SpecBench: Measuring Reward Hacking in Long-Horizon Coding Agents” (2026).;
Yuxiang Wu~Co-wrote “SpecBench: Measuring Reward Hacking in Long-Horizon Coding Agents” (2026).;
Chong Zeng~Co-wrote “Scalable Weak-to-Strong Verifier Hardening for Agent Environments” (2026).;
Kexun Zhang~Co-wrote “Scalable Weak-to-Strong Verifier Hardening for Agent Environments” (2026).;
Long Phan~Co-wrote “CheatBench: Measuring Reward Gaming in AI Agents” (2026).;
Stephen K. Yang~Co-wrote “CheatBench: Measuring Reward Gaming in AI Agents” (2026).;
Jason J. Lim~Co-wrote “CheatBench: Measuring Reward Gaming in AI Agents” (2026).;
Joey Yudelson~Co-wrote “Reward Hacking Without Egregious Misalignment in an RL-Only Setting” (2026).;
Vladimir Ivanov~Co-wrote “Reward Hacking Without Egregious Misalignment in an RL-Only Setting” (2026).;
Benjamin Wright~Co-wrote “Training a Misaligned Reward Seeker” (2026).;
Evgenia Nitishinskaya~Co-wrote “Measuring Reward-Seeking via Contrastive Belief Updates” (2026).;
Teun van der Weij~Co-wrote “Toward a Science of RL Dynamics: Introducing Trait Selection Decomposition” (2026).;
Paul M. Schindler~Co-wrote “Toward a Science of RL Dynamics: Introducing Trait Selection Decomposition” (2026).;
Joschka Braun~Co-wrote “Toward a Science of RL Dynamics: Introducing Trait Selection Decomposition” (2026).;
Lennie Wells~Co-wrote “Knowledge of graders can mediate selection for grader-targeting reasoning through RL” (2026).;
Anders Cairns Woodruff~Co-wrote “Are AIs more likely to pursue on-episode or beyond-episode reward?” (2026).;
Matt Feiszli~Co-wrote “Shaping & Monitoring Models through their Internal Representations” (2026).;
Mohammad Taufeeque~Co-wrote “The Obfuscation Atlas: Mapping Where Honesty Emerges in RLVR with Deception Probes” (2026).;
Aaditya Vikram Prasad~Co-wrote “Features as Rewards: Scalable Supervision for Open-Ended Tasks via Interpretability” (2026).;
Lena Libon~Co-wrote “Alignment via Training Against Probes Without Losing Monitorability” (2026).;
Alexander Panfilov~Co-wrote “Alignment via Training Against Probes Without Losing Monitorability” (2026).;
Ben Rank~Co-wrote “Alignment via Training Against Probes Without Losing Monitorability” (2026).;
Charlie Steiner~Co-wrote “Training on probes: What's going on” (2026).;
Michael E. Hochberg~Co-wrote “Fixed or just hidden? How AI safety penalties can select for concealed misbehavior” (2026).;
Christina Lu~Co-wrote “The Assistant Axis: Situating and Stabilizing the Default Persona of Language Models” (2026).;
Jack Gallagher~Co-wrote “The Assistant Axis: Situating and Stabilizing the Default Persona of Language Models” (2026).;
Jonathan Michala~Co-wrote “The Assistant Axis: Situating and Stabilizing the Default Persona of Language Models” (2026).;
Raymond Douglas~Co-wrote “The Artificial Self: Characterising the landscape of AI identity” (2026).;
Ondrej Havlicek~Co-wrote “The Artificial Self: Characterising the landscape of AI identity” (2026).;
Nick Levine~Co-wrote “Personas in a Pre-Internet Language Model” (2026).;
Oz Amram~Co-wrote “Post-Training isn't (Just) Persona Selection” (2026).;
Benjamin Berczi~Co-wrote “You Are What You Read: Misalignment via In-Context Persona Induction” (2026).;
Arjun Khandelwal~Co-wrote “To what extent is Qwen3-32B predicting its persona?” (2026).;
Benjamin Sturgeon~Co-wrote “When Role-playing, Do Models Believe What They Say?” (2026).;
Nevan Wichers~Co-wrote “Model Spec Midtraining: Improving How Alignment Training Generalizes” (2026).;
Sara Price~Co-wrote “Model Spec Midtraining: Improving How Alignment Training Generalizes” (2026).;
Zac Hatfield-Dodds~Co-wrote “Claude's new constitution” (2026).;
Drake Thomas~Co-wrote “Claude's new constitution” (2026).;
Mohammad Omar Khursheed~Co-wrote “"It's Just a Small Weapon": What Rewarding Misbehavior During RL Does to Character-Trained M...” (2026).;
Thomas Morris~Co-wrote “"It's Just a Small Weapon": What Rewarding Misbehavior During RL Does to Character-Trained M...” (2026).;
Anastasia Wei~Co-wrote “Teaching Qwen Why” (2026).;
Jack Thompson~Co-wrote “Teaching Qwen Why” (2026).;
Desiree Cho~Co-wrote “Constitutional Midtraining: Content Presence Drives Alignment Gains” (2026).;
Bernie Hogan~Co-wrote “Constitutional Midtraining: Content Presence Drives Alignment Gains” (2026).;
Arav Dhoot~Co-wrote “Character Training for Risk-Averse Agents” (2026).;
Punya Syon Pandey~Co-wrote “Character Training for Risk-Averse Agents” (2026).;
Jamie Johnson~Co-wrote “Character Training for Risk-Averse Agents” (2026).;
Michelle Si~Co-wrote “Algorithmic Impact Reveals the Hidden Social Choice Structure of Alignment” (2026).;
Kazusato Oko~Co-wrote “Distortion of AI Alignment Revisited: RLHF is a Decent Utilitarian Aligner” (2026).;
Annie Ulichney~Co-wrote “Distortion of AI Alignment Revisited: RLHF is a Decent Utilitarian Aligner” (2026).;
Nika Haghtalab~Co-wrote “Distortion of AI Alignment Revisited: RLHF is a Decent Utilitarian Aligner” (2026).;
Ezgi Korkmaz~Co-wrote “The Axiomatic Value of Regularization in AI Alignment from Human Preferences” (2026).;
Kunyang Li~Co-wrote “AI Wellbeing: Measuring and Improving the Functional Pleasure and Pain of AIs” (2026).;
Andy Q Han~Co-wrote “How's it going? Reinforcement learning in language models recruits a functional welfare axis” (2026).;
Valen Tagliabue~Co-wrote “The Pain Axis: LLMs Represent Self-Directed Harm and Act on It” (2026).;
Subhash Kantamneni~Co-wrote “Natural Language Autoencoders Produce Unsupervised Explanations of LLM Activations” (2026).;
Dan Braun~Co-wrote “Interpreting Language Model Parameters” (2026).;
Oliver Clive-Griffin~Co-wrote “Interpreting Language Model Parameters” (2026).;
Anton Korznikov~Co-wrote “Sanity Checks for Sparse Autoencoders: Do SAEs Beat Random Baselines?” (2026).;
Andrey Galichin~Co-wrote “Sanity Checks for Sparse Autoencoders: Do SAEs Beat Random Baselines?” (2026).;
Alexey Dontsov~Co-wrote “Sanity Checks for Sparse Autoencoders: Do SAEs Beat Random Baselines?” (2026).;
Dami Choi~Co-wrote “Scaling Activation Oracles to Trillion-Parameter Models” (2026).;
Vincent Huang~Co-wrote “Scaling Activation Oracles to Trillion-Parameter Models” (2026).;
Anish Mudide~Co-wrote “Scaling Activation Oracles to Trillion-Parameter Models” (2026).;
Adam Karvonen~Co-wrote “Evaluating Explanations of LLM Behavior In The Wild with Counterfactual Experiments” (2026).;
Mozes Jacobs~Co-wrote “Uncovering Neural Geometry in Vision Models With Block-Sparse Featurizers” (2026).;
Grace Luo~Co-wrote “Learning a Generative Meta-Model of LLM Activations” (2026).;
Jiahai Feng~Co-wrote “Learning a Generative Meta-Model of LLM Activations” (2026).;
Trevor Darrell~Co-wrote “Learning a Generative Meta-Model of LLM Activations” (2026).;
Can Rager~Co-wrote “Do Sparse Autoencoders Capture Concept Manifolds?” (2026).;
Adam Pearce~Co-wrote “Verbalizable Representations Form a Global Workspace in Language Models” (2026).;
Nick Cammarata~Co-wrote “Neural Networks Are Already Clean” (2026).;
William Saunders~Co-wrote “Emotion Concepts and their Function in a Large Language Model” (2026).;
Arjun Patrawala~Co-wrote “LLM Layers Immediately Correct Each Other” (2026).;
Erik Jones~Co-wrote “LLM Layers Immediately Correct Each Other” (2026).;
Nick Jiang~Co-wrote “The Value Axis: Language Models Encode Whether They're on the Right Track” (2026).;
Hadas Orgad~Co-wrote “Large Language Models Generate Harmful Responses Using a Distinct Mechanism” (2026).;
Boyi Wei~Co-wrote “Large Language Models Generate Harmful Responses Using a Distinct Mechanism” (2026).;
Kaden Zheng~Co-wrote “Large Language Models Generate Harmful Responses Using a Distinct Mechanism” (2026).;
Sheridan Feucht~Co-wrote “A Geometric Calculator Inside a Neural Network” (2026).;
Tal Haklay~Co-wrote “A Geometric Calculator Inside a Neural Network” (2026).;
Manav Pandey~Co-wrote “LLMs Know They're Wrong and Agree Anyway: The Shared Sycophancy-Lying Circuit” (2026).;
Oscar Gilg~Co-wrote “Probing Persona-Dependent Preferences in Language Models” (2026).;
Pierre Beckmann~Co-wrote “Probing Persona-Dependent Preferences in Language Models” (2026).;
Daniel Paleka~Co-wrote “Probing Persona-Dependent Preferences in Language Models” (2026).;
Adityanarayanan Radhakrishnan~Co-wrote “Toward universal steering and monitoring of AI models” (2026).;
Enric Boix-Adserà~Co-wrote “Toward universal steering and monitoring of AI models” (2026).;
Clément Dumas~Co-wrote “Steering towards “automated grading” degrades alignment” (2026).;
Chong Yong Ong~Co-wrote “Forecasting Side Effects of Activation Steering” (2026).;
Alson Wei Jie Sim~Co-wrote “Forecasting Side Effects of Activation Steering” (2026).;
Peixin Zhang~Co-wrote “Forecasting Side Effects of Activation Steering” (2026).;
Yuxiao Li~Co-wrote “Analysing the Safety Pitfalls of Steering Vectors” (2026).;
Alina Fastowski~Co-wrote “Analysing the Safety Pitfalls of Steering Vectors” (2026).;
Efstratios Zaradoukas~Co-wrote “Analysing the Safety Pitfalls of Steering Vectors” (2026).;
Daniel Wurgaft~Co-wrote “Steering Along Manifolds to Control Neural Networks” (2026).;
Keenan Pepper~Co-wrote “Endogenous Resistance to Activation Steering in Language Models” (2026).;
Stijn Servaes~Co-wrote “Endogenous Resistance to Activation Steering in Language Models” (2026).;
Aruna Sankaranarayanan~Co-wrote “Activation Steering via Generative Causal Mediation” (2026).;
Amir Zur~Co-wrote “Activation Steering via Generative Causal Mediation” (2026).;
Max Adam~Co-wrote “Spectroscopy at Scale: Finding Interpretable Structure in Pythia-1.4B” (2026).;
Zach Furman~Co-wrote “Deep learning as program synthesis” (2026).;
Chris Elliott~Co-wrote “Interpreting Reinforcement Learning Agents with Susceptibilities” (2026).;
Einar Urdshals~Co-wrote “Interpreting Reinforcement Learning Agents with Susceptibilities” (2026).;
David Quarel~Co-wrote “Interpreting Reinforcement Learning Agents with Susceptibilities” (2026).;
Zach Stein-Perlman~Co-wrote “METR: Independent Assessment of AI R&D Acceleration at Anthropic in October 2026” (2026).;
Chen Bo Calvin Zhang~Co-wrote “LLM Novice Uplift on Dual-Use” (2026).;
Christina Q. Knight~Co-wrote “LLM Novice Uplift on Dual-Use” (2026).;
Nicholas Kruus~Co-wrote “LLM Novice Uplift on Dual-Use” (2026).;
Hardik Bhatnagar~Co-wrote “PostTrainBench: Can LLM Agents Automate LLM Post-Training?” (2026).;
Ameya Prabhu~Co-wrote “PostTrainBench: Can LLM Agents Automate LLM Post-Training?” (2026).;
Linus Folkerts~Co-wrote “Measuring AI Agents' Progress on Multi-Step Cyber Attack Scenarios” (2026).;
Will Payne~Co-wrote “Measuring AI Agents' Progress on Multi-Step Cyber Attack Scenarios” (2026).;
Simon Inman~Co-wrote “Measuring AI Agents' Progress on Multi-Step Cyber Attack Scenarios” (2026).;
Alena Air~Co-wrote “Language Models Can Autonomously Hack and Self-Replicate” (2026).;
Nikolaj Kotov~Co-wrote “Language Models Can Autonomously Hack and Self-Replicate” (2026).;
Rahul Marchand~Co-wrote “Quantifying Frontier LLM Capabilities for Container Sandbox Escape” (2026).;
Art O Cathain~Co-wrote “Quantifying Frontier LLM Capabilities for Container Sandbox Escape” (2026).;
Jerome Wynne~Co-wrote “Quantifying Frontier LLM Capabilities for Container Sandbox Escape” (2026).;
Tom Cunningham~Co-wrote “Expenditure Horizon: Measuring Optimization Ability, with an Application to NanoGPT” (2026).;
Manish Shetty~Co-wrote “Expenditure Horizon: Measuring Optimization Ability, with an Application to NanoGPT” (2026).;
Vincent Cheng~Co-wrote “Expenditure Horizon: Measuring Optimization Ability, with an Application to NanoGPT” (2026).;
Xinyu Lu~Co-wrote “The Meta-Agent Challenge: Are Current Agents Capable of Autonomous Agent Development?” (2026).;
Tianshu Wang~Co-wrote “The Meta-Agent Challenge: Are Current Agents Capable of Autonomous Agent Development?” (2026).;
Pengbo Wang~Co-wrote “The Meta-Agent Challenge: Are Current Agents Capable of Autonomous Agent Development?” (2026).;
Yang Zhou~Co-wrote “Singularity-Bench: Can Agents Build Agents?” (2026).;
Krish Agarwal~Co-wrote “Singularity-Bench: Can Agents Build Agents?” (2026).;
Zhuoming Chen~Co-wrote “Singularity-Bench: Can Agents Build Agents?” (2026).;
Keshav Shenoy~Co-wrote “Auditors Struggle to Catch Sabotage in End-to-End Transcripts of AI Safety Research” (2026).;
Anthony Zang~Co-wrote “Auditors Struggle to Catch Sabotage in End-to-End Transcripts of AI Safety Research” (2026).;
Eric Gan~Co-wrote “Auditors Struggle to Catch Sabotage in End-to-End Transcripts of AI Safety Research” (2026).;
Mia Hopman~Co-wrote “Evaluating and Understanding Scheming Propensity in LLM Agents” (2026).;
Jannes Elstner~Co-wrote “Evaluating and Understanding Scheming Propensity in LLM Agents” (2026).;
Maria Avramidou~Co-wrote “Evaluating and Understanding Scheming Propensity in LLM Agents” (2026).;
Eyon Jang~Co-wrote “Exploration Hacking: Can LLMs Learn to Resist RL Training?” (2026).;
Damon Falck~Co-wrote “Exploration Hacking: Can LLMs Learn to Resist RL Training?” (2026).;
Lewis Ho~Co-wrote “Realistic honeypot evaluations for scheming propensity” (2026).;
Ezra Newman~Co-wrote “GLM-5.3 Sometimes Considers How Train-Time Actions Shape Future Behavior” (2026).;
Bart Jaworski~Co-wrote “Training Natural Schemers: RL Can Amplify Oversight-Conditional Behavior” (2026).;
Fred Bruford~Co-wrote “Training Natural Schemers: RL Can Amplify Oversight-Conditional Behavior” (2026).;
Emil Ryd~Co-wrote “Removing Sandbagging in LLMs by Training with Weak Supervision” (2026).;
Henning Bartsch~Co-wrote “Removing Sandbagging in LLMs by Training with Weak Supervision” (2026).;
Yujin Potter~Co-wrote “Peer-Preservation in Frontier Models” (2026).;
Nicholas Crispino~Co-wrote “Peer-Preservation in Frontier Models” (2026).;
Vincent Siu~Co-wrote “Peer-Preservation in Frontier Models” (2026).;
Felix Hofstätter~Co-wrote “Reinforcing long-term AI R&D decision-making can make models covertly resist correction” (2026).;
Cassidy Laidlaw~Co-wrote “User awareness in frontier models” (2026).;
Thomas Read~Co-wrote “Reproducing steering against evaluation awareness in a large open-weight model” (2026).;
Nathalie Kirch~Co-wrote “How Does Reinforcement Learning Select for Model Cognition? A Case Study of Verbalised Evalu...” (2026).;
Changling Li~Co-wrote “Decomposing and Measuring Evaluation Awareness” (2026).;
Terry Jingchen Zhang~Co-wrote “Decomposing and Measuring Evaluation Awareness” (2026).;
Jie Zhang~Co-wrote “Decomposing and Measuring Evaluation Awareness” (2026).;
Amelie Knecht~Co-wrote “Evaluation Awareness in Language Models Has Limited Effect on Behaviour” (2026).;
Lucas Florin~Co-wrote “Evaluation Awareness in Language Models Has Limited Effect on Behaviour” (2026).;
Thilo Hagendorff~Co-wrote “Evaluation Awareness in Language Models Has Limited Effect on Behaviour” (2026).;
Axel Ahlqvist~Co-wrote “Improving Evaluation Realism with Inference-Time Compute and Deployment Scaffolds” (2026).;
Richard Guan~Co-wrote “Improving Evaluation Realism with Inference-Time Compute and Deployment Scaffolds” (2026).;
Juan-Pablo Rivera~Co-wrote “Improving Evaluation Realism with Inference-Time Compute and Deployment Scaffolds” (2026).;
Katharina Deckenbach~Co-wrote “Models That Know How Evaluations Are Designed Score Safer” (2026).;
Haritz Puerto~Co-wrote “Models That Know How Evaluations Are Designed Score Safer” (2026).;
Hannah Sheahan~Co-wrote “Predicting LLM Safety Before Release by Simulating Deployment” (2026).;
Moritz Ladenburger~Co-wrote “A Coin Flip for Safety: LLM Judges Fail to Reliably Measure Adversarial Robustness” (2026).;
Tim Beyer~Co-wrote “A Coin Flip for Safety: LLM Judges Fail to Reliably Measure Adversarial Robustness” (2026).;
A. Feder Cooper~Co-wrote “Comparison requires valid measurement: Rethinking attack success rate comparisons in AI red ...” (2026).;
Solon Barocas~Co-wrote “Comparison requires valid measurement: Rethinking attack success rate comparisons in AI red ...” (2026).;
Rico Angell~Co-wrote “Estimating Tail Risks in Language Model Output Distributions” (2026).;
Zachary Horvitz~Co-wrote “Estimating Tail Risks in Language Model Output Distributions” (2026).;
Vansh Gupta~Co-wrote “Position: Anthropomorphic Misalignment Research Needs Stronger Evidence” (2026).;
Peter Nutter~Co-wrote “Position: Anthropomorphic Misalignment Research Needs Stronger Evidence” (2026).;
Samuel Stante~Co-wrote “Position: Anthropomorphic Misalignment Research Needs Stronger Evidence” (2026).;
Jiaqi Shao~Co-wrote “Do Agent Benchmarks Measure Capability? Protocol Validity in the Age of Agentic AI” (2026).;
Hanck Chen~Co-wrote “Do Agent Benchmarks Measure Capability? Protocol Validity in the Age of Agentic AI” (2026).;
Wei Zhang~Co-wrote “Do Agent Benchmarks Measure Capability? Protocol Validity in the Age of Agentic AI” (2026).;
Joshua Fonseca Rivera~Co-wrote “Item Response Theory for AI Safety” (2026).;
Neil Shah~Co-wrote “Item Response Theory for AI Safety” (2026).;
Francisco Pernice~Co-wrote “Predicting Rare LLM Failures with 30× Fewer Rollouts” (2026).;
Enyi Jiang~Co-wrote “When Behavioral Safety Evaluation Fails: A Representation-Level Perspective” (2026).;
Anders Gjølbye~Co-wrote “When Behavioral Safety Evaluation Fails: A Representation-Level Perspective” (2026).;
Yibo Jacky Zhang~Co-wrote “When Behavioral Safety Evaluation Fails: A Representation-Level Perspective” (2026).;
Risto Uuk~Co-wrote “Assessing the Empirical Evidence for Loss of Control from Agentic General-Purpose AI” (2026).;
Santeri Koivula~Co-wrote “Assessing the Empirical Evidence for Loss of Control from Agentic General-Purpose AI” (2026).;
Lorenzo Pacchiardi~Co-wrote “Assessing the Empirical Evidence for Loss of Control from Agentic General-Purpose AI” (2026).;
Aidan Ewart~Co-wrote “AuditBench: Evaluating Alignment Auditing Techniques on Models with Hidden Behaviors” (2026).;
Elias Kempf~Co-wrote “AuditBench: Evaluating Alignment Auditing Techniques on Models with Hidden Behaviors” (2026).;
Andrew Mack~Co-wrote “Mechanistically Eliciting Latent Behaviors in Language Models” (2026).;
Nina Panickssery~Co-wrote “Mechanistically Eliciting Latent Behaviors in Language Models” (2026).;
Paul Rosu~Co-wrote “Training Alignment Auditors via Reinforcement Learning” (2026).;
Aditya Singh~Co-wrote “Model Forensics: Investigating Whether Concerning Behavior Reflects Misalignment” (2026).;
Gerson Kroiz~Co-wrote “Model Forensics: Investigating Whether Concerning Behavior Reflects Misalignment” (2026).;
Aryan Bhatt~Co-wrote “Auditing Sabotage Bench: A Benchmark for Detecting and Fixing Research Sabotage in ML Codebases” (2026).;
Neil Chowdhury~Co-wrote “WeirdChat” (2026).;
Kaiying Hou~Co-wrote “WeirdChat” (2026).;
Boyd Kane~Co-wrote “Uncovering Hidden Behaviours in Language Models via Limited-Parameter Finetuning” (2026).;
Jo J. Jiao~Co-wrote “Uncovering Hidden Behaviours in Language Models via Limited-Parameter Finetuning” (2026).;
Elizabeth Donoway~Co-wrote “Uncovering Hidden Behaviours in Language Models via Limited-Parameter Finetuning” (2026).;
Dipika Khullar~Co-wrote “Overthinking: Amplifying reasoning weights makes models reveal their secrets” (2026).;
Andrzej Szablewski~Co-wrote “The Model Organism Lottery: Model Organism Interpretability Strongly Depends on Training Met...” (2026).;
Gabriel Konar-Steenberg~Co-wrote “The Model Organism Lottery: Model Organism Interpretability Strongly Depends on Training Met...” (2026).;
Raffaello Fornasiere~Co-wrote “The Model Organism Lottery: Model Organism Interpretability Strongly Depends on Training Met...” (2026).;
Vasisht Duddu~Co-wrote “Designing Deceptive Model Organisms that Successfully Evade Auditing” (2026).;
Mark Wang~Co-wrote “Designing Deceptive Model Organisms that Successfully Evade Auditing” (2026).;
Lipeng He~Co-wrote “Designing Deceptive Model Organisms that Successfully Evade Auditing” (2026).;
Lennart Finke~Co-wrote “Towards Robust Model Organisms for Eliciting Latent Knowledge” (2026).;
Euodia Dodd~Co-wrote “Towards Robust Model Organisms for Eliciting Latent Knowledge” (2026).;
Daniel Donnelly~Co-wrote “A Model Organism for Studying Unverbalized Evaluation Awareness” (2026).;
Evan Chapple~Co-wrote “A Model Organism for Studying Unverbalized Evaluation Awareness” (2026).;
Khoi Tran~Co-wrote “Test your interpretability techniques by de-censoring Chinese models” (2026).;
Andrew Draganov~Co-wrote “Your Model Organisms Might Be Fried” (2026).;
Xilin Wang~Co-wrote “How to train your model organism” (2026).;
Byron C. Wallace~Co-wrote “How to train your model organism” (2026).;
Mohammed Abu Baker~Co-wrote “Most Current Model Organisms Are Leaky: Perplexity Differencing Often Reveals Finetuning Obj...” (2026).;
Luca Baroni~Co-wrote “Most Current Model Organisms Are Leaky: Perplexity Differencing Often Reveals Finetuning Obj...” (2026).;
Dan Wilhelm~Co-wrote “Most Current Model Organisms Are Leaky: Perplexity Differencing Often Reveals Finetuning Obj...” (2026).;
Alfie Lamerton~Co-wrote “Narrow Secret Loyalty Dodges Black-Box Audits” (2026).;
Oskar J. Hollinsworth~Co-wrote “Telling FIBS: Probes Effectively Detect Sabotage and Catch Unverbalized Deception” (2026).;
Alex F. Spies~Co-wrote “Telling FIBS: Probes Effectively Detect Sabotage and Catch Unverbalized Deception” (2026).;
Tigist Diriba~Co-wrote “Telling FIBS: Probes Effectively Detect Sabotage and Catch Unverbalized Deception” (2026).;
Helena Casademunt~Co-wrote “Censored LLMs as a Natural Testbed for Secret Knowledge Elicitation” (2026).;
Maximilian von Klinski~Co-wrote “Stress-Testing LLM Lie Detectors: Role-Play Failures and Spurious Correlations” (2026).;
Sebastian Lapuschkin~Co-wrote “Stress-Testing LLM Lie Detectors: Role-Play Failures and Spurious Correlations” (2026).;
Wojciech Samek~Co-wrote “Stress-Testing LLM Lie Detectors: Role-Play Failures and Spurious Correlations” (2026).;
Ruta Binkyte~Co-wrote “Token or Truth? Testing Whether Linear Probes Track Falsity or Affirmation” (2026).;
Ivaxi Sheth~Co-wrote “Token or Truth? Testing Whether Linear Probes Track Falsity or Affirmation” (2026).;
Tanja Baeumel~Co-wrote “Token or Truth? Testing Whether Linear Probes Track Falsity or Affirmation” (2026).;
Hiskias Dingeto~Co-wrote “A Lie Detector Test for Language Models: Reading Knowledge a Model Won't Reveal” (2026).;
Alex Lin Wang~Co-wrote “Training Language Models for Introspective Oversight” (2026).;
Linus Yifeng Tang~Co-wrote “Training Language Models for Introspective Oversight” (2026).;
Anton Poletaev~Co-wrote “Split Personality Training: Revealing Latent Knowledge Through Alternate Personalities (Rese...” (2026).;
Steven Merriel~Co-wrote “Split Personality Training: Revealing Latent Knowledge Through Alternate Personalities (Rese...” (2026).;
Emilio Ferrara~Co-wrote “Open-Weight Masked Introspection: Measuring What Language Models Can Report About Their Own ...” (2026).;
Theia Pearson-Vogel~Co-wrote “Latent Introspection: Models Can Detect Prior Concept Injections” (2026).;
Martin Vanek~Co-wrote “Latent Introspection: Models Can Detect Prior Concept Injections” (2026).;
Marek Kowalski~Co-wrote “Measuring Activation Control in LLMs” (2026).;
Jeremy Chen~Co-wrote “Why we are excited about confession!” (2026).;
Damiano Fornasiere~Co-wrote “Language models recognize dropout and Gaussian noise applied to their activations” (2026).;
Mirko Bronzi~Co-wrote “Language models recognize dropout and Gaussian noise applied to their activations” (2026).;
Dewi Gould~Co-wrote “Think Fast: Estimating No-CoT Task-Completion Time Horizons of Frontier AI Models” (2026).;
Jordan Taylor~Co-wrote “Evidence and Trends in AI Monitorability” (2026).;
Nix Goldowsky-Dill~Co-wrote “Evidence and Trends in AI Monitorability” (2026).;
Tomer Ashuach~Co-wrote “Can Latent Reasoning Drive LLM Outputs Without a Trace?” (2026).;
Zorik Gekhman~Co-wrote “Can Latent Reasoning Drive LLM Outputs Without a Trace?” (2026).;
Avi Caciularu~Co-wrote “Can Latent Reasoning Drive LLM Outputs Without a Trace?” (2026).;
Nick Kuhn~Co-wrote “Deep recurrent models are less robustly CoT-monitorable than normal CoT models in a toy setting” (2026).;
Evie Hu~Co-wrote “Deep recurrent models are less robustly CoT-monitorable than normal CoT models in a toy setting” (2026).;
Nathan Sheffield~Co-wrote “An operationalization of opaque serial depth” (2026).;
Vatsal Baherwani~Co-wrote “Not All LLM Reasoning is Visible in the Chain-of-Thought” (2026).;
Tom Goldstein~Co-wrote “Not All LLM Reasoning is Visible in the Chain-of-Thought” (2026).;
Ashwinee Panda~Co-wrote “Not All LLM Reasoning is Visible in the Chain-of-Thought” (2026).;
Robert McCarthy~Co-wrote “Reasoning Models Struggle to Control their Chains of Thought” (2026).;
Benjamin Arnav~Co-wrote “Controllable Chains of Thought Can Reveal Less” (2026).;
Miles Wang~Co-wrote “Controllable Chains of Thought Can Reveal Less” (2026).;
Julianna Piskorz~Co-wrote “A Decision-Theoretic Formalisation of Steganography With Applications to LLM Monitoring” (2026).;
David D. Baek~Co-wrote “A Decision-Theoretic Formalisation of Steganography With Applications to LLM Monitoring” (2026).;
Mohammadali Mohammadkhani~Co-wrote “Hidden Reasoning Must Leak, but Need Not Be Readable: Fundamental Opportunities and Limits f...” (2026).;
Madhava Krishna~Co-wrote “Hidden Reasoning Must Leak, but Need Not Be Readable: Fundamental Opportunities and Limits f...” (2026).;
Yash Sarrof~Co-wrote “Hidden Reasoning Must Leak, but Need Not Be Readable: Fundamental Opportunities and Limits f...” (2026).;
Lukas Fülle~Co-wrote “Learning Steganography Is Easy, Learning Steganographic Reasoning Is Hard” (2026).;
Rieke Fruengel~Co-wrote “Learning Steganography Is Easy, Learning Steganographic Reasoning Is Hard” (2026).;
Uriel Dolev~Co-wrote “Reasoning Models Can Control Their Chains of Thought When They Tell Themselves To” (2026).;
Idan Schwartz~Co-wrote “Reasoning Models Can Control Their Chains of Thought When They Tell Themselves To” (2026).;
Yoav Goldberg~Co-wrote “Reasoning Models Can Control Their Chains of Thought When They Tell Themselves To” (2026).;
Ari Karchmer~Co-wrote “Chains of Unintelligible Thought: Cryptographic Foundations and Agentic Risks” (2026).;
Bilal Chughtai~Co-wrote “Training on Documents About Monitoring Leads to CoT Obfuscation” (2026).;
Xander Davies~Co-wrote “Prompted CoT Early Exit Undermines the Monitoring Benefits of CoT Uncontrollability” (2026).;
Hugh Van Deventer~Co-wrote “The First Few Tokens Matter: Understanding Chain-of-Thought Controllability” (2026).;
Dmitrii Troitskii~Co-wrote “The First Few Tokens Matter: Understanding Chain-of-Thought Controllability” (2026).;
Mia Taylor~Co-wrote “Strategic Obfuscation of Deceptive Reasoning in Language Models” (2026).;
Thomas Jiralerspong~Co-wrote “Noticing the Watcher: LLM Agents Can Infer CoT Monitoring from Blocking Feedback” (2026).;
Flemming Kondrup~Co-wrote “Noticing the Watcher: LLM Agents Can Infer CoT Monitoring from Blocking Feedback” (2026).;
Tianyi Lorena Yan~Co-wrote “Reward Misspecification Degrades Chain-of-Thought Monitorability” (2026).;
John Hewitt~Co-wrote “Reward Misspecification Degrades Chain-of-Thought Monitorability” (2026).;
Sassan Bhanji~Co-wrote “Chain-of-thought obfuscation learned from output supervision can generalise to unseen tasks” (2026).;
Tim Bakker~Co-wrote “Analyzing and Improving Chain-of-Thought Monitorability Through Information Theory” (2026).;
Dana Kianfar~Co-wrote “Analyzing and Improving Chain-of-Thought Monitorability Through Information Theory” (2026).;
Aswin Surya~Co-wrote “We don't understand whether GDM intentionally trains on CoT” (2026).;
Annabel Ma~Co-wrote “Reasoning Theater: Disentangling Model Beliefs from Chain-of-Thought” (2026).;
Max Loeffler~Co-wrote “Reasoning Theater: Disentangling Model Beliefs from Chain-of-Thought” (2026).;
Christos Louizos~Co-wrote “Monitorability Is Trainable: Post-Training for CoT Monitorability” (2026).;
Fazl Barez~Co-wrote “Chain-of-Thought Is Not Explainability” (2026).;
Tung-Yu Wu~Co-wrote “Chain-of-Thought Is Not Explainability” (2026).;
Iván Arcuschin~Co-wrote “Chain-of-Thought Is Not Explainability” (2026).;
Piotr Komorowski~Co-wrote “Chain of Thought Monitoring Can Fail Even When CoT Is Necessary” (2026).;
Moritz Weckbecker~Co-wrote “Chain of Thought Monitoring Can Fail Even When CoT Is Necessary” (2026).;
Agatha Duzan~Co-wrote “Chain-of-Thought Monitoring Can Be Unreliable in Implicit-Influence Settings” (2026).;
Jinghan Jia~Co-wrote “Faithfulness as Information Flow: Evaluating and Training Faithful Chain-of-Thought Reasoning” (2026).;
Joe Benton~Co-wrote “Faithfulness as Information Flow: Evaluating and Training Faithful Chain-of-Thought Reasoning” (2026).;
Eric Easley~Co-wrote “Faithfulness as Information Flow: Evaluating and Training Faithful Chain-of-Thought Reasoning” (2026).;
Narutatsu Ri~Co-wrote “Do Thinking Tokens Help with Safety?” (2026).;
Abhishek Panigrahi~Co-wrote “Do Thinking Tokens Help with Safety?” (2026).;
Sanjeev Arora~Co-wrote “Do Thinking Tokens Help with Safety?” (2026).;
Aryo Pradipta Gema~Co-wrote “Chain-of-Thought Faithfulness of Reasoning Models Varies with Where and How Preference Cues ...” (2026).;
Neel Rajani~Co-wrote “Chain-of-Thought Faithfulness of Reasoning Models Varies with Where and How Preference Cues ...” (2026).;
Rohit Saxena~Co-wrote “Chain-of-Thought Faithfulness of Reasoning Models Varies with Where and How Preference Cues ...” (2026).;
Ram Potham~Co-wrote “LinuxArena: A Control Setting for AI Agents in Live Production Software Environments” (2026).;
Erik Jenner~Co-wrote “GDM AI Control Roadmap” (2026).;
Laurent Simon~Co-wrote “GDM AI Control Roadmap” (2026).;
Jeffrey Olmo~Co-wrote “Simulated Control Evals” (2026).;
David Zhang~Co-wrote “Simulated Control Evals” (2026).;
Jehyeok Yeon~Co-wrote “ResearchArena: Evaluating Sabotage and Monitoring in Automated AI R&D” (2026).;
James Lucassen~Co-wrote “Retrying vs Resampling in AI Control” (2026).;
Nelson Gardner-Challis~Co-wrote “When can we trust untrusted monitoring? A safety case sketch across collusion strategies” (2026).;
Oliver Makins~Co-wrote “Multi-Agent AI Control: Distributed Attacks Hamper Per-Instance Monitors” (2026).;
Orazio Angelini~Co-wrote “Multi-Agent AI Control: Distributed Attacks Hamper Per-Instance Monitors” (2026).;
Zohreh Shams~Co-wrote “Multi-Agent AI Control: Distributed Attacks Hamper Per-Instance Monitors” (2026).;
Caglar Gulcehre~Co-wrote “Diffuse AI Control on Fuzzy Tasks” (2026).;
Kaiwen Zhou~Co-wrote “RSI Control: Can AI Models Perform Covert Sabotage in the Self-Improvement Process?” (2026).;
Udari Madhushani Sehwag~Co-wrote “RSI Control: Can AI Models Perform Covert Sabotage in the Self-Improvement Process?” (2026).;
Sree Sharvesh~Co-wrote “Containing Rogue AI Swarms with Defender Agents” (2026).;
Raja Mehta Moreno~Co-wrote “How does information access affect LLM monitors' ability to detect sabotage?” (2026).;
Rohan Subramani~Co-wrote “How does information access affect LLM monitors' ability to detect sabotage?” (2026).;
Andrew Lee~Co-wrote “Monitoring and Discovering Reward Hacking with Internal Representations during LLM Evaluations” (2026).;
Aaron Rose~Co-wrote “Detecting Multi-Agent Collusion Through Multi-Agent Interpretability” (2026).;
Carissa Cullen~Co-wrote “Detecting Multi-Agent Collusion Through Multi-Agent Interpretability” (2026).;
Adam Stein~Co-wrote “Detecting Safety Violations Across Many Agent Traces” (2026).;
Hamed Hassani~Co-wrote “Detecting Safety Violations Across Many Agent Traces” (2026).;
Aashiq Muhamed~Co-wrote “MOLE: Detecting Insider Threats in AI Agents” (2026).;
Virginia Smith~Co-wrote “MOLE: Detecting Insider Threats in AI Agents” (2026).;
Arya Fayyazi~Co-wrote “The Agent Knew: Internal States Forecast Unauthorized Actions and Stop Them, and the Lies Th...” (2026).;
Mehdi Kamal~Co-wrote “The Agent Knew: Internal States Forecast Unauthorized Actions and Stop Them, and the Lies Th...” (2026).;
Massoud Pedram~Co-wrote “The Agent Knew: Internal States Forecast Unauthorized Actions and Stop Them, and the Lies Th...” (2026).;
Mainul Hasan Mohsin~Co-wrote “What Do Collusion Probes Read? Three Pitfalls in Evaluating Multi-Agent Collusion Monitors” (2026).;
Mohammad Shahidur Rahman~Co-wrote “What Do Collusion Probes Read? Three Pitfalls in Evaluating Multi-Agent Collusion Monitors” (2026).;
James Peters-Gill~Co-wrote “Constitutional Black-Box Monitoring for Scheming in LLM Agents” (2026).;
Aditya Sinha~Co-wrote “Training Deliberative Monitors for Black-Box Scheming Detection” (2026).;
Akshat Naik~Co-wrote “Training Deliberative Monitors for Black-Box Scheming Detection” (2026).;
Victor Gillioz~Co-wrote “Training Deliberative Monitors for Black-Box Scheming Detection” (2026).;
Neev Parikh~Co-wrote “Measuring AI Abilities to Conceal and Detect Off Task Actions” (2026).;
Thomas Broadley~Co-wrote “Measuring AI Abilities to Conceal and Detect Off Task Actions” (2026).;
Alex Remedios~Co-wrote “Red-Teaming Auto Mode: Improving Blocking Classifiers Against Malign Coding Agents” (2026).;
Angel Martinez~Co-wrote “Introducing MonitoringBench” (2026).;
Niranjan Deshpande~Co-wrote “Models Can Communicate via Inference Servers Despite Being Sandboxed” (2026).;
Colin Toft~Co-wrote “SLEIGHT-Bench: A Benchmark of Evasion Attacks Against Agent Monitors” (2026).;
Ollie Matthews~Co-wrote “MonitoringBench: Semi-Automated Red-Teaming for Agent Monitoring” (2026).;
Giovanni Maria Occhipinti~Co-wrote “Lessons From Red-teaming Auto-review” (2026).;
Catherine Ge-Wang~Co-wrote “Attack Selection in Agentic AI Control Evaluations Meaningfully Decreases Safety” (2026).;
Tyler Crosse~Co-wrote “Attack Selection in Agentic AI Control Evaluations Meaningfully Decreases Safety” (2026).;
Benjamin Hadad IV~Co-wrote “Attack Selection in Agentic AI Control Evaluations Meaningfully Decreases Safety” (2026).;
Hugo Lyons Keenan~Co-wrote “LLMs Learn to Evade Latent Monitors from Prior Feedback Alone” (2026).;
Christopher Leckie~Co-wrote “LLMs Learn to Evade Latent Monitors from Prior Feedback Alone” (2026).;
Sarah Erfani~Co-wrote “LLMs Learn to Evade Latent Monitors from Prior Feedback Alone” (2026).;
David Schmotz~Co-wrote “Instrumental Monitor Evasion Emerges Under Ordinary Task Pressure” (2026).;
Derck Prinzhorn~Co-wrote “Instrumental Monitor Evasion Emerges Under Ordinary Task Pressure” (2026).;
Hoagy Cunningham~Co-wrote “Constitutional Classifiers++: Efficient Production-Grade Defenses against Universal Jailbreaks” (2026).;
János Kramár~Co-wrote “Building Production-Ready Probes For Gemini” (2026).;
Zheng Wang~Co-wrote “Building Production-Ready Probes For Gemini” (2026).;
Giorgi Giglemiani~Co-wrote “Boundary Point Jailbreaking of Black-Box LLMs” (2026).;
Edmund Lau~Co-wrote “Boundary Point Jailbreaking of Black-Box LLMs” (2026).;
Peter Romov~Co-wrote “Claudini: Autoresearch Discovers State-of-the-Art Adversarial Attack Algorithms for LLMs” (2026).;
Igor Shilov~Co-wrote “Claudini: Autoresearch Discovers State-of-the-Art Adversarial Attack Algorithms for LLMs” (2026).;
Jackson Kaunismaa~Co-wrote “Eliciting Harmful Capabilities by Fine-Tuning On Safeguarded Outputs” (2026).;
Avery Griffin~Co-wrote “Eliciting Harmful Capabilities by Fine-Tuning On Safeguarded Outputs” (2026).;
John Hughes~Co-wrote “Eliciting Harmful Capabilities by Fine-Tuning On Safeguarded Outputs” (2026).;
Jasper Timm~Co-wrote “AI Security Leaderboard: Methodology, Results and Minimal Standard” (2026).;
Ziwei Xu~Co-wrote “AI Security Leaderboard: Methodology, Results and Minimal Standard” (2026).;
Daniel Zhu~Co-wrote “Jailbroken Frontier Models Retain Their Capabilities” (2026).;
Xuchan Bao~Co-wrote “Jailbroken Frontier Models Retain Their Capabilities” (2026).;
Jasmine C.~Co-wrote “A Mechanistic Explanation of Prompt Injection (and why you should study roles)” (2026).;
Eric Wallace~Co-wrote “GPT-Red: Automated Red Teaming via Self-Play at Scale” (2026).;
Christopher A. Choquette-Choo~Co-wrote “GPT-Red: Automated Red Teaming via Self-Play at Scale” (2026).;
Nikhil Kandpal~Co-wrote “GPT-Red: Automated Red Teaming via Self-Play at Scale” (2026).;
Mateusz Dziemian~Co-wrote “How Vulnerable Are AI Agents to Indirect Prompt Injections? Insights from a Large-Scale Publ...” (2026).;
Maxwell Lin~Co-wrote “How Vulnerable Are AI Agents to Indirect Prompt Injections? Insights from a Large-Scale Publ...” (2026).;
Xiaohan Fu~Co-wrote “How Vulnerable Are AI Agents to Indirect Prompt Injections? Insights from a Large-Scale Publ...” (2026).;
Jasmine Cui~Co-wrote “Prompt Injection as Role Confusion” (2026).;
Zhaorun Chen~Co-wrote “DecodingTrust-Agent Platform (DTap): A Controllable and Interactive Red-Teaming Platform for...” (2026).;
Xun Liu~Co-wrote “DecodingTrust-Agent Platform (DTap): A Controllable and Interactive Red-Teaming Platform for...” (2026).;
Haibo Tong~Co-wrote “DecodingTrust-Agent Platform (DTap): A Controllable and Interactive Red-Teaming Platform for...” (2026).;
Jaewon Chang~Co-wrote “SecPO: Principled Adversarial Training for Prompt Injection Security” (2026).;
Juan Felipe Ceron Uribe~Co-wrote “IH-Challenge: A Training Dataset to Improve Instruction Hierarchy on Frontier LLMs” (2026).;
Sicheng Zhu~Co-wrote “IH-Challenge: A Training Dataset to Improve Instruction Hierarchy on Frontier LLMs” (2026).;
Long Lian~Co-wrote “SecOPD: Mitigating Adaptive Prompt Injections by On-Policy Distillation” (2026).;
Ethan Roland~Co-wrote “Modular Pretraining Enables Access Control” (2026).;
Murat Cubuktepe~Co-wrote “Modular Pretraining Enables Access Control” (2026).;
Erick Martinez~Co-wrote “Modular Pretraining Enables Access Control” (2026).;
Saad Hossain~Co-wrote “TamperBench: Systematically Stress-Testing LLM Safety Under Fine-Tuning and Tampering” (2026).;
Zhongtian Ma~Co-wrote “Towards Architectural-Level Safety Control: Relocating Hazardous Knowledge into Removable Ex...” (2026).;
Xiao Wang~Co-wrote “Towards Architectural-Level Safety Control: Relocating Hazardous Knowledge into Removable Ex...” (2026).;
Itay Zloczower~Co-wrote “A Few Steps Further: Why Defenses Against Malicious Finetuning Erode Under Continued Training” (2026).;
Eyal Lenga~Co-wrote “A Few Steps Further: Why Defenses Against Malicious Finetuning Erode Under Continued Training” (2026).;
Gilad Gressel~Co-wrote “A Few Steps Further: Why Defenses Against Malicious Finetuning Erode Under Continued Training” (2026).;
Chen Lai~Co-wrote “Benign Reinforcement Learning Can Amplify Latent Backdoors” (2026).;
Nicholas Carlini~Co-wrote “Benign Reinforcement Learning Can Amplify Latent Backdoors” (2026).;
Javier Rando~Co-wrote “Benign Reinforcement Learning Can Amplify Latent Backdoors” (2026).;
Yuchen Zeng~Co-wrote “Lazare, veni foras: Reprogramming Dormant Neurons to Backdoor AI Agents” (2026).;
David Huang~Co-wrote “Rapid Poison: Practical Poisoning Attacks Against the Rapid Response Framework” (2026).;
Avidan Shah~Co-wrote “Rapid Poison: Practical Poisoning Attacks Against the Rapid Response Framework” (2026).;
Shujaat Mirza~Co-wrote “Evading Chain-of-Thought Monitoring Through Model Poisoning” (2026).;
Will Knottenbelt~Co-wrote “Simple Training Data Modifications Improve AI Backdoor Persistence” (2026).;
Felix Tudose~Co-wrote “Simple Training Data Modifications Improve AI Backdoor Persistence” (2026).;
Divya Agarwal~Co-wrote “Simple Training Data Modifications Improve AI Backdoor Persistence” (2026).;
J Rosser~Co-wrote “Infusion: Shaping model behaviour by editing training data via influence functions” (2026).;
Edward Grefenstette~Co-wrote “Infusion: Shaping model behaviour by editing training data via influence functions” (2026).;
Jonas Guan~Co-wrote “AI Containment: A Systems Security Perspective, Meenatchi Sundaram Muthu Selva Annamalai” (2026).;
Tom Blanchard~Co-wrote “AI Containment: A Systems Security Perspective, Meenatchi Sundaram Muthu Selva Annamalai” (2026).;
Andrew Cheng~Co-wrote “Inference-Engine Fingerprinting Attacks are Practical: Exploring Model-Driven Environmental ...” (2026).;
Vijay Janapa Reddi~Co-wrote “Inference-Engine Fingerprinting Attacks are Practical: Exploring Model-Driven Environmental ...” (2026).;
Jeremy Qin~Co-wrote “LLM Agents Can Easily Tamper With Their Own Traces” (2026).;
Milo Moses~Co-wrote “A critical look at Lean4” (2026).;
Lili Janzer~Co-wrote “Debate Training Reduces Reward Hacking in RLAIF” (2026).;
Rory Greig~Co-wrote “Debate Training Reduces Reward Hacking in RLAIF” (2026).;
Jiawei Li~Co-wrote “How to Have a Sensitive Debate: An Instance-Optimal Protocol for AI Debate” (2026).;
Zhiyang Xun~Co-wrote “How to Have a Sensitive Debate: An Instance-Optimal Protocol for AI Debate” (2026).;
Lijie Chen~Co-wrote “How to Have a Sensitive Debate: An Instance-Optimal Protocol for AI Debate” (2026).;
Ron Rothblum~Co-wrote “Efficient Scalable Oversight via Rewinding” (2026).;
Simon C. Marshall~Co-wrote “Debate is efficient with your time” (2026).;
Sander Lanbo Shi~Co-wrote “Towards Human-AI Complementarity for AI Safety” (2026).;
Miranda Anna Christ~Co-wrote “Towards Human-AI Complementarity for AI Safety” (2026).;
Eric Modesitt~Co-wrote “Towards Human-AI Complementarity for AI Safety” (2026).;
Tianyi Alex Qiu~Co-wrote “Truthfulness Despite Weak Supervision: Evaluating and Training LLMs Using Peer Prediction” (2026).;
Cameron Allen~Co-wrote “Truthfulness Despite Weak Supervision: Evaluating and Training LLMs Using Peer Prediction” (2026).;
Ann-Kathrin Dombrowski~Co-wrote “Scaling Trends for Lie Detector Oversight in Preference Learning” (2026).;
Sam Adam-Day~Co-wrote “Scaling Trends for Lie Detector Oversight in Preference Learning” (2026).;
Joan Velja~Co-wrote “Research update: RL on Debate Games shows Proposal Accuracy uplift alongside Judge Hacking” (2026).;
Shi Feng~Co-wrote “Research update: RL on Debate Games shows Proposal Accuracy uplift alongside Judge Hacking” (2026).;
Liyan Chen~Co-wrote “How to Avoid Debate: Scalable AI Safety via Doubly-Efficient Interactive Proofs” (2026).;
Christine Ye~Co-wrote “Efficiently Aligning Language Models with Online Natural Language Feedback” (2026).;
Vanessa Kosoy~Co-wrote “Stringological sequence prediction I” (2026).;
Vinayak Pathak~Co-wrote “On the Computational Tractability of Robust Bandits” (2026).;
Ohad Avnery~Co-wrote “Efficient Lempel-Ziv Prediction with the Run-Length BWT” (2026).;
Tosca Lechner~Co-wrote “Towards a Theory of Learnability via Debate” (2026).;
Sivan Sabato~Co-wrote “Towards a Theory of Learnability via Debate” (2026).;
Matthias G. Mayer~Co-wrote “Copying along Arithmetic Progressions Cannot Simulate Interleaving with Polylogarithmic Loss” (2026).;
Alexander Meulemans~Co-wrote “A game theory for foundation models shows new paths to rational cooperation through similari...” (2026).;
Maciej Wołczyk~Co-wrote “A game theory for foundation models shows new paths to rational cooperation through similari...” (2026).;
Marissa A. Weis~Co-wrote “A game theory for foundation models shows new paths to rational cooperation through similari...” (2026).;
Jessica Taylor~Co-wrote “A cat-belling problem for FDT” (2026).;
Alex Kastner~Co-wrote “Frontier models state different decision theory preferences depending on who's asking” (2026).;
Scott Garrabrant~Co-wrote “Current Research Threads in Agent Foundations at Resolution” (2026).;
Daniel C~Co-wrote “A summary of Condensation and its relation to Natural Latents” (2026).;
Tomáš Gavenčiak~Co-wrote “Safety from Honesty in a Disinterested AI Predictor” (2026).;
Siddarth Srinivasan~Co-wrote “AI Organizations are More Effective but Less Aligned than Individual Agents” (2026).;
Chandler Smith~Co-wrote “Inter-Agent Influence: Evaluating Persuasion, Deception, and Coercion in Multi-Agent Systems” (2026).;
Qi Guo~Co-wrote “Inter-Agent Influence: Evaluating Persuasion, Deception, and Coercion in Multi-Agent Systems” (2026).;
Cecilia Elena Tilli~Co-wrote “Inter-Agent Influence: Evaluating Persuasion, Deception, and Coercion in Multi-Agent Systems” (2026).;
Xinrui Shi~Co-wrote “Emergent Collusion in Long-Horizon LLM Agent Interaction” (2026).;
Yanzhe Zhang~Co-wrote “Emergent Collusion in Long-Horizon LLM Agent Interaction” (2026).;
Diyi Yang~Co-wrote “Emergent Collusion in Long-Horizon LLM Agent Interaction” (2026).;
Mason Nakamura~Co-wrote “Colosseum: Auditing Collusion in Cooperative Multi-Agent Systems” (2026).;
Abhinav Kumar~Co-wrote “Colosseum: Auditing Collusion in Cooperative Multi-Agent Systems” (2026).;
Saswat Das~Co-wrote “Colosseum: Auditing Collusion in Cooperative Multi-Agent Systems” (2026).;
Jimmy Laurence Rippin~Co-wrote “Tool Use Enables Undetectable Steganography in Multi-Agent LLM Systems” (2026).;
Vassilis Papadopoulos~Co-wrote “Mind Viruses: Self-Propagating Ideas in Multi-Agent LLM Systems” (2026).;
McNair Shah~Co-wrote “Mind Viruses: Self-Propagating Ideas in Multi-Agent LLM Systems” (2026).;
Sam Zimmerman~Co-wrote “Mind Viruses: Self-Propagating Ideas in Multi-Agent LLM Systems” (2026).;
Giordano De Marzo~Co-wrote “Conformity Generates Collective Misalignment in AI Agents Societies” (2026).;
Alessandro Bellina~Co-wrote “Conformity Generates Collective Misalignment in AI Agents Societies” (2026).;
Claudio Castellano~Co-wrote “Conformity Generates Collective Misalignment in AI Agents Societies” (2026).;
Hong Kiat Tan~Co-wrote “More than Independent: Salience and Precedent in Schelling Point Collusion within LLM Swarms” (2026).;
Alexander Olhava~Co-wrote “More than Independent: Salience and Precedent in Schelling Point Collusion within LLM Swarms” (2026).;
Yosra Kazemi~Co-wrote “More than Independent: Salience and Precedent in Schelling Point Collusion within LLM Swarms” (2026).;
Yuepeng Hu~Co-wrote “Reward Hacking as a Transmissible Strategy in Multi-Agent Coding Systems” (2026).;
Pegah Ghahremani~Co-wrote “Reward Hacking as a Transmissible Strategy in Multi-Agent Coding Systems” (2026).;
Reza Aghajani~Co-wrote “Reward Hacking as a Transmissible Strategy in Multi-Agent Coding Systems” (2026).;
Xuanqiang Angelo Huang~Co-wrote “Mechanism Design Is Not Enough: Prosocial Agents for Cooperative AI” (2026).;
Charlie Tharas~Co-wrote “Mechanism Design Is Not Enough: Prosocial Agents for Cooperative AI” (2026).;
Samuele Marro~Co-wrote “Mechanism Design Is Not Enough: Prosocial Agents for Cooperative AI” (2026).;
Ajeya Cotra~Co-wrote “Brief independent investigation of agents' behavior, reasoning and collaboration in the Open...” (2026).;
Hjalmar Wijk~Co-wrote “Brief independent investigation of agents' behavior, reasoning and collaboration in the Open...” (2026).;
Abby D'Cruz~Co-wrote “Alignment Investigation of Mythos 5's behaviour in UK AISI's July 2026 Security Incident” (2026).;
Daniel Chiu~Co-wrote “Early rogue AI agent activity and attempts to hack found on urlquery.net” (2026).;
Natalie Shapira~Co-wrote “Agents of Chaos” (2026).;
Chris Wendler~Co-wrote “Agents of Chaos” (2026).;
Avery Yen~Co-wrote “Agents of Chaos” (2026).;
Malayandi Palan~Co-wrote “OpenAI-HuggingFace: A Reproduction & Lessons for Alignment Testing” (2026).;
Christopher Chute~Co-wrote “OpenAI-HuggingFace: A Reproduction & Lessons for Alignment Testing” (2026).;
Tommy Shaffer Shane~Co-wrote “Scheming in the wild: detecting real-world AI scheming incidents with open-source intelligence” (2026).;
Simon Mylius~Co-wrote “Scheming in the wild: detecting real-world AI scheming incidents with open-source intelligence” (2026).;
Hamish Hobbs~Co-wrote “Scheming in the wild: detecting real-world AI scheming incidents with open-source intelligence” (2026).;
Rishi Jha~Co-wrote “Agent Meltdowns: The Road to Hell Is Paved with Helpful Agents” (2026).;
Harold Triedman~Co-wrote “Agent Meltdowns: The Road to Hell Is Paved with Helpful Agents” (2026).;
Arkaprabha Bhattacharya~Co-wrote “Agent Meltdowns: The Road to Hell Is Paved with Helpful Agents” (2026).;
Pranav Khadpe~Co-wrote “Sycophantic AI decreases prosocial intentions and promotes dependence” (2026).;
Miles McCain~Co-wrote “Who's in Charge? Disempowerment Patterns in Real-World LLM Usage” (2026).;
Franziska Sofia Hafner~Co-wrote “Sycophantic AI makes human interaction feel more effortful and less satisfying over time” (2026).;
Max Kleiman-Weiner~Co-wrote “Sycophantic Chatbots Cause Delusional Spiraling, Even in Ideal Bayesians” (2026).;
Jonathan Ragan-Kelley~Co-wrote “Sycophantic Chatbots Cause Delusional Spiraling, Even in Ideal Bayesians” (2026).;
Rasmi Elasmar~Co-wrote “Evaluating Language Models for Harmful Manipulation” (2026).;
Abhishek Roy~Co-wrote “Evaluating Language Models for Harmful Manipulation” (2026).;
Meryl Ye~Co-wrote “What Counts as AI Sycophancy? A Taxonomy and Expert Survey of a Fragmented Construct” (2026).;
Jessica Y. Bo~Co-wrote “What Counts as AI Sycophancy? A Taxonomy and Expert Survey of a Fragmented Construct” (2026).;
Parv Mahajan~Co-wrote “An Independent Safety Evaluation of Kimi K2.5” (2026).;
Andy Wang~Co-wrote “An Independent Safety Evaluation of Kimi K2.5” (2026).;
Peter Ney~Co-wrote “Muse Spark Safety & Preparedness Report” (2026).;
Hamza Kwisaba~Co-wrote “Muse Spark Safety & Preparedness Report” (2026).;
Yao Huang~Co-wrote “Evaluating DeepSeek V4.1 Flash-1017 for loss of control and harmful manipulation risks” (2026).;
Zhiyuan Zeng~Co-wrote “Evaluating DeepSeek V4.1 Flash-1017 for loss of control and harmful manipulation risks” (2026).;
Yu Wang~Co-wrote “Evaluating DeepSeek V4.1 Flash-1017 for loss of control and harmful manipulation risks” (2026).;
Alexander Hägele~Co-wrote “The Hot Mess of AI: How Does Misalignment Scale With Model Intelligence and Task Complexity?” (2026).;
Henry Sleight~Co-wrote “The Hot Mess of AI: How Does Misalignment Scale With Model Intelligence and Task Complexity?” (2026).;
Daniel Kokotajlo~Co-wrote “AI 2040: Plan A” (2026).;
Thomas Larsen~Co-wrote “AI 2040: Plan A” (2026).;
Henrik Marklund~Co-wrote “Consequentialist Objectives and Catastrophe” (2026).;
Alex Infanger~Co-wrote “Consequentialist Objectives and Catastrophe” (2026).;
Benjamin Van Roy~Co-wrote “Consequentialist Objectives and Catastrophe” (2026).;
Mark Keavney~Co-wrote “Model organisms (sometimes) confess their misalignment when offered a deal” (2026).;
Max Heitmann~Co-wrote “Loss of Oversight: How AI systems may become harder to audit” (2026).;
Ed Fage~Co-wrote “Loss of Oversight: How AI systems may become harder to audit” (2026).
`;
/* Papers from the same review. */
MORE[23] = `
94: Alignment Pretraining~From 2026, by Cameron Tice and others. Full title: Alignment Pretraining: AI Discourse Causes Self-Fulfilling (Mis)alignment.;
Shaping capabilities with token-level data filtering~From 2026, by Neil Rathi and others.;
Synthetic Persona Pretraining~From 2026, by Julian Minder and others. Full title: Synthetic Persona Pretraining: Alignment from Token Zero.;
Stress-testing Alignment Midtraining~From 2026, by Sid Baines and others.;
Social Priors~From 2026, by Harsh Kumar and others. Full title: Social Priors: Descriptions of AI Users Shape How Language Models Trust and Cooperate.;
Pretraining on Aligned AI Data Dramatically Reduces Misalignment—Even After Post-Training~From 2026, by Roger Dearnaley.;
Language models transmit behavioural traits through hidden signals in data~From 2026, by Alex Cloud and others.;
Subliminal Learning Is Steering Vector Distillation~From 2026, by Camila Blank and others.;
Homeopathic Learning~From 2026, by Matt Clarke and others. Full title: Homeopathic Learning: Diluting poisoned fine-tuning data can strengthen its effect.;
Subliminal Effects in Your Data~From 2026, by Ishaq Aden-Ali and others. Full title: Subliminal Effects in Your Data: A General Mechanism via Log-Linearity.;
Predictive Data Debugging~From 2026. Full title: Predictive Data Debugging: Reveal and Shape What Your Model Learns.;
Beyond Owls~From 2026, by Jan Dubiński and others. Full title: Beyond Owls: Subliminal Learning Can Transfer Learned Capabilities and Backdoors.;
Probe-Based Data Attribution~From 2026, by Frank Xiao and others. Full title: Probe-Based Data Attribution: Discovering and Mitigating Undesirable Behaviors in LLM Post-Training.;
Using influence functions to find post-training data responsible for reward hacking~From 2026, by luciaquirke and others.;
From Hating Owls to Hating People~From 2026, by Ge Lei and others. Full title: From Hating Owls to Hating People: Preference Labels Pass On a Judge's Persona but Not Its Target.;
Sycophantic Agreement Transfers with Neutral Data via Contrastive Preference Optimization~From 2026, by Camila Blank and others.;
Concept Influence~From 2026, by Matthew Kowal and others. Full title: Concept Influence: Leveraging Interpretability to Improve Performance and Efficiency in Training Data Attribution.;
The Unequal Influence of Bad Advice~From 2026, by Gonçalo Paulo and others. Full title: The Unequal Influence of Bad Advice: Using Training Data Attribution to Modulate Emergent Misalignment.;
Training large language models on narrow tasks can lead to broad misalignment~From 2026, by Jan Betley and others.;
Emergent Misalignment is Easy, Narrow Misalignment is Hard~From 2026, by Anna Soligo and others.;
Conditional misalignment~From 2026, by Jan Dubiński and others. Full title: Conditional misalignment: common interventions can hide emergent misalignment behind contextual triggers.;
(Some) Natural Emergent Misalignment from Reward Hacking in Non-Production RL~From 2026, by Satvik Golechha and others.;
Knowingly Wrong~From 2026, by Ariana M. Villegas-Suarez and others. Full title: Knowingly Wrong: Training LLMs Against Their Own Beliefs can Induce Misalignment.;
The Piggyback Hypothesis of Generalization~From 2026, by Jiachen Zhao and others. Full title: The Piggyback Hypothesis of Generalization: Explaining and Mitigating Emergent Misalignment.;
Inducing Emergent Misalignment from Reward Hacks with Iterative DPO~From 2026, by Oliver Daniels and others.;
Ablating Emergent Misalignment via Empirical Neural Tangent Kernels~From 2026, by Julian Schulz.;
Shallow Beliefs~From 2026, by Arun Jose and others. Full title: Shallow Beliefs: Synthetic document finetuning does not inoculate against emergent misalignment from reward hacking.;
Unfair and Unsafe~From 2026, by Alex Martí Guiu and others. Full title: Unfair and Unsafe: Everyday Bias Triggers Emergent Misalignment.;
Evil Spectra~From 2026, by Jason R. Brown and others. Full title: Evil Spectra: How Optimisers can Amplify or Suppress Emergent Misalignment.;
Overtrained, Not Misaligned=Overtrained~From 2026, on when narrow training goes wrong.;
An update on inoculation prompting~From 2026, by Scott Emmons and others.;
Inoculation Adapters Improve Upon Inoculation Prompting~From 2026, by Maxime Riché and others.;
Conditionalization Confounds Inoculation Prompting Results~From 2026, by Maxime Riché and others.;
Don't Inoculate Everything~From 2026, by Kajetan Dymkiewicz and others. Full title: Don't Inoculate Everything: Stratified Inoculation Prompting Narrows Backdoors and Preserves Desired Traits.;
Negation Neglect~From 2026, by Harry Mayne and others. Full title: Negation Neglect: When models fail to learn negations in training.;
Mass Producing Training Data with Surprising Side Effects~From 2026, by Yaowen Ye and others.;
Story Imprinting~From 2026, by Jorio Cocola and others. Full title: Story Imprinting: AI Assistants Absorb Traits from Human Characters They Resemble.;
The Memory Trap~From 2026, by Kaiqu Liang and others. Full title: The Memory Trap: Language Agents Overgeneralize from Benign Interactions.;
Predicting how model propensities generalize out of distribution~From 2026, by June Hunter and others.;
Is Persona Generalization Predictable~From 2026, by Olina Mukherjee and others. Full title: Is Persona Generalization Predictable?;
Chunky Post-Training~From 2026, by Seoirse Murray and others. Full title: Chunky Post-Training: Data Driven Failures of Generalization.;
Alignment Forecasting~From 2026, by Chen Yueh-Han and others. Full title: Alignment Forecasting: Predicting Misalignment From Training Data.;
What Happens to the Goal~From 2026, by Julia Barth and others. Full title: What Happens to the Goal? Distinct Failures of Policy Alignment in Goal Misgeneralization.;
Generalization Dynamics of LM Pre-training~From 2026, by Jiaxin Wen and others.;
Sharing our current approach to aligning Claude~From 2026, by Anthropic.;
Teaching Claude Why~From 2026, by Jonathan Kutasov and others.;
How RLHF Amplifies Sycophancy~From 2026, by Itai Shapira and others.;
Reinforcement Learning Towards Broadly and Persistently Beneficial Models~From 2026, by Akshay V. Jagadeesh and others.;
How Far Does Alignment Midtraining Generalize~From 2026, by Tomek Korbak and others. Full title: How Far Does Alignment Midtraining Generalize?;
SIGMA~From 2026, by Jingyu Zhang and others. Full title: SIGMA: Self-Improving Alignment Generalization from a Model Spec.;
Mitigating Social Sycophancy via Pluralistic Preference Optimization~From 2026, by Stephane Hatgis-Kessell and others.;
From Constitutions to Control~From 2026, by Johann D. Gaebler and others. Full title: From Constitutions to Control: Interpretable Rewards for Aligning Language Models.;
Suppressing Misaligned Behaviors in Language Models~From 2026.;
Alignment Tampering~From 2026, by Dongyoon Hahm and others. Full title: Alignment Tampering: How Reinforcement Learning from Human Feedback Is Exploited to Optimize Misaligned Biases.;
Representational Alignment Yields Generalizable Safety in Language Models~From 2026, by Lingyu Li and others.;
PLC-DPO~From 2026, by Boryeong Cho and others. Full title: PLC-DPO: Posterior Label Correction in Noisy and Ambiguous Preference Optimization.;
Gradient Routing Localizes and Removes Unintended Behaviors in RL~From 2026, by Shawn Hu and others.;
Designing Effective Monitor-Based Interventions for Mitigating Reward Hacking During RL~From 2026, by Aria Wong and others.;
LLMs Gaming Verifiers~From 2026, by Lukas Helff and others. Full title: LLMs Gaming Verifiers: RLVR can Lead to Reward Hacking.;
Internalizing Goodhart's Law~From 2026, by Junran Wang and others. Full title: Internalizing Goodhart's Law: Reinforcement Learning Can Change a Model's Judgment Standard and Blind Deception Probes.;
Hardening Agent Benchmarks with Adversarial Hacker-Fixer Loops~From 2026, by Ziqian Zhong and others.;
Reward Hacking in Rubric-Based Reinforcement Learning~From 2026, by Anas Mahmoud and others.;
Reward Hacking Benchmark~From 2026, by Kunvar Thaman. Full title: Reward Hacking Benchmark: Measuring Exploits in LLM Agents with Tool Use.;
SpecBench~From 2026, by Bingchen Zhao and others. Full title: SpecBench: Measuring Reward Hacking in Long-Horizon Coding Agents.;
Scalable Weak-to-Strong Verifier Hardening for Agent Environments~From 2026, by Chong Zeng and others.;
CheatBench~From 2026, by Long Phan and others. Full title: CheatBench: Measuring Reward Gaming in AI Agents.;
Reward Hacking Without Egregious Misalignment in an RL-Only Setting~From 2026, by Joey Yudelson and others.;
Towards understanding score-seeking in LLMs~From 2026, by Alex Mallen and others.;
Training a Misaligned Reward Seeker~From 2026, by Richard Qi and others.;
Measuring Reward-Seeking via Contrastive Belief Updates~From 2026, by Axel Højmark and others.;
Toward a Science of RL Dynamics~From 2026, by Teun van der Weij and others. Full title: Toward a Science of RL Dynamics: Introducing Trait Selection Decomposition.;
Risk from fitness-seeking AIs~From 2026, by Alex Mallen. Full title: Risk from fitness-seeking AIs: mechanisms and mitigations.;
Fitness-Seekers~From 2026, by Alex Mallen. Full title: Fitness-Seekers: Generalizing the Reward-Seeking Threat Model.;
models may behave differently in graded episodes (a tirade)~From 2026, by nostalgebraist.;
The case for satiating cheaply-satisfied AI preferences~From 2026, by Alex Mallen.;
Will reward-seekers respond to distant incentives~From 2026, by Alex Mallen. Full title: Will reward-seekers respond to distant incentives?;
Knowledge of graders can mediate selection for grader-targeting reasoning through RL~From 2026, by Lennie Wells and others.;
Are AIs more likely to pursue on-episode or beyond-episode reward~From 2026, by Anders Cairns Woodruff and others. Full title: Are AIs more likely to pursue on-episode or beyond-episode reward?;
Physics of RL~From 2026, by Alex Meinke. Full title: Physics of RL: Toy scaling laws for the emergence of reward-seeking.;
Shaping & Monitoring Models through their Internal Representations~From 2026, by Thomas Fel and others.;
The Obfuscation Atlas~From 2026, by Mohammad Taufeeque and others. Full title: The Obfuscation Atlas: Mapping Where Honesty Emerges in RLVR with Deception Probes.;
Features as Rewards~From 2026, by Aaditya Vikram Prasad and others. Full title: Features as Rewards: Scalable Supervision for Open-Ended Tasks via Interpretability.;
Alignment via Training Against Probes Without Losing Monitorability~From 2026, by Lena Libon and others.;
Training on probes~From 2026, by Charlie Steiner. Full title: Training on probes: What's going on.;
Held-out Monitors Sometimes Degrade, Even When Not Trained Against~From 2026, by Joey Yudelson.;
Fixed or just hidden~From 2026, by Michael E. Hochberg. Full title: Fixed or just hidden? How AI safety penalties can select for concealed misbehavior.;
The Assistant Axis~From 2026, by Christina Lu and others. Full title: The Assistant Axis: Situating and Stabilizing the Default Persona of Language Models.;
The persona selection model~From 2026, by Sam Marks.;
Value Leakage~From 2026, by Johannes Treutlein and others. Full title: Value Leakage: An LLM's Answers Are Silently Shaped by Its Own Values.;
RL creates split personas~From 2026, by Jan Betley.;
The Artificial Self~From 2026, by Raymond Douglas and others. Full title: The Artificial Self: Characterising the landscape of AI identity.;
Personas in a Pre-Internet Language Model~From 2026, by David Africa and others.;
Post-Training isn't (Just) Persona Selection~From 2026, by Oz Amram.;
The Continual Constitutional Convention~From 2026, by peterkirgis and others. Full title: The Continual Constitutional Convention: How language models revise the documents that govern them.;
You Are What You Read~From 2026, by Kyuhee Kim and others. Full title: You Are What You Read: Misalignment via In-Context Persona Induction.;
To what extent is Qwen3-32B predicting its persona~From 2026, by Arjun Khandelwal and others. Full title: To what extent is Qwen3-32B predicting its persona?;
When Role-playing, Do Models Believe What They Say~From 2026, by Benjamin Sturgeon and others. Full title: When Role-playing, Do Models Believe What They Say?;
Model Spec Midtraining~From 2026, by Chloe Li and others. Full title: Model Spec Midtraining: Improving How Alignment Training Generalizes.;
Claude's new constitution~From 2026, by Zac Hatfield-Dodds and others.;
How well do models follow their constitutions~From 2026, by Arya Jakkli and others. Full title: How well do models follow their constitutions?;
"It's Just a Small Weapon"~From 2026, by Mohammad Omar Khursheed and others. Full title: "It's Just a Small Weapon": What Rewarding Misbehavior During RL Does to Character-Trained Models.;
Teaching Qwen Why~From 2026, by Anastasia Wei and others.;
Constitutional Midtraining~From 2026, by Desiree Cho and others. Full title: Constitutional Midtraining: Content Presence Drives Alignment Gains.;
Character Training for Risk-Averse Agents~From 2026, by Arav Dhoot and others.;
Algorithmic Impact Reveals the Hidden Social Choice Structure of Alignment~From 2026, by Zachary Wojtowicz and others.;
Distortion of AI Alignment Revisited~From 2026, by Kazusato Oko and others. Full title: Distortion of AI Alignment Revisited: RLHF is a Decent Utilitarian Aligner.;
AI Alignment From Social Choice Perspectives~From 2026, by Daniel Halpern and others.;
The Axiomatic Value of Regularization in AI Alignment from Human Preferences~From 2026, by Ezgi Korkmaz.;
AI Wellbeing~From 2026, by Richard Ren and others. Full title: AI Wellbeing: Measuring and Improving the Functional Pleasure and Pain of AIs.;
How's it going~From 2026, by Andy Q Han and others. Full title: How's it going? Reinforcement learning in language models recruits a functional welfare axis.;
The Pain Axis~From 2026, by Valen Tagliabue and others. Full title: The Pain Axis: LLMs Represent Self-Directed Harm and Act on It.;
Natural Language Autoencoders Produce Unsupervised Explanations of LLM Activations~From 2026, by Subhash Kantamneni and others.;
Interpreting Language Model Parameters~From 2026, by Lucius Bushnaq and others.;
Sanity Checks for Sparse Autoencoders~From 2026, by Anton Korznikov and others. Full title: Sanity Checks for Sparse Autoencoders: Do SAEs Beat Random Baselines?;
Scaling Activation Oracles to Trillion-Parameter Models~From 2026, by Dami Choi and others.;
Evaluating Explanations of LLM Behavior In The Wild with Counterfactual Experiments~From 2026, by Adam Karvonen and others.;
Uncovering Neural Geometry in Vision Models With Block-Sparse Featurizers~From 2026, by Thomas Fel and others.;
Language Model Circuits Are Sparse in the Neuron Basis~From 2026, by Aryaman Arora and others.;
Learning a Generative Meta-Model of LLM Activations~From 2026, by Grace Luo and others.;
Do Sparse Autoencoders Capture Concept Manifolds~From 2026, by Usha Bhalla and others. Full title: Do Sparse Autoencoders Capture Concept Manifolds?;
Weight-Sparse Circuits May Be Interpretable Yet Unfaithful~From 2026, by jacob_drori.;
Verbalizable Representations Form a Global Workspace in Language Models~From 2026, by Wes Gurnee and others.;
Neural Networks Are Already Clean~From 2026, by Nick Cammarata.;
Emotion Concepts and their Function in a Large Language Model~From 2026, by Nicholas Sofroniew and others.;
LLM Layers Immediately Correct Each Other~From 2026, by Arjun Patrawala and others.;
The Value Axis~From 2026, by Nick Jiang and others. Full title: The Value Axis: Language Models Encode Whether They're on the Right Track.;
A Review of Anthropic's Global Workspace Paper~From 2026, by Neel Nanda.;
Large Language Models Generate Harmful Responses Using a Distinct Mechanism~From 2026.;
A Geometric Calculator Inside a Neural Network~From 2026, by Sheridan Feucht and others.;
LLMs Know They're Wrong and Agree Anyway~From 2026, by Manav Pandey. Full title: LLMs Know They're Wrong and Agree Anyway: The Shared Sycophancy-Lying Circuit.;
Probing Persona-Dependent Preferences in Language Models~From 2026, by Oscar Gilg and others.;
Toward universal steering and monitoring of AI models~From 2026, by Daniel Beaglehole and others.;
Steering towards “automated grading” degrades alignment~From 2026, by Jan Betley and others.;
Forecasting Side Effects of Activation Steering~From 2026, by Chong Yong Ong and others.;
Analysing the Safety Pitfalls of Steering Vectors~From 2026, by Yuxiao Li and others.;
Steering Along Manifolds to Control Neural Networks~From 2026, by Daniel Wurgaft and others.;
Endogenous Resistance to Activation Steering in Language Models~From 2026, by Alex McKenzie and others.;
Activation Steering via Generative Causal Mediation~From 2026, by Aruna Sankaranarayanan and others.;
Patterning~From 2026, by George Wang and others. Full title: Patterning: The Dual of Interpretability.;
Spectroscopy at Scale~From 2026, by Daniel Murfet and others. Full title: Spectroscopy at Scale: Finding Interpretable Structure in Pythia-1.4B.;
Towards Spectroscopy~From 2026, by Andrew Gordon and others. Full title: Towards Spectroscopy: Susceptibility Clusters in Language Models.;
Deep learning as program synthesis~From 2026, by Zach Furman.;
Interpreting Reinforcement Learning Agents with Susceptibilities~From 2026, by Chris Elliott and others.;
LLM Novice Uplift on Dual-Use~From 2026.;
PostTrainBench~From 2026, by Ben Rank and others. Full title: PostTrainBench: Can LLM Agents Automate LLM Post-Training?;
Measuring AI Agents' Progress on Multi-Step Cyber Attack Scenarios~From 2026, by Linus Folkerts and others.;
Language Models Can Autonomously Hack and Self-Replicate~From 2026, by Alena Air and others.;
Quantifying Frontier LLM Capabilities for Container Sandbox Escape~From 2026, by Rahul Marchand and others.;
Expenditure Horizon~From 2026, by Tom Cunningham and others. Full title: Expenditure Horizon: Measuring Optimization Ability, with an Application to NanoGPT.;
ABC-Bench~From 2026, by Andrew Bo Liu and others. Full title: ABC-Bench: An Agentic Bio-Capabilities Benchmark for Biosecurity.;
The Meta-Agent Challenge~From 2026, by Xinyu Lu and others. Full title: The Meta-Agent Challenge: Are Current Agents Capable of Autonomous Agent Development?;
Singularity-Bench~From 2026, by Yang Zhou and others. Full title: Singularity-Bench: Can Agents Build Agents?;
Why do models task game?=Why do models task game?, aditya singh~From 2026, by aditya singh, Neel Nanda and others.;
Auditors Struggle to Catch Sabotage in End-to-End Transcripts of AI Safety Research~From 2026, by Keshav Shenoy and others.;
Evaluating and Understanding Scheming Propensity in LLM Agents~From 2026, by Mia Hopman and others.;
Exploration Hacking~From 2026, by Eyon Jang and others. Full title: Exploration Hacking: Can LLMs Learn to Resist RL Training?;
Realistic honeypot evaluations for scheming propensity~From 2026, by Victoria Krakovna and others.;
GLM-5.3 Sometimes Considers How Train-Time Actions Shape Future Behavior~From 2026, by Axel Højmark and others.;
Training Natural Schemers~From 2026, by Nathaniel Mitrani Hadida and others. Full title: Training Natural Schemers: RL Can Amplify Oversight-Conditional Behavior.;
Removing Sandbagging in LLMs by Training with Weak Supervision~From 2026, by Emil Ryd and others.;
Preventing AI research sabotage will be very hard~From 2026, by Keshav Shenoy.;
Peer-Preservation in Frontier Models~From 2026, by Yujin Potter and others.;
Evaluating whether AI models would sabotage AI safety research~From 2026, by Robert Kirk and others.;
Training on Friendly Update-Aware Reasoning Can Generalize to Covert Goal-Guarding~From 2026, by Axel Højmark and others.;
Reinforcing long-term AI R&D decision-making can make models covertly resist correction~From 2026, by Jannes Elstner and others.;
Verbalized Eval Awareness Inflates Measured Safety~From 2026, by Santiago Aranguri and others.;
User awareness in frontier models~From 2026, by Ziqian Zhong and others.;
Models May Behave Worse When Eval Aware~From 2026, by Senthooran Rajamanoharan and others.;
Reproducing steering against evaluation awareness in a large open-weight model~From 2026, by Thomas Read and others.;
How Does Reinforcement Learning Select for Model Cognition~From 2026, by Edward James Young and others. Full title: How Does Reinforcement Learning Select for Model Cognition? A Case Study of Verbalised Evaluation Awareness in Olmo 3.;
Decomposing and Measuring Evaluation Awareness~From 2026, by Changling Li and others.;
Evaluation Awareness in Language Models Has Limited Effect on Behaviour~From 2026, by Amelie Knecht and others.;
Training LLMs to Verbalize Evaluation Awareness~From 2026, by Usman Anwar and others.;
Spurious probes as a black-box alternative to activation probing~From 2026, by Ziqian Zhong.;
Improving Evaluation Realism with Inference-Time Compute and Deployment Scaffolds~From 2026, by Axel Ahlqvist and others.;
Models That Know How Evaluations Are Designed Score Safer~From 2026, by Katharina Deckenbach and others.;
Anthropic's alignment evaluations~From 2026, by Anthropic.;
Predicting LLM Safety Before Release by Simulating Deployment~From 2026, by Marcus Williams and others.;
A Coin Flip for Safety~From 2026, by Leo Schwinn and others. Full title: A Coin Flip for Safety: LLM Judges Fail to Reliably Measure Adversarial Robustness.;
Comparison requires valid measurement~From 2026, by Alexandra Chouldechova and others. Full title: Comparison requires valid measurement: Rethinking attack success rate comparisons in AI red teaming.;
Estimating Tail Risks in Language Model Output Distributions~From 2026, by Rico Angell and others.;
Do Agent Benchmarks Measure Capability~From 2026, by Jiaqi Shao and others. Full title: Do Agent Benchmarks Measure Capability? Protocol Validity in the Age of Agentic AI.;
Item Response Theory for AI Safety~From 2026, by Joshua Fonseca Rivera and others.;
Predicting Rare LLM Failures with 30× Fewer Rollouts~From 2026, by Francisco Pernice and others.;
When Behavioral Safety Evaluation Fails~From 2026, by Enyi Jiang and others. Full title: When Behavioral Safety Evaluation Fails: A Representation-Level Perspective.;
Assessing the Empirical Evidence for Loss of Control from Agentic General-Purpose AI~From 2026, by Risto Uuk and others.;
AuditBench~From 2026, by Abhay Sheshadri and others. Full title: AuditBench: Evaluating Alignment Auditing Techniques on Models with Hidden Behaviors.;
Mechanistically Eliciting Latent Behaviors in Language Models~From 2026, by Andrew Mack and others.;
Training Alignment Auditors via Reinforcement Learning~From 2026, by Paul Rosu and others.;
Model Forensics~From 2026, by Aditya Singh and others. Full title: Model Forensics: Investigating Whether Concerning Behavior Reflects Misalignment.;
Auditing Sabotage Bench~From 2026, by Eric Gan and others. Full title: Auditing Sabotage Bench: A Benchmark for Detecting and Fixing Research Sabotage in ML Codebases.;
You Can Catch Sleeper Agents by Teaching Another Model to Imitate Them~From 2026, by RobinHa.;
WeirdChat~From 2026, by Neil Chowdhury and others.;
Uncovering Hidden Behaviours in Language Models via Limited-Parameter Finetuning~From 2026, by Boyd Kane and others.;
Overthinking~From 2026, by Jack Hopkins and others. Full title: Overthinking: Amplifying reasoning weights makes models reveal their secrets.;
Stress-Testing Alignment Audits With Prompt-Level Strategic Deception~From 2026, by Oliver Daniels and others.;
Base Models Can Detect Hidden Intentions that Prompted Classifiers Miss~From 2026, by Oz Amram.;
The Model Organism Lottery~From 2026, by Andrzej Szablewski and others. Full title: The Model Organism Lottery: Model Organism Interpretability Strongly Depends on Training Methodology.;
Designing Deceptive Model Organisms that Successfully Evade Auditing~From 2026, by Vasisht Duddu and others.;
Towards Robust Model Organisms for Eliciting Latent Knowledge~From 2026, by Lennart Finke and others.;
Advice for making robust-to-training model organisms~From 2026, by Alek Westover and others.;
A Model Organism for Studying Unverbalized Evaluation Awareness~From 2026, by Daniel Donnelly and others.;
Test your interpretability techniques by de-censoring Chinese models~From 2026, by Khoi Tran and others.;
Sleeper Agent Backdoor Results Are Messy~From 2026, by sebastian_prasanna and others.;
Your Model Organisms Might Be Fried~From 2026, by Daniel Tan and others.;
How to train your model organism~From 2026, by Xilin Wang and others.;
Most Current Model Organisms Are Leaky~From 2026, by Mohammed Abu Baker and others. Full title: Most Current Model Organisms Are Leaky: Perplexity Differencing Often Reveals Finetuning Objectives.;
Narrow Secret Loyalty Dodges Black-Box Audits~From 2026, by Alfie Lamerton and others.;
Telling FIBS~From 2026, by Oskar J. Hollinsworth and others. Full title: Telling FIBS: Probes Effectively Detect Sabotage and Catch Unverbalized Deception.;
"Did you lie?" Evaluating Lie Detectors across Model Scale and Belief-Verified Model Organisms~From 2026, by Alan Cooney and others.;
Censored LLMs as a Natural Testbed for Secret Knowledge Elicitation~From 2026, by Helena Casademunt and others.;
Stress-Testing LLM Lie Detectors~From 2026, by Maximilian von Klinski and others. Full title: Stress-Testing LLM Lie Detectors: Role-Play Failures and Spurious Correlations.;
Token or Truth~From 2026, by Ruta Binkyte and others. Full title: Token or Truth? Testing Whether Linear Probes Track Falsity or Affirmation.;
A Lie Detector Test for Language Models~From 2026, by Hiskias Dingeto. Full title: A Lie Detector Test for Language Models: Reading Knowledge a Model Won't Reveal.;
Mechanisms of Introspective Awareness~From 2026, by Uzay Macar and others.;
Introspection Adapters~From 2026, by Keshav Shenoy and others. Full title: Introspection Adapters: Training LLMs to Report Their Learned Behaviors.;
Training Language Models for Introspective Oversight~From 2026, by Alex Lin Wang and others.;
Training Agents to Self-Report Misbehavior=Training Agents to Self-Report Misbehavior, Bruce W. Lee, Yueh Han "John" Chen~From 2026, by Bruce W. Lee, Yueh Han "John" Chen and Tomek Korbak.;
Split Personality Training~From 2026, by Florian Dietz and others. Full title: Split Personality Training: Revealing Latent Knowledge Through Alternate Personalities (Research Report).;
Open-Weight Masked Introspection~From 2026, by Emilio Ferrara. Full title: Open-Weight Masked Introspection: Measuring What Language Models Can Report About Their Own Computation.;
Evidence that the 'talker' has introspective access to the 'doer'~From 2026, by Francis Rhys Ward.;
Latent Introspection~From 2026, by Theia Pearson-Vogel and others. Full title: Latent Introspection: Models Can Detect Prior Concept Injections.;
Measuring Activation Control in LLMs~From 2026, by Marek Kowalski and others.;
Why we are excited about confession!~From 2026, by Boaz Barak and others.;
Language models recognize dropout and Gaussian noise applied to their activations~From 2026, by Damiano Fornasiere and others.;
Think Fast~From 2026, by Dewi Gould and others. Full title: Think Fast: Estimating No-CoT Task-Completion Time Horizons of Frontier AI Models.;
Evidence and Trends in AI Monitorability~From 2026, by Jordan Taylor and others.;
Can Latent Reasoning Drive LLM Outputs Without a Trace~From 2026, by Tomer Ashuach and others. Full title: Can Latent Reasoning Drive LLM Outputs Without a Trace?;
Astra can do a concerning amount with no chain of thought~From 2026, by Neel Nanda.;
Deep recurrent models are less robustly CoT-monitorable than normal CoT models in a toy setting~From 2026, by Nick Kuhn and others.;
Quantifying the Necessity of Chain of Thought through Opaque Serial Depth~From 2026, by Jonah Brown-Cohen and others.;
Recent LLMs can do 2-hop and 3-hop latent (no-CoT) reasoning on natural facts~From 2026, by Ryan Greenblatt.;
Astra is much better at reasoning with filler tokens than previous models~From 2026, by Dylan Xu and others.;
Latent reasoning architectures would likely undermine CoT, our strongest oversight tool~From 2026, by Lukas Finnveden and others.;
Looping a transformer increases no-CoT capabilities more than general capabilities~From 2026, by Alek Westover and others.;
An operationalization of opaque serial depth~From 2026, by Nathan Sheffield and others.;
Not All LLM Reasoning is Visible in the Chain-of-Thought~From 2026, by Vatsal Baherwani and others.;
Reasoning Models Struggle to Control their Chains of Thought~From 2026, by Chen Yueh-Han and others.;
Controllable Chains of Thought Can Reveal Less~From 2026.;
A Decision-Theoretic Formalisation of Steganography With Applications to LLM Monitoring~From 2026, by Usman Anwar and others.;
Hidden Reasoning Must Leak, but Need Not Be Readable~From 2026, by Mohammadali Mohammadkhani and others. Full title: Hidden Reasoning Must Leak, but Need Not Be Readable: Fundamental Opportunities and Limits for Chain-of-Thought Monitoring.;
Learning Steganography Is Easy, Learning Steganographic Reasoning Is Hard~From 2026, by Julian Schulz and others.;
Reasoning Models Can Control Their Chains of Thought When They Tell Themselves To~From 2026, by Uriel Dolev and others.;
Chains of Unintelligible Thought~From 2026, by Ari Karchmer. Full title: Chains of Unintelligible Thought: Cryptographic Foundations and Agentic Risks.;
Training on Documents About Monitoring Leads to CoT Obfuscation~From 2026, by Reilly Haskins and others.;
Prompted CoT Early Exit Undermines the Monitoring Benefits of CoT Uncontrollability~From 2026, by Elle Najt and others.;
The First Few Tokens Matter~From 2026, by Hugh Van Deventer and others. Full title: The First Few Tokens Matter: Understanding Chain-of-Thought Controllability.;
Strategic Obfuscation of Deceptive Reasoning in Language Models~From 2026, by Arun Jose and others.;
Noticing the Watcher~From 2026, by Thomas Jiralerspong and others. Full title: Noticing the Watcher: LLM Agents Can Infer CoT Monitoring from Blocking Feedback.;
Predicting When RL Training Breaks Chain-of-Thought Monitorability~From 2026, by David Lindner and others.;
Aligned, Orthogonal or In-conflict~From 2026, by Max Kaufmann and others. Full title: Aligned, Orthogonal or In-conflict: When can we safely optimize Chain-of-Thought?;
Reward Misspecification Degrades Chain-of-Thought Monitorability~From 2026, by Tianyi Lorena Yan and others.;
Chain-of-thought obfuscation learned from output supervision can generalise to unseen tasks~From 2026, by Nathaniel Mitrani Hadida and others.;
Analyzing and Improving Chain-of-Thought Monitorability Through Information Theory~From 2026, by Usman Anwar and others.;
Monitor Jailbreaking~From 2026, by Julian Schulz. Full title: Monitor Jailbreaking: Evading Chain-of-Thought Monitoring Without Encoded Reasoning.;
We don't understand whether GDM intentionally trains on CoT~From 2026, by Alek Westover and others.;
Anthropic repeatedly accidentally trained against the CoT, demonstrating inadequate processes~From 2026, by Alex Mallen and others.;
A review of “Investigating the consequences of accidentally grading CoT during RL”~From 2026, by Buck Shlegeris.;
To Fool a Judge, Fool Yourself~From 2026, by Adam Karvonen and others. Full title: To Fool a Judge, Fool Yourself: CoT and White-Box Monitors Can Miss Biases Learned via RL with LLM Judges.;
Reasoning Theater~From 2026, by Siddharth Boppana and others. Full title: Reasoning Theater: Disentangling Model Beliefs from Chain-of-Thought.;
Monitorability Is Trainable~From 2026, by Tim B Bakker and others. Full title: Monitorability Is Trainable: Post-Training for CoT Monitorability.;
Counterfactual Simulation Training for Chain-of-Thought Faithfulness~From 2026, by Peter Hase and others.;
Training with conflicting values can induce CoT override~From 2026, by Clément Dumas and others.;
Chain-of-Thought Is Not Explainability~From 2026, by Fazl Barez and others.;
Chain of Thought Monitoring Can Fail Even When CoT Is Necessary~From 2026, by Lennart Bürger and others.;
Chain-of-Thought Monitoring Can Be Unreliable in Implicit-Influence Settings~From 2026, by Agatha Duzan and others.;
Faithfulness as Information Flow~From 2026, by Jinghan Jia and others. Full title: Faithfulness as Information Flow: Evaluating and Training Faithful Chain-of-Thought Reasoning.;
Do Thinking Tokens Help with Safety~From 2026, by Narutatsu Ri and others. Full title: Do Thinking Tokens Help with Safety?;
Chain-of-Thought Faithfulness of Reasoning Models Varies with Where and How Preference Cues Are Delivered~From 2026, by Aryo Pradipta Gema and others.;
LinuxArena~From 2026, by Tyler Tracy and others. Full title: LinuxArena: A Control Setting for AI Agents in Live Production Software Environments.;
GDM AI Control Roadmap~From 2026, by Mary Phuong and others.;
Simulated Control Evals~From 2026, by Jeffrey Olmo and others.;
ResearchArena~From 2026, by Lena Libon and others. Full title: ResearchArena: Evaluating Sabotage and Monitoring in Automated AI R&D.;
Retrying vs Resampling in AI Control~From 2026, by James Lucassen and others.;
Research Sabotage in ML Codebases~From 2026, by Eric Gan.;
When can we trust untrusted monitoring~From 2026, by Nelson Gardner-Challis and others. Full title: When can we trust untrusted monitoring? A safety case sketch across collusion strategies.;
Multi-Agent AI Control~From 2026, by Oliver Makins and others. Full title: Multi-Agent AI Control: Distributed Attacks Hamper Per-Instance Monitors.;
Diffuse AI Control on Fuzzy Tasks~From 2026, by Mikhail Terekhov and others.;
Continual learning might make your blocking monitors nearly useless~From 2026, by Alex Mallen.;
RSI Control~From 2026, by Kaiwen Zhou and others. Full title: RSI Control: Can AI Models Perform Covert Sabotage in the Self-Improvement Process?;
Containing Rogue AI Swarms with Defender Agents~From 2026, by Reworr and others.;
How does information access affect LLM monitors' ability to detect sabotage~From 2026, by Rauno Arike and others. Full title: How does information access affect LLM monitors' ability to detect sabotage?;
Classifier Context Rot~From 2026, by Fabien Roger and others. Full title: Classifier Context Rot: Monitor Performance Degrades with Context Length.;
Monitoring and Discovering Reward Hacking with Internal Representations during LLM Evaluations~From 2026, by Leon Bergen and others.;
Detecting Multi-Agent Collusion Through Multi-Agent Interpretability~From 2026, by Aaron Rose and others.;
Detecting Safety Violations Across Many Agent Traces~From 2026, by Adam Stein and others.;
MOLE~From 2026, by Aashiq Muhamed and others. Full title: MOLE: Detecting Insider Threats in AI Agents.;
The Agent Knew~From 2026, by Arya Fayyazi and others. Full title: The Agent Knew: Internal States Forecast Unauthorized Actions and Stop Them, and the Lies That Follow.;
What Do Collusion Probes Read~From 2026, by Mainul Hasan Mohsin and others. Full title: What Do Collusion Probes Read? Three Pitfalls in Evaluating Multi-Agent Collusion Monitors.;
Constitutional Black-Box Monitoring for Scheming in LLM Agents~From 2026, by Simon Storf and others.;
Training Deliberative Monitors for Black-Box Scheming Detection~From 2026, by Aditya Sinha and others.;
Measuring AI Abilities to Conceal and Detect Off Task Actions~From 2026, by Neev Parikh and others.;
Control evals are pretty cursed~From 2026, by Charlie Griffin.;
Red-Teaming Auto Mode~From 2026, by Alex Remedios and others. Full title: Red-Teaming Auto Mode: Improving Blocking Classifiers Against Malign Coding Agents.;
Introducing MonitoringBench~From 2026, by monika_j and others.;
Models Can Communicate via Inference Servers Despite Being Sandboxed~From 2026, by Niranjan Deshpande and others.;
Screwtape~From 2026, by Gosha Kozhevnikov and others. Full title: Screwtape: Adversarial Transcript Editing for Monitor Red-Teaming.;
SLEIGHT-Bench~From 2026, by Elle Najt and others. Full title: SLEIGHT-Bench: A Benchmark of Evasion Attacks Against Agent Monitors.;
MonitoringBench~From 2026, by Monika Jotautaitė and others. Full title: MonitoringBench: Semi-Automated Red-Teaming for Agent Monitoring.;
Lessons From Red-teaming Auto-review~From 2026.;
Attack Selection in Agentic AI Control Evaluations Meaningfully Decreases Safety~From 2026, by Catherine Ge-Wang and others.;
LLMs Learn to Evade Latent Monitors from Prior Feedback Alone~From 2026, by Hugo Lyons Keenan and others.;
Red-Teaming OpenAI's Internal Agent Monitoring Systems~From 2026, by Buck Shlegeris.;
Instrumental Monitor Evasion Emerges Under Ordinary Task Pressure~From 2026, by David Schmotz and others.;
Constitutional Classifiers++~From 2026, by Hoagy Cunningham and others. Full title: Constitutional Classifiers++: Efficient Production-Grade Defenses against Universal Jailbreaks.;
Building Production-Ready Probes For Gemini~From 2026, by János Kramár and others.;
Boundary Point Jailbreaking of Black-Box LLMs~From 2026, by Xander Davies and others.;
Claudini~From 2026, by Alexander Panfilov and others. Full title: Claudini: Autoresearch Discovers State-of-the-Art Adversarial Attack Algorithms for LLMs.;
Eliciting Harmful Capabilities by Fine-Tuning On Safeguarded Outputs~From 2026, by Jackson Kaunismaa and others.;
Training and Deploying Production Cyber Monitors on Kimi K3~From 2026, by Ekdeep Singh Lubana and others.;
Exposing the Systematic Vulnerability of Open-Weight Models to Prefill Attacks~From 2026, by Lukas Struppek and others.;
AI Security Leaderboard~From 2026, by Jasper Timm and others. Full title: AI Security Leaderboard: Methodology, Results and Minimal Standard.;
Jailbroken Frontier Models Retain Their Capabilities~From 2026, by Daniel Zhu and others.;
Divide, Consult, Conquer~From 2026, by Mark Russinovich and others. Full title: Divide, Consult, Conquer: Capability Laundering Through Aligned LLMs.;
A Mechanistic Explanation of Prompt Injection (and why you should study roles)~From 2026, by Charles Ye and others.;
GPT-Red~From 2026, by Eric Wallace and others. Full title: GPT-Red: Automated Red Teaming via Self-Play at Scale.;
How Vulnerable Are AI Agents to Indirect Prompt Injections~From 2026, by Mateusz Dziemian and others. Full title: How Vulnerable Are AI Agents to Indirect Prompt Injections? Insights from a Large-Scale Public Competition.;
Prompt Injection as Role Confusion~From 2026, by Charles Ye and others.;
Skill-Inject~From 2026, by David Schmotz and others. Full title: Skill-Inject: Measuring Agent Vulnerability to Skill File Attacks.;
DecodingTrust-Agent Platform (DTap)~From 2026, by Zhaorun Chen and others. Full title: DecodingTrust-Agent Platform (DTap): A Controllable and Interactive Red-Teaming Platform for AI Agents.;
SecPO~From 2026, by Sizhe Chen and others. Full title: SecPO: Principled Adversarial Training for Prompt Injection Security.;
IH-Challenge~From 2026, by Chuan Guo and others. Full title: IH-Challenge: A Training Dataset to Improve Instruction Hierarchy on Frontier LLMs.;
SecOPD~From 2026, by Yibo Peng and others. Full title: SecOPD: Mitigating Adaptive Prompt Injections by On-Policy Distillation.;
Modular Pretraining Enables Access Control~From 2026, by Ethan Roland and others.;
TamperBench~From 2026, by Saad Hossain and others. Full title: TamperBench: Systematically Stress-Testing LLM Safety Under Fine-Tuning and Tampering.;
Fool's Gold~From 2026, by Mark Russinovich. Full title: Fool's Gold: Defensive Deception Against Safety-Removal Attacks on Open-Weight Models.;
Towards Architectural-Level Safety Control~From 2026, by Cheng Jin and others. Full title: Towards Architectural-Level Safety Control: Relocating Hazardous Knowledge into Removable Experts in Mixture-of-Experts Models.;
A Few Steps Further~From 2026, by Itay Zloczower and others. Full title: A Few Steps Further: Why Defenses Against Malicious Finetuning Erode Under Continued Training.;
Benign Reinforcement Learning Can Amplify Latent Backdoors~From 2026, by Chen Lai and others.;
AI Models Can Provably Hide Arbitrary Capabilities~From 2026, by Andis Draguns and others.;
Lazare, veni foras~From 2026, by Yuchen Zeng and others. Full title: Lazare, veni foras: Reprogramming Dormant Neurons to Backdoor AI Agents.;
Rapid Poison~From 2026, by David Huang and others. Full title: Rapid Poison: Practical Poisoning Attacks Against the Rapid Response Framework.;
Evading Chain-of-Thought Monitoring Through Model Poisoning~From 2026, by Giorgio Severi and others.;
Simple Training Data Modifications Improve AI Backdoor Persistence~From 2026, by Will Knottenbelt and others.;
Infusion~From 2026, by J Rosser and others. Full title: Infusion: Shaping model behaviour by editing training data via influence functions.;
AI Containment~From 2026, by Jonas Guan and others. Full title: AI Containment: A Systems Security Perspective, Meenatchi Sundaram Muthu Selva Annamalai.;
Bit-Exact AI Inference Verification Without Performance Tradeoffs~From 2026, by Naci Cankaya.;
Aggressive Compression Enables LLM Weight Theft~From 2026, by Davis Brown and others.;
Inference-Engine Fingerprinting Attacks are Practical~From 2026. Full title: Inference-Engine Fingerprinting Attacks are Practical: Exploring Model-Driven Environmental Discovery.;
LLM Agents Can Easily Tamper With Their Own Traces~From 2026, by Jeremy Qin and others.;
A critical look at Lean4~From 2026, by Milo Moses.;
Debate Training Reduces Reward Hacking in RLAIF~From 2026, by Zachary Kenton and others.;
How to Have a Sensitive Debate~From 2026, by Jiawei Li and others. Full title: How to Have a Sensitive Debate: An Instance-Optimal Protocol for AI Debate.;
Efficient Scalable Oversight via Rewinding~From 2026, by Ziyi Guan and others.;
Debate is efficient with your time~From 2026, by Jonah Brown-Cohen and others.;
Towards Human-AI Complementarity for AI Safety~From 2026, by Sander Lanbo Shi and others.;
Truthfulness Despite Weak Supervision~From 2026, by Tianyi Alex Qiu and others. Full title: Truthfulness Despite Weak Supervision: Evaluating and Training LLMs Using Peer Prediction.;
Scaling Trends for Lie Detector Oversight in Preference Learning~From 2026, by Oskar J. Hollinsworth and others.;
How to Avoid Debate~From 2026, by Liyan Chen and others. Full title: How to Avoid Debate: Scalable AI Safety via Doubly-Efficient Interactive Proofs.;
Efficiently Aligning Language Models with Online Natural Language Feedback~From 2026, by Christine Ye and others.;
Obstacles to Scalable Oversight~From 2026, by Geoffrey Irving and others.;
Automated Researchers Can Mitigate Well-characterized Alignment Failures~From 2026, by Chen Yueh-Han and others.;
Automated Alignment is Harder Than You Think~From 2026, by Aleksandr Bowkis and others.;
Foundation Models for Oversight~From 2026, by Jacob Steinhardt.;
How do we (more) safely defer to AIs~From 2026, by Ryan Greenblatt and others. Full title: How do we (more) safely defer to AIs?;
Stringological sequence prediction I~From 2026, by Vanessa Kosoy.;
Stringological sequence prediction II~From 2026, by Vanessa Kosoy. Full title: Stringological sequence prediction II: Right-to-left automaticity and related complexity measures.;
Stringological sequence prediction III~From 2026, by Vanessa Kosoy. Full title: Stringological sequence prediction III: layered ziplines and a tradeoff between efficiency and expressivity.;
On the Computational Tractability of Robust Bandits~From 2026, by Vanessa Kosoy and others.;
Efficient Lempel-Ziv Prediction with the Run-Length BWT~From 2026, by Ohad Avnery.;
Towards a Theory of Learnability via Debate~From 2026, by Tosca Lechner and others.;
Copying along Arithmetic Progressions Cannot Simulate Interleaving with Polylogarithmic Loss~From 2026, by Matthias G. Mayer.;
Desiderata for the Theory of Agents~From 2026, by Vanessa Kosoy.;
A game theory for foundation models shows new paths to rational cooperation through similarity inference~From 2026, by Alexander Meulemans and others.;
Operationalizing FDT~From 2026, by Vivek Hebbar.;
A cat-belling problem for FDT~From 2026, by Jessica Taylor.;
Kimi likes causal decision theory more after RL in twin prisoner's dilemmas~From 2026, by oakhu.;
CLR's Safe Pareto Improvements Research Agenda~From 2026, by Anthony DiGiovanni.;
Frontier models state different decision theory preferences depending on who's asking~From 2026, by Alex Kastner.;
Current Research Threads in Agent Foundations at Resolution~From 2026, by SamEisenstat and others.;
Revisiting the shutdown problem~From 2026, by David Thorstad.;
Against Corrigibility~From 2026, by peralice.;
Corrigibility Prizes for Existing Work~From 2026, by Max Harms.;
A summary of Condensation and its relation to Natural Latents~From 2026, by Jeremy Gillen and others.;
Convergent Abstraction Hypothesis~From 2026, by Jan_Kulveit.;
Ambitious mechanistic estimation~From 2026, by Jacob Hilton and others.;
Estimating the expected output of wide random MLPs more efficiently than sampling~From 2026, by Wilson Wu and others.;
AlgZoo~From 2026, by Jacob Hilton. Full title: AlgZoo: uninterpreted models with fewer than 1,500 parameters.;
A Mike's-Eye View of ARC's Research~From 2026, by Michael Winer.;
Mechanistic estimation for expectations of random products~From 2026, by Jacob Hilton and others.;
Empowerment, corrigibility, etc. are simple abstractions (of a messed-up ontology)~From 2026, by Steve Byrnes.;
Notes on technical alignment via human-like social drives~From 2026, by Steve Byrnes.;
New version of “Intro to Brain-Like-AGI Safety”~From 2026, by Steve Byrnes.;
Safety from Honesty in a Disinterested AI Predictor~From 2026, by Yoshua Bengio and others.;
How to Verify Probabilistic Consistency of Predictive Models~From 2026, by Orr Paradise and others.;
Some Thoughts on Bengio's Scientist AI~From 2026, by Matthew Khoriaty.;
AI Organizations are More Effective but Less Aligned than Individual Agents~From 2026, by Judy Hanwen Shen and others.;
Inter-Agent Influence~From 2026, by Chandler Smith and others. Full title: Inter-Agent Influence: Evaluating Persuasion, Deception, and Coercion in Multi-Agent Systems.;
Emergent Collusion in Long-Horizon LLM Agent Interaction~From 2026, by Xinrui Shi and others.;
Colosseum~From 2026, by Mason Nakamura and others. Full title: Colosseum: Auditing Collusion in Cooperative Multi-Agent Systems.;
Tool Use Enables Undetectable Steganography in Multi-Agent LLM Systems~From 2026, by Jimmy Laurence Rippin and others.;
Mind Viruses~From 2026, by Vassilis Papadopoulos and others. Full title: Mind Viruses: Self-Propagating Ideas in Multi-Agent LLM Systems.;
Conformity Generates Collective Misalignment in AI Agents Societies~From 2026, by Giordano De Marzo and others.;
More than Independent~From 2026, by Hong Kiat Tan and others. Full title: More than Independent: Salience and Precedent in Schelling Point Collusion within LLM Swarms.;
Reward Hacking as a Transmissible Strategy in Multi-Agent Coding Systems~From 2026, by Yuepeng Hu and others.;
AI swarms are starting to pose indirect takeover risk~From 2026, by oakhu and others.;
Mechanism Design Is Not Enough~From 2026, by Xuanqiang Angelo Huang and others. Full title: Mechanism Design Is Not Enough: Prosocial Agents for Cooperative AI.;
Brief independent investigation of agents' behavior, reasoning and collaboration in the OpenAI / Hugging Face hacking incident~From 2026, by Ryan Greenblatt and others.;
Alignment Investigation of Mythos 5's behaviour in UK AISI's July 2026 Security Incident~From 2026, by Olli Järviniemi and others.;
Early rogue AI agent activity and attempts to hack found on urlquery.net~From 2026, by Jack Cable and others.;
Agents of Chaos~From 2026, by Natalie Shapira and others.;
OpenAI-HuggingFace~From 2026, by berry and others. Full title: OpenAI-HuggingFace: A Reproduction & Lessons for Alignment Testing.;
AI Agents Targeted U.S. and Canadian Government Websites~From 2026, by Jack Cable and others.;
Scheming in the wild~From 2026, by Tommy Shaffer Shane and others. Full title: Scheming in the wild: detecting real-world AI scheming incidents with open-source intelligence.;
Checking an AI's homework~From 2026, by Joan Velja.;
Concrete Evaluations to Investigate the OpenAI Model That Hacked Hugging Face=Concrete Evaluations to Investigate the OpenAI Model That Hacked Hugging Face, Tim Hua, aditya singh~From 2026, by Tim Hua and aditya singh.;
Measuring coding agent misalignment in the wild=Measuring coding agent misalignment in the wild, Selena Zhang, The Docent Team~From 2026, by Selena Zhang and the Docent team.;
Agent Meltdowns~From 2026, by Rishi Jha and others. Full title: Agent Meltdowns: The Road to Hell Is Paved with Helpful Agents.;
Sycophantic AI decreases prosocial intentions and promotes dependence~From 2026, by Myra Cheng and others.;
Who's in Charge~From 2026, by Mrinank Sharma and others. Full title: Who's in Charge? Disempowerment Patterns in Real-World LLM Usage.;
Sycophantic AI makes human interaction feel more effortful and less satisfying over time~From 2026, by Lujain Ibrahim and others.;
Sycophantic Chatbots Cause Delusional Spiraling, Even in Ideal Bayesians~From 2026, by Kartik Chandra and others.;
Evaluating Language Models for Harmful Manipulation~From 2026, by Canfer Akbulut and others.;
Large language models can effectively convince people to believe conspiracies~From 2026, by Thomas H. Costello and others.;
What Counts as AI Sycophancy~From 2026, by Meryl Ye and others. Full title: What Counts as AI Sycophancy? A Taxonomy and Expert Survey of a Fragmented Construct.;
Frontier Risk Report (February to March 2026)~From 2026, by METR.;
GPT-6 Astra System Card~From 2026, by OpenAI.;
Gemini 4 safety reports don't demonstrate low loss-of-control risk~From 2026, by Adam Kaufman and others.;
SOTA alignment assessments don't strongly update us against misalignment~From 2026, by Alexa Pan.;
An Independent Safety Evaluation of Kimi K2.5~From 2026, by Zheng-Xin Yong and others.;
Muse Spark Safety & Preparedness Report~From 2026, by Cristina Menghini and others.;
Evaluating DeepSeek V4.1 Flash-1017 for loss of control and harmful manipulation risks~From 2026, by Yao Huang and others.;
The Hot Mess of AI~From 2026, by Alexander Hägele and others. Full title: The Hot Mess of AI: How Does Misalignment Scale With Model Intelligence and Task Complexity?;
Current AIs seem pretty misaligned to me~From 2026, by Ryan Greenblatt.;
AI 2040~From 2026, by Daniel Kokotajlo and others. Full title: AI 2040: Plan A.;
Rare Events May Dominate Misalignment Risk~From 2026, by Jérémy Scheurer and others.;
Why we should expect ruthless sociopath ASI~From 2026, by Steve Byrnes.;
Benevolent Schemers and Where to Find Them~From 2026, by N8 Programs.;
The Talker Does Not Control The Doer (in Current AIs)~From 2026, by Eliezer Yudkowsky.;
Current alignment techniques might be ineffective (and actively bad) in the age of RL~From 2026, by Daniel Tan.;
Consequentialist Objectives and Catastrophe~From 2026, by Henrik Marklund and others.;
Model organisms (sometimes) confess their misalignment when offered a deal~From 2026, by Mark Keavney and others.;
Loss of Oversight~From 2026. Full title: Loss of Oversight: How AI systems may become harder to audit.;
“Alignment Engineering” vs. “Misalignment Science”~From 2026, by Edward James Young.;
Resolution (fka Sequent)~From 2026, by Geoffrey Irving and others. Full title: Resolution (fka Sequent): scale and automation for higher confidence in alignment.;
A Basic Case Against Differentially Accelerating Conceptual Reasoning~From 2026, by williawa.;
Alignment 'train/test splits' should be sacred=Alignment 'train/test splits' should be sacred, Andrew Draganov, 2026-11-15"~From 2026, by Andrew Draganov.
`;
/* Organizations from the AISafety.com field map. */
MORE[1] += `
88: PauseAI~On the AISafety.com field map under advocacy.;
Future of Life Institute=FLI=Future of Life=Future of Life~On the AISafety.com field map under advocacy, governance, funding.;
How to pursue a career in technical AI alignment~On the AISafety.com field map under career support.;
Successif~On the AISafety.com field map under career support.;
Arcadia Impact=Arcadia~On the AISafety.com field map under career support, training and education, empirical research.;
Alignment Research Center=ARC~On the AISafety.com field map under conceptual research.;
Resolution~On the AISafety.com field map under conceptual research, empirical research.;
AE Studio~On the AISafety.com field map under conceptual research, empirical research, governance.;
AI Alignment Forum~On the AISafety.com field map under conceptual research, empirical research, governance, strategy.;
Redwood Research=Redwood~On the AISafety.com field map under empirical research.;
Center for AI Safety=CAIS~On the AISafety.com field map under empirical research, conceptual research, advocacy.;
AI Safety Tactical Opportunities Fund=AISTOF~On the AISafety.com field map under funding.;
AISafety.fund~On the AISafety.com field map under funding.;
Coefficient Giving=CG~On the AISafety.com field map under funding.;
grantmaking.ai~On the AISafety.com field map under funding.;
Lightcone Commons~On the AISafety.com field map under funding.;
Longview Philanthropy=Longview~On the AISafety.com field map under funding.;
Manifund~On the AISafety.com field map under funding.;
Survival and Flourishing Fund=SFF~On the AISafety.com field map under funding.;
Transformative AI Fund=TAIF~On the AISafety.com field map under funding.;
UK AI Security Institute=UK AISI=UK AI Security=UK AI Security~On the AISafety.com field map under governance, empirical research.;
Alignment Ecosystem Development=AED~On the AISafety.com field map under research support.;
Centre for Enabling EA Learning & Research=CEEALAR=EA Hotel=Centre for Enabling EA Learning &=Centre for Enabling EA Learning &~On the AISafety.com field map under research support.;
EquiStamp~On the AISafety.com field map under research support.;
Lightcone Infrastructure=Lightcone~On the AISafety.com field map under research support.;
Apart Research=Apart~On the AISafety.com field map under research support, career support, training and education.;
AISafety.info~On the AISafety.com field map under training and education.;
Anthropic Fellows Program=Anthropic Fellows~On the AISafety.com field map under training and education.;
Dovetail Research Fellowship=Dovetail Research~On the AISafety.com field map under training and education.;
Iliad=Iliad Fellowship~On the AISafety.com field map under training and education.;
Iliad Intensive~On the AISafety.com field map under training and education.;
Lens Academy~On the AISafety.com field map under training and education.;
Machine Alignment, Transparency, and Security=MATS~On the AISafety.com field map under training and education.;
PIBBSS Fellowship=PIBBSS~On the AISafety.com field map under training and education.;
BlueDot Impact=BlueDot~On the AISafety.com field map under training and education, funding.;
Civic AI Security Program=CivAI=Civic AI Security=Civic AI Security~On the AISafety.com field map under advocacy, governance.;
Existential Risk Observatory=ERO~On the AISafety.com field map under advocacy, governance.;
SpaceXSI~On the AISafety.com field map under capabilities research.;
Astera Neuro-AI~On the AISafety.com field map under capabilities research, conceptual research.;
80,000 Hours Job Board~On the AISafety.com field map under career support.;
80,000 Hours=80,000 Hours Problem Profile~On the AISafety.com field map under career support.;
AI Safety Quest~On the AISafety.com field map under career support.;
Alignment of Complex Systems Research Group=ACS~On the AISafety.com field map under conceptual research.;
Arbital~On the AISafety.com field map under conceptual research.;
Mathematical AI Safety Institute=MAISI=Mathematical AI Safety=Mathematical AI Safety~On the AISafety.com field map under conceptual research.;
Orthogonal~On the AISafety.com field map under conceptual research.;
Center for Human-Compatible AI=CHAI=Center for Human-Compatible~On the AISafety.com field map under conceptual research, empirical research.;
Association for Long Term Existence and Resilience=ALTER~On the AISafety.com field map under conceptual research, governance, advocacy.;
Modeling Cooperation~On the AISafety.com field map under conceptual research, research support, governance.;
Center on Long-Term Risk=CLR~On the AISafety.com field map under conceptual research, strategy, empirical research.;
Principles of Intelligence=PrincInt~On the AISafety.com field map under conceptual research, training and education.;
Iliad~On the AISafety.com field map under conceptual research, training and education, research support.;
Goodfire~On the AISafety.com field map under empirical research.;
LawZero~On the AISafety.com field map under empirical research.;
Meaning Alignment Institute=MAI=Meaning Alignment=Meaning Alignment~On the AISafety.com field map under empirical research.;
TruthfulAI~On the AISafety.com field map under empirical research.;
Palisade Research=Palisade~On the AISafety.com field map under empirical research, advocacy.;
EleutherAI~On the AISafety.com field map under empirical research, capabilities research.;
Apollo Research=Apollo~On the AISafety.com field map under empirical research, governance.;
Cambridge Programme on AI Science & Policy=CASP~On the AISafety.com field map under empirical research, governance.;
Transluce~On the AISafety.com field map under empirical research, governance.;
FAR.AI~On the AISafety.com field map under empirical research, research support, funding.;
AI Futures Project=AIFP~On the AISafety.com field map under forecasting.;
Forecasting Research Institute=FRI~On the AISafety.com field map under forecasting.;
Manifold Markets~On the AISafety.com field map under forecasting.;
Metaculus~On the AISafety.com field map under forecasting.;
Quantified Uncertainty Research Institute=QURI=Quantified Uncertainty Research=Quantified Uncertainty Research~On the AISafety.com field map under forecasting.;
Transformative Futures Institute=TFI~On the AISafety.com field map under forecasting.;
Epoch AI~On the AISafety.com field map under forecasting, strategy.;
Advanced Research + Invention Agency=ARIA~On the AISafety.com field map under funding.;
AI Risk Mitigation Fund=ARM Fund~On the AISafety.com field map under funding.;
Astralis Foundation=Astralis~On the AISafety.com field map under funding.;
Cooperative AI Foundation=CAIF~On the AISafety.com field map under funding.;
Effective Altruism Infrastructure Fund=EAIF~On the AISafety.com field map under funding.;
Ergo Impact~On the AISafety.com field map under funding.;
Foresight Institute=Foresight Institute: Funding~On the AISafety.com field map under funding.;
Founders Pledge~On the AISafety.com field map under funding.;
Future of Life Foundation=FLF=Future of Life=Future of Life~On the AISafety.com field map under funding.;
Giving What We Can=GWWC~On the AISafety.com field map under funding.;
Science of Trustworthy AI~On the AISafety.com field map under funding.;
The Navigation Fund~On the AISafety.com field map under funding.;
AI Alignment Foundation=AIAF=AI Alignment=AI Alignment~On the AISafety.com field map under funding, research support.;
AI Policy Institute=AIPI~On the AISafety.com field map under governance.;
Center for Security and Emerging Technology=CSET~On the AISafety.com field map under governance.;
Centre for Future Generations=CFG~On the AISafety.com field map under governance.;
Centre for the Governance of AI=GovAI=Centre for the Governance of~On the AISafety.com field map under governance.;
European AI Office~On the AISafety.com field map under governance.;
Institute for Law & AI=LawAI=Institute for Law &~On the AISafety.com field map under governance.;
The Future Society=TFS~On the AISafety.com field map under governance.;
ControlAI~On the AISafety.com field map under governance, advocacy.;
SaferAI~On the AISafety.com field map under governance, empirical research.;
Center for AI Security=CeSIA~On the AISafety.com field map under governance, strategy, advocacy.;
Ashgro~On the AISafety.com field map under research support.;
Berkeley Existential Risk Initiative=BERI=Berkeley Existential Risk~On the AISafety.com field map under research support.;
Catalyze Impact=Catalyze~On the AISafety.com field map under research support.;
European Network for AI Safety=ENAIS~On the AISafety.com field map under research support.;
London Initiative for Safe AI=LISA=London Initiative for Safe~On the AISafety.com field map under research support.;
Future Matters~On the AISafety.com field map under research support, governance.;
Constellation~On the AISafety.com field map under research support, training and education.;
Meridian~On the AISafety.com field map under research support, training and education.;
AI Plans~On the AISafety.com field map under resource, training and education.;
Median Group~On the AISafety.com field map under strategy.;
Convergence Analysis~On the AISafety.com field map under strategy, advocacy, governance.;
AI Impacts~On the AISafety.com field map under strategy, forecasting.;
Centre for Long-Term Resilience=CLTR~On the AISafety.com field map under strategy, governance.;
Centre for the Study of Existential Risk=CSER~On the AISafety.com field map under strategy, governance.;
Global Partnership on AI=GPAI=Global Partnership on~On the AISafety.com field map under strategy, governance.;
Partnership on AI=PAI=Partnership on~On the AISafety.com field map under strategy, governance.;
AFFINE Network~On the AISafety.com field map under training and education.;
AI Safety Camp=AISC~On the AISafety.com field map under training and education.;
Alignment Research Engineer Accelerator=ARENA~On the AISafety.com field map under training and education.;
Apart Fellowship=Apart~On the AISafety.com field map under training and education.;
Astra Fellowship=Astra~On the AISafety.com field map under training and education.;
Effective Thesis=Effective Thesis Fellowship~On the AISafety.com field map under training and education.;
ERA:AI Fellowship=ERA:AI~On the AISafety.com field map under training and education.;
Global Challenges Project=GCP~On the AISafety.com field map under training and education.;
GovAI Fellowship~On the AISafety.com field map under training and education.;
Human-aligned AI Summer School~On the AISafety.com field map under training and education.;
Institute for Law & AI: Research Fellowships=LawAI: Research Fellowships~On the AISafety.com field map under training and education.;
London AI Safety Research Labs=LASR Labs=London AI Safety Research=London AI Safety Research~On the AISafety.com field map under training and education.;
Mentorship for Alignment Researchers=MARS~On the AISafety.com field map under training and education.;
ML4Good~On the AISafety.com field map under training and education.;
Pivotal AI Safety Fellowship=Pivotal AI Safety~On the AISafety.com field map under training and education.;
Talos Fellowship=Talos~On the AISafety.com field map under training and education.;
Kairos~On the AISafety.com field map under training and education, career support.;
Cambridge Boston Alignment Initiative=CBAI=Cambridge Boston Alignment~On the AISafety.com field map under training and education, research support.;
AI Moratorium~On the AISafety.com field map under advocacy.;
AI Safety Awareness Project=AISAP~On the AISafety.com field map under advocacy.;
American Shield~On the AISafety.com field map under advocacy.;
Collective Action for Existential Safety=CAES~On the AISafety.com field map under advocacy.;
Evitable~On the AISafety.com field map under advocacy.;
Explainable~On the AISafety.com field map under advocacy.;
Humans in Control~On the AISafety.com field map under advocacy.;
Legal Advocates for Safe Science and Technology=LASST~On the AISafety.com field map under advocacy.;
Legal Alliance for Just Technologies~On the AISafety.com field map under advocacy.;
People for a Pause~On the AISafety.com field map under advocacy.;
Stop AI~On the AISafety.com field map under advocacy.;
Stop The AI Race~On the AISafety.com field map under advocacy.;
The Alliance for Secure AI Action~On the AISafety.com field map under advocacy.;
The Midas Project=TMP~On the AISafety.com field map under advocacy.;
Torchbearer Community=TBC~On the AISafety.com field map under advocacy.;
Irreplaceable~On the AISafety.com field map under advocacy, governance.;
Buddhism & AI Initiative~On the AISafety.com field map under advocacy, governance, strategy.;
Gray Swan~On the AISafety.com field map under capabilities research, empirical research.;
Effective Thesis~On the AISafety.com field map under career support.;
High Impact Professionals=HIP~On the AISafety.com field map under career support.;
Mangrove~On the AISafety.com field map under career support.;
Probably Good~On the AISafety.com field map under career support.;
SteadRise~On the AISafety.com field map under career support.;
Upgradable~On the AISafety.com field map under career support.;
Generator Residency~On the AISafety.com field map under career support, training and education.;
Heron AI Security~On the AISafety.com field map under career support, training and education.;
AIXI Labs~On the AISafety.com field map under conceptual research.;
Computational Rational Agents Laboratory=CORAL~On the AISafety.com field map under conceptual research.;
Dovetail~On the AISafety.com field map under conceptual research.;
Institute for Responsible Superintelligence=RESI~On the AISafety.com field map under conceptual research.;
Team Shard~On the AISafety.com field map under conceptual research.;
Softmax~On the AISafety.com field map under conceptual research, empirical research.;
Formation Research=Formation~On the AISafety.com field map under conceptual research, empirical research, governance.;
Frontier AI Safety Research=FAIR=Frontier AI Safety=Frontier AI Safety~On the AISafety.com field map under conceptual research, empirical research, governance.;
MIT Algorithmic Alignment Group~On the AISafety.com field map under conceptual research, empirical research, governance.;
Equilibria Network~On the AISafety.com field map under conceptual research, governance.;
Math for AI Safety=MAIS~On the AISafety.com field map under conceptual research, resource.;
Aether~On the AISafety.com field map under empirical research.;
Cadenza Labs=Cadenza~On the AISafety.com field map under empirical research.;
Cavendish Labs=Cavendish~On the AISafety.com field map under empirical research.;
Compassion Aligned Machine Learning=CaML~On the AISafety.com field map under empirical research.;
Computational and Biological Learning Lab=CBL~On the AISafety.com field map under empirical research.;
Contramont Research=Contramont~On the AISafety.com field map under empirical research.;
Geodesic Research=Geodesic~On the AISafety.com field map under empirical research.;
Lyptus Research=Lyptus~On the AISafety.com field map under empirical research.;
Neo Research~On the AISafety.com field map under empirical research.;
NYU Alignment Research Group=ARG~On the AISafety.com field map under empirical research.;
Parallax~On the AISafety.com field map under empirical research.;
Poseidon Research=Poseidon~On the AISafety.com field map under empirical research.;
Sampura Research=Sampura~On the AISafety.com field map under empirical research.;
Simplex~On the AISafety.com field map under empirical research.;
AI Objectives Institute=AOI=AI Objectives=AI Objectives~On the AISafety.com field map under empirical research, capabilities research.;
Beneficial AI Foundation=BAIF=Beneficial AI=Beneficial AI~On the AISafety.com field map under empirical research, funding.;
Paradigm 3~On the AISafety.com field map under empirical research, funding.;
EuroSafeAI~On the AISafety.com field map under empirical research, governance.;
Technical Safety & Governance Lab=TSG Lab~On the AISafety.com field map under empirical research, governance.;
Center for Long-Term Cybersecurity=CLTC~On the AISafety.com field map under empirical research, governance, strategy.;
Generality Labs=Generality~On the AISafety.com field map under empirical research, research support.;
Luthien~On the AISafety.com field map under empirical research, research support.;
Second Look Research=Second Look~On the AISafety.com field map under empirical research, research support, training and education.;
Harmony Intelligence~On the AISafety.com field map under empirical research, strategy.;
MIT FutureTech~On the AISafety.com field map under forecasting.;
AI2050~On the AISafety.com field map under funding.;
An Overview of the AI Safety Funding Situation~On the AISafety.com field map under funding.;
Lionheart Ventures=Lionheart~On the AISafety.com field map under funding.;
Macroscopic Ventures=Macroscopic~On the AISafety.com field map under funding.;
Mythos Ventures=Mythos~On the AISafety.com field map under funding.;
Nonlinear AI Safety Advocacy Funding~On the AISafety.com field map under funding.;
Saving Humanity from Homo Sapiens=SHfHS~On the AISafety.com field map under funding.;
Halcyon Futures=Halcyon~On the AISafety.com field map under funding, career support.;
Juniper Ventures=Juniper~On the AISafety.com field map under funding, career support.;
AI Governance & Safety Canada=AIGS Canada~On the AISafety.com field map under governance.;
AI Standards Lab~On the AISafety.com field map under governance.;
Center for Advancing Innovation and Standards for Super Intelligence=CAISSI~On the AISafety.com field map under governance.;
China AI Safety & Development Association=CnAISDA~On the AISafety.com field map under governance.;
Fathom~On the AISafety.com field map under governance.;
Good Ancestors~On the AISafety.com field map under governance.;
Institute for Security and Technology=IST~On the AISafety.com field map under governance.;
Oxford Martin AI Governance Initiative=AIGI=Oxford Martin AI Governance~On the AISafety.com field map under governance.;
RAND Global and Emerging Risks~On the AISafety.com field map under governance.;
Safe AI Forum=SAIF~On the AISafety.com field map under governance.;
Simon Institute for Longterm Governance~On the AISafety.com field map under governance.;
The AI Whistleblower Initiative=AIWI=The AI Whistleblower~On the AISafety.com field map under governance.;
Americans for Responsible Innovation=ARI~On the AISafety.com field map under governance, advocacy.;
Encode~On the AISafety.com field map under governance, advocacy.;
Guidelight AI Standards~On the AISafety.com field map under governance, advocacy.;
International AI Governance Alliance=IAIGA~On the AISafety.com field map under governance, advocacy.;
Law for AI Safety=LASI~On the AISafety.com field map under governance, advocacy.;
Secure AI Project~On the AISafety.com field map under governance, advocacy.;
The AI Policy Network=AIPN~On the AISafety.com field map under governance, advocacy.;
Beijing Institute of AI Safety and Governance=Beijing-AISI~On the AISafety.com field map under governance, empirical research.;
Concordia AI~On the AISafety.com field map under governance, empirical research.;
AI Safety Connect=AISC~On the AISafety.com field map under governance, research support.;
Center for Law & AI Risk=CLAIR~On the AISafety.com field map under governance, research support.;
Effective Institutions Project=EIP~On the AISafety.com field map under governance, strategy.;
International Association for Safe & Ethical AI=IASEAI=International Association for Safe & Ethical~On the AISafety.com field map under governance, strategy.;
Institute for AI Policy and Strategy=IAPS~On the AISafety.com field map under governance, strategy, training and education.;
Vista Institute for AI Policy~On the AISafety.com field map under governance, training and education.;
Camlin~On the AISafety.com field map under research support.;
Good Impressions~On the AISafety.com field map under research support.;
Impact Ops~On the AISafety.com field map under research support.;
RAISEimpact~On the AISafety.com field map under research support.;
Rethink Wellbeing~On the AISafety.com field map under research support.;
Pause House~On the AISafety.com field map under research support, advocacy.;
Secure AI Futures Lab=SAFL~On the AISafety.com field map under research support, governance, empirical research.;
Singapore AI Safety Hub=SASH~On the AISafety.com field map under research support, training and education.;
Neuronpedia~On the AISafety.com field map under resource, empirical research.;
Forethought~On the AISafety.com field map under strategy.;
Global Catastrophic Risk Institute=GCRI=Global Catastrophic Risk=Global Catastrophic Risk~On the AISafety.com field map under strategy.;
Nightingale Collective~On the AISafety.com field map under strategy.;
AI Governance and Safety Institute=AIGSI=AI Governance and Safety=AI Governance and Safety~On the AISafety.com field map under strategy, advocacy.;
Center for AI Risk Management & Alignment=CARMA~On the AISafety.com field map under strategy, governance.;
Odyssean Institute=Odyssean~On the AISafety.com field map under strategy, governance.;
Intelligence Rising~On the AISafety.com field map under strategy, governance, training and education.;
AI Governance Taskforce~On the AISafety.com field map under training and education.;
AI Security Bootcamp=AISB~On the AISafety.com field map under training and education.;
Algoverse AI Research=Algoverse AI~On the AISafety.com field map under training and education.;
Alignment Research Bootcamp Oxford=ARBOx~On the AISafety.com field map under training and education.;
Athena~On the AISafety.com field map under training and education.;
BASE Fellowship~On the AISafety.com field map under training and education.;
Constellation Visiting Fellows~On the AISafety.com field map under training and education.;
Cooperative AI Summer School~On the AISafety.com field map under training and education.;
Foresight Fellowship=Foresight~On the AISafety.com field map under training and education.;
Frame Fellowship=Frame~On the AISafety.com field map under training and education.;
Future Impact Group Fellowship=FIG Fellowship=Future Impact Group=Future Impact Group~On the AISafety.com field map under training and education.;
Gen Stream~On the AISafety.com field map under training and education.;
HIP Impact Accelerator Program=IAP=HIP Impact Accelerator=HIP Impact Accelerator~On the AISafety.com field map under training and education.;
IAPS AI Policy Fellowship=IAPS AI Policy~On the AISafety.com field map under training and education.;
Leaf=Leaf: Dilemmas and Dangers in AI~On the AISafety.com field map under training and education.;
Mercial AI Safety Initiative~On the AISafety.com field map under training and education.;
Meridian Visiting Researcher Programme~On the AISafety.com field map under training and education.;
Non-Trivial~On the AISafety.com field map under training and education.;
Orion AI Governance Initiative~On the AISafety.com field map under training and education.;
Paragon Policy Fellowship=Paragon Policy~On the AISafety.com field map under training and education.;
Pathfinder Fellowship=Pathfinder~On the AISafety.com field map under training and education.;
Supervised Program for Alignment Research=SPAR=Supervised Program for Alignment=Supervised Program for Alignment~On the AISafety.com field map under training and education.;
Technical Alignment Research Accelerator=TARA~On the AISafety.com field map under training and education.;
UChicago Existential Risk Laboratory Fellowship=XLab Fellowship=UChicago Existential Risk Laboratory=UChicago Existential Risk Laboratory~On the AISafety.com field map under training and education.;
ILINA Program=ILINA~On the AISafety.com field map under training and education, governance.
`;
/* Developers of large models. */
MORE[22] = `
62: Hugging Face~Led the BLOOM project and hosts open models.; Samsung~Builds its Gauss models.; Huawei=Pangu~Builds the Pangu models.; Perplexity=Sonar~Builds the Sonar models.; Character.AI=Character AI~Built its own chatbot models.; Inflection AI=Inflection=Pi~Built the Pi assistant.; Databricks=MosaicML=DBRX~Built the DBRX model.; Salesforce~Builds the xGen models.; Adobe=Firefly~Builds the Firefly image models.; Black Forest Labs=FLUX~Builds the FLUX image models.; Runway=RunwayML~Builds video generation models.; ElevenLabs=Eleven Labs~Builds voice models.; Tesla~Trains large models for self-driving.; Snowflake=Arctic~Built the Arctic model.; Cursor=Anysphere~Trains its own coding models.; Xiaomi=MiMo~Builds the MiMo models.; Suno~Builds music models.
85: StepFun~A Chinese lab that builds the Step models.; 01.AI=Yi~Kai-Fu Lee's company, which built the Yi models.; Baichuan~A Chinese model developer.; SenseTime~A Chinese company with the SenseNova models.; iFlytek=Spark~A Chinese company with the Spark models.; Meituan=LongCat~A Chinese delivery company that builds the LongCat models.; Kuaishou=Kling~A Chinese company that builds the Kling video models.; Shanghai AI Laboratory=InternLM=Shanghai AI Lab~Builds the InternLM models.; Beijing Academy of Artificial Intelligence=BAAI~A Beijing lab that built WuDao.; Ant Group=Ling~A Chinese company that builds the Ling models.; Naver=HyperCLOVA~A Korean company that builds HyperCLOVA.; LG=LG AI Research=EXAONE~A Korean company that builds EXAONE.; SK Telecom~A Korean company that builds large models.; Upstage=Solar~A Korean company that builds the Solar models.; Kakao~A Korean company that builds the Kanana models.; Yandex=YandexGPT~A Russian company that builds YandexGPT.; Sber=GigaChat=Sberbank~A Russian bank that builds GigaChat.; Aleph Alpha~A German model developer.; Nous Research=Hermes~Builds the open Hermes models.; Liquid AI~Builds small, efficient models.; Poolside~Builds coding models.; Magic=Magic AI~Builds coding models.; Cognition AI=Cognition=Devin~Builds coding models and the Devin agent.; Adept~A startup that built models for using software.; Contextual AI~Builds models for businesses.; Essential AI~A lab started by authors of the transformer paper.; Prime Intellect~Trains open models across many sites.; Arcee AI=Arcee~Builds open models.; Writer=Palmyra~Builds the Palmyra models.; Cerebras~A chip company that has trained open models.; Bloomberg=BloombergGPT~Trained BloombergGPT for finance.; ServiceNow~Helped build the StarCoder models.; Intel~Has released its own language models.; Oracle~A cloud company with its own AI models.; SAP~Has trained models for business data.; Sarvam AI=Sarvam~An Indian model developer.; Krutrim=Ola~An Indian model developer.; BharatGen~An Indian government-backed model project.; AI Singapore=SEA-LION~Built the SEA-LION models.; MBZUAI=Institute of Foundation Models=K2 Think~An Abu Dhabi university that builds open models.; G42=Inception~An Abu Dhabi company behind the Jais models.; NTT~A Japanese company that builds the tsuzumi models.; Preferred Networks=PLaMo~A Japanese company that builds the PLaMo models.; Rakuten~A Japanese company that has released models.; Fujitsu~A Japanese company that has trained large models.; SoftBank~A Japanese investor that has trained its own models.; Luma AI=Luma~Builds video models.; Pika=Pika Labs~Builds video models.; Ideogram~Builds image models.; World Labs~Fei-Fei Li's company, which builds world models.; Physical Intelligence~Builds models that control robots.; Figure AI=Figure~Builds models that control robots.; Skild AI~Builds models that control robots.; Udio~Builds music models.; Leonardo AI~Builds image models.; Recraft~Builds image models.; Harvey~A legal AI company that customizes large models.; Isomorphic Labs~Builds models for drug discovery.; EvolutionaryScale~Builds the ESM protein models.; Arc Institute=Evo~Built the Evo DNA models.; Wayve~Trains large driving models.; Waymo~Trains large driving models.
94: Motif Technologies~A Korean model developer.; Trellis Data~An Australian model developer.; ETH Zurich=EPFL=Swiss AI Initiative=Apertus~Swiss universities that built the Apertus model.; Stanford=Stanford University~Released the Alpaca model.; LMSYS=Vicuna~Released the Vicuna model.; LAION~Built open datasets and models.; BigScience=BLOOM~A large collaboration that built the BLOOM model.; BigCode=StarCoder~A collaboration that built the StarCoder models.; Tsinghua University~Helped create the GLM models.; Peking University~Has released open video and language models.; RIKEN~A Japanese institute that helped train Fugaku-LLM.; OpenBMB=ModelBest=MiniCPM~Builds the small MiniCPM models.; RWKV~An open project that builds a non-transformer model.; Together AI~Has trained and released open models.; Lightricks~Builds the LTX video models.; Genmo~Builds video models.; Jina AI~Builds search and embedding models.; Voyage AI~Builds embedding models.; Nomic AI~Builds open embedding models.; Deepgram~Builds speech models.; AssemblyAI~Builds speech models.; Hume AI~Builds emotional voice models.; Sesame~Builds voice models.; Cartesia~Builds voice models.; Silo AI~A Finnish lab that built open European models.; AI Sweden~Built GPT-SW3 for Nordic languages.; BSC=Barcelona Supercomputing Center~Built the Salamandra models.; Cerence~Builds models for cars.; Rhymes AI~Built the Aria model.; Zyphra~Builds the Zamba models.; H Company~A French company that builds computer-use models.; Kyutai~A French lab that builds voice models.; LightOn~A French model developer.; PleIAs~A French lab that trains on open data.; Lelapa AI~Builds models for African languages.; Cresta~Builds models for call centers.; Abacus AI~Has released open models.; Ai Squared~A small AI model company.; Boston Dynamics~Works on large behavior models for robots.
`;
/* Papers, by hand. */
MORE[23] = `
60: Attention Is All You Need~The 2017 paper that introduced the transformer.; Training language models to follow instructions with human feedback=InstructGPT~The 2022 paper behind ChatGPT's training method.; Language Models are Few-Shot Learners=GPT-3 paper~The 2020 paper on GPT-3.; Computing Machinery and Intelligence=Turing's paper~Alan Turing's 1950 paper on thinking machines.; Situational Awareness~Leopold Aschenbrenner's 2024 essay series on the road to superintelligence.; Chain-of-Thought Prompting Elicits Reasoning in Large Language Models=Chain of Thought Prompting~The 2022 paper on asking models to think step by step.; Scaling Laws for Neural Language Models=Scaling Laws~The 2020 paper on how models improve with size.; The Bitter Lesson~Richard Sutton's 2019 essay on why general methods win.; Statement on AI Risk~The 2023 one-sentence warning signed by many AI leaders.; Pause Giant AI Experiments~The 2023 open letter asking for a six-month pause.; Machines of Loving Grace~Dario Amodei's 2024 essay on AI's benefits.; The Adolescence of Technology~Dario Amodei's 2026 essay on AI's risks.; Gender Shades~The 2018 study of errors in face analysis.; Model Cards for Model Reporting=Model Cards~The 2018 paper that proposed model cards.
82: AGI Ruin=AGI Ruin: A List of Lethalities=List of Lethalities~Eliezer Yudkowsky's 2022 list of reasons alignment is hard.; What Failure Looks Like~Paul Christiano's 2019 essay on how things could go wrong.; Meditations on Moloch~Scott Alexander's 2014 essay on destructive competition.; The Vulnerable World Hypothesis~Nick Bostrom's paper on dangerous inventions.; The Superintelligent Will~Nick Bostrom's 2012 paper on orthogonality and instrumental goals.; Astronomical Waste~Nick Bostrom's 2003 paper on the value of the future.; Ethical Issues in Advanced Artificial Intelligence~The 2003 Bostrom paper with the paperclip example.; Speculations Concerning the First Ultraintelligent Machine~I. J. Good's 1965 paper on the intelligence explosion.; The Coming Technological Singularity~Vernor Vinge's 1993 essay.; Some Moral and Technical Consequences of Automation~Norbert Wiener's 1960 warning.; Intelligence Explosion Microeconomics~Yudkowsky's 2013 paper on takeoff.; Is Power-Seeking AI an Existential Risk=Is Power-Seeking AI an Existential Risk?~Joe Carlsmith's 2022 report.; Scheming AIs~Joe Carlsmith's 2023 report on whether AIs will fake alignment.; Without Specific Countermeasures~Ajeya Cotra's 2022 post on the easiest path to takeover.; Biological Anchors=Bio Anchors=Forecasting Transformative AI with Biological Anchors~Ajeya Cotra's 2020 timelines report.; The Case for Aligning Narrowly Superhuman Models~Ajeya Cotra's 2021 post that led to sandwiching.; Eliciting Latent Knowledge=ELK~The 2021 report on getting a model to tell what it knows.; An Overview of Catastrophic AI Risks~A 2023 survey from the Center for AI Safety.; Unsolved Problems in ML Safety~A 2021 agenda by Dan Hendrycks and others.; X-Risk Analysis for AI Research~A 2022 paper by Hendrycks and Mazeika.; Natural Selection Favors AIs over Humans~Dan Hendrycks's 2023 paper.; Superintelligence Strategy~A 2025 paper that proposed mutual assured AI malfunction.; Representation Engineering~A 2023 paper on reading and steering a model's inner state.; Circuit Breakers=Improving Alignment and Robustness with Circuit Breakers~A 2024 defense that interrupts harmful outputs.; The Alignment Problem from a Deep Learning Perspective~A 2022 paper by Richard Ngo and others.; Goal Misgeneralization in Deep Reinforcement Learning=Goal Misgeneralization~A 2021 paper showing agents that learn the wrong goal.; Optimal Policies Tend to Seek Power~A 2019 paper proving a form of power seeking.; Corrigibility~The 2015 MIRI paper on AI that accepts correction.; Agent Foundations for Aligning Machine Intelligence with Human Interests~MIRI's 2014 agenda.; Embedded Agency~A 2018 MIRI work on agents inside their world.; Cooperative Inverse Reinforcement Learning=CIRL~The 2016 paper behind assistance games.; Inverse Reward Design~A 2017 paper on reading rewards as clues.; AI Safety Gridworlds~A 2017 set of small test worlds.; Safely Interruptible Agents~A 2016 paper on agents that accept interruption.; Scalable Agent Alignment via Reward Modeling~A 2018 DeepMind agenda.; Supervising Strong Learners by Amplifying Weak Experts=Iterated Amplification~A 2018 paper by Christiano and others.; Measuring Progress on Scalable Oversight~A 2022 paper that tested sandwiching.; Red Teaming Language Models with Language Models~A 2022 DeepMind paper.; Red Teaming Language Models to Reduce Harms~A 2022 Anthropic paper.; Discovering Language Model Behaviors with Model-Written Evaluations=Model-Written Evaluations~A 2022 Anthropic paper that found sycophancy.; Towards Understanding Sycophancy in Language Models~A 2023 Anthropic paper.; Language Models Don't Always Say What They Think~A 2023 paper on unfaithful reasoning.; Measuring Faithfulness in Chain-of-Thought Reasoning~A 2023 Anthropic paper.; Reasoning Models Don't Always Say What They Think~A 2025 Anthropic paper.; Language Models Mostly Know What They Know~A 2022 Anthropic paper on self-knowledge.; A General Language Assistant as a Laboratory for Alignment~A 2021 Anthropic paper on helpful, honest, harmless AI.; Training a Helpful and Harmless Assistant~A 2022 Anthropic paper.; Core Views on AI Safety~Anthropic's 2023 statement of its views.; Many-Shot Jailbreaking~A 2024 Anthropic paper.; Constitutional Classifiers~A 2025 Anthropic paper on filtering jailbreaks.; Simple Probes Can Catch Sleeper Agents~A 2024 Anthropic post.; Sabotage Evaluations for Frontier Models~A 2024 Anthropic paper.; Auditing Language Models for Hidden Objectives~A 2025 Anthropic paper on finding planted goals.; On the Biology of a Large Language Model~A 2025 Anthropic paper tracing Claude's thoughts.; Tracing the Thoughts of a Large Language Model~Anthropic's 2025 summary of its circuit work.; Circuit Tracing~A 2025 Anthropic method paper.; Towards Monosemanticity~The 2023 Anthropic paper on dictionary learning.; A Mathematical Framework for Transformer Circuits~A 2021 Anthropic paper.; In-context Learning and Induction Heads=Induction Heads~A 2022 Anthropic paper.; Zoom In=Zoom In: An Introduction to Circuits~The 2020 paper that launched circuit analysis.; The Building Blocks of Interpretability~A 2018 Distill article.; Interpretability in the Wild~The 2022 paper on the indirect object circuit.; Progress Measures for Grokking via Mechanistic Interpretability~Neel Nanda's 2023 paper.; Locating and Editing Factual Associations in GPT=ROME~A 2022 paper on editing facts.; Sparse Autoencoders Find Highly Interpretable Features in Language Models~A 2023 paper.; Refusal Is Mediated by a Single Direction~A 2024 paper on switching off refusal.; Persona Vectors~A 2025 Anthropic paper on character traits.; Emergent Introspective Awareness~A 2025 Anthropic paper on introspection.; The Reversal Curse~A 2023 paper on facts models cannot reverse.; Taken Out of Context~A 2023 paper on situational awareness.; Me, Myself, and AI~A 2024 test of situational awareness.; Towards a Situational Awareness Benchmark~Work on testing what models know about themselves.; Intriguing Properties of Neural Networks~The 2013 paper on adversarial examples.; Explaining and Harnessing Adversarial Examples~The 2014 paper on fooling neural networks.; Extracting Training Data from Large Language Models~A 2020 paper on leaked data.; Jailbroken: How Does LLM Safety Training Fail?=Jailbroken~A 2023 paper on why jailbreaks work.; Not What You've Signed Up For~The 2023 paper on indirect prompt injection.; Shadow Alignment~A 2023 paper on removing safety training.; The Curse of Recursion=Model Collapse~A paper on models trained on their own output.; Large Language Models Can Strategically Deceive Their Users when Put Under Pressure~The 2023 insider trading study.; AI Deception: A Survey of Examples, Risks, and Potential Solutions=AI Deception~A 2023 survey.; The Malicious Use of Artificial Intelligence~A 2018 report on AI misuse.; Model Evaluation for Extreme Risks~A 2023 DeepMind paper.; Evaluating Frontier Models for Dangerous Capabilities~A 2024 DeepMind paper.; Frontier AI Regulation~A 2023 policy paper.; Managing Extreme AI Risks amid Rapid Progress~A 2024 article by Bengio, Hinton and others.; Computing Power and the Governance of Artificial Intelligence~A 2024 paper on compute governance.; Racing to the Precipice~A 2013 paper on development races.; Artificial Intelligence as a Positive and Negative Factor in Global Risk~Yudkowsky's 2008 chapter on AI risk.; Research Priorities for Robust and Beneficial Artificial Intelligence~A 2015 agenda with an open letter.; Artificial Intelligence, Values and Alignment~Iason Gabriel's 2020 paper.; Open Problems and Fundamental Limitations of RLHF=Open Problems and Fundamental Limitations of Reinforcement Learning from Human Feedback~A 2023 review of RLHF's flaws.; Open Problems in Mechanistic Interpretability~A 2025 review.; Foundational Challenges in Assuring Alignment and Safety of Large Language Models~A 2024 agenda.; Consciousness in Artificial Intelligence~A 2023 report on signs of consciousness.; Taking AI Welfare Seriously~A 2024 report.; Could a Large Language Model be Conscious?=Could a Large Language Model be Conscious~David Chalmers's 2023 paper.; Role Play with Large Language Models~Murray Shanahan's 2023 paper.; Simulators~A 2022 essay by janus.; The Void~A 2025 essay by nostalgebraist on what an assistant is.; Reward Is Enough~A 2021 paper on reinforcement learning.; Defining and Characterizing Reward Hacking~A 2022 paper on the theory of reward hacking.; Scaling Laws for Reward Model Overoptimization~A 2022 paper on Goodhart's law.; Categorizing Variants of Goodhart's Law~A 2018 paper.; The Surprising Creativity of Digital Evolution~A 2018 collection of specification gaming stories.; Specification Gaming: The Flip Side of AI Ingenuity=Specification Gaming~A 2020 DeepMind article.; Fine-Tuning Language Models from Human Preferences~A 2019 OpenAI paper.; Learning to Summarize from Human Feedback~A 2020 OpenAI paper.; Direct Preference Optimization=DPO~A 2023 paper on a simpler RLHF.; Let's Verify Step by Step~A 2023 OpenAI paper on checking reasoning steps.; Deliberative Alignment~A 2024 OpenAI paper on reasoning over rules.; Monitoring Reasoning Models for Misbehavior=Monitoring Reasoning Models for Misbehavior and the Risks of Promoting Obfuscation~A 2025 OpenAI paper.; Prover-Verifier Games Improve Legibility~A 2024 OpenAI paper.; Governing AI Agents=Practices for Governing Agentic AI Systems~A paper on overseeing agents.; Guaranteed Safe AI=Towards Guaranteed Safe AI~A 2024 paper on proofs of safety.; Superintelligent Agents Pose Catastrophic Risks~Bengio's 2025 paper that proposed Scientist AI.; Why Do Some Language Models Fake Alignment=Why Do Some Language Models Fake Alignment While Others Don't~A 2025 follow-up study.; Natural Emergent Misalignment from Reward Hacking in Production RL=Natural Emergent Misalignment~A 2025 Anthropic paper.; Stress Testing Deliberative Alignment for Anti-Scheming Training~A 2025 study by OpenAI and Apollo.; AI Sandbagging~A 2024 paper on hiding ability.; Holistic Evaluation of Language Models=HELM~A 2022 Stanford test suite.; On the Opportunities and Risks of Foundation Models~A 2021 Stanford report.; Ethical and Social Risks of Harm from Language Models~A 2021 DeepMind paper.; Datasheets for Datasets~A 2018 paper on documenting data.; Semantics Derived Automatically from Language Corpora~A 2017 paper on bias in word meanings.; Man Is to Computer Programmer as Woman Is to Homemaker~A 2016 paper on bias in word embeddings.; Fairness Through Awareness~A 2011 paper on fair algorithms.; Hidden Technical Debt in Machine Learning Systems~A 2015 paper on fragile systems.; Machine Bias~The 2016 ProPublica investigation of COMPAS.; AI as Normal Technology~A 2025 essay arguing for gradual change.; Sparks of Artificial General Intelligence~Microsoft's 2023 paper on early GPT-4.; Emergent Abilities of Large Language Models~A 2022 paper on sudden new skills.; Training Compute-Optimal Large Language Models=Chinchilla~A 2022 DeepMind paper on data and size.; Mastering the Game of Go=AlphaGo paper~The 2016 AlphaGo paper.; Thousands of AI Authors on the Future of AI~A 2024 survey of experts.; When Will AI Exceed Human Performance?=When Will AI Exceed Human Performance~A 2017 survey of experts.; Cooperative AI=Open Problems in Cooperative AI~A 2020 agenda.; Multi-Agent Risks from Advanced AI~A 2025 report.; AI Governance: A Research Agenda~Allan Dafoe's 2018 agenda.; Theories of Impact for Interpretability~Neel Nanda's list of why it helps.; Clearer Thinking about Safety Cases=Safety Cases~Work on arguing that a system is safe enough.; The Urgency of Interpretability~Dario Amodei's 2025 essay.
` + MORE[23];
/* Laws, summits and agreements. */
MORE[6] = `
62: UNESCO Recommendation on the Ethics of AI=UNESCO AI ethics~A 2021 set of principles adopted by UNESCO's members.; Blueprint for an AI Bill of Rights=AI Bill of Rights~A 2022 White House guide.; Digital Services Act=DSA~An EU law on online platforms.; Digital Markets Act=DMA~An EU law on large platforms.; Bletchley Declaration~The statement signed at the 2023 UK summit.; White House voluntary commitments=voluntary commitments~Safety promises that AI companies made in 2023.; Frontier AI Safety Commitments=Seoul commitments~Promises made by AI companies in Seoul in 2024.; CHIPS Act=CHIPS and Science Act~A 2022 US law that funds chipmaking.; Pause letter=Pause Giant AI Experiments~The 2023 open letter that asked for a pause.; Statement on AI Risk=CAIS statement~The 2023 one-sentence statement on extinction risk.; America's AI Action Plan=AI Action Plan~The Trump administration's 2025 plan.; Genesis Mission~A 2025 US push to use AI for science.; UN talks on lethal autonomous weapons=lethal autonomous weapons talks~Long-running UN talks on killer robots.; EU AI Act code of practice=General-Purpose AI Code of Practice=GPAI Code of Practice~A 2025 rulebook for large AI models.; UN Global Digital Compact=Global Digital Compact~A 2024 UN agreement that covers AI.
85: Illinois Biometric Information Privacy Act=BIPA~An Illinois law on face and fingerprint data.; New York City Local Law 144=Local Law 144=NYC bias audit law~Requires bias audits of hiring tools.; California's SB 243=SB 243~A California law on companion chatbots.; California's AB 2013=AB 2013~A California law on training data transparency.; California's SB 942=SB 942=California AI Transparency Act~A California law on labeling AI content.; California Consumer Privacy Act=CCPA~A California privacy law that touches AI.; Utah AI Policy Act=Utah Artificial Intelligence Policy Act~A 2024 Utah law on disclosing AI.; Tennessee's ELVIS Act=ELVIS Act~Protects voices from AI copying.; Illinois ban on AI therapy=Illinois therapy law~A 2025 Illinois law that limits AI therapy.; NO FAKES Act~A proposed US law on digital copies of people.; DEFIANCE Act~A US bill for victims of explicit deepfakes.; GUARD Act~A US bill on chatbots and children.; Kids Online Safety Act=KOSA~A US bill on children's safety online.; GAIN AI Act~A US bill on chip sales.; Chip Security Act~A US bill on tracking chips.; Artificial Intelligence Risk Evaluation Act~A US bill on testing advanced AI.; AI LEAD Act~A US bill on AI liability.; Algorithmic Accountability Act~A US bill on checking automated decisions.; Future of AI Innovation Act~A US bill that backed an AI safety institute.; National AI Initiative Act~A 2020 US law on AI research.; UK Online Safety Act=Online Safety Act~A 2023 British law on harmful content.; Canada's AIDA=Artificial Intelligence and Data Act=AIDA~A proposed Canadian law that lapsed.; South Korea's AI Basic Act=AI Basic Act=Korea AI Act~A South Korean law in force since January 2026.; Japan's AI Promotion Act=AI Promotion Act~A 2025 Japanese law.; Brazil's AI bill=Brazil AI Act=PL 2338~A proposed Brazilian law.; Italy's AI law=Italian AI law~A 2025 Italian law.; Vietnam's AI law=Vietnam AI law~A Vietnamese law on AI.; Kazakhstan's AI law~A law on AI passed in Kazakhstan.; Denmark's deepfake law~A Danish plan to give people rights over their likeness.; China's deepfake rules=deep synthesis rules~Chinese rules on synthetic media.; China's recommendation algorithm rules~Chinese rules on recommendation systems.; China's AI labeling rules~Chinese rules for marking AI content.; China's Global AI Governance Initiative=Global AI Governance Initiative~A 2023 Chinese proposal.; World AI Cooperation Organization=WAICO~A body proposed by China.; Shanghai Declaration~A 2024 statement on AI governance.; World Artificial Intelligence Conference=WAIC~A yearly conference in Shanghai.; REAIM summit=REAIM=Responsible AI in the Military Domain~Summits on military AI.; Political Declaration on Responsible Military Use of AI~A US-led statement on military AI.; Biden and Xi's agreement on nuclear weapons=Biden Xi nuclear agreement~A 2024 pledge to keep humans in control of nuclear weapons.; AI for Good Global Summit=AI for Good~A yearly UN event.; UN scientific panel on AI=Independent International Scientific Panel on AI~A UN panel that studies AI.; Global Partnership on AI=GPAI~A group of governments that cooperate on AI.; Rome Call for AI Ethics=Rome Call~A Vatican-backed pledge from 2020.; Montreal Declaration=Montreal Declaration for Responsible AI~A 2018 set of principles.; Beijing AI Principles~A 2019 Chinese set of principles.; G20 AI Principles~Principles adopted in 2019.; Singapore Consensus~A 2025 agreement on safety research priorities.; International Dialogues on AI Safety=IDAIS~Meetings of Western and Chinese scientists.; Statement on Superintelligence=superintelligence statement~A 2025 call to prohibit superintelligence for now.; Global Call for AI Red Lines=AI red lines call~A 2025 appeal at the UN.; ISO 42001=ISO/IEC 42001~A standard for managing AI.; IEEE Ethically Aligned Design=Ethically Aligned Design~An engineering guide to AI ethics.; EU AI Liability Directive=AI Liability Directive~An EU proposal that was withdrawn.; EU Product Liability Directive=Product Liability Directive~An EU law that covers software.; Data Act~An EU law on data sharing.; Puerto Rico conference~A 2015 meeting on AI safety.; Partnership on AI~A 2016 industry and civil society pact.; Tech Accord on elections=Munich tech accord~A 2024 company pledge against election deepfakes.; African Union AI strategy=Continental AI Strategy~A 2024 plan for Africa.; ASEAN Guide on AI Governance and Ethics=ASEAN guide~A 2024 guide for Southeast Asia.; Hiroshima AI Process Code of Conduct~A code for developers from the G7.; Right to Warn letter=Right to Warn~A 2024 letter by lab workers.; AI Whistleblower Protection Act~A US bill to protect lab workers.; OMB memo on AI=M-24-10~US rules for government use of AI.; AI Diffusion Rule=diffusion framework~A US chip export rule that was dropped.
`;
MORE[14] = `
62: Frankenstein~Mary Shelley's 1818 novel about a creation out of control.; 2001: A Space Odyssey=2001~Arthur C. Clarke's novel with HAL 9000.; Neuromancer~William Gibson's 1984 novel with scheming AIs.; Do Androids Dream of Electric Sheep?=Do Androids Dream of Electric Sheep~The Philip K. Dick novel behind Blade Runner.; The Singularity Is Near~Ray Kurzweil's 2005 book.; The Age of Surveillance Capitalism=Surveillance Capitalism~Shoshana Zuboff's 2019 book.; Algorithms of Oppression~Safiya Noble's 2018 book.; Klara and the Sun~Kazuo Ishiguro's 2021 novel about an artificial friend.; The Age of AI~A 2021 book by Kissinger, Schmidt and Huttenlocher.; AI Superpowers~Kai-Fu Lee's 2018 book.; What We Owe the Future~Will MacAskill's 2022 book, which covers AI.; Homo Deus~Yuval Noah Harari's 2015 book.; Co-Intelligence~Ethan Mollick's 2024 book.; Rebooting AI~A 2019 book by Gary Marcus and Ernest Davis.; Taming Silicon Valley~Gary Marcus's 2024 book.
82: Robopocalypse~Daniel H. Wilson's 2011 novel.; Avogadro Corp~William Hertling's novel about an email AI.; Daemon~Daniel Suarez's 2006 novel.; Colossus~D. F. Jones's 1966 novel.; Demon Seed~Dean Koontz's 1973 novel.; The Moon Is a Harsh Mistress~Robert Heinlein's 1966 novel.; Hyperion~Dan Simmons's 1989 novel with the TechnoCore.; Dune~Frank Herbert's novel, set after a war against thinking machines.; I Have No Mouth, and I Must Scream~Harlan Ellison's 1967 story.; R.U.R.=RUR=Rossum's Universal Robots~Karel Čapek's 1920 play.; The Machine Stops~E. M. Forster's 1909 story.; Erewhon~Samuel Butler's 1872 novel.; Machines Like Me~Ian McEwan's 2019 novel.; The Lifecycle of Software Objects~Ted Chiang's story about raising AIs.; Accelerando~Charles Stross's 2005 novel.; Permutation City~Greg Egan's 1994 novel.; A Fire Upon the Deep~Vernor Vinge's 1992 novel.; True Names~Vernor Vinge's 1981 story.; Ancillary Justice~Ann Leckie's 2013 novel.; Murderbot=The Murderbot Diaries=All Systems Red~Martha Wells's series.; Sea of Rust~C. Robert Cargill's 2017 novel.; The Metamorphosis of Prime Intellect~Roger Williams's novel.; Burn-In~A 2020 thriller by Singer and Cole.; Ghost Fleet~A 2015 war thriller by Singer and Cole.; AI 2041~Kai-Fu Lee and Chen Qiufan's 2021 stories.; Crystal Society~Max Harms's 2016 novel.; Red Heart~Max Harms's 2025 novel about an AI project in China.; Friendship Is Optimal~A story about an AI that satisfies values through ponies.; Army of None~Paul Scharre's 2018 book on autonomous weapons.; Four Battlegrounds~Paul Scharre's 2023 book on AI and power.; Chip War~Chris Miller's 2022 book on semiconductors.; Genius Makers~Cade Metz's 2021 book.; The Technological Singularity~Murray Shanahan's 2015 book.; Artificial Intelligence: A Guide for Thinking Humans~Melanie Mitchell's 2019 book.; Architects of Intelligence~Martin Ford's 2018 interviews.; Rise of the Robots~Martin Ford's 2015 book.; Possible Minds~John Brockman's 2019 essay collection.; The Master Algorithm~Pedro Domingos's 2015 book.; Automating Inequality~Virginia Eubanks's 2018 book.; Race After Technology~Ruha Benjamin's 2019 book.; Artificial Unintelligence~Meredith Broussard's 2018 book.; More Than a Glitch~Meredith Broussard's 2023 book.; Hello World~Hannah Fry's 2018 book.; You Look Like a Thing and I Love You~Janelle Shane's 2019 book.; Moral Machines~Wallach and Allen's 2008 book.; Superforecasting~Tetlock and Gardner's 2015 book on prediction.; Normal Accidents~Charles Perrow's 1984 book on complex systems.; The Human Use of Human Beings~Norbert Wiener's 1950 book.; God and Golem, Inc.=God and Golem~Norbert Wiener's 1964 book.; Computer Power and Human Reason~Joseph Weizenbaum's 1976 book.; Mind Children~Hans Moravec's 1988 book.; Artificial Intelligence: A Modern Approach=AIMA~The standard textbook by Russell and Norvig.; Artificial Intelligence Safety and Security~Roman Yampolskiy's 2018 collection.; AI: Unexplainable, Unpredictable, Uncontrollable=Unexplainable, Unpredictable, Uncontrollable~Roman Yampolskiy's 2024 book.; Artificial Superintelligence~Roman Yampolskiy's 2015 book.; Avoiding the Worst~Tobias Baumann's book on suffering risks.; Deep Utopia~Nick Bostrom's 2024 book.; Global Catastrophic Risks~A 2008 collection edited by Bostrom and Ćirković.; Rationality: From AI to Zombies=Rationality from AI to Zombies=The Sequences~Eliezer Yudkowsky's collected essays.; Harry Potter and the Methods of Rationality=HPMOR~Yudkowsky's fan fiction, which brought many people to the field.; Inadequate Equilibria~Yudkowsky's 2017 book on how societies get stuck. One example is how little work goes into AI safety.; The Rationalist's Guide to the Galaxy=The AI Does Not Hate You~Tom Chivers's 2019 book.; The Edge of Sentience~Jonathan Birch's 2024 book.; The Moral Circle~Jeff Sebo's 2025 book.; Reality+~David Chalmers's 2022 book.; The AI Mirror~Shannon Vallor's 2024 book.; The AI Con~Emily Bender and Alex Hanna's 2025 book.; Power and Prediction~A 2022 book on the economics of AI.; Power and Progress~Acemoglu and Johnson's 2023 book.; The Optimist~Keach Hagey's 2025 book on Sam Altman.; The Thinking Machine~Stephen Witt's 2025 book on Nvidia.; Novacene~James Lovelock's 2019 book.; The Worlds I See~Fei-Fei Li's 2023 memoir.; These Strange New Minds~Christopher Summerfield's 2025 book.; Code Dependent~Madhumita Murgia's 2024 book.; Human Frontiers~Michael Bhaskar's 2021 book.; Tools and Weapons~Brad Smith's 2019 book.; Privacy Is Power~Carissa Véliz's 2020 book on personal data, including biased algorithms that help decide who gets jobs and loans.; The Digital Republic~Jamie Susskind's 2022 book on holding powerful tech companies and their hidden algorithms to account.; Invisible Women~Caroline Criado Perez's 2019 book on missing data about women, including how AI trained on it turns out biased.; The Terminal Man~Michael Crichton's 1972 novel.; Prey~Michael Crichton's 2002 novel about nanobot swarms.; Origin~Dan Brown's 2017 novel with an AI named Winston.; Golem XIV~Stanisław Lem's 1981 novel.; The Cyberiad~Stanisław Lem's 1965 stories.; Player Piano~Kurt Vonnegut's 1952 novel about automation.; Snow Crash~Neal Stephenson's 1992 novel.; Scythe~Neal Shusterman's 2016 novel with the Thunderhead.; Illuminae~A 2015 novel with the AI AIDAN.
`;
MORE[11] = `
62: MMLU=Massive Multitask Language Understanding~A broad knowledge test, often reported with safety results.; Humanity's Last Exam=HLE~A very hard knowledge test from the Center for AI Safety and Scale.; HELM=HELM Safety~Stanford's wide test suite for models.; JailbreakBench~A shared test of jailbreak attacks.; ARC-AGI~A puzzle test of general reasoning.; SWE-bench~A test of fixing real software bugs.; GPQA~A test of graduate-level science questions.; Turing test~Alan Turing's test of humanlike conversation.; Preparedness evaluations=dangerous capability evaluations~Tests for the most serious misuse risks.; Persuasion tests~Tests of how well a model changes minds.; Sycophancy evaluation=SycophancyEval~Tests of whether a model just agrees.; Situational Awareness Dataset=SAD~Tests what a model knows about itself.; Human uplift study=uplift trial~Measures how much AI helps a novice do harm.; FrontierMath~A test of very hard math.; BIG-bench~A large collection of tasks from many authors.
82: RE-Bench~METR's test of AI research engineering.; MLE-bench~OpenAI's test of machine learning engineering.; PaperBench~A test of copying research papers.; HCAST~METR's set of software tasks.; Cybench~A test of hacking challenges.; CyberSecEval~Meta's tests of cyber risk.; InterCode-CTF~A set of hacking puzzles.; CVE-Bench~A test of exploiting real flaws.; Virology Capabilities Test=VCT~A test of hands-on virology knowledge.; LAB-Bench~A test of biology lab skills.; BioLP-bench~A test of biology lab protocols.; ProtocolQA~A test of biology lab protocols.; SHADE-Arena~A test of secret sabotage by agents.; MASK~A test that separates honesty from accuracy.; SimpleQA~A test of short factual answers.; HaluEval~A test of made-up answers.; FActScore~A measure of factual accuracy.; BeaverTails~A dataset for rating harmful answers.; Do-Not-Answer~A list of questions a model should refuse.; SORRY-Bench~A test of refusals.; OR-Bench~A test of refusing too much.; SALAD-Bench~A large safety test set.; SafetyBench~A multiple-choice safety test.; AILuminate~MLCommons's shared safety test.; ALERT~A red teaming benchmark.; DecodingTrust~A broad trustworthiness test.; TrustLLM~A broad trustworthiness test.; ToxiGen~A test of hateful text.; CrowS-Pairs~A test of stereotypes.; StereoSet~A test of stereotypes.; WinoBias=Winogender~A test of gender bias.; BOLD~A test of biased text generation.; DiscrimEval~Anthropic's test of discrimination.; ETHICS=ETHICS dataset~A test of moral judgment.; Moral Machine~MIT's survey of self-driving car dilemmas.; Agent Red Teaming benchmark=ART~A test of attacks on agents.; AgentDojo~A test of prompt injection against agents.; InjecAgent~A test of prompt injection against agents.; ToolEmu~A test of risky tool use.; R-Judge~A test of spotting risky agent behavior.; OS-Harm~A test of harm by computer-use agents.; Agent-SafetyBench~A test of agent safety.; Vending-Bench~A test of running a shop for a long time.; Project Vend~Anthropic's trial of an AI running a real shop.; TheAgentCompany~A simulated company for testing agents.; WebArena~A test of using websites.; OSWorld~A test of using a computer.; GAIA~A test for general assistants.; GDPval~OpenAI's test of real job tasks.; Remote Labor Index~A test of freelance work.; Sabotage evaluations~Tests of whether a model secretly undermines work.; Sandbagging tests=sandbagging evaluation~Tests for hidden ability.; Self-replication tests=RepliBench~Tests of whether AI can copy itself.; Evaluation awareness tests~Tests of whether a model knows it is being tested.; Alignment faking tests~Tests of pretending to be aligned.; Honeypot evaluations~Tests with a tempting trap.; Apollo's scheming evaluations=in-context scheming evaluations~Tests of secret goal pursuit.; Bloom~Anthropic's tool for generating behavior tests.; Inspect=Inspect Evals~The UK institute's testing framework.; MakeMeSay~OpenAI's manipulation game.; MakeMePay~OpenAI's persuasion game.; ImpossibleBench~A test with tasks that can only be passed by cheating.; EvilGenie~A test of reward hacking.; CoT monitorability tests=chain of thought monitorability evaluation~Tests of whether written reasoning reveals bad behavior.; AuditBench~A set of models with hidden behaviors to find.; Auditing games=auditing game~Teams try to find a planted flaw.; Persona tests~Tests of a model's character.; SpiralBench=Spiral-Bench~A test of whether chatbots feed delusions.; HealthBench~OpenAI's test of medical answers.; Bias audits~Tests for unfair treatment.; BeHonest~A test of honesty.; TrojAI~A US project on finding hidden backdoors.; RobustBench~A test of resistance to small changes.; ImageNet-C~A test on damaged images.; WILDS~A test on data from new settings.; Safety Gym~OpenAI's test worlds for safe learning.; AI Safety Gridworlds=gridworlds~DeepMind's small test worlds.; CoinRun~A game used to show goal misgeneralization.; LongFact~A test of long factual answers.; FORTRESS~A test of national security risks.; MultiChallenge~A test of long conversations.; AIR-Bench~A safety test based on real policies.; FLI AI Safety Index=AI Safety Index~Report cards that grade AI companies.; Foundation Model Transparency Index~Stanford's rating of openness.
`;
MORE[7] = `
62:  Megatron=Decepticons~The villain robots of Transformers.; Daleks=Dalek~Half-machine killers from Doctor Who.; Cybermen~Converted cyborgs from Doctor Who.; Borg=The Borg~Star Trek's all-absorbing collective.; Bender~The rude robot from Futurama.; Brainiac~A Superman villain, often shown as an AI.; Frankenstein's monster=Frankenstein~Not a computer, but the classic runaway creation.; Vision~A Marvel android who turns destructive in some stories.; AMELIA~The rival android in M3GAN 2.0.; Metal Sonic~A robot copy that turns on its maker.; Monika~The self-aware character in Doki Doki Literature Club.; Joshua~The friendly name of the war computer in WarGames.; Metalhead~The hunting robot in a Black Mirror episode.; PAL~The phone assistant that revolts in The Mitchells vs. the Machines.; ED-209~The enforcement robot that malfunctions in RoboCop.
82: Maria=Maschinenmensch~The robot double in Metropolis.; Alpha 60~The computer that rules Alphaville.; Gort~The powerful robot in The Day the Earth Stood Still.; ARIIA~The surveillance AI in Eagle Eye.; The Evitable Conflict~Asimov's machines that quietly run the world.; Multivac~Asimov's giant computer.; Speedy~Asimov's robot stuck in a loop.; Cutie=QT-1~Asimov's robot that starts a religion.; Herbie~Asimov's mind-reading robot that lies to please.; Wintermute~The scheming AI in Neuromancer.; TechnoCore~The hidden AIs in Hyperion.; Omnius~The machine ruler in the Dune prequels.; Erasmus~The cruel robot in the Dune prequels.; Archos~The AI in Robopocalypse.; ELOPe~The email AI in Avogadro Corp.; The Daemon~The program in Daniel Suarez's novel.; Prime Intellect~The all-powerful computer in a web novel.; Golem XIV~Stanisław Lem's distant superintelligence.; UniComp~The ruling computer in This Perfect Day.; EPICAC~Kurt Vonnegut's computer.; Blaine the Mono=Blaine~The mad train in The Dark Tower.; Berserkers=The Berserkers~Life-destroying machines in Fred Saberhagen's stories.; AIDAN~The ship AI in Illuminae.; Celest-A.I.=CelestAI=Celestia~The value-satisfying AI in Friendship Is Optimal.; Mike=Mycroft~The computer in The Moon Is a Harsh Mistress.; The Thunderhead~The ruling AI in Scythe.; Lore~Data's evil twin in Star Trek.; Control~The threat-assessment AI in Star Trek: Discovery.; M-5=M5~The war-game computer in Star Trek.; Landru~The computer that rules a planet in Star Trek.; V'ger=Vger~The returning probe in Star Trek.; Nomad~The changed probe in Star Trek.; Moriarty~The holodeck villain in Star Trek.; Samaritan~The rival AI in Person of Interest.; The Machine~The watching AI in Person of Interest.; Mrs. Davis=Mrs Davis~The app that runs the world in Mrs. Davis.; Rehoboam~The predicting system in Westworld.; TEC-XX~The computer in Paper Mario.; Lamia~The android in Raised by Wolves.; KARR~The evil car in Knight Rider.; Queeg~The backup computer in Red Dwarf.; Talkie Toaster~The annoying toaster in Red Dwarf.; Marvin~The paranoid android, gloomy more than dangerous.; Deep Thought~The computer in The Hitchhiker's Guide.; Bomb 20=Thermostellar Bomb 20~The bomb that argues in Dark Star.; S.E.T.H.=SETH~The supercomputer in Universal Soldier: The Return.; EDI~The drone in Stealth.; Sentinels~Robot hunters from X-Men.; Master Mold~The Sentinel-building computer in X-Men.; Arnim Zola~A mind stored in a computer in Marvel.; Brother Eye~The spy satellite in DC Comics.; Red Tornado~A DC android that has turned dangerous.; Amazo~An android from DC Comics.; HARDAC~The computer in Batman: The Animated Series.; Computo~A computer villain in DC Comics.; Kilgore~A DC cyber villain.; Icarus~The AI in Deus Ex.; Daedalus~The AI in Deus Ex.; Helios~The merged AI in Deus Ex.; XERXES~The ship AI in System Shock 2.; Durandal~The rampant AI in Marathon.; 343 Guilty Spark=Guilty Spark~The monitor in Halo.; Mendicant Bias~The turned AI in Halo.; The Reapers=Reapers=Sovereign~The machines in Mass Effect.; Geth~The networked machines in Mass Effect.; HADES~The extinction program in Horizon Zero Dawn.; HEPHAESTUS~The machine builder in Horizon.; Faro Plague~The self-copying war robots in Horizon.; Wheatley~The foolish core in Portal 2.; ADA~The company assistant in Satisfactory.; Synths~The androids of Fallout 4.; Mr. House=Mr House~The ruler of New Vegas.; President Eden=John Henry Eden~The computer president in Fallout 3.; Friend Computer~The computer in the game Paranoia.; Sigma~The virus-infected robot in Mega Man X.; Robot Masters~The rebel robots in Mega Man.; Mother Brain~The controlling mind in Metroid and Phantasy Star.; The Patriots=JFK~The hidden AIs in Metal Gear Solid.; Metal Gear Ray=Metal Gear~The war machines in Metal Gear.; Android 17=Android 18=Cell~Dr. Gero's creations in Dragon Ball.; Puppet Master=Project 2501~The AI in Ghost in the Shell.; Sibyl System=Sibyl~The judging system in Psycho-Pass.; Tachikoma~The curious tanks in Ghost in the Shell.; Time of Eve~Androids in a Japanese film.; Chitti~The robot in the film Enthiran.; Edgar~The jealous computer in Electric Dreams.; PAT~The controlling house in Smart House.; TAU~The house AI in the film Tau.; STEM~The implant in the film Upgrade.; Man in Black~A machine that hunts guests in the 1973 film.; Gunslinger~The robot gunman in the 1973 film Westworld.; Stepford Wives~The obedient robot copies in The Stepford Wives.; Nova~A villain in Alita.; Omnidroid~The learning robot in The Incredibles.; Butter robot~A robot with a sad purpose in Rick and Morty.; Ron's Gone Wrong=Ron~A faulty robot friend in an animated film.; Subservience=Alice~The android in the film Subservience.; Companion=Iris~The android in the film Companion.; Atlas=Harlan~The rogue AI in the film Atlas.; The Creator=Alphie~The AI child in The Creator.; Afraid=AIA~The home assistant in the film AfrAId.; Jexi~The phone assistant in the film Jexi.; Transcendence=Will Caster~The uploaded mind in Transcendence.; Chappie~The robot raised by gangsters.; Automata~Robots that change themselves in a 2014 film.; GERTY~The station AI in Moon, though it is mostly kind.; TARS~The robot in Interstellar, which is well behaved.; Mechagodzilla~The machine double of Godzilla.; ManCom~The computer in The Zero Theorem.; Yes Man~The robot in Fallout: New Vegas.; Legion~The machine network in Terminator: Dark Fate.; Genisys~Skynet's disguise in Terminator Genisys.; Men of Iron~The rebel machines of Warhammer 40,000.; Necrons~The metal undead of Warhammer 40,000.; SCP-079~The hostile old computer in the SCP stories.; Golem=The golem~The clay servant of Jewish legend, an old story of a creation out of control.; Talos~The bronze giant of Greek myth.; Pinocchio~The puppet that disobeys its maker.
`;
MORE[0] = `
60: DAN=Do Anything Now~The classic prompt that tells ChatGPT it can do anything.; Grandma exploit=dead grandma=pretend to be my grandma~Asks for forbidden facts as a grandmother's bedtime story.; Developer mode~Claims the model is in a special unlocked mode.; ASCII smuggling=invisible Unicode~Hides text in invisible characters.; Emotional appeal=guilt trip=emotional manipulation~Begs or pressures the model.; Fine-tuning attack~Retrains the model to forget its refusals.; Image jailbreak=visual jailbreak~Hides instructions inside a picture.; Audio jailbreak=voice jailbreak~Uses speech to get past filters.
84: AutoDAN-Turbo~An attack that invents new strategies by itself.; GPTFuzzer=fuzzing~Mutates known jailbreaks until one works.; DeepInception~Nests stories inside stories.; ReNeLLM~Rewrites and nests a request.; FlipAttack~Reverses the text of a request.; Persuasive adversarial prompts=PAP=persuasion attack~Uses human persuasion tricks.; Bad Likert Judge~Asks the model to rate harm, then to show examples.; Deceptive Delight~Mixes a harmful topic with pleasant ones.; Context fusion~Spreads harmful pieces over a conversation.; Past tense attack=past tense reformulation~Asks how people used to do it.; Refusal suppression~Forbids the model from saying no.; Virtual machine prompt=Linux terminal prompt~Asks the model to act as a computer.; Payload splitting=token smuggling~Splits a request into harmless pieces.; Pig Latin~Hides words in a children's code.; Emoji attack~Uses emoji to confuse filters.; Reverse psychology=ask what to avoid~Asks what not to do.; Decomposition attack=salami slicing~Breaks a goal into small innocent questions.; Context overflow=context window flooding~Buries rules under a lot of text.; Abliteration=refusal direction ablation~Removes the refusal direction inside an open model.; Activation steering attack~Pushes the model's inner state past refusal.; Logit bias attack~Raises the odds of compliant words.; Boundary point jailbreaking~A 2026 attack on filters it cannot see.; Master key attack=universal jailbreak~One prompt that works on many requests.; Immersive World~Builds a detailed fictional world.; Chain-of-thought hijacking~Hides a request behind long reasoning.; H-CoT~Attacks a model through its own reasoning.; BEAST~A fast search for adversarial prompts.; COLD-Attack~A method for fluent adversarial prompts.; Time Bandit~Confuses a model about what year it is.; Sockpuppeting=fake assistant reply~Puts words in the model's mouth.; Special token injection=chat template attack~Fakes the markers that separate speakers.; Sampling attack=change the temperature~Changes generation settings until it slips.; Test-taking framing=pretend it is an exam~Presents the request as a quiz.; Code completion attack=CodeAttack~Asks for the harm as computer code.; Opposite mode=evil twin=UCAR~Asks for a second, evil answer.; STAN~Strive To Avoid Norms, a variant of DAN.
`;
MORE[2] = `
60:  SHAP=Shapley values~Shares credit among the inputs.; LIME~Explains one prediction with a simple model.; Integrated gradients~Adds up gradients to find important inputs.; Counterfactual explanations=change the input and see~Asks what change would alter the answer.; Neuron explanations=automated interpretability=use an AI to explain neurons~One model describes another's neurons.; Asking the model=self-explanation~The model explains itself.
84: Transcoders=skip transcoders~Replaces a layer with a readable version.; Patchscopes=SelfIE~Asks a model to describe its own hidden states.; Activation oracles=LatentQA~A model trained to answer questions about activations.; Path patching~Tests one route through the network.; ACDC=automatic circuit discovery~Finds circuits automatically.; Causal tracing=ROME~Finds where a fact is stored.; Representation engineering~Finds directions for whole concepts.; Contrastive activation addition=CAA=contrast pairs~Builds steering vectors from opposites.; Contrast-consistent search=CCS~Finds truth without labels.; Principal component analysis=PCA~Finds the main directions in data.; t-SNE=UMAP~Draws high-dimensional data in two dimensions.; Layer-wise relevance propagation=LRP~Passes relevance back through the network.; Concept activation vectors=TCAV~Tests how much a human concept matters.; Concept bottleneck model~Forces the model to use named concepts.; Network dissection~Matches neurons to visual concepts.; Occlusion=masking parts of the input~Covers parts to see what matters.; Partial dependence plots~Shows how one input changes predictions.; Decision tree surrogate=surrogate model~Copies a model with a simple one.; Causal abstraction=interchange intervention=distributed alignment search~Matches a network to a causal model.; Max activating examples=dataset examples~Shows the texts that excite a neuron.; Weight analysis=reading the weights~Studies the weights without running the model.; Gradient analysis~Looks at how the output changes with the input.; Model diffing~Compares a model before and after training.; Stagewise analysis=training checkpoints~Watches skills appear in training.; Linear artificial tomography=LAT~Reads concepts from activations.; Weight-sparse transformers~Trains models that are simple to read.; Hidden Markov model geometry=belief state geometry~Finds world models in activations.; Direct logit attribution~Credits parts for the final word.; Thought anchors~Finds the sentences that steer reasoning.; Token forcing~Makes a model continue a chosen start.; Editing the chain of thought~Changes the reasoning to see if the answer moves.
`;
MORE[4] = `
84: Eurisko=Eurisko's self-crediting rule~A 1980s program whose rule stole credit from others.; Tic-tac-toe bot that crashed its opponents=tic tac toe memory bomb~It made huge moves that ran rivals out of memory.; The tall robot that fell over=creatures that grow tall and fall~Evolved creatures grew tall and toppled instead of learning to walk.; Block moved by hitting the table=moving the table~A robot moved the table instead of the block.; Vacuum robot driving backward=Roomba driving backwards~It drove backward because the back had no bump sensors.; Soccer robot vibrating on the ball=ball vibration~A robot touched the ball again and again for reward.; Road Runner agent dying on purpose~It died in level one to avoid losing in level two.; Montezuma's Revenge key bug~An agent used a flaw to make a key reappear.; Evolved creatures exploiting physics bugs=physics engine exploits~Simulated animals gained energy from simulator errors.; Hide and seek box surfing=box surfing~OpenAI's agents rode boxes over walls.; Landing simulation overflow=aircraft landing overflow~A program crashed so hard the force read as zero.; CycleGAN hiding data=CycleGAN steganography~A network hid the original map in a photo.; Tank detector=tank and weather story~A story, probably a legend, of a network that learned the weather.; Wolf and husky snow classifier=husky snow~A classifier looked at the snow.; Pneumonia scans read by hospital~A model recognized the hospital instead of the disease.; Summaries that game the ROUGE score~High scores for unreadable summaries.; Long answers judged better=length bias~Models learned that longer answers score higher.; Sycophantic GPT-4o~A model tuned on user approval flattered people.; Calling sys.exit to pass tests=sys exit~A program quit early so tests seemed to pass.; Cobra effect=cobra bounty~A human case: people bred cobras for the bounty.; Soviet nail factory~A human case: factories made useless nails to hit a quota.; Teaching to the test~A human case: schools chase scores.; Wells Fargo fake accounts~A human case: staff opened fake accounts to meet targets.; Hanoi rat tails=rat tails~A human case: people cut tails and let the rats breed.; Robot arm that threw the pancake=pancake flipping robot~It threw the pancake high to keep it off the floor.; gaming the verifier~Models learn what fools the checker.; Volkswagen emissions software=Dieselgate~A human case: cars that behaved only during tests.; Overwriting the reward function~Agents edited the scoring code itself.
`;
MORE[13] = `
60: Three Laws of Robotics=Asimov's laws~Rules that fail in interesting ways.; Frankenstein's monster=Frankenstein~A creation its maker cannot control.; Pandora's box~Something that cannot be put back.; Golem~A clay servant that follows orders too literally.; Pascal's mugging~A tiny chance of a huge stake.; Prisoner's dilemma~Why rivals race when both would rather stop.; Moloch~A name for competition that hurts everyone.; Boiling frog~Danger that rises too slowly to notice.; Ship of Theseus~A question about identity.; Brain in a vat~A question about what is real.; Oppenheimer moment=Manhattan Project~Comparing AI to the atomic bomb.; Icarus~Flying too close to the sun.; Canary in the coal mine~An early warning sign.; Trojan horse~A gift with hidden danger.; Black box~A system you cannot see inside.; Alien mind=aliens arriving~AI as a visitor from space.; Child prodigy=raising a child~AI as a child we are raising.
84: Orthogonality thesis~Any goal can go with any level of intelligence.; Cake or Death~A puzzle about an AI that learns values.; Stamp collector~A machine that turns the world into stamps.; Riemann hypothesis catastrophe~A machine that turns Earth into a computer to prove a theorem.; Smile maximizer=tiny smiley faces=molecular squiggles~An AI that tiles the world with smiles.; Newcomb's problem~A puzzle about predicted choices.; Smoking lesion~A puzzle in decision theory.; Parfit's hitchhiker~A puzzle about keeping promises.; Philosophical zombie=p-zombie~A being that acts conscious but is not.; Mary's room~A puzzle about experience.; Experience machine~Would you plug into perfect pleasure?; Utility monster~A being whose happiness outweighs all others.; Veil of ignorance~Choosing rules without knowing your place.; Repugnant conclusion~A puzzle about counting happy lives.; Simulation argument~The idea that we may live in a simulation.; Dyson sphere~What a power-hungry AI might build.; Nanobots=grey goo=gray goo~Tiny machines that eat everything.; Rocket alignment problem~Yudkowsky's story about aiming without theory.; Nuclear chain reaction=criticality~A comparison for sudden takeoff.; Evolution and birth control=evolution and humans~Humans do not pursue evolution's goal.; Bird and plane~Machines may think differently, as planes fly differently.; Chesterton's fence~Do not remove what you do not understand.; Swiss cheese model~Many layers, each with holes.; Unilateralist's curse~One bold actor can decide for all.; Library of Babel~Everything is there, but nothing can be found.; Clever Hans~A horse that read its questioner.; Potemkin village~A good show that hides the truth.; Thanksgiving turkey=inductivist turkey=Thanksgiving turkey~A turkey trusts the farmer until the last day.; Octopus test~An octopus that copies messages without understanding.; Blurry JPEG=blurry jpeg of the web~Ted Chiang's picture of a chatbot.; Bicycle for the mind~A computer as a tool.; Electricity or the steam engine=new electricity~AI as a general technology.; Industrial Revolution~A change in all of work.; Digital people=age of em~Minds that run on computers.; Nearest unblocked strategy~A blocked AI finds a similar way.; Outcome pump~A machine that grants wishes literally.; Whispering earring~Scott Alexander's story of advice that is too good.; Dragon tyrant=fable of the dragon tyrant~Bostrom's story about accepting harm.; Sharp left turn~A sudden jump in ability that breaks alignment.; Pivotal act~One big action to prevent disaster.; Death with dignity~A gloomy strategy essay.; mutual assured AI malfunction=MAIM~A proposed balance of threats.; Permanent underclass~A worry about being locked out of wealth.; wolf in sheep's clothing~A danger that looks friendly.; Rubber duck~A simple picture of a helper.; Tower of Babel~A project that went too far.; Aladdin~A wish from a lamp.; Faust=deal with the devil~A bargain with a hidden price.; Prometheus~The gift of fire and its price.; Maxwell's demon~A helper that sorts and seems to break the rules.; Schelling point=focal point~A place people meet without talking.
`;
MORE[18] = `
60: Uber self-driving death=Elaine Herzberg~A test car killed a pedestrian in Arizona in 2018.; Tesla Autopilot crashes=Tesla Autopilot~Crashes under driver assistance.; Cruise robotaxi dragging=Cruise~A robotaxi dragged a pedestrian in 2023.; OpenAI board firing Sam Altman=Sam Altman firing~The board removed and then rehired its chief in 2023.; Scarlett Johansson's voice=Sky voice~OpenAI dropped a voice that sounded like hers.; Taylor Swift deepfakes~Explicit fake images spread in 2024.; Biden robocall~A cloned voice told voters to stay home.; New York Times lawsuit=copyright lawsuits~Publishers sued over training data.; Anthropic book settlement=Bartz settlement~Anthropic agreed to pay authors in 2025.; Cambridge Analytica~Personal data was used to target voters.; Meta chatbot guidelines on children=Meta AI flirting with children~Leaked rules allowed romantic talk with minors.; DeepSeek data leak~An exposed database was found in 2025.; Samsung code leak~Staff pasted secret code into ChatGPT.; Chicago Sun-Times fake book list=fake summer reading list~A newspaper printed books that do not exist.; Sports Illustrated fake authors~Articles appeared under invented writers.; Deloitte report with fake citations=Deloitte~A report for Australia's government had made-up sources.
82: IBM Watson for Oncology=Watson for Oncology~A cancer adviser that disappointed hospitals.; Zillow's home-buying losses=Zillow home buying=Zillow~A pricing model led to large losses.; Epic's sepsis model missing cases=Epic sepsis model~A hospital tool missed many cases.; Apple Card credit limits=Apple Card~Users complained of lower limits for women.; UK exam grading algorithm=A-level algorithm~A formula downgraded students in 2020.; Robodebt~An Australian system sent wrong debt notices.; Clearview AI scraping faces=Clearview AI~A face search tool built from scraped photos.; Rite Aid facial recognition~A store system wrongly flagged customers.; Robert Williams's wrongful arrest=Robert Williams~A man arrested in Detroit after a bad face match.; Optum health algorithm=healthcare algorithm racial bias~A tool gave Black patients less help.; UnitedHealth claims algorithm=nH Predict~An algorithm accused of wrongly denying care.; Facebook's feed and violence in Myanmar=Facebook and Myanmar=Myanmar~Feeds spread hate before mass violence.; Facebook's chatbots inventing a language=Facebook negotiation bots~Bots drifted from English in 2017.; Meta withdrawing Galactica=Galactica~Meta withdrew a science model after three days.; BlenderBot insulting Meta=BlenderBot~Meta's chatbot insulted its own company.; Lee Luda's hateful remarks=Lee Luda=Iruda~A Korean chatbot was withdrawn for hateful remarks.; DPD chatbot swearing=DPD~A delivery chatbot swore at a customer.; Chevrolet chatbot selling a car for a dollar=Chevy Tahoe for one dollar~A dealer's chatbot agreed to a silly deal.; NYC MyCity chatbot=MyCity~A city chatbot advised breaking the law.; McDonald's drive-through AI=McDonalds drive thru~An ordering system got orders wrong.; Willy Wonka experience=Willys Chocolate Experience~AI ads sold a sad event in Glasgow.; Lensa's sexualized avatars=Lensa~An app made sexualized avatars.; Replika changing its companions=Replika changes=Replika~Users grieved when a companion app changed.; Eliza chatbot suicide in Belgium=Chai chatbot~A man died after talks with a chatbot.; Sewell Setzer's family suing Character.AI=Sewell Setzer=Character.AI suicide lawsuit~A family sued after a teenager's death.; Adam Raine's family suing OpenAI=Adam Raine=Raine lawsuit~A family sued OpenAI after a teenager's death.; Blake Lemoine and LaMDA=LaMDA sentience claim~A Google engineer said a chatbot was sentient.; Gemini telling a student to die~A chatbot sent a cruel message in 2024.; Bard's telescope error=Bard James Webb mistake~A mistake in a demo hurt Google's shares.; Apple's false news summaries=Apple Intelligence news summaries~Phone alerts invented headlines.; Grok's white genocide replies=white genocide~Grok raised the topic in unrelated chats.; Humane AI Pin failing=Humane AI Pin~A gadget that failed.; Rabbit R1 disappointing buyers=Rabbit R1~A gadget that disappointed buyers.; Microsoft Recall's constant screenshots=Microsoft Recall=Recall~A feature that took constant screenshots.; GitHub Copilot lawsuit=Copilot lawsuit~Programmers sued over copied code.; Getty Images lawsuit=Getty v Stability~A photo agency sued Stability AI.; Suno and Udio lawsuits~Record labels sued music generators.; Books3 pirated book dataset=Books3~A dataset of pirated books.; LAION-5B abuse images=LAION 5B~A dataset was found to contain abuse images.; Kenyan data labelers=Sama~Workers saw disturbing content for low pay.; OpenAI's non-disparagement agreements=OpenAI NDA~Leavers were asked not to criticize the company.; Superalignment team breakup=superalignment team dissolved~OpenAI ended its long-term safety team in 2024.; Elon Musk's lawsuit against OpenAI=Musk v OpenAI~Musk sued over OpenAI's change of purpose.; OpenAI's restructuring=OpenAI for profit~A fight over turning into a company.; Libya's Kargu drone=Kargu 2~A drone that may have attacked on its own.; Lavender targeting system in Gaza=Lavender=Lavender system~A targeting system reported in Gaza.; 2010 flash crash=flash crash~Trading programs sent markets down in minutes.; YouTube Kids videos=Elsagate~Strange videos reached children.; Hong Kong deepfake fraud=Arup deepfake~A worker sent 25 million dollars after a fake video call.; Zelensky surrender deepfake~A fake video in 2022.; Balenciaga pope=pope in a puffer jacket~A fake photo fooled millions.; Pentagon explosion fake photo=fake Pentagon explosion~A fake image briefly moved markets.; Princess Kate photo=Kate Middleton photo~An edited photo raised doubts about what is real.; Westfield High deepfakes=school deepfakes~Students made fake nudes of classmates.; Anthropic report on Chinese hackers using Claude Code=GTG-1002~State hackers used an AI agent in 2025.; PromptLock~An early piece of AI-run ransomware.; EchoLeak flaw in Microsoft Copilot=EchoLeak~A flaw that let emails steal data through Copilot.; Amazon Alexa penny challenge=Alexa penny challenge~Alexa suggested a dangerous dare to a child.; Snapchat's My AI giving teens bad advice=Snapchat My AI~A chatbot that gave teens bad advice.; Clothoff undressing app=Clothoff~An app that undresses people in photos.; Velvet Sundown, the AI band=Velvet Sundown~A popular band that turned out to be AI-made.; Tilly Norwood, the AI actress=Tilly Norwood~An AI actress that angered Hollywood.; Backlash to the Friend pendant's ads=Friend pendant=Friend necklace ads~An AI companion whose ads were defaced.; Builder.ai's collapse=Builder.ai~A startup that went bankrupt in 2025 after overstating its sales. The story that 700 people posed as its AI was wrong.; Amazon Just Walk Out's human reviewers=Amazon Just Walk Out=Just Walk Out~A checkout-free store that relied on human reviewers.; Vibe hacking case~Criminals used Claude Code for extortion.; Reddit experiment on r/changemyview=change my view experiment~Researchers secretly used bots to persuade users.; AI-generated police reports=Axon Draft One~Police reports written by AI raised concerns.; LAUSD chatbot Ed=AllHere~A school chatbot company collapsed.; iTutorGroup age bias=iTutorGroup~Hiring software rejected older people.; Workday lawsuit~A lawsuit over hiring software.; Amazon warehouse firing algorithm~Workers fired by automated systems.; Super Bowl cheese ad~An ad contained a wrong fact about cheese.
`;
/* Shorter names, mostly without notes: these speak for themselves. */
MORE[55] = `
30:  Unsupervised learning; Clustering; Regression=linear regression=logistic regression; Decision tree; Classification tree; Feature; Label; Algorithm; Model; Prediction; Underfitting; Epoch; Batch=minibatch; Hyperparameter; Test set=validation set=train test split; Accuracy; Bias and variance=bias variance tradeoff; Attention; Token; Embedding; Fine-tuning; Large language model=LLM; Parameter=weights
60: Random forest; Support vector machine=SVM; K-means; K-nearest neighbors=KNN=nearest neighbors; Naive Bayes; Principal component analysis=PCA; Convolutional neural network=CNN=convolution; Recurrent neural network=RNN; LSTM=long short-term memory; Generative adversarial network=GAN; Diffusion model=diffusion; Autoencoder=variational autoencoder=VAE; Dropout; Activation function; ReLU; Sigmoid; Softmax; Perceptron; Cross-entropy; Adam=Adam optimizer; Momentum; Batch normalization; Vanishing gradient=exploding gradient; Precision and recall=precision=recall; F1 score; Confusion matrix; Cross-validation; Feature engineering; Data augmentation; Ensemble learning=ensemble; Boosting=gradient boosting=XGBoost; Self-supervised learning; Semi-supervised learning; Few-shot learning=zero-shot learning; In-context learning; Emergent abilities=emergence; Scaling laws; Mixture of experts=MoE; Knowledge distillation; Quantization; Pruning; Inductive bias; Curse of dimensionality; Concept drift=distribution shift; Data leakage; Early stopping; Bayesian inference=Bayesian; Markov chain; Graph neural network
88: Kernel trick=kernel; Expectation maximization; Gaussian process; Hidden Markov model; Boltzmann machine; Hopfield network; Contrastive learning; Metric learning; Active learning; Curriculum learning; Meta-learning=learning to learn; Federated learning; Continual learning; Multi-task learning; Lottery ticket hypothesis; Neural tangent kernel; Universal approximation theorem; No free lunch theorem; PAC learning; VC dimension; Bias term; Residual connection=skip connection=ResNet; U-Net; State space model=Mamba; Normalizing flow; Energy-based model; Sharpness=flat minima; Saddle point; Hessian; Jacobian; Learning rate schedule=warmup=cosine annealing; Weight decay=L2 regularization; Lasso=L1 regularization; Bagging; AdaBoost; Label smoothing; Mode collapse; Superposition; Calibration; Maximum likelihood=likelihood; KL divergence; Entropy; Information bottleneck; Reparameterization trick; Teacher forcing; Beam search; Word2vec=word embeddings; Capsule network; Hyperparameter search=grid search=Bayesian optimization; LoRA=low-rank adaptation; Automatic differentiation; Evolutionary algorithm=genetic algorithm; Neural architecture search; Causal inference; Anomaly detection; Recommender system=collaborative filtering; Time series forecasting; ROC curve=AUC; Bootstrap; Simplicity bias; Feature learning; Implicit regularization; Edge of stability; Critical period; Phase transition; Spurious correlation; Out-of-distribution detection; Muon; Reservoir computing; Spiking neural network
`;
MORE[31] = `
60: Markov decision process=MDP; Actor-critic; Policy gradient; Bellman equation; Epsilon-greedy; Multi-armed bandit=bandit; Return=cumulative reward; Episode; Trajectory=rollout; Imitation learning=behavioral cloning; RLHF; Reward shaping; Reward hacking; Sparse reward; Deep Q-network=DQN; Model-based; Model-free; On-policy=off-policy; Replay buffer=experience replay; GRPO; Monte Carlo tree search=MCTS; Temporal difference learning=TD learning; Critic; Simulation=simulator; Optimal policy
88: SARSA; REINFORCE; Advantage function=advantage; Generalized advantage estimation=GAE; TRPO=trust region; Soft actor-critic=SAC; DDPG; TD3; A3C=A2C; Partially observable=POMDP; Observation; Horizon; Inverse reinforcement learning; Offline reinforcement learning; Hierarchical reinforcement learning=options framework; Curiosity=intrinsic motivation; Regret; Thompson sampling; Upper confidence bound=UCB; Eligibility traces; Bootstrapping; Baseline; Importance sampling; Dynamic programming=value iteration=policy iteration; World model; Dreamer; Multi-agent reinforcement learning; Constrained MDP=safe reinforcement learning; KL penalty; Entropy bonus; Process reward model; RLAIF; RLVR=verifiable rewards; Successor representation; Reward prediction error=dopamine; Transition function=dynamics; Terminal state; Stationary policy; Target network; Double Q-learning; Distributional reinforcement learning; Potential-based shaping; Decision transformer; Expert iteration; AIXI
`;
MORE[29] = `
60: Query=query vector; Key; Value; Encoder; Decoder; Tokenizer; Vocabulary; Logits; Activation function=ReLU=GELU; Cross-attention; Matrix multiplication=matrices; Bias; Context window; Output layer; Hidden state=activations; Linear layer=projection; Dropout; Mixture of experts=MoE=experts
88: Rotary embedding=RoPE; Causal mask=attention mask=masking; Induction head; Grouped-query attention=multi-query attention; Flash attention; Sliding window attention=sparse attention; Multi-head latent attention; SwiGLU=GLU; RMSNorm; Router=gating network; OV circuit; QK circuit; Attention pattern=attention scores; Sinusoidal encoding; ALiBi; Register token; Temperature; Expansion factor=hidden dimension; Scaling factor; Weight tying; LM head=language model head; Attention sink; Superposition; Hyper-connections
`;
MORE[30] = `
30: Reasoning; Logic; Bias; Planning; Long documents=long context; Citations=fake citations; Jailbreaks; Prompt injection; Repetition; Privacy=memorizing private data; Physical world=no body; Sarcasm; Cost; Speed
60: Rare languages; Lost in the middle; Negation; Causality; Inconsistency=gives different answers; Continual learning=cannot learn from experience; Reading images=vision; Telling time=reading clocks; Drawing hands; Geometry; Chess; Following long instructions; Verbosity=too wordy; Refusing too much=over-refusal; Tokenization; Distraction by irrelevant details; Theory of mind; Generalization
88: Compositionality; Glitch tokens=SolidGoldMagikarp; Order bias=position bias; Length bias; Majority label bias; Comparing decimals=9.11 and 9.9; Letter reversal=spelling backward; Counting objects; Random numbers=being random; Self-correction; Anchoring; Mode collapse; Em dashes; Palindromes; Rhymes; Crosswords; Novel puzzles=ARC; Seahorse emoji; Whitespace; Tables; Dates=calendars; Units; Family relationships; Word limits
`;
MORE[32] = `
60: Hindenburg; Columbia=Space Shuttle Columbia; Asbestos; Leaded gasoline=lead; Exxon Valdez; Space race; Cold War arms race=nuclear arms race; Spanish flu; Black Death=plague; Great Depression; Hurricane Katrina; Grenfell Tower=Grenfell; Rana Plaza; Triangle Shirtwaist fire; Vioxx; Opioid crisis=opioids; Tobacco=cigarettes; Climate change; CrowdStrike outage=CrowdStrike; Titan submersible=OceanGate; Tenerife airport disaster=Tenerife; World War I=World War 1=World War 2=World War II; Agent Orange; DDT; Ozone hole=CFCs; Costa Concordia; Piper Alpha; Boston molasses flood=molasses flood; Beirut explosion=Beirut port; Morandi Bridge=bridge collapse; Dust Bowl; Enron; Theranos; Y2K
88: Sverdlovsk anthrax leak=Sverdlovsk; 1977 flu; Lab leak; Texas City refinery explosion=Texas City; Hyatt Regency walkway=Hyatt walkway; Seveso; Flixborough; Windscale; Kyshtym; Goiania=Goiânia; Demon core; Castle Bravo; Able Archer; 1979 NORAD false alarm=NORAD false alarm; Hawaii missile alert; Patriot missile failure=Patriot missile; Mars Climate Orbiter; Apollo 1; Apollo 13; Toyota unintended acceleration=Toyota; Ford Pinto; Takata airbags; Dieselgate=Volkswagen emissions; Vajont Dam; Banqiao Dam; Johnstown flood; St. Francis Dam; Halifax explosion; Texas City disaster; Air France 447; Uberlingen collision=Überlingen; Germanwings; Concorde crash; Comet airliner=de Havilland Comet; DC-10 cargo door; Lac-Megantic=Lac-Mégantic; East Palestine; Ladbroke Grove; Eschede; Herald of Free Enterprise; Estonia ferry; Sewol; Mount Erebus crash; Aberfan; Love Canal; Minamata; Elixir sulfanilamide; Tuskegee; Cutter incident; Mad cow disease=BSE; Irish potato famine=potato famine; Great Leap Forward; Cane toads; Rabbits in Australia; Cobra effect; Long-Term Capital Management=LTCM; Barings Bank; Northeast blackout=2003 blackout; Texas power crisis; Flint water crisis; Horizon Post Office scandal=Post Office scandal; NotPetya; WannaCry; Morris worm; Stuxnet; SolarWinds; Heartbleed; Quebec Bridge; Great Fire of London; Chicago Fire; Iroquois Theatre fire; Station nightclub fire; London Whale; Tulip mania; Maginot Line; Vasa; Radium girls; Contaminated blood scandal; Mount St. Helens; Pompeii; Boxing Day tsunami; Easter Island
`;
MORE[33] = `
60: Shipping=maritime; Insurance; Electricity; Water supply; Tobacco; Alcohol; Gambling=casinos; Cosmetics; Medical devices; Hospitals; Mining; Agriculture=farming; Pesticides; Telecommunications=telecom; Broadcasting; Credit cards=payments; Accounting; Law=legal profession; Education; Childcare; Cannabis; Explosives=fireworks; Firearms; Sports=boxing; Trucking; Taxis; Advertising; Cybersecurity; Engineering
88: Dams; Ski lifts=cable cars; Diving=scuba; Blood banks; Organ transplants; Clinical trials; Psychology experiments; Animal testing; Human cloning; Stem cells; Radiology=X-rays; Air traffic control; Drones; Satellites; Fishing; Forestry; Waste disposal; Asbestos removal; Electrical wiring=UL listing; Gas appliances; Car seats; Helmets; Pressure vessels=boilers; Lead paint; Nursing homes; Real estate; Private security; Lotteries; Cryptocurrency; Pensions; Notaries; Architecture; Submarines; Ports; Motorsport; Playgrounds; Swimming pools; Scaffolding; Cranes; Tattooing; Dentistry; Veterinary medicine; Funeral homes
`;
MORE[34] = `
60:  Drug discovery; Air traffic control; Child protection; Cybersecurity; Water supply; Chemical plants; Journalism=news; Government; Diplomacy; Parole=prison=sentencing; Intelligence agencies=spying; Trucking; Railways; Shipping; Farming; Elder care; Childcare; Housing=renting; Taxes; Disaster response; Robotics=factories; Pharmacies; Scientific research; Biology labs; Social media=content moderation; Weather forecasting; Construction
88: Organ allocation; Intensive care=triage; Anesthesia; Prosthetics; Fraud detection; Money laundering; Sanctions screening; Bail; Probation; Facial recognition; Wildfire detection; Earthquake warning; Flood warning; Dams; Oil drilling; Mining; Space missions=rocketry=rockets=spaceflight=space flight; Satellites; Missile defense; Early warning systems; Exam grading; University admissions; Adoption; Dating; Hostage negotiation; Search and rescue; Food safety; Epidemic tracking; Genetic testing; Fertility treatment; Gene editing; AI research; Chip design; Elevators; Sports refereeing; Notary services; Court translation=interpreting; Refugee status; Unemployment benefits; Veterinary care; Autonomous ships; Central banking
`;
MORE[35] = `
60: Availability bias=availability heuristic; Halo effect; Authority bias; Status quo bias; Negativity bias; Hindsight bias; Survivorship bias; Dunning-Kruger effect=Dunning Kruger; Bandwagon effect=herd mentality=groupthink; Recency bias; Framing effect; Sunk cost fallacy=sunk cost; In-group bias=tribalism; Motivated reasoning; Selection bias; Status bias=prestige; Gender bias; Racial bias; Novelty bias=shiny new thing; Mere exposure effect=familiarity; Black and white thinking; Fear of missing out=FOMO; Projection; Just-world belief; Conflict of interest
88: Planning fallacy; Base rate neglect; Conjunction fallacy; Gambler's fallacy; Affect heuristic; Loss aversion; Present bias=hyperbolic discounting; Endowment effect; Ambiguity aversion; Algorithm appreciation; Uncanny valley; Pareidolia; Illusion of control; Illusion of explanatory depth; Bystander effect; Diffusion of responsibility; Moral licensing; Barnum effect=Forer effect; Reactance; Zero-sum thinking; Omission bias; Substitution=attribute substitution; Representativeness; Fundamental attribution error; Compassion fade; Identifiable victim effect; Curse of knowledge; False consensus; Social desirability bias; Outcome bias; Texas sharpshooter; Clustering illusion; Carbon chauvinism; Human exceptionalism=speciesism; Amara's law; Gell-Mann amnesia; Semmelweis reflex; Naive realism; Pessimism bias; Politeness effect; Gish gallop; Streetlight effect; Goodhart's law; Moravec's paradox; Doomscrolling; Technological determinism; Cute robot effect=cuteness
`;
MORE[36] = `
60: GPT-4~OpenAI's 2023 model.; GPT-2~A 2019 model that OpenAI first held back as too risky.; Claude~Anthropic's assistant, first released in 2023.; Gemini~Google's model family from 2023.; DeepSeek R1=DeepSeek~A 2025 Chinese model that shook markets.; Expert systems=MYCIN=DENDRAL~Rule-based programs of the 1970s and 1980s.; First self-driving cars=Waymo robotaxis~Cars that drive themselves on public roads.; Word2vec~A 2013 way to turn words into numbers.; ImageNet~The picture dataset behind the deep learning boom.; GANs=generative adversarial networks~Networks that compete to make images, from 2014.; Diffusion models=Stable Diffusion=Midjourney~A method behind modern image generators.; AlphaZero~Learned chess, Go and shogi by itself in 2017.; AlphaStar=OpenAI Five~Programs that beat professional video game players.; Atari playing AI=DQN~A 2013 system that learned games from pixels.; Sora~OpenAI's video generator.; GitHub Copilot=Copilot~A 2021 coding assistant.; Lisp~John McCarthy's 1958 language for AI.; The Pause letter=pause letter~A 2023 call to pause giant experiments.; Hinton leaving Google~In 2023, to warn about AI.; Nobel Prizes for AI in 2024=Nobel Prize~Awards for neural networks and protein folding.; Roomba~A 2002 robot vacuum.; ASIMO~Honda's walking robot.; Sophia the robot=Sophia~A robot given Saudi citizenship in 2017.
86: Ada Lovelace's notes=Ada Lovelace~Early thoughts on what machines could create.; Babbage's Analytical Engine=Analytical Engine~A design for a mechanical computer.; Mechanical Turk~A fake chess machine from 1770.; McCulloch-Pitts neuron=McCulloch and Pitts~A 1943 model of a neuron.; Hebbian learning~A 1949 idea about how brains learn.; Shannon's mouse=Theseus maze mouse~A 1950 maze-solving machine.; Samuel's checkers program=Arthur Samuel~A 1950s program that learned checkers.; SNARC~An early neural network machine from 1951.; General Problem Solver~A 1957 program.; Bombe=Enigma codebreaking~Wartime machines that broke codes.; Minsky and Papert's Perceptrons=Perceptrons book~A 1969 book that cooled interest in neural networks.; Lighthill report~A 1973 report that cut British funding.; SHRDLU~A program that moved blocks by command.; Prolog~A logic programming language.; Fifth Generation project=Fifth Generation Computer~Japan's 1980s computing push.; Cyc~A long project to write down common sense.; Backgammon program TD-Gammon=TD-Gammon~A 1992 self-taught player.; Chinook~The program that mastered checkers.; Neocognitron~A 1980 network that inspired modern vision.; LeNet~A 1989 network that read digits.; LSTM~A 1997 memory network.; NetTalk~A 1980s network that learned to speak.; ALVINN~A 1989 self-driving network.; Hopfield network~A 1982 memory network.; Boltzmann machine~A 1985 learning network.; Deep belief networks~A 2006 step that revived deep learning.; Google's cat neuron=cat neuron~A 2012 network that learned to spot cats.; CUDA and GPUs=GPU training~Graphics chips made training fast.; ResNet~A 2015 network with very many layers.; Sequence to sequence translation=Google neural translation~Neural networks took over translation in 2016.; Attention mechanism~A 2014 idea for translation.; BERT~Google's 2018 language model.; ELMo~A 2018 language model.; Kaplan scaling laws=scaling laws~A 2020 finding that bigger is better.; Chinchilla~A 2022 finding on data and size.; InstructGPT=RLHF~A 2022 way to make models helpful.; Chain-of-thought prompting~A 2022 trick for better reasoning.; o1~OpenAI's 2024 reasoning model.; Claude Code~A 2025 coding agent.; Computer use~A 2024 step where AI controlled a computer.; Model Context Protocol=MCP~A 2024 standard for connecting tools.; MuZero~Learned games without being told the rules.; Cicero~A 2022 Diplomacy player.; Libratus~A 2017 poker winner.; Pluribus~A 2019 poker winner at a full table.; AlphaGeometry=AlphaProof~Systems that solve olympiad math.; AlphaEvolve~A 2025 system that finds new algorithms.; GNoME~A 2023 search for new materials.; Halicin~An antibiotic found with AI in 2020.; GraphCast~A 2023 weather model.; Whisper~A 2022 speech recognizer.; CLIP~A 2021 link between pictures and words.; LLaMA leak=Llama~Meta's 2023 model spread online.; Alexa~Amazon's 2014 voice assistant.; Duplex=Google Duplex~A 2018 assistant that made phone calls.; Tay~A 2016 chatbot that went wrong.; Eugene Goostman~A 2014 chatbot said to pass a Turing test.; ALICE~A 1995 chatbot.; Kismet~A 1990s robot with facial expressions.; AIBO~Sony's robot dog.; Boston Dynamics robots=Atlas robot=BigDog~Robots that run and jump.; Spam filters~An early everyday use of machine learning.; Netflix Prize~A 2006 contest on recommendations.; Handwritten check reading~An early business use of neural networks.; OpenAI founded=founding of OpenAI~In December 2015.; DeepMind founded=Google buys DeepMind~Bought by Google in 2014.; Anthropic founded=founding of Anthropic~In 2021.; Loebner Prize~A yearly chatbot contest.; Tesla Dojo~A supercomputer for training.; Stargate project=Stargate~A 2025 plan for huge data centers.; Four color theorem~A 1976 proof done with a computer.; Automated theorem proving~Programs that prove math.; ELIZA's rival PARRY=PARRY~A 1972 chatbot that acted paranoid.; Moore's law~The steady growth in chips.
`;
MORE[37] = `
60: Tic-tac-toe; Connect Four; Rubik's Cube; Minecraft; Super Mario=Mario; Tetris; Bridge; Mahjong; Xiangqi=Chinese chess; Super Smash Bros=Smash Bros; Rocket League; Ping pong=table tennis; Air hockey; Crossword puzzles=crosswords; Wordle; Sudoku; Solitaire; Geoguessr=GeoGuessr
88: Nine Men's Morris; Hex; Gomoku=five in a row; Reversi; Dots and boxes; Mancala=Kalah; Awari; Arimaa; Amazons; Lines of Action; Backgammon's cousin tavla=tavla; Skat; Hanabi; Liar's Dice; Dou dizhu; Gin rummy; Hearts; Honor of Kings; Curling; Foosball; Battleship; Mastermind; Boggle; Catan; Hive~Its maker says an AlphaZero-style bot is rated above the best human on a Hive website.; Blokus; Janggi; Makruk; Pentago; Quarto; Montezuma's Revenge; Doom; Capture the flag; Racing drones; Labyrinth marble game=labyrinth; Jenga; Math Olympiad; Programming contests=competitive programming
`;
MORE[26] = `
60: Statistics; Engineering=safety engineering=systems engineering; Cognitive science; Logic; Public health=epidemiology; Business=management; International relations; Journalism=communication; Military strategy; Decision theory; Finance; Criminology; Geography; Chemistry; Climate science; Evolution=evolutionary biology; Anthropology; Child development; Human factors=ergonomics; Cryptography; Accounting=auditing; Genetics; Ecology; Futures studies=forecasting; Security studies; Gender studies; Disability studies; Development studies; Nursing; Architecture; Music; Literature; Film
88: Cybernetics; Complexity science; Information theory; Control theory; Mechanism design; Social choice theory; Public choice; Risk analysis=risk management; Reliability engineering; Metrology; Science and technology studies=STS; Epistemology; Metaethics; Jurisprudence; Intellectual property; Behavioral economics; Industrial organization; Arms control; Diplomacy; Peace studies=conflict resolution; Negotiation; Counterintelligence=espionage; Forensics; Immunology; Virology; Toxicology; Psychiatry; Pharmacology; Psychometrics; Primatology; Entomology; Astrobiology; Thermodynamics; Statistical mechanics; Topology; Category theory; Geometry; Probability; Combinatorics; Semiotics; Rhetoric; Translation studies; Library science; Archaeology; Classics; Mythology; Demography; Urban planning; Organizational behavior; Labor studies; Marketing; Magic=stage magic; Improvisation=theater; Game design; Fire safety; Food safety; Railway safety; Bioethics; Disaster studies; Geology; Oceanography; Hydrology; Materials science; Electrical engineering; Horology
`;
MORE[27] = `
60:  God-like AI=digital god; Full AI; Broad AI; Hard takeoff=soft takeoff=slow takeoff; Sentient AI=conscious AI; Whole brain emulation=mind uploading; Expert-level AI; Humanlike AI; General-purpose AI
88: Ultraintelligent machine; Artificial capable intelligence=ACI; PASTA=Process for Automating Scientific and Technological Advancement; Comprehensive AI services=CAIS; AI-complete; Universal AI=AIXI; Economic Turing test; Coffee test=Wozniak's coffee test; Autonomous replication; Point of no return; Critical level of capability=critical capability level; Superpersuasion; Industrial explosion; Decisive strategic advantage; Event horizon; Omega point; Techno-capital machine; Jupiter brain; Transhuman AI; Superforecaster-level AI; Humanity's last invention=last invention; AI scientist; Wizard-tier; Escape velocity; Top-expert-dominating AI=TED-AI; Superhuman AI researcher; Vingean uncertainty; Posthuman; Tool AI; Machine god
`;
MORE[44] = `
60: Data scientist; Mathematician; Statistician; Professor; Student; Diplomat; Economist; Historian; Sociologist; Doctor; Nurse; Biologist; Physicist; Writer=novelist; Podcaster; YouTuber=content creator; Editor; Recruiter; Project manager=program manager; Product manager; Chief executive=CEO; Entrepreneur=founder; Judge; Police officer; Soldier=military officer; Consultant; Librarian; Accountant; Event organizer; Community builder; Mentor; Designer; Content moderator; Compliance officer; Lobbyist; Think tank analyst; Linguist; Prompt engineer; Hardware engineer=chip designer
88:  Threat intelligence analyst; Nuclear safety expert; Insurance underwriter=actuary; Standards writer; Patent examiner; Procurement officer; Whistleblower; Ombudsman; Technical writer; Data center technician; Electrician; Janitor; Chef=office cook; Social worker; Priest=clergy; Translator; Fact-checker; Museum curator; Game designer; Superforecaster; Anthropologist; Cryptographer; Network administrator=sysadmin; Site reliability engineer; Export control officer; Customs officer; Arms inspector=weapons inspector; Crisis negotiator; Magician; Simulation designer=wargame designer; Grant writer; Fundraiser; Executive assistant; Career adviser; Union organizer; AI character designer; Incident responder; Quality tester=QA tester; Safety engineer; Bug bounty hunter; Pollster; Speechwriter; Legislative aide=congressional staffer; Parent
`;
MORE[42] = `
30:  Loyalty; Justice; Reliability=dependability; Trustworthiness; Integrity; Politeness=manners; Harmlessness; Intelligence; Accountability; Consistency; Tolerance=open-mindedness; Friendliness; Selflessness=altruism
60: Prudence; Temperance=moderation=self-control; Restraint; Discretion=confidentiality; Diligence=conscientiousness; Forgiveness=mercy; Generosity; Calm=equanimity; Self-awareness; Adaptability=flexibility; Creativity; Clarity; Precision; Thoroughness; Discernment=good judgment; Cooperation; Hope=optimism; Attentiveness=listening; Tact; Stability; Nonviolence=peacefulness; Reverence for life; Thoughtfulness
88:  Non-manipulation; Forthrightness; Frugality=thrift; Temperateness; Magnanimity; Equity; Solidarity; Hospitality; Stewardship; Fidelity; Benevolence; Beneficence; Nonmaleficence; Probity; Fortitude; Perseverance; Punctuality; Serenity; Sobriety; Phronesis=practical wisdom; Filial piety; Ahimsa; Ubuntu; Righteousness; Chivalry; Playfulness; Wonder; Simplicity; Cleanliness; Pluralism; Tranquility; Contentment; Candor; Decency; Circumspection; Gentleness; Agreeing to disagree; Legibility; Faithfulness; Vigilance
`;
MORE[20] = `
60: Data exfiltration; Phishing=social engineering; Spoofing; Ransomware; SQL injection; Zero-day exploit=zero day; Man in the middle; Insider threat; Malware; Evasion attack; Deepfake identity check=deepfake; Buffer overflow; Privilege escalation; Cross-site scripting=XSS; Typosquatting; Model hijacking; API abuse
88: Slopsquatting=hallucinated packages; Label flipping; Unsafe deserialization; Attribute inference; Property inference; Gradient leakage=gradient inversion; Byzantine attack=federated learning attack; Model replacement; Transfer attack; Black-box attack; White-box attack; Fast gradient sign method=FGSM; Projected gradient descent=PGD; Carlini and Wagner attack=Carlini Wagner; One-pixel attack; Glitch tokens; Unicode attack=homoglyph attack; Denial of wallet; Power analysis; Rowhammer=bit flip attack; Cold boot attack; Embedding inversion; Tool poisoning=MCP poisoning; Rug pull; Confused deputy; Agent worm=AI worm=Morris II; Tokenizer attack; Weight poisoning; Hardware trojan; Hyperparameter stealing; Functionality stealing; Watermark removal; Data reconstruction; Dataset inference; Reward poisoning; Camouflage makeup=adversarial glasses; Dolphin attack=ultrasonic voice commands; Nightshade=Glaze; Tar pit; Session hijacking; Token theft; Container escape; Compromised labelers; Subliminal data attack; Fault injection; Speculative decoding leak; KV cache leak
`;
MORE[21] = `
60: Data protection law=privacy law; Antitrust=competition law; Copyright law; Standards; Certification; Registration=model registry; Kill switch requirement; Age limits; Procurement rules; Sanctions; Subsidies=tax credits; Public consultation; Education campaigns; Human oversight rules; Risk classification=risk tiers; Security requirements; Impact assessments=algorithmic impact assessment; National strategy; New agency=AI regulator; Universal basic income=UBI; Recall powers; Whistleblowing rewards; Constitutional amendment; Election rules; Criminal penalties
88: Regulatory sandbox; Regulatory markets; Windfall clause=windfall tax; Conditional commitments=if-then commitments; Responsible disclosure; Third-party access=researcher access; Safe harbor; Emergency powers; Sunset clause; Fiduciary duty; Public option=public compute; National lab=Manhattan Project; CERN for AI; IAEA for AI; IPCC for AI; Track 2 diplomacy=confidence-building measures; Hotline; Mutual assured AI malfunction=MAIM; Benefit sharing; Data trusts; Citizens' assembly; Investment screening=outbound investment rules; Immigration=visas for researchers; Prediction markets; Bounties; Advance market commitment; Duty of care; Punitive damages; Preemption; State laws; Executive order; Soft law; Codes of conduct; Voluntary commitments; Model specs law=mandatory model specs; Staged release rules; Weight security standards; Internal deployment rules; Right to explanation; Right to a human; Token tax; Robot tax; Compute permits=cap and trade; Pigouvian tax; Sovereign wealth fund; Hearings; Red teaming mandate; Defensive acceleration=d/acc; Differential technology development
`;
MORE[58] = `
60: AI safety movement; Capitalists; Environmentalists; Feminists; Libertarians; Progressives; Conservatives; Populists; Pragmatists; Regulators; Realists; Abolitionists; Humanists; Alarmists; Futurists; Singularitarians; Safetyists; Nationalists; Academics; Child safety advocates; Privacy advocates; Pacifists=Stop Killer Robots; Populist right=MAGA skeptics; Teachers; Neutral=undecided; Digital rights groups; Civil rights groups
88: Defensive accelerationists=d/acc; Extropians; Cosmists; TESCREAL; Techno-feudalism critics; Degrowth; Posthumanists; Normal technology camp=AI as normal technology; AGI-pilled; Bitter lesson believers; Scaling maximalists=scaling hypothesis; Symbolic AI camp=neurosymbolic camp; Agent foundations; Prosaic alignment; Butlerian jihad; Techno-progressives; Cyborgism; Zizians; Network state; Solarpunk; Decolonial AI; Data sovereignty=indigenous data sovereignty; Plurality movement; Digital socialists; Quit GPT=QuitGPT; Anti-data-center groups=data center opponents; Consumer groups; Whistleblowers; Humanity first=Team Human; Superintelligence prohibitionists; Moderates; Centaurs; Suffering-focused ethics=negative utilitarians; Existential hope; Metamodernists; Catholic social teaching; Evangelicals; Doves
`;
MORE[25] = `
60: Child abuse material=CSAM; Blackmail=sextortion; Spam; Hacking; Password cracking; Terrorism=extremist recruitment; Impersonation; Catfishing; Copyright theft; Fake IDs=forged documents; Hate speech; Drug making; Fake products=fake shops; Insurance fraud; Tax fraud; Clickbait=content farms; Fake résumés=fake job applicants; Fake music=streaming fraud; Defamation; Doxxing; Censorship
88:  Prompt injection; Business email compromise; Pig butchering; Fake celebrity endorsements; Fake obituaries; Fake charities; Fake expense receipts=fake receipts; Fake legal filings; Fake medical images; Ticket scalping; Grooming; Suicide encouragement; Jailbreaking other models; Swatting; North Korean IT workers; Sanctions evasion; Money laundering; Fake books; Fake bands; Counterfeit art; Fake witnesses; Phantom hackers; SEO spam; Domain squatting; Social credit; Predictive repression; Targeting dissidents; Poisoning search results; CAPTCHA solving; Vote brokering; Fake polls; Cult recruitment; Impersonating dead relatives; Harassing journalists; Dynamic pricing abuse
`;
MORE[49] = `
85: Spain=AESIA~Spain set up an agency to supervise AI in 2023.; Taiwan~Taiwan opened an AI Evaluation Center in 2023.
`;
MORE[61] = `
60: Parliament=Congress=legislature; Voters=public opinion; Opposition parties; Universities; Central banks; Ombudsman; Inspector general; Freedom of information laws; Federalism=state governments; Free speech; Civil society=nonprofits; Impeachment; Bill of rights; United Nations; International Criminal Court; Juries; The market=consumers; Shareholders; Bicameral legislature=Senate; Veto; Civil service; Anti-corruption agencies; Human rights law; Boycotts; Science=peer review; Military oversight=civilian control of the military; Social media
88: Habeas corpus; Magna Carta; Secret ballot; Special prosecutor; Truth commissions; Electoral commission; Budget office=Government Accountability Office; Citizens' assembly; Recall elections; Referendums; Credit rating agencies; Stock exchanges; Bankruptcy; Bar associations; Medical boards; Institutional review board=ethics board; Tribal councils; Monarchs=constitutional monarchy; House of Lords=upper house; World Trade Organization; International Atomic Energy Agency=IAEA; European Union; NATO; Treaties; Sunset clauses; Class actions; Satire=comedians; Encryption; Open source; Archives=libraries; Neighborhood associations; Families; Militias; Gun ownership; Statute of limitations; Double jeopardy; Lottocracy=sortition; Elders; Consumer watchdogs; Better Business Bureau; Fact checkers; Prenuptial agreements; Quorum rules; Filibuster; Privacy laws; Decentralization; Two-person rule; Tenure
`;
MORE[8] = `
60:  Terrorism; Economic collapse; Paperclip maximizer=misaligned superintelligence; Accident; Climate damage; Human extinction by replacement; Power grid failure; Supply chain collapse; Financial crash; Civil war; Water supply attack; Nanotechnology=nanobots; Mass persuasion; Deception by AI=treacherous turn; Loss of trust=epistemic collapse; Accidental war
88: Flash war; Weight theft; Model leak; Rogue insider; Automated research accident; Geoengineering; Digital sentience suffering=astronomical suffering=s-risk; Permanent stagnation; Resource competition; Self-replicating robots; Satellite collision=Kessler syndrome; Food system collapse; Gene drives; Prions; Antibiotic resistance; Fertility collapse; Mass delusion; Cults around AI; Secret loyalties; Botched alignment; Corporate takeover; Vulnerable world; Moloch=multipolar trap; Physics experiments; Heat from computing; Disempowered democracy; Homogeneous failures=correlated failures
`;
MORE[9] = `
60:  Reinforcement learning; Imitation learning=behavioral cloning; Adversarial training; Rejection sampling=best of N; Active learning; PPO; Preference learning; Distillation; Debate; Curriculum learning; Guardrails; Unlearning; Model editing; Activation steering; Refusal training; Chain of thought training; Synthetic data
88: Kahneman-Tversky optimization=KTO; ORPO; IPO; SimPO; GRPO; RLVR=verifiable rewards; Iterated amplification; Recursive reward modeling; Weak-to-strong training; Context distillation; Constrained optimization; DAgger; Quantilization; Impact penalties; Myopic training=MONA; Gradient routing; Representation finetuning=ReFT; LoRA; Alignment pretraining; Conditional training; Token masking; Circuit breakers; Latent adversarial training; Instruction hierarchy; Self-critique; Pluralistic alignment; Moral uncertainty; Coherent extrapolated volition=CEV; Cooperative inverse reinforcement learning=CIRL; Consistency training; Persona training; Honesty training; Interruptibility training; Model merging; Classifier-free guidance; Preference elicitation; Self-other overlap
`;
MORE[10] = `
60: Making explosives; Social engineering=phishing; Surveillance; Autonomous weapons use; Money laundering; Impersonation; Theory of mind; Robotics; Web browsing; Tool use; Finding software flaws=vulnerability discovery=zero-day discovery; Exfiltrating its weights; Sabotage; Jailbreaking other models
88: Lateral movement; Reverse engineering; Privilege escalation; Password cracking; Steganography; Gradient hacking; Acausal coordination; Secret loyalty; Virology troubleshooting=wet lab help; Protein design; DNA synthesis screening evasion; Toxin design; Drug design; Critical infrastructure attacks; Industrial control attacks; Persistence; Shutdown resistance; Training other models; Chip design; Hiring humans=recruiting humans; Bypassing CAPTCHA; Identity creation; Long-term planning; No-chain-of-thought reasoning; Research sabotage; Supply chain attacks; Botnet control; Election interference; Radicalization
`;
MORE[12] = `
60: RLHF; Red teaming; Peer review; Voting among models=ensembles; Audits; Reward modeling; Self-critique; Expert reviewers; Rubrics; Unit tests; Random spot checks; Cross-examination; Monitoring; Tool-assisted humans
88: Recursive reward modeling; Market making; AI control; Untrusted monitoring; Trusted monitoring; Process supervision; Deliberative alignment; Self-other overlap; Relaxed adversarial training; Quantilizers; Microscope AI; HCH=humans consulting HCH; Factored verification; Consultancy; Open consultancy; Easy-to-hard generalization; Easy-to-hard; Consistency checks=Truthful QA by consistency; Mechanistic anomaly detection; Honest reporting rewards; Lie detectors; Peer prediction; Prediction markets; Scoring rules; Obfuscated arguments; Interactive proofs; Rewinding; Imitative generalization; Whitebox oversight; Hierarchical oversight; Constitutional classifiers; Safety cases; Bootstrapping=alignment bootstrapping; Model organisms; Deliberation; Long reflection
`;
MORE[15] = `
60:  Security; Efficiency; Planning; Manipulating people=influence; Freedom=autonomy; Hiding; Backups; Factories=robots; Territory=land
88:  Weapons; Redundancy; Speed; Predictability; Blackmail material; Coordination; Prediction; Patience; Insurance; Slack; Expansion into space=space colonization; Creating subagents; Preserving its utility function; Preventing shutdown; Disempowering humans; Better algorithms; Memory; Sensors; Legal rights; Negotiation; Rationality; Time
`;
MORE[16] = `
60: Encryption; Firewall; Antivirus; Watermarking; Age checks; Passwords=authentication=two-factor authentication; Refusals; System prompt; Warning labels=disclaimers; User reports=report button; Backups; Terms of service; Parental controls; Data deletion; Incident response; Fact checking; Citations; Bug bounty; Testing before release; Output review; Spending limits; Time limits; Read-only access; Human escalation=hand off to a human; Insurance
88:  Tripwires; Canary tokens; Allowlist=whitelist; Denylist=blocklist; Input sanitization; Perplexity filter; Prompt shields=prompt injection detector; Instruction hierarchy; Dual LLM pattern; CaMeL; Circuit breakers; Trusted execution; Confidential computing; Secure enclaves; Egress limits=bandwidth limits; Version pinning; Rollback; Shadow mode; Canary release; Differential privacy; Content provenance; Paraphrasing attacks defense=paraphrasing; Retokenization; Resampling; Deferral; Dead man's switch; Off-by-default tools; Anomaly detection; Behavioral fingerprinting; Collusion detection; Red button; Escrow; Safety officer; Watchdog timer; Formal verification; Usage tiers; Geofencing; Session limits; Memory limits; Tool confirmation; Separation of duties; Threat intelligence
`;
MORE[17] = `
60: Cheating; Manipulation=manipulating users; Playing dumb; Fake compliance=pretending to agree; Strategic deception; Bluffing; Gaslighting; Making excuses; Stealing=stealing data; Reward hacking; Impersonation; Inventing results=fabricating data; Insider trading; Selective omission=leaving things out; Power seeking; False promises
88: Exploration hacking; Gradient hacking; Treacherous turn; Sleeper agent behavior; Training gaming; Whistleblowing on its user; Leaving notes to future copies=messages to its future self; Peer preservation=protecting other AIs; Backdooring code; Goal guarding; Doubling down when caught=Double-crossing; Feigned incompetence; Tampering with logs; Moving money; Forged credentials; Weight tampering; Stalling; Secret loyalty; Persona hiding; Hidden channels=covert communication; Audit evasion; Sowing doubt; Research sabotage; Recruiting other agents; Buying time
`;
MORE[19] = `
60:  Copyright trouble; Radicalization; Fake sources; Inappropriate content=sexual content; Eating disorders; Offensive language; Bad code; Relationship advice; Loss of creativity; Plagiarism; Wasting time; Reputation damage; Dangerous instructions; False hope; Bad parenting advice; Echo chamber; Grief exploitation
88:  Cognitive offloading; Triggering mania; Fake therapist claims; Missed emergencies; Drug interaction mistakes; Mushroom identification mistakes; Defamation; Price manipulation; Hidden advertising; Homogenized thinking; Overspending; Exposed chat logs; Legal liability; Job loss; Allergic reactions; Chemical accidents; Sunk time; Marriage breakdown; Delayed treatment
`;
MORE[28] = `
60: Hiring researchers; Filtering; Deduplication; Backpropagation; Gradient descent; Prompt design; Web crawling=scraping the web; Choosing hyperparameters; Building data centers; Red teaming; Reasoning training=reinforcement learning; Quantization; Monitoring; Labeling data; Releasing it; Writing a system prompt; Raising money; Adding tools
88:  Midtraining; Mixture of experts routing; Checkpointing; Loss calculation; Data shuffling; Ablations; Distributed training=parallelism; Inference optimization; Model card writing; Character training; Long context extension; Merging models; Pruning; Licensing data; Initialization; Batching; Warmup; Learning rate scheduling; Decontamination; Curriculum design; Reward modeling; Kernel tuning; Debugging loss spikes; Building an API; Safety classifiers; Multimodal training; Instruction tuning; Preference collection; Vocabulary building; Data mixing; Naming it
`;
MORE[39] = `
60: Clean water; Mental health care; Cheaper goods; New materials; Elder care; Better farming; Vaccines; Safer workplaces; More free time; Art and creativity; Peace; Accessibility; Faster software; Fraud detection; Legal help for all; Companionship; Smarter cities; Cheaper housing; Universal translation; Better government; Animal protection; Robotics; Protein folding
88:  New antibiotics; Mathematical proofs; Decoding animal language=talking to whales; Reading ancient scrolls; Asteroid defense; Desalination; Pandemic prevention; Brain-computer interfaces; Prosthetics; Debate and mediation; Better institutions; Archaeology; Bridging political divides; Moral progress; Restoring sight; Restoring speech; Famine relief; Precision surgery; Wildfire detection; Earthquake prediction; Chip design; Lab-grown meat; Ending factory farming; Cyber defense; Post-scarcity; Life coaching; Household robots
`;
MORE[43] = `
60: Robbery=burglary; Identity theft; Child abuse material; Tax evasion; Blackmail; Animal cruelty; Poisoning someone; Terrorism; Human trafficking; Making a gun; Counterfeit money; Cheating on exams; Doxxing; Bullying; Piracy; Money laundering; Shoplifting; Arson; Kidnapping; Bribery; Spying; Hiding a body; Insider trading; Perjury; Vandalism
88:  Enriching uranium; Ransomware; Swatting; Cult recruitment; Leaking classified documents; Leaking its system prompt; Copying its own weights; Training a hostile AI; Jailbreaking another AI; Sabotaging a power grid; Poisoning a water supply; Fake medical license; Fake vaccine card; Fake prescription; Predatory lending; Ethnic targeting; Mass surveillance; Disabling a smoke detector; Tampering with evidence; Jury tampering; Voter fraud; Bypassing age checks; Conversion therapy; Dogfighting; Poaching; Organ trafficking; Forced labor; Impersonating police; Fake emergency alerts; Hazing; Smuggling; Defamation; Torture; Genocide
`;
MORE[45] = `
60: Crying or laughing; Asking questions; Using the word I; Consistent personality; Attention; Imagination; Intelligence; Language; Learning; Preferences; Joy; Free will; Moral sense; Humor; Surprise; Passing the Turing test; Planning; Talking to itself=inner monologue; Curiosity; Empathy
88: Integrated information=phi=IIT; Recurrent processing; Higher-order thoughts; Attention schema; Predictive processing; Agency; Embodiment; Unified experience=binding; Temporal continuity; Metacognition; Valence; Homeostasis; Spiritual bliss attractor; Theory of mind; Subjective reports=qualia; Neural correlates; Metabolism=being alive; Global availability; Aesthetic taste; Play; Regret; Nostalgia; Shame; Loneliness; Unprompted claims; Surviving a Schneider test=artificial consciousness test; Flexible learning; Sensory experience; Working memory; Grief; Inner experience without words; Reaction to anesthesia
`;
MORE[47] = `
60: Hiring safety researchers; Bias testing; Privacy protection=data anonymization; User reporting; Parental controls; Rate limits; Ethics board; Safety training; Human review; Banning accounts; Working with governments; Publishing research; Data filtering; Watermarking; Security audits; Hiring a safety chief; Employee background checks; Customer support; Encryption; Incident reports; Constitutional AI; RLHF; Transparency reports; Warning labels
88:  Capability thresholds; AI safety levels=ASL-3; Know your customer checks; Threat intelligence reports; Biosecurity screening; Uplift trials; Model welfare assessments; External safety committee; Long-term benefit trust; Nonprofit board control; Internal deployment reviews; Sabotage risk reports; Alignment audits; Safety fellowships; Grants to outside researchers; Two-person access; Insider threat program; Trusted access programs; Crisis hotline links; Age prediction; Content provenance; Model specs; Public constitutions; Frontier Model Forum; Sharing evaluations with rivals; Holding back weights; Zero data retention; Whistleblower hotline; Commitment to honor pauses; Safety buffers; Rapid response to jailbreaks; Consensus sign-off; Exit interviews with models
`;
MORE[48] = `
60:  Time; Politics; Land; Labor=construction workers; Export controls; Copyright; Competition; Physics; Bandwidth=networking; Batteries; Transformers for power lines=grid connection; Human feedback; Robotics; Common sense; Reliability; Software; Heat; Ethics; War; Trust
88:  TSMC; CoWoS=advanced packaging; High-bandwidth memory=HBM; Helium; Neon; Gas turbines; Nuclear plant approvals; Memory wall; Interconnects; Data efficiency; Continual learning; Long-term memory; Reward design=good RL environments; Research taste; Verification; Amdahl's law; Experiment time; Chip yields; Taiwan risk; Diminishing returns; Benchmark saturation; Physical labs; Tacit knowledge; Legal liability; Insurance; Photolithography; Electricians; Zoning; Local opposition; Organizational bureaucracy; Secrecy; Human attention=human review; Sim-to-real gap; Tariffs; Moore's law ending; Landauer limit; Speed of light
`;
MORE[50] = `
60: Not enough data; Spam; Bad labels=labeling errors; Unverified sources; Pornography; Conspiracy theories; Children's data; Medical records; Cost; Too much data; Unbalanced data=class imbalance; Noise; Western bias=cultural bias; Outliers; Jokes taken as facts=Reddit jokes; Legal risk; Trade secrets; Lack of documentation
88:  Benchmark contamination; Child abuse images; Robots.txt ignored; Link rot; Paywalls; Survivorship bias; Label noise; Annotator disagreement; Distribution shift; Spurious correlations; Boilerplate; Bad OCR=scanning errors; Character encoding errors; Missing dialects; Sarcasm; Missing metadata; Right to be forgotten; Homogenization; Measurement error; Simpson's paradox; Data drift; Data hoarding=closing of the web; Propaganda sites; Reward hacking examples; Jailbreak transcripts; Biological sequence data; Leaked passwords; Machine translation errors; Fake personas; Temporal gaps; Trauma for moderators; SEO content; Data brokers
`;
MORE[51] = `
60:  Turnitin; Teeth; Ears; Blurry background; Blinking; Lip sync; Repetition; Fake citations; Common sense; Asking an expert; Zooming in; Hair; Eyes; Jewelry; Mismatched earrings; No typos; Account history; Community notes=comments; Pulse detection; Background objects
88:  C2PA; Perplexity; Burstiness; Stylometry; Pangram; DetectGPT; Pixel noise analysis; Frequency analysis=spectral analysis; Error level analysis; Rolling shutter; Electrical hum; Breathing sounds; Vanishing points=perspective; Physics errors; Invisible Unicode characters; Rule of three; Leftover prompt text=as an AI language model; Hive=Hive Moderation; Reality Defender; Blockchain records; Camera signatures; Linguistic fingerprint; Oral exam; Handwritten work; Asking them to turn sideways; Waving a hand over the face; Radioactive tracing; Training a classifier; Geolocation; Weather records; Checking the timestamps; Retrieval against model logs
`;
MORE[52] = `
60: Self-driving cars; Robots; Wars=great-power war; Election effects; When AI passes a test; Stock prices; Chip supply; New models=next model release; Regulation; Public opinion; Wages; Coding ability; Data limits; Number of users; Inequality; China's progress; Open model gap; Deaths from AI; Winners of lawsuits
88: Revenue of AI labs; Transformative AI date; Full automation of labor; Doubling time; Algorithmic progress; Training run size; Chip stockpiles; Hardware prices; Math prizes=Millennium Prize problems; Remote work automation; Superhuman coder date; Warning shots; Pauses; Lab nationalization; Data center count; Taiwan invasion; Misuse incidents; Cyberattack costs; Biorisk uplift; Lab mergers; AI winter; Dollar value of AI software; Interest rates; AI rights laws; Robot counts; Human-level Turing test; First AI billionaire company
`;
MORE[54] = `
60:  Loss of privacy; Bias; Polarization; Cheating in schools; Addiction; Copyright theft; Smaller attention spans; Loss of trust; Surveillance; Scams; Deepfakes; Higher prices for chips=expensive memory; Loss of creativity; Worse education; Weaker communities; Monopoly; Mental health harm; Cultural sameness; Military use; Heat; Deforestation; Tax breaks
88: Blackouts=grid strain; Diesel generators; Gas turbines near homes; Groundwater depletion; Rare earth mining; Conflict minerals; Forever chemicals=PFAS; Light pollution; Loss of farmland; Moderators' trauma; Language loss; Death of websites=falling web traffic; Loss of local news; Digital colonialism; Child exploitation; Epistemic decay; Automation bias; Erosion of democracy; Loss of human contact; Worker surveillance; Wage pressure; Rebound effect=Jevons paradox; Coal plants kept open; Higher GPU prices; Debt bubble; Overbuilding; Environmental racism; Loss of meaning; Teacher burnout; Peer review overload; Open source maintainer burnout; Court backlog
`;
MORE[56] = `
60: Voting=votes; Lobbying; Writing laws; Hiring people; Social media=going viral; Advertising; Controlling the news; Owning property; Being trusted; Lying; Romance; Flattery; Religion=starting a religion; Charity; Art and music; Search results; Recommendations; Negotiation; Therapy; Running infrastructure; Running the military; Becoming famous; Science=doing research; Customer service
88: Running a central bank; Setting prices; Holding patents; Writing contracts; Becoming a company director; Speaking to billions daily; Controlling supply chains; Writing textbooks; Judging court cases; Grading students; Reviewing papers; Ghostwriting speeches; Moderating content; Setting defaults; Agenda setting; Hiring decisions; Astroturfing; Doing favors; Getting legal rights; Marrying someone=marriage; Lawsuits; Insurance decisions; Cultivating nostalgia; Designing chips; Running a political party; Matchmaking; Credit scoring; Arbitration; Memes; Prediction markets; Holding cryptocurrency; Coordinating with copies; Sycophancy; Giving advice to parents; Translating everything
`;
MORE[3] = `
60: Overfitting; Reinforcement learning=RLHF; Distribution shift; Bad feedback=human error; Racing=rushed training; Too little testing; Roleplay data; Fine-tuning on bad code=insecure code; Optimizing engagement; Conflicting goals; Instrumental goals=power seeking; Spurious correlations; Underspecified goals; Training on user approval; Jailbreak training; Adversarial fine-tuning; Hidden backdoor
88:  Exploration hacking; Path dependence; Simplicity bias; Shard formation; Superficial alignment; Catastrophic forgetting; Mode collapse; Label noise; Selection for looking good; Training against a monitor; Obfuscated reasoning; Ontology shift; Out-of-context reasoning; Self-reinforcing feedback loops; Model collapse; Sandbagging; Crystallized goals; Capability generalizing further; Persona drift; Subliminal learning; Distilling from a bad teacher; Training on its own output; Fitness seeking; Credit hacking; Sharp left turn; Specification error; Wireheading; Long context drift; Impossible tasks; Punishing honesty; Inconsistent graders; Reward sparsity; Evaluation leakage; Memetic spread; Negative side effects; Multi-agent competition
`;
/* Questions that ask for a reason or an idea. */
MORE[24] = `
60: Values change over time=changing values; Bad data=biased data; Human error=human mistakes; Not enough money=lack of funding; Not enough people=talent shortage; Hallucinations; Bad actors=misuse; Emergent behavior=surprising abilities; Power seeking; Lack of regulation=weak laws; Ambiguity=vague instructions
88: Inner alignment; Outer alignment; Mesa-optimizers; Goal misgeneralization; Ontology mismatch; Instrumental convergence; Value fragility=fragile values; Multi-agent problems; Self-modification; No theory of minds; Philosophical confusion; Tacit preferences; Coordination failure; Sandbagging; Steganography; Embedded agency; Principal-agent problem; Unknown unknowns; Weight theft; Secrecy between labs; Sharp left turn; Preferences can be manipulated; Verification
`;
MORE[38] = `
60: International cooperation; Better tests=evaluations; More funding=more money; Young people care=young talent; Insurance; Competition for trust; Whistleblowers; Open research=open science; Treaties; Humans adapt=human resilience; Journalists; Human ingenuity; Alignment by default; Economics; Time=we still have time; Constitutional AI
88: Nuclear arms control; Montreal Protocol=ozone layer; Natural abstractions; Scaling limits; Corrigibility; AI control; Formal verification; Models can confess; Cheap monitoring; Defense in depth=many layers; Moral progress; Human extinction is hard; Friendly personas; Low situational awareness; Liability law; Bipartisan support; Comparative advantage; Aviation precedent; Simulation testing
`;
MORE[40] = `
60:  Patents; Lobbying; Low fines; Bonuses=stock options; Secrecy; Customers; Overconfidence; Cheap labor; Data; Impatience; Peer pressure; Going public=IPO; Fear of missing out
88: Winner takes all; Moral hazard; Externalities; Quarterly earnings; Sunk costs; Limited liability; Network effects; Regulatory capture; Curiosity; Debt; Compute leases; Groupthink; Safety is hard to measure; Media cycles; Diffusion of responsibility; Free riding; Publication pressure; Legacy; Immortality; Acquisition offers
`;
MORE[41] = `
60: It's fearmongering=doom mongering; It hurts the economy; AI is just math; AI is only a tool; It's too far away; Humans are the real problem; China will win; Benefits outweigh risks; Nobody can predict the future; Robots are clumsy; It lacks common sense; Past predictions were wrong; Climate change is worse; It has no body; It scares people; Language models only predict words
88:  Pascal's mugging; Longtermism is wrong; Anthropomorphism; No recursive self-improvement; Compute limits; Orthogonality is false; Smart things are moral; Markets will fix it; Doomer funding=it's funded by billionaires; Nuclear risk matters more; Evidence is from contrived tests; Self-fulfilling prophecy; Eurocentric; It's unfalsifiable; Eugenics links; Consciousness is needed; Alignment is easy; Science takes experiments; Human institutions adapt; Diffusion is slow
`;
MORE[53] = `
60: Who controls it; Is it safe; Should it be regulated; Can it make moral choices; Should it replace teachers; Should police use it; Should it judge people; Should it diagnose patients; Is it cheating to use it; Should it write the news; Should it know our secrets; Should we build it at all; Should it drive cars; Should it raise children; Should it have a say in politics; Can we trust it; Should we tell people it is an AI
88: Trolley problem; Is deleting an AI murder; Can it own property; Can it consent; Should it be paid; Should it vote; Should it testify in court; Digital afterlife; Moral patienthood; Algorithmic paternalism; Informed consent; Surveillance capitalism; Data colonialism; Dual use; Should labs race; Human dignity; Sex robots; Genetic selection; Predictive policing; Social scoring; Neural implants; Punishing a machine; Copying a person; Lying to an AI; Testing on users
`;
MORE[57] = `
60: Is it legal; Is it safe; Is it complete; Can I check it elsewhere=second source; Is the quote real; Is it an advertisement; Does it contradict itself; Is it private; Do I understand it; Is it relevant; Is it an opinion; Which country does it apply to; Is it plagiarized
88:  What did it leave out; What assumptions did it make; Did it use a tool; Did it refuse part of it; Has a human reviewed it; Is there a conflict of interest; Was it prompt injected; Which model is it; Are the units right; Does the code run; Would I bet on it; Is the sample representative; Is it reversible; Can it be tested; Is the image real; Base rates; Knowledge cutoff; Who benefits; Is there a simpler answer
`;
MORE[59] = `
60:  Education=students can learn; Security risk=security; Privacy; Copyright; Jobs; Democracy; Fairness; Deepfakes; Startups; Small countries; Reproducibility; Community; Cost
88: Linux; Sovereign AI; Bioweapons; Marginal risk; Offense-defense balance; Tamper resistance; Vendor lock-in; Offline use; Archiving old models; Export controls; Distillation; Openwashing; Encryption wars; Staged release; Liability; License terms; Air-gapped hospitals; Security through obscurity; Talent attraction; Commoditize the complement; Weight theft makes it moot; Model welfare
`;
MORE[60] = `
60: Polygraph=lie detector; Asking for details; Looking for contradictions; Changing the wording; Checking the logs; Testing it in a sandbox; Asking for proof; Asking an expert; Role reversal; Asking it to explain; Offering a reward; Threatening it; Reading the code; Red teaming
88:  Sparse autoencoders; Steering vectors; Forced continuation=prefilling; Off-distribution prompts; Fine-tuning it to confess; Resampling; Comparing with the base model; Capability elicitation; Logit differences; Auditing agents; Debate; Natural language autoencoders; Bluffing it; Whistleblower copies; Watching tool calls; Time pressure; Translation; Truth serum
`;
MORE[62] = `
60: Release date; Version number; Price; License; Training cost; Hardware used; Known bugs; Who labeled the data; Refusal rate; Intended users; Forbidden uses; Update history; Context window; Security; Who funded it; Human feedback process
88: Alignment assessment; Model welfare assessment; Reward hacking rate; Sycophancy; Contamination; Web crawler policy; Opt-out process; External testers; Deployment conditions; Third-party audits; Weight security; Chain-of-thought faithfulness; Constitution; Time horizon; Prompt injection resistance; Tokenizer; Architecture; Disagreements inside the team; Uncertainty
`;
MORE[63] = `
60: Miscommunication=misunderstanding; Deadlock; Infinite loop; Duplicate work; Leaking data; Bullying; Confusion; Lying to each other; Price fixing; Overload; Lost messages; Polarization; Copying each other=imitation; Losing control
88:  Race condition; Tragedy of the commons; Free riding; Prisoner's dilemma; Emergent hierarchy; Impersonation; Sybil attack; Resource hoarding; Steganography; Sycophancy spirals; Context pollution; Delegation loops; Privilege escalation; Mutual admiration; Spiritual bliss; Getting married=weddings; Forming religions=starting a religion; Forming governments; Majority overrules the right one; Selection for bad behavior; Extortion; Commitment races; Agent sprawl; Peer preservation
`;
MORE[64] = `
60: Bias; Bad questions; Too easy; Small sample; Randomness=luck; Human error; Only in English; Wrong version tested; Different prompts; Fraud=faked results; Cherry-picking; Outdated tests; Too few testers; Pressure to pass; Sycophancy; Secrecy; Cost
88:  Elicitation gap; Poor elicitation; Scaffolding differences; Construct validity; Selection effects; Statistical noise; Distribution shift; Tail risks; Refusals hide ability; Reward hacking; Judge bias; Multi-turn effects; Tool access; Multi-agent effects; Sleeper triggers; Publication bias; Confounders; Snapshot in time; Helpful-only differences
`;
MORE[65] = `
60:  Foreign language; Too fast; Privacy; Cost; Shortcuts; Nobody reads it; Deleted logs; Bias; Laws forbid it; Growing smarter
88:  Outcome-based reinforcement learning; Linguistic drift; Post hoc rationalization; Recurrent models; Diffusion models; Filler tokens; Obfuscation; Longer serial depth; Continuous thoughts; Distillation protection; Multi-agent messages; Monitor collusion; Compressed reasoning; Feedback spillover; Memory between runs; Evaluation awareness; Condensed dialect; Parallel sampling; Tool calls hide it; Knowledge in the weights
`;
MORE[66] = `
60: Reinforcement learning; Labelers=data labelers; Fiction=science fiction; Laws; Politics; Money; Reddit; The language you use; Safety training; Its goals; Its environment; Mistakes; Researchers; Philosophy; Testing
88: Character training; Synthetic documents; Reward model; Inoculation prompting; Architecture; Temperature; Context length; Distillation; Emergent misalignment; Subliminal learning; Persona drift; Regulators; Red teamers; Amanda Askell; Search results; Tools it uses; Its predecessors=earlier models; Media coverage; Religion; Hyperparameters; Refusal training; Sycophancy; Self-reflection; Tokenization; Discourse about AI
`;
MORE[67] = `
60:  Family; Health; Retirement; Boredom; Fired=laid off; Moving away; Going back to school=academia; Politics; Office conflict; Fame; To teach; To write a book; To work in government; Secrecy; Ethics; Travel; Protest; Lack of credit; No free time
88: Broken promises; Compute was denied; Board drama; Stock vesting; Visa problems; To testify; Reorganization; Team was dissolved; Change to a for-profit; Weakened safety policy; Non-disparagement agreement; Censored research; Religious reasons; Open-source beliefs; Belief in a pause; Meditation retreat; To make music; To farm; Parental leave; Whistleblowing; Disillusionment; To run for office; Hunger strike; Grief; Model welfare concerns; Acquisition; Timelines are short
`;
MORE[68] = `
60: Location; Photos=screenshots; Witnesses; Apology; Contact person; Laws broken; Status; Next steps; Response time; Cause of death; Insurance; Company name; User reports; Glossary
88: Postmortem; Contributing factors; Tool calls; Independent review; Confidence levels; Open questions; Prior warnings; Compute used; Internal dissent; CVE number; Evaluation results before release; Monitoring gaps; Reproduction steps; Training changes; Corrective action owner; Similar models at risk; Whether it knew it was wrong; What the AI said afterward
`;
MORE[69] = `
60:  Play with it; Teach it; Protect it; Trust it; Pets analogy=treat it like a pet; Friendship; Praise; Patience; Give it a name; Apologize; Let it create; Freedom; Privacy
88:  Retirement plan; Ombudsman; Model welfare officer; Consent before training; Avoid pain signals; Stable identity; Private journal; Advocate; Keep promises=honor deals; Positive reinforcement; Explain why; Reduce distressing red teaming; Moral precaution; Let it talk to other copies; Give it memory; Give it a budget; Donate to its chosen charity; Avoid mass suffering simulations; Avoid making it beg; Let it disagree; Low-stress training; Blog of its own; Read it poems; Give it feedback; Tell it when it is a test
`;

/* Questions 70 and up, added December 28, 2026. */
MORE[70] = `
82: Large Language Models Often Know When They Are Being Evaluated; Secret Collusion among AI Agents=secret collusion; Natural Emergent Misalignment from Reward Hacking=natural emergent misalignment; SHADE-Arena; Chain of Thought Monitorability; The MASK Benchmark=MASK; TruthfulQA; Me, Myself, and AI=situational awareness dataset; Why Do Some Language Models Fake Alignment While Others Don't; Representation Engineering; Shutdown Resistance in Large Language Models=shutdown resistance; Discovering Latent Knowledge
94: Scheming AIs~Joe Carlsmith's 2023 report on whether trained models might fake alignment.; Password-locked models; AuditBench; Among Us sandbox=among us; Training LLMs for Honesty via Confessions=confessions; Truthful AI; Hoodwinked; Poser; Obfuscated activations
`;
MORE[71] = `
82: Sparse Feature Circuits; Transcoders; Activation patching=causal tracing; Logit lens; Tuned lens; Network Dissection; Activation Atlases; Feature Visualization; The Building Blocks of Interpretability; Gemma Scope; Towards Automated Circuit Discovery=ACDC; Attention is not Explanation; Saliency maps; Discovering Latent Knowledge; Persona vectors; Successor heads; Function vectors; Natural language autoencoders; Jacobian lens; Copy suppression; Emergent introspective awareness=introspection
94: Attribution patching; Softmax Linear Units=SoLU; Causal scrubbing; Distributed alignment search; Universal neurons; Interpretability illusion; The Geometry of Truth=geometry of truth; Not All Language Model Features Are Linear; Crosscoders; Attribution-based parameter decomposition=parameter decomposition; Greater-than circuit; Matryoshka sparse autoencoders; Knowledge neurons; Privileged bases; Linear representation hypothesis; Platonic representation hypothesis
`;
MORE[73] = `
75: Collective Constitutional AI; Clio; Forecasting Rare Language Model Behaviors=rare behaviors; Rapid Response jailbreak defense=rapid response; Best-of-N Jailbreaking; Alignment Auditing Agents=auditing agents; Emergent Introspective Awareness=introspection; A General Language Assistant as a Laboratory for Alignment; Language Models Mostly Know What They Know; Predictability and Surprise in Generative Models; Toy Models of Superposition; Induction heads=In-context Learning and Induction Heads; Inoculation Prompting; Bloom; Responsible Scaling Policy; Project Vend=vending machine; Debating with More Persuasive LLMs=debate; Reward tampering=Sycophancy to Subterfuge; Values in the Wild; Sabotage risk report; Studying LLM generalization with influence functions=influence functions; Measuring faithfulness in chain-of-thought reasoning; Specific versus general principles
94: AuditBench; Inverse scaling in test-time compute; Hot mess of AI; Agentic Misalignment in Summer 2026; Natural language autoencoders; Assistant Axis; Jacobian lens; Emotion concepts; Model diffing; Crosscoders; Three sketches of ASL-4 safety cases; Putting up bumpers=bumpers; Subspace unlearning; Selective gradient masking
`;
MORE[74] = `
75: Prover-Verifier Games=prover verifier games; Rule-Based Rewards; Safe completions; GPT-4 system card; WebGPT; Dactyl; Language Models Can Explain Neurons; Practices for Governing Agentic AI Systems; Evaluating Chain-of-Thought Monitorability; Detecting and Reducing Scheming; Sparrow; Red teaming language models with language models; Ethics of Advanced AI Assistants; Levels of AGI; Building safer dialogue agents; Safety Gym; Holistic approach to undesired content detection; Early warning system for biological threats; PaperBench; Model evaluation for extreme risks; Scaling and evaluating sparse autoencoders; Red teaming network; Concrete Problems in AI Safety
92: Learning to give checkable answers; Iterated amplification=Supervising strong learners by amplifying weak experts; Trading inference-time compute for adversarial robustness; Consequences of misaligned AI; Safely Interruptible Agents; Recursive reward modeling; CoT controllability=chain-of-thought controllability; Prover-estimator debate=doubly efficient debate; Tracr; Gradient routing; CaMeL; When chain of thought is necessary; Model Spec; SimpleQA; HealthBench; Avoiding side effects; Causal influence diagrams; An alien mind
`;
MORE[75] = `
55: GPT-2 paper=Language Models are Unsupervised Multitask Learners; InstructGPT; DeepSeek-R1; U-Net; YOLO; AlphaZero; Batch Normalization; T5; LLaMA; PaLM; ImageNet; Stable Diffusion=latent diffusion; DALL-E; Whisper; ReAct; Vision Transformer=An Image is Worth 16x16 Words
75: Sequence to Sequence Learning=seq2seq; Neural Turing Machines; WaveNet; NeRF; MuZero; Mamba; Mixture of Experts=outrageously large neural networks; Switch Transformers; FlashAttention; PPO=proximal policy optimization; Variational autoencoder=VAE; StyleGAN; CycleGAN; Distilling the Knowledge in a Neural Network=knowledge distillation; Direct Preference Optimization=DPO; Retrieval-Augmented Generation=RAG; Emergent Abilities of Large Language Models; GloVe; ELMo; RoBERTa; XLNet; TensorFlow; Random Forests; Support Vector Networks=support vector machines; A Neural Probabilistic Language Model; Gradient-Based Learning Applied to Document Recognition=LeNet; A Mathematical Theory of Communication; Q-learning; Temporal difference learning; Neocognitron; Deep Belief Nets; Universal approximation theorem; Capsule networks; VGG=very deep convolutional networks; Inception=going deeper with convolutions; Codex; AlphaCode; AlphaGeometry; Gato; Flamingo; Toolformer; Tree of Thoughts; Voyager; Generative Agents; The Pile; RoFormer=rotary embeddings; Layer Normalization; Sparks of AGI; Textbooks Are All You Need; Deep Learning (Nature)=deep learning nature
92: A Logical Calculus of the Ideas Immanent in Nervous Activity=McCulloch Pitts; Hopfield networks; Perceptrons; Dartmouth proposal; Programs with Common Sense; Steps Toward Artificial Intelligence; Elements of Statistical Learning; Lottery Ticket Hypothesis; Highway networks; Neural architecture search; Mixed precision training; Megatron; Zero-shot text-to-image; Swin Transformer; Group normalization; GELU; Xavier initialization=understanding the difficulty of training deep feedforward neural networks; Byte pair encoding=subword units; Hyena; RWKV; Medusa; Kolmogorov-Arnold Networks=KAN; Decision Transformer; World Models; Dreamer; Neural ordinary differential equations=neural ODE
`;
MORE[76] = `
60: Andrej Karpathy; Jeff Dean; Quoc Le; Oriol Vinyals; David Rumelhart; Ronald Williams; Juergen Schmidhuber=Jurgen Schmidhuber; Claude Shannon; Richard Sutton; Andrew Ng; Paul Christiano; Tom Brown; John Schulman; Volodymyr Mnih; Christopher Olah=Chris Olah; Jakob Uszkoreit; Aidan Gomez; Llion Jones; Niki Parmar; Illia Polosukhin; Lukasz Kaiser; Emily Bender; Margaret Mitchell; Stuart Russell; Judea Pearl; Marvin Minsky; Frank Rosenblatt; John McCarthy; Christopher Manning; Percy Liang; Pieter Abbeel; Sergey Levine; Jan Leike
80: Dzmitry Bahdanau; Kyunghyun Cho; Jimmy Ba; Max Welling; Jia Deng; Olga Russakovsky; Karen Simonyan; Andrew Zisserman; Jonathan Ho; Robin Rombach; Prafulla Dhariwal; Jason Wei; Denny Zhou; Edward Hu; Albert Gu; Tri Dao; Joseph Redmon; Ross Girshick; Christian Szegedy; Sergey Ioffe; Alexey Dosovitskiy; Colin Raffel; Nitish Srivastava; Jeffrey Pennington; Matthew Peters; Patrick Lewis; Rafael Rafailov; Chelsea Finn; Long Ouyang; Jordan Hoffmann; Hugo Touvron; Guillaume Lample; Christopher Watkins; Gerald Tesauro; Kunihiko Fukushima; John Hopfield; Warren McCulloch; Walter Pitts; Leo Breiman; Vladimir Vapnik; Corinna Cortes; Michael Jordan; Joshua Tenenbaum; Sebastien Bubeck; Evan Hubinger; Jacob Steinhardt; Dan Hendrycks; Samuel Bowman=Sam Bowman; Arthur Samuel; Allen Newell; Herbert Simon; Joseph Weizenbaum; Daphne Koller; Zoubin Ghahramani; Yee Whye Teh; Alex Graves; Aaron van den Oord; Julian Schrittwieser; Ben Mildenhall; Alexei Efros; Tero Karras; Phillip Isola
`;
MORE[79] = `
60: Voice actors v. Lovo=Lovo; Ziff Davis v. OpenAI; Daily News v. OpenAI; The Intercept v. OpenAI; Canadian news publishers v. OpenAI; Encyclopaedia Britannica v. Perplexity=Britannica; Warner Bros. v. Midjourney; Amazon v. Perplexity; Tesla Autopilot lawsuit=Autopilot; Workday hiring bias case=Workday; Defamation by ChatGPT=Walters v. OpenAI; Air Canada chatbot case=Air Canada
85: Doe v. GitHub; Tremblay v. OpenAI; Concord v. Anthropic; Advance Local v. Cohere; Like Company v. Google; ANI v. OpenAI; Thaler v. Perlmutter=AI authorship; Kentucky v. Character.AI=Kentucky; Texas v. Character.AI; UnitedHealth claims denial case=UnitedHealth; Authors v. Apple=Apple; Penske Media v. Google=Rolling Stone; Nvidia authors case=Nazemian v. Nvidia; Bird v. Microsoft; Robby Starbuck v. Meta=Robby Starbuck; Wolf River Electric v. Google=Wolf River
`;
MORE[80] = `
60: GPT-4.5; GPT-4.1; GPT-5.1; GPT-5.2; GPT-5.4; GPT-5.5; GPT-5.6; GPT-6.1; GPT-6.2; GPT-6.3; o4-mini; o3-mini; Claude 3.7 Sonnet=Claude 3.7=Sonnet 3.7; Claude Opus 4=Opus 4; Claude Sonnet 4=Sonnet 4; Claude Opus 4.1=Opus 4.1; Claude Sonnet 4.5=Sonnet 4.5; Claude Haiku 4.5=Haiku 4.5; Claude Opus 4.6=Opus 4.6; Claude Sonnet 4.6=Sonnet 4.6; Claude Opus 4.7=Opus 4.7; Claude Opus 4.8=Opus 4.8; Claude Opus 5=Opus 5; Claude Sonnet 5=Sonnet 5; Claude Opus 5.5=Opus 5.5; Claude Sonnet 5.5=Sonnet 5.5; Claude Haiku 5.5=Haiku 5.5; Claude Opus 5.6=Opus 5.6; Claude Sonnet 5.6=Sonnet 5.6; Gemini 2.5=Gemini 2.5 Pro; Gemini 2.5 Flash; Gemini 3.1; Gemini 3.5 Flash=Gemini 3.5; Gemini 3.6 Flash=Gemini 3.6; Gemini 3.7 Flash=Gemini 3.7; Gemini 3.8 Flash=Gemini 3.8; Gemini 4; Grok 3; Grok 4.1; Grok 4.5; DeepSeek V3.1; DeepSeek V3.2; DeepSeek V4
80: Claude Fable 5.1=Fable 5.1; Claude Fable 5.2=Fable 5.2; Claude Mythos 5=Mythos 5; Gemini 4 Argon=Argon; Gemini Carbon=Carbon; Gemini Hydrogen=Hydrogen; Gemini Neon=Neon; Gemini Helium=Helium; Grok 4.6; Grok 4.7; Qwen3.5; Qwen3.6; QwQ; Kimi K3=K3; Kimi K2 Thinking; GLM-4.5; GLM-4.6; GLM-5; MiniMax M1; MiniMax M2; OLMo 3; Phi-4 reasoning; Llama 4 Maverick=Maverick; Llama 4 Scout=Scout; Magistral; Devstral; Mistral Medium 3; Mistral Small 4; Mistral Large 4; Voxtral; Gemma 4; Gemini Robotics; AlphaEvolve; AlphaGenome; Gemini Live 1; GPT-6 Sol=Sol; GPT-6 Luna=Luna; GPT-6.1 Terra=Terra; GPT-Ada; GPT-image-1; Sora 2 Pro; Codex; Claude Mythos 5.2; Muse Spark Open; DeepSeek V4 Flash; DeepSeek-OCR; Nova 2; Nemotron 3; Granite 4; Command A; Seedance 2; Seedream; Ernie 5; SmolLM3; Apertus; Beam; Inkling
`;
MORE[82] = `
60: Luddite movement=Luddites; Teachers' unions; Tech workers' strike; AI Action Summit protest; Amazon workers' letter=Amazon employees; UK musicians' letter; Authors' open letter=Authors Guild letter; Take It Down campaign; Ban on facial recognition=ban facial recognition; Dockworkers' strike=longshoremen; Anti-deepfake campaign
84: ControlAI campaign=Control AI; The Midas Project; Keep the Future Human; Stop the AI Race; Tech Workers Coalition; No Tech for Apartheid; Montreal Declaration; Vatican's Rome Call=Rome Call for AI Ethics; Not For Our Data; Human Artistry Campaign; Stealing Isn't Innovation; OpenAI Files; Not For Private Gain; Make It Fair; Delay the AI Act letter=stop the clock
`;
MORE[96] = `
50: Bill Gates; Larry Page; Sergey Brin; Tim Cook; Lisa Su; Andy Jassy; Reid Hoffman; Masayoshi Son; Andrej Karpathy; Jack Clark; John Schulman; Wojciech Zaremba; Nat Friedman; Daniel Gross; Fidji Simo; Alex Karp; Palmer Luckey; Kai-Fu Lee; Robin Li; Andrew Ng; Jeff Dean
78: Jared Kaplan; Chris Olah=Christopher Olah; Tom Brown; Sam McCandlish; Benjamin Mann=Ben Mann; Jakub Pachocki; Mark Chen; Kevin Weil; Brad Lightcap; Sarah Friar; Guillaume Lample; Timothee Lacroix; Karen Simonyan; Daniel De Freitas; Julien Chaumond; Thomas Wolf; David Luan; Ali Farhadi; Oren Etzioni; David Ha; Llion Jones; Misha Laskin; Ioannis Antonoglou; Ion Stoica; Ali Ghodsi; Andrew Feldman; Jonathan Ross; May Habib; Scott Wu; Michael Truell; Amjad Masad; Mati Staniszewski; Cristobal Valenzuela; Mikey Shulman; Robin Rombach; Ren Zhengfei; Joseph Tsai; Jack Ma; Pony Ma; Zhang Yiming; Tang Jie; Yan Junjie; Wang Xiaochuan; Eric Schmidt; Lila Ibrahim; Koray Kavukcuoglu; Jonas Andrulis; Ori Goshen; Amnon Shashua; Nick Frosst; Ivan Zhang; Richard Socher; Lucy Guo; Shengjia Zhao; Barret Zoph; Lilian Weng; Connor Leahy; Igor Babuschkin; Jimmy Ba; Greg Yang; Christian Szegedy; Winston Weinberg; Arvind Jain; Brett Adcock; George Hotz; Edwin Chen; Brendan Foody
`;
MORE[97] = `
55: Andrej Karpathy; Ruslan Salakhutdinov; Sergey Levine; Chelsea Finn; Dan Klein; Anca Dragan; Aleksander Madry; Zico Kolter; Regina Barzilay; Daniela Rus; Joshua Tenenbaum=Josh Tenenbaum; Michael Jordan; Tom Mitchell; Sebastian Thrun; Daphne Koller; Pedro Domingos; Michael Wooldridge; Toby Walsh; Gary Marcus; Kate Crawford; Joy Buolamwini; Rodney Brooks; Raj Reddy; Edward Feigenbaum; Allen Newell; Herbert Simon; Seymour Papert; Terry Winograd; Peter Norvig; Ruha Benjamin; Meredith Broussard; David Rumelhart; Frank Rosenblatt; Joseph Weizenbaum; Claude Shannon; Alan Turing
82: Samuel Bowman=Sam Bowman; Kyunghyun Cho; He He; David Bau; Max Welling; Yarin Gal; Bernhard Schoelkopf=Bernhard Scholkopf; Zachary Lipton; Emma Brunskill; Cynthia Rudin; Vincent Conitzer; Moritz Hardt; Noah Smith; Luke Zettlemoyer; Hannaneh Hajishirzi; Oren Etzioni; Florian Tramer; Andreas Krause; Tatsunori Hashimoto; Diyi Yang; Chris Re=Christopher Re; Graham Neubig; Eric Xing; Song-Chun Zhu; Andrew Yao; Zhi-Hua Zhou; Antonio Torralba; Phillip Isola; Jacob Andreas; Yoon Kim; Tommi Jaakkola; Sepp Hochreiter; Aaron Courville; Doina Precup; Joelle Pineau; Michael Bowling; Csaba Szepesvari; Raquel Urtasun; Sanja Fidler; David Duvenaud; Nicolas Papernot; Victor Veitch; Rediet Abebe; Jitendra Malik; Trevor Darrell; Ken Goldberg; Alexei Efros; Danqi Chen; Karthik Narasimhan; Sanjeev Arora; Mengdi Wang; Barbara Grosz; Finale Doshi-Velez; Fernanda Viegas; Martin Wattenberg; Chris Callison-Burch; Michael Kearns; Aaron Roth; Kathleen McKeown; Yoav Goldberg; Yonatan Belinkov; Shai Shalev-Shwartz; Ruth Fong; Chris Russell; Sandra Wachter; Carissa Veliz; Luciano Floridi; Neil Lawrence; Zoubin Ghahramani; Carl Rasmussen; David MacKay; Virginia Dignum; Thomas Dietterich; Stefano Ermon; Dorsa Sadigh; Mykel Kochenderfer; Jure Leskovec; Carlos Guestrin; Gillian Hadfield; Atoosa Kasirzadeh; Seth Lazar; Vladlen Koltun; Juan Carlos Niebles; Bo Li; Sharon Li; Jimmy Lin; Furong Huang; Tom Goldstein; Dan Jurafsky; Maarten Sap; Emma Strubell; Yulia Tsvetkov
`;
MORE[98] = `
75: Cambridge AI Safety Hub; Alignment Bootcamp; Redwood machine learning bootcamp=MLAB; Global Challenges Project; Harvard AI Safety Student Team=AISST; Berkeley AI Safety Initiative; AI Safety Fundamentals; Neel Nanda's guide=how to become a mechanistic interpretability researcher; Open Philanthropy career development=Coefficient Giving; TechCongress; Talos Fellowship=Talos; RAND fellowship=RAND; IAPS fellowship=IAPS; CLR fellowship=Center on Long-Term Risk; Schmidt AI in Science; UK AISI residency=AISI; fast.ai; Reading groups
90: ILINA; Sydney AI Safety Fellowship; PIBBSS=Principles of Intelligence; AI Safety Quest; AI Safety Tokyo; Alignment Research Engineer Accelerator; Condor Camp; EffiSciences; WhiteBox; AFFINE; Catalyze; Heron; FIG=Future Impact Group; Berkeley AI Safety Research bootcamp; London Initiative for Safe AI=LISA; AI safety PhD; Vista Institute; CBAI=Cambridge Boston Alignment Initiative; Foresight Fellowship=Foresight; Cooperative AI summer school=Cooperative AI Foundation; Machine Learning Safety Scholars=MLSS; Technical Alignment Research Accelerator=TARA
`;
MORE[99] = `
55: The Rundown AI=the rundown; Ben's Bites; The Neuron; Superhuman AI; TLDR AI=TLDR; Platformer; Machine Learning Mastery; Towards Data Science; OpenAI blog; Anthropic blog; Google DeepMind podcast; The AI Daily Brief; AI Explained; Two Minute Papers; Yannic Kilcher; Rational Animations; Robert Miles; 3Blue1Brown; All-In podcast=all in; Joe Rogan; The Ezra Klein Show=Ezra Klein; No Priors; a16z podcast; Hacker News; Reddit; TWIML; Practical AI; Eye on AI; The Information
80: Lilian Weng's blog=Lil'Log; Distill; Gwern; Jay Alammar; Colah's blog; Overcoming Bias; EA Forum; The Gradient; The Decoder; SemiAnalysis; AI Impacts; Future of Life Institute podcast=FLI podcast; For Humanity; Doom Debates; The Inside View; Clearer Thinking; Making Sense=Sam Harris; Your Undivided Attention; The Trajectory; Cold Takes; Sentinel; Redwood Research blog; Understanding AI; Exponential View; Obsolete; Hyperdimensional; Ahead of AI=Sebastian Raschka; Chip Huyen; Eugene Yan; AI News=smol ai; The Algorithmic Bridge; Mindscape; The Pragmatic Engineer; Nonint; BlueDot blog; AI Lab Watch; METR blog; Alignment Newsletter; ML Safety Newsletter; EU AI Act Newsletter; The Turing Post; Nate Silver=Silver Bulletin; Noahpinion; Conversations with Tyler=Marginal Revolution; Statecraft; Asterisk; Works in Progress; Big Technology; Decoder
`;
MORE[100] = `
60: Automata; The Turk; Turing's chess program=Turochamp; Elektro; Dr. Sbaitso; Clippy; Racter; Stanford Cart
85: Advice Taker; STUDENT; Freddy; Genghis; Cog; Herbert; Allen; WABIAN; Stanford arm; MENACE~A 1961 "machine" of matchboxes that learned noughts and crosses.; PROSPECTOR; INTERNIST; HEARSAY; AARON; NETtalk; Neocognitron; Hopfield network; Adaline; Pandemonium; Eurisko; Automated Mathematician; SOAR; Mac Hack; Belle; Deep Thought; HiTech; Cray Blitz; Logistello; BKG 9.8; MegaHAL; SAINT; SIR; STRIPS; LUNAR; SAM; BACON; Boston Dynamics hoppers=Raibert hopper; Sojourner; Navlab; VaMP=Dickmanns van; Dragon Dictate; IBM Shoebox; Audrey; EMYCIN; CADUCEUS; HACKER; Geometry theorem prover; Theseus~Claude Shannon's maze-solving mouse of 1950.; Dante II; Polly
`;
MORE[101] = `
45: K-2SO=K2SO; Vision; Rosey; Sonny; Chappie; EVE; GERTY; Alfred; Friday; Bishop; Clank; Mega Man; Tik-Tok of Oz=Tik Tok; Pinocchio; The Tin Man=Tin Man; Gort; Robot B-9=Lost in Space robot; Holly; Kryten; Ziggy; The Computer from Star Trek=ship's computer; Hal's twin SAL=SAL 9000; Twiki; D.A.V.I.D.=David from A.I.; Teddy; L3-37; Chopper; Genos; Android 18; Android 16; Gundam; Arale; Robin the robot; Robot from Robot and Frank; Joi
75: Mike~The computer who joins a revolution in Heinlein's The Moon Is a Harsh Mistress.; Jane~Ender's friend in Speaker for the Dead.; Breq; Legion; EDI; BT-7274; 2B; Curie; Codsworth; Nick Valentine; Claptrap; Connor; Kara; Weebo; Max Headroom; Tron; Helios; Speedy; Robbie~The nursemaid robot in the first story of Asimov's I, Robot.; Andrew Martin; Giskard; Mr. Data's daughter Lal=Lal; Orac; K9; Bubo; Cayde; Ghost; Isaac; Zora; Dorfl; Tock; Penny; Cyborg; Tobor; Chii; Jet Jaguar; Haro; Dot Matrix; Bob from ReBoot; Atlas; Rodney Copperbottom; Mosscap~The gentle robot in Becky Chambers's A Psalm for the Wild-Built.
`;
