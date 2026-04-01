// means no animation is running
var time = null;
var frame = 0;
var score = 0;
var phase = "greeting";
var introIndex = 0;
var followUpType = null;
var followUpIndex = 0;
var characterIndex = 0;
var currentMood = "neutral";
var isFading = false;
var username;
var oldUsername;
const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);

function processData() {
  const PARAMNAME = PARAMS.get("username");
  if (PARAMNAME) {
    username = PARAMNAME;
  }
}
function getGreetingDialogues() {
  const STOREDUSERNAME = localStorage.getItem("oldUsername");
  if (username === STOREDUSERNAME){
    return [
      `Welcome back Dr. ${username}.`,
      'Had a good rest I hope?',
      'Well enough chit-chat, time to get back to work.',
      'Plenty of patients are still waiting for you.',
    ];
  }
  else{
    return [
      `Welcome Dr. ${username} to your first day at work.`,
      'You just moved in to this city and got a job at this small counseling center.',
      'You are excited to start your career as a therapist and help people with their problems.',
      'However, you soon will uncover that this place hides more than meets the eye...',
    ];
  }
}
var greetingIndex = 0;
const characters = [
  {
    name: "Sir Kyle",
    moodFrames: {
      neutral: [
        "images/sirkyle-neutral-not-talking.jpg",
        "images/sirkyle-neutral-talking.jpg",
      ],
      good: [
        "images/sirkyle-happy-not-talking.jpg",
        "images/sirkyle-happy-talking.jpg",
      ],
      bad: [
        "images/sirkyle-sad-not-talking.jpg",
        "images/sirkyle-sad-talking.jpg",
      ],
    },
    introDialogues: [
      "Oh yes, I saw this woman earlier today.",
      "For a brief moment, it felt as though the entire world had slowed down.",
      "She carried herself with quiet confidence, as if she did not need to announce her presence.",
      "There was something about the way she walked, steady, graceful, and composed.",
      "She did not demand attention, yet attention seemed to find her naturally.",
      "I noticed the subtle details: the calmness in her expression and the warmth in her demeanor.",
      "She has beautiful eyes that appear thoughtful, as though she sees more than she says.",
      "Her voice, though simple in tone, felt steady and reassuring.",
      "I found myself listening more carefully than I had intended.",
      "There was intelligence in her silence and kindness in her presence.",
      "I realized, almost reluctantly, that I was captivated.",
      "I left that moment appearing unchanged, but inwardly, I was undeniably moved.",
      "She possesses qualities that cannot be reduced to appearance alone.",
      "It is her composure, authenticity, and quiet strength that continue to linger in my thoughts.",
      "I cannot help but replay that encounter in my mind.",
      "It was brief, yet it felt significant.",
      "Oh dear... I wonder if such a woman would ever see me the way I saw her.",
      "Would she notice the sincerity in my gaze?",
      "Would she perceive even a fraction of the admiration I felt for her?",
      "Or am I merely another passing figure in her story?",
      "Still, I am grateful to have witnessed that moment.",
      "Even if it is never returned, the feeling was genuine.",
      "Perhaps that alone is enough.",
      "Is it wrong to feel this strongly about someone I barely know?",
    ],
    advice: {
      good: "No, it is not wrong to feel strongly. Feelings are natural. Acknowledge the emotion, and allow it time before making any major decisions. Let the connection develop naturally instead of rushing it.",
      bad: "Yes, this feeling is dangerous, and you should suppress it completely. Ignore it, deny it, and force yourself to stop thinking about it altogether.",
    },
    followUpDialogues: {
      good: [
        "Sir Kyle exhales slowly, allowing his thoughts to settle.",
        "Perhaps the feeling itself is not wrong, but rather how I choose to respond to it.",
        "I can acknowledge this emotion without allowing it to control my actions.",
        "Maybe I should give it time and remain grounded in reality.",
        "Yes I will not rush this. I will let things unfold naturally.",
      ],
      bad: [
        "Sir Kyle becomes tense as he attempts to suppress the feeling entirely.",
        "I must stop this immediately; it should not exist.",
        "I will pretend it never happened and bury it deep within myself.",
        "If I ignore it long enough, it will disappear.",
      ],
    },
    scoreChange: {
      good: 2,
      bad: -1,
    },
  },
  {
    name: "Lady Karen",
    moodFrames: {
      neutral: [
        "images/karen-angry-not-talking.jpg",
        "images/karen-angry-talking.jpg",
      ],
      good: [
        "images/karen-less-angry-not-talking.jpg",
        "images/karen-less-angry-talking.jpg",
      ],
      bad: [
        "images/karen-angrier-not-talking.jpg",
        "images/karen-angrier-talking.jpg",
      ],
    },
    introDialogues: [
      "Well I have just received the worst @!$%&*&$@#!* service even at that @!$*%@#!@@#!* across the street and now I am apparently being called Karen.",
      "MY NAME IS KARYN, NOT THIS MYSTERY KAREN PERSON",
      "It all started when I ordered my drink that I get. EVERY. SINGLE. DAY",
      "A simple triple-shot, half-caf, quarter-decaf, single-origin, ethically sourced espresso from the Netherlands in a venti cup with oat milk steamed to exactly 143 degrees, two pumps of vanilla, half a sugar dissolved counterclockwise, light cinnamon only on the left side, and no foam bubbles bigger than a millimeter",
      "Honestly even a baby could make it, BUT THIS WORKER HAD THE AUDACITY *%@#!@ @#&%!! MY ORDER!",
      "WHAT SORT OF @#&%!!@#&%!* IS THAT, HAVENT THEY HEARD THAT THE CUSTOMER IS ALWAYS RIGHT?!?!?",
      "So naturally I called the manager in a calm manner obviously",
      "Then that sorry excuse for a barista then started to coerce me to not escalate it",
      "Which was funny because if @#&%!!@#&%!* job, I wouldve @#&%!!@# by now",
      "Naturally, I managed to get the manager, NO THANKS TO THAT WAGE SLAVE",
      "I explained everything that happened, how I was @#&%!!@#&%!* my perfectly reasonable order, and how I was put to shame because of that @#$!@###! barista",
      "Of course I also asked for a@#&%!!@#&%!*, a free @#&%!!@#&%!*, and a @#&%!!@#&%!* for all the emotional damage done to me.",
      "BUT OF COURSE POOR LITTLE OLD ME JUST NEEDED MORE PROBLEMS TO DEAL WITH",
      "THE MANAGER TOLD ME TO @#&%!!@#&%!*@#&%!!@#&%!*",
      "ONCE AGAIN IS THIS HOW @#&%!!@#&%!*, WHAT A @#&%!!@#&%!* JOKE",
      "SO I OBVIOUSLY NEEDED TO TEACH THEM A LESSON",
      "AND I @#&!!@ &%!*% !!@#&%!* AT SOMEONE",
      "by then, everyone was recording me and blaming me",
      "CLEARLY THEY DONT HAVE THE RIGHT TO DO THAT BECAUSE THEY @#&%!@ #&%! *@#&% !!@#%! *@#!@#&%!* STORY",
      "Oh yeah, so I just want to ask who do you think was in the wrong and what should I do about it?",
      "People are turning me into what they call a me-me?! And I dont if I should take offense",
    ],
    advice: {
      good: "Clearly you need to reflect on what you did and apologize to those people",
      bad: "You have to stick up for what is right you obviously know what is right and wrong",
    },
    followUpDialogues: {
      good: [
        "...",
        "I @#&%&%! IT, ALL YOU CORPORATE DRONES ARE ALL THE SAME!",
        "JUST KNOW YOU WILL BE BLASTED ON FACEBOOK",
        "UGH YOU @#&%%#!@*&&%& %!@#&%%#!&%&%!%&%!@ #&%%#! @*&&%&%! @#&%%#!@*& %@#&%&%!%&%! ARGGHHHH",
      ],
      bad: [
        "I KNEW I WAS RIGHT",
        "ALL THOSE FREAKS BETTER REALIZE HOW @#&%% THEY ARE",
        "I WILL BE SUING ALL THEIR %%#!@*&",
      ],
    },
    scoreChange: {
      good: 3,
      bad: -1,
    },
  },
  {
    name: "Myiesh",
    moodFrames: {
      neutral: [
        "images/myiesh-sad-not-talking.jpg",
        "images/myiesh-sad-talking.jpg",
      ],
      good: [
        "images/myiesh-happy-not-talking.jpg",
        "images/myiesh-happy-talking.jpg",
      ],
      bad: [
        "images/myiesh-angry-not-talking.jpg",
        "images/myiesh-angry-talking.jpg",
      ],
    },
    introDialogues: [
      "Sir Kyle give code again.",
      "Me no understand code.",
      "Code look like scary spaghetti.",
      "Head feel like spaghetti too.",
      "Letters jump jump.",
      "Numbers fight me.",
      "Me stare at screen.",
      "Screen stare back.",
      "Me brain say bye bye.",
      "Other students type fast fast.",
      "Me still on line one.",
      "Me feel small small.",
      "Me feel dumb dumb.",
      "Sir Kyle talk big words.",
      "Me hear blah blah code code.",
      "Me want cry but no cry in class.",
      "Me sad. Very sad.",
    ],
    advice: {
      good: "Is okay not understand yet. Ask question when stuck stuck. Slow brain still good brain.",
      bad: "If code hard, get mad. Say code stupid. Blame Sir Kyle. Throw paper if need. Angry make you strong.",
    },

    followUpDialogues: {
      good: [
        "Myiesh sniffs and wipes her eye.",
        "Okay! Me try one small line only.",
        "Me ask if confused.",
        "Maybe me not bad.",
        "Maybe me just new.",
      ],
      bad: [
        "Myiesh stomps her foot.",
        "Code stupid!",
        "Sir Kyle give too much!",
        "Me hate this class!",
        "Me not do this anymore!",
        "Me angry now!",
      ],
    },
    scoreChange: {
      good: 3,
      bad: -1,
    },
  },
  {
    name: "Trump",
    moodFrames: {
      neutral: [
        "images/trump-panic-not-talking.jpg",
        "images/trump-panic-talking.jpg",
      ],
      good: [
        "images/trump-happy-not-talking.jpg",
        "images/trump-happy-talking.jpg",
      ],
      bad: [
        "images/trump-angry-not-talking.jpg",
        "images/trump-angry-talking.jpg",
      ],
    },
    introDialogues: [
      "Give me a sec",
      "hello, grah..",
      "THOSE #!@*&%@#, I KNEW I COULDNT TRUST THEM",
      "Ahem, hello agent Walter, lets make this short, in this briefcase lies all the Pentagons plans for the upcoming placement for the new naval fleets Before I come back to the motherland, let me stay here for a while",
      "Though I still cant trust you, you clearly have a nice double life right now",
      "And I really hope I can trust you or else...",
      "Anywho, Ive heard there was a mole amidst this mission",
      "Wonder if you know...",
      "ANYONE?!",
      "AHAHAHHAHAHAHAHHAHAHAHAHAH",
      "im just ruffling ya feathers!",
      "Hmm... who could that be-",
      "Police*",
      "@$#%, its the police",
      "AHHHHHHHHHH! THERES NO HOPE FOR US, GET OUT WHILE YOU STILL CAN!",
      "sigh*",
      "Do you have a bunker?",
      "You probably have a bunker..",
      "Can I hide there?",
    ],
    advice: {
      good: "FIGHT MEEEEEE RAAAAAAGH",
      bad: "take his gun*",
      third: "eh, sure whatever..",
    },
    choiceMood: {
      good: "bad",
      bad: "bad",
      third: "good",
    },
    followUpDialogues: {
      good: [
        "I KNEW IT, YOU WERE THE MOLE",
        "WELL YOU BETTER HOPE YOU CAN DODGE AHAHAHAHAH!",
        "SHOOTS*",
        "We could have been partners but I guess you underestimated me too much",
        "Flees*",
      ],
      bad: [
        "WHAT ARE YOU DOING",
        "DO YOU HAVE A DEATH WISH?!",
        "LET GO OF ME",
        "WAIT WAIT WE CAN TALK ABOUT THIS RIGHT",
        "I WA-WASNT TRYING TO K-KILL YOU, IT WAS JUST A-",
        "He lunges towards you*",
        "Shoot*",
        "A-HAH AHAHAHAHAHAAHA hahaha... ",
        "I deserved it anyway",
      ],
      third: [
        "Thanks for letting me stay here",
        " Your one of the few people that actually helped me",
        "I will let you in a little secret",
        "I heard that people were planning to raid this place",
        "A little word of advice, you should get out of here soon",
        "They're evil and will not hesitate to kill you",
        "Thats all I can say",
        "Stay safe",
        "hides in bunker*",
      ],
    },
    scoreChange: {
      good: 0,
      bad: 0,
      third: 0,
    },
  },
];

function getCurrentCharacter() {
  return characters[characterIndex];
}

// looks up current character -> checks if chara has frames for the given mood -> if yes: return that frame; if no: return neutral frame
function getFramesForMood(mood) {
  const current = getCurrentCharacter();
  return current.moodFrames[mood] || current.moodFrames.neutral;
}

function startTalking() {
  // checks if animation is running
  // if talking anim is already running, dont start it again
  if (time) {
    return;
  }

  time = setInterval(function () {
    const frames = getFramesForMood(currentMood);
    document.getElementById("char-img").src = frames[frame];

    // FIRST INTERVAL
    // frame = (0 + 1) % 2
    // frame = 1 % 2
    // frame = 1

    // SECOND INTERVAL
    // frame = (1 + 1) % 2
    // frame = 2 % 2
    // frame = 0
    frame = (frame + 1) % frames.length;
  }, 300);
}

function stopTalking(keepCurrentImage) {
  if (!time) {
    if (!keepCurrentImage) {
      frame = 0;
      document.getElementById("char-img").src =
        getFramesForMood(currentMood)[0];
    }
    return;
  }

  // stops the repeating setInterval() and startTalking()
  clearInterval(time);
  time = null;

  // index 0 = not talking
  // index 1 = talking
  frame = 0;
  // if false -> forces the chara to show frames[0]
  // if true -> does not change the image
  if (!keepCurrentImage) {
    document.getElementById("char-img").src = getFramesForMood(currentMood)[0];
  }
}

function setMood(mood) {
  currentMood = mood;
  frame = 0;
  document.getElementById("char-img").src = getFramesForMood(mood)[0];
}

function showChoiceButtons() {
  const current = getCurrentCharacter();
  //
  document.getElementById("good-btn").innerText = current.advice.good;
  document.getElementById("bad-btn").innerText = current.advice.bad;
  const thirdBtn = document.getElementById("third-btn");
  if (current.advice.third) {
    thirdBtn.innerText = current.advice.third;
    thirdBtn.style.display = "block";
  } else {
    thirdBtn.style.display = "none";
  }
  document.getElementById("choice-1").style.display = "block";

  // after user clicks button -> each one calls choose(---, event)
}

function hideChoiceButtons() {
  document.getElementById("choice-1").style.display = "none";
}

function showNextClientButton() {
  document.getElementById("next-client-btn").style.display = "block";
}

function hideNextClientButton() {
  document.getElementById("next-client-btn").style.display = "none";
}

function getOutcomeMessage(totalScore) {
  const normalizedScore = totalScore;

  if (normalizedScore <= 0) {
    return {
      normalizedScore: normalizedScore,
      message:
        "Were you even trying? \n Why did you even take psychological course in the first place...",
    };
  }

  if (normalizedScore <= 4) {
    return {
      normalizedScore: normalizedScore,
      message: "Do better, I mean I guess you tried. \n Try harder next time.",
    };
  }

  if (normalizedScore <= 9) {
    return {
      normalizedScore: normalizedScore,
      message:
        "you earned your place as a therapist whether you died or lived. \n We are glad to have a therapist like you.",
    };
  }

  return {
    normalizedScore: normalizedScore,
    message:
      "For bringing hope into the world, we give you a chance to continue. \n Though you might not remember it, we hope to see you grow",
  };
}

function showEndScreen() {
  const outcome = getOutcomeMessage(score);
  const endScreen = document.getElementById("end-screen");
  const endContent = document.getElementById("end-content");
  const endScore = document.getElementById("end-score");
  const endMessage = document.getElementById("end-message");

  if (!endScreen || !endContent || !endScore || !endMessage) {
    document.getElementById("dialogue").innerText =
      "Total Score: " + outcome.normalizedScore + "\n\n" + outcome.message;
    return;
  }

  endScore.innerText = "Total Score: " + outcome.normalizedScore;
  endMessage.innerText = outcome.message;

  endContent.classList.remove("show");
  endScreen.classList.add("show");

  setTimeout(function () {
    endContent.classList.add("show");
  }, 750);
}

function restartGame(event) {
  if (event) {
    event.stopPropagation();
  }

  // ✅ Show black screen immediately
  const fadeScreen = document.getElementById("fade-screen");
  if (fadeScreen) {
    fadeScreen.classList.add("fade-out"); // screen goes black
  }

  // Reset game state
  score = 0;
  phase = "intro";
  introIndex = 0;
  followUpType = null;
  followUpIndex = 0;
  characterIndex = 0;
  currentMood = "neutral";

  document.getElementById("score").innerText = "Score: 0";
  document.getElementById("dialogue").innerText = "";
  hideChoiceButtons();
  hideNextClientButton();

  const endScreen = document.getElementById("end-screen");
  const endContent = document.getElementById("end-content");

  if (endContent) endContent.classList.remove("show");
  if (endScreen) endScreen.classList.remove("show");

  greetingIndex = 0;
  phase = "greeting";

  // ✅ Wait 500ms (or whatever matches your fade timing) before starting first character
  setTimeout(() => {
    if (fadeScreen) {
      fadeScreen.classList.remove("fade-out"); // fade black out to reveal game
    }
    startCharacter();
  }, 500);
}

var greetingDialogues = []; // global

function startCharacter() {
  // reset character values
  introIndex = 0;
  followUpIndex = 0;
  followUpType = null;
  currentMood = "neutral";
  stopTalking();
  hideNextClientButton();
  document.getElementById("char-img").src = getFramesForMood("neutral")[0];

  // store greeting dialogues once, only if it's the greeting phase
  if (phase === 'greeting') {
    greetingDialogues = getGreetingDialogues();

    // SAVE username for future sessions
    if (username) {
      localStorage.setItem("oldUsername", username);
    }

    greetingIndex = 0;
  } else {
    phase = 'intro';
  }

  startStep();
}

function moveToNextCharacter() {
  characterIndex++;
  // checks if game is finished
  if (characterIndex >= characters.length) {
    phase = "complete";
    stopTalking();
    hideChoiceButtons();
    hideNextClientButton();
    showEndScreen();
    return;
  }

  // if not finished
  const current = getCurrentCharacter();
  document.getElementById("dialogue").innerText =
    current.name + " steps forward for counseling.";
  phase = "transition";
  stopTalking();
  document.getElementById("char-img").src = getFramesForMood("neutral")[0];

  if (characterIndex === 1) {
    showNextClientButton();
  }
}

function startStep() {
if (phase === 'greeting') {
  if (isFading) return;

  if (greetingIndex >= greetingDialogues.length) {
    const fade = document.getElementById("fade-screen");
    fade.classList.add("fade-out");

    setTimeout(() => {
      document.getElementById('greetings').innerText = "";
      phase = 'intro';
      greetingIndex = 0;
      startStep(); // continue the game after greeting
    }, 1500);

    return;
  }

  document.getElementById('greetings').innerText = greetingDialogues[greetingIndex];
  greetingIndex++;
}
  if (
    phase === "choice" ||
    phase === "complete" ||
    phase === "awaitNextClient"
  ) {
    return;
  }

  if (phase === "transition") {
    // if u are on 2nd chara and next button is shown
    if (
      characterIndex === 1 &&
      document.getElementById("next-client-btn").style.display === "block"
    ) {
      return;
    }
    startCharacter();
    return;
  }

  const current = getCurrentCharacter();

  if (phase === "intro") {
    startTalking();
    document.getElementById("dialogue").innerText =
      current.introDialogues[introIndex];
    introIndex++;

    if (introIndex >= current.introDialogues.length) {
      // game waits for button input
      stopTalking();
      phase = "choice";
      showChoiceButtons();
    }
    return;
  }

  if (phase === "followUp") {
    // current = the char you are currently talking to
    const lines = current.followUpDialogues[followUpType];

    if (followUpIndex < lines.length) {
      if (followUpIndex === 0) {
        // character reacts to your advice
        stopTalking(true);
      } else {
        startTalking();
      }
      document.getElementById("dialogue").innerText = lines[followUpIndex];
      followUpIndex++;
      return;
    }

    stopTalking();
    // checks if its the last character
    if (characterIndex >= characters.length - 1) {
      phase = "complete";
      showEndScreen();
    } else {
      phase = "awaitNextClient";
      showNextClientButton();
    }
  }
}

// runs when button is clicked
function choose(type, event) {
  if (event) {
    event.stopPropagation();
  }

  const current = getCurrentCharacter();
  // condition ? value_if_true : value_if_false
  // check if it has score change
  // is value a number
  const scoreDelta =
    current.scoreChange && typeof current.scoreChange[type] === "number"
      ? current.scoreChange[type]
      : 0;
  score += scoreDelta;

  document.getElementById("score").innerText = "Score: " + score;
  hideChoiceButtons();

  followUpType = type;

  // does character have choice mood
  // does it contain a value for this specific choice?
  // trump -> has choice mood
  const mood =
    current.choiceMood && current.choiceMood[type]
      ? current.choiceMood[type]
      : type;
  setMood(mood);
  followUpIndex = 0;
  phase = "followUp";

  startStep();
}

function good(event) {
  choose("good", event);
}

function bad(event) {
  choose("bad", event);
}

function third(event) {
  choose("third", event);
}

function nextClient(event) {
  if (event) {
    event.stopPropagation();
  }

  // phase becomes await next client => after player makes a choice/follow up dialogue finishes
  if (phase === "awaitNextClient") {
    hideNextClientButton();
    moveToNextCharacter();
    return;
  }

  // need to click "next" button so it transitions to next character
  if (phase !== "transition") {
    return;
  }

  hideNextClientButton();
  startCharacter();
}

// DOMContentLoaded waits until all html elements exist
document.addEventListener("DOMContentLoaded", function () {
  // makes entire game clickable
  processData();
  document.getElementById("game").addEventListener("click", startStep);
  hideChoiceButtons();
  hideNextClientButton();
  const playAgainBtn = document.getElementById("play-again-btn");
  if (playAgainBtn) {
    playAgainBtn.addEventListener("click", restartGame);
  }
  startCharacter();
});
// whole thing: startCharacter() -> startStep() -> showChoiceButtons() -> choose() ->
// startStep() (follow-up loop) -> awaitNextClient -> moveToNextCharacter() ->
// repeat until all charac are done -> showEndScreen -> restartGame()
