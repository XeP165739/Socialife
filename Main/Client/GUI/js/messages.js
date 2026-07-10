function getId(name) {
    const val = document.getElementById(name);
    if (!val) throw new Error(`Element Id #${name}`);
    return val;
}

export async function init({ signal }) {
    const abortCheck = () => {
        if (signal?.aborted) throw new Error("initMess");
    };

    let mediaQuery = null;
    let resizeHandler = null;

    try {
        const mainView = getId('main-content');
<<<<<<< HEAD
<<<<<<< HEAD
        const logo = getId('main-logo');
        const refresh = getId('refresh');
=======
>>>>>>> e370e30 (Add profile and messages JavaScript modules, along with CSS for responsive design)
=======
        const logo = getId('main-logo');
        const refresh = getId('refresh');
>>>>>>> 686b76f (feat: implement settings module and enhance navigation with refresh functionality)
        const html = {};

        try {
            const response = async () => {
                const [convRes, msgRes] = await Promise.all([
                    fetch('./html/mess-conv.html'),
                    fetch('./html/mess-msg.html')
                ]);

                if (!convRes.ok || !msgRes.ok) throw new Error(`HTTP error!`);

                const [convDat, msgDat] = await Promise.all([
                    convRes.text(),
                    msgRes.text()
                ]);

                return { convDat, msgDat };
            };

            const data = await response();
            html.conv = data.convDat;
            html.msg = data.msgDat;
        } catch (error) {
            console.error(`Failed to load components`, error);
            return;
        }

        abortCheck();

<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> 686b76f (feat: implement settings module and enhance navigation with refresh functionality)
        // helpers
        const back = (e) => {
            e.preventDefault();
            console.log("Back to convo");
            mainView.innerHTML = html.conv;
            refresh.href = "./skeleton.html";
            logo.src = "./images/Socialife-stamp.png";
        };

<<<<<<< HEAD
=======
>>>>>>> e370e30 (Add profile and messages JavaScript modules, along with CSS for responsive design)
=======
>>>>>>> 686b76f (feat: implement settings module and enhance navigation with refresh functionality)
        mediaQuery = window.matchMedia('(max-width: 768px)');

        resizeHandler = (e) => {
            if (signal?.aborted) {
                mediaQuery.removeEventListener('change', resizeHandler);
                return;
            }

            if (e.matches) {
<<<<<<< HEAD
<<<<<<< HEAD
                mainView.innerHTML = html.conv;

                mainView.addEventListener('click', (e) => {
                    const andreiBtn = e.target.closest('#andrei');

                    if (andreiBtn) {
                        e.preventDefault();
                        console.log("View messages");
                        mainView.innerHTML = html.msg;
                        refresh.href = "#";
                        logo.src = "./images/icon/back.png";
                    }
                });

                logo.addEventListener('click', back);
            } else {
                refresh.href = "./skeleton.html";
                logo.src = "./images/Socialife-stamp.png";
                mainView.innerHTML = html.conv + html.msg;
                logo.removeEventListener('click', back);
=======
                mainView.innerHTML = html.conv; 
=======
                mainView.innerHTML = html.conv;
>>>>>>> 686b76f (feat: implement settings module and enhance navigation with refresh functionality)

                mainView.addEventListener('click', (e) => {
                    const andreiBtn = e.target.closest('#andrei');

                    if (andreiBtn) {
                        e.preventDefault();
                        console.log("View messages");
                        mainView.innerHTML = html.msg;
                        refresh.href = "#";
                        logo.src = "./images/icon/back.png";
                    }
                });

                logo.addEventListener('click', back);
            } else {
<<<<<<< HEAD
                mainView.innerHTML = html.conv + html.msg; 
>>>>>>> e370e30 (Add profile and messages JavaScript modules, along with CSS for responsive design)
=======
                refresh.href = "./skeleton.html";
                logo.src = "./images/Socialife-stamp.png";
                mainView.innerHTML = html.conv + html.msg;
                logo.removeEventListener('click', back);
>>>>>>> 686b76f (feat: implement settings module and enhance navigation with refresh functionality)
            }
        };

        resizeHandler(mediaQuery);

        mediaQuery.addEventListener('change', resizeHandler);

        signal?.addEventListener('abort', () => {
            if (mediaQuery && resizeHandler) {
                mediaQuery.removeEventListener('change', resizeHandler);
                console.log("Permanently unlinked message window resize listeners.");
            }
        });

        console.log("Message module successfully attached and running.");

    } catch (error) {
        if (mediaQuery && resizeHandler) {
            mediaQuery.removeEventListener('change', resizeHandler);
        }

        if (error.message === "initMess") {
            console.error('Message process aborted safely.');
        } else {
            console.error(error);
        }
    }
}