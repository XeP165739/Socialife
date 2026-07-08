<<<<<<< HEAD
function getId(name) {
=======
function getId(name){
>>>>>>> c3b8391 (Add skeleton HTML structure for the Socialife messages page)
    const val = document.getElementById(name);
    if (!val) throw new Error(`Element Id #${name}`);
    return val;
}

<<<<<<< HEAD
export async function initHome({ signal }) {
    let currentActionAbortController = null;

    const abortCheck = () => {
        if (signal?.aborted) throw new Error("initHome");
    }

    try {
        abortCheck();
        const main_view = getId("main-content");
        const triggers = document.querySelectorAll('.icon-btn');

        triggers.forEach((trigger) => {
            trigger.addEventListener('click', async (e) => {
                const action = trigger.getAttribute('action-button');
                e.preventDefault();

                try {
                    const module = await import(`../js/${action}.js`);

                    if(signal.aborted) return;

                    module.init({signal});
                } catch (error) {
                    if (error.name !== 'AbortError') {
                        console.error("Navigation routing error encountered:", error);
                    } else {
                        console.log(error.message);
                    }
                }
            });
        });

        abortCheck();

        console.log("Home fully rendered");
    } catch (error) {
        if (error.message === "initHome") {
            console.error("Home Aborted mid-session");
        } else {
            console.error(error);
        }
    }
=======
export async function initHome(params) {
    console.log("home init");

    const main_view = getId("main-content");

    const id = {
        message: getId("message-icon"),
        timeline: getId("timeline-icon")
    };

<<<<<<< HEAD
    id.message.addEventListener('click', async () => {
        const message_module = await import(`../js/message.js?v=${Date.now()}`);
        message_module.initMess();
    });
>>>>>>> c3b8391 (Add skeleton HTML structure for the Socialife messages page)
=======
    const initModule = (id, filename) => {
        id.addEventListener('click', async (e) => {
            e.preventDefault();
            const module = await import(`../js/${filename}?v=${Date.now()}`);
            module.init();
        });
    };

    initModule(id.message, 'message.js');
    initModule(id.timeline, 'timeline.js');
>>>>>>> 71ffb7f (Refactor messaging and timeline features: update HTML structure, enhance CSS styles, and streamline JavaScript module imports)
}