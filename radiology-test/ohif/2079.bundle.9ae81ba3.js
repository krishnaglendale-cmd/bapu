"use strict";
(globalThis["rspackChunk_ohif_app"] ||= []).push([[2079], {
60354(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
// Global state to control whether to show the percentage in the overlay
let showPercentage = true; /**
 * Sets whether to show the pleura percentage in the viewport overlay
 * @param value - Boolean indicating whether to show the percentage
 */ 
function setShowPercentage(value) {
    showPercentage = value;
}

__webpack_require__.d(__webpack_exports__, {
  C: () => (setShowPercentage),
  w: () => (showPercentage)
});


},
8706(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ usAnnotation_src),
  extensionUltrasoundPleuraBlineLog: () => (/* reexport */ extensionUltrasoundPleuraBlineLog),
  setShowPercentage: () => (/* reexport */ PleuraBlinePercentage/* .setShowPercentage */.C),
  showPercentage: () => (/* reexport */ PleuraBlinePercentage/* .showPercentage */.w)
});

;// CONCATENATED MODULE: ../../extensions/usAnnotation/package.json
var package_namespaceObject = /*#__PURE__*/JSON.parse('{"UU":"@ohif/extension-ultrasound-pleura-bline"}')
;// CONCATENATED MODULE: ../../extensions/usAnnotation/src/id.js

const id = package_namespaceObject.UU;


// EXTERNAL MODULE: ../../node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(31085);
// EXTERNAL MODULE: ../../node_modules/react/index.js
var react = __webpack_require__(14041);
// EXTERNAL MODULE: ../../node_modules/react/compiler-runtime.js
var compiler_runtime = __webpack_require__(54005);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/index.js
var esm = __webpack_require__(17819);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/index.js
var dist_esm = __webpack_require__(62721);
// EXTERNAL MODULE: ../core/src/index.ts + 74 modules
var src = __webpack_require__(83047);
// EXTERNAL MODULE: ../../node_modules/react-i18next/dist/es/index.js + 15 modules
var es = __webpack_require__(35261);
// EXTERNAL MODULE: ../ui-next/src/index.ts + 433 modules
var ui_next_src = __webpack_require__(38722);
;// CONCATENATED MODULE: ../../extensions/usAnnotation/src/panels/USAnnotationPanel.tsx







 /**
 * A side panel that drives the ultrasound annotation workflow.
 * It provides controls for managing annotations, toggling display options,
 * and downloading annotations as JSON.
 * @returns The USAnnotationPanel component
 */ 
function USAnnotationPanel() {
    const $ = (0,compiler_runtime.c)(92);
    const { t } = (0,es.useTranslation)("USAnnotationPanel");
    const { servicesManager, commandsManager } = (0,src.useSystem)();
    const { viewportGridService, cornerstoneViewportService, measurementService } = servicesManager.services;
    const [depthGuide, setDepthGuide] = (0,react.useState)(true);
    (0,react.useState)(true);
    const [showPleuraPct, setShowPleuraPct] = (0,react.useState)(true);
    const [showOverlay, setShowOverlay] = (0,react.useState)(true);
    let t0;
    if ($[0] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = [];
        $[0] = t0;
    } else {
        t0 = $[0];
    }
    const [annotatedFrames, setAnnotatedFrames] = (0,react.useState)(t0);
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = [];
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    const [imageIdsToObserve] = (0,react.useState)(t1);
    let t2;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = [];
        $[2] = t2;
    } else {
        t2 = $[2];
    }
    const [labels] = (0,react.useState)(t2);
    let t3;
    if ($[3] !== commandsManager) {
        t3 = (type)=>{
            commandsManager.runCommand("setToolActive", {
                toolName: esm.UltrasoundPleuraBLineTool.toolName
            });
            commandsManager.runCommand("switchUSAnnotation", {
                annotationType: type
            });
        };
        $[3] = commandsManager;
        $[4] = t3;
    } else {
        t3 = $[4];
    }
    const switchAnnotation = t3;
    let renderAnnotatedFrames;
    let renderSectorAnnotations;
    let renderWorkflowToggles;
    let updateAnnotatedFrames;
    if ($[5] !== annotatedFrames || $[6] !== commandsManager || $[7] !== cornerstoneViewportService || $[8] !== depthGuide || $[9] !== imageIdsToObserve || $[10] !== labels || $[11] !== showOverlay || $[12] !== showPleuraPct || $[13] !== switchAnnotation || $[14] !== t || $[15] !== viewportGridService) {
        const deleteLast = (type_0)=>{
            commandsManager.runCommand("deleteLastAnnotation", {
                annotationType: type_0
            });
            updateAnnotatedFrames();
        };
        let t4;
        if ($[20] !== commandsManager) {
            t4 = (value)=>{
                commandsManager.runCommand("setDepthGuide", {
                    value
                });
                setDepthGuide(value);
            };
            $[20] = commandsManager;
            $[21] = t4;
        } else {
            t4 = $[21];
        }
        const setDepthGuideCommand = t4;
        let t5;
        if ($[22] !== commandsManager) {
            t5 = (value_1)=>{
                commandsManager.runCommand("setShowPleuraPercentage", {
                    value: value_1
                });
                setShowPleuraPct(value_1);
            };
            $[22] = commandsManager;
            $[23] = t5;
        } else {
            t5 = $[23];
        }
        const setShowPleuraPercentageCommand = t5;
        let t6;
        if ($[24] !== commandsManager) {
            t6 = (value_2)=>{
                commandsManager.runCommand("setDisplayFanAnnotation", {
                    value: value_2
                });
                commandsManager.runCommand("setShowPleuraPercentage", {
                    value: value_2
                });
                setShowOverlay(value_2);
            };
            $[24] = commandsManager;
            $[25] = t6;
        } else {
            t6 = $[25];
        }
        const setShowOverlayCommand = t6;
        let t7;
        if ($[26] !== commandsManager || $[27] !== imageIdsToObserve || $[28] !== labels) {
            t7 = ()=>{
                commandsManager.runCommand("downloadJSON", {
                    labels,
                    imageIds: imageIdsToObserve
                });
            };
            $[26] = commandsManager;
            $[27] = imageIdsToObserve;
            $[28] = labels;
            $[29] = t7;
        } else {
            t7 = $[29];
        }
        const downloadJSON = t7;
        let t8;
        if ($[30] !== cornerstoneViewportService || $[31] !== viewportGridService) {
            t8 = (item_0)=>{
                const activeViewportId_0 = viewportGridService.getActiveViewportId();
                const viewport_0 = cornerstoneViewportService.getCornerstoneViewport(activeViewportId_0);
                dist_esm.utilities.scroll(viewport_0, {
                    delta: item_0.frame - viewport_0.getCurrentImageIdIndex()
                });
            };
            $[30] = cornerstoneViewportService;
            $[31] = viewportGridService;
            $[32] = t8;
        } else {
            t8 = $[32];
        }
        const handleRowClick = t8;
        let t9;
        if ($[33] !== depthGuide || $[34] !== setDepthGuideCommand || $[35] !== setShowPleuraPercentageCommand || $[36] !== showPleuraPct || $[37] !== t) {
            t9 = ()=>/*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.PanelSection.Content, {
                    children: /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                        className: "text-foreground space-y-3 p-2 text-sm",
                        children: [
                            /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                                className: "flex items-center",
                                children: [
                                    /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Switch, {
                                        id: "depth-guide-switch",
                                        className: "mr-3",
                                        checked: depthGuide,
                                        onCheckedChange: ()=>setDepthGuideCommand(!depthGuide)
                                    }),
                                    /*#__PURE__*/ (0,jsx_runtime.jsx)("label", {
                                        htmlFor: "depth-guide-switch",
                                        className: "cursor-pointer",
                                        onClick: ()=>setDepthGuideCommand(!depthGuide),
                                        children: t("Depth guide toggle")
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                                className: "flex items-center",
                                children: [
                                    /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Switch, {
                                        id: "pleura-percentage-switch",
                                        className: "mr-3",
                                        checked: showPleuraPct,
                                        onCheckedChange: ()=>setShowPleuraPercentageCommand(!showPleuraPct)
                                    }),
                                    /*#__PURE__*/ (0,jsx_runtime.jsx)("label", {
                                        htmlFor: "pleura-percentage-switch",
                                        className: "cursor-pointer",
                                        onClick: ()=>setShowPleuraPercentageCommand(!showPleuraPct),
                                        children: t("Show pleura percentage")
                                    })
                                ]
                            })
                        ]
                    })
                });
            $[33] = depthGuide;
            $[34] = setDepthGuideCommand;
            $[35] = setShowPleuraPercentageCommand;
            $[36] = showPleuraPct;
            $[37] = t;
            $[38] = t9;
        } else {
            t9 = $[38];
        }
        renderWorkflowToggles = t9;
        renderSectorAnnotations = ()=>/*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.PanelSection.Content, {
                children: /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                    className: "flex flex-col gap-4 p-2",
                    children: [
                        /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Label, {
                            children: t("Sector Annotations")
                        }),
                        /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                            className: "flex items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Tabs, {
                                    defaultValue: esm.UltrasoundPleuraBLineTool.USPleuraBLineAnnotationType.BLINE,
                                    onValueChange: (newValue)=>switchAnnotation(newValue),
                                    children: /*#__PURE__*/ (0,jsx_runtime.jsxs)(ui_next_src.TabsList, {
                                        children: [
                                            /*#__PURE__*/ (0,jsx_runtime.jsxs)(ui_next_src.TabsTrigger, {
                                                value: esm.UltrasoundPleuraBLineTool.USPleuraBLineAnnotationType.PLEURA,
                                                children: [
                                                    /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Icons.Plus, {}),
                                                    " ",
                                                    t("Pleura line")
                                                ]
                                            }),
                                            /*#__PURE__*/ (0,jsx_runtime.jsxs)(ui_next_src.TabsTrigger, {
                                                value: esm.UltrasoundPleuraBLineTool.USPleuraBLineAnnotationType.BLINE,
                                                children: [
                                                    /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Icons.Plus, {}),
                                                    " ",
                                                    t("B-line")
                                                ]
                                            }),
                                            /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Separator, {
                                                orientation: "vertical"
                                            }),
                                            /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Separator, {
                                                orientation: "vertical"
                                            })
                                        ]
                                    })
                                }),
                                /*#__PURE__*/ (0,jsx_runtime.jsxs)(ui_next_src.DropdownMenu, {
                                    children: [
                                        /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.DropdownMenuTrigger, {
                                            asChild: true,
                                            children: /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Button, {
                                                variant: "ghost",
                                                className: "ml-auto",
                                                children: /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Icons.More, {})
                                            })
                                        }),
                                        /*#__PURE__*/ (0,jsx_runtime.jsxs)(ui_next_src.DropdownMenuContent, {
                                            children: [
                                                /*#__PURE__*/ (0,jsx_runtime.jsxs)(ui_next_src.DropdownMenuItem, {
                                                    onClick: ()=>deleteLast(esm.UltrasoundPleuraBLineTool.USPleuraBLineAnnotationType.BLINE),
                                                    children: [
                                                        /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Icons.Delete, {
                                                            className: "text-foreground"
                                                        }),
                                                        /*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
                                                            className: "pl-2",
                                                            children: t("B-line annotation")
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ (0,jsx_runtime.jsxs)(ui_next_src.DropdownMenuItem, {
                                                    onClick: ()=>deleteLast(esm.UltrasoundPleuraBLineTool.USPleuraBLineAnnotationType.PLEURA),
                                                    children: [
                                                        /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Icons.Delete, {
                                                            className: "text-foreground"
                                                        }),
                                                        /*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
                                                            className: "pl-2",
                                                            children: t("Pleura annotation")
                                                        })
                                                    ]
                                                })
                                            ]
                                        })
                                    ]
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                            className: "mt-2 flex items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Switch, {
                                    id: "show-overlay-switch",
                                    checked: showOverlay,
                                    onCheckedChange: ()=>setShowOverlayCommand(!showOverlay)
                                }),
                                /*#__PURE__*/ (0,jsx_runtime.jsx)("label", {
                                    htmlFor: "show-overlay-switch",
                                    className: "text-muted-foreground cursor-pointer",
                                    children: t("Show Overlay")
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0,jsx_runtime.jsx)("hr", {
                            className: "border-input/50 border-t"
                        })
                    ]
                })
            });
        let t10;
        if ($[39] !== annotatedFrames || $[40] !== downloadJSON || $[41] !== handleRowClick || $[42] !== setShowOverlayCommand || $[43] !== showOverlay || $[44] !== t) {
            t10 = ()=>/*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.ScrollArea, {
                    className: "h-full",
                    children: /*#__PURE__*/ (0,jsx_runtime.jsxs)(ui_next_src.PanelSection.Content, {
                        children: [
                            /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                                className: "mb-4 flex items-center justify-between",
                                children: [
                                    /*#__PURE__*/ (0,jsx_runtime.jsxs)(ui_next_src.Button, {
                                        variant: "ghost",
                                        onClick: ()=>downloadJSON(),
                                        children: [
                                            /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Icons.Download, {
                                                className: "h-5 w-5"
                                            }),
                                            /*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
                                                children: t("JSON")
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Button, {
                                        variant: "ghost",
                                        onClick: ()=>setShowOverlayCommand(!showOverlay),
                                        children: showOverlay ? /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Icons.Hide, {
                                            className: "h-5 w-5"
                                        }) : /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Icons.Show, {
                                            className: "h-5 w-5"
                                        })
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                                className: "w-full overflow-hidden",
                                children: /*#__PURE__*/ (0,jsx_runtime.jsxs)("table", {
                                    className: "w-full border-collapse text-sm",
                                    children: [
                                        /*#__PURE__*/ (0,jsx_runtime.jsx)("thead", {
                                            children: /*#__PURE__*/ (0,jsx_runtime.jsxs)("tr", {
                                                className: "text-muted-foreground border-input/50 border-b",
                                                children: [
                                                    /*#__PURE__*/ (0,jsx_runtime.jsx)("th", {}),
                                                    /*#__PURE__*/ (0,jsx_runtime.jsx)("th", {
                                                        className: "py-2 px-2 text-left font-normal",
                                                        children: t("Frame")
                                                    }),
                                                    /*#__PURE__*/ (0,jsx_runtime.jsx)("th", {
                                                        className: "py-2 px-2 text-center font-normal",
                                                        children: t("Pleura lines")
                                                    }),
                                                    /*#__PURE__*/ (0,jsx_runtime.jsx)("th", {
                                                        className: "py-2 px-2 text-center font-normal",
                                                        children: t("B-lines")
                                                    }),
                                                    /*#__PURE__*/ (0,jsx_runtime.jsx)("th", {
                                                        className: "w-10"
                                                    })
                                                ]
                                            })
                                        }),
                                        /*#__PURE__*/ (0,jsx_runtime.jsx)("tbody", {
                                            children: annotatedFrames.map((item_1)=>/*#__PURE__*/ (0,jsx_runtime.jsxs)("tr", {
                                                    className: `border-input/50 border-b ${item_1.frame === 5 ? "bg-cyan-800 bg-opacity-30" : ""}`,
                                                    onClick: ()=>handleRowClick(item_1),
                                                    style: {
                                                        cursor: "pointer"
                                                    },
                                                    children: [
                                                        /*#__PURE__*/ (0,jsx_runtime.jsx)("td", {
                                                            className: "py-2 px-2",
                                                            children: item_1.index
                                                        }),
                                                        /*#__PURE__*/ (0,jsx_runtime.jsx)("td", {
                                                            className: "py-2 px-2",
                                                            children: item_1.frame + 1
                                                        }),
                                                        /*#__PURE__*/ (0,jsx_runtime.jsx)("td", {
                                                            className: "py-2 px-2 text-center",
                                                            children: item_1.pleura
                                                        }),
                                                        /*#__PURE__*/ (0,jsx_runtime.jsx)("td", {
                                                            className: "py-2 px-2 text-center",
                                                            children: item_1.bLine
                                                        }),
                                                        /*#__PURE__*/ (0,jsx_runtime.jsx)("td", {
                                                            className: "py-2 px-2 text-right",
                                                            children: item_1.frame === 5 && /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                                                                className: "flex items-center justify-end",
                                                                children: [
                                                                    /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Button, {
                                                                        variant: "ghost",
                                                                        className: "p-0",
                                                                        children: /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Icons.EyeVisible, {})
                                                                    }),
                                                                    /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Button, {
                                                                        variant: "ghost",
                                                                        className: "ml-2 p-0",
                                                                        children: /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Icons.More, {})
                                                                    })
                                                                ]
                                                            })
                                                        })
                                                    ]
                                                }, item_1.frame))
                                        })
                                    ]
                                })
                            })
                        ]
                    })
                });
            $[39] = annotatedFrames;
            $[40] = downloadJSON;
            $[41] = handleRowClick;
            $[42] = setShowOverlayCommand;
            $[43] = showOverlay;
            $[44] = t;
            $[45] = t10;
        } else {
            t10 = $[45];
        }
        renderAnnotatedFrames = t10;
        let t11;
        if ($[46] !== cornerstoneViewportService || $[47] !== imageIdsToObserve || $[48] !== viewportGridService) {
            t11 = ()=>{
                const activeViewportId_1 = viewportGridService.getActiveViewportId();
                const viewport_1 = cornerstoneViewportService.getCornerstoneViewport(activeViewportId_1);
                if (!viewport_1) {
                    return;
                }
                const imageIdsMonitored = [
                    ...imageIdsToObserve
                ];
                const imageIdFilter = (imageId)=>{
                    if (imageIdsMonitored.length === 0) {
                        return true;
                    }
                    return imageIdsMonitored.includes(imageId);
                };
                const mapping = esm.UltrasoundPleuraBLineTool.countAnnotations(viewport_1.element, imageIdFilter);
                if (!mapping) {
                    setAnnotatedFrames([]);
                    return;
                }
                const keys = Array.from(mapping.keys());
                const updatedFrames = keys.map((key, index)=>{
                    const { pleura, bLine, frame } = mapping.get(key) || {
                        pleura: 0,
                        bLine: 0,
                        frame: 0
                    };
                    return {
                        imageId: key,
                        index: index + 1,
                        frame,
                        pleura,
                        bLine
                    };
                });
                setAnnotatedFrames(updatedFrames);
            };
            $[46] = cornerstoneViewportService;
            $[47] = imageIdsToObserve;
            $[48] = viewportGridService;
            $[49] = t11;
        } else {
            t11 = $[49];
        }
        updateAnnotatedFrames = t11;
        $[5] = annotatedFrames;
        $[6] = commandsManager;
        $[7] = cornerstoneViewportService;
        $[8] = depthGuide;
        $[9] = imageIdsToObserve;
        $[10] = labels;
        $[11] = showOverlay;
        $[12] = showPleuraPct;
        $[13] = switchAnnotation;
        $[14] = t;
        $[15] = viewportGridService;
        $[16] = renderAnnotatedFrames;
        $[17] = renderSectorAnnotations;
        $[18] = renderWorkflowToggles;
        $[19] = updateAnnotatedFrames;
    } else {
        renderAnnotatedFrames = $[16];
        renderSectorAnnotations = $[17];
        renderWorkflowToggles = $[18];
        updateAnnotatedFrames = $[19];
    }
    let t4;
    if ($[50] !== updateAnnotatedFrames) {
        t4 = (event)=>{
            if (event.detail.annotation.metadata.toolName === esm.UltrasoundPleuraBLineTool.toolName) {
                updateAnnotatedFrames();
            }
        };
        $[50] = updateAnnotatedFrames;
        $[51] = t4;
    } else {
        t4 = $[51];
    }
    updateAnnotatedFrames;
    const annotationModified = t4;
    let t5;
    if ($[52] !== annotationModified || $[53] !== measurementService || $[54] !== updateAnnotatedFrames) {
        t5 = ()=>{
            dist_esm.eventTarget.addEventListener(esm.Enums.Events.ANNOTATION_MODIFIED, annotationModified);
            const subscriptions = [
                measurementService.subscribe(measurementService.EVENTS.MEASUREMENT_REMOVED, ()=>{
                    updateAnnotatedFrames();
                }),
                measurementService.subscribe(measurementService.EVENTS.MEASUREMENTS_CLEARED, ()=>{
                    updateAnnotatedFrames();
                })
            ];
            return ()=>{
                dist_esm.eventTarget.removeEventListener(esm.Enums.Events.ANNOTATION_MODIFIED, annotationModified);
                subscriptions.forEach(_temp);
            };
        };
        $[52] = annotationModified;
        $[53] = measurementService;
        $[54] = updateAnnotatedFrames;
        $[55] = t5;
    } else {
        t5 = $[55];
    }
    let t6;
    if ($[56] !== annotationModified || $[57] !== measurementService || $[58] !== updateAnnotatedFrames) {
        t6 = [
            annotationModified,
            measurementService,
            updateAnnotatedFrames
        ];
        $[56] = annotationModified;
        $[57] = measurementService;
        $[58] = updateAnnotatedFrames;
        $[59] = t6;
    } else {
        t6 = $[59];
    }
    (0,react.useEffect)(t5, t6);
    let t7;
    if ($[60] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = {
            minWidth: 240,
            maxWidth: 480,
            width: "100%"
        };
        $[60] = t7;
    } else {
        t7 = $[60];
    }
    let t8;
    if ($[61] !== t) {
        t8 = t("Workflow");
        $[61] = t;
        $[62] = t8;
    } else {
        t8 = $[62];
    }
    let t9;
    if ($[63] !== t8) {
        t9 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.PanelSection.Header, {
            children: t8
        });
        $[63] = t8;
        $[64] = t9;
    } else {
        t9 = $[64];
    }
    let t10;
    if ($[65] !== renderWorkflowToggles) {
        t10 = renderWorkflowToggles();
        $[65] = renderWorkflowToggles;
        $[66] = t10;
    } else {
        t10 = $[66];
    }
    let t11;
    if ($[67] !== t10 || $[68] !== t9) {
        t11 = /*#__PURE__*/ (0,jsx_runtime.jsxs)(ui_next_src.PanelSection, {
            children: [
                t9,
                t10
            ]
        });
        $[67] = t10;
        $[68] = t9;
        $[69] = t11;
    } else {
        t11 = $[69];
    }
    let t12;
    if ($[70] !== t) {
        t12 = t("Annotations");
        $[70] = t;
        $[71] = t12;
    } else {
        t12 = $[71];
    }
    let t13;
    if ($[72] !== t12) {
        t13 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.PanelSection.Header, {
            children: t12
        });
        $[72] = t12;
        $[73] = t13;
    } else {
        t13 = $[73];
    }
    let t14;
    if ($[74] !== renderSectorAnnotations) {
        t14 = renderSectorAnnotations();
        $[74] = renderSectorAnnotations;
        $[75] = t14;
    } else {
        t14 = $[75];
    }
    let t15;
    if ($[76] !== t13 || $[77] !== t14) {
        t15 = /*#__PURE__*/ (0,jsx_runtime.jsxs)(ui_next_src.PanelSection, {
            children: [
                t13,
                t14
            ]
        });
        $[76] = t13;
        $[77] = t14;
        $[78] = t15;
    } else {
        t15 = $[78];
    }
    let t16;
    if ($[79] !== t) {
        t16 = t("Annotated Frames");
        $[79] = t;
        $[80] = t16;
    } else {
        t16 = $[80];
    }
    let t17;
    if ($[81] !== t16) {
        t17 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.PanelSection.Header, {
            children: t16
        });
        $[81] = t16;
        $[82] = t17;
    } else {
        t17 = $[82];
    }
    let t18;
    if ($[83] !== renderAnnotatedFrames) {
        t18 = renderAnnotatedFrames();
        $[83] = renderAnnotatedFrames;
        $[84] = t18;
    } else {
        t18 = $[84];
    }
    let t19;
    if ($[85] !== t17 || $[86] !== t18) {
        t19 = /*#__PURE__*/ (0,jsx_runtime.jsxs)(ui_next_src.PanelSection, {
            className: "flex-1",
            children: [
                t17,
                t18
            ]
        });
        $[85] = t17;
        $[86] = t18;
        $[87] = t19;
    } else {
        t19 = $[87];
    }
    let t20;
    if ($[88] !== t11 || $[89] !== t15 || $[90] !== t19) {
        t20 = /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            className: "text-foreground h-full bg-background",
            style: t7,
            children: [
                t11,
                t15,
                t19
            ]
        });
        $[88] = t11;
        $[89] = t15;
        $[90] = t19;
        $[91] = t20;
    } else {
        t20 = $[91];
    }
    return t20;
}
function _temp(t0) {
    const { unsubscribe } = t0;
    return unsubscribe();
}

;// CONCATENATED MODULE: ../../extensions/usAnnotation/src/getPanelModule.tsx


 /**
 * Creates and returns the panel module for ultrasound annotation
 * @param params - Object containing commandsManager, servicesManager, and extensionManager
 * @returns Array of panel configurations
 */ 
const getPanelModule = ({ commandsManager, servicesManager, extensionManager })=>{
    const wrappedUSAnnotationPanel = ({ configuration })=>{
        return /*#__PURE__*/ (0,jsx_runtime.jsx)(USAnnotationPanel, {});
    };
    return [
        {
            name: 'USAnnotationPanel',
            iconName: 'tab-linear',
            iconLabel: 'US Annotation',
            label: 'USAnnotation',
            component: wrappedUSAnnotationPanel
        }
    ];
};
/* export default */ var src_getPanelModule = (getPanelModule);

;// CONCATENATED MODULE: ../../extensions/usAnnotation/src/getInstanceByImageId.ts
/**
 * Retrieves the DICOM instance associated with a specific imageId
 * @param services - The OHIF services object
 * @param imageId - The image ID to find the instance for
 * @returns The DICOM instance object or undefined if not found
 */ function getInstanceByImageId(services, imageId) {
    const activeDisplaySets = services.displaySetService.getActiveDisplaySets();
    const displaySet = activeDisplaySets.find((displaySet)=>displaySet?.imageIds?.includes(imageId));
    return displaySet?.instance;
}

// EXTERNAL MODULE: ../../extensions/usAnnotation/src/PleuraBlinePercentage.ts
var PleuraBlinePercentage = __webpack_require__(60354);
;// CONCATENATED MODULE: ../../extensions/usAnnotation/src/getCommandsModule.ts





const { downloadBlob } = src.utils;
const { transformWorldToIndex } = dist_esm.utilities; /**
 * Creates and returns the commands module for ultrasound annotation
 * @param params - Extension parameters including servicesManager and commandsManager
 * @returns The commands module with actions and definitions
 */ 
function commandsModule({ servicesManager }) {
    const { viewportGridService, toolGroupService, cornerstoneViewportService } = servicesManager.services;
    const actions = {
        switchUSPleuraBLineAnnotation: ({ annotationType })=>{
            const activeViewportId = viewportGridService.getActiveViewportId();
            const toolGroup = toolGroupService.getToolGroupForViewport(activeViewportId);
            if (!toolGroup) {
                return;
            }
            const usAnnotation = toolGroup.getToolInstance(esm.UltrasoundPleuraBLineTool.toolName);
            if (usAnnotation) {
                usAnnotation.setActiveAnnotationType(annotationType);
            }
        },
        /**
     * Convenience method to switch to pleura line annotation type
     */ switchUSPleuraBLineAnnotationToPleuraLine: ()=>{
            actions.switchUSPleuraBLineAnnotation({
                annotationType: esm.UltrasoundPleuraBLineTool.USPleuraBLineAnnotationType.PLEURA
            });
        },
        /**
     * Convenience method to switch to B-line annotation type
     */ switchUSPleuraBLineAnnotationToBLine: ()=>{
            actions.switchUSPleuraBLineAnnotation({
                annotationType: esm.UltrasoundPleuraBLineTool.USPleuraBLineAnnotationType.BLINE
            });
        },
        /**
     * Deletes the last annotation of the specified type
     * @param options - Object containing the annotationType to delete
     */ deleteLastUSPleuraBLineAnnotation: ({ annotationType })=>{
            const activeViewportId = viewportGridService.getActiveViewportId();
            const toolGroup = toolGroupService.getToolGroupForViewport(activeViewportId);
            if (!toolGroup) {
                return;
            }
            const usAnnotation = toolGroup.getToolInstance(esm.UltrasoundPleuraBLineTool.toolName);
            if (usAnnotation) {
                const viewport = cornerstoneViewportService.getCornerstoneViewport(activeViewportId);
                usAnnotation.deleteLastAnnotationType(viewport.element, annotationType);
                viewport.render();
            }
        },
        /**
     * Convenience method to delete the last pleura line annotation
     */ deleteLastPleuraAnnotation: ()=>{
            actions.deleteLastUSPleuraBLineAnnotation({
                annotationType: esm.UltrasoundPleuraBLineTool.USPleuraBLineAnnotationType.PLEURA
            });
        },
        /**
     * Convenience method to delete the last B-line annotation
     */ deleteLastBLineAnnotation: ()=>{
            actions.deleteLastUSPleuraBLineAnnotation({
                annotationType: esm.UltrasoundPleuraBLineTool.USPleuraBLineAnnotationType.BLINE
            });
        },
        /**
     * Toggles a boolean attribute of the ultrasound annotation tool
     * @param options - Object containing the attribute name to toggle
     */ toggleUSToolAttribute: ({ attribute })=>{
            const activeViewportId = viewportGridService.getActiveViewportId();
            const toolGroup = toolGroupService.getToolGroupForViewport(activeViewportId);
            if (!toolGroup) {
                return;
            }
            const configuration = toolGroup.getToolConfiguration(esm.UltrasoundPleuraBLineTool.toolName);
            if (!configuration) {
                return;
            }
            toolGroup.setToolConfiguration(esm.UltrasoundPleuraBLineTool.toolName, {
                [attribute]: !configuration[attribute]
            });
            const viewport = cornerstoneViewportService.getCornerstoneViewport(activeViewportId);
            viewport.render();
        },
        /**
     * Sets a specific attribute of the ultrasound annotation tool to a given value
     * @param options - Object containing the attribute name and value to set
     */ setUSToolAttribute: ({ attribute, value })=>{
            const activeViewportId = viewportGridService.getActiveViewportId();
            const toolGroup = toolGroupService.getToolGroupForViewport(activeViewportId);
            if (!toolGroup) {
                return;
            }
            const configuration = toolGroup.getToolConfiguration(esm.UltrasoundPleuraBLineTool.toolName);
            if (!configuration) {
                return;
            }
            toolGroup.setToolConfiguration(esm.UltrasoundPleuraBLineTool.toolName, {
                [attribute]: value
            });
            const viewport = cornerstoneViewportService.getCornerstoneViewport(activeViewportId);
            viewport.render();
        },
        /**
     * Toggles the display of fan annotations
     */ toggleDisplayFanAnnotation: ()=>{
            actions.toggleUSToolAttribute({
                attribute: 'showFanAnnotations'
            });
        },
        /**
     * Toggles the display of the depth guide
     */ toggleDepthGuide: ()=>{
            actions.toggleUSToolAttribute({
                attribute: 'drawDepthGuide'
            });
        },
        /**
     * Sets the depth guide display state
     * @param options - Object containing the boolean value to set
     */ setDepthGuide: ({ value })=>{
            actions.setUSToolAttribute({
                attribute: 'drawDepthGuide',
                value
            });
        },
        /**
     * Sets the fan annotation display state
     * @param options - Object containing the boolean value to set
     */ setDisplayFanAnnotation: ({ value })=>{
            actions.setUSToolAttribute({
                attribute: 'showFanAnnotations',
                value
            });
        },
        /**
     * Sets whether to show the pleura percentage in the viewport overlay
     * @param options - Object containing the boolean value to set
     */ setShowPleuraPercentage: ({ value })=>{
            (0,PleuraBlinePercentage/* .setShowPercentage */.C)(value); // Trigger ANNOTATION_MODIFIED event to update the overlay
            (0,dist_esm.triggerEvent)(dist_esm.eventTarget, esm.Enums.Events.ANNOTATION_MODIFIED, {
                annotation: {
                    metadata: {
                        toolName: esm.UltrasoundPleuraBLineTool.toolName
                    }
                }
            });
        },
        /**
     * Generates a JSON representation of the ultrasound annotations
     * @param labels - Array of annotation labels
     * @param imageIds - Array of image IDs to include in the JSON
     * @returns A JSON object containing the annotations data or undefined if generation fails
     */ generateUSPleuraBLineAnnotationsJSON: (labels = [], imageIds = [])=>{
            const activeViewportId = viewportGridService.getActiveViewportId();
            const viewport = cornerstoneViewportService.getCornerstoneViewport(activeViewportId);
            if (!viewport) {
                return;
            }
            const { imageData } = viewport.getImageData() || {};
            if (!imageData) {
                return;
            }
            const toolGroup = toolGroupService.getToolGroupForViewport(activeViewportId);
            if (!toolGroup) {
                return;
            }
            const usAnnotation = toolGroup.getToolInstance(esm.UltrasoundPleuraBLineTool.toolName);
            if (usAnnotation) {
                const configuration = toolGroup.getToolConfiguration(esm.UltrasoundPleuraBLineTool.toolName);
                const imageId = viewport.getCurrentImageId();
                const filterImageIds = (imageId)=>{
                    if (imageIds.length === 0) {
                        return true;
                    } else {
                        return imageIds.includes(imageId);
                    }
                };
                const annotations = esm.UltrasoundPleuraBLineTool.filterAnnotations(viewport.element, filterImageIds);
                const frame_annotations = {};
                const viewportImageIds = viewport.getImageIds();
                annotations.forEach((annotation)=>{
                    const imageId = annotation.metadata.referencedImageId;
                    const { annotationType } = annotation.data;
                    const [point1, point2] = annotation.data.handles.points;
                    const p1 = transformWorldToIndex(imageData, point1);
                    const p2 = transformWorldToIndex(imageData, point2);
                    const imageIdIndex = viewportImageIds.indexOf(imageId);
                    if (frame_annotations[imageIdIndex] === undefined) {
                        frame_annotations[imageIdIndex] = {
                            pleura_lines: [],
                            b_lines: []
                        };
                    }
                    if (annotationType === esm.UltrasoundPleuraBLineTool.USPleuraBLineAnnotationType.PLEURA) {
                        frame_annotations[imageIdIndex].pleura_lines.push([
                            [
                                p1[0],
                                p1[1],
                                0
                            ],
                            [
                                p2[0],
                                p2[1],
                                0
                            ]
                        ]);
                    } else if (annotationType === esm.UltrasoundPleuraBLineTool.USPleuraBLineAnnotationType.BLINE) {
                        frame_annotations[imageIdIndex].b_lines.push([
                            [
                                p1[0],
                                p1[1],
                                0
                            ],
                            [
                                p2[0],
                                p2[1],
                                0
                            ]
                        ]);
                    }
                });
                const instance = getInstanceByImageId(servicesManager.services, imageId);
                const json = {
                    SOPInstanceUID: instance.SOPInstanceUID,
                    GrayscaleConversion: false,
                    mask_type: 'fan',
                    angle1: configuration.startAngle,
                    angle2: configuration.endAngle,
                    center_rows_px: configuration.center[0],
                    center_cols_px: configuration.center[1],
                    radius1: configuration.innerRadius,
                    radius2: configuration.outerRadius,
                    image_size_rows: instance.rows,
                    image_size_cols: instance.columns,
                    AnnotationLabels: labels,
                    frame_annotations
                };
                return json;
            }
        },
        /**
     * Downloads the ultrasound annotations as a JSON file
     * @param options - Object containing labels and imageIds arrays
     */ downloadUSPleuraBLineAnnotationsJSON ({ labels = [], imageIds = [] }) {
            const json = actions.generateUSPleuraBLineAnnotationsJSON(labels, imageIds);
            if (!json) {
                return;
            } // Convert JSON object to a string
            const jsonString = JSON.stringify(json, null, 2); // Create a blob with the JSON data
            const blob = new Blob([
                jsonString
            ], {
                type: 'application/json'
            });
            downloadBlob(blob, {
                filename: `ultrasound_annotations_${new Date().toISOString().slice(0, 10)}.json`
            });
        }
    };
    const definitions = {
        switchUSAnnotation: {
            commandFn: actions.switchUSPleuraBLineAnnotation
        },
        deleteLastAnnotation: {
            commandFn: actions.deleteLastUSPleuraBLineAnnotation
        },
        toggleDepthGuide: {
            commandFn: actions.toggleDepthGuide
        },
        setDepthGuide: {
            commandFn: actions.setDepthGuide
        },
        setShowPleuraPercentage: {
            commandFn: actions.setShowPleuraPercentage
        },
        toggleUSToolAttribute: {
            commandFn: actions.toggleUSToolAttribute
        },
        setUSToolAttribute: {
            commandFn: actions.setUSToolAttribute
        },
        toggleDisplayFanAnnotation: {
            commandFn: actions.toggleDisplayFanAnnotation
        },
        setDisplayFanAnnotation: {
            commandFn: actions.setDisplayFanAnnotation
        },
        generateJSON: {
            commandFn: actions.generateUSPleuraBLineAnnotationsJSON
        },
        downloadJSON: {
            commandFn: actions.downloadUSPleuraBLineAnnotationsJSON
        },
        switchUSAnnotationToPleuraLine: {
            commandFn: actions.switchUSPleuraBLineAnnotationToPleuraLine
        },
        switchUSAnnotationToBLine: {
            commandFn: actions.switchUSPleuraBLineAnnotationToBLine
        },
        deleteLastPleuraAnnotation: {
            commandFn: actions.deleteLastPleuraAnnotation
        },
        deleteLastBLineAnnotation: {
            commandFn: actions.deleteLastBLineAnnotation
        }
    };
    return {
        actions,
        definitions,
        defaultContext: 'CORNERSTONE'
    };
}
/* export default */ var getCommandsModule = (commandsModule);

;// CONCATENATED MODULE: ../../extensions/usAnnotation/src/log.ts
 /** The `ohif.extensionUltrasoundPleuraBline` logger of `@ohif/extension-ultrasound-pleura-bline`. Call `getLogger(...)` for an area. */ 
const extensionUltrasoundPleuraBlineLog = src.ohifLog.getLogger('extensionUltrasoundPleuraBline');

;// CONCATENATED MODULE: ../../extensions/usAnnotation/src/index.ts



 /**
 * You can remove any of the following modules if you don't need them.
 */ 
/* export default */ var usAnnotation_src = ({
    id: id,
    /**
   * PanelModule should provide a list of panels that will be available in OHIF
   * for Modes to consume and render. Each panel is defined by a {name,
   * iconName, iconLabel, label, component} object. Example of a panel module
   * is the StudyBrowserPanel that is provided by the default extension in OHIF.
   */ getPanelModule: src_getPanelModule,
    /**
   * CommandsModule should provide a list of commands that will be available in OHIF
   * for Modes to consume and use in the viewports. Each command is defined by
   * an object of { actions, definitions, defaultContext } where actions is an
   * object of functions, definitions is an object of available commands, their
   * options, and defaultContext is the default context for the command to run against.
   */ getCommandsModule: getCommandsModule
});




},

}]);