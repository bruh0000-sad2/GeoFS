
// ==UserScript==
// @name         GeoFS Random Jobs
// @version      0.8.6.1172
// @description  Adds basic transport jobs to GeoFS
// @author       TurboMaximus
// @match        https://*/geofs.php*
// @icon         https://raw.githubusercontent.com/bruh0000-sad2/GeoFS/master/randomJobs/logo.png
// @require      https://raw.githubusercontent.com/bruh0000-sad2/GeoFS/master/geofs.lib.js
// @require      https://raw.githubusercontent.com/bruh0000-sad2/GeoFS/master/randomJobs/patch.js
// @require      https://raw.githubusercontent.com/bruh0000-sad2/GeoFS/master/randomJobs/manager.js
// @require      https://raw.githubusercontent.com/bruh0000-sad2/GeoFS/master/randomJobs/airport.handler.js
// @require      https://raw.githubusercontent.com/bruh0000-sad2/GeoFS/master/randomJobs/flight.handler.js
// @require      https://raw.githubusercontent.com/bruh0000-sad2/GeoFS/master/randomJobs/generator.js
// @require      https://raw.githubusercontent.com/bruh0000-sad2/GeoFS/master/randomJobs/window.js
// @require      https://raw.githubusercontent.com/bruh0000-sad2/GeoFS/master/randomJobs/career.page.js
// @require      https://raw.githubusercontent.com/bruh0000-sad2/GeoFS/master/randomJobs/airport.page.js
// @require      https://raw.githubusercontent.com/bruh0000-sad2/GeoFS/master/randomJobs/flightplan.page.js
// @downloadURL  https://raw.githubusercontent.com/bruh0000-sad2/GeoFS/master/randomJobs/randomJobs.user.js
// @grant        none
// ==/UserScript==

'use strict';

const githubRepo = 'https://raw.githubusercontent.com/bruh0000-sad2/GeoFS/master';

let wait = 1;

(function init() {
    if (!Object.keys(aList[0]).length && wait < 5) {
        return setTimeout(init, 1000 * wait++);
    }

    geofs.randomJobs = new RandomJobsMod(aList, aIndex, '0.8.6.1172');
    geofs.randomJobs.init(() => new MainWindow(geofs.randomJobs).init());
})();
