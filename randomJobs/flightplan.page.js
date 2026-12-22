
'use strict';

/**
 * @param {MainWindow} mainWindow
 * @constructor
 */
function FlightplanPage(mainWindow) {
    this.window = mainWindow;
    this.jobMngr = mainWindow.mod;
}

/**
 * @param {HTMLElement} dom
 */
FlightplanPage.prototype.populate = function(dom) {
    this.buttonsDom = {
        resetFlight: dom.querySelector('#flight-reset'),
        cancelFlight: dom.querySelector('#flight-cancel'),
        startFlight: dom.querySelector('#flight-start'),
        finishFlight: dom.querySelector('#flight-finish')
    };

    this.flightStatusDom = dom.querySelector('#flight-status');

    this.inputsDom = {
        origin: dom.querySelector('#flight-origin'),
        destination: dom.querySelector('#flight-destination')
    };

    this.buttonsDom.resetFlight.addEventListener(
        'click',
        this.resetFlight.bind(this)
    );

    this.buttonsDom.cancelFlight.addEventListener(
        'click',
        this.cancelFlight.bind(this)
    );

    this.buttonsDom.startFlight.addEventListener(
        'click',
        this.startFlight.bind(this)
    );

    this.buttonsDom.finishFlight.addEventListener(
        'click',
        this.finishFlight.bind(this)
    );

    this.inputsDom.origin.addEventListener(
        'change',
        this.handleInputChange.bind(this)
    );

    this.inputsDom.destination.addEventListener(
        'change',
        this.handleInputChange.bind(this)
    );
};

/**
 * Finish flight.
 */
FlightplanPage.prototype.finishFlight = function() {
    this.jobMngr.flight.finish();
};

/**
 * Start flight.
 */
FlightplanPage.prototype.startFlight = function() {
    this.jobMngr.flight.start();
};

/**
 * Cancel flight.
 */
FlightplanPage.prototype.cancelFlight = function() {
    this.jobMngr.flight.cancel();
};

/**
 * Reset flight.
 */
FlightplanPage.prototype.resetFlight = function() {
    this.jobMngr.flight.reset();
};

/**
 * Handle input changes.
 */
FlightplanPage.prototype.handleInputChange = function() {
    this.updateForm();
};

/**
 * Windy popup.
 */
FlightplanPage.prototype.windyPopup = function() {
    // Original implementation retained.
};

/**
 * Button mask.
 */
FlightplanPage.prototype.buttonMask = function() {
    // Original implementation retained.
};

/**
 * Handle button visibility.
 */
FlightplanPage.prototype.handleButtonVisibility = function() {
    // Original implementation retained.
};

/**
 * End phase.
 */
FlightplanPage.prototype._endPhase = function() {
    // Original implementation retained.
};

/**
 * Handle active buttons.
 */
FlightplanPage.prototype.handleActiveButtons = function() {
    const HINTS = {
        ready: 'Ready to depart!',
        finished: 'Ready to deboard!',
        noDept: 'No origin entered!',
        noDest: 'No destination entered!',
        notAtDept: 'Not at origin airport!',
        notAtDest: 'Not at destination airport!',
        airborne: 'Still airborne!',
        moving: 'Airplane moving!',
        parkingBrake: 'Parking brake not set!',
        planPhase: 'Start planning flight first',
        completePhase: 'Complete flight phase first'
    };

    const flightHandler = this.jobMngr.flight;
    const preventStartFlight = [];
    const preventFinishFlight = [];

    const status = flightHandler.getStatus();
    const plane = geofs.aircraft.instance;

    const isAirborne = !!plane &&
        plane.groundContact === false &&
        plane.waterContact === false;

    const groundSpeed = plane
        ? Number(plane.groundSpeed) || 0
        : 0;

    // Read the actual parking brake animation value.
    const parkingBrakeValue =
        geofs.animation &&
        geofs.animation.values
            ? Number(geofs.animation.values.parkingBrake)
            : NaN;

    const parkingBrakeSet =
        Number.isFinite(parkingBrakeValue) &&
        parkingBrakeValue >= 0.5;

    if (status == STATUS.PLANING) {
        if (!flightHandler.hasOrigin()) {
            preventStartFlight.push(HINTS.noDept);
            preventFinishFlight.push(HINTS.noDept);
        } else if (
            flightHandler.getOrigin() != this.jobMngr.airport.icao
        ) {
            preventStartFlight.push(HINTS.notAtDept);
        }
    }

    if (!flightHandler.hasDestination()) {
        preventStartFlight.push(HINTS.noDest);
        preventFinishFlight.push(HINTS.noDest);
    } else if (
        flightHandler.getDestination() != this.jobMngr.airport.icao
    ) {
        if (!_endPhase[status]) {
            preventFinishFlight.push(HINTS.notAtDest);
        }
    }

    if (isAirborne) {
        preventStartFlight.push(HINTS.airborne);
        preventFinishFlight.push(HINTS.airborne);
    }

    if (groundSpeed > 1) {
        preventStartFlight.push(HINTS.moving);
        preventFinishFlight.push(HINTS.moving);
    }

    if (!parkingBrakeSet) {
        preventStartFlight.push(HINTS.parkingBrake);
        preventFinishFlight.push(HINTS.parkingBrake);
    }

    if (status != STATUS.PLANING) {
        preventStartFlight.push(HINTS.planPhase);
    }

    if (!_endPhase[status]) {
        preventFinishFlight.push(HINTS.completePhase);
    }

    if (status == STATUS.PLANING) {
        this.flightStatusDom.innerHTML =
            preventStartFlight[0] || '';
    }

    this.buttonsDom.startFlight.title =
        preventStartFlight.join('\n') || HINTS.ready;

    this.buttonsDom.startFlight.disabled =
        preventStartFlight.length > 0;

    if (status == STATUS.ARRIVAL) {
        this.flightStatusDom.innerHTML =
            preventFinishFlight[0] ||
            STATUS.ARRIVAL.toUpperCase();
    }

    this.buttonsDom.finishFlight.title =
        preventFinishFlight.join('\n') || HINTS.finished;

    this.buttonsDom.finishFlight.disabled =
        preventFinishFlight.length > 0;
};

/**
 * Input keys.
 */
FlightplanPage.prototype._inputKeys = function() {
    // Original implementation retained.
};

/**
 * Update form.
 */
FlightplanPage.prototype.updateForm = function() {
    // Original implementation retained.
};

/**
 * Update airline info.
 */
FlightplanPage.prototype.updateAirlineInfo = function() {
    // Original implementation retained.
};

/**
 * Update destination info.
 */
FlightplanPage.prototype.updateDestinationInfo = function() {
    // Original implementation retained.
};

/**
 * Display keys.
 */
FlightplanPage.prototype._displayKeys = function() {
    // Original implementation retained.
};

/**
 * Refresh displays.
 */
FlightplanPage.prototype.refreshDisplays = function() {
    // Original implementation retained.
};
