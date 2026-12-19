"use strict";
(globalThis["rspackChunk_ohif_app"] ||= []).push([[7604], {
91343(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
/* import */ var react_jsx_runtime__rspack_import_0 = __webpack_require__(31085);
/* import */ var react_compiler_runtime__rspack_import_1 = __webpack_require__(54005);
/* import */ var react__rspack_import_2 = __webpack_require__(14041);
/* import */ var _ohif_ui_next__rspack_import_3 = __webpack_require__(38722);
/* import */ var _ohif_extension_cornerstone__rspack_import_4 = __webpack_require__(18057);
/* import */ var _cornerstonejs_tools__rspack_import_5 = __webpack_require__(17819);
/* import */ var _getContextModule__rspack_import_6 = __webpack_require__(71830);
/* import */ var _cornerstonejs_core__rspack_import_7 = __webpack_require__(62721);
/* import */ var _ohif_core__rspack_import_8 = __webpack_require__(83047);









function TrackedCornerstoneViewport(props) {
    const $ = (0,react_compiler_runtime__rspack_import_1.c)(37);
    const { servicesManager } = (0,_ohif_core__rspack_import_8.useSystem)();
    const { displaySets, viewportId } = props;
    const { measurementService, cornerstoneViewportService, viewportGridService } = servicesManager.services;
    const displaySet = displaySets[0];
    const [trackedMeasurements, sendTrackedMeasurementsEvent] = (0,_getContextModule__rspack_import_6/* .useTrackedMeasurements */.B)();
    const [isTracked, setIsTracked] = (0,react__rspack_import_2.useState)(false);
    const [trackedMeasurementUID, setTrackedMeasurementUID] = (0,react__rspack_import_2.useState)(null);
    const [viewportElem, setViewportElem] = (0,react__rspack_import_2.useState)(null);
    const { trackedSeries } = trackedMeasurements.context;
    const { SeriesInstanceUID } = displaySet;
    let t0;
    if ($[0] !== SeriesInstanceUID || $[1] !== isTracked || $[2] !== trackedSeries) {
        t0 = ()=>{
            if (trackedSeries.includes(SeriesInstanceUID) !== isTracked) {
                setIsTracked(!isTracked);
            }
        };
        $[0] = SeriesInstanceUID;
        $[1] = isTracked;
        $[2] = trackedSeries;
        $[3] = t0;
    } else {
        t0 = $[3];
    }
    const updateIsTracked = t0;
    let t1;
    if ($[4] !== updateIsTracked || $[5] !== viewportElem) {
        t1 = (evt)=>{
            if (evt.detail.element !== viewportElem) {
                evt.detail.element?.addEventListener(_cornerstonejs_core__rspack_import_7.Enums.Events.VOLUME_VIEWPORT_NEW_VOLUME, updateIsTracked);
                setViewportElem(evt.detail.element);
            }
        };
        $[4] = updateIsTracked;
        $[5] = viewportElem;
        $[6] = t1;
    } else {
        t1 = $[6];
    }
    const onElementEnabled = t1;
    let t2;
    if ($[7] !== updateIsTracked || $[8] !== viewportElem) {
        t2 = ()=>{
            viewportElem?.removeEventListener(_cornerstonejs_core__rspack_import_7.Enums.Events.VOLUME_VIEWPORT_NEW_VOLUME, updateIsTracked);
        };
        $[7] = updateIsTracked;
        $[8] = viewportElem;
        $[9] = t2;
    } else {
        t2 = $[9];
    }
    const onElementDisabled = t2;
    let t3;
    if ($[10] !== updateIsTracked) {
        t3 = [
            updateIsTracked
        ];
        $[10] = updateIsTracked;
        $[11] = t3;
    } else {
        t3 = $[11];
    }
    (0,react__rspack_import_2.useEffect)(updateIsTracked, t3);
    let t4;
    if ($[12] !== cornerstoneViewportService || $[13] !== updateIsTracked || $[14] !== viewportId) {
        t4 = ()=>{
            const { unsubscribe } = cornerstoneViewportService.subscribe(cornerstoneViewportService.EVENTS.VIEWPORT_DATA_CHANGED, (props_0)=>{
                if (props_0.viewportId !== viewportId) {
                    return;
                }
                updateIsTracked();
            });
            return ()=>{
                unsubscribe();
            };
        };
        $[12] = cornerstoneViewportService;
        $[13] = updateIsTracked;
        $[14] = viewportId;
        $[15] = t4;
    } else {
        t4 = $[15];
    }
    let t5;
    if ($[16] !== updateIsTracked || $[17] !== viewportId) {
        t5 = [
            updateIsTracked,
            viewportId
        ];
        $[16] = updateIsTracked;
        $[17] = viewportId;
        $[18] = t5;
    } else {
        t5 = $[18];
    }
    (0,react__rspack_import_2.useEffect)(t4, t5);
    let t6;
    if ($[19] !== cornerstoneViewportService || $[20] !== isTracked || $[21] !== viewportId) {
        t6 = ()=>{
            if (isTracked) {
                _cornerstonejs_tools__rspack_import_5.annotation.config.style.setViewportToolStyles(viewportId, {
                    ReferenceLines: {
                        lineDash: "4,4"
                    },
                    global: {
                        lineDash: ""
                    }
                });
                cornerstoneViewportService.getRenderingEngine().renderViewport(viewportId);
                return;
            }
            _cornerstonejs_tools__rspack_import_5.annotation.config.style.setViewportToolStyles(viewportId, {
                global: {
                    lineDash: "4,4"
                }
            });
            cornerstoneViewportService.getRenderingEngine().renderViewport(viewportId);
            return ()=>{
                _cornerstonejs_tools__rspack_import_5.annotation.config.style.setViewportToolStyles(viewportId, {});
            };
        };
        $[19] = cornerstoneViewportService;
        $[20] = isTracked;
        $[21] = viewportId;
        $[22] = t6;
    } else {
        t6 = $[22];
    }
    let t7;
    if ($[23] !== isTracked) {
        t7 = [
            isTracked
        ];
        $[23] = isTracked;
        $[24] = t7;
    } else {
        t7 = $[24];
    }
    (0,react__rspack_import_2.useEffect)(t6, t7);
    let t8;
    let t9;
    if ($[25] !== measurementService || $[26] !== sendTrackedMeasurementsEvent || $[27] !== viewportGridService || $[28] !== viewportId) {
        t8 = ()=>{
            const added = measurementService.EVENTS.MEASUREMENT_ADDED;
            const addedRaw = measurementService.EVENTS.RAW_MEASUREMENT_ADDED;
            const subscriptions = [];
            [
                added,
                addedRaw
            ].forEach((evt_0)=>{
                subscriptions.push(measurementService.subscribe(evt_0, (t10)=>{
                    const { measurement } = t10;
                    const { activeViewportId } = viewportGridService.getState();
                    if (viewportId === activeViewportId) {
                        const { referenceStudyUID: StudyInstanceUID, referenceSeriesUID: SeriesInstanceUID_0, uid: measurementId, toolName } = measurement;
                        sendTrackedMeasurementsEvent("SET_DIRTY", {
                            SeriesInstanceUID: SeriesInstanceUID_0
                        });
                        sendTrackedMeasurementsEvent("TRACK_SERIES", {
                            viewportId,
                            StudyInstanceUID,
                            SeriesInstanceUID: SeriesInstanceUID_0,
                            measurementId,
                            toolName
                        });
                    }
                }).unsubscribe);
            });
            return ()=>{
                subscriptions.forEach(_temp);
            };
        };
        t9 = [
            measurementService,
            sendTrackedMeasurementsEvent,
            viewportId,
            viewportGridService
        ];
        $[25] = measurementService;
        $[26] = sendTrackedMeasurementsEvent;
        $[27] = viewportGridService;
        $[28] = viewportId;
        $[29] = t8;
        $[30] = t9;
    } else {
        t8 = $[29];
        t9 = $[30];
    }
    (0,react__rspack_import_2.useEffect)(t8, t9);
    let t10;
    if ($[31] !== onElementDisabled || $[32] !== onElementEnabled || $[33] !== props) {
        t10 = ()=>/*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)(_ohif_extension_cornerstone__rspack_import_4.OHIFCornerstoneViewport, {
                ...props,
                onElementEnabled: (evt_1)=>{
                    props.onElementEnabled?.(evt_1);
                    onElementEnabled(evt_1);
                },
                onElementDisabled: onElementDisabled
            });
        $[31] = onElementDisabled;
        $[32] = onElementEnabled;
        $[33] = props;
        $[34] = t10;
    } else {
        t10 = $[34];
    }
    const getCornerstoneViewport = t10;
    let t11;
    if ($[35] !== getCornerstoneViewport) {
        t11 = /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
            className: "relative flex h-full w-full flex-row overflow-hidden",
            children: getCornerstoneViewport()
        });
        $[35] = getCornerstoneViewport;
        $[36] = t11;
    } else {
        t11 = $[36];
    }
    return t11;
}
function _temp(unsub) {
    unsub();
}
function _getNextMeasurementUID(direction, servicesManager, trackedMeasurementId, trackedMeasurements) {
    const { measurementService, viewportGridService } = servicesManager.services;
    const measurements = measurementService.getMeasurements();
    const { activeViewportId, viewports } = viewportGridService.getState();
    const { displaySetInstanceUIDs: activeViewportDisplaySetInstanceUIDs } = viewports.get(activeViewportId);
    const { trackedSeries } = trackedMeasurements.context; // Get the potentially trackable measurements for the series of the
    // active viewport.
    // The measurements to jump between are the same
    // regardless if this series is tracked or not.
    const filteredMeasurements = measurements.filter((m)=>trackedSeries.includes(m.referenceSeriesUID) && activeViewportDisplaySetInstanceUIDs.includes(m.displaySetInstanceUID));
    if (!filteredMeasurements.length) {
        return;
    }
    const measurementCount = filteredMeasurements.length;
    const uids = filteredMeasurements.map((fm)=>fm.uid);
    let measurementIndex = uids.findIndex((uid)=>uid === trackedMeasurementId);
    if (measurementIndex === -1) {
        measurementIndex = 0;
    } else {
        measurementIndex += direction;
        if (measurementIndex < 0) {
            measurementIndex = measurementCount - 1;
        } else if (measurementIndex === measurementCount) {
            measurementIndex = 0;
        }
    }
    const newTrackedMeasurementId = uids[measurementIndex];
    return newTrackedMeasurementId;
}
const _getArrowsComponent = (isTracked, switchMeasurement, isActiveViewport)=>{
    if (!isTracked) {
        return null;
    }
    return /*#__PURE__*/ _jsx(ViewportActionArrows, {
        onArrowsClick: (direction)=>switchMeasurement(direction),
        className: isActiveViewport ? 'visible' : 'invisible group-hover/pane:visible'
    });
};
/* export default */ __webpack_exports__["default"] = (TrackedCornerstoneViewport);


},

}]);