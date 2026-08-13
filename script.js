/* =========================================
   GOOGLE SHEET CONNECTION
========================================= */

const GOOGLE_SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbw8zV1ARFrFXWlyPbVAbxAIcLRmpw6n5gjbQCkrFmG2tc-SF04q7lUxEbVS6SqpKogH/exec";


/* =========================================
   USER RESPONSE DATA
========================================= */

const responseData = {
    name: "",
    question1: "",
    question2: "",
    question3: "",
    canTell: "",
    proposal: "",
    finalMessage: ""
};


/* =========================================
   HELPER
========================================= */

const $ = (id) => document.getElementById(id);


function showScreen(id) {

    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    const screen = $(id);

    if (screen) {
        screen.classList.add("active");
    }
}


/* =========================================
   TYPEWRITER
========================================= */

function typeText(element, text, speed, callback) {

    element.textContent = "";

    let index = 0;

    function write() {

        if (index < text.length) {

            element.textContent += text[index];

            index++;

            setTimeout(write, speed);

        } else {

            if (callback) {
                callback();
            }

        }

    }

    write();
}


/* =========================================
   NAME
========================================= */

let herName = "";


$("nameContinue").addEventListener("click", startWebsite);


$("nameInput").addEventListener("keydown", function (e) {

    if (e.key === "Enter") {
        startWebsite();
    }

});


function startWebsite() {

    const name = $("nameInput").value.trim();

    if (!name) {

        $("nameInput").focus();

        return;
    }

    herName = name;

    responseData.name = herName;

    $("forHerText").textContent =
        `For ${herName} ❤️`;

    showScreen("forScreen");


    setTimeout(function () {

        showScreen("heartScreen");


        setTimeout(function () {

            showEnvelope();

        }, 3500);


    }, 2200);

}


/* =========================================
   ENVELOPE
========================================= */

function showEnvelope() {

    showScreen("envelopeScreen");

    const envelope = $("envelope");

    envelope.classList.remove("opened");

    envelope.classList.add("closed");

    $("envelopeHint").style.opacity = "1";
}


$("envelope").addEventListener("click", function () {

    const envelope = $("envelope");


    if (envelope.classList.contains("opened")) {
        return;
    }


    envelope.classList.remove("closed");

    envelope.classList.add("opened");

    $("envelopeHint").style.opacity = "0";


    setTimeout(function () {

        startMusic();

        showScreen("letterScreen");


        typeText(

            $("firstLetterText"),

`Dear ${herName},

If you're reading this, then you opened the letter.

I wanted to make something a little different —
something you could keep as a small memory.

So take your time.

There's more waiting for you.

— Aryan 🧿`,

            28,

            function () {

                $("letterContinue")
                    .classList.remove("hidden");

            }

        );

    }, 900);

});


/* =========================================
   BACKGROUND MUSIC
========================================= */

const song = $("loveSong");


function startMusic() {

    /*
       Song starts from 25 seconds
       Volume = 60%
    */

    song.currentTime = 25;

    song.volume = 0.60;


    const playPromise = song.play();


    if (playPromise !== undefined) {

        playPromise.catch(function () {

            console.log(
                "Music is waiting for browser permission."
            );

        });

    }

}


/* =========================================
   FIRST LETTER
========================================= */

$("letterContinue").addEventListener("click", function () {

    $("letterContinue")
        .classList.add("hidden");

    showScreen("honestScreen");

});


/* =========================================
   HONEST QUESTION
========================================= */

$("honestContinue").addEventListener("click", function () {

    showQuestion(1);

});


/* =========================================
   QUESTIONS
========================================= */

let currentQuestion = 1;


function showQuestion(number) {

    currentQuestion = number;

    showScreen("questionScreen");


    $("questionNumber").textContent =
        `Question ${number}`;


    $("textAnswerBox")
        .classList.add("hidden");


    $("yesNoBox")
        .classList.add("hidden");


    $("sorryBox")
        .classList.add("hidden");


    $("answerInput").value = "";


    /* QUESTION 1 */

    if (number === 1) {

        $("questionText").textContent =
            `How are you feeling today, ${herName}?`;

        $("textAnswerBox")
            .classList.remove("hidden");

    }


    /* QUESTION 2 */

    if (number === 2) {

        $("questionText").textContent =
            "Are you happy with me? ❤️";

        $("yesNoBox")
            .classList.remove("hidden");

    }


    /* QUESTION 3 */

    if (number === 3) {

        $("questionText").textContent =
            "What do you think about me?";

        $("textAnswerBox")
            .classList.remove("hidden");

    }

}


/* =========================================
   TEXT ANSWERS
========================================= */

$("answerContinue").addEventListener("click", function () {

    const answer =
        $("answerInput").value.trim();


    if (!answer) {

        $("answerInput").focus();

        return;
    }


    /* Q1 */

    if (currentQuestion === 1) {

        responseData.question1 = answer;

        showQuestion(2);

    }


    /* Q3 */

    else if (currentQuestion === 3) {

        responseData.question3 = answer;

        showScreen("tellScreen");

    }

});


/* =========================================
   QUESTION 2 YES
========================================= */

$("questionYes").addEventListener("click", function () {

    responseData.question2 = "Yes";

    showQuestion(3);

});


/* =========================================
   QUESTION 2 NO
========================================= */

$("questionNo").addEventListener("click", function () {

    responseData.question2 = "No";

    $("yesNoBox")
        .classList.add("hidden");


    $("sorryBox")
        .classList.remove("hidden");

});


$("sorryContinue").addEventListener("click", function () {

    showQuestion(3);

});


/* =========================================
   CAN I TELL YOU SOMETHING
========================================= */

$("tellYes").addEventListener("click", function () {

    responseData.canTell = "Yes";

    showPersonalMessage();

});


$("tellNo").addEventListener("click", function () {

    responseData.canTell = "No";

    $("rudeBox")
        .classList.remove("hidden");

});


$("rudeOk").addEventListener("click", function () {

    showPersonalMessage();

});


/* =========================================
   PERSONAL MESSAGE
========================================= */

function showPersonalMessage() {

    showScreen("messageScreen");

    $("personalMessageContinue")
        .classList.add("hidden");


    typeText(

        $("personalMessageText"),

`There are some things that are difficult to say out loud.

So I thought I'd write them here instead.

You have become a meaningful part of my life,
and I'm genuinely grateful for the moments,
the conversations and the memories.

I just wanted you to know that. ❤️`,

        30,

        function () {

            $("personalMessageContinue")
                .classList.remove("hidden");

        }

    );

}


$("personalMessageContinue").addEventListener("click", function () {

    showGiftScreen();

});


/* =========================================
   GIFT BOX
========================================= */

function showGiftScreen() {

    showScreen("giftScreen");

    $("giftBox")
        .classList.remove("opened");

    $("giftHint").textContent =
        "Tap to open";

}


$("giftBox").addEventListener("click", function () {

    const box = $("giftBox");


    if (box.classList.contains("opened")) {
        return;
    }


    box.classList.add("opened");


    $("giftHint").textContent =
        "Something from the heart...";


    setTimeout(function () {

        showProposalLetter();

    }, 1200);

});


/* =========================================
   PROPOSAL LETTER
========================================= */

function showProposalLetter() {

    showScreen("proposalLetterScreen");

    $("proposalContinue")
        .classList.add("hidden");


    typeText(

        $("proposalLetterText"),

`Maybe the easiest thing would be to simply ask.

But I wanted you to know why I'm asking.

I appreciate having you in my life,
and I would love to make more memories together.

So here's my question...

Will you be my partner? ❤️`,

        32,

        function () {

            $("proposalContinue")
                .classList.remove("hidden");

        }

    );

}


$("proposalContinue").addEventListener("click", function () {

    showScreen("proposalScreen");

});


/* =========================================
   PROPOSAL YES
========================================= */

$("proposalYes").addEventListener("click", function () {

    responseData.proposal = "Yes";

    showScreen("yesScreen");

});


/* =========================================
   PROPOSAL NO
========================================= */

$("proposalNo").addEventListener("click", function () {

    responseData.proposal = "No";

    showScreen("replyScreen");

});


/* =========================================
   YES SCREEN
========================================= */

$("yesContinue").addEventListener("click", function () {

    showScreen("replyScreen");

});


/* =========================================
   SEND FINAL MESSAGE
========================================= */

$("sendMessage").addEventListener("click", function () {

    const message =
        $("herMessage").value.trim();


    if (!message) {

        $("herMessage").focus();

        return;
    }


    responseData.finalMessage = message;


    /*
       Save everything to Google Sheet
       BEFORE moving to the video.
    */

    sendResponseToGoogleSheet();


    /*
       Stop background music
       before video starts.
    */

    song.pause();


    showScreen("videoIntroScreen");


    setTimeout(function () {

        showVideo();

    }, 2400);

});


/* =========================================
   SEND DATA TO GOOGLE SHEETS
========================================= */

function sendResponseToGoogleSheet() {

    console.log(
        "Sending response:",
        responseData
    );


    fetch(GOOGLE_SCRIPT_URL, {

        method: "POST",

        body: JSON.stringify(responseData)

    })

    .then(function (response) {

        return response.json();

    })

    .then(function (data) {

        console.log(
            "Google Sheet response:",
            data
        );

    })

    .catch(function (error) {

        console.error(
            "Google Sheet error:",
            error
        );

    });

}


/* =========================================
   VIDEO
========================================= */

const surpriseVideo =
    $("surpriseVideo");


function showVideo() {

    showScreen("videoScreen");


    surpriseVideo.currentTime = 0;

    surpriseVideo.muted = false;


    const videoPromise =
        surpriseVideo.play();


    if (videoPromise !== undefined) {

        videoPromise.catch(function () {

            console.log(
                "Video autoplay was blocked. Press Play."
            );

        });

    }

}


/* =========================================
   VIDEO FINISHED
========================================= */

surpriseVideo.addEventListener(
    "ended",
    function () {

        $("videoContinue")
            .classList.remove("hidden");

    }
);


/* =========================================
   VIDEO CONTINUE
========================================= */

$("videoContinue").addEventListener(
    "click",
    function () {

        surpriseVideo.pause();

        showScreen("finalScreen");

    }
);