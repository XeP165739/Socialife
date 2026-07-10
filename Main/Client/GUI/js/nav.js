<<<<<<< HEAD
<<<<<<< HEAD
function getId(name) {
=======
function getId(name){
>>>>>>> c3b8391 (Add skeleton HTML structure for the Socialife messages page)
=======
function getId(name) {
>>>>>>> f7d70cd (feat: add settings page and update navigation structure)
    const val = document.getElementById(name)
    if (!val) throw new Error(`element id #${name} not found`);
    return val;
}

<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> f7d70cd (feat: add settings page and update navigation structure)
async function nav_factory(main_view, html, nav, signal) {
    switch (nav) {
        case "profile": {
            main_view.innerHTML = html.profile;
            if (signal.aborted) return;
<<<<<<< HEAD

            const profile_module = await import(`./profile.js`);
            if (signal.aborted) return;

            profile_module.initProfile({signal});
            break;
        }
        case "home": {
            main_view.innerHTML = html.home;
            if (signal.aborted) return;

            const home_module = await import(`./home.js`);
            if (signal.aborted) return;

            home_module.initHome({signal});
            break;
        }
        case 'saved': {
            main_view.innerHTML = html.saved;

=======
async function view_main(main_view, html, nav){
   switch(nav) {
        case "home": {
            main_view.innerHTML = html.feed + html.suggest;

            const home_module = await import(`../js/home.js?v=${Date.now()}`);
            home_module.initHome();
>>>>>>> c3b8391 (Add skeleton HTML structure for the Socialife messages page)
=======

            const profile_module = await import(`./profile.js`);
            if (signal.aborted) return;

            profile_module.initProfile({signal});
>>>>>>> f7d70cd (feat: add settings page and update navigation structure)
            break;
        }
        case "home": {
            main_view.innerHTML = html.home;
            if (signal.aborted) return;

            const home_module = await import(`./home.js`);
            if (signal.aborted) return;

            home_module.initHome({signal});
            break;
        }
        case 'saved': {
            main_view.innerHTML = html.saved;

            break;
        }
        case "friends": {
            main_view.innerHTML = html.friends;

            break;
        }
<<<<<<< HEAD
<<<<<<< HEAD
        case "settings": {
            main_view.innerHTML = html.settings;

            if (signal.aborted) return;

            const settings_module = await import(`./settings.js`);
            if (signal.aborted) return;

            settings_module.initSettings({signal});

            break;
        }
        default: {
=======
        default : {
>>>>>>> c3b8391 (Add skeleton HTML structure for the Socialife messages page)
=======
        case "settings": {
            main_view.innerHTML = html.settings;

            if (signal.aborted) return;

            const settings_module = await import(`./settings.js`);
            if (signal.aborted) return;

            settings_module.initSettings({signal});

            break;
        }
        default: {
>>>>>>> f7d70cd (feat: add settings page and update navigation structure)
            console.error(`nav name not valid ${nav}`);
        }
    }
}

<<<<<<< HEAD
<<<<<<< HEAD
=======
// async function navFactory(main_view, html, nav){
//     switch(nav) {
//         case "home" : {
//             return 
//         }
//         default : {
//             console.error(`nav name not valid ${nav}`);
//         }
//     }
// }

>>>>>>> c3b8391 (Add skeleton HTML structure for the Socialife messages page)
=======
>>>>>>> ace55b7 (Add saved posts page with responsive styles and navigation updates)
async function fetchHtml() {
    const html = {}

    try {
        const response = (async () => {
<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD
            const [profileRes, feedRes, suggestRes, savedRes, friendsRes, settingsRes] = await Promise.all([
                fetch("./html/profile.html"),
                fetch('./html/home-feed.html'),
                fetch('./html/home-suggest.html'),
                fetch('./html/saved.html'),
                fetch('./html/friends.html'),
                fetch('./html/settings.html'),
            ]);

            if (!profileRes.ok || !feedRes.ok || !suggestRes.ok || !savedRes.ok || !friendsRes.ok || !settingsRes.ok) throw new Error(`response failed: \n> profile code ${profileRes.status} \n> feed code ${feedRes.status} \n> suggest code ${suggestRes.status} \n> saved code ${savedRes.status} \n> friends code ${friendsRes.status} \n> settings code ${settingsRes.status}`);

            const [profileDat, feedDat, suggestDat, savedDat, friendsDat, settingsDat] = await Promise.all([
                profileRes.text(),
                feedRes.text(),
                suggestRes.text(),
                savedRes.text(),
                friendsRes.text(),
                settingsRes.text(),
            ]);

            return { profileDat, feedDat, suggestDat, savedDat, friendsDat, settingsDat};
=======
            const [feedRes, suggestRes, freindsRes] = await Promise.all([
=======
            const [feedRes, suggestRes, savedRes, freindsRes] = await Promise.all([
>>>>>>> 5e7a9d0 (Refactor file paths for images and styles, remove homepage, and add saved posts page)
=======
            const [profileRes, feedRes, suggestRes, savedRes, friendsRes, settingsRes] = await Promise.all([
                fetch("./html/profile.html"),
>>>>>>> f7d70cd (feat: add settings page and update navigation structure)
                fetch('./html/home-feed.html'),
                fetch('./html/home-suggest.html'),
                fetch('./html/saved.html'),
                fetch('./html/friends.html'),
                fetch('./html/settings.html'),
            ]);

            if (!profileRes.ok || !feedRes.ok || !suggestRes.ok || !savedRes.ok || !friendsRes.ok || !settingsRes.ok) throw new Error(`response failed: \n> profile code ${profileRes.status} \n> feed code ${feedRes.status} \n> suggest code ${suggestRes.status} \n> saved code ${savedRes.status} \n> friends code ${friendsRes.status} \n> settings code ${settingsRes.status}`);

            const [profileDat, feedDat, suggestDat, savedDat, friendsDat, settingsDat] = await Promise.all([
                profileRes.text(),
                feedRes.text(),
                suggestRes.text(),
                savedRes.text(),
                friendsRes.text(),
                settingsRes.text(),
            ]);

<<<<<<< HEAD
<<<<<<< HEAD
            return {feedDat, suggestDat, friendsDat};
>>>>>>> c3b8391 (Add skeleton HTML structure for the Socialife messages page)
=======
            return {feedDat, suggestDat, savedDat, friendsDat};
>>>>>>> 5e7a9d0 (Refactor file paths for images and styles, remove homepage, and add saved posts page)
=======
            return { profileDat, feedDat, suggestDat, savedDat, friendsDat, settingsDat};
>>>>>>> f7d70cd (feat: add settings page and update navigation structure)
        });

        const data = await response();

<<<<<<< HEAD
<<<<<<< HEAD
        html.profile = data.profileDat;
        html.home = data.feedDat + data.suggestDat;
        html.suggest = data.suggestDat;
        html.saved = data.savedDat;
        html.friends = data.friendsDat;
        html.settings = data.settingsDat;
=======
        html.feed = data.feedDat;
        html.suggest = data.suggestDat;
        html.saved = data.savedDat;
        html.friends = data.friendsDat;
>>>>>>> c3b8391 (Add skeleton HTML structure for the Socialife messages page)
=======
        html.profile = data.profileDat;
        html.home = data.feedDat + data.suggestDat;
        html.suggest = data.suggestDat;
        html.saved = data.savedDat;
        html.friends = data.friendsDat;
        html.settings = data.settingsDat;
>>>>>>> f7d70cd (feat: add settings page and update navigation structure)
    } catch (error) {
        console.error(`Failed to load`, error);
        return;
    }

    return html;
}

window.addEventListener("DOMContentLoaded", async () => {
<<<<<<< HEAD
<<<<<<< HEAD
    let currentNavAbortController = null;

    const main_view = getId('main-content');
    const html = await fetchHtml();

    if (!html) {
=======
=======
    let currentNavAbortController = null;

>>>>>>> f7d70cd (feat: add settings page and update navigation structure)
    const main_view = getId('main-content');
    const html = await fetchHtml();

<<<<<<< HEAD
    if(!html) {
>>>>>>> c3b8391 (Add skeleton HTML structure for the Socialife messages page)
=======
    if (!html) {
>>>>>>> f7d70cd (feat: add settings page and update navigation structure)
        main_view.innerHTML = "<p style='color:red ; font-weight:bold;'>Content cannot load</p>";
        return;
    }

<<<<<<< HEAD
<<<<<<< HEAD
    currentNavAbortController = new AbortController();
<<<<<<< HEAD
<<<<<<< HEAD
    nav_factory(main_view, html, 'home', currentNavAbortController.signal);
=======
    nav_factory(main_view, html, 'settings', currentNavAbortController.signal);
>>>>>>> 686b76f (feat: implement settings module and enhance navigation with refresh functionality)
=======
    nav_factory(main_view, html, 'home', currentNavAbortController.signal);
>>>>>>> 2c5405a (fix: change initial navigation from settings to home)

    const triggers = document.querySelectorAll('#profile-nav, .nav-item , .mobile-nav-item');

    triggers.forEach((trigger) => {
        trigger.addEventListener('click', async (e) => {
            e.preventDefault();
            console.log('trigger activated');
            let action = trigger.getAttribute('nav-action');

            if (!action) return;

            console.log(`Resolved target route action: ${action}`);

            if (!action) {
                console.warn("Click dropped because no valid action route was found.");
                return;
            }

            if (currentNavAbortController) {
                currentNavAbortController.abort();
                console.log("Aborted previous initialization.");
            }

            currentNavAbortController = new AbortController();

            try {
                await nav_factory(main_view, html, action, currentNavAbortController.signal);
                console.log(`Successfully navigated to: ${action}`);
            } catch (err) {
                if (err.name !== 'AbortError') {
                    console.error("Navigation routing error encountered:", err);
                }
            }
        });
    });

    //will add clean up later...
<<<<<<< HEAD
=======
    // initialize mone when opening
    view_main(main_view, html, 'home');
=======
    currentNavAbortController = new AbortController();
    nav_factory(main_view, html, 'settings', currentNavAbortController);
>>>>>>> f7d70cd (feat: add settings page and update navigation structure)

    const triggers = document.querySelectorAll('#profile-nav, .nav-item , .mobile-nav-item');

    triggers.forEach((trigger) => {
        trigger.addEventListener('click', async (e) => {
            e.preventDefault();
            console.log('trigger activated');
            let action = trigger.getAttribute('nav-action');

            if (!action) return;

            console.log(`Resolved target route action: ${action}`);

            if (!action) {
                console.warn("Click dropped because no valid action route was found.");
                return;
            }

            if (currentNavAbortController) {
                currentNavAbortController.abort();
                console.log("Aborted previous initialization.");
            }

            currentNavAbortController = new AbortController();

            try {
                await nav_factory(main_view, html, action, currentNavAbortController.signal);
                console.log(`Successfully navigated to: ${action}`);
            } catch (err) {
                if (err.name !== 'AbortError') {
                    console.error("Navigation routing error encountered:", err);
                }
            }
        });
<<<<<<< HEAD
    };

    // side-nav
    navListener(nav_id.home, 'home');
    navListener(nav_id.saved, 'saved');
    navListener(nav_id.friends, 'friends');

<<<<<<< HEAD
    addSafeListener(id.friends, 'click', () => {
        console.log("Activated friends nav"); 
        view_main(main_view, html, 'friends');
    });
>>>>>>> c3b8391 (Add skeleton HTML structure for the Socialife messages page)
=======
    // mobile-nav
    navListener(mobile_nav_id.home, 'home');
    navListener(mobile_nav_id.saved, 'saved');
    navListener(mobile_nav_id.friends, 'friends');
>>>>>>> 554a3d5 (fix: correct friends navigation ID and update mobile navigation structure)
=======
    });
>>>>>>> f7d70cd (feat: add settings page and update navigation structure)
=======
>>>>>>> 2c5405a (fix: change initial navigation from settings to home)
});