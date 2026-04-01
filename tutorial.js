// means no animation is running
var time = null;
var frame = 0;
var score = 0;
var phase = 'intro';
var introIndex = 0;
var followUpType = null;
var followUpIndex = 0;
var characterIndex = 0;
var currentMood = 'neutral';


const characters = [
    {
        name: 'Sir Kyle',
        moodFrames: {
            neutral: ['images/sirkyle-neutral-not-talking.jpg', 'images/sirkyle-neutral-talking.jpg'],
            good: ['images/sirkyle-happy-not-talking.jpg', 'images/sirkyle-happy-talking.jpg'],
            bad: ['images/sirkyle-sad-not-talking.jpg', 'images/sirkyle-sad-talking.jpg']
        },
        introDialogues: [
            'Welcome to the tutorial!',
            'Here, I am gonna teach you how to be a good therapist and deal with problems.',
            'Everyday, different people with different problems will visit you for counseling.',
            'Make sure to listen to their problems and give the best possible advice.',
            'Be careful though, some people might have odd manners of speaking so be sure to use context clues to help understand their needs.',
            'Giving good advice grants points while giving bad advice takes away points.',
            'Make sure to do well as a review of your performance will bw given at the end of each day.',
            'Let us start with an example shall we?',
            'yo i gotta rant to ya',
            'ok so like not to be dramatic or anything but like',
            'highk 9 cesium been kinda insane lately',
            'mentally spiritually emotionally academically socially',
            'no, like legit bruda',
            'like im not even tryna be shady but what is going on w them..',
            'im teaching comp sci but they lookin at me like im teaching them using hieroglyphics',
            'like bro, is the common sense in the room with us??',
            'i explain it step by step, slow mode, EXTRAAA clarity and everything',
            'and it still somehow dont click, im confused fr',
            'like please bruda..',
            'i just want yall to focus for like 50 mins, thats it',
            'its not even that deep lowk, just follow instructions',
            'im not even pressed, just lowk disappointed sometimes',
            'i want 9 cesium to step it up frfr',
            'like we can do better, i know it'
        ],
        advice: {
            good: 'lowk just chill. you cant control everything. focus on what you can change, stay consistent and give it time bro and u all good.',
            bad: 'nah just keep pushing them, compare them to other classes, if they dont lock in, thats on them fr.'
        },
        followUpDialogues: {
            good: [
                'Good job, keep up giving good advice like that and you will be a top tier therapist in no time.',
                'Dont lower your guard down though, there will be more people coming with different problems and personalities.',
                'Remember, every client is unique and may require a different approach.',
                'That is all for the tutorial, good luck out there!',
            ],
            bad: [
                'Whoops, look like your advice didnt work out so well.',
                'Make sure to pay attention to what the client is saying to give the best possible advice.', 
                'Dont lower your guard down though, there will be more people coming with different problems and personalities.',
                'Remember, every client is unique and may require a different approach.',
                'That is all for the tutorial, good luck out there!',
            ]
        },
        scoreChange: {
            good: 2,
            bad: -1
        }
    }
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
        document.getElementById('char-img').src = frames[frame];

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
            document.getElementById('char-img').src = getFramesForMood(currentMood)[0];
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
        document.getElementById('char-img').src = getFramesForMood(currentMood)[0];
    }
}

function setMood(mood) {
    currentMood = mood;
    frame = 0;
    document.getElementById('char-img').src = getFramesForMood(mood)[0];
}

function showChoiceButtons() {
    const current = getCurrentCharacter();
    // 
    document.getElementById('good-btn').innerText = current.advice.good;
    document.getElementById('bad-btn').innerText = current.advice.bad;
    const thirdBtn = document.getElementById('third-btn');
    if (current.advice.third) {
        thirdBtn.innerText = current.advice.third;
        thirdBtn.style.display = 'block';
    } else {
        thirdBtn.style.display = 'none';
    }
    document.getElementById('choice-1').style.display = 'block';

    // after user clicks button -> each one calls choose(---, event)
}

function hideChoiceButtons() {
    document.getElementById('choice-1').style.display = 'none';
}

function showNextClientButton() {
    document.getElementById('next-client-btn').style.display = 'block';
}

function hideNextClientButton() {
    document.getElementById('next-client-btn').style.display = 'none';
}

function getOutcomeMessage(totalScore) {
const normalizedScore = totalScore;

    return {
        normalizedScore: normalizedScore,
        message: 'You have completed the tutorial. You will see your final score here at the end of each day.'
    };
}

function showEndScreen() {
    const outcome = getOutcomeMessage(score);
    const endScreen = document.getElementById('end-screen');
    const endContent = document.getElementById('end-content');
    const endScore = document.getElementById('end-score');
    const endMessage = document.getElementById('end-message');

    if (!endScreen || !endContent || !endScore || !endMessage) {
        document.getElementById('dialogue').innerText = 'Total Score: ' + outcome.normalizedScore + '\n\n' + outcome.message;
        return;
    }

    endScore.innerText = 'Total Score: ' + outcome.normalizedScore;
    endMessage.innerText = outcome.message;

    endContent.classList.remove('show');
    endScreen.classList.add('show');

    setTimeout(function () {
        endContent.classList.add('show');
    }, 750);
}

function restartGame(event) {
    if (event) {
        event.stopPropagation();
    }

    score = 0;
    phase = 'intro';
    introIndex = 0;
    followUpType = null;
    followUpIndex = 0;
    characterIndex = 0;
    currentMood = 'neutral';

    document.getElementById('score').innerText = 'Score: 0';
    document.getElementById('dialogue').innerText = '';
    hideChoiceButtons();
    hideNextClientButton();

    const endScreen = document.getElementById('end-screen');
    const endContent = document.getElementById('end-content');
    if (endContent) {
        endContent.classList.remove('show');
    }
    if (endScreen) {
        endScreen.classList.remove('show');
    }
    startCharacter();
}

function startCharacter() {
    // reset character values
    introIndex = 0;
    followUpIndex = 0;
    followUpType = null;
    currentMood = 'neutral';
    phase = 'intro';
    stopTalking();
    hideNextClientButton();
    // makes character neutral (frame 0 = not talking)
    document.getElementById('char-img').src = getFramesForMood('neutral')[0];
    startStep();

}


function moveToNextCharacter() {
    characterIndex++;
    // checks if game is finished
    if (characterIndex >= characters.length) {
        phase = 'complete';
        stopTalking();
        hideChoiceButtons();
        hideNextClientButton();
        showEndScreen();
        return;
    }

    // if not finished
    const current = getCurrentCharacter();
    document.getElementById('dialogue').innerText = current.name + ' steps forward for counseling.';
    phase = 'transition';
    stopTalking();
    document.getElementById('char-img').src = getFramesForMood('neutral')[0];

    if (characterIndex === 1) {
        showNextClientButton();
    }
}

function startStep() {
    if (phase === 'choice' || phase === 'complete' || phase === 'awaitNextClient') {
        return;
    }

    if (phase === 'transition') {
        // if u are on 2nd chara and next button is shown
        if (characterIndex === 1 && document.getElementById('next-client-btn').style.display === 'block') {
            return;
        }
        startCharacter();
        return;
    }

    const current = getCurrentCharacter();

    if (phase === 'intro') {
        startTalking();
        document.getElementById('dialogue').innerText = current.introDialogues[introIndex];
        introIndex++;

        if (introIndex >= current.introDialogues.length) {
            // game waits for button input
            stopTalking();
            phase = 'choice';
            showChoiceButtons();
        }
        return;
    }

    if (phase === 'followUp') {
        // current = the char you are currently talking to
        const lines = current.followUpDialogues[followUpType];

        if (followUpIndex < lines.length) {
            if (followUpIndex === 0) {
                // character reacts to your advice
                stopTalking(true);
            } else {
                startTalking();
            }
            document.getElementById('dialogue').innerText = lines[followUpIndex];
            followUpIndex++;
            return;
        }

    stopTalking();
    // checks if its the last character
    if (characterIndex >= characters.length - 1) {
        phase = 'complete';
        showEndScreen();
    } else {
        phase = 'awaitNextClient';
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
    const scoreDelta = (current.scoreChange && typeof current.scoreChange[type] === 'number') ? current.scoreChange[type] : 0;
    score += scoreDelta;

    document.getElementById('score').innerText = 'Score: ' + score;
    hideChoiceButtons();

    followUpType = type;

    // does character have choice mood
    // does it contain a value for this specific choice?
    // trump -> has choice mood
    const mood = (current.choiceMood && current.choiceMood[type]) ? current.choiceMood[type] : type;
    setMood(mood);
    followUpIndex = 0;
    phase = 'followUp';

    startStep();
}

function good(event) {
    choose('good', event);
}

function bad(event) {
    choose('bad', event);
}

function third(event) {
    choose('third', event);
}

function nextClient(event) {
    if (event) {
        event.stopPropagation();
    }


    // phase becomes await next client => after player makes a choice/follow up dialogue finishes
    if (phase === 'awaitNextClient') {
        hideNextClientButton();
        moveToNextCharacter();
        return;
    }

    // need to click "next" button so it transitions to next character
    if (phase !== 'transition') {
        return;
    }

    hideNextClientButton();
    startCharacter();
}
function goBack(){
    window.location.href = "menu.html";
}

// DOMContentLoaded waits until all html elements exist
document.addEventListener('DOMContentLoaded', function () {
    const game = document.getElementById('game');
    if (game) {
        game.addEventListener('click', startStep);
    }

    hideChoiceButtons();
    hideNextClientButton();

    const endTutorialButton = document.getElementById('end-tutorial-btn');
    if (endTutorialButton) {
        endTutorialButton.addEventListener('click', goBack);
    }
    startCharacter();
});
// whole thing: startCharacter() -> startStep() -> showChoiceButtons() -> choose() -> 
// startStep() (follow-up loop) -> awaitNextClient -> moveToNextCharacter() -> 
// repeat until all charac are done -> showEndScreen -> restartGame()