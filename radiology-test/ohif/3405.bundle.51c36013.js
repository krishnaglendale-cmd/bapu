"use strict";
(globalThis["rspackChunk_ohif_app"] ||= []).push([[3405], {
12959(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
/* import */ var i18next__rspack_import_0 = __webpack_require__(96392);

const RESPONSE = {
    NO_NEVER: -1,
    CANCEL: 0,
    CREATE_REPORT: 1,
    ADD_SERIES: 2,
    SET_STUDY_AND_SERIES: 3
};
const measurementTrackingMode = {
    STANDARD: 'standard',
    SIMPLIFIED: 'simplified',
    NONE: 'none'
};
function promptBeginTracking({ servicesManager, extensionManager }, ctx, evt) {
    const { uiViewportDialogService, customizationService } = servicesManager.services;
    const appConfig = extensionManager.appConfig; // When the state change happens after a promise, the state machine sends the retult in evt.data;
    // In case of direct transition to the state, the state machine sends the data in evt;
    const { viewportId, StudyInstanceUID, SeriesInstanceUID } = evt.data || evt;
    return new Promise(async function(resolve, reject) {
        const standardMode = appConfig?.measurementTrackingMode === measurementTrackingMode.STANDARD;
        const noTrackingMode = appConfig?.measurementTrackingMode === measurementTrackingMode.NONE;
        let promptResult;
        promptResult = noTrackingMode ? RESPONSE.NO_NEVER : standardMode ? await _askTrackMeasurements(uiViewportDialogService, customizationService, viewportId) : RESPONSE.SET_STUDY_AND_SERIES;
        resolve({
            userResponse: promptResult,
            StudyInstanceUID,
            SeriesInstanceUID,
            viewportId
        });
    });
}
function _askTrackMeasurements(uiViewportDialogService, customizationService, viewportId) {
    return new Promise(function(resolve, reject) {
        const message = customizationService.getCustomization('viewportNotification.beginTrackingMessage');
        const actions = [
            {
                id: 'prompt-begin-tracking-cancel',
                type: 'secondary',
                text: i18next__rspack_import_0["default"].t('Common:No'),
                value: RESPONSE.CANCEL
            },
            {
                id: 'prompt-begin-tracking-no-do-not-ask-again',
                type: 'secondary',
                text: i18next__rspack_import_0["default"].t('MeasurementTable:No, do not ask again'),
                value: RESPONSE.NO_NEVER
            },
            {
                id: 'prompt-begin-tracking-yes',
                type: 'primary',
                text: i18next__rspack_import_0["default"].t('Common:Yes'),
                value: RESPONSE.SET_STUDY_AND_SERIES
            }
        ];
        const onSubmit = (result)=>{
            uiViewportDialogService.hide();
            resolve(result);
        };
        uiViewportDialogService.show({
            viewportId,
            id: 'measurement-tracking-prompt-begin-tracking',
            type: 'info',
            message,
            actions,
            onSubmit,
            onOutsideClick: ()=>{
                uiViewportDialogService.hide();
                resolve(RESPONSE.CANCEL);
            },
            onKeyPress: (event)=>{
                if (event.key === 'Enter') {
                    const action = actions.find((action)=>action.id === 'prompt-begin-tracking-yes');
                    onSubmit(action.value);
                }
            }
        });
    });
}
/* export default */ __webpack_exports__.A = (promptBeginTracking);

__webpack_require__.d(__webpack_exports__, {
}, {
  v: measurementTrackingMode
});


},
71830(__unused_rspack_module, __webpack_exports__, __webpack_require__) {

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  A: () => (/* binding */ src_getContextModule),
  B: () => (/* reexport */ useTrackedMeasurements)
});

// EXTERNAL MODULE: ../../node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(31085);
// EXTERNAL MODULE: ../../node_modules/react/index.js
var react = __webpack_require__(14041);
// EXTERNAL MODULE: ../../node_modules/xstate/es/index.js + 22 modules
var es = __webpack_require__(81313);
// EXTERNAL MODULE: ../../node_modules/@xstate/react/es/index.js + 8 modules
var react_es = __webpack_require__(12298);
// EXTERNAL MODULE: ../ui-next/src/index.ts + 433 modules
var src = __webpack_require__(38722);
;// CONCATENATED MODULE: ../../extensions/measurement-tracking/src/contexts/TrackedMeasurementsContext/measurementTrackingMachine.js

const RESPONSE = {
    NO_NEVER: -1,
    CANCEL: 0,
    CREATE_REPORT: 1,
    ADD_SERIES: 2,
    SET_STUDY_AND_SERIES: 3,
    NO_NOT_FOR_SERIES: 4,
    HYDRATE_REPORT: 5
};
const machineConfiguration = {
    id: 'measurementTracking',
    initial: 'idle',
    context: {
        activeViewportId: null,
        trackedStudy: '',
        trackedSeries: [],
        ignoredSeries: [],
        prevTrackedStudy: '',
        prevTrackedSeries: [],
        prevIgnoredSeries: [],
        ignoredSRSeriesForHydration: [],
        isDirty: false
    },
    states: {
        off: {
            type: 'final'
        },
        labellingOnly: {
            on: {
                TRACK_SERIES: [
                    {
                        target: 'promptLabelAnnotation',
                        actions: [
                            'setPreviousState'
                        ]
                    }
                ]
            }
        },
        idle: {
            entry: 'clearContext',
            on: {
                // CLEAR_TRACKING_CONTEXT (tracking memo); required when strict mode is on.
                CLEAR_TRACKING_CONTEXT: {},
                TRACK_SERIES: [
                    {
                        target: 'promptLabelAnnotation',
                        cond: 'isLabelOnMeasure',
                        actions: [
                            'setPreviousState'
                        ]
                    },
                    {
                        target: 'promptBeginTracking',
                        actions: [
                            'setPreviousState'
                        ]
                    }
                ],
                SET_TRACKED_SERIES: [
                    {
                        target: 'tracking',
                        actions: [
                            'setTrackedStudyAndMultipleSeries',
                            'setIsDirtyToClean'
                        ]
                    }
                ],
                PROMPT_HYDRATE_SR: {
                    target: 'promptHydrateStructuredReport',
                    cond: 'hasNotIgnoredSRSeriesForHydration'
                },
                RESTORE_PROMPT_HYDRATE_SR: 'promptHydrateStructuredReport',
                HYDRATE_SR: 'hydrateStructuredReport',
                UPDATE_ACTIVE_VIEWPORT_ID: {
                    actions: (0,es/* .assign */.kp)({
                        activeViewportId: (_, event)=>event.activeViewportId
                    })
                }
            }
        },
        promptBeginTracking: {
            invoke: {
                src: 'promptBeginTracking',
                onDone: [
                    {
                        target: 'tracking',
                        actions: [
                            'setTrackedStudyAndSeries',
                            'setIsDirty'
                        ],
                        cond: 'shouldSetStudyAndSeries'
                    },
                    {
                        target: 'labellingOnly',
                        cond: 'isLabelOnMeasureAndShouldKillMachine'
                    },
                    {
                        target: 'off',
                        cond: 'shouldKillMachine'
                    },
                    {
                        target: 'idle'
                    }
                ],
                onError: {
                    target: 'idle'
                }
            }
        },
        tracking: {
            on: {
                TRACK_SERIES: [
                    {
                        target: 'promptLabelAnnotation',
                        cond: 'isLabelOnMeasure',
                        actions: [
                            'setPreviousState'
                        ]
                    },
                    {
                        target: 'promptTrackNewStudy',
                        cond: 'isNewStudy'
                    },
                    {
                        target: 'promptTrackNewSeries',
                        cond: 'isNewSeries'
                    }
                ],
                UNTRACK_SERIES: [
                    {
                        target: 'tracking',
                        actions: [
                            'removeTrackedSeries',
                            'setIsDirty',
                            'clearDisplaySetHydratedState'
                        ],
                        cond: 'hasRemainingTrackedSeries'
                    },
                    {
                        target: 'idle'
                    }
                ],
                UNTRACK_ALL: [
                    {
                        target: 'tracking',
                        actions: [
                            'clearContext',
                            'setIsDirtyToClean',
                            'clearDisplaySetHydratedState',
                            'clearAllMeasurements'
                        ]
                    }
                ],
                // this only clears XState tracking context. UNTRACK_ALL would clear measurements again.
                CLEAR_TRACKING_CONTEXT: [
                    {
                        target: 'tracking',
                        actions: [
                            'clearContext',
                            'setIsDirtyToClean',
                            'clearDisplaySetHydratedState'
                        ]
                    }
                ],
                SET_TRACKED_SERIES: [
                    {
                        target: 'tracking',
                        actions: [
                            'setTrackedStudyAndMultipleSeries'
                        ]
                    }
                ],
                SAVE_REPORT: 'promptSaveReport',
                SET_DIRTY: [
                    {
                        target: 'tracking',
                        actions: [
                            'setIsDirty'
                        ],
                        cond: 'shouldSetDirty'
                    },
                    {
                        target: 'tracking'
                    }
                ],
                CHECK_DIRTY: {
                    target: 'promptHasDirtyAnnotations',
                    cond: 'hasDirtyAndSimplified'
                },
                PROMPT_HYDRATE_SR: {
                    target: 'promptHydrateStructuredReport',
                    cond: 'isSimplifiedConfig',
                    actions: [
                        'clearAllMeasurements',
                        'clearDisplaySetHydratedState'
                    ]
                }
            }
        },
        promptTrackNewSeries: {
            invoke: {
                src: 'promptTrackNewSeries',
                onDone: [
                    {
                        target: 'tracking',
                        actions: [
                            'addTrackedSeries',
                            'setIsDirty'
                        ],
                        cond: 'shouldAddSeries'
                    },
                    {
                        target: 'tracking',
                        actions: [
                            'discardPreviouslyTrackedMeasurements',
                            'setTrackedStudyAndSeries',
                            'setIsDirty'
                        ],
                        cond: 'shouldSetStudyAndSeries'
                    },
                    {
                        target: 'promptSaveReport',
                        cond: 'shouldPromptSaveReport'
                    },
                    {
                        target: 'tracking'
                    }
                ],
                onError: {
                    target: 'idle'
                }
            }
        },
        promptTrackNewStudy: {
            invoke: {
                src: 'promptTrackNewStudy',
                onDone: [
                    {
                        target: 'tracking',
                        actions: [
                            'discardPreviouslyTrackedMeasurements',
                            'setTrackedStudyAndSeries',
                            'setIsDirty'
                        ],
                        cond: 'shouldSetStudyAndSeries'
                    },
                    {
                        target: 'tracking',
                        actions: [
                            'ignoreSeries'
                        ],
                        cond: 'shouldAddIgnoredSeries'
                    },
                    {
                        target: 'promptSaveReport',
                        cond: 'shouldPromptSaveReport'
                    },
                    {
                        target: 'tracking'
                    }
                ],
                onError: {
                    target: 'idle'
                }
            }
        },
        promptSaveReport: {
            invoke: {
                src: 'promptSaveReport',
                onDone: [
                    {
                        target: 'tracking',
                        actions: [
                            'clearAllMeasurements',
                            'clearDisplaySetHydratedState',
                            'setIsDirty',
                            'updatedViewports'
                        ],
                        cond: 'simplifiedAndLoadSR'
                    },
                    // - should clear all measurements
                    // - show DICOM SR
                    {
                        target: 'idle',
                        actions: [
                            'clearAllMeasurements',
                            'showStructuredReportDisplaySetInActiveViewport'
                        ],
                        cond: 'shouldSaveAndContinueWithSameReport'
                    },
                    // - remove "just saved" measurements
                    // - start tracking a new study + report
                    {
                        target: 'tracking',
                        actions: [
                            'discardPreviouslyTrackedMeasurements',
                            'setTrackedStudyAndSeries'
                        ],
                        cond: 'shouldSaveAndStartNewReport'
                    },
                    {
                        target: 'tracking'
                    }
                ],
                onError: {
                    target: 'idle'
                }
            }
        },
        promptHydrateStructuredReport: {
            invoke: {
                src: 'promptHydrateStructuredReport',
                onDone: [
                    {
                        target: 'tracking',
                        actions: [
                            'setTrackedStudyAndMultipleSeries',
                            'jumpToSameImageInActiveViewport',
                            'setIsDirtyToClean'
                        ],
                        cond: 'shouldHydrateStructuredReport'
                    },
                    {
                        target: 'idle',
                        actions: [
                            'ignoreHydrationForSRSeries'
                        ],
                        cond: 'shouldIgnoreHydrationForSR'
                    }
                ],
                onError: {
                    target: 'idle'
                }
            }
        },
        hydrateStructuredReport: {
            invoke: {
                src: 'hydrateStructuredReport',
                onDone: [
                    {
                        target: 'tracking',
                        actions: [
                            'setTrackedStudyAndMultipleSeries',
                            'jumpToSameImageInActiveViewport',
                            'setIsDirtyToClean'
                        ]
                    }
                ],
                onError: {
                    target: 'idle'
                }
            }
        },
        promptLabelAnnotation: {
            invoke: {
                src: 'promptLabelAnnotation',
                onDone: [
                    {
                        target: 'labellingOnly',
                        cond: 'wasLabellingOnly'
                    },
                    {
                        target: 'promptBeginTracking',
                        cond: 'wasIdle'
                    },
                    {
                        target: 'promptTrackNewStudy',
                        cond: 'wasTrackingAndIsNewStudy'
                    },
                    {
                        target: 'promptTrackNewSeries',
                        cond: 'wasTrackingAndIsNewSeries'
                    },
                    {
                        target: 'tracking',
                        cond: 'wasTracking'
                    },
                    {
                        target: 'off'
                    }
                ]
            }
        },
        promptHasDirtyAnnotations: {
            invoke: {
                src: 'promptHasDirtyAnnotations',
                onDone: [
                    {
                        target: 'tracking',
                        actions: [
                            'clearAllMeasurements',
                            'clearDisplaySetHydratedState',
                            'setIsDirty',
                            'updatedViewports'
                        ],
                        cond: 'shouldSetStudyAndSeries'
                    },
                    {
                        target: 'promptSaveReport',
                        cond: 'shouldPromptSaveReport'
                    },
                    {
                        target: 'tracking'
                    }
                ]
            }
        }
    },
    strict: true
};
const defaultOptions = {
    services: {
        promptBeginTracking: (ctx, evt)=>{},
        promptTrackNewStudy: (ctx, evt)=>{},
        promptTrackNewSeries: (ctx, evt)=>{}
    },
    actions: {
        discardPreviouslyTrackedMeasurements: (ctx, evt)=>{
            console.log('discardPreviouslyTrackedMeasurements: not implemented');
        },
        clearAllMeasurements: (ctx, evt)=>{
            console.log('clearAllMeasurements: not implemented');
        },
        jumpToFirstMeasurementInActiveViewport: (ctx, evt)=>{
            console.warn('jumpToFirstMeasurementInActiveViewport: not implemented');
        },
        showStructuredReportDisplaySetInActiveViewport: (ctx, evt)=>{
            console.warn('showStructuredReportDisplaySetInActiveViewport: not implemented');
        },
        clearContext: (0,es/* .assign */.kp)({
            trackedStudy: '',
            trackedSeries: [],
            ignoredSeries: [],
            prevTrackedStudy: '',
            prevTrackedSeries: [],
            prevIgnoredSeries: []
        }),
        setTrackedStudyAndSeries: (0,es/* .assign */.kp)((ctx, evt)=>({
                prevTrackedStudy: ctx.trackedStudy,
                prevTrackedSeries: ctx.trackedSeries.slice(),
                prevIgnoredSeries: ctx.ignoredSeries.slice(),
                trackedStudy: evt.data.StudyInstanceUID,
                trackedSeries: [
                    evt.data.SeriesInstanceUID
                ],
                ignoredSeries: []
            })),
        setTrackedStudyAndMultipleSeries: (0,es/* .assign */.kp)((ctx, evt)=>{
            const studyInstanceUID = evt.StudyInstanceUID || evt.data.StudyInstanceUID;
            const seriesInstanceUIDs = evt.SeriesInstanceUIDs || evt.data.SeriesInstanceUIDs;
            return {
                prevTrackedStudy: ctx.trackedStudy,
                prevTrackedSeries: ctx.trackedSeries.slice(),
                prevIgnoredSeries: ctx.ignoredSeries.slice(),
                trackedStudy: studyInstanceUID,
                trackedSeries: [
                    ...ctx.trackedSeries,
                    ...seriesInstanceUIDs
                ],
                ignoredSeries: []
            };
        }),
        setIsDirtyToClean: (0,es/* .assign */.kp)((ctx, evt)=>({
                isDirty: false
            })),
        setIsDirty: (0,es/* .assign */.kp)((ctx, evt)=>({
                isDirty: true
            })),
        ignoreSeries: (0,es/* .assign */.kp)((ctx, evt)=>({
                prevIgnoredSeries: [
                    ...ctx.ignoredSeries
                ],
                ignoredSeries: [
                    ...ctx.ignoredSeries,
                    evt.data.SeriesInstanceUID
                ]
            })),
        ignoreHydrationForSRSeries: (0,es/* .assign */.kp)((ctx, evt)=>({
                ignoredSRSeriesForHydration: [
                    ...ctx.ignoredSRSeriesForHydration,
                    evt.data.srSeriesInstanceUID
                ]
            })),
        addTrackedSeries: (0,es/* .assign */.kp)((ctx, evt)=>({
                prevTrackedSeries: [
                    ...ctx.trackedSeries
                ],
                trackedSeries: [
                    ...ctx.trackedSeries,
                    evt.data.SeriesInstanceUID
                ]
            })),
        removeTrackedSeries: (0,es/* .assign */.kp)((ctx, evt)=>({
                prevTrackedSeries: ctx.trackedSeries.slice().filter((ser)=>ser !== evt.SeriesInstanceUID),
                trackedSeries: ctx.trackedSeries.slice().filter((ser)=>ser !== evt.SeriesInstanceUID)
            })),
        setPreviousState: (0,es/* .assign */.kp)((ctx, evt, meta)=>{
            return {
                prevState: meta.state.value
            };
        })
    },
    guards: {
        // - Tracks a new study
        // - Tracks a new series
        // - Adds a measurement to an already tracked study/series
        //
        // We set clean any time we restore from an SR
        //
        // This guard/condition is specific to "new measurements"
        // to make sure we only track dirty when the new measurement is specific
        // to a series we're already tracking
        //
        // tl;dr
        // Any report change, that is not a hydration of an existing report, should
        // result in a "dirty" report
        //
        // Where dirty means there would be "loss of data" if we blew away measurements
        // without creating a new SR.
        shouldSetDirty: (ctx, evt)=>{
            return evt.SeriesInstanceUID === undefined || ctx.trackedSeries.includes(evt.SeriesInstanceUID);
        },
        wasLabellingOnly: (ctx, evt, condMeta)=>{
            return ctx.prevState === 'labellingOnly';
        },
        wasIdle: (ctx, evt, condMeta)=>{
            return ctx.prevState === 'idle';
        },
        wasTracking: (ctx, evt, condMeta)=>{
            return ctx.prevState === 'tracking';
        },
        wasTrackingAndIsNewStudy: (ctx, evt, condMeta)=>{
            return ctx.prevState === 'tracking' && !ctx.ignoredSeries.includes(evt.data.SeriesInstanceUID) && ctx.trackedStudy !== evt.data.StudyInstanceUID;
        },
        wasTrackingAndIsNewSeries: (ctx, evt, condMeta)=>{
            return ctx.prevState === 'tracking' && !ctx.ignoredSeries.includes(evt.data.SeriesInstanceUID) && !ctx.trackedSeries.includes(evt.data.SeriesInstanceUID);
        },
        shouldKillMachine: (ctx, evt)=>evt.data && evt.data.userResponse === RESPONSE.NO_NEVER,
        shouldAddSeries: (ctx, evt)=>evt.data && evt.data.userResponse === RESPONSE.ADD_SERIES,
        shouldSetStudyAndSeries: (ctx, evt)=>evt.data && evt.data.userResponse === RESPONSE.SET_STUDY_AND_SERIES,
        shouldAddIgnoredSeries: (ctx, evt)=>evt.data && evt.data.userResponse === RESPONSE.NO_NOT_FOR_SERIES,
        shouldPromptSaveReport: (ctx, evt)=>evt.data && evt.data.userResponse === RESPONSE.CREATE_REPORT,
        shouldIgnoreHydrationForSR: (ctx, evt)=>evt.data && evt.data.userResponse === RESPONSE.CANCEL,
        shouldSaveAndContinueWithSameReport: (ctx, evt)=>evt.data && evt.data.userResponse === RESPONSE.CREATE_REPORT && evt.data.isBackupSave === true,
        shouldSaveAndStartNewReport: (ctx, evt)=>evt.data && evt.data.userResponse === RESPONSE.CREATE_REPORT && evt.data.isBackupSave === false,
        shouldHydrateStructuredReport: (ctx, evt)=>evt.data && evt.data.userResponse === RESPONSE.HYDRATE_REPORT,
        // --> Post removal would have non-empty trackedSeries array
        hasRemainingTrackedSeries: (ctx, evt)=>ctx.trackedSeries.length > 1 || !ctx.trackedSeries.includes(evt.SeriesInstanceUID),
        hasNotIgnoredSRSeriesForHydration: (ctx, evt)=>{
            return !ctx.ignoredSRSeriesForHydration.includes(evt.SeriesInstanceUID);
        },
        isNewStudy: (ctx, evt)=>!ctx.ignoredSeries.includes(evt.SeriesInstanceUID) && ctx.trackedStudy !== evt.StudyInstanceUID,
        isNewSeries: (ctx, evt)=>!ctx.ignoredSeries.includes(evt.SeriesInstanceUID) && !ctx.trackedSeries.includes(evt.SeriesInstanceUID)
    }
};


// EXTERNAL MODULE: ../../extensions/measurement-tracking/src/contexts/TrackedMeasurementsContext/promptBeginTracking.js
var TrackedMeasurementsContext_promptBeginTracking = __webpack_require__(12959);
// EXTERNAL MODULE: ../../extensions/cornerstone-dicom-sr/src/index.tsx + 20 modules
var cornerstone_dicom_sr_src = __webpack_require__(83208);
;// CONCATENATED MODULE: ../../extensions/measurement-tracking/src/contexts/TrackedMeasurementsContext/hydrateStructuredReport.tsx

function hydrateStructuredReport({ servicesManager, extensionManager, commandsManager, appConfig }, ctx, evt) {
    const { displaySetService } = servicesManager.services;
    const { viewportId, displaySetInstanceUID } = evt;
    const srDisplaySet = displaySetService.getDisplaySetByUID(displaySetInstanceUID);
    return new Promise((resolve, reject)=>{
        const hydrationResult = (0,cornerstone_dicom_sr_src.hydrateStructuredReport)({
            servicesManager,
            extensionManager,
            commandsManager,
            appConfig
        }, displaySetInstanceUID);
        const StudyInstanceUID = hydrationResult.StudyInstanceUID;
        const SeriesInstanceUIDs = hydrationResult.SeriesInstanceUIDs;
        resolve({
            displaySetInstanceUID: evt.displaySetInstanceUID,
            srSeriesInstanceUID: srDisplaySet.SeriesInstanceUID,
            viewportId,
            StudyInstanceUID,
            SeriesInstanceUIDs
        });
    });
}
/* export default */ var TrackedMeasurementsContext_hydrateStructuredReport = (hydrateStructuredReport);

// EXTERNAL MODULE: ./src/state/index.js + 1 modules
var state = __webpack_require__(10321);
;// CONCATENATED MODULE: ../../extensions/measurement-tracking/src/contexts/TrackedMeasurementsContext/promptWrapperFunctions.ts
const promptBeginTrackingWrapper = ({ servicesManager, extensionManager }, ctx, evt)=>{
    const { customizationService } = servicesManager.services;
    const promptBeginTracking = customizationService.getCustomization('measurement.promptBeginTracking');
    return promptBeginTracking({
        servicesManager,
        extensionManager
    }, ctx, evt);
};
const promptHydrateStructuredReportWrapper = ({ servicesManager, extensionManager, commandsManager, appConfig }, ctx, evt)=>{
    const { customizationService } = servicesManager.services;
    const promptHydrateStructuredReport = customizationService.getCustomization('measurement.promptHydrateStructuredReport');
    return promptHydrateStructuredReport({
        servicesManager,
        extensionManager,
        commandsManager,
        appConfig
    }, ctx, evt);
};
const promptTrackNewSeriesWrapper = ({ servicesManager, extensionManager }, ctx, evt)=>{
    const { customizationService } = servicesManager.services;
    const promptTrackNewSeries = customizationService.getCustomization('measurement.promptTrackNewSeries');
    return promptTrackNewSeries({
        servicesManager,
        extensionManager
    }, ctx, evt);
};
const promptTrackNewStudyWrapper = ({ servicesManager, extensionManager }, ctx, evt)=>{
    const { customizationService } = servicesManager.services;
    const promptTrackNewStudy = customizationService.getCustomization('measurement.promptTrackNewStudy');
    return promptTrackNewStudy({
        servicesManager,
        extensionManager
    }, ctx, evt);
};
const promptLabelAnnotationWrapper = ({ servicesManager }, ctx, evt)=>{
    const { customizationService } = servicesManager.services;
    const promptLabelAnnotation = customizationService.getCustomization('measurement.promptLabelAnnotation');
    return promptLabelAnnotation({
        servicesManager
    }, ctx, evt);
};
const promptSaveReportWrapper = ({ servicesManager, commandsManager, extensionManager }, ctx, evt)=>{
    const { customizationService } = servicesManager.services;
    const promptSaveReport = customizationService.getCustomization('measurement.promptSaveReport');
    return promptSaveReport({
        servicesManager,
        commandsManager,
        extensionManager
    }, ctx, evt);
};
const promptHasDirtyAnnotationsWrapper = ({ servicesManager, commandsManager, extensionManager }, ctx, evt)=>{
    const { customizationService } = servicesManager.services;
    const promptHasDirtyAnnotations = customizationService.getCustomization('measurement.promptHasDirtyAnnotations');
    return promptHasDirtyAnnotations({
        servicesManager,
        commandsManager,
        extensionManager
    }, ctx, evt);
};


;// CONCATENATED MODULE: ../../extensions/measurement-tracking/src/contexts/TrackedMeasurementsContext/TrackedMeasurementsContext.tsx










const TrackedMeasurementsContext = /*#__PURE__*/ react.createContext();
TrackedMeasurementsContext.displayName = 'TrackedMeasurementsContext';
const useTrackedMeasurements = ()=>{
    return (0,react.useContext)(TrackedMeasurementsContext);
};
const SR_SOP_CLASS_HANDLER_ID = '@ohif/extension-cornerstone-dicom-sr.sopClassHandlerModule.dicom-sr';
const COMPREHENSIVE_3D_SR_SOP_CLASS_HANDLER_ID = '@ohif/extension-cornerstone-dicom-sr.sopClassHandlerModule.dicom-sr-3d';
const hasValidSOPClassHandlerId = (displaySet)=>{
    return [
        SR_SOP_CLASS_HANDLER_ID,
        COMPREHENSIVE_3D_SR_SOP_CLASS_HANDLER_ID
    ].includes(displaySet.SOPClassHandlerId);
}; /**
 *
 * @param {*} param0
 */ 
function TrackedMeasurementsContextProvider({ servicesManager, commandsManager, extensionManager }, { children } // Component props
) {
    const [appConfig] = (0,state/* .useAppConfig */.r)();
    const [viewportGrid, viewportGridService] = (0,src.useViewportGrid)();
    const { activeViewportId, viewports } = viewportGrid;
    const { measurementService, displaySetService, customizationService, trackedMeasurementsService } = servicesManager.services;
    const machineOptions = Object.assign({}, defaultOptions);
    machineOptions.actions = Object.assign({}, machineOptions.actions, {
        jumpToFirstMeasurementInActiveViewport: (ctx, evt)=>{
            const { trackedStudy, trackedSeries } = ctx;
            const { viewportId: activeViewportId } = evt.data;
            const measurements = measurementService.getMeasurements();
            const trackedMeasurements = measurements.filter((m)=>trackedStudy === m.referenceStudyUID && trackedSeries.includes(m.referenceSeriesUID));
            console.log('jumping to measurement reset viewport', activeViewportId, trackedMeasurements[0]);
            const referencedDisplaySetUID = trackedMeasurements[0].displaySetInstanceUID;
            const referencedDisplaySet = displaySetService.getDisplaySetByUID(referencedDisplaySetUID);
            const referencedImages = referencedDisplaySet.images;
            const isVolumeIdReferenced = referencedImages[0].imageId.startsWith('volumeId');
            const measurementData = trackedMeasurements[0].data;
            let imageIndex = 0;
            if (!isVolumeIdReferenced && measurementData) {
                // support for volumeId referenced images yet
                imageIndex = referencedImages.findIndex((image)=>{
                    const imageIdToUse = Object.keys(measurementData)[0].substring(8);
                    return image.imageId === imageIdToUse;
                });
                if (imageIndex === -1) {
                    console.warn('Could not find image index for tracked measurement, using 0');
                    imageIndex = 0;
                }
            }
            viewportGridService.setDisplaySetsForViewport({
                viewportId: activeViewportId,
                displaySetInstanceUIDs: [
                    referencedDisplaySetUID
                ],
                viewportOptions: {
                    initialImageOptions: {
                        index: imageIndex
                    }
                }
            });
        },
        jumpToSameImageInActiveViewport: (ctx, evt)=>{
            const { trackedStudy, trackedSeries } = ctx;
            const { viewportId: activeViewportId } = evt.data;
            const measurements = measurementService.getMeasurements();
            const trackedMeasurements = measurements.filter((m)=>trackedStudy === m.referenceStudyUID && trackedSeries.includes(m.referenceSeriesUID)); // Jump to the last tracked measurement - most recent
            if (!trackedMeasurements?.length) {
                console.warn("Didn't find any tracked measurements", measurements, trackedStudy, trackedSeries);
                return;
            }
            const trackedMeasurement = trackedMeasurements[trackedMeasurements.length - 1];
            const referencedDisplaySetUID = trackedMeasurement.displaySetInstanceUID; // update the previously stored positionPresentation with the new viewportId
            // presentation so that when we put the referencedDisplaySet back in the viewport
            // it will be in the correct position zoom and pan
            commandsManager.runCommand('updateStoredPositionPresentation', {
                viewportId: activeViewportId,
                displaySetInstanceUIDs: [
                    referencedDisplaySetUID
                ],
                referencedImageId: trackedMeasurement.referencedImageId
            });
            viewportGridService.setDisplaySetsForViewport({
                viewportId: activeViewportId,
                displaySetInstanceUIDs: [
                    referencedDisplaySetUID
                ]
            });
        },
        showStructuredReportDisplaySetInActiveViewport: (ctx, evt)=>{
            const uids = evt.data?.createdDisplaySetInstanceUIDs;
            if (uids?.length > 0) {
                const StructuredReportDisplaySetInstanceUID = uids[0];
                viewportGridService.setDisplaySetsForViewport({
                    viewportId: evt.data.viewportId,
                    displaySetInstanceUIDs: [
                        StructuredReportDisplaySetInstanceUID
                    ]
                });
            }
        },
        discardPreviouslyTrackedMeasurements: (ctx, evt)=>{
            const measurements = measurementService.getMeasurements();
            const filteredMeasurements = measurements.filter((ms)=>ctx.prevTrackedSeries.includes(ms.referenceSeriesUID));
            const measurementIds = filteredMeasurements.map((fm)=>fm.id);
            for(let i = 0; i < measurementIds.length; i++){
                measurementService.remove(measurementIds[i]);
            }
        },
        clearAllMeasurements: (ctx, evt)=>{
            const trackingContext = evt.trackedStudy ? {
                StudyInstanceUID: evt.trackedStudy,
                SeriesInstanceUIDs: [
                    ...evt.trackedSeries || []
                ]
            } : undefined;
            measurementService.clearMeasurements(undefined, trackingContext ? {
                trackingContext
            } : undefined);
            measurementService.setIsMeasurementDeletedIndividually(false);
        },
        clearDisplaySetHydratedState: (ctx, evt)=>{
            const { displaySetInstanceUID } = evt.data ?? evt;
            const displaysets = displaySetService.getActiveDisplaySets();
            displaysets?.forEach((displayset)=>{
                if (displayset.Modality === 'SR' && displayset.displaySetInstanceUID !== displaySetInstanceUID && displayset.isHydrated) {
                    displayset.isHydrated = false;
                    displayset.isLoaded = false;
                }
            });
        },
        updatedViewports: (ctx, evt)=>{
            const { hangingProtocolService } = servicesManager.services;
            const { displaySetInstanceUID, viewportId } = evt.data ?? evt;
            const updatedViewports = hangingProtocolService.getViewportsRequireUpdate(viewportId, displaySetInstanceUID);
            viewportGridService.setDisplaySetsForViewports(updatedViewports);
        }
    });
    machineOptions.services = Object.assign({}, machineOptions.services, {
        promptBeginTracking: promptBeginTrackingWrapper.bind(null, {
            servicesManager,
            extensionManager,
            appConfig
        }),
        promptTrackNewSeries: promptTrackNewSeriesWrapper.bind(null, {
            servicesManager,
            extensionManager,
            appConfig
        }),
        promptTrackNewStudy: promptTrackNewStudyWrapper.bind(null, {
            servicesManager,
            extensionManager,
            appConfig
        }),
        promptSaveReport: promptSaveReportWrapper.bind(null, {
            servicesManager,
            commandsManager,
            extensionManager,
            appConfig
        }),
        promptHydrateStructuredReport: promptHydrateStructuredReportWrapper.bind(null, {
            servicesManager,
            extensionManager,
            commandsManager,
            appConfig
        }),
        promptHasDirtyAnnotations: promptHasDirtyAnnotationsWrapper.bind(null, {
            servicesManager,
            extensionManager,
            commandsManager,
            appConfig
        }),
        hydrateStructuredReport: TrackedMeasurementsContext_hydrateStructuredReport.bind(null, {
            servicesManager,
            extensionManager,
            commandsManager,
            appConfig
        }),
        promptLabelAnnotation: promptLabelAnnotationWrapper.bind(null, {
            servicesManager,
            extensionManager,
            commandsManager
        })
    });
    machineOptions.guards = Object.assign({}, machineOptions.guards, {
        isLabelOnMeasure: (ctx, evt, condMeta)=>{
            const labelConfig = customizationService.getCustomization('measurementLabels');
            return labelConfig?.labelOnMeasure;
        },
        isLabelOnMeasureAndShouldKillMachine: (ctx, evt, condMeta)=>{
            const labelConfig = customizationService.getCustomization('measurementLabels');
            return evt.data && evt.data.userResponse === RESPONSE.NO_NEVER && labelConfig?.labelOnMeasure;
        },
        isSimplifiedConfig: (ctx, evt, condMeta)=>{
            return appConfig?.measurementTrackingMode === TrackedMeasurementsContext_promptBeginTracking/* .measurementTrackingMode.SIMPLIFIED */.v.SIMPLIFIED;
        },
        simplifiedAndLoadSR: (ctx, evt, condMeta)=>{
            return appConfig?.measurementTrackingMode === TrackedMeasurementsContext_promptBeginTracking/* .measurementTrackingMode.SIMPLIFIED */.v.SIMPLIFIED && evt.data?.isBackupSave === false;
        },
        hasDirtyAndSimplified: (ctx, evt, condMeta)=>{
            const measurements = measurementService.getMeasurements();
            const hasDirtyMeasurements = measurements.some((measurement)=>measurement.isDirty) || measurements.length && measurementService.getIsMeasurementDeletedIndividually();
            return appConfig?.measurementTrackingMode === TrackedMeasurementsContext_promptBeginTracking/* .measurementTrackingMode.SIMPLIFIED */.v.SIMPLIFIED && hasDirtyMeasurements;
        }
    }); // TODO: IMPROVE
    // - Add measurement_updated to cornerstone; debounced? (ext side, or consumption?)
    // - Friendlier transition/api in front of measurementTracking machine?
    // - Blocked: viewport overlay shouldn't clip when resized
    // TODO: PRIORITY
    // - Fix "ellipses" series description dynamic truncate length
    // - Fix viewport border resize
    // - created/destroyed hooks for extensions (cornerstone measurement subscriptions in it's `init`)
    const measurementTrackingMachine = (0,react.useMemo)(()=>{
        return (0,es/* .Machine */.u5)(machineConfiguration, machineOptions);
    }, []); // Empty dependency array ensures this is only created once
    const [trackedMeasurements, sendTrackedMeasurementsEvent] = (0,react_es/* .useMachine */.zl)(measurementTrackingMachine); // Update TrackedMeasurementsService when trackedSeries changes in context
    (0,react.useEffect)(()=>{
        if (trackedMeasurements?.context?.trackedSeries && trackedMeasurementsService) {
            trackedMeasurementsService.updateTrackedSeries(trackedMeasurements.context.trackedSeries);
        }
    }, [
        trackedMeasurements?.context?.trackedSeries,
        trackedMeasurementsService
    ]);
    (0,react.useEffect)(()=>{
        sendTrackedMeasurementsEvent('UPDATE_ACTIVE_VIEWPORT_ID', {
            activeViewportId
        });
    }, [
        activeViewportId,
        sendTrackedMeasurementsEvent
    ]); // ~~ Listen for changes to ViewportGrid for potential SRs hung in panes when idle
    (0,react.useEffect)(()=>{
        const triggerPromptHydrateFlow = async ()=>{
            if (viewports.size > 0) {
                const activeViewport = viewports.get(activeViewportId);
                if (!activeViewport || !activeViewport?.displaySetInstanceUIDs?.length) {
                    return;
                } // Todo: Getting the first displaySetInstanceUID is wrong, but we don't have
                // tracking fusion viewports yet. This should change when we do.
                const { displaySetService } = servicesManager.services;
                const displaySet = displaySetService.getDisplaySetByUID(activeViewport.displaySetInstanceUIDs[0]);
                if (!displaySet) {
                    return;
                } // If this is an SR produced by our SR SOPClassHandler,
                // and it hasn't been loaded yet, do that now so we
                // can check if it can be rehydrated or not.
                //
                // Note: This happens:
                // - If the viewport is not currently an OHIFCornerstoneSRViewport
                // - If the displaySet has never been hung
                //
                // Otherwise, the displaySet will be loaded by the useEffect handler
                // listening to displaySet changes inside OHIFCornerstoneSRViewport.
                // The issue here is that this handler in TrackedMeasurementsContext
                // ends up occurring before the Viewport is created, so the displaySet
                // is not loaded yet, and isRehydratable is undefined unless we call load().
                if (hasValidSOPClassHandlerId(displaySet) && !displaySet.isLoaded && displaySet.load) {
                    await displaySet.load();
                } // Magic string
                // load function added by our sopClassHandler module
                if (hasValidSOPClassHandlerId(displaySet) && displaySet.isRehydratable === true && !displaySet.isHydrated) {
                    const params = {
                        displaySetInstanceUID: displaySet.displaySetInstanceUID,
                        SeriesInstanceUID: displaySet.SeriesInstanceUID,
                        viewportId: activeViewportId
                    }; // Check if we should bypass the confirmation prompt
                    const disableConfirmationPrompts = appConfig?.disableConfirmationPrompts;
                    if (disableConfirmationPrompts) {
                        sendTrackedMeasurementsEvent('HYDRATE_SR', params);
                    } else {
                        sendTrackedMeasurementsEvent('PROMPT_HYDRATE_SR', params);
                    }
                }
            }
        };
        triggerPromptHydrateFlow();
    }, [
        trackedMeasurements,
        activeViewportId,
        sendTrackedMeasurementsEvent,
        servicesManager.services,
        viewports,
        appConfig
    ]);
    (0,react.useEffect)(()=>{
        // to be registered from inside this (React) component. Re-registration on each
        // render is safe — registerCommand overwrites by key.
        commandsManager.registerCommand('DEFAULT', 'loadTrackedSRMeasurements', {
            commandFn: (props)=>sendTrackedMeasurementsEvent('HYDRATE_SR', props)
        });
        commandsManager.registerCommand('DEFAULT', 'restoreTrackedSeries', {
            commandFn: ({ StudyInstanceUID, SeriesInstanceUIDs })=>sendTrackedMeasurementsEvent('SET_TRACKED_SERIES', {
                    StudyInstanceUID,
                    SeriesInstanceUIDs
                })
        });
        commandsManager.registerCommand('DEFAULT', 'clearTrackedSeries', {
            commandFn: ()=>sendTrackedMeasurementsEvent('CLEAR_TRACKING_CONTEXT')
        });
    }, [
        commandsManager,
        sendTrackedMeasurementsEvent
    ]);
    return /*#__PURE__*/ (0,jsx_runtime.jsx)(TrackedMeasurementsContext.Provider, {
        value: [
            trackedMeasurements,
            sendTrackedMeasurementsEvent
        ],
        children: children
    });
}


;// CONCATENATED MODULE: ../../extensions/measurement-tracking/src/contexts/TrackedMeasurementsContext/index.js


;// CONCATENATED MODULE: ../../extensions/measurement-tracking/src/contexts/index.js


;// CONCATENATED MODULE: ../../extensions/measurement-tracking/src/getContextModule.tsx

function getContextModule({ servicesManager, extensionManager, commandsManager }) {
    const BoundTrackedMeasurementsContextProvider = TrackedMeasurementsContextProvider.bind(null, {
        servicesManager,
        extensionManager,
        commandsManager
    });
    return [
        {
            name: 'TrackedMeasurementsContext',
            context: TrackedMeasurementsContext,
            provider: BoundTrackedMeasurementsContextProvider
        }
    ];
}

/* export default */ var src_getContextModule = (getContextModule);


},
91760(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ measurement_tracking_src),
  extensionMeasurementTrackingLog: () => (/* reexport */ extensionMeasurementTrackingLog),
  measurementTrackingMode: () => (/* reexport */ promptBeginTracking/* .measurementTrackingMode */.v)
});

// EXTERNAL MODULE: ../../extensions/measurement-tracking/src/getContextModule.tsx + 6 modules
var getContextModule = __webpack_require__(71830);
// EXTERNAL MODULE: ../../node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(31085);
// EXTERNAL MODULE: ../../node_modules/react/index.js
var react = __webpack_require__(14041);
// EXTERNAL MODULE: ../../node_modules/react/compiler-runtime.js
var compiler_runtime = __webpack_require__(54005);
// EXTERNAL MODULE: ../core/src/index.ts + 74 modules
var src = __webpack_require__(83047);
// EXTERNAL MODULE: ../core/src/utils/thumbnailNoImageModalities.ts
var thumbnailNoImageModalities = __webpack_require__(64289);
// EXTERNAL MODULE: ../../extensions/default/src/Panels/StudyBrowser/PanelStudyBrowser.tsx + 4 modules
var PanelStudyBrowser = __webpack_require__(83790);
// EXTERNAL MODULE: ../ui-next/src/index.ts + 433 modules
var ui_next_src = __webpack_require__(38722);
;// CONCATENATED MODULE: ../../extensions/measurement-tracking/src/panels/PanelStudyBrowserTracking/untrackSeriesModal.tsx




function UntrackSeriesModal(t0) {
    const $ = (0,compiler_runtime.c)(16);
    const { hide, onConfirm, message } = t0;
    let t1;
    if ($[0] !== message) {
        t1 = /*#__PURE__*/ (0,jsx_runtime.jsx)("p", {
            children: message
        });
        $[0] = message;
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    let t2;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0,jsx_runtime.jsx)("p", {
            className: "mt-2",
            children: "This action cannot be undone and will delete all your existing measurements."
        });
        $[2] = t2;
    } else {
        t2 = $[2];
    }
    let t3;
    if ($[3] !== t1) {
        t3 = /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            children: [
                t1,
                t2
            ]
        });
        $[3] = t1;
        $[4] = t3;
    } else {
        t3 = $[4];
    }
    let t4;
    if ($[5] !== hide) {
        t4 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.FooterAction.Secondary, {
            dataCY: "untracked-series-modal-cancel-button",
            onClick: hide,
            children: "Cancel"
        });
        $[5] = hide;
        $[6] = t4;
    } else {
        t4 = $[6];
    }
    let t5;
    if ($[7] !== hide || $[8] !== onConfirm) {
        t5 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.FooterAction.Primary, {
            dataCY: "untracked-series-modal-confirm-button",
            onClick: ()=>{
                onConfirm();
                hide();
            },
            children: "Untrack"
        });
        $[7] = hide;
        $[8] = onConfirm;
        $[9] = t5;
    } else {
        t5 = $[9];
    }
    let t6;
    if ($[10] !== t4 || $[11] !== t5) {
        t6 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.FooterAction, {
            className: "mt-4",
            children: /*#__PURE__*/ (0,jsx_runtime.jsxs)(ui_next_src.FooterAction.Right, {
                children: [
                    t4,
                    t5
                ]
            })
        });
        $[10] = t4;
        $[11] = t5;
        $[12] = t6;
    } else {
        t6 = $[12];
    }
    let t7;
    if ($[13] !== t3 || $[14] !== t6) {
        t7 = /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            className: "text-foreground text-[13px]",
            children: [
                t3,
                t6
            ]
        });
        $[13] = t3;
        $[14] = t6;
        $[15] = t7;
    } else {
        t7 = $[15];
    }
    return t7;
}

;// CONCATENATED MODULE: ../../extensions/measurement-tracking/src/panels/PanelStudyBrowserTracking/PanelStudyBrowserTracking.tsx







 /**
 * Panel component for the Study Browser with tracking capabilities
 */ 
function PanelStudyBrowserTracking(t0) {
    const $ = (0,compiler_runtime.c)(23);
    const { getImageSrc, getStudiesForPatientByMRN, requestDisplaySetCreationForStudy, dataSource } = t0;
    const { servicesManager } = (0,src.useSystem)();
    const { displaySetService, uiModalService, measurementService, viewportGridService } = servicesManager.services;
    const [trackedMeasurements, sendTrackedMeasurementsEvent] = (0,getContextModule/* .useTrackedMeasurements */.B)();
    const { trackedSeries } = trackedMeasurements.context;
    let t1;
    if ($[0] !== displaySetService || $[1] !== sendTrackedMeasurementsEvent || $[2] !== viewportGridService) {
        t1 = (displaySetInstanceUID)=>{
            const displaySet = displaySetService.getDisplaySetByUID(displaySetInstanceUID);
            if (displaySet.Modality === "SR" || displaySet.Modality === "ANN") {
                const activeViewportId = viewportGridService.getActiveViewportId();
                sendTrackedMeasurementsEvent("CHECK_DIRTY", {
                    viewportId: activeViewportId,
                    displaySetInstanceUID
                });
            }
        };
        $[0] = displaySetService;
        $[1] = sendTrackedMeasurementsEvent;
        $[2] = viewportGridService;
        $[3] = t1;
    } else {
        t1 = $[3];
    }
    const checkDirtyMeasurements = t1;
    let t2;
    if ($[4] !== checkDirtyMeasurements || $[5] !== viewportGridService) {
        t2 = ()=>{
            const subscriptionOndropFired = viewportGridService.subscribe(viewportGridService.EVENTS.VIEWPORT_ONDROP_HANDLED, (t3)=>{
                const { eventData } = t3;
                checkDirtyMeasurements(eventData.displaySetInstanceUID);
            });
            return ()=>{
                subscriptionOndropFired.unsubscribe();
            };
        };
        $[4] = checkDirtyMeasurements;
        $[5] = viewportGridService;
        $[6] = t2;
    } else {
        t2 = $[6];
    }
    let t3;
    if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = [];
        $[7] = t3;
    } else {
        t3 = $[7];
    }
    (0,react.useEffect)(t2, t3);
    let t4;
    if ($[8] !== displaySetService || $[9] !== measurementService || $[10] !== sendTrackedMeasurementsEvent || $[11] !== uiModalService) {
        t4 = (displaySetInstanceUID_0)=>{
            const onConfirm = ()=>{
                const displaySet_0 = displaySetService.getDisplaySetByUID(displaySetInstanceUID_0);
                sendTrackedMeasurementsEvent("UNTRACK_SERIES", {
                    SeriesInstanceUID: displaySet_0.SeriesInstanceUID
                });
                const measurements = measurementService.getMeasurements();
                measurements.forEach((m)=>{
                    if (m.referenceSeriesUID === displaySet_0.SeriesInstanceUID) {
                        measurementService.remove(m.uid);
                    }
                });
            };
            uiModalService.show({
                title: "Untrack Series",
                content: UntrackSeriesModal,
                contentProps: {
                    onConfirm,
                    message: "Are you sure you want to untrack this series?"
                }
            });
        };
        $[8] = displaySetService;
        $[9] = measurementService;
        $[10] = sendTrackedMeasurementsEvent;
        $[11] = uiModalService;
        $[12] = t4;
    } else {
        t4 = $[12];
    }
    const onClickUntrack = t4;
    let mapDisplaySetsWithTracking;
    if ($[13] !== trackedSeries) {
        mapDisplaySetsWithTracking = (displaySets, displaySetLoadingState, thumbnailImageSrcMap, viewports)=>{
            const thumbnailDisplaySets = [];
            const thumbnailNoImageDisplaySets = [];
            displaySets.filter(_temp).forEach((ds_0)=>{
                const { thumbnailSrc, displaySetInstanceUID: displaySetInstanceUID_1 } = ds_0;
                const componentType = getComponentType(ds_0);
                const array = componentType === "thumbnailTracked" ? thumbnailDisplaySets : thumbnailNoImageDisplaySets;
                const loadingProgress = displaySetLoadingState?.[displaySetInstanceUID_1];
                array.push({
                    displaySetInstanceUID: displaySetInstanceUID_1,
                    description: ds_0.SeriesDescription || "",
                    seriesNumber: ds_0.SeriesNumber,
                    modality: ds_0.Modality,
                    seriesDate: ds_0.SeriesDate ? new Date(ds_0.SeriesDate).toLocaleDateString() : "",
                    numInstances: ds_0.numImageFrames ?? ds_0.instances?.length,
                    loadingProgress,
                    countIcon: ds_0.countIcon,
                    messages: ds_0.messages,
                    StudyInstanceUID: ds_0.StudyInstanceUID,
                    componentType,
                    imageSrc: thumbnailSrc || thumbnailImageSrcMap[displaySetInstanceUID_1],
                    dragData: {
                        type: "displayset",
                        displaySetInstanceUID: displaySetInstanceUID_1
                    },
                    isTracked: trackedSeries.includes(ds_0.SeriesInstanceUID),
                    isHydratedForDerivedDisplaySet: ds_0.isHydrated
                });
            });
            return [
                ...thumbnailDisplaySets,
                ...thumbnailNoImageDisplaySets
            ];
        };
        const getComponentType = _temp2;
        $[13] = trackedSeries;
        $[14] = mapDisplaySetsWithTracking;
    } else {
        mapDisplaySetsWithTracking = $[14];
    }
    let t5;
    if ($[15] !== checkDirtyMeasurements || $[16] !== dataSource || $[17] !== getImageSrc || $[18] !== getStudiesForPatientByMRN || $[19] !== mapDisplaySetsWithTracking || $[20] !== onClickUntrack || $[21] !== requestDisplaySetCreationForStudy) {
        t5 = /*#__PURE__*/ (0,jsx_runtime.jsx)(PanelStudyBrowser/* ["default"] */.A, {
            getImageSrc: getImageSrc,
            getStudiesForPatientByMRN: getStudiesForPatientByMRN,
            requestDisplaySetCreationForStudy: requestDisplaySetCreationForStudy,
            dataSource: dataSource,
            customMapDisplaySets: mapDisplaySetsWithTracking,
            onClickUntrack: onClickUntrack,
            onDoubleClickThumbnailHandlerCallBack: checkDirtyMeasurements
        });
        $[15] = checkDirtyMeasurements;
        $[16] = dataSource;
        $[17] = getImageSrc;
        $[18] = getStudiesForPatientByMRN;
        $[19] = mapDisplaySetsWithTracking;
        $[20] = onClickUntrack;
        $[21] = requestDisplaySetCreationForStudy;
        $[22] = t5;
    } else {
        t5 = $[22];
    }
    return t5;
}
function _temp2(ds_1) {
    if (thumbnailNoImageModalities/* .thumbnailNoImageModalities.includes */.w.includes(ds_1.Modality) || ds_1.unsupported || ds_1.thumbnailSrc === null) {
        return "thumbnailNoImage";
    }
    return "thumbnailTracked";
}
function _temp(ds) {
    return !ds.excludeFromThumbnailBrowser;
}

;// CONCATENATED MODULE: ../../extensions/measurement-tracking/src/panels/PanelStudyBrowserTracking/getImageSrcFromImageId.js
/**
 * @param {*} cornerstone
 * @param {*} imageId
 */ function getImageSrcFromImageId(cornerstone, imageId) {
    return new Promise((resolve, reject)=>{
        const canvas = document.createElement('canvas');
        cornerstone.utilities.loadImageToCanvas({
            canvas,
            imageId,
            thumbnail: true
        }).then((imageId)=>{
            resolve(canvas.toDataURL());
        }).catch(reject);
    });
}
/* export default */ var PanelStudyBrowserTracking_getImageSrcFromImageId = (getImageSrcFromImageId);

// EXTERNAL MODULE: ../../extensions/default/src/index.ts + 165 modules
var default_src = __webpack_require__(8575);
;// CONCATENATED MODULE: ../../extensions/measurement-tracking/src/panels/PanelStudyBrowserTracking/index.tsx






function _getStudyForPatientUtility(extensionManager) {
    const utilityModule = extensionManager.getModuleEntry('@ohif/extension-default.utilityModule.common');
    const { getStudiesForPatientByMRN } = utilityModule.exports;
    return getStudiesForPatientByMRN;
} /**
 * Wraps the PanelStudyBrowser and provides features afforded by managers/services
 *
 * @param {object} params
 * @param {object} commandsManager
 * @param {object} extensionManager
 */ 
function WrappedPanelStudyBrowserTracking() {
    const $ = (0,compiler_runtime.c)(10);
    const { extensionManager } = (0,src.useSystem)();
    let _getImageSrcFromImageId;
    let _getStudiesForPatientByMRN;
    let dataSource;
    let t0;
    if ($[0] !== extensionManager) {
        dataSource = extensionManager.getActiveDataSource()[0];
        const getStudiesForPatientByMRN = _getStudyForPatientUtility(extensionManager);
        _getStudiesForPatientByMRN = getStudiesForPatientByMRN.bind(null, dataSource);
        _getImageSrcFromImageId = _createGetImageSrcFromImageIdFn(extensionManager);
        t0 = default_src.requestDisplaySetCreationForStudy.bind(null, dataSource);
        $[0] = extensionManager;
        $[1] = _getImageSrcFromImageId;
        $[2] = _getStudiesForPatientByMRN;
        $[3] = dataSource;
        $[4] = t0;
    } else {
        _getImageSrcFromImageId = $[1];
        _getStudiesForPatientByMRN = $[2];
        dataSource = $[3];
        t0 = $[4];
    }
    const _requestDisplaySetCreationForStudy = t0;
    let t1;
    if ($[5] !== _getImageSrcFromImageId || $[6] !== _getStudiesForPatientByMRN || $[7] !== _requestDisplaySetCreationForStudy || $[8] !== dataSource) {
        t1 = /*#__PURE__*/ (0,jsx_runtime.jsx)(PanelStudyBrowserTracking, {
            dataSource: dataSource,
            getImageSrc: _getImageSrcFromImageId,
            getStudiesForPatientByMRN: _getStudiesForPatientByMRN,
            requestDisplaySetCreationForStudy: _requestDisplaySetCreationForStudy
        });
        $[5] = _getImageSrcFromImageId;
        $[6] = _getStudiesForPatientByMRN;
        $[7] = _requestDisplaySetCreationForStudy;
        $[8] = dataSource;
        $[9] = t1;
    } else {
        t1 = $[9];
    }
    return t1;
} /**
 * Grabs cornerstone library reference using a dependent command from
 * the @ohif/extension-cornerstone extension. Then creates a helper function
 * that can take an imageId and return an image src.
 *
 * @param {func} getCommand - CommandManager's getCommand method
 * @returns {func} getImageSrcFromImageId - A utility function powered by
 * cornerstone
 */ 
function _createGetImageSrcFromImageIdFn(extensionManager) {
    const utilities = extensionManager.getModuleEntry('@ohif/extension-cornerstone.utilityModule.common');
    try {
        const { cornerstone } = utilities.exports.getCornerstoneLibraries();
        return PanelStudyBrowserTracking_getImageSrcFromImageId.bind(null, cornerstone);
    } catch (ex) {
        throw new Error('Required command not found');
    }
}
/* export default */ var panels_PanelStudyBrowserTracking = (WrappedPanelStudyBrowserTracking);

// EXTERNAL MODULE: ../../extensions/cornerstone/src/index.tsx + 225 modules
var cornerstone_src = __webpack_require__(18057);
;// CONCATENATED MODULE: ../../extensions/measurement-tracking/src/panels/PanelMeasurementTableTracking.tsx








const { filterMeasurementsBySeriesUID, filterAny } = src.utils.MeasurementFilters;
function PanelMeasurementTableTracking(props) {
    const $ = (0,compiler_runtime.c)(34);
    const [viewportGrid] = (0,ui_next_src.useViewportGrid)();
    const { servicesManager } = (0,src.useSystem)();
    const { measurementService, uiModalService } = servicesManager.services;
    const [trackedMeasurements, sendTrackedMeasurementsEvent] = (0,getContextModule/* .useTrackedMeasurements */.B)();
    const { trackedStudy, trackedSeries } = trackedMeasurements.context;
    let t0;
    if ($[0] !== trackedSeries || $[1] !== trackedStudy) {
        t0 = trackedStudy ? filterMeasurementsBySeriesUID(trackedSeries) : filterAny;
        $[0] = trackedSeries;
        $[1] = trackedStudy;
        $[2] = t0;
    } else {
        t0 = $[2];
    }
    const measurementFilter = t0;
    let t1;
    if ($[3] !== sendTrackedMeasurementsEvent || $[4] !== trackedSeries || $[5] !== trackedStudy) {
        t1 = ()=>{
            sendTrackedMeasurementsEvent("UNTRACK_ALL", {
                trackedStudy,
                trackedSeries
            });
        };
        $[3] = sendTrackedMeasurementsEvent;
        $[4] = trackedSeries;
        $[5] = trackedStudy;
        $[6] = t1;
    } else {
        t1 = $[6];
    }
    const onUntrackConfirm = t1;
    let t2;
    if ($[7] !== measurementService || $[8] !== onUntrackConfirm || $[9] !== uiModalService) {
        t2 = ()=>{
            const hasMeasurements = measurementService.getMeasurements().length > 0;
            if (hasMeasurements) {
                uiModalService.show({
                    title: "Untrack Study",
                    content: UntrackSeriesModal,
                    contentProps: {
                        onConfirm: onUntrackConfirm,
                        message: "Are you sure you want to untrack study and delete all measurements?"
                    }
                });
            } else {
                onUntrackConfirm();
            }
        };
        $[7] = measurementService;
        $[8] = onUntrackConfirm;
        $[9] = uiModalService;
        $[10] = t2;
    } else {
        t2 = $[10];
    }
    const onDelete = t2;
    const EmptyComponent = PanelMeasurementTableTracking_temp;
    let t3;
    if ($[11] !== measurementFilter || $[12] !== sendTrackedMeasurementsEvent || $[13] !== viewportGrid) {
        t3 = (t4)=>{
            const { StudyInstanceUID } = t4;
            sendTrackedMeasurementsEvent("SAVE_REPORT", {
                viewportId: viewportGrid.activeViewportId,
                isBackupSave: true,
                StudyInstanceUID,
                measurementFilter
            });
        };
        $[11] = measurementFilter;
        $[12] = sendTrackedMeasurementsEvent;
        $[13] = viewportGrid;
        $[14] = t3;
    } else {
        t3 = $[14];
    }
    let t4;
    if ($[15] !== onDelete || $[16] !== t3) {
        t4 = {
            createSR: t3,
            onDelete
        };
        $[15] = onDelete;
        $[16] = t3;
        $[17] = t4;
    } else {
        t4 = $[17];
    }
    const actions = t4;
    let t5;
    if ($[18] !== actions) {
        t5 = (props_0)=>/*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.AccordionTrigger, {
                asChild: true,
                className: "px-0",
                children: /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                    "data-cy": "TrackingHeader",
                    children: /*#__PURE__*/ (0,jsx_runtime.jsx)(cornerstone_src.StudySummaryFromMetadata, {
                        ...props_0,
                        actions: actions
                    })
                })
            });
        $[18] = actions;
        $[19] = t5;
    } else {
        t5 = $[19];
    }
    const Header = t5;
    let t6;
    if ($[20] !== Header) {
        t6 = /*#__PURE__*/ (0,jsx_runtime.jsx)(cornerstone_src.AccordionGroup.Trigger, {
            asChild: true,
            children: /*#__PURE__*/ (0,jsx_runtime.jsx)(Header, {}, "trackingHeadChild")
        }, "trackingMeasurementsHeader");
        $[20] = Header;
        $[21] = t6;
    } else {
        t6 = $[21];
    }
    let t7;
    if ($[22] !== actions || $[23] !== measurementFilter || $[24] !== trackedStudy) {
        t7 = /*#__PURE__*/ (0,jsx_runtime.jsx)(cornerstone_src.MeasurementsOrAdditionalFindings, {
            activeStudyUID: trackedStudy,
            customHeader: cornerstone_src.StudyMeasurementsActions,
            measurementFilter: measurementFilter,
            actions: actions
        }, "measurementsOrAdditionalFindings");
        $[22] = actions;
        $[23] = measurementFilter;
        $[24] = trackedStudy;
        $[25] = t7;
    } else {
        t7 = $[25];
    }
    let t8;
    if ($[26] !== props.grouping || $[27] !== t6 || $[28] !== t7) {
        t8 = /*#__PURE__*/ (0,jsx_runtime.jsxs)(cornerstone_src.StudyMeasurements, {
            grouping: props.grouping,
            children: [
                t6,
                t7
            ]
        });
        $[26] = props.grouping;
        $[27] = t6;
        $[28] = t7;
        $[29] = t8;
    } else {
        t8 = $[29];
    }
    let t9;
    if ($[30] !== measurementFilter || $[31] !== props.children || $[32] !== t8) {
        t9 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.ScrollArea, {
            children: /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                "data-cy": "trackedMeasurements-panel",
                children: /*#__PURE__*/ (0,jsx_runtime.jsx)(cornerstone_src.PanelMeasurement, {
                    measurementFilter: measurementFilter,
                    emptyComponent: EmptyComponent,
                    sourceChildren: props.children,
                    children: t8
                })
            })
        });
        $[30] = measurementFilter;
        $[31] = props.children;
        $[32] = t8;
        $[33] = t9;
    } else {
        t9 = $[33];
    }
    return t9;
}
function PanelMeasurementTableTracking_temp() {
    return /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
        "data-cy": "trackedMeasurements-panel",
        children: /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.MeasurementTable, {
            title: "Measurements",
            isExpanded: false,
            children: /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.MeasurementTable.Body, {})
        })
    });
}
/* export default */ var panels_PanelMeasurementTableTracking = (PanelMeasurementTableTracking);

;// CONCATENATED MODULE: ../../extensions/measurement-tracking/src/panels/index.js




// EXTERNAL MODULE: ../../node_modules/i18next/dist/esm/i18next.js + 3 modules
var i18next = __webpack_require__(96392);
;// CONCATENATED MODULE: ../../extensions/measurement-tracking/src/getPanelModule.tsx




 // TODO:
// - No loading UI exists yet
// - cancel promises when component is destroyed
// - show errors in UI for thumbnails if promise fails
function getPanelModule({ commandsManager, extensionManager, servicesManager }) {
    return [
        {
            name: 'seriesList',
            iconName: 'tab-studies',
            iconLabel: 'Studies',
            label: i18next["default"].t('SidePanel:Studies'),
            component: (props)=>/*#__PURE__*/ (0,jsx_runtime.jsx)(panels_PanelStudyBrowserTracking, {
                    ...props
                })
        },
        {
            name: 'trackedMeasurements',
            iconName: 'tab-linear',
            iconLabel: 'Measure',
            label: i18next["default"].t('SidePanel:Measurements'),
            component: (props)=>/*#__PURE__*/ (0,react.createElement)(panels_PanelMeasurementTableTracking, {
                    ...props,
                    key: "trackedMeasurements-panel",
                    commandsManager: commandsManager,
                    extensionManager: extensionManager,
                    servicesManager: servicesManager
                })
        }
    ];
}
/* export default */ var src_getPanelModule = (getPanelModule);

;// CONCATENATED MODULE: ../../extensions/measurement-tracking/src/getViewportModule.tsx




const Component = /*#__PURE__*/ react.lazy(()=>{
    return __webpack_require__.e(/* import() */ 7604).then(__webpack_require__.bind(__webpack_require__, 91343));
});
const OHIFCornerstoneViewport = (props)=>{
    const $ = (0,compiler_runtime.c)(3);
    let t0;
    if ($[0] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            children: "Loading..."
        });
        $[0] = t0;
    } else {
        t0 = $[0];
    }
    let t1;
    if ($[1] !== props) {
        t1 = /*#__PURE__*/ (0,jsx_runtime.jsx)(react.Suspense, {
            fallback: t0,
            children: /*#__PURE__*/ (0,jsx_runtime.jsx)(Component, {
                ...props
            })
        });
        $[1] = props;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    return t1;
};
function getViewportModule({ servicesManager, commandsManager, extensionManager }) {
    const ExtendedOHIFCornerstoneTrackingViewport = (props)=>{
        const $ = (0,compiler_runtime.c)(2);
        let t0;
        if ($[0] !== props) {
            t0 = /*#__PURE__*/ (0,jsx_runtime.jsx)(OHIFCornerstoneViewport, {
                servicesManager: servicesManager,
                commandsManager: commandsManager,
                extensionManager: extensionManager,
                ...props
            });
            $[0] = props;
            $[1] = t0;
        } else {
            t0 = $[1];
        }
        return t0;
    };
    return [
        {
            name: 'cornerstone-tracked',
            component: ExtendedOHIFCornerstoneTrackingViewport,
            isReferenceViewable: cornerstone_src.utils.isReferenceViewable.bind(null, servicesManager)
        }
    ];
}
/* export default */ var src_getViewportModule = (getViewportModule);

;// CONCATENATED MODULE: ../../extensions/measurement-tracking/package.json
var package_namespaceObject = /*#__PURE__*/JSON.parse('{"UU":"@ohif/extension-measurement-tracking"}')
;// CONCATENATED MODULE: ../../extensions/measurement-tracking/src/id.js

const id = package_namespaceObject.UU;


// EXTERNAL MODULE: ../../extensions/measurement-tracking/src/contexts/TrackedMeasurementsContext/promptBeginTracking.js
var promptBeginTracking = __webpack_require__(12959);
;// CONCATENATED MODULE: ../../extensions/measurement-tracking/src/contexts/TrackedMeasurementsContext/promptHasDirtyAnnotations.ts
const RESPONSE = {
    NO_NEVER: -1,
    CANCEL: 0,
    CREATE_REPORT: 1,
    ADD_SERIES: 2,
    SET_STUDY_AND_SERIES: 3,
    NO_NOT_FOR_SERIES: 4
};
function promptHasDirtyAnnotations({ servicesManager }, ctx, evt) {
    const { viewportId, displaySetInstanceUID } = evt.data || evt;
    return new Promise(async function(resolve, reject) {
        const { uiViewportDialogService, customizationService } = servicesManager.services;
        const promptResult = await _askSaveDiscardOrCancel(uiViewportDialogService, customizationService, viewportId);
        resolve({
            displaySetInstanceUID,
            userResponse: promptResult,
            viewportId,
            isBackupSave: false
        });
    });
}
function _askSaveDiscardOrCancel(UIViewportDialogService, customizationService, viewportId) {
    return new Promise(function(resolve, reject) {
        const message = customizationService.getCustomization('viewportNotification.discardDirtyMessage');
        const actions = [
            {
                id: 'cancel',
                type: 'cancel',
                text: 'Cancel',
                value: RESPONSE.CANCEL
            },
            {
                id: 'discard-existing',
                type: 'secondary',
                text: 'No, discard existing',
                value: RESPONSE.SET_STUDY_AND_SERIES
            },
            {
                id: 'save-existing',
                type: 'primary',
                text: 'Yes',
                value: RESPONSE.CREATE_REPORT
            }
        ];
        const onSubmit = (result)=>{
            UIViewportDialogService.hide();
            resolve(result);
        };
        UIViewportDialogService.show({
            viewportId,
            id: 'measurement-tracking-prompt-dirty-measurement',
            type: 'info',
            message,
            actions,
            onSubmit,
            onOutsideClick: ()=>{
                UIViewportDialogService.hide();
                resolve(RESPONSE.CANCEL);
            },
            onKeyPress: (event)=>{
                if (event.key === 'Enter') {
                    const action = actions.find((action)=>action.id === 'save-existing');
                    onSubmit(action.value);
                }
            }
        });
    });
}
/* export default */ var TrackedMeasurementsContext_promptHasDirtyAnnotations = (promptHasDirtyAnnotations);

;// CONCATENATED MODULE: ../../extensions/measurement-tracking/src/contexts/TrackedMeasurementsContext/promptHydrateStructuredReport.ts

function promptHydrateStructuredReport({ servicesManager, commandsManager }, ctx, evt) {
    const { displaySetService } = servicesManager.services;
    const { viewportId, displaySetInstanceUID } = evt;
    const srDisplaySet = displaySetService.getDisplaySetByUID(displaySetInstanceUID);
    const hydrateCallback = async ()=>{
        return commandsManager.runCommand('hydrateSecondaryDisplaySet', {
            displaySet: srDisplaySet,
            viewportId
        });
    }; // For SR we need to use the whole context
    const enhancedSrDisplaySet = {
        ...srDisplaySet,
        displaySetInstanceUID
    };
    return cornerstone_src.utils.promptHydrationDialog({
        servicesManager,
        viewportId,
        displaySet: enhancedSrDisplaySet,
        hydrateCallback,
        type: 'SR'
    });
}
/* export default */ var TrackedMeasurementsContext_promptHydrateStructuredReport = (promptHydrateStructuredReport);

;// CONCATENATED MODULE: ../../extensions/measurement-tracking/src/contexts/TrackedMeasurementsContext/promptTrackNewSeries.js

const promptTrackNewSeries_RESPONSE = {
    NO_NEVER: -1,
    CANCEL: 0,
    CREATE_REPORT: 1,
    ADD_SERIES: 2,
    SET_STUDY_AND_SERIES: 3,
    NO_NOT_FOR_SERIES: 4
};
function promptTrackNewSeries({ servicesManager, extensionManager }, ctx, evt) {
    const { UIViewportDialogService, customizationService } = servicesManager.services; // When the state change happens after a promise, the state machine sends the retult in evt.data;
    // In case of direct transition to the state, the state machine sends the data in evt;
    const { viewportId, StudyInstanceUID, SeriesInstanceUID } = evt.data || evt;
    return new Promise(async function(resolve, reject) {
        const appConfig = extensionManager.appConfig;
        const showPrompt = appConfig?.measurementTrackingMode === promptBeginTracking/* .measurementTrackingMode.STANDARD */.v.STANDARD;
        let promptResult = showPrompt ? await _askShouldAddMeasurements(UIViewportDialogService, customizationService, viewportId) : promptTrackNewSeries_RESPONSE.ADD_SERIES;
        if (promptResult === promptTrackNewSeries_RESPONSE.CREATE_REPORT) {
            promptResult = ctx.isDirty ? await promptTrackNewSeries_askSaveDiscardOrCancel(UIViewportDialogService, customizationService, viewportId) : promptTrackNewSeries_RESPONSE.SET_STUDY_AND_SERIES;
        }
        resolve({
            userResponse: promptResult,
            StudyInstanceUID,
            SeriesInstanceUID,
            viewportId,
            isBackupSave: false
        });
    });
}
function _askShouldAddMeasurements(uiViewportDialogService, customizationService, viewportId) {
    return new Promise(function(resolve, reject) {
        const message = customizationService.getCustomization('viewportNotification.trackNewSeriesMessage');
        const actions = [
            {
                type: 'secondary',
                text: 'Cancel',
                value: promptTrackNewSeries_RESPONSE.CANCEL
            },
            {
                type: 'primary',
                text: 'Create new report',
                value: promptTrackNewSeries_RESPONSE.CREATE_REPORT
            },
            {
                type: 'primary',
                text: 'Add to existing report',
                value: promptTrackNewSeries_RESPONSE.ADD_SERIES
            }
        ];
        const onSubmit = (result)=>{
            uiViewportDialogService.hide();
            resolve(result);
        };
        uiViewportDialogService.show({
            viewportId,
            type: 'info',
            message,
            actions,
            onSubmit,
            onOutsideClick: ()=>{
                uiViewportDialogService.hide();
                resolve(promptTrackNewSeries_RESPONSE.CANCEL);
            }
        });
    });
}
function promptTrackNewSeries_askSaveDiscardOrCancel(UIViewportDialogService, customizationService, viewportId) {
    return new Promise(function(resolve, reject) {
        const message = customizationService.getCustomization('viewportNotification.discardSeriesMessage');
        const actions = [
            {
                type: 'secondary',
                text: 'Cancel',
                value: promptTrackNewSeries_RESPONSE.CANCEL
            },
            {
                type: 'secondary',
                text: 'Save',
                value: promptTrackNewSeries_RESPONSE.CREATE_REPORT
            },
            {
                type: 'primary',
                text: 'Discard',
                value: promptTrackNewSeries_RESPONSE.SET_STUDY_AND_SERIES
            }
        ];
        const onSubmit = (result)=>{
            UIViewportDialogService.hide();
            resolve(result);
        };
        UIViewportDialogService.show({
            viewportId,
            type: 'warning',
            message,
            actions,
            onSubmit,
            onOutsideClick: ()=>{
                UIViewportDialogService.hide();
                resolve(promptTrackNewSeries_RESPONSE.CANCEL);
            }
        });
    });
}
/* export default */ var TrackedMeasurementsContext_promptTrackNewSeries = (promptTrackNewSeries);

;// CONCATENATED MODULE: ../../extensions/measurement-tracking/src/contexts/TrackedMeasurementsContext/promptTrackNewStudy.ts


const promptTrackNewStudy_RESPONSE = {
    NO_NEVER: -1,
    CANCEL: 0,
    CREATE_REPORT: 1,
    ADD_SERIES: 2,
    SET_STUDY_AND_SERIES: 3,
    NO_NOT_FOR_SERIES: 4
};
function promptTrackNewStudy({ servicesManager, extensionManager }, ctx, evt) {
    const { uiViewportDialogService, customizationService } = servicesManager.services; // When the state change happens after a promise, the state machine sends the retult in evt.data;
    // In case of direct transition to the state, the state machine sends the data in evt;
    const { viewportId, StudyInstanceUID, SeriesInstanceUID } = evt.data || evt;
    return new Promise(async function(resolve, reject) {
        const appConfig = extensionManager.appConfig;
        const standardMode = appConfig?.measurementTrackingMode === promptBeginTracking/* .measurementTrackingMode.STANDARD */.v.STANDARD;
        const simplifiedMode = appConfig?.measurementTrackingMode === promptBeginTracking/* .measurementTrackingMode.SIMPLIFIED */.v.SIMPLIFIED;
        let promptResult = standardMode ? await _askTrackMeasurements(uiViewportDialogService, customizationService, viewportId) : promptTrackNewStudy_RESPONSE.SET_STUDY_AND_SERIES;
        if (promptResult === promptTrackNewStudy_RESPONSE.SET_STUDY_AND_SERIES) {
            promptResult = ctx.isDirty && (standardMode || simplifiedMode) ? await promptTrackNewStudy_askSaveDiscardOrCancel(uiViewportDialogService, customizationService, viewportId) : promptTrackNewStudy_RESPONSE.SET_STUDY_AND_SERIES;
        }
        resolve({
            userResponse: promptResult,
            StudyInstanceUID,
            SeriesInstanceUID,
            viewportId,
            isBackupSave: false
        });
    });
}
function _askTrackMeasurements(UIViewportDialogService, customizationService, viewportId) {
    return new Promise(function(resolve, reject) {
        const message = customizationService.getCustomization('viewportNotification.trackNewStudyMessage');
        const actions = [
            {
                type: 'cancel',
                text: i18next["default"].t('MeasurementTable:No'),
                value: promptTrackNewStudy_RESPONSE.CANCEL
            },
            {
                type: 'secondary',
                text: i18next["default"].t('MeasurementTable:No, do not ask again'),
                value: promptTrackNewStudy_RESPONSE.NO_NOT_FOR_SERIES
            },
            {
                type: 'primary',
                text: i18next["default"].t('MeasurementTable:Yes'),
                value: promptTrackNewStudy_RESPONSE.SET_STUDY_AND_SERIES
            }
        ];
        const onSubmit = (result)=>{
            UIViewportDialogService.hide();
            resolve(result);
        };
        UIViewportDialogService.show({
            viewportId,
            type: 'info',
            message,
            actions,
            onSubmit,
            onOutsideClick: ()=>{
                UIViewportDialogService.hide();
                resolve(promptTrackNewStudy_RESPONSE.CANCEL);
            },
            onKeyPress: (event)=>{
                if (event.key === 'Enter') {
                    const action = actions.find((action)=>action.value === promptTrackNewStudy_RESPONSE.SET_STUDY_AND_SERIES);
                    onSubmit(action.value);
                }
            }
        });
    });
}
function promptTrackNewStudy_askSaveDiscardOrCancel(UIViewportDialogService, customizationService, viewportId) {
    return new Promise(function(resolve, reject) {
        const message = customizationService.getCustomization('viewportNotification.discardStudyMessage');
        const actions = [
            {
                type: 'cancel',
                text: 'Cancel',
                value: promptTrackNewStudy_RESPONSE.CANCEL
            },
            {
                type: 'secondary',
                text: 'No, discard previously tracked series & measurements',
                value: promptTrackNewStudy_RESPONSE.SET_STUDY_AND_SERIES
            },
            {
                type: 'primary',
                text: 'Yes',
                value: promptTrackNewStudy_RESPONSE.CREATE_REPORT
            }
        ];
        const onSubmit = (result)=>{
            UIViewportDialogService.hide();
            resolve(result);
        };
        UIViewportDialogService.show({
            viewportId,
            type: 'warning',
            message,
            actions,
            onSubmit,
            onOutsideClick: ()=>{
                UIViewportDialogService.hide();
                resolve(promptTrackNewStudy_RESPONSE.CANCEL);
            }
        });
    });
}
/* export default */ var TrackedMeasurementsContext_promptTrackNewStudy = (promptTrackNewStudy);

;// CONCATENATED MODULE: ../../extensions/measurement-tracking/src/customizations/measurementTrackingPrompts.tsx






/* export default */ var measurementTrackingPrompts = ({
    'measurement.promptBeginTracking': promptBeginTracking/* ["default"] */.A,
    'measurement.promptHydrateStructuredReport': TrackedMeasurementsContext_promptHydrateStructuredReport,
    'measurement.promptTrackNewSeries': TrackedMeasurementsContext_promptTrackNewSeries,
    'measurement.promptTrackNewStudy': TrackedMeasurementsContext_promptTrackNewStudy,
    'measurement.promptLabelAnnotation': default_src.promptLabelAnnotation,
    'measurement.promptSaveReport': default_src.promptSaveReport,
    'measurement.promptHasDirtyAnnotations': TrackedMeasurementsContext_promptHasDirtyAnnotations
});

;// CONCATENATED MODULE: ../../extensions/measurement-tracking/src/getCustomizationModule.ts

function getCustomizationModule() {
    return [
        {
            name: 'default',
            value: {
                ...measurementTrackingPrompts
            }
        }
    ];
}

;// CONCATENATED MODULE: ../../extensions/measurement-tracking/src/customizations/studyBrowserCustomization.ts

const onDoubleClickHandler = {
    callbacks: [
        ({ activeViewportId, servicesManager, isHangingProtocolLayout, appConfig })=>async (displaySetInstanceUID)=>{
                const { hangingProtocolService, viewportGridService, uiNotificationService } = servicesManager.services;
                let updatedViewports = [];
                const viewportId = activeViewportId;
                const haveDirtyMeasurementsInSimplifiedMode = checkHasDirtyAndSimplifiedMode({
                    servicesManager,
                    appConfig,
                    displaySetInstanceUID
                });
                try {
                    if (!haveDirtyMeasurementsInSimplifiedMode) {
                        updatedViewports = hangingProtocolService.getViewportsRequireUpdate(viewportId, displaySetInstanceUID, isHangingProtocolLayout);
                        viewportGridService.setDisplaySetsForViewports(updatedViewports);
                    }
                } catch (error) {
                    console.warn(error);
                    uiNotificationService.show({
                        title: 'Thumbnail Double Click',
                        message: 'The selected display sets could not be added to the viewport.',
                        type: 'error',
                        duration: 3000
                    });
                }
            }
    ]
};
const customOnDropHandlerCallback = async (props)=>{
    const handled = checkHasDirtyAndSimplifiedMode(props);
    return Promise.resolve({
        handled
    });
};
const checkHasDirtyAndSimplifiedMode = (props)=>{
    const { servicesManager, appConfig, displaySetInstanceUID } = props;
    const simplifiedMode = appConfig.measurementTrackingMode === promptBeginTracking/* .measurementTrackingMode.SIMPLIFIED */.v.SIMPLIFIED;
    const { measurementService, displaySetService } = servicesManager.services;
    const measurements = measurementService.getMeasurements();
    const haveDirtyMeasurements = measurements.some((m)=>m.isDirty) || measurements.length && measurementService.getIsMeasurementDeletedIndividually();
    const displaySet = displaySetService.getDisplaySetByUID(displaySetInstanceUID);
    const hasDirtyAndSimplifiedMode = displaySet.Modality === 'SR' && simplifiedMode && haveDirtyMeasurements;
    return hasDirtyAndSimplifiedMode;
};


;// CONCATENATED MODULE: ../../extensions/measurement-tracking/src/services/TrackedMeasurementsService/TrackedMeasurementsService.ts

const EVENTS = {
    TRACKED_SERIES_CHANGED: 'event::trackedmeasurements:trackedserieschanged',
    SERIES_ADDED: 'event::trackedmeasurements:seriesadded',
    SERIES_REMOVED: 'event::trackedmeasurements:seriesremoved',
    TRACKING_ENABLED: 'event::trackedmeasurements:trackingenabled',
    TRACKING_DISABLED: 'event::trackedmeasurements:trackingdisabled'
}; /**
 * Service class for accessing tracked measurements data.
 * This service provides a robust way to access tracked series information
 * from anywhere in the application, including outside of React components.
 */ 
class TrackedMeasurementsService extends src.PubSubService {
    static REGISTRATION = {
        name: 'trackedMeasurementsService',
        altName: 'TrackedMeasurementsService',
        create: ({ configuration = {} })=>{
            return new TrackedMeasurementsService();
        }
    };
    _trackedSeries = [];
    constructor(){
        super(EVENTS);
    }
    updateTrackedSeries(trackedSeries) {
        if (!trackedSeries) {
            trackedSeries = [];
        }
        const hasChanged = this._trackedSeries.length !== trackedSeries.length || this._trackedSeries.some((seriesUID, index)=>seriesUID !== trackedSeries[index]);
        if (hasChanged) {
            const oldSeries = [
                ...this._trackedSeries
            ];
            this._trackedSeries = [
                ...trackedSeries
            ];
            const wasEmpty = oldSeries.length === 0;
            const isEmpty = trackedSeries.length === 0;
            if (wasEmpty && !isEmpty) {
                this._broadcastEvent(EVENTS.TRACKING_ENABLED, {
                    trackedSeries: this.getTrackedSeries()
                });
            } else if (!wasEmpty && isEmpty) {
                this._broadcastEvent(EVENTS.TRACKING_DISABLED, {
                    trackedSeries: this.getTrackedSeries()
                });
            }
            this._broadcastEvent(EVENTS.TRACKED_SERIES_CHANGED, {
                trackedSeries: this.getTrackedSeries()
            });
        }
    }
    addTrackedSeries(seriesInstanceUID) {
        if (!seriesInstanceUID || this.isSeriesTracked(seriesInstanceUID)) {
            return;
        }
        const wasEmpty = this._trackedSeries.length === 0;
        this._trackedSeries = [
            ...this._trackedSeries,
            seriesInstanceUID
        ];
        this._broadcastEvent(EVENTS.SERIES_ADDED, {
            seriesInstanceUID,
            trackedSeries: this.getTrackedSeries()
        });
        if (wasEmpty) {
            this._broadcastEvent(EVENTS.TRACKING_ENABLED, {
                trackedSeries: this.getTrackedSeries()
            });
        }
        this._broadcastEvent(EVENTS.TRACKED_SERIES_CHANGED, {
            trackedSeries: this.getTrackedSeries()
        });
    }
    removeTrackedSeries(seriesInstanceUID) {
        if (!seriesInstanceUID || !this.isSeriesTracked(seriesInstanceUID)) {
            return;
        }
        this._trackedSeries = this._trackedSeries.filter((uid)=>uid !== seriesInstanceUID);
        this._broadcastEvent(EVENTS.SERIES_REMOVED, {
            seriesInstanceUID,
            trackedSeries: this.getTrackedSeries()
        });
        if (this._trackedSeries.length === 0) {
            this._broadcastEvent(EVENTS.TRACKING_DISABLED, {
                trackedSeries: this.getTrackedSeries()
            });
        }
        this._broadcastEvent(EVENTS.TRACKED_SERIES_CHANGED, {
            trackedSeries: this.getTrackedSeries()
        });
    }
    getTrackedSeries() {
        return [
            ...this._trackedSeries
        ];
    }
    isSeriesTracked(seriesInstanceUID) {
        return this._trackedSeries.includes(seriesInstanceUID);
    }
    reset() {
        const wasTracking = this._trackedSeries.length > 0;
        this._trackedSeries = [];
        if (wasTracking) {
            this._broadcastEvent(EVENTS.TRACKING_DISABLED, {
                trackedSeries: []
            });
            this._broadcastEvent(EVENTS.TRACKED_SERIES_CHANGED, {
                trackedSeries: []
            });
        }
        super.reset();
    }
    isTrackingEnabled() {
        return this._trackedSeries.length > 0;
    }
}
/* export default */ var TrackedMeasurementsService_TrackedMeasurementsService = ((/* unused pure expression or super */ null && (TrackedMeasurementsService)));

;// CONCATENATED MODULE: ../../extensions/measurement-tracking/src/services/TrackedMeasurementsService/index.ts


;// CONCATENATED MODULE: ../../extensions/measurement-tracking/src/services/index.ts


;// CONCATENATED MODULE: ../../extensions/measurement-tracking/src/types/AppTypes.ts


;// CONCATENATED MODULE: ../../extensions/measurement-tracking/src/types/index.ts


;// CONCATENATED MODULE: ../../extensions/measurement-tracking/src/log.ts
 /** The `ohif.extensionMeasurementTracking` logger of `@ohif/extension-measurement-tracking`. Call `getLogger(...)` for an area. */ 
const extensionMeasurementTrackingLog = src.ohifLog.getLogger('extensionMeasurementTracking');

;// CONCATENATED MODULE: ../../extensions/measurement-tracking/src/index.tsx







 // Import types to ensure they're included in the build

const measurementTrackingExtension = {
    id: id,
    getContextModule: getContextModule/* ["default"] */.A,
    getPanelModule: src_getPanelModule,
    getViewportModule: src_getViewportModule,
    /**
   * Service configuration
   */ preRegistration ({ servicesManager }) {
        servicesManager.registerService(TrackedMeasurementsService.REGISTRATION);
    },
    onModeEnter ({ servicesManager }) {
        const { customizationService, toolbarService, trackedMeasurementsService } = servicesManager.services;
        toolbarService.registerEventForToolbarUpdate(trackedMeasurementsService, [
            trackedMeasurementsService.EVENTS.TRACKED_SERIES_CHANGED,
            trackedMeasurementsService.EVENTS.SERIES_ADDED,
            trackedMeasurementsService.EVENTS.SERIES_REMOVED,
            trackedMeasurementsService.EVENTS.TRACKING_ENABLED,
            trackedMeasurementsService.EVENTS.TRACKING_DISABLED
        ]);
        customizationService.setCustomizations({
            'studyBrowser.thumbnailDoubleClickCallback': {
                $set: onDoubleClickHandler
            },
            customOnDropHandler: {
                $set: customOnDropHandlerCallback
            }
        });
    },
    getCustomizationModule: getCustomizationModule
};
/* export default */ var measurement_tracking_src = (measurementTrackingExtension);




},

}]);