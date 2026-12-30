
$(document).ready(function () {

    // ==========================================
    // PART 1: AJAX, PROMISE AND ASYNC/AWAIT
    // ==========================================

    // Settings are now stored directly in JavaScript
    let settings = {
        defaultMinutes: 5
    };

    // Convert settings into JSON data
    let jsonData = new Blob(
        [JSON.stringify(settings)],
        { type: "application/json" }
    );

    // Create temporary URL for JSON data
    let jsonURL = URL.createObjectURL(jsonData);


    // Load settings using AJAX and Promise
    function loadSettings() {

        return new Promise(function (resolve, reject) {

            $.ajax({

                url: jsonURL,
                method: "GET",
                dataType: "json",

                success: function (data) {

                    resolve(data);

                },

                error: function () {

                    reject("Unable to load settings.");

                }

            });

        });

    }


    // Async/Await function
    async function initializeWebsite() {

        try {

            settings = await loadSettings();

            remainingTime = settings.defaultMinutes * 60;

            updateTimer();

        }
        catch (error) {

            console.log(error);

            remainingTime = 300;

            updateTimer();

        }
        finally {

            // Release temporary URL
            URL.revokeObjectURL(jsonURL);

        }

    }


    // ==========================================
    // PART 2: REAL-TIME DIGITAL CLOCK
    // ==========================================
// REAL-WORLD CLOCK USING PUBLIC API

function updateClock() {

    $.ajax({
        url: "https://worldtime.timezone.io/api/timezone/Asia/Kathmandu",
        method: "GET",
        dataType: "json",

        success: function (data) {

            // Get time from API response
            let realTime = new Date(data.datetime);

            let hours = String(realTime.getHours()).padStart(2, "0");
            let minutes = String(realTime.getMinutes()).padStart(2, "0");
            let seconds = String(realTime.getSeconds()).padStart(2, "0");

            $("#clock").text(hours + ":" + minutes + ":" + seconds);
        },

        error: function () {
            $("#clock").text("Unable to load time");
        }
    });
}

// Get real time from API when website loads
updateClock();

// Update clock display every second
setInterval(function () {
    updateClock();
}, 1000);


    // ==========================================
    // PART 3: HAMBURGER MENU AND NAVIGATION
    // ==========================================

    // Open and close menu
    $("#menuBtn").click(function () {

        $("#navigationMenu").toggleClass("show");

        let isOpen = $("#navigationMenu").hasClass("show");

        $(this).attr("aria-expanded", isOpen);

    });


    // Close menu function
    function closeMenu() {

        $("#navigationMenu").removeClass("show");

        $("#menuBtn").attr("aria-expanded", "false");

    }


    // Close menu when clicking outside
    $(document).on("click", function (event) {

        if (!$(event.target).closest(".menu-container").length) {

            closeMenu();

        }

    });


    // Switch between sections
    $("#navigationMenu").on("click", ".nav-btn", function () {

        let section = $(this).data("section");

        let title = $(this).data("title");


        $(".nav-btn").removeClass("active");

        $(this).addClass("active");


        $(".tool-section").removeClass("active");

        $("#" + section).addClass("active");


        $("#pageTitle").text(title);


        // Automatically close menu
        closeMenu();

    });


    // ==========================================
    // PART 4: COUNTDOWN TIMER
    // ==========================================

    let remainingTime = 300;

    let timerInterval = null;

    let timerEndTime = 0;

    let timerState = "idle";


    // Convert seconds into MM:SS
    function formatTimer(seconds) {

        let minutes = Math.floor(seconds / 60);

        let secs = seconds % 60;

        return String(minutes).padStart(2, "0") +
            ":" +
            String(secs).padStart(2, "0");

    }


    // Update timer display
    function updateTimer() {

        $("#timerDisplay").text(
            formatTimer(remainingTime)
        );

    }


    // Update timer button
    function updateTimerButton() {

        let button = $("#timerToggle");

        if (timerState === "running") {

            button.text("⏸ Pause");

            button.removeClass("start").addClass("pause");

        }
        else if (timerState === "paused") {

            button.text("▶ Resume");

            button.removeClass("start").addClass("pause");

        }
        else {

            button.text("▶ Start");

            button.removeClass("pause").addClass("start");

        }

    }


    // Finish countdown
    function finishTimer() {

        clearInterval(timerInterval);

        timerInterval = null;

        remainingTime = 0;

        timerState = "finished";

        updateTimer();

        updateTimerButton();

        $("#timerMessage").text("🎉 Time's Up!");

    }


    // Start or resume timer
    function startTimer() {

        if (timerState === "running") {
            return;
        }

        if (remainingTime <= 0) {

            $("#timerMessage").text(
                "Please increase the time or reset the timer."
            );

            return;

        }


        timerEndTime = Date.now() + remainingTime * 1000;

        timerState = "running";

        updateTimerButton();

        $("#timerMessage").text("Timer is running...");


        timerInterval = setInterval(function () {

            remainingTime = Math.max(
                0,
                Math.ceil((timerEndTime - Date.now()) / 1000)
            );

            updateTimer();

            if (remainingTime <= 0) {

                finishTimer();

            }

        }, 100);

    }


    // Pause timer
    function pauseTimer() {

        if (timerState !== "running") {
            return;
        }


        remainingTime = Math.max(
            0,
            Math.ceil((timerEndTime - Date.now()) / 1000)
        );


        clearInterval(timerInterval);

        timerInterval = null;


        if (remainingTime <= 0) {

            finishTimer();

            return;

        }


        timerState = "paused";

        updateTimer();

        updateTimerButton();

        $("#timerMessage").text("Timer paused.");

    }


    // Reset timer
    function resetTimer() {

        clearInterval(timerInterval);

        timerInterval = null;

        remainingTime = settings.defaultMinutes * 60;

        timerState = "idle";

        updateTimer();

        updateTimerButton();

        $("#timerMessage").text("Timer reset to default.");

    }


    // Increase time by one minute
    function increaseTimer() {

        if (timerState === "running") {

            remainingTime = Math.max(
                0,
                Math.ceil((timerEndTime - Date.now()) / 1000)
            );

        }


        remainingTime += 60;


        if (timerState === "running") {

            timerEndTime = Date.now() + remainingTime * 1000;

        }


        if (timerState === "finished") {

            timerState = "idle";

        }


        updateTimer();

        updateTimerButton();

        $("#timerMessage").text("Time increased by 1 minute.");

    }


    // Decrease time by one minute
    function decreaseTimer() {

        if (timerState === "running") {

            remainingTime = Math.max(
                0,
                Math.ceil((timerEndTime - Date.now()) / 1000)
            );

        }


        remainingTime = Math.max(0, remainingTime - 60);


        if (timerState === "running") {

            if (remainingTime === 0) {

                finishTimer();

                return;

            }

            timerEndTime = Date.now() + remainingTime * 1000;

        }


        if (remainingTime === 0) {

            if (timerState === "paused" || timerState === "idle") {

                timerState = "finished";

                $("#timerMessage").text("🎉 Time's Up!");

            }

        }
        else {

            if (timerState === "finished") {

                timerState = "idle";

            }

            $("#timerMessage").text("Time decreased by 1 minute.");

        }


        updateTimer();

        updateTimerButton();

    }


    // ==========================================
    // PART 5: STOPWATCH
    // ==========================================

    let elapsedTime = 0;

    let stopwatchStartTime = 0;

    let stopwatchInterval = null;

    let stopwatchState = "idle";


    // Convert milliseconds into HH:MM:SS
    function formatStopwatch(milliseconds) {

        let totalSeconds = Math.floor(milliseconds / 1000);

        let hours = Math.floor(totalSeconds / 3600);

        let minutes = Math.floor((totalSeconds % 3600) / 60);

        let seconds = totalSeconds % 60;


        return String(hours).padStart(2, "0") +
            ":" +
            String(minutes).padStart(2, "0") +
            ":" +
            String(seconds).padStart(2, "0");

    }


    // Update stopwatch display
    function updateStopwatch() {

        let currentTime = elapsedTime;

        if (stopwatchState === "running") {

            currentTime += Date.now() - stopwatchStartTime;

        }

        $("#stopwatchDisplay").text(
            formatStopwatch(currentTime)
        );

    }


    // Update stopwatch button
    function updateStopwatchButton() {

        let button = $("#stopwatchToggle");

        if (stopwatchState === "running") {

            button.text("⏸ Pause");

            button.removeClass("start").addClass("pause");

        }
        else if (stopwatchState === "paused") {

            button.text("▶ Resume");

            button.removeClass("start").addClass("pause");

        }
        else {

            button.text("▶ Start");

            button.removeClass("pause").addClass("start");

        }

    }


    // Start or resume stopwatch
    function startStopwatch() {

        if (stopwatchState === "running") {
            return;
        }


        stopwatchStartTime = Date.now();

        stopwatchState = "running";

        updateStopwatchButton();

        $("#stopwatchMessage").text("Stopwatch is running...");


        stopwatchInterval = setInterval(function () {

            updateStopwatch();

        }, 100);

    }


    // Pause stopwatch
    function pauseStopwatch() {

        if (stopwatchState !== "running") {
            return;
        }


        elapsedTime += Date.now() - stopwatchStartTime;

        clearInterval(stopwatchInterval);

        stopwatchInterval = null;

        stopwatchState = "paused";


        updateStopwatch();

        updateStopwatchButton();

        $("#stopwatchMessage").text("Stopwatch paused.");

    }


    // Reset stopwatch
    function resetStopwatch() {

        clearInterval(stopwatchInterval);

        stopwatchInterval = null;

        elapsedTime = 0;

        stopwatchStartTime = 0;

        stopwatchState = "idle";


        updateStopwatch();

        updateStopwatchButton();

        $("#stopwatchMessage").text("Stopwatch reset.");

    }


    // ==========================================
    // PART 6: CLICK COUNTER
    // ==========================================

    let count = 0;


    // Update counter display
    function updateCounter() {

        $("#counterDisplay").text(count);

    }


    // Increase counter
    function incrementCounter() {

        count++;

        updateCounter();

    }


    // Decrease counter
    function decrementCounter() {

        count--;

        updateCounter();

    }


    // Reset counter
    function resetCounter() {

        count = 0;

        updateCounter();

    }


    // ==========================================
    // PART 7: EVENT DELEGATION
    // ==========================================

    $(".main-content").on("click", "[data-action]", function () {

        let action = $(this).data("action");


        switch (action) {

            // Countdown Timer

            case "timer-toggle":

                if (timerState === "running") {

                    pauseTimer();

                }
                else {

                    startTimer();

                }

                break;


            case "timer-reset":

                resetTimer();

                break;


            case "increase":

                increaseTimer();

                break;


            case "decrease":

                decreaseTimer();

                break;


            // Stopwatch

            case "stopwatch-toggle":

                if (stopwatchState === "running") {

                    pauseStopwatch();

                }
                else {

                    startStopwatch();

                }

                break;


            case "stopwatch-reset":

                resetStopwatch();

                break;


            // Click Counter

            case "increment":

                incrementCounter();

                break;


            case "decrement":

                decrementCounter();

                break;


            case "counter-reset":

                resetCounter();

                break;

        }

    });


    // ==========================================
    // INITIALIZE WEBSITE
    // ==========================================

    updateClock();

    updateTimer();

    updateStopwatch();

    updateCounter();

    updateTimerButton();

    updateStopwatchButton();

    initializeWebsite();

});
