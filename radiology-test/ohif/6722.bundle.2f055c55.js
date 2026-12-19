"use strict";
(globalThis["rspackChunk_ohif_app"] ||= []).push([[6722], {
64697(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ src_DicomMicroscopyViewport)
});

// EXTERNAL MODULE: ../../node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(31085);
// EXTERNAL MODULE: ../../node_modules/react/compiler-runtime.js
var compiler_runtime = __webpack_require__(54005);
// EXTERNAL MODULE: ../../node_modules/react/index.js
var react = __webpack_require__(14041);
// EXTERNAL MODULE: ../../extensions/default/src/index.ts + 165 modules
var src = __webpack_require__(8575);
;// CONCATENATED MODULE: ../../extensions/dicom-microscopy/src/DicomMicroscopyViewport.css
// extracted by css-extract-rspack-plugin

// EXTERNAL MODULE: ../../node_modules/classnames/index.js
var classnames = __webpack_require__(75754);
var classnames_default = /*#__PURE__*/__webpack_require__.n(classnames);
;// CONCATENATED MODULE: ../../extensions/dicom-microscopy/src/components/ViewportOverlay/listComponentGenerator.tsx
const listComponentGenerator = (props)=>{
    const { list, itemGenerator } = props;
    if (!list) {
        return;
    }
    return list.map((item)=>{
        if (!item) {
            return;
        }
        const generator = item.generator || itemGenerator;
        if (!generator) {
            throw new Error(`No generator for ${item}`);
        }
        return generator({
            ...props,
            item
        });
    });
};
/* export default */ var ViewportOverlay_listComponentGenerator = (listComponentGenerator);

;// CONCATENATED MODULE: ../../extensions/dicom-microscopy/src/components/ViewportOverlay/ViewportOverlay.css
// extracted by css-extract-rspack-plugin

// EXTERNAL MODULE: ../ui-next/src/index.ts + 433 modules
var ui_next_src = __webpack_require__(38722);
// EXTERNAL MODULE: ../../node_modules/moment/moment.js
var moment = __webpack_require__(99420);
var moment_default = /*#__PURE__*/__webpack_require__.n(moment);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/index.js
var esm = __webpack_require__(62721);
;// CONCATENATED MODULE: ../../extensions/dicom-microscopy/src/components/ViewportOverlay/utils.ts


 /**
 * Checks if value is valid.
 *
 * @param {number} value
 * @returns {boolean} is valid.
 */ 
function isValidNumber(value) {
    return typeof value === 'number' && !isNaN(value);
} /**
 * Formats number precision.
 *
 * @param {number} number
 * @param {number} precision
 * @returns {number} formatted number.
 */ 
function formatNumberPrecision(number, precision) {
    if (number !== null) {
        return parseFloat(number).toFixed(precision);
    }
} /**
 *    DICOM Time is stored as HHmmss.SSS, where:
 *      HH 24 hour time:
 *        m mm        0..59   Minutes
 *        s ss        0..59   Seconds
 *        S SS SSS    0..999  Fractional seconds
 *
 *        Goal: '24:12:12'
 *
 * @param {*} time
 * @param {string} strFormat
 * @returns {string} formatted name.
 */ 
function formatDICOMTime(time, strFormat = 'HH:mm:ss') {
    return moment_default()(time, 'HH:mm:ss').format(strFormat);
} /**
 * Gets compression type
 *
 * @param {number} imageId
 * @returns {string} compression type.
 */ 
function getCompression(imageId) {
    const generalImageModule = cornerstone.metaData.get('generalImageModule', imageId) || {};
    const { lossyImageCompression, lossyImageCompressionRatio, lossyImageCompressionMethod } = generalImageModule;
    if (lossyImageCompression === '01' && lossyImageCompressionRatio !== '') {
        const compressionMethod = lossyImageCompressionMethod || 'Lossy: ';
        const compressionRatio = formatNumberPrecision(lossyImageCompressionRatio, 2);
        return compressionMethod + compressionRatio + ' : 1';
    }
    return 'Lossless / Uncompressed';
}


// EXTERNAL MODULE: ../core/src/index.ts + 74 modules
var core_src = __webpack_require__(83047);
;// CONCATENATED MODULE: ../../extensions/dicom-microscopy/src/components/ViewportOverlay/index.tsx








const { formatPN } = core_src.utils; /**
 *
 * @param {*} config is a configuration object that defines four lists of elements,
 * one topLeft, topRight, bottomLeft, bottomRight contents.
 * @param {*} extensionManager is used to load the image data.
 * @returns
 */ 
const generateFromConfig = ({ config, overlayData, ...props })=>{
    const { topLeft = [], topRight = [], bottomLeft = [], bottomRight = [] } = overlayData ?? {};
    const topLeftClass = 'top-viewport left-viewport text-highlight';
    const topRightClass = 'top-viewport right-viewport-scrollbar text-highlight';
    const bottomRightClass = 'bottom-viewport right-viewport-scrollbar text-highlight';
    const bottomLeftClass = 'bottom-viewport left-viewport text-highlight';
    const overlay = 'absolute pointer-events-none microscopy-viewport-overlay';
    return /*#__PURE__*/ (0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
        children: [
            topLeft && topLeft.length > 0 && /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                "data-cy": 'viewport-overlay-top-left',
                className: classnames_default()(overlay, topLeftClass),
                children: ViewportOverlay_listComponentGenerator({
                    ...props,
                    list: topLeft,
                    itemGenerator: ViewportOverlay_itemGenerator
                })
            }),
            topRight && topRight.length > 0 && /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                "data-cy": 'viewport-overlay-top-right',
                className: classnames_default()(overlay, topRightClass),
                children: ViewportOverlay_listComponentGenerator({
                    ...props,
                    list: topRight,
                    itemGenerator: ViewportOverlay_itemGenerator
                })
            }),
            bottomRight && bottomRight.length > 0 && /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                "data-cy": 'viewport-overlay-bottom-right',
                className: classnames_default()(overlay, bottomRightClass),
                children: ViewportOverlay_listComponentGenerator({
                    ...props,
                    list: bottomRight,
                    itemGenerator: ViewportOverlay_itemGenerator
                })
            }),
            bottomLeft && bottomLeft.length > 0 && /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                "data-cy": 'viewport-overlay-bottom-left',
                className: classnames_default()(overlay, bottomLeftClass),
                children: ViewportOverlay_listComponentGenerator({
                    ...props,
                    list: bottomLeft,
                    itemGenerator: ViewportOverlay_itemGenerator
                })
            })
        ]
    });
};
const ViewportOverlay_itemGenerator = (props)=>{
    const { item } = props;
    const { title, value: valueFunc, contentF: contentFunc = valueFunc, condition, contents } = item;
    props.image = {
        ...props.image,
        ...props.metadata
    };
    props.formatDate = ui_next_src.formatDICOMDate;
    props.formatTime = formatDICOMTime;
    props.formatPN = formatPN;
    props.formatNumberPrecision = formatNumberPrecision;
    if (condition && !condition(props)) {
        return null;
    }
    if (!contents && !contentFunc) {
        return null;
    }
    const value = contentFunc && contentFunc(props);
    const contentsValue = contents && contents(props) || [
        {
            className: 'mr-1',
            value: title
        },
        {
            classname: 'mr-1 font-light',
            value
        }
    ];
    return /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
        className: "flex flex-row",
        children: contentsValue.map((content, idx)=>/*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
                className: content.className,
                children: content.value
            }, idx))
    }, item.id);
};
/* export default */ var ViewportOverlay = (generateFromConfig);

// EXTERNAL MODULE: ../../extensions/dicom-microscopy/src/utils/dicomWebClient.ts
var dicomWebClient = __webpack_require__(92271);
// EXTERNAL MODULE: ../../node_modules/dcmjs/index.mjs
var dcmjs = __webpack_require__(60593);
;// CONCATENATED MODULE: ../../extensions/dicom-microscopy/src/DicomMicroscopyViewport.tsx








 // This component is wrapped with React.memo and uses a custom areEqual comparison
// function to prevent unnecessary re-renders when props are semantically identical
// (e.g. `displaySets` reference changes, but the content is the same).
// Note: If this component starts depending on additional props,
// update `areEqual` accordingly.
const DicomMicroscopyViewport = /*#__PURE__*/ react.memo((t0)=>{
    const $ = (0,compiler_runtime.c)(51);
    const { activeViewportId, setViewportActive, displaySets, viewportId, dataSource, resizeRef } = t0;
    const { servicesManager, extensionManager } = (0,core_src.useSystem)();
    const [isLoaded, setIsLoaded] = (0,react.useState)(false);
    const [viewer, setViewer] = (0,react.useState)(null);
    const [managedViewer, setManagedViewer] = (0,react.useState)(null);
    const overlayElement = (0,react.useRef)(undefined);
    const container = (0,react.useRef)(undefined);
    const { microscopyService, customizationService } = servicesManager.services;
    let t1;
    if ($[0] !== customizationService) {
        t1 = customizationService.getCustomization("microscopyViewport.overlay");
        $[0] = customizationService;
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    const overlayData = t1;
    let t2;
    if ($[2] !== dataSource || $[3] !== extensionManager || $[4] !== microscopyService || $[5] !== servicesManager || $[6] !== viewportId) {
        t2 = async (container_0, displaySet)=>{
            const loadViewer = async (metadata)=>{
                const dicomMicroscopyModule = await microscopyService.importDicomMicroscopyViewer();
                const { viewer: DicomMicroscopyViewer, metadata: metadataUtils } = dicomMicroscopyModule;
                const microscopyViewer = DicomMicroscopyViewer.VolumeImageViewer;
                const client = (0,dicomWebClient/* ["default"] */.A)({
                    extensionManager,
                    servicesManager
                });
                const volumeImages = [];
                metadata.forEach((m)=>{
                    src.dicomWebUtils.fixMultiValueKeys(m);
                    const inst = (0,src.cleanDenaturalizedDataset)(dcmjs["default"].data.DicomMetaDictionary.denaturalizeDataset(m), {
                        StudyInstanceUID: m.StudyInstanceUID,
                        SeriesInstanceUID: m.SeriesInstanceUID,
                        dataSourceConfig: dataSource.getConfig()
                    });
                    if (!inst["00480105"]) {
                        inst["00480105"] = {
                            vr: "SQ",
                            Value: [
                                {
                                    "00480106": {
                                        vr: "SH",
                                        Value: [
                                            "1"
                                        ]
                                    }
                                }
                            ]
                        };
                    }
                    const image = new metadataUtils.VLWholeSlideMicroscopyImage({
                        metadata: inst
                    });
                    const imageFlavor = image.ImageType[2];
                    if (imageFlavor === "VOLUME" || imageFlavor === "THUMBNAIL") {
                        volumeImages.push(image);
                    }
                });
                const options = {
                    client,
                    metadata: volumeImages,
                    retrieveRendered: false,
                    controls: [
                        "overview",
                        "position"
                    ]
                };
                const viewer_0 = new microscopyViewer(options);
                if (overlayElement && overlayElement.current && viewer_0.addViewportOverlay) {
                    viewer_0.addViewportOverlay({
                        element: overlayElement.current,
                        coordinates: [
                            0,
                            0
                        ],
                        navigate: true,
                        className: "OpenLayersOverlay"
                    });
                }
                viewer_0.render({
                    container: container_0
                });
                const { StudyInstanceUID, SeriesInstanceUID } = displaySet;
                const managedViewer_0 = microscopyService.addViewer(viewer_0, viewportId, container_0, StudyInstanceUID, SeriesInstanceUID);
                managedViewer_0.addContextMenuCallback(_temp);
                setViewer(viewer_0);
                setManagedViewer(managedViewer_0);
            };
            microscopyService.clearAnnotations();
            let smDisplaySet = displaySet;
            if (displaySet.isOverlayDisplaySet) {
                smDisplaySet = displaySet.getSourceDisplaySet();
            }
            console.log("Loading viewer metadata", smDisplaySet);
            await loadViewer(smDisplaySet.others);
            if (displaySet.isOverlayDisplaySet && !displaySet.isLoaded && !displaySet.isLoading) {
                const referencedDisplaySet = displaySet.getSourceDisplaySet();
                displaySet.load(referencedDisplaySet);
            }
        };
        $[2] = dataSource;
        $[3] = extensionManager;
        $[4] = microscopyService;
        $[5] = servicesManager;
        $[6] = viewportId;
        $[7] = t2;
    } else {
        t2 = $[7];
    }
    const installOpenLayersRenderer = t2;
    let t3;
    if ($[8] !== displaySets[0] || $[9] !== installOpenLayersRenderer || $[10] !== microscopyService || $[11] !== viewer) {
        t3 = ()=>{
            if (!viewer) {
                const displaySet_0 = displaySets[0];
                installOpenLayersRenderer(container.current, displaySet_0).then(()=>{
                    setIsLoaded(true);
                });
            }
            return ()=>{
                if (viewer) {
                    microscopyService.removeViewer(viewer);
                }
            };
        };
        $[8] = displaySets[0];
        $[9] = installOpenLayersRenderer;
        $[10] = microscopyService;
        $[11] = viewer;
        $[12] = t3;
    } else {
        t3 = $[12];
    }
    let t4;
    if ($[13] !== viewer) {
        t4 = [
            viewer
        ];
        $[13] = viewer;
        $[14] = t4;
    } else {
        t4 = $[14];
    }
    (0,react.useEffect)(t3, t4);
    let t5;
    if ($[15] !== displaySets[0] || $[16] !== microscopyService) {
        t5 = ()=>{
            const displaySet_1 = displaySets[0];
            microscopyService.clearAnnotations();
            if (displaySet_1.isOverlayDisplaySet && !displaySet_1.isLoaded && !displaySet_1.isLoading) {
                const referencedDisplaySet_0 = displaySet_1.getSourceDisplaySet();
                displaySet_1.load(referencedDisplaySet_0);
            }
        };
        $[15] = displaySets[0];
        $[16] = microscopyService;
        $[17] = t5;
    } else {
        t5 = $[17];
    }
    let t6;
    if ($[18] !== displaySets || $[19] !== managedViewer || $[20] !== microscopyService) {
        t6 = [
            managedViewer,
            displaySets,
            microscopyService
        ];
        $[18] = displaySets;
        $[19] = managedViewer;
        $[20] = microscopyService;
        $[21] = t6;
    } else {
        t6 = $[21];
    }
    (0,react.useEffect)(t5, t6);
    let t7;
    if ($[22] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = {
            width: "100%",
            height: "100%"
        };
        $[22] = t7;
    } else {
        t7 = $[22];
    }
    const style = t7;
    const displaySet_2 = displaySets[0];
    const firstInstance = displaySet_2.firstInstance || displaySet_2.instance;
    let t8;
    if ($[23] !== customizationService) {
        t8 = customizationService.getCustomization("ui.loadingIndicatorProgress");
        $[23] = customizationService;
        $[24] = t8;
    } else {
        t8 = $[24];
    }
    const LoadingIndicatorProgress = t8;
    let t9;
    if ($[25] !== activeViewportId || $[26] !== setViewportActive || $[27] !== viewportId) {
        t9 = ()=>{
            if (viewportId !== activeViewportId) {
                setViewportActive(viewportId);
            }
        };
        $[25] = activeViewportId;
        $[26] = setViewportActive;
        $[27] = viewportId;
        $[28] = t9;
    } else {
        t9 = $[28];
    }
    let t10;
    let t11;
    if ($[29] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = {
            ...style,
            display: "none"
        };
        t11 = {
            ...style
        };
        $[29] = t10;
        $[30] = t11;
    } else {
        t10 = $[29];
        t11 = $[30];
    }
    let t12;
    if ($[31] === Symbol.for("react.memo_cache_sentinel")) {
        t12 = {
            position: "relative",
            height: "100%",
            width: "100%"
        };
        $[31] = t12;
    } else {
        t12 = $[31];
    }
    let t13;
    if ($[32] !== displaySet_2 || $[33] !== firstInstance || $[34] !== overlayData) {
        t13 = displaySet_2 && firstInstance.imageId && /*#__PURE__*/ (0,jsx_runtime.jsx)(ViewportOverlay, {
            overlayData: overlayData,
            displaySet: displaySet_2,
            instance: displaySet_2.instance,
            metadata: displaySet_2.metadata
        });
        $[32] = displaySet_2;
        $[33] = firstInstance;
        $[34] = overlayData;
        $[35] = t13;
    } else {
        t13 = $[35];
    }
    let t14;
    if ($[36] !== t13) {
        t14 = /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            style: t10,
            children: /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                style: t11,
                ref: overlayElement,
                children: /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                    style: t12,
                    children: t13
                })
            })
        });
        $[36] = t13;
        $[37] = t14;
    } else {
        t14 = $[37];
    }
    let t15;
    if ($[38] !== resizeRef) {
        t15 = (ref)=>{
            container.current = ref;
            resizeRef.current = ref;
        };
        $[38] = resizeRef;
        $[39] = t15;
    } else {
        t15 = $[39];
    }
    let t16;
    if ($[40] !== t15 || $[41] !== viewportId) {
        t16 = /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            style: style,
            "data-viewportid": viewportId,
            ref: t15
        });
        $[40] = t15;
        $[41] = viewportId;
        $[42] = t16;
    } else {
        t16 = $[42];
    }
    let t17;
    if ($[43] !== LoadingIndicatorProgress || $[44] !== isLoaded) {
        t17 = isLoaded ? null : /*#__PURE__*/ (0,jsx_runtime.jsx)(LoadingIndicatorProgress, {
            className: "h-full w-full bg-black"
        });
        $[43] = LoadingIndicatorProgress;
        $[44] = isLoaded;
        $[45] = t17;
    } else {
        t17 = $[45];
    }
    let t18;
    if ($[46] !== t14 || $[47] !== t16 || $[48] !== t17 || $[49] !== t9) {
        t18 = /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            className: "DicomMicroscopyViewer",
            style: style,
            onClick: t9,
            children: [
                t14,
                t16,
                t17
            ]
        });
        $[46] = t14;
        $[47] = t16;
        $[48] = t17;
        $[49] = t9;
        $[50] = t18;
    } else {
        t18 = $[50];
    }
    return t18;
}, areEqual); // Check if the props are the same
function areEqual(prevProps, nextProps) {
    if (prevProps.setViewportActive !== nextProps.setViewportActive) {
        return false;
    }
    if (prevProps.resizeRef !== nextProps.resizeRef) {
        return false;
    }
    if (prevProps.viewportId !== nextProps.viewportId) {
        return false;
    }
    if (prevProps.activeViewportId !== nextProps.activeViewportId) {
        return false;
    }
    if (prevProps.dataSource !== nextProps.dataSource) {
        return false;
    }
    const prevDisplaySets = prevProps.displaySets;
    const nextDisplaySets = nextProps.displaySets;
    if (prevDisplaySets.length !== nextDisplaySets.length) {
        return false;
    } // Check if the displaySets are the same
    for(let i = 0; i < prevDisplaySets.length; i++){
        const prevDisplaySet = prevDisplaySets[i];
        const foundDisplaySet = nextDisplaySets.find((nextDisplaySet)=>nextDisplaySet.displaySetInstanceUID === prevDisplaySet.displaySetInstanceUID);
        if (!foundDisplaySet) {
            return false;
        } // Check if the displaySet's images are the same
        if (foundDisplaySet.images?.length !== prevDisplaySet.images?.length) {
            return false;
        } // Check if the displaySet's imageIds are the same
        if (foundDisplaySet.images?.length) {
            for(let j = 0; j < foundDisplaySet.images.length; j++){
                if (foundDisplaySet.images[j].imageId !== prevDisplaySet.images[j].imageId) {
                    return false;
                }
            }
        }
    }
    return true;
}
DicomMicroscopyViewport.displayName = 'DicomMicroscopyViewport';
/* export default */ var src_DicomMicroscopyViewport = (DicomMicroscopyViewport);
function _temp(event) {}


},

}]);