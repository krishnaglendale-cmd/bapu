"use strict";
(globalThis["rspackChunk_ohif_app"] ||= []).push([[9948], {
37999(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ viewports_OHIFCornerstoneRTViewport)
});

// EXTERNAL MODULE: ../../node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(31085);
// EXTERNAL MODULE: ../../node_modules/react/compiler-runtime.js
var compiler_runtime = __webpack_require__(54005);
// EXTERNAL MODULE: ../../node_modules/react/index.js
var react = __webpack_require__(14041);
// EXTERNAL MODULE: ../ui-next/src/index.ts + 433 modules
var src = __webpack_require__(38722);
// EXTERNAL MODULE: ../../extensions/cornerstone/src/index.tsx + 225 modules
var cornerstone_src = __webpack_require__(18057);
;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-rt/src/utils/promptHydrateRT.ts

function promptHydrateRT({ servicesManager, rtDisplaySet, viewportId, preHydrateCallbacks, hydrateRTDisplaySet }) {
    return cornerstone_src.utils.promptHydrationDialog({
        servicesManager,
        viewportId,
        displaySet: rtDisplaySet,
        preHydrateCallbacks,
        hydrateCallback: hydrateRTDisplaySet,
        type: 'RTSTRUCT'
    });
}
/* export default */ var utils_promptHydrateRT = (promptHydrateRT);

;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-rt/src/utils/initRTToolGroup.ts
function createRTToolGroupAndAddTools(ToolGroupService, customizationService, toolGroupId) {
    const tools = customizationService.getCustomization('cornerstone.overlayViewportTools');
    return ToolGroupService.createToolGroupAndAddTools(toolGroupId, tools);
}
/* export default */ var initRTToolGroup = (createRTToolGroupAndAddTools);

// EXTERNAL MODULE: ../core/src/index.ts + 74 modules
var core_src = __webpack_require__(83047);
;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-rt/src/viewports/OHIFCornerstoneRTViewport.tsx








const RT_TOOLGROUP_BASE_NAME = 'RTToolGroup';
function OHIFCornerstoneRTViewport(props) {
    const $ = (0,compiler_runtime.c)(50);
    const { servicesManager, commandsManager } = (0,core_src.useSystem)();
    const { children, displaySets, viewportOptions } = props;
    const { displaySetService, toolGroupService, segmentationService, customizationService } = servicesManager.services;
    const viewportId = viewportOptions.viewportId;
    const toolGroupId = `${RT_TOOLGROUP_BASE_NAME}-${viewportId}`;
    if (displaySets.length > 1) {
        throw new Error("RT viewport should only have a single display set");
    }
    let t0;
    if ($[0] !== customizationService) {
        t0 = customizationService.getCustomization("ui.loadingIndicatorTotalPercent");
        $[0] = customizationService;
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    const LoadingIndicatorTotalPercent = t0;
    const rtDisplaySet = displaySets[0];
    const [t1, viewportGridService] = (0,src.useViewportGrid)();
    const { viewports, activeViewportId } = t1;
    const { setPositionPresentation } = (0,cornerstone_src.usePositionPresentationStore)();
    const [rtIsLoading, setRtIsLoading] = (0,react.useState)(!rtDisplaySet.isLoaded);
    let t2;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = {
            percentComplete: null,
            totalSegments: null
        };
        $[2] = t2;
    } else {
        t2 = $[2];
    }
    const [processingProgress, setProcessingProgress] = (0,react.useState)(t2);
    const referencedDisplaySetInstanceUID = rtDisplaySet.referencedDisplaySetInstanceUID;
    let skipRendering = false;
    if (!referencedDisplaySetInstanceUID) {
        const missingReferenceDisplaySetHandler = customizationService.getCustomization("missingReferenceDisplaySetHandler");
        if (typeof missingReferenceDisplaySetHandler === "function") {
            ({ handled: skipRendering } = missingReferenceDisplaySetHandler());
        } else {
            console.log("No customization 'missingReferenceDisplaySetHandler' registered. Skipping RT rendering.");
            skipRendering = true;
        }
    }
    const referencedDisplaySet = referencedDisplaySetInstanceUID ? displaySetService.getDisplaySetByUID(referencedDisplaySetInstanceUID) : undefined;
    let t3;
    let t4;
    if ($[3] !== activeViewportId || $[4] !== commandsManager || $[5] !== rtDisplaySet || $[6] !== rtIsLoading || $[7] !== servicesManager || $[8] !== viewportId) {
        t3 = ()=>{
            if (rtIsLoading) {
                return;
            }
            if (viewportId !== activeViewportId) {
                return;
            }
            utils_promptHydrateRT({
                servicesManager,
                viewportId,
                rtDisplaySet,
                hydrateRTDisplaySet: async ()=>commandsManager.runCommand("hydrateSecondaryDisplaySet", {
                        displaySet: rtDisplaySet,
                        viewportId
                    })
            });
        };
        t4 = [
            servicesManager,
            viewportId,
            rtDisplaySet,
            rtIsLoading,
            commandsManager,
            activeViewportId
        ];
        $[3] = activeViewportId;
        $[4] = commandsManager;
        $[5] = rtDisplaySet;
        $[6] = rtIsLoading;
        $[7] = servicesManager;
        $[8] = viewportId;
        $[9] = t3;
        $[10] = t4;
    } else {
        t3 = $[9];
        t4 = $[10];
    }
    (0,react.useEffect)(t3, t4);
    let t5;
    if ($[11] !== rtDisplaySet || $[12] !== segmentationService || $[13] !== setPositionPresentation || $[14] !== viewportOptions) {
        t5 = ()=>{
            const { unsubscribe } = segmentationService.subscribe(segmentationService.EVENTS.SEGMENTATION_LOADING_COMPLETE, (evt)=>{
                if (evt.rtDisplaySet?.displaySetInstanceUID === rtDisplaySet.displaySetInstanceUID) {
                    setRtIsLoading(false);
                }
                if (rtDisplaySet?.firstSegmentedSliceImageId && viewportOptions?.presentationIds) {
                    const { firstSegmentedSliceImageId } = rtDisplaySet;
                    const { presentationIds } = viewportOptions;
                    setPositionPresentation(presentationIds.positionPresentationId, {
                        viewportType: "stack",
                        viewReference: {
                            referencedImageId: firstSegmentedSliceImageId
                        },
                        viewPresentation: {}
                    });
                }
            });
            return ()=>{
                unsubscribe();
            };
        };
        $[11] = rtDisplaySet;
        $[12] = segmentationService;
        $[13] = setPositionPresentation;
        $[14] = viewportOptions;
        $[15] = t5;
    } else {
        t5 = $[15];
    }
    let t6;
    if ($[16] !== rtDisplaySet) {
        t6 = [
            rtDisplaySet
        ];
        $[16] = rtDisplaySet;
        $[17] = t6;
    } else {
        t6 = $[17];
    }
    (0,react.useEffect)(t5, t6);
    let t7;
    if ($[18] !== activeViewportId || $[19] !== displaySetService || $[20] !== segmentationService || $[21] !== viewportGridService || $[22] !== viewports) {
        t7 = ()=>{
            const segmentLoadingSubscription = segmentationService.subscribe(segmentationService.EVENTS.SEGMENT_LOADING_COMPLETE, (t8)=>{
                const { percentComplete, numSegments } = t8;
                setProcessingProgress({
                    percentComplete,
                    totalSegments: numSegments
                });
            });
            const displaySetsRemovedSubscription = displaySetService.subscribe(displaySetService.EVENTS.DISPLAY_SETS_REMOVED, (t9)=>{
                const { displaySetInstanceUIDs } = t9;
                const activeViewport = viewports.get(activeViewportId);
                if (displaySetInstanceUIDs.includes(activeViewport.displaySetInstanceUID)) {
                    viewportGridService.setDisplaySetsForViewport({
                        viewportId: activeViewportId,
                        displaySetInstanceUIDs: []
                    });
                }
            });
            return ()=>{
                segmentLoadingSubscription.unsubscribe();
                displaySetsRemovedSubscription.unsubscribe();
            };
        };
        $[18] = activeViewportId;
        $[19] = displaySetService;
        $[20] = segmentationService;
        $[21] = viewportGridService;
        $[22] = viewports;
        $[23] = t7;
    } else {
        t7 = $[23];
    }
    let t8;
    if ($[24] !== activeViewportId || $[25] !== displaySetService || $[26] !== rtDisplaySet || $[27] !== viewportGridService || $[28] !== viewports) {
        t8 = [
            rtDisplaySet,
            displaySetService,
            viewports,
            activeViewportId,
            viewportGridService
        ];
        $[24] = activeViewportId;
        $[25] = displaySetService;
        $[26] = rtDisplaySet;
        $[27] = viewportGridService;
        $[28] = viewports;
        $[29] = t8;
    } else {
        t8 = $[29];
    }
    (0,react.useEffect)(t7, t8);
    let t9;
    if ($[30] !== customizationService || $[31] !== segmentationService || $[32] !== toolGroupId || $[33] !== toolGroupService || $[34] !== viewportId) {
        t9 = ()=>{
            const toolGroup = toolGroupService.getToolGroup(toolGroupId);
            if (toolGroup) {
                return;
            }
            initRTToolGroup(toolGroupService, customizationService, toolGroupId);
            return ()=>{
                segmentationService.removeRepresentationsFromViewport(viewportId);
                toolGroupService.destroyToolGroup(toolGroupId);
            };
        };
        $[30] = customizationService;
        $[31] = segmentationService;
        $[32] = toolGroupId;
        $[33] = toolGroupService;
        $[34] = viewportId;
        $[35] = t9;
    } else {
        t9 = $[35];
    }
    let t10;
    if ($[36] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = [];
        $[36] = t10;
    } else {
        t10 = $[36];
    }
    (0,react.useEffect)(t9, t10);
    const getCornerstoneViewport = ()=>/*#__PURE__*/ (0,jsx_runtime.jsx)(cornerstone_src.OHIFCornerstoneViewport, {
            ...props,
            displaySets: [
                referencedDisplaySet,
                rtDisplaySet
            ],
            viewportOptions: {
                viewportType: viewportOptions.viewportType,
                toolGroupId,
                orientation: viewportOptions.orientation,
                viewportId: viewportOptions.viewportId,
                presentationIds: viewportOptions.presentationIds
            },
            onElementEnabled: (evt_0)=>{
                props.onElementEnabled?.(evt_0);
            }
        });
    let childrenWithProps = null;
    if (skipRendering || !referencedDisplaySet) {
        return null;
    }
    if (children && children.length) {
        let t11;
        if ($[37] !== children || $[38] !== viewportId) {
            let t12;
            if ($[40] !== viewportId) {
                t12 = (child, index)=>child && /*#__PURE__*/ react.cloneElement(child, {
                        viewportId,
                        key: index
                    });
                $[40] = viewportId;
                $[41] = t12;
            } else {
                t12 = $[41];
            }
            t11 = children.map(t12);
            $[37] = children;
            $[38] = viewportId;
            $[39] = t11;
        } else {
            t11 = $[39];
        }
        childrenWithProps = t11;
    }
    const t11 = "relative flex h-full w-full flex-row overflow-hidden";
    let t12;
    if ($[42] !== LoadingIndicatorTotalPercent || $[43] !== processingProgress || $[44] !== rtIsLoading) {
        t12 = rtIsLoading && /*#__PURE__*/ (0,jsx_runtime.jsx)(LoadingIndicatorTotalPercent, {
            className: "h-full w-full",
            totalNumbers: processingProgress.totalSegments,
            percentComplete: processingProgress.percentComplete,
            loadingText: "Loading RTSTRUCT..."
        });
        $[42] = LoadingIndicatorTotalPercent;
        $[43] = processingProgress;
        $[44] = rtIsLoading;
        $[45] = t12;
    } else {
        t12 = $[45];
    }
    const t13 = getCornerstoneViewport();
    let t14;
    if ($[46] !== childrenWithProps || $[47] !== t12 || $[48] !== t13) {
        t14 = /*#__PURE__*/ (0,jsx_runtime.jsx)(jsx_runtime.Fragment, {
            children: /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                className: t11,
                children: [
                    t12,
                    t13,
                    childrenWithProps
                ]
            })
        });
        $[46] = childrenWithProps;
        $[47] = t12;
        $[48] = t13;
        $[49] = t14;
    } else {
        t14 = $[49];
    }
    return t14;
}
/* export default */ var viewports_OHIFCornerstoneRTViewport = (OHIFCornerstoneRTViewport);


},

}]);