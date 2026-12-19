"use strict";
(globalThis["rspackChunk_ohif_app"] ||= []).push([[3771], {
96390(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ components_OHIFCornerstoneSRViewport)
});

// EXTERNAL MODULE: ../../node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(31085);
// EXTERNAL MODULE: ../../node_modules/react/compiler-runtime.js
var compiler_runtime = __webpack_require__(54005);
// EXTERNAL MODULE: ../../node_modules/react/index.js
var react = __webpack_require__(14041);
// EXTERNAL MODULE: ../../extensions/cornerstone-dicom-sr/src/tools/modules/dicomSRModule.js
var dicomSRModule = __webpack_require__(10931);
// EXTERNAL MODULE: ../../extensions/cornerstone-dicom-sr/src/utils/createReferencedImageDisplaySet.ts
var createReferencedImageDisplaySet = __webpack_require__(97226);
// EXTERNAL MODULE: ../../extensions/cornerstone/src/index.tsx + 225 modules
var src = __webpack_require__(18057);
// EXTERNAL MODULE: ../ui-next/src/index.ts + 433 modules
var ui_next_src = __webpack_require__(38722);
// EXTERNAL MODULE: ../core/src/contextProviders/SystemProvider.tsx
var SystemProvider = __webpack_require__(33606);
;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-sr/src/components/OHIFCornerstoneSRMeasurementViewport.tsx








const SR_TOOLGROUP_BASE_NAME = 'SRToolGroup';
function OHIFCornerstoneSRMeasurementViewport(props) {
    const $ = (0,compiler_runtime.c)(43);
    const { servicesManager } = (0,SystemProvider/* .useSystem */.Jg)();
    const { children, dataSource, displaySets, viewportOptions } = props;
    const { displaySetService } = servicesManager.services;
    const viewportId = viewportOptions.viewportId;
    if (displaySets.length > 1) {
        throw new Error("SR viewport should only have a single display set");
    }
    const srDisplaySet = displaySets[0];
    const { setPositionPresentation } = (0,src.usePositionPresentationStore)();
    const [viewportGrid, viewportGridService] = (0,ui_next_src.useViewportGrid)();
    const [measurementSelected, setMeasurementSelected] = (0,react.useState)(0);
    const [activeImageDisplaySetData, setActiveImageDisplaySetData] = (0,react.useState)(null);
    const [referencedDisplaySetMetadata, setReferencedDisplaySetMetadata] = (0,react.useState)(null);
    const [element, setElement] = (0,react.useState)(null);
    const { viewports, activeViewportId } = viewportGrid;
    let t0;
    if ($[0] !== element || $[1] !== srDisplaySet) {
        t0 = (measurementSelected_0)=>{
            const { measurements } = srDisplaySet;
            (0,dicomSRModule/* .setTrackingUniqueIdentifiersForElement */.m1)(element, measurements.map(_temp), measurementSelected_0);
        };
        $[0] = element;
        $[1] = srDisplaySet;
        $[2] = t0;
    } else {
        t0 = $[2];
    }
    const setTrackingIdentifiers = t0;
    let t1;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = (evt)=>{
            setElement(evt.detail.element);
        };
        $[3] = t1;
    } else {
        t1 = $[3];
    }
    const onElementEnabled = t1;
    let t2;
    if ($[4] !== displaySetService || $[5] !== setPositionPresentation || $[6] !== srDisplaySet || $[7] !== viewportOptions) {
        t2 = (newMeasurementSelected)=>{
            const { StudyInstanceUID, displaySetInstanceUID } = srDisplaySet;
            if (!StudyInstanceUID || !displaySetInstanceUID) {
                return;
            }
            _getViewportReferencedDisplaySetData(srDisplaySet, newMeasurementSelected, displaySetService).then((t3)=>{
                const { referencedDisplaySet, referencedDisplaySetMetadata: referencedDisplaySetMetadata_0 } = t3;
                if (!referencedDisplaySet || !referencedDisplaySetMetadata_0) {
                    return;
                }
                setMeasurementSelected(newMeasurementSelected);
                setActiveImageDisplaySetData(referencedDisplaySet);
                setReferencedDisplaySetMetadata(referencedDisplaySetMetadata_0);
                const { presentationIds } = viewportOptions;
                const measurement_0 = srDisplaySet.measurements[newMeasurementSelected];
                setPositionPresentation(presentationIds.positionPresentationId, {
                    viewReference: measurement_0.viewReference || {
                        referencedImageId: measurement_0.imageId
                    }
                });
            });
        };
        $[4] = displaySetService;
        $[5] = setPositionPresentation;
        $[6] = srDisplaySet;
        $[7] = viewportOptions;
        $[8] = t2;
    } else {
        t2 = $[8];
    }
    const updateViewport = t2;
    let t3;
    if ($[9] !== activeImageDisplaySetData || $[10] !== measurementSelected || $[11] !== props || $[12] !== srDisplaySet || $[13] !== viewportOptions) {
        t3 = ()=>{
            if (!activeImageDisplaySetData) {
                return null;
            }
            const { measurements: measurements_0 } = srDisplaySet;
            const measurement_1 = measurements_0?.[measurementSelected];
            if (!measurement_1) {
                return null;
            }
            return /*#__PURE__*/ (0,jsx_runtime.jsx)(src.OHIFCornerstoneViewport, {
                ...props,
                displaySets: [
                    activeImageDisplaySetData
                ],
                viewportOptions: {
                    ...viewportOptions,
                    toolGroupId: `${SR_TOOLGROUP_BASE_NAME}`,
                    viewportType: "stack",
                    positionIds: null
                },
                onElementEnabled: (evt_0)=>{
                    props.onElementEnabled?.(evt_0);
                    onElementEnabled(evt_0);
                },
                isJumpToMeasurementDisabled: true
            });
        };
        $[9] = activeImageDisplaySetData;
        $[10] = measurementSelected;
        $[11] = props;
        $[12] = srDisplaySet;
        $[13] = viewportOptions;
        $[14] = t3;
    } else {
        t3 = $[14];
    }
    const getCornerstoneViewport = t3;
    let t4;
    if ($[15] !== activeViewportId || $[16] !== displaySetService || $[17] !== viewportGridService || $[18] !== viewports) {
        t4 = ()=>{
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
        $[15] = activeViewportId;
        $[16] = displaySetService;
        $[17] = viewportGridService;
        $[18] = viewports;
        $[19] = t4;
    } else {
        t4 = $[19];
    }
    let t5;
    if ($[20] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = [];
        $[20] = t5;
    } else {
        t5 = $[20];
    }
    (0,react.useEffect)(t4, t5);
    let t6;
    if ($[21] !== measurementSelected || $[22] !== srDisplaySet || $[23] !== updateViewport) {
        t6 = ()=>{
            const loadSR = async ()=>{
                if (!srDisplaySet.isLoaded) {
                    await srDisplaySet.load();
                }
                updateViewport(measurementSelected);
            };
            loadSR();
        };
        $[21] = measurementSelected;
        $[22] = srDisplaySet;
        $[23] = updateViewport;
        $[24] = t6;
    } else {
        t6 = $[24];
    }
    let t7;
    if ($[25] !== srDisplaySet) {
        t7 = [
            srDisplaySet
        ];
        $[25] = srDisplaySet;
        $[26] = t7;
    } else {
        t7 = $[26];
    }
    (0,react.useEffect)(t6, t7);
    let t8;
    let t9;
    if ($[27] !== element || $[28] !== measurementSelected || $[29] !== setTrackingIdentifiers || $[30] !== srDisplaySet) {
        t8 = ()=>{
            const updateSR = async ()=>{
                if (!srDisplaySet.isLoaded) {
                    await srDisplaySet.load();
                }
                if (!element || !srDisplaySet.isLoaded) {
                    return;
                }
                setTrackingIdentifiers(measurementSelected);
            };
            updateSR();
        };
        t9 = [
            measurementSelected,
            element,
            setTrackingIdentifiers,
            srDisplaySet
        ];
        $[27] = element;
        $[28] = measurementSelected;
        $[29] = setTrackingIdentifiers;
        $[30] = srDisplaySet;
        $[31] = t8;
        $[32] = t9;
    } else {
        t8 = $[31];
        t9 = $[32];
    }
    (0,react.useEffect)(t8, t9);
    let childrenWithProps = null;
    if (!activeImageDisplaySetData || !referencedDisplaySetMetadata) {
        return null;
    }
    if (children && children.length) {
        let t10;
        if ($[33] !== children || $[34] !== viewportId) {
            let t11;
            if ($[36] !== viewportId) {
                t11 = (child, index)=>child && /*#__PURE__*/ react.cloneElement(child, {
                        viewportId,
                        key: index
                    });
                $[36] = viewportId;
                $[37] = t11;
            } else {
                t11 = $[37];
            }
            t10 = children.map(t11);
            $[33] = children;
            $[34] = viewportId;
            $[35] = t10;
        } else {
            t10 = $[35];
        }
        childrenWithProps = t10;
    }
    let t10;
    if ($[38] !== getCornerstoneViewport) {
        t10 = getCornerstoneViewport();
        $[38] = getCornerstoneViewport;
        $[39] = t10;
    } else {
        t10 = $[39];
    }
    let t11;
    if ($[40] !== childrenWithProps || $[41] !== t10) {
        t11 = /*#__PURE__*/ (0,jsx_runtime.jsx)(jsx_runtime.Fragment, {
            children: /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                className: "relative flex h-full w-full flex-row overflow-hidden",
                children: [
                    t10,
                    childrenWithProps
                ]
            })
        });
        $[40] = childrenWithProps;
        $[41] = t10;
        $[42] = t11;
    } else {
        t11 = $[42];
    }
    return t11;
}
function _temp(measurement) {
    return measurement.TrackingUniqueIdentifier;
}
async function _getViewportReferencedDisplaySetData(displaySet, measurementSelected, displaySetService) {
    const { measurements } = displaySet;
    const measurement = measurements[measurementSelected];
    const { displaySetInstanceUID } = measurement;
    if (!displaySet.keyImageDisplaySet) {
        // so that it can be re-displayed and shown inside the SR viewport.
        // This is only for ease of redisplay - the display set is stored in the
        // usual manner in the display set service.
        displaySet.keyImageDisplaySet = (0,createReferencedImageDisplaySet/* ["default"] */.A)(displaySetService, displaySet);
    }
    if (!displaySetInstanceUID) {
        return {
            referencedDisplaySetMetadata: null,
            referencedDisplaySet: null
        };
    }
    const referencedDisplaySet = displaySetService.getDisplaySetByUID(displaySetInstanceUID);
    if (!referencedDisplaySet?.images) {
        return {
            referencedDisplaySetMetadata: null,
            referencedDisplaySet: null
        };
    }
    const image0 = referencedDisplaySet.images[0];
    const referencedDisplaySetMetadata = {
        PatientID: image0.PatientID,
        PatientName: image0.PatientName,
        PatientSex: image0.PatientSex,
        PatientAge: image0.PatientAge,
        SliceThickness: image0.SliceThickness,
        StudyDate: image0.StudyDate,
        SeriesDescription: image0.SeriesDescription,
        SeriesInstanceUID: image0.SeriesInstanceUID,
        SeriesNumber: image0.SeriesNumber,
        ManufacturerModelName: image0.ManufacturerModelName,
        SpacingBetweenSlices: image0.SpacingBetweenSlices
    };
    return {
        referencedDisplaySetMetadata,
        referencedDisplaySet
    };
}
/* export default */ var components_OHIFCornerstoneSRMeasurementViewport = (OHIFCornerstoneSRMeasurementViewport);

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/utils/dist/esm/index.js
var esm = __webpack_require__(20325);
// EXTERNAL MODULE: ../../extensions/cornerstone-dicom-sr/src/enums.ts
var enums = __webpack_require__(5900);
// EXTERNAL MODULE: ../core/src/index.ts + 74 modules
var core_src = __webpack_require__(83047);
;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-sr/src/utils/formatContentItem.ts

 /**
 * Formatters used to format each of the content items (SR "nodes") which can be
 * text, code, UID ref, number, person name, date, time and date time. Each
 * formatter must be a function with the following signature:
 *
 *    [VALUE_TYPE]: (contentItem) => string
 *
 */ 
const contentItemFormatters = {
    TEXT: (contentItem)=>contentItem.TextValue,
    CODE: (contentItem)=>(0,esm.asArrayFirst)(contentItem.ConceptCodeSequence)?.CodeMeaning,
    UIDREF: (contentItem)=>contentItem.UID,
    NUM: (contentItem)=>{
        const measuredValue = (0,esm.asArrayFirst)(contentItem.MeasuredValueSequence);
        if (!measuredValue) {
            return;
        }
        const { NumericValue, MeasurementUnitsCodeSequence } = measuredValue;
        const { CodeValue } = MeasurementUnitsCodeSequence;
        return `${NumericValue} ${CodeValue}`;
    },
    PNAME: (contentItem)=>{
        const personName = (0,esm.asArray)(contentItem.PersonName ?? [])[0];
        return personName ? core_src.utils.formatPN(personName) : undefined;
    },
    DATE: (contentItem)=>{
        const { Date } = contentItem;
        return Date ? core_src.utils.formatDate(Date) : undefined;
    },
    TIME: (contentItem)=>{
        const { Time } = contentItem;
        return Time ? core_src.utils.formatTime(Time) : undefined;
    },
    DATETIME: (contentItem)=>{
        const { DateTime } = contentItem;
        if (typeof DateTime !== 'string') {
            return;
        } // 14 characters because it should be something like 20180614113714
        if (DateTime.length < 14) {
            return DateTime;
        }
        const dicomDate = DateTime.substring(0, 8);
        const dicomTime = DateTime.substring(8, 14);
        const formattedDate = core_src.utils.formatDate(dicomDate);
        const formattedTime = core_src.utils.formatTime(dicomTime);
        return `${formattedDate} ${formattedTime}`;
    }
};
function formatContentItemValue(contentItem) {
    const { ValueType } = contentItem;
    const fnFormat = contentItemFormatters[ValueType];
    return fnFormat ? fnFormat(contentItem) : `[${ValueType} is not supported]`;
}


;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-sr/src/components/OHIFCornerstoneSRContentItem.tsx





const EMPTY_TAG_VALUE = '[empty]';
function OHIFCornerstoneSRContentItem(props) {
    const $ = (0,compiler_runtime.c)(24);
    const { contentItem, nodeIndexesTree, continuityOfContent } = props;
    const { ConceptNameCodeSequence } = contentItem;
    let t0;
    if ($[0] !== ConceptNameCodeSequence) {
        t0 = ConceptNameCodeSequence ?? {};
        $[0] = ConceptNameCodeSequence;
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    const { CodeValue, CodeMeaning } = t0;
    const isChildFirstNode = nodeIndexesTree[nodeIndexesTree.length - 1] === 0;
    let formattedValue;
    let isContinuous;
    let isFinding;
    let t1;
    if ($[2] !== CodeValue || $[3] !== contentItem || $[4] !== continuityOfContent || $[5] !== isChildFirstNode) {
        formattedValue = formatContentItemValue(contentItem) ?? EMPTY_TAG_VALUE;
        const startWithAlphaNumCharRegEx = /^[a-zA-Z0-9]/;
        isContinuous = continuityOfContent === "CONTINUOUS";
        isFinding = CodeValue === enums/* .CodeNameCodeSequenceValues.Finding */.n7.Finding;
        t1 = isContinuous && !isChildFirstNode && startWithAlphaNumCharRegEx.test(formattedValue?.[0]);
        $[2] = CodeValue;
        $[3] = contentItem;
        $[4] = continuityOfContent;
        $[5] = isChildFirstNode;
        $[6] = formattedValue;
        $[7] = isContinuous;
        $[8] = isFinding;
        $[9] = t1;
    } else {
        formattedValue = $[6];
        isContinuous = $[7];
        isFinding = $[8];
        t1 = $[9];
    }
    const addExtraSpace = t1;
    let className = "whitespace-pre-line";
    if (CodeValue === enums/* .CodeNameCodeSequenceValues.Finding */.n7.Finding) {
        className = "whitespace-pre-wrap";
    }
    if (isContinuous) {
        const t2 = addExtraSpace ? " " : "";
        let t3;
        if ($[10] !== CodeMeaning || $[11] !== className || $[12] !== formattedValue || $[13] !== t2) {
            t3 = /*#__PURE__*/ (0,jsx_runtime.jsx)(jsx_runtime.Fragment, {
                children: /*#__PURE__*/ (0,jsx_runtime.jsxs)("span", {
                    className: className,
                    title: CodeMeaning,
                    children: [
                        t2,
                        formattedValue
                    ]
                })
            });
            $[10] = CodeMeaning;
            $[11] = className;
            $[12] = formattedValue;
            $[13] = t2;
            $[14] = t3;
        } else {
            t3 = $[14];
        }
        return t3;
    }
    let t2;
    if ($[15] !== CodeMeaning) {
        t2 = CodeMeaning && /*#__PURE__*/ (0,jsx_runtime.jsxs)("span", {
            className: "font-bold",
            children: [
                CodeMeaning,
                ": "
            ]
        });
        $[15] = CodeMeaning;
        $[16] = t2;
    } else {
        t2 = $[16];
    }
    let t3;
    if ($[17] !== className || $[18] !== formattedValue || $[19] !== isFinding) {
        t3 = isFinding ? /*#__PURE__*/ (0,jsx_runtime.jsx)("pre", {
            children: formattedValue
        }) : /*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
            className: className,
            children: formattedValue
        });
        $[17] = className;
        $[18] = formattedValue;
        $[19] = isFinding;
        $[20] = t3;
    } else {
        t3 = $[20];
    }
    let t4;
    if ($[21] !== t2 || $[22] !== t3) {
        t4 = /*#__PURE__*/ (0,jsx_runtime.jsx)(jsx_runtime.Fragment, {
            children: /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                className: "mb-2",
                children: [
                    t2,
                    t3
                ]
            })
        });
        $[21] = t2;
        $[22] = t3;
        $[23] = t4;
    } else {
        t4 = $[23];
    }
    return t4;
}


;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-sr/src/components/OHIFCornerstoneSRContainer.tsx




 /**
 * Builds the rendered children of a container's content sequence. Container
 * children are numbered 1, 2, 3... in order; everything else renders as a
 * content item. Lives at module scope so the running counter is not a variable
 * captured by a lambda, which the compiler cannot lower.
 */ 
function renderContentItems(container, nodeIndexesTree, containerNumberedTree) {
    const { ContinuityOfContent } = container;
    const contentSequence = container.ContentSequence;
    if (!contentSequence) {
        return undefined;
    }
    let childContainerIndex = 1;
    return (0,esm.asArray)(contentSequence).map((contentItem, i)=>{
        const { ValueType } = contentItem;
        const childNodeLevel = [
            ...nodeIndexesTree,
            i
        ];
        const key = childNodeLevel.join('.');
        if (ValueType === 'CONTAINER') {
            return /*#__PURE__*/ (0,jsx_runtime.jsx)(OHIFCornerstoneSRContainer, {
                container: contentItem,
                nodeIndexesTree: childNodeLevel,
                containerNumberedTree: [
                    ...containerNumberedTree,
                    childContainerIndex++
                ]
            }, key);
        }
        return /*#__PURE__*/ (0,jsx_runtime.jsx)(OHIFCornerstoneSRContentItem, {
            contentItem: contentItem,
            nodeIndexesTree: childNodeLevel,
            continuityOfContent: ContinuityOfContent
        }, key);
    });
}
function OHIFCornerstoneSRContainer(props) {
    const $ = (0,compiler_runtime.c)(20);
    const { container, nodeIndexesTree: t0, containerNumberedTree: t1 } = props;
    let t2;
    if ($[0] !== t0) {
        t2 = t0 === undefined ? [
            0
        ] : t0;
        $[0] = t0;
        $[1] = t2;
    } else {
        t2 = $[1];
    }
    const nodeIndexesTree = t2;
    let t3;
    if ($[2] !== t1) {
        t3 = t1 === undefined ? [
            1
        ] : t1;
        $[2] = t1;
        $[3] = t3;
    } else {
        t3 = $[3];
    }
    const containerNumberedTree = t3;
    const { ConceptNameCodeSequence } = container;
    let t4;
    if ($[4] !== ConceptNameCodeSequence) {
        t4 = ConceptNameCodeSequence ?? {};
        $[4] = ConceptNameCodeSequence;
        $[5] = t4;
    } else {
        t4 = $[5];
    }
    const { CodeMeaning } = t4;
    let t5;
    if ($[6] !== container || $[7] !== containerNumberedTree || $[8] !== nodeIndexesTree) {
        t5 = renderContentItems(container, nodeIndexesTree, containerNumberedTree);
        $[6] = container;
        $[7] = containerNumberedTree;
        $[8] = nodeIndexesTree;
        $[9] = t5;
    } else {
        t5 = $[9];
    }
    const contentItems = t5;
    let t6;
    if ($[10] !== containerNumberedTree) {
        t6 = containerNumberedTree.join(".");
        $[10] = containerNumberedTree;
        $[11] = t6;
    } else {
        t6 = $[11];
    }
    let t7;
    if ($[12] !== CodeMeaning || $[13] !== t6) {
        t7 = /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            className: "font-bold",
            children: [
                t6,
                ".\xa0",
                CodeMeaning
            ]
        });
        $[12] = CodeMeaning;
        $[13] = t6;
        $[14] = t7;
    } else {
        t7 = $[14];
    }
    let t8;
    if ($[15] !== contentItems) {
        t8 = /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            className: "ml-4 mb-2",
            children: contentItems
        });
        $[15] = contentItems;
        $[16] = t8;
    } else {
        t8 = $[16];
    }
    let t9;
    if ($[17] !== t7 || $[18] !== t8) {
        t9 = /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            children: [
                t7,
                t8
            ]
        });
        $[17] = t7;
        $[18] = t8;
        $[19] = t9;
    } else {
        t9 = $[19];
    }
    return t9;
}

;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-sr/src/components/OHIFCornerstoneSRTextViewport.tsx




function OHIFCornerstoneSRTextViewport(props) {
    const $ = (0,compiler_runtime.c)(2);
    const { displaySets } = props;
    const displaySet = displaySets[0];
    const instance = displaySet.instances[0];
    let t0;
    if ($[0] !== instance) {
        t0 = /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            className: "text-foreground relative flex h-full w-full flex-col overflow-auto p-4",
            children: /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                children: /*#__PURE__*/ (0,jsx_runtime.jsx)(OHIFCornerstoneSRContainer, {
                    container: instance
                })
            })
        });
        $[0] = instance;
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    return t0;
}
/* export default */ var components_OHIFCornerstoneSRTextViewport = (OHIFCornerstoneSRTextViewport);

;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-sr/src/components/OHIFCornerstoneSRViewport.tsx





function OHIFCornerstoneSRViewport(props) {
    const $ = (0,compiler_runtime.c)(4);
    const { displaySets } = props;
    const { isImagingMeasurementReport } = displaySets[0];
    if (isImagingMeasurementReport) {
        let t0;
        if ($[0] !== props) {
            t0 = /*#__PURE__*/ (0,jsx_runtime.jsx)(components_OHIFCornerstoneSRMeasurementViewport, {
                ...props
            });
            $[0] = props;
            $[1] = t0;
        } else {
            t0 = $[1];
        }
        return t0;
    }
    let t0;
    if ($[2] !== props) {
        t0 = /*#__PURE__*/ (0,jsx_runtime.jsx)(components_OHIFCornerstoneSRTextViewport, {
            ...props
        });
        $[2] = props;
        $[3] = t0;
    } else {
        t0 = $[3];
    }
    return t0;
}
/* export default */ var components_OHIFCornerstoneSRViewport = (OHIFCornerstoneSRViewport);


},

}]);