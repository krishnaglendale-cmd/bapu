"use strict";
(globalThis["rspackChunk_ohif_app"] ||= []).push([[9886], {
36218(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ viewports_OHIFCornerstoneSEGViewport)
});

// EXTERNAL MODULE: ../../node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(31085);
// EXTERNAL MODULE: ../../node_modules/react/compiler-runtime.js
var compiler_runtime = __webpack_require__(54005);
// EXTERNAL MODULE: ../../node_modules/react/index.js
var react = __webpack_require__(14041);
// EXTERNAL MODULE: ../ui-next/src/index.ts + 433 modules
var src = __webpack_require__(38722);
;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-seg/src/utils/initSEGToolGroup.ts
function createSEGToolGroupAndAddTools({ commandsManager, toolGroupService, customizationService, toolGroupId }) {
    const tools = customizationService.getCustomization('cornerstone.overlayViewportTools');
    const updatedTools = commandsManager.run('initializeSegmentLabelTool', {
        tools
    });
    return toolGroupService.createToolGroupAndAddTools(toolGroupId, updatedTools);
}
/* export default */ var initSEGToolGroup = (createSEGToolGroupAndAddTools);

// EXTERNAL MODULE: ../../extensions/cornerstone/src/index.tsx + 225 modules
var cornerstone_src = __webpack_require__(18057);
;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-seg/src/utils/promptHydrateSEG.ts

function promptHydrateSEG({ servicesManager, segDisplaySet, viewportId, preHydrateCallbacks, hydrateCallback }) {
    return cornerstone_src.utils.promptHydrationDialog({
        servicesManager,
        viewportId,
        displaySet: segDisplaySet,
        preHydrateCallbacks,
        hydrateCallback,
        type: 'SEG'
    });
}
/* export default */ var utils_promptHydrateSEG = (promptHydrateSEG);

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/enums/index.js + 3 modules
var enums = __webpack_require__(36776);
// EXTERNAL MODULE: ../core/src/contextProviders/SystemProvider.tsx
var SystemProvider = __webpack_require__(33606);
;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-seg/src/viewports/OHIFCornerstoneSEGViewport.tsx









const SEG_TOOLGROUP_BASE_NAME = 'SEGToolGroup';
function OHIFCornerstoneSEGViewport(props) {
    const $ = (0,compiler_runtime.c)(51);
    const { servicesManager, commandsManager } = (0,SystemProvider/* .useSystem */.Jg)();
    const { children, displaySets, viewportOptions } = props;
    const viewportId = viewportOptions.viewportId;
    const { displaySetService, toolGroupService, segmentationService, customizationService } = servicesManager.services;
    let t0;
    if ($[0] !== customizationService) {
        t0 = customizationService.getCustomization("ui.loadingIndicatorTotalPercent");
        $[0] = customizationService;
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    const LoadingIndicatorTotalPercent = t0;
    const toolGroupId = `${SEG_TOOLGROUP_BASE_NAME}-${viewportId}`;
    if (displaySets.length > 1) {
        throw new Error("SEG viewport should only have a single display set");
    }
    const segDisplaySet = displaySets[0];
    const [viewportGrid, viewportGridService] = (0,src.useViewportGrid)();
    const { setPositionPresentation } = (0,cornerstone_src.usePositionPresentationStore)();
    const [segIsLoading, setSegIsLoading] = (0,react.useState)(!segDisplaySet.isLoaded);
    let t1;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = {
            percentComplete: null,
            totalSegments: null
        };
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    const [processingProgress, setProcessingProgress] = (0,react.useState)(t1);
    const { viewports, activeViewportId } = viewportGrid;
    const referencedDisplaySetInstanceUID = segDisplaySet.referencedDisplaySetInstanceUID;
    let skipRendering = false;
    if (!referencedDisplaySetInstanceUID) {
        const missingReferenceDisplaySetHandler = customizationService.getCustomization("missingReferenceDisplaySetHandler");
        if (typeof missingReferenceDisplaySetHandler === "function") {
            ({ handled: skipRendering } = missingReferenceDisplaySetHandler());
        } else {
            console.log("No customization 'missingReferenceDisplaySetHandler' registered. Skipping SEG rendering.");
            skipRendering = true;
        }
    }
    const referencedDisplaySet = referencedDisplaySetInstanceUID ? displaySetService.getDisplaySetByUID(referencedDisplaySetInstanceUID) : undefined;
    const getCornerstoneViewport = ()=>/*#__PURE__*/ (0,jsx_runtime.jsx)(cornerstone_src.OHIFCornerstoneViewport, {
            ...props,
            displaySets: [
                referencedDisplaySet,
                segDisplaySet
            ],
            viewportOptions: {
                viewportType: viewportOptions.viewportType,
                toolGroupId,
                orientation: viewportOptions.orientation,
                viewportId: viewportOptions.viewportId,
                presentationIds: viewportOptions.presentationIds
            },
            onElementEnabled: (evt)=>{
                props.onElementEnabled?.(evt);
            }
        });
    let t2;
    let t3;
    if ($[3] !== activeViewportId || $[4] !== commandsManager || $[5] !== segDisplaySet || $[6] !== segIsLoading || $[7] !== servicesManager || $[8] !== viewportId) {
        t2 = ()=>{
            if (segIsLoading) {
                return;
            }
            if (viewportId !== activeViewportId) {
                return;
            }
            utils_promptHydrateSEG({
                servicesManager,
                viewportId,
                segDisplaySet,
                hydrateCallback: async ()=>{
                    await commandsManager.runCommand("hydrateSecondaryDisplaySet", {
                        displaySet: segDisplaySet,
                        viewportId
                    });
                    return true;
                }
            });
        };
        t3 = [
            servicesManager,
            viewportId,
            segDisplaySet,
            segIsLoading,
            commandsManager,
            activeViewportId
        ];
        $[3] = activeViewportId;
        $[4] = commandsManager;
        $[5] = segDisplaySet;
        $[6] = segIsLoading;
        $[7] = servicesManager;
        $[8] = viewportId;
        $[9] = t2;
        $[10] = t3;
    } else {
        t2 = $[9];
        t3 = $[10];
    }
    (0,react.useEffect)(t2, t3);
    let t4;
    if ($[11] !== segDisplaySet || $[12] !== segmentationService || $[13] !== setPositionPresentation || $[14] !== viewportId || $[15] !== viewportOptions) {
        t4 = ()=>{
            segmentationService.clearSegmentationRepresentations(viewportId);
            const { unsubscribe } = segmentationService.subscribe(segmentationService.EVENTS.SEGMENTATION_LOADING_COMPLETE, (evt_0)=>{
                if (evt_0.segDisplaySet?.displaySetInstanceUID === segDisplaySet?.displaySetInstanceUID) {
                    setSegIsLoading(false);
                }
                if (segDisplaySet?.firstSegmentedSliceImageId && viewportOptions?.presentationIds) {
                    const { firstSegmentedSliceImageId } = segDisplaySet;
                    const { presentationIds } = viewportOptions;
                    setPositionPresentation(presentationIds.positionPresentationId, {
                        viewReference: {
                            referencedImageId: firstSegmentedSliceImageId
                        }
                    });
                }
            });
            return ()=>{
                unsubscribe();
            };
        };
        $[11] = segDisplaySet;
        $[12] = segmentationService;
        $[13] = setPositionPresentation;
        $[14] = viewportId;
        $[15] = viewportOptions;
        $[16] = t4;
    } else {
        t4 = $[16];
    }
    let t5;
    if ($[17] !== segDisplaySet) {
        t5 = [
            segDisplaySet
        ];
        $[17] = segDisplaySet;
        $[18] = t5;
    } else {
        t5 = $[18];
    }
    (0,react.useEffect)(t4, t5);
    let t6;
    if ($[19] !== segmentationService) {
        t6 = ()=>{
            const { unsubscribe: unsubscribe_0 } = segmentationService.subscribe(segmentationService.EVENTS.SEGMENT_LOADING_COMPLETE, (t7)=>{
                const { percentComplete, numSegments } = t7;
                setProcessingProgress({
                    percentComplete,
                    totalSegments: numSegments
                });
            });
            return ()=>{
                unsubscribe_0();
            };
        };
        $[19] = segmentationService;
        $[20] = t6;
    } else {
        t6 = $[20];
    }
    let t7;
    if ($[21] !== segDisplaySet) {
        t7 = [
            segDisplaySet
        ];
        $[21] = segDisplaySet;
        $[22] = t7;
    } else {
        t7 = $[22];
    }
    (0,react.useEffect)(t6, t7);
    let t8;
    if ($[23] !== activeViewportId || $[24] !== displaySetService || $[25] !== viewportGridService || $[26] !== viewports) {
        t8 = ()=>{
            const onDisplaySetsRemovedSubscription = displaySetService.subscribe(displaySetService.EVENTS.DISPLAY_SETS_REMOVED, (t9)=>{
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
                onDisplaySetsRemovedSubscription.unsubscribe();
            };
        };
        $[23] = activeViewportId;
        $[24] = displaySetService;
        $[25] = viewportGridService;
        $[26] = viewports;
        $[27] = t8;
    } else {
        t8 = $[27];
    }
    let t9;
    if ($[28] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = [];
        $[28] = t9;
    } else {
        t9 = $[28];
    }
    (0,react.useEffect)(t8, t9);
    let t10;
    if ($[29] !== commandsManager || $[30] !== customizationService || $[31] !== segDisplaySet || $[32] !== segmentationService || $[33] !== toolGroupId || $[34] !== toolGroupService || $[35] !== viewportId) {
        t10 = ()=>{
            const toolGroup = toolGroupService.getToolGroup(toolGroupId);
            if (toolGroup) {
                return;
            }
            commandsManager.runCommand("updateStoredSegmentationPresentation", {
                displaySet: segDisplaySet,
                type: enums.SegmentationRepresentations.Labelmap
            });
            segmentationService.clearSegmentationRepresentations(viewportId);
            initSEGToolGroup({
                commandsManager,
                toolGroupService,
                customizationService,
                toolGroupId
            });
            return ()=>{
                segmentationService.clearSegmentationRepresentations(viewportId);
                toolGroupService.destroyToolGroup(toolGroupId);
            };
        };
        $[29] = commandsManager;
        $[30] = customizationService;
        $[31] = segDisplaySet;
        $[32] = segmentationService;
        $[33] = toolGroupId;
        $[34] = toolGroupService;
        $[35] = viewportId;
        $[36] = t10;
    } else {
        t10 = $[36];
    }
    let t11;
    if ($[37] === Symbol.for("react.memo_cache_sentinel")) {
        t11 = [];
        $[37] = t11;
    } else {
        t11 = $[37];
    }
    (0,react.useEffect)(t10, t11);
    let childrenWithProps = null;
    if (skipRendering || !referencedDisplaySet) {
        return null;
    }
    if (children && children.length) {
        let t12;
        if ($[38] !== children || $[39] !== viewportId) {
            let t13;
            if ($[41] !== viewportId) {
                t13 = (child, index)=>child && /*#__PURE__*/ react.cloneElement(child, {
                        viewportId,
                        key: index
                    });
                $[41] = viewportId;
                $[42] = t13;
            } else {
                t13 = $[42];
            }
            t12 = children.map(t13);
            $[38] = children;
            $[39] = viewportId;
            $[40] = t12;
        } else {
            t12 = $[40];
        }
        childrenWithProps = t12;
    }
    const t12 = "relative flex h-full w-full flex-row overflow-hidden";
    let t13;
    if ($[43] !== LoadingIndicatorTotalPercent || $[44] !== processingProgress || $[45] !== segIsLoading) {
        t13 = segIsLoading && /*#__PURE__*/ (0,jsx_runtime.jsx)(LoadingIndicatorTotalPercent, {
            className: "h-full w-full",
            totalNumbers: processingProgress.totalSegments,
            percentComplete: processingProgress.percentComplete,
            loadingText: "Loading SEG..."
        });
        $[43] = LoadingIndicatorTotalPercent;
        $[44] = processingProgress;
        $[45] = segIsLoading;
        $[46] = t13;
    } else {
        t13 = $[46];
    }
    const t14 = getCornerstoneViewport();
    let t15;
    if ($[47] !== childrenWithProps || $[48] !== t13 || $[49] !== t14) {
        t15 = /*#__PURE__*/ (0,jsx_runtime.jsx)(jsx_runtime.Fragment, {
            children: /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                className: t12,
                children: [
                    t13,
                    t14,
                    childrenWithProps
                ]
            })
        });
        $[47] = childrenWithProps;
        $[48] = t13;
        $[49] = t14;
        $[50] = t15;
    } else {
        t15 = $[50];
    }
    return t15;
}
/* export default */ var viewports_OHIFCornerstoneSEGViewport = (OHIFCornerstoneSEGViewport);


},

}]);