
"use strict";
/* ============================================================
   Dialogue data (English). Array lengths match the Japanese data,
   so switching language mid-round re-renders the same lines.
   Spots: 0 = right hand, 1 = left hand, 2 = hair. {spot} fills in.
   ============================================================ */
var EN_DATA = {
  spotNames: ["right hand", "left hand", "hair"],
  spotLabels: ["Right hand", "Left hand", "In her hair"],
  contentNames: { key: "Key", empty: "Empty", trap: "Trap" },
  moodNames: { careless: "Careless", guarded: "Guarded", clingy: "Clingy" },
  moodTendencies: { careless: "loose", guarded: "on guard", clingy: "close" },
  moodRules: {
    careless: "Eyes → key / avoids → key / stops a fake pick → key",
    guarded: "Eyes avoid the key / avoids → key / stops a fake pick → trap",
    clingy: "Eyes → key / avoids → trap / stops a fake pick → trap"
  },
  moodIntros: {
    careless: [
      "(She yawns hugely, her fists loose and lazy)\nHaah... Where did I hide the key again? ...Kidding, I remember. One of my hands, or my hair. Guess.",
      "(She rubs her sleepy eyes and leans on the table)\nI'm sleepy today... But I hid the key. Right hand, left hand, or in my hair. Take a guess.",
      "(Stifling a yawn, she holds out her fists loosely)\nSigh... Think I'm off my guard? ...You can think that. The key is in one of three places.",
      "(Half-closing her eyes, she rests her loose fists on the table)\n...I'm sleepy. But I hid the key. Right hand, left hand, or in my hair. ...Go on, guess. I'm awake.",
      "(Yawning, she flexes her fingers lazily)\nHaah... My head isn't working today. ...I remember where the key is. Probably.",
      "(Chin in her hand, she looks at you vaguely)\n...Hey, find it quickly. When we're done, I'm taking a nap. The key is in one of three places.",
      "(Blinking sleepily, her fists have no strength in them)\n...Your face looks blurry. ...Kidding. I hid the key properly.",
      "(She almost flops onto the table, then jerks herself upright)\n...I'm not sleeping. I'm not. The key is in one of my hands, or my hair.",
      "(Rolling her shoulders wearily, she holds out her fists loosely)\nSigh... I might not be able to try my best today. ...That makes it easier for you, right?"
    ],
    guarded: [
      "(Her shoulders are tense, fists clenched tight, eyes sharp)\nYou're not fooling me today. ...The key is in my right hand, my left hand, or my hair. You'd better be ready.",
      "(On guard, she stares straight at you, fists tight)\n...I'm watching your eyes. I'm not leaking where the key is that easily.",
      "(Lips pressed tight, she grips her fists hard)\nI'm serious today. ...Every lie and every truth is calculated.",
      "(Sitting up straight, fists clenched hard, her eyes are sharp)\n...I'm not backing down today. The key is in my right hand, my left hand, or my hair. Try reading me.",
      "(She sits at a distance and stares straight at you)\nWatch how I'm acting closely. ...I've made sure watching won't tell you anything, though.",
      "(Fists tight right down to her fingertips, she sets them on the table)\n...I've mixed lies in with the truth. The key is in one of three places. Don't let me throw you off.",
      "(Brows drawn together, still on guard, she clenches her fists again)\nI'm not going easy on you today. ...Find the key if you think you can.",
      "(Lips pressed tight, she doesn't look away)\n...I can see everything you're looking at. I'm not leaking where the key is.",
      "(Still on guard, she lets out a small breath)\n...I'm not letting my guard down. Right hand, left hand, or hair. Let's test how well you read me."
    ],
    clingy: [
      "(She leans across the table, close, almost grabbing your sleeve)\nHey, stay with me a long time today. ...The key is in my right hand, my left hand, or my hair. I hid it properly.",
      "(She moves closer and stares at you)\n...I was waiting for you to come. Can you find the key? If you do, you can come closer.",
      "(Fiddling with her sleeve, she fidgets her way closer)\nI'm not letting you leave today. ...The key is in one of three places. Go on, look.",
      "(Leaning in, she quietly grabs your sleeve)\nHey, don't let this end too quickly today. ...The key is in my right hand, my left hand, or my hair.",
      "(She moves her seat closer and peers into your face)\n...You came again today. That makes me happy. ...Kidding. Go on, look for the key.",
      "(Tapping the table with her fingertips, she closes the distance)\nHey, hey, pay attention to me. ...The key is in one of three places. Find it, and you can pay me even more attention.",
      "(Fidgeting with her hair, she watches you from close by)\n...It's not time for you to leave yet, right? The key is in one of my hands, or my hair. Take your time looking.",
      "(Tugging your sleeve, she won't let go)\nEven if I win today, stay for one more. ...I hid the key.",
      "(Close enough to press her cheek to yours, she smiles a little)\n...I've memorized how you read me. Do you know where the key is? Get it right and I'll praise you."
    ]
  },
  openingClaims: {
    key: [
      "I'll tell you upfront. The key is in my {spot}. ...Believe me?",
      "The key is in my {spot}. ...Or maybe I'm lying.",
      "Here's a hint. The key is in my {spot}. ...Aren't I nice?",
      "Go on, ask to see my {spot}. The key will come out. Probably.",
      "I'll tell you first. My {spot} has the key. ...If you doubt me, open somewhere else.",
      "My {spot} looks suspicious, doesn't it? That's because the key is there. ...Probably.",
      "I'm honest, you know. The key is in my {spot}. ...Today, at least.",
      "Open my {spot} and it's over. It's the key. ...You've got that I-don't-believe-you face.",
      "One hint only. The key is in my {spot}. ...The rest is up to you.",
      "Want me to show you my {spot}? The key might come out. ...Might."
    ],
    empty: [
      "I'll tell you upfront. My {spot} is empty. Nothing there.",
      "There's nothing in my {spot}. ...Pick somewhere else unless you like wasting your time.",
      "Hint: my {spot} is empty. ...No idea if that's true, though.",
      "My {spot} is empty. Open it and nothing comes out. ...A waste of time.",
      "I'll say it first: there's nothing in my {spot}. ...Aren't I kind?",
      "My {spot} is a miss. Empty. ...Whether you believe me is up to you.",
      "My {spot} will only disappoint you. It's empty.",
      "Hint: my {spot} is empty. ...Think about somewhere else."
    ],
    trap: [
      "I'll tell you upfront. My {spot} is a trap. There's a prank hidden there.",
      "My {spot} is a trap. ...Weird of me to warn you, right?",
      "Consider yourself warned. Leave my {spot} alone, it's a trap. ...Whether you believe me is up to you.",
      "My {spot} is a trap. Open it and you'll get a surprise. ...I warned you.",
      "I'll say it first. There's a prank hidden in my {spot}. ...Believe me?",
      "Leave my {spot} alone. It's a trap. ...I'm the one telling you.",
      "Open my {spot} and you'll lose a heart. It's a trap. ...At your own risk, though.",
      "This isn't a hint, it's a warning. My {spot} is a trap. ...The rest is up to you."
    ]
  },
  feintReactions: {
    stop: [
      "...Wait. Are you seriously opening that?",
      "Oh, hold on. ...No, it's nothing. It's nothing, okay?",
      "...Huh? Did my hand just twitch? You imagined it.",
      "Hey, that doesn't count. ...Think it over one more time?",
      "...Are you sure about that one? Don't blame me if you regret it.",
      "Wait, wait. ...It's weird that I'd stop you, right? ...It's not weird.",
      "...Wait. Are you serious?",
      "Oh, hold on. ...Can we pretend that didn't happen?",
      "...You're opening that one? Really?",
      "Wait, wait. ...It's rare for me to stop you, isn't it?",
      "...Huh? Did you see my hand shake? You imagined it.",
      "Hold on. ...Why don't you think it over a little more?",
      "...You won't regret that one? If not, go ahead.",
      "Oh, wait. ...It's nothing. It's nothing, okay?",
      "...If you really mean to open it, I won't stop you. ...I am stopping you, though."
    ],
    encourage: [
      "Nice, open that one. I recommend it.",
      "Huh, that one? ...Go on, open it already.",
      "Yeah, yeah, that one sounds good. ...I'm rooting for you.",
      "Open it, open it. ...Something fun might come out.",
      "I don't hate that choice. ...Come on, don't hold back.",
      "...Good instincts. Open it.",
      "That one sounds good. Open it.",
      "Huh, that spot? ...Hurry up and open it.",
      "Yeah, go with that one. I'm not stopping you.",
      "Go on, open it. Something fun might happen.",
      "...Good instincts. Come on, don't hold back.",
      "Open that one and you'll feel better. Probably.",
      "Nice. I want to see that too.",
      "...Stop hesitating and open it. I recommend it.",
      "I like that choice. ...Come on, hurry."
    ],
    neutral: [
      "...Huh. Open it if you want.",
      "Oh. ...I'm just watching.",
      "...Go ahead. I'm not stopping you.",
      "Huh, that one. ...I'm not saying anything.",
      "...Do what you want. It's not my problem.",
      "...Huh. Go ahead.",
      "Oh. ...I'm not saying anything.",
      "...Open it if you want. Suit yourself.",
      "Huh, that one. ...Whatever.",
      "...Do what you want. I'm not stopping you.",
      "Oh, really. ...I'm just watching.",
      "...I don't care. Hurry up and decide.",
      "Huh. ...Were you expecting a reaction?"
    ]
  },
  feintGestures: {
    stop: [
      "(She leans forward in a panic)\n",
      "(Her eyes snap to it for a split second)\n",
      "(She clenches her fist tight again)\n",
      "(She suddenly goes quiet)\n",
      "(She almost reaches out in a panic)\n",
      "(She catches her breath and goes stiff)\n",
      "(Her eyes widen for a split second)\n",
      "(She puts a hand on the table and leans in)\n",
      "(She bites her lip and looks away)\n",
      "(She suddenly stops laughing)\n"
    ],
    encourage: [
      "(She laughs a little too loud and nods at it)\n",
      "(Smirking, she holds her fist out to you)\n",
      "(She taps the table, hurrying you along)\n",
      "(Smirking, she jerks her chin at it)\n",
      "(She spreads her hands grandly, as if to say go ahead)\n",
      "(She taps the table, looking delighted)\n",
      "(She holds her fist out toward you)\n",
      "(Eyes narrowed, she's holding back a laugh)\n"
    ],
    neutral: [
      "(She looks away)\n",
      "(Looking bored, she rests her fist on the table)\n",
      "(She looks away and yawns)\n",
      "(She yawns and rests her chin in her hand)\n",
      "(She lets her gaze escape to the ceiling)\n",
      "(Looking bored, she studies her fingertips)\n",
      "(She shrugs and looks away)\n",
      "(She blinks without saying anything)\n"
    ]
  },
  askAnswers: {
    key: [
      "My {spot}? The key is there. ...You asked, so believe me.",
      "Yeah, my {spot} has the key. ...You think I'd lie?",
      "My {spot}, huh. It's the key, the key. ...Open it and see.",
      "...My {spot} is the winner. The key. ...That's all I'm saying.",
      "My {spot} has the key. ...You asked, so believe me.",
      "Yeah, my {spot} is the winner. The key. ...Think I'm lying?",
      "My {spot}, huh. The key is there. ...Why not open it and check?",
      "...My {spot} has the key. That's all. Got a problem with that?",
      "I hid the key in my {spot}. ...Aren't I honest?",
      "The winner is my {spot}. It's the key. ...Pick somewhere else if you don't believe me."
    ],
    empty: [
      "My {spot} is empty. Open it and you'll be disappointed.",
      "Nope, there's nothing in my {spot}. ...Sorry.",
      "My {spot}, huh. It's empty. ...I'm not lying. Probably.",
      "...My {spot} is a miss. Empty. Believe me or not, your call.",
      "My {spot} is empty. There's nothing in it.",
      "Nope, my {spot} is a miss. Empty.",
      "My {spot}, huh. Empty. ...Opening it is pointless.",
      "...There's nothing in my {spot}. Too bad.",
      "My {spot} is empty. I'm not lying. ...Probably.",
      "The miss is my {spot}. It's empty. ...Think about somewhere else."
    ],
    trap: [
      "My {spot} is a trap. Open it and it hurts. ...I warned you.",
      "Yeah, my {spot} is a trap. ...You'll lose a heart, you know.",
      "My {spot}, huh. There's a prank hidden there. ...Open it at your own risk.",
      "...Leave my {spot} alone. It's a trap. Seriously.",
      "My {spot} is a trap. Open it and it might hurt.",
      "Yeah, there's a prank hidden in my {spot}. ...I warned you.",
      "My {spot}, huh. A trap. ...Be ready if you open it.",
      "...Leave my {spot} alone. It's a trap.",
      "My {spot} is a trap. You'll lose a heart.",
      "The trap is my {spot}. ...I was kind enough to tell you."
    ]
  },
  askGestures: [
    "(She answers while touching her earring)\n",
    "(She answers while tugging at her sleeve)\n",
    "(She answers without meeting your eyes)\n",
    "(She answers biting her lip)\n",
    "",
    "(She answers while twirling a lock of hair around her finger)\n",
    "(She answers while tapping the table)\n",
    "(She answers with her eyes narrowed)\n",
    "(She answers with a small laugh)\n",
    "(She answers with a shrug)\n",
    "(She answers staring at her fist)\n",
    "(She answers with her chin in her hand)\n"
  ],
  provokeLeads: [
    "...Huh? You think I'm panicking? I'm not.\n",
    "You're so bad at this. ...I'm totally calm. Totally.\n",
    "Is that supposed to provoke me? ...It's not working. It's not.\n",
    "...Shut up. I know exactly what's going on.\n",
    "Huh, look at you talking big. ...Fine, I'll tell you.\n",
    "...I'm not getting worked up. I'm not, but listen.\n",
    "...Huh? Are you trying to make me angry?\n",
    "Look at you talking big. ...Fine, I'll say it.\n",
    "...Shut up. I'm calm. Calm.\n",
    "Provoking me isn't working. ...It isn't, okay?\n",
    "...You've got a nasty personality. ...So do I, though.\n",
    "Huh, you're relaxed. ...So am I.\n",
    "...I'm not worked up. I'm not, but hear me out.\n",
    "You're the last person I want to hear that from. ...But I'll say it.\n",
    "...Ugh. Fine, I'll tell you. Just a little.\n"
  ],
  provokeSlips: [
    "I told you, leave my {spot} alone. ...Ah.",
    "We're not talking about my {spot}. ...Forget you heard that.",
    "Leave my {spot} alone. I'm not saying why. ...I just said it, didn't I.",
    "...Don't touch my {spot}. ...It's nothing. It's nothing, okay?",
    "If you pick my {spot}, I lose. ...That slipped out.",
    "Pick somewhere else. Anything but my {spot} is fine. ...Ah.",
    "Just don't open my {spot}. ...Ah, forget that.",
    "Don't ask about my {spot}. ...I said it, didn't I.",
    "...Just don't pick my {spot}. The reason is a secret.",
    "Pick anywhere but my {spot}. ...Please. ...Ah.",
    "...Don't look at my {spot}. ...It's nothing, okay?",
    "It'd be a problem if you opened my {spot}. ...That slipped out.",
    "Pick somewhere else. My {spot} is off limits. ...I'm not saying why.",
    "...Stay away from my {spot}. ...Ah, I said too much.",
    "Spare me my {spot}, at least. ...Forget you heard that."
  ],
  provokeVague: [
    "...Provoking me again? I'm used to it. I'm not saying anything.",
    "Yeah, yeah. ...I'm not taking the bait anymore.",
    "...That trick doesn't work anymore. Too bad.",
    "...Provoking me again? That doesn't work on me anymore.",
    "Yeah, yeah, it's not working. ...Too bad.",
    "...I'm tired of hearing you say it like that.",
    "Huh. ...I'm not taking the bait.",
    "...If you've got time to provoke me, use it to think."
  ],
  waitLines: [
    "...Hey, are you done yet? I'm bored.",
    "You're just going to stare? ...You're a weird one.",
    "...Sigh. Just pick one already. ...Wait, did you see where I was looking?",
    "You like waiting? ...I'm bored. Seriously bored.",
    "...What are you looking at? Look at my hands. ...Not my face.",
    "...Hey, still can't decide?",
    "Did you think staying quiet would make me talk?",
    "...Sigh. Bored. Seriously bored.",
    "You like waiting, huh. ...I hate it.",
    "...Say something. I'm bad with silence.",
    "Hey, hurry up. ...You didn't see where I was looking, right?",
    "...Being stared at makes me restless.",
    "Were you thinking about me while you waited? ...Kidding."
  ],
  waitGestures: [
    "(Looking bored, her eyes drift to her {spot})\n",
    "(Touching her earring, she glances at her {spot})\n",
    "(Tapping the table, she sneaks a look at her {spot})\n",
    "(Mid-yawn, her eyes land on her {spot})\n",
    "(Chin in her hand, she glances at her {spot})\n",
    "(Fiddling with her hair, she lets her gaze fall to her {spot})\n",
    "(Stretching with boredom, she looks at her {spot})\n",
    "(Biting her lip, she looks at her {spot} for just a moment)\n",
    "(Her tapping finger stops, and her gaze turns to her {spot})\n",
    "(Meaning to look away, she ends up looking at her {spot})\n"
  ],
  waitHairGestures: [
    "(Fussing with her bangs, her eyes drift to her hair)\n",
    "(Head tilted, she sneaks a look at her hair)\n",
    "(She reaches for her hair, stops, and her gaze lands on her hair)\n",
    "(Pressing the edge of her bangs down, she ends up looking at her hair)\n"
  ],
  waitGuardedGestures: [
    "(Deliberately, she lets her eyes drift to her {spot})\n",
    "(On guard, she looks at her {spot} with theatrical care)\n",
    "(Her eyes wander, then stop on her {spot} — on purpose)\n",
    "(Lips pressed tight, she pointedly looks away to her {spot})\n"
  ],
  waitVague: [
    "...Waiting again? I'll wait too. ...My eyes aren't moving.",
    "Yeah, yeah, silence. ...I'm used to it. I'm not giving anything away.",
    "...Waiting again? I'll stay quiet too.",
    "Yeah, yeah, silence. ...My eyes aren't moving.",
    "...Waiting won't get you anything. I'm used to it.",
    "Huh, a patience contest? ...I'm not losing."
  ],
  keyLines: [
    "...Huh? You got it? ...Hey, that doesn't count.",
    "Huh. Not bad. ...I'm not even mad.",
    "...Ugh. You read me way too well.",
    "The key came out. ...I'm not blushing. I'm not.",
    "...Fine, I admit it. You win. ...It still stings.",
    "Wait, you figured that out? ...You were reading how I act today?",
    "...A lock on my heart just opened. Take responsibility.",
    "Huh. ...Maybe I can't beat you. ...Maybe. That's all.",
    "...Ugh. You got it. ...That stings.",
    "Wait, you really got it? ...You're scary.",
    "...I admit it. Your read was right. ...It still stings.",
    "The key came out. ...I'm not blushing, okay?",
    "...Sigh. You saw through my lie.",
    "Huh, not bad. ...I'll fool you next time.",
    "...I heard a lock on my heart open. ...That wasn't my imagination.",
    "You understand me too well. ...I'm a little happy. Kidding.",
    "...I lost. But it doesn't feel bad. ...Keep that secret.",
    "Ugh, you read that far? ...Maybe I can't beat you.",
    "...I'll give you the key. ...Take good care of it.",
    "Wait, you figured that out? ...Was I giving it away?"
  ],
  emptyLines: [
    "Ha, it's empty. You're so bad at this.",
    "Pfft. Getting serious over an empty spot. You're funny.",
    "Wait, you actually believed that? ...It's empty.",
    "Too bad. ...Looks like my little nudge worked.",
    "Huh, that's the one you picked. ...Your instincts might be hopeless.",
    "Emptyyy. ...But you don't lose a heart, so aren't I nice?",
    "Ha, empty. Too bad.",
    "Pfft. You opened the spot with nothing in it.",
    "Wait, you believed that? ...It's empty.",
    "Huh, a miss. You're bad at this.",
    "Emptyyy. ...But there's always next time.",
    "Too bad. Looks like my little nudge worked.",
    "Huh, that's your pick? ...Your gut might be hopeless.",
    "Ahaha, empty. ...Your face is priceless.",
    "It's a miss. ...But you don't lose a heart, so aren't I nice?"
  ],
  trapFlavors: [
    "(A thumbtack was standing there, and it pricks your finger)\n",
    "(A surprise bug springs out at you)\n",
    "(Confetti flies into your face)\n",
    "(A rubber snake springs out at you)\n",
    "(A jack-in-the-box doll pops up)\n",
    "(A mist from a water pistol sprays you)\n"
  ],
  trapLines: [
    "Ahahaha! That's a trap. Your face is priceless.",
    "You fell for it! ...Sorry, I laughed too hard. But it's funny.",
    "Wait, you actually believed that? You went straight for the trap.",
    "And that's one heart confiscated. ...I warned you, didn't I? I didn't, though.",
    "Ha, a perfect trap. ...You're way too trusting.",
    "You opened the trap. ...I laugh big, but I mean no harm. Probably.",
    "Ahaha, it's a trap. You fell for it perfectly.",
    "And that's a trap. ...You're way too trusting.",
    "Wait, you believed that? Straight for the trap, huh.",
    "You fell for it! ...Sorry, I laughed too hard.",
    "You opened the trap. I'll take one heart.",
    "Ha, that face is the best. ...I mean no harm, probably.",
    "Too bad, it was a trap. ...I warned you, didn't I? I didn't, though.",
    "Heh, you lose. ...Are you okay? Does it hurt?",
    "That's a trap. ...Be careful next time."
  ],
  honne: [
    "...You opened every lock. ...I was actually a little happy you came today.",
    "Seeing through all my lies like that. ...It stings, but it doesn't feel bad. ...Come again.",
    "...Will you come back? I might be waiting. ...Might. No promises.",
    "...Lying is my job. The rule, you know. But it's tiring. Around you, it's a little easier. ...Keep that secret.",
    "You memorized all my reactions. ...I'm weak to that kind of thing.",
    "...I'm just putting on a brave face. I really wanted someone to understand me. ...I'm glad it was you.",
    "Next time you come, I'll give you half my pudding. ...Only half. But that's the most honest I can be.",
    "...I'll leave the keeper's room unlocked. You can come in without knocking. ...You're special, okay?",
    "...You opened every lock. Around you, I get worse at lying. ...Maybe that's fine.",
    "You really watched me properly. ...You might be the first person like that.",
    "...Come again. I'm used to waiting for years, but waiting for you is different. ...Keep that secret.",
    "I'm good at lying, but bad at being honest. ...With you, I can manage a little.",
    "...My days were just sorting other people's keys. On days you come, hiding one is fun. ...I'm weird, aren't I?",
    "I was just putting on a brave face. I really wanted to be found. ...Thank you.",
    "...I'm happy you memorized my reactions. ...I'm not blushing, okay? Maybe a little.",
    "Next time you come, you can sit next to me. ...Today only, you're special. Next time might be special too.",
    "...I'll leave the locks on my heart — and the door — open. Only for you. ...I promise.",
    "I can't beat you. ...But losing doesn't feel bad. Not to you.",
    "...You could leave, but you're staying? Then help the keeper work. ...One more time, okay?",
    "...You gave my key back to me. Then let's open it together. ...Outside is scary, after so long. But with you, I can go."
  ],
  gameoverLines: [
    "You lost all your hearts. ...See you tomorrow. I'm not going anywhere.",
    "I win today. ...But see you tomorrow. I'll be waiting, fists clenched.",
    "...You fell for too many traps. Still, you didn't give up, I'll give you that. ...See you tomorrow.",
    "...It's over already? ...I'm still right here, you know. ...See you tomorrow. If you don't come, I'll sulk.",
    "That's it for today. ...Feels a little early for you to leave. ...See you tomorrow. I'll hide the key and wait.",
    "...I took all your hearts. ...If you want them back, see you tomorrow. I'll be waiting.",
    "I win today. ...See you tomorrow. I'll hide the key and wait.",
    "You ran out of hearts. ...See you tomorrow. I'm not going anywhere.",
    "...It's over already? See you tomorrow. If you don't come, I'll sulk.",
    "You fell for too many traps. ...But see you tomorrow. Find it next time.",
    "That's it for today. ...See you tomorrow. I'll be waiting, fists clenched.",
    "I took all your hearts. ...If you want them back, see you tomorrow.",
    "...Feels early for you to leave. See you tomorrow. I'll be right here.",
    "You lost. ...See you tomorrow. I might be waiting.",
    "You're tired today, aren't you? ...See you tomorrow. Rest well."
  ],
  clearLines: [
    "...One more time, okay? ...With you, I don't mind lying to each other again.",
    "...You're leaving? ...Fine. Come back sometime. I'll hide the key and wait.",
    "...Stay with me one more time. ...With you, I don't mind lying to each other again.",
    "You're leaving? ...Come back sometime. I'll hide the key and wait.",
    "...I'll make it harder next time. ...Come anyway.",
    "How I really feel is a secret. ...See you tomorrow."
  ],
  revealRegret: [
    "...Ugh, you read me.",
    "Sigh... You're sharp.",
    "...It stings. I admit it, but it stings.",
    "Wait, you knew that much?",
    "...I lose. ...I'll fool you next time.",
    "Ugh, reading even how I'm acting.",
    "...Don't look at me, I'm blushing.",
    "I admit it. ...You win.",
    "...You saw through my lie. That stings.",
    "Huh, not bad. ...It stings, though."
  ],
  revealSmug: [
    "Heh, I win.",
    "Ha, you fell for it.",
    "Huh, that's the one you picked. Too bad.",
    "Huh, you've still got a long way to go.",
    "Looks like my little nudge worked.",
    "Pfft. Your face is priceless.",
    "Too bad. ...Try harder next time.",
    "Heh, you couldn't read me.",
    "You're way too trusting.",
    "And that's my win. ...Does it sting?"
  ],
  calloutUnlockLines: [
    "...One lock is open, so here's something special. From now on you can Call out a bluff. You might expose one of my lies. ...If you can.",
    "...Huh, not bad. From now on you can Call out a bluff, too. Expose one lie. ...I'll laugh if you miss, though.",
    "...Fine, I admit it. Calling out a bluff is unlocked. I'll expose one lie among your clues. ...If you can find it.",
    "...My heart opened a little, so I'll tell you. From now on you can Call out a bluff. Go on, expose me."
  ],
  stage3UnlockLines: [
    "...One to go. From now on, my mood might change partway through. Don't miss how I'm acting, okay?",
    "...You made it this far. From now on I get moodier. If I change my mind partway, change how you read me.",
    "...The last lock. From now on, how I'm acting might change partway through. ...Think you can keep up?",
    "...Almost there. From now on, I might change my mind partway through. Don't get left behind on what my reactions mean."
  ],
  /* Relationship interludes: the moment a lock lifts her to the next
     stage, apart from the rule-unlock explanation */
  relInterludeLines: [
    [
      "...One lock open. ...I can't just laugh this off. From here, I'm playing to win.",
      "...Ugh, I let my guard down. From now on, I'm serious too. Be ready.",
      "...Fine, I admit it. You're better than I thought. ...That's exactly why I'll fool you next.",
      "...My heart opened a little, maybe. ...That just makes me more on guard, though."
    ],
    [
      "...That's two. ...Hey, when this ends, you're leaving, right? ...No, it's nothing. Stay with me to the end.",
      "...One to go. ...I might miss this a little when it ends. ...Kidding. I'm kidding.",
      "...You made it this far. ...You're starting to understand me, aren't you? Watch me closer for the last one.",
      "...One lock left. ...Open it and I'll tell you how I really feel. ...So don't run away."
    ]
  ],
  /* Idle lines. The temperature changes by stage: looking down on you,
     playing seriously, then reluctant to let it end */
  relBoredLines: [
    [
      "...Still deciding? I'm bored. Just pick one already.",
      "Pretending to think? ...You're bad at this.",
      "Hey, your finger stopped. ...Mesmerized by my face?",
      "Yawn... The longer you agonize, the more bored I get.",
      "...Staring at each other won't make the key appear. Decide already."
    ],
    [
      "...Still can't decide? I'm not going anywhere, but I'm serious about waiting, too.",
      "Hey. The more you agonize, the more I want to win.",
      "...Your thinking face isn't bad. ...But I'll fool you next time.",
      "Heh. Hesitating? ...Are my lies really that hard?",
      "...Pick already. I'm waiting for you seriously, you know."
    ],
    [
      "...You're still here. ...I'm not rushing you. You can stay here a little longer.",
      "Hey. I'm used to your agonizing face by now. ...I don't hate it.",
      "...When this ends, you're leaving, right? ...Then take your time.",
      "Heh. Mesmerized by me? ...Kidding. ...Half kidding.",
      "...Will you come back next time? ...No, never mind. Look for the key now."
    ]
  ],
  /* Result-line temperature. Stage 1: composed and provocative.
     Stage 2: stung and serious. Stage 3: softer, reluctant to end */
  relResultLines: {
    key: [
      [
        "...Huh? You got it? That was luck, wasn't it?",
        "Huh, not bad. ...But I'm still totally calm.",
        "...Ugh. You're just lucky, that's all.",
        "The key came out. ...I'm not blushing. I'll fool you next time.",
        "...Fine, I admit it this time. ...It stings, but we're just getting started.",
        "Huh. Think you read my lie? ...I'll teach you otherwise next time."
      ],
      [
        "...Ugh, you read me again. I'll definitely fool you next time.",
        "I admit it. You're serious. ...Then I'll get serious too.",
        "...Sigh. That stings. Is it showing on my face? It's not.",
        "I'll give you the key. ...Next time, I'm winning.",
        "...You read me way too well. ...And I don't want to lose.",
        "Ugh. ...But that wasn't a bad match. Come back next time."
      ],
      [
        "...You got it. ...I'm happy, maybe. It still stings, though.",
        "I can't beat you. ...You can come a little closer.",
        "...The key came out. ...Are you ready to hear how I really feel?",
        "...I admit it. You win. ...I'm a little sad it's ending.",
        "Huh, you read me to the very end. ...You really understood me.",
        "...Ugh. I'm not blushing. ...Maybe just a little."
      ]
    ],
    empty: [
      [
        "Ha, it's empty. You're so bad at this.",
        "Pfft. Getting serious over an empty spot. You're funny.",
        "Too bad. ...Looks like my little nudge worked.",
        "Huh, that's the one you picked. ...Your instincts might be hopeless.",
        "Emptyyy. ...But there's always next time. Try harder."
      ],
      [
        "Empty. ...Heh, I win. Come at me seriously next time, too.",
        "Too bad. ...You're serious, so I'm not holding back either.",
        "Pfft. You couldn't read me. ...Does it sting? I'm happy.",
        "It's empty. ...I'll fool you even better next time, so be ready.",
        "Huh, a miss. ...But I don't hate that you won't give up."
      ],
      [
        "Empty. ...But we get to stay together a little longer.",
        "Heh, a miss. ...Ending a little later might not be so bad.",
        "Too bad. ...Show me that frustrated face a little longer.",
        "It's empty. ...Find it next time. I'll be waiting.",
        "Pfft. ...Sorry, I laughed too hard. Find it next time, okay?"
      ]
    ],
    trap: [
      [
        "Ahahaha! That's a trap. Your face is priceless.",
        "You fell for it! ...You're way too trusting.",
        "And that's one heart confiscated. ...I warned you, didn't I? I didn't, though.",
        "Wait, you actually believed that? You went straight for the trap.",
        "You opened the trap. ...Be careful next time."
      ],
      [
        "That's a trap. ...Heh, I win. I was seriously trying to fool you.",
        "You fell for it. ...Does it sting? I want to win even more.",
        "And that's one heart. ...I'm not holding back next time either.",
        "Ha, a perfect trap. ...You're serious, so I'm serious too.",
        "Too bad, it was a trap. ...Read me next time. I'll be waiting."
      ],
      [
        "That's a trap. ...Are you okay? Does it hurt? ...I'm not laughing, I'm not.",
        "You fell for it. ...Sorry, I was a little worried.",
        "And that's one heart. ...But don't leave yet, okay?",
        "Ha, a trap. ...Your face is priceless. ...Stay with me one more time.",
        "Too bad, it was a trap. ...Win it back next time. I'll be right here."
      ]
    ]
  },
  calloutHitLines: [
    "...Tch, caught me? {clue} — that was a lie.",
    "...Huh? How did you know? {clue} was a lie. ...That stings.",
    "...Ugh. Fine, I admit it. {clue} was a lie. You're sharp.",
    "...Ah, exposed. {clue} was a bluff. ...I'll do it better next time.",
    "...Tch. {clue} was a lie. ...You read me too well.",
    "...Okay, okay. {clue} was a lie. ...I admit it, so stop making that face."
  ],
  calloutMissLines: [
    "Pfft. Too suspicious. {clue} — that one was true. The rest? Who knows.",
    "Ha, a miss. {clue} wasn't a lie. ...The others, though?",
    "...Huh, that's the one you doubt? Too bad — {clue} was true.",
    "Heh, wrong. I do tell the truth sometimes, you know. {clue} was one of those times.",
    "...Too suspicious. {clue} was true. That action goes to me.",
    "Ahaha, a miss. ...Doubting {clue}? You really can't trust me, huh."
  ],
  moodShiftLines: {
    careless: [
      "...Actually, I changed my mind. (She yawns hugely, her fists going loose)\nHaah... I'm getting sleepy. Go on, continue.",
      "...Hm, wait a second. (She rubs her eyes and leans lazily on her elbow)\nI changed my mind. ...I'm all loose now.",
      "...Sigh, I'm so tired. (Stifling a yawn, she holds out her fists loosely)\nI changed my mind. ...Change how you read me, okay?",
      "...Nope, can't do it. (Half-closing her eyes, she rests her chin in her hand)\nI'm sleepy. ...But we're still playing."
    ],
    guarded: [
      "...Actually, I changed my mind. (Her shoulders tense and she clenches her fists tight again)\nFrom here on, I won't be fooled.",
      "...Wait a second. (She straightens up, her eyes going sharp)\nI changed my mind. ...Watch how I'm acting.",
      "...Huh, you're serious. (She presses her lips together and braces herself)\nI'll get serious too. Change how you read me.",
      "...Nope, no more going easy. (She puts some distance between you and stares straight at you)\nFrom here on, I won't give anything away so easily."
    ],
    clingy: [
      "...Actually, I changed my mind. (She leans in close)\nHey, stay with me longer. ...Go on, continue.",
      "...Hm, wait a second. (She grabs your sleeve and stares at you)\nI changed my mind. ...I'm not letting you leave.",
      "...Hey, hey. (Fidgeting, she moves closer)\nActually, pay more attention to me. Change how you read me.",
      "...Nope, I don't want to be apart. (She comes close enough to press her cheek near yours and smiles a little)\nStay with me for the rest."
    ]
  },
  askFatigueLines: [
    "...Asking again? I'm used to it.\n",
    "Yeah, yeah, a question. ...I'll answer, though.\n",
    "...You're persistent, you know that?\n",
    "That again? ...Fine, I'll answer you.\n",
    "...I'm tired of hearing that question.\n",
    "Huh, you're asking again. ...I guess I have no choice.\n"
  ],
  /* Opening (between title and round 1, skippable). Seven lines:
     meeting her, the gold key hidden, locks opening. Same count
     and expressions as the Japanese lines. */
  openingLines: [
    { expr: "sleepy", text: "...Hm? Another face that's lost something.\nThis is the other side of the keyhole. ...Sit. Across from me." },
    { expr: "laugh", text: "I'm RACHE. Keeper of the keys people lose.\n...You don't have to remember my name. You'll get fooled anyway." },
    { expr: "normal", text: "Your key is here too. Probably.\nBut the rule says I can't hand it to just anyone." },
    { expr: "pout", text: "Right hand, left hand, or in my hair. I'll hide it in one.\nThe others are empty — and a trap. Show me you really need it." },
    { expr: "laugh", text: "I'll lie, and I'll cover up my reactions, too. Call it a test.\n...Think you can still find it? You?" },
    { expr: "shy", text: "Find it, and one lock opens. Open all three and...\nyou can go home. And I'll tell you a little truth. Special." },
    { expr: "normal", text: "Okay, let's start. Fists clenched.\n...Don't take your eyes off me." }
  ]
};
function enContent(c){ return c === "Key" ? "the key" : c === "Trap" ? "the trap" : "empty"; }
function enCap(s){ return s.charAt(0).toUpperCase() + s.slice(1); }
