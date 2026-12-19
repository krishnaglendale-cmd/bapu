"use strict";
(globalThis["rspackChunk_ohif_app"] ||= []).push([[1862], {
21653(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
/* import */ var react_jsx_runtime__rspack_import_0 = __webpack_require__(31085);
/* import */ var react_compiler_runtime__rspack_import_1 = __webpack_require__(54005);
/* import */ var react__rspack_import_2 = __webpack_require__(14041);
/* import */ var _ohif_ui_next__rspack_import_3 = __webpack_require__(38722);
/* import */ var _ohif_extension_cornerstone__rspack_import_4 = __webpack_require__(18057);





function OHIFCornerstonePMAPViewport(props) {
    const $ = (0,react_compiler_runtime__rspack_import_1.c)(25);
    const { displaySets, children, viewportOptions, servicesManager } = props;
    const viewportId = viewportOptions.viewportId;
    const { displaySetService, segmentationService, uiNotificationService, customizationService } = servicesManager.services;
    if (displaySets.length !== 1) {
        throw new Error("PMAP viewport must have a single display set");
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
    const pmapDisplaySet = displaySets[0];
    const [viewportGrid, viewportGridService] = (0,_ohif_ui_next__rspack_import_3.useViewportGrid)();
    const { viewports, activeViewportId } = viewportGrid;
    const referencedDisplaySet = pmapDisplaySet.getReferenceDisplaySet();
    const [pmapIsLoading, setPmapIsLoading] = (0,react__rspack_import_2.useState)(!pmapDisplaySet.isLoaded);
    let t1;
    if ($[2] !== pmapDisplaySet.displaySetInstanceUID || $[3] !== segmentationService) {
        t1 = ()=>{
            const { unsubscribe } = segmentationService.subscribe(segmentationService.EVENTS.SEGMENTATION_LOADING_COMPLETE, (evt)=>{
                if (evt.pmapDisplaySet?.displaySetInstanceUID === pmapDisplaySet.displaySetInstanceUID) {
                    setPmapIsLoading(false);
                }
            });
            return ()=>{
                unsubscribe();
            };
        };
        $[2] = pmapDisplaySet.displaySetInstanceUID;
        $[3] = segmentationService;
        $[4] = t1;
    } else {
        t1 = $[4];
    }
    let t2;
    if ($[5] !== pmapDisplaySet) {
        t2 = [
            pmapDisplaySet
        ];
        $[5] = pmapDisplaySet;
        $[6] = t2;
    } else {
        t2 = $[6];
    }
    (0,react__rspack_import_2.useEffect)(t1, t2);
    const getCornerstoneViewport = ()=>{
        const pmapDisplaySetOptions = {
            options: {
                colormap: {
                    name: "rainbow_2",
                    opacity: [
                        {
                            value: 0,
                            opacity: 0
                        },
                        {
                            value: 0.25,
                            opacity: 0.25
                        },
                        {
                            value: 0.5,
                            opacity: 0.5
                        },
                        {
                            value: 0.75,
                            opacity: 0.75
                        },
                        {
                            value: 0.9,
                            opacity: 0.99
                        }
                    ]
                },
                voi: {
                    windowCenter: 50,
                    windowWidth: 100
                }
            }
        };
        uiNotificationService.show({
            title: "Parametric Map",
            type: "warning",
            message: "The values are multiplied by 100 in the viewport for better visibility"
        });
        return /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)(_ohif_extension_cornerstone__rspack_import_4.OHIFCornerstoneViewport, {
            ...props,
            displaySets: [
                referencedDisplaySet,
                pmapDisplaySet
            ],
            viewportOptions: {
                viewportType: "volume",
                orientation: viewportOptions.orientation,
                viewportId: viewportOptions.viewportId,
                presentationIds: viewportOptions.presentationIds
            },
            displaySetOptions: [
                {},
                pmapDisplaySetOptions
            ]
        });
    };
    let t3;
    let t4;
    if ($[7] !== activeViewportId || $[8] !== displaySetService || $[9] !== viewportGridService || $[10] !== viewports) {
        t3 = ()=>{
            const onDisplaySetsRemovedSubscription = displaySetService.subscribe(displaySetService.EVENTS.DISPLAY_SETS_REMOVED, (t5)=>{
                const { displaySetInstanceUIDs } = t5;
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
        t4 = [
            activeViewportId,
            displaySetService,
            viewportGridService,
            viewports
        ];
        $[7] = activeViewportId;
        $[8] = displaySetService;
        $[9] = viewportGridService;
        $[10] = viewports;
        $[11] = t3;
        $[12] = t4;
    } else {
        t3 = $[11];
        t4 = $[12];
    }
    (0,react__rspack_import_2.useEffect)(t3, t4);
    let childrenWithProps = null;
    if (children && children.length) {
        let t5;
        if ($[13] !== children || $[14] !== viewportId) {
            let t6;
            if ($[16] !== viewportId) {
                t6 = (child, index)=>child && /*#__PURE__*/ react__rspack_import_2.cloneElement(child, {
                        viewportId,
                        key: index
                    });
                $[16] = viewportId;
                $[17] = t6;
            } else {
                t6 = $[17];
            }
            t5 = children.map(t6);
            $[13] = children;
            $[14] = viewportId;
            $[15] = t5;
        } else {
            t5 = $[15];
        }
        childrenWithProps = t5;
    }
    const t5 = "relative flex h-full w-full flex-row overflow-hidden";
    let t6;
    if ($[18] !== LoadingIndicatorTotalPercent || $[19] !== pmapIsLoading) {
        t6 = pmapIsLoading && /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)(LoadingIndicatorTotalPercent, {
            className: "h-full w-full",
            totalNumbers: null,
            percentComplete: null,
            loadingText: "Loading Parametric Map..."
        });
        $[18] = LoadingIndicatorTotalPercent;
        $[19] = pmapIsLoading;
        $[20] = t6;
    } else {
        t6 = $[20];
    }
    const t7 = getCornerstoneViewport();
    let t8;
    if ($[21] !== childrenWithProps || $[22] !== t6 || $[23] !== t7) {
        t8 = /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)(react_jsx_runtime__rspack_import_0.Fragment, {
            children: /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                className: t5,
                children: [
                    t6,
                    t7,
                    childrenWithProps
                ]
            })
        });
        $[21] = childrenWithProps;
        $[22] = t6;
        $[23] = t7;
        $[24] = t8;
    } else {
        t8 = $[24];
    }
    return t8;
}
/* export default */ __webpack_exports__["default"] = (OHIFCornerstonePMAPViewport);


},

}]);