// =====================================================
// VIJJU VOICE CAMERA
// =====================================================


// =====================================================
// HTML ELEMENTS
// =====================================================

const welcomeScreen =
    document.getElementById("welcomeScreen");

const cameraScreen =
    document.getElementById("cameraScreen");

const countdown =
    document.getElementById("countdown");

const welcomeMessage =
    document.getElementById("welcomeMessage");

const video =
    document.getElementById("video");

const canvas =
    document.getElementById("canvas");

const welcomeStatus =
    document.getElementById("welcomeMessage");

const commandStatus =
    document.getElementById("commandStatus");

const effectName =
    document.getElementById("effectName");

const cameraEffectLabel =
    document.getElementById(
        "cameraEffectLabel"
    );

const photoSection =
    document.getElementById(
        "photoSection"
    );

const capturedPhoto =
    document.getElementById(
        "capturedPhoto"
    );

const downloadButton =
    document.getElementById(
        "downloadButton"
    );

const retakeButton =
    document.getElementById(
        "retakeButton"
    );

const photoEffect =
    document.getElementById(
        "photoEffect"
    );


// =====================================================
// VARIABLES
// =====================================================

let cameraStream = null;

let cameraStarted = false;

let recognition = null;

let currentEffect = "normal";

let vijjuIndex = 0;


// =====================================================
// EFFECT DATABASE
// =====================================================

const effects = {

    normal: {

        name: "Normal",

        filter: "none"

    },


    blur: {

        name: "Blur",

        filter: "blur(8px)"

    },


    blackwhite: {

        name: "Black & White",

        filter:
            "grayscale(100%)"

    },


    sepia: {

        name: "Sepia",

        filter:
            "sepia(100%)"

    },


    bright: {

        name: "Bright",

        filter:
            "brightness(160%)"

    },


    dark: {

        name: "Dark",

        filter:
            "brightness(55%)"

    },


    negative: {

        name: "Negative",

        filter:
            "invert(100%)"

    },


    colorful: {

        name: "Colorful",

        filter:
            "saturate(250%)"

    },


    contrast: {

        name: "High Contrast",

        filter:
            "contrast(180%)"

    },


    warm: {

        name: "Warm",

        filter:
            "sepia(30%) saturate(150%) brightness(105%)"

    },


    cool: {

        name: "Cool",

        filter:
            "hue-rotate(180deg) saturate(120%)"

    },


    cinematic: {

        name: "Cinematic",

        filter:
            "contrast(125%) saturate(85%) brightness(90%)"

    },


    dream: {

        name: "Dream",

        filter:
            "brightness(110%) saturate(120%) blur(1px)"

    },


    vintage: {

        name: "Vintage",

        filter:
            "sepia(60%) contrast(110%) saturate(80%)"

    },


    dramatic: {

        name: "Dramatic",

        filter:
            "contrast(160%) brightness(85%) saturate(120%)"

    },


    soft: {

        name: "Soft",

        filter:
            "brightness(110%) contrast(90%) saturate(90%)"

    }

};


// =====================================================
// VIJJU EFFECT SEQUENCE
// =====================================================

const vijjuSequence = [

    "normal",

    "blackwhite",

    "sepia",

    "blur",

    "bright",

    "dark",

    "negative",

    "colorful",

    "cinematic",

    "warm",

    "cool",

    "dream",

    "vintage",

    "dramatic",

    "soft"

];


// =====================================================
// 5 SECOND WELCOME COUNTDOWN
// =====================================================

let seconds = 5;


countdown.innerText =
    seconds;


const countdownTimer =
    setInterval(
        function() {

            seconds--;

            if (seconds > 0) {

                countdown.innerText =
                    seconds;

            }


            if (seconds === 0) {

                countdown.innerText =
                    "✨";

                welcomeMessage.innerText =
                    "Opening your camera...";

                clearInterval(
                    countdownTimer
                );

                setTimeout(
                    openCamera,
                    1200
                );

            }

        },
        1000
    );


// =====================================================
// SPEECH RECOGNITION
// =====================================================

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;


if (!SpeechRecognition) {

    welcomeMessage.innerText =
        "Please use Google Chrome for voice control.";

}
else {

    recognition =
        new SpeechRecognition();


    recognition.continuous = true;

    recognition.interimResults = false;

    recognition.lang = "en-US";


    recognition.onstart =
        function() {

            if (cameraStarted) {

                commandStatus.innerText =
                    "🎤 Listening for commands...";

            }

        };


    recognition.onresult =
        function(event) {


            const result =
                event.results[
                    event.results.length - 1
                ];


            const spokenText =
                result[0]
                    .transcript
                    .toLowerCase()
                    .trim();


            console.log(
                "You said:",
                spokenText
            );


            // -----------------------------------------
            // CAMERA NOT READY
            // -----------------------------------------

            if (!cameraStarted) {

                return;

            }


            commandStatus.innerText =
                "🗣️ You said: " +
                spokenText;


            // -----------------------------------------
            // VIJJU
            // -----------------------------------------

            if (
                spokenText.includes(
                    "vijju"
                )
            ) {

                nextVijjuEffect();

                return;

            }


            // -----------------------------------------
            // CAPTURE
            // -----------------------------------------

            if (
                spokenText.includes(
                    "capture"
                ) ||

                spokenText.includes(
                    "take photo"
                ) ||

                spokenText.includes(
                    "take a photo"
                ) ||

                spokenText.includes(
                    "take picture"
                ) ||

                spokenText.includes(
                    "click photo"
                )
            ) {

                capturePhoto();

                return;

            }


            // -----------------------------------------
            // EFFECTS
            // -----------------------------------------

            detectEffect(
                spokenText
            );

        };


    recognition.onerror =
        function(event) {

            console.log(
                "Speech error:",
                event.error
            );

        };


    recognition.onend =
        function() {

            setTimeout(
                function() {

                    try {

                        recognition.start();

                    }
                    catch(error) {

                        // Already running

                    }

                },
                300
            );

        };


    // Start voice recognition

    try {

        recognition.start();

    }
    catch(error) {

        console.log(error);

    }

}


// =====================================================
// OPEN CAMERA
// =====================================================

async function openCamera() {


    if (cameraStarted) {

        return;

    }


    try {


        welcomeMessage.innerText =
            "Requesting camera permission...";


        // -----------------------------------------
        // REQUEST HIGH QUALITY CAMERA
        // -----------------------------------------

        cameraStream =
            await navigator.mediaDevices
                .getUserMedia({

                    video: {

                        width: {
                            ideal: 1920
                        },

                        height: {
                            ideal: 1080
                        },

                        frameRate: {
                            ideal: 30,
                            max: 60
                        },

                        facingMode:
                            "user"

                    },

                    audio: true

                });


        cameraStarted = true;


        // -----------------------------------------
        // HIDE WELCOME
        // -----------------------------------------

        welcomeScreen.classList.add(
            "hidden"
        );


        cameraScreen.classList.remove(
            "hidden"
        );


        // -----------------------------------------
        // CONNECT CAMERA
        // -----------------------------------------

        video.srcObject =
            cameraStream;


        await video.play();


        commandStatus.innerText =
            "🎤 Listening for Capture or effects";


        console.log(
            "HD camera started"
        );


    }
    catch(error) {


        console.error(
            "Camera error:",
            error
        );


        welcomeMessage.innerText =
            "❌ Camera permission required.";


        alert(
            "Please allow camera and microphone permission and reload the page."
        );

    }

}


// =====================================================
// DETECT EFFECT
// =====================================================

function detectEffect(text) {


    // NORMAL

    if (
        text.includes("normal") ||
        text.includes("original") ||
        text.includes("clear")
    ) {

        setEffect(
            "normal"
        );

        return;

    }


    // BLUR

    if (
        text.includes("blur") ||
        text.includes("blurry")
    ) {

        setEffect(
            "blur"
        );

        return;

    }


    // BLACK & WHITE

    if (
        text.includes(
            "black and white"
        ) ||

        text.includes(
            "black white"
        ) ||

        text.includes(
            "black and whit"
        ) ||

        text.includes(
            "grayscale"
        ) ||

        text.includes(
            "gray scale"
        ) ||

        text.includes(
            "grey scale"
        )
    ) {

        setEffect(
            "blackwhite"
        );

        return;

    }


    // SEPIA

    if (
        text.includes("sepia") ||
        text.includes("vintage")
    ) {

        setEffect(
            "sepia"
        );

        return;

    }


    // BRIGHT

    if (
        text.includes("bright") ||
        text.includes("brightness")
    ) {

        setEffect(
            "bright"
        );

        return;

    }


    // DARK

    if (
        text.includes("dark")
    ) {

        setEffect(
            "dark"
        );

        return;

    }


    // NEGATIVE

    if (
        text.includes("negative") ||
        text.includes("invert")
    ) {

        setEffect(
            "negative"
        );

        return;

    }


    // COLORFUL

    if (
        text.includes("colorful") ||
        text.includes("color")
    ) {

        setEffect(
            "colorful"
        );

        return;

    }


    // CONTRAST

    if (
        text.includes("contrast")
    ) {

        setEffect(
            "contrast"
        );

        return;

    }


    // WARM

    if (
        text.includes("warm")
    ) {

        setEffect(
            "warm"
        );

        return;

    }


    // COOL

    if (
        text.includes("cool")
    ) {

        setEffect(
            "cool"
        );

        return;

    }


    // CINEMATIC

    if (
        text.includes("cinematic") ||
        text.includes("movie")
    ) {

        setEffect(
            "cinematic"
        );

        return;

    }


    // DREAM

    if (
        text.includes("dream") ||
        text.includes("dreamy")
    ) {

        setEffect(
            "dream"
        );

        return;

    }


    // DRAMATIC

    if (
        text.includes("dramatic")
    ) {

        setEffect(
            "dramatic"
        );

        return;

    }


    // SOFT

    if (
        text.includes("soft")
    ) {

        setEffect(
            "soft"
        );

        return;

    }

}


// =====================================================
// SET EFFECT
// =====================================================

function setEffect(effectKey) {


    if (
        !effects[effectKey]
    ) {

        return;

    }


    currentEffect =
        effectKey;


    const effect =
        effects[effectKey];


    // Apply live effect

    video.style.filter =
        effect.filter;


    // Update text

    effectName.innerText =
        effect.name;


    cameraEffectLabel.innerText =
        effect.name
            .toUpperCase();


    commandStatus.innerText =
        "✨ Effect changed to " +
        effect.name;


    console.log(
        "Current effect:",
        effect.name
    );

}


// =====================================================
// VIJJU = NEXT EFFECT
// =====================================================

function nextVijjuEffect() {


    const nextEffect =
        vijjuSequence[
            vijjuIndex
        ];


    setEffect(
        nextEffect
    );


    commandStatus.innerText =
        "💫 Vijju → " +
        effects[nextEffect].name;


    // Move to next effect

    vijjuIndex++;


    if (
        vijjuIndex >=
        vijjuSequence.length
    ) {

        vijjuIndex = 0;

    }

}


// =====================================================
// CAPTURE HIGH QUALITY PHOTO
// =====================================================

function capturePhoto() {


    if (
        !cameraStream
    ) {

        alert(
            "Camera is not ready."
        );

        return;

    }


    if (
        video.videoWidth === 0
    ) {

        alert(
            "Please wait for the camera."
        );

        return;

    }


    // -----------------------------------------
    // CANVAS = ACTUAL CAMERA RESOLUTION
    // -----------------------------------------

    canvas.width =
        video.videoWidth;


    canvas.height =
        video.videoHeight;


    const context =
        canvas.getContext(
            "2d"
        );


    // -----------------------------------------
    // HIGH QUALITY
    // -----------------------------------------

    context.imageSmoothingEnabled =
        true;


    context.imageSmoothingQuality =
        "high";


    // -----------------------------------------
    // APPLY CURRENT EFFECT
    // -----------------------------------------

    context.filter =
        effects[
            currentEffect
        ].filter;


    // -----------------------------------------
    // MIRROR PHOTO
    // -----------------------------------------

    context.save();


    context.translate(
        canvas.width,
        0
    );


    context.scale(
        -1,
        1
    );


    context.drawImage(
        video,
        0,
        0,
        canvas.width,
        canvas.height
    );


    context.restore();


    // -----------------------------------------
    // CREATE HIGH QUALITY JPEG
    // -----------------------------------------

    const imageURL =
        canvas.toDataURL(
            "image/jpeg",
            0.95
        );


    // -----------------------------------------
    // SHOW PHOTO
    // -----------------------------------------

    capturedPhoto.src =
        imageURL;


    photoSection.classList.remove(
        "hidden"
    );


    // -----------------------------------------
    // DOWNLOAD
    // -----------------------------------------

    downloadButton.href =
        imageURL;


    downloadButton.download =
        "VoiceCamera-" +
        currentEffect +
        "-HD.jpg";


    // -----------------------------------------
    // PHOTO INFO
    // -----------------------------------------

    photoEffect.innerText =
        "Captured in " +
        effects[
            currentEffect
        ].name +
        " • HD Quality";


    commandStatus.innerText =
        "📸 HD photo captured!";


    // -----------------------------------------
    // SHOW RESULT
    // -----------------------------------------

    setTimeout(
        function() {

            photoSection.scrollIntoView({

                behavior: "smooth",

                block: "center"

            });

        },
        100
    );

}


// =====================================================
// RETAKE / CAPTURE AGAIN
// =====================================================

retakeButton.addEventListener(
    "click",
    function() {


        photoSection.classList.add(
            "hidden"
        );


        commandStatus.innerText =
            '🎤 Say "Capture" for another photo';


        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    }
);


// =====================================================
// STOP CAMERA WHEN PAGE CLOSES
// =====================================================

window.addEventListener(
    "beforeunload",
    function() {


        if (
            cameraStream
        ) {

            cameraStream
                .getTracks()
                .forEach(
                    function(track) {

                        track.stop();

                    }
                );

        }

    }
);