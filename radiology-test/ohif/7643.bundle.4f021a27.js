"use strict";
(globalThis["rspackChunk_ohif_app"] ||= []).push([[7643], {
36182(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ tmtv_src),
  extensionTmtvLog: () => (/* reexport */ extensionTmtvLog),
  toolGroupIds: () => (/* reexport */ toolGroupIds)
});

;// CONCATENATED MODULE: ../../extensions/tmtv/package.json
var package_namespaceObject = /*#__PURE__*/JSON.parse('{"UU":"@ohif/extension-tmtv"}')
;// CONCATENATED MODULE: ../../extensions/tmtv/src/id.js

const id_id = package_namespaceObject.UU;


// EXTERNAL MODULE: ../../extensions/cornerstone/src/index.tsx + 225 modules
var src = __webpack_require__(18057);
;// CONCATENATED MODULE: ../../extensions/tmtv/src/utils/hpViewports.ts
// Common sync group configurations
const cameraPositionSync = (id)=>({
        type: 'cameraPosition',
        id,
        source: true,
        target: true
    });
const hydrateSegSync = {
    type: 'hydrateseg',
    id: 'sameFORId',
    source: true,
    target: true,
    options: {
        matchingRules: [
            'sameFOR'
        ]
    }
};
const ctAXIAL = {
    viewportOptions: {
        viewportId: 'ctAXIAL',
        viewportType: 'volume',
        orientation: 'axial',
        toolGroupId: 'ctToolGroup',
        initialImageOptions: {
            preset: 'first' // 'first', 'last', 'middle'
        },
        syncGroups: [
            cameraPositionSync('axialSync'),
            {
                type: 'voi',
                id: 'ctWLSync',
                source: true,
                target: true,
                options: {
                    syncColormap: true
                }
            },
            hydrateSegSync
        ]
    },
    displaySets: [
        {
            id: 'ctDisplaySet'
        }
    ]
};
const ctSAGITTAL = {
    viewportOptions: {
        viewportId: 'ctSAGITTAL',
        viewportType: 'volume',
        orientation: 'sagittal',
        toolGroupId: 'ctToolGroup',
        syncGroups: [
            cameraPositionSync('sagittalSync'),
            {
                type: 'voi',
                id: 'ctWLSync',
                source: true,
                target: true,
                options: {
                    syncColormap: true
                }
            },
            hydrateSegSync
        ]
    },
    displaySets: [
        {
            id: 'ctDisplaySet'
        }
    ]
};
const ctCORONAL = {
    viewportOptions: {
        viewportId: 'ctCORONAL',
        viewportType: 'volume',
        orientation: 'coronal',
        toolGroupId: 'ctToolGroup',
        syncGroups: [
            cameraPositionSync('coronalSync'),
            {
                type: 'voi',
                id: 'ctWLSync',
                source: true,
                target: true,
                options: {
                    syncColormap: true
                }
            },
            hydrateSegSync
        ]
    },
    displaySets: [
        {
            id: 'ctDisplaySet'
        }
    ]
};
const ptAXIAL = {
    viewportOptions: {
        viewportId: 'ptAXIAL',
        viewportType: 'volume',
        background: [
            1,
            1,
            1
        ],
        orientation: 'axial',
        toolGroupId: 'ptToolGroup',
        initialImageOptions: {
            preset: 'first' // 'first', 'last', 'middle'
        },
        syncGroups: [
            cameraPositionSync('axialSync'),
            {
                type: 'voi',
                id: 'ptWLSync',
                source: true,
                target: true,
                options: {
                    syncColormap: true
                }
            },
            {
                type: 'voi',
                id: 'ptFusionWLSync',
                source: true,
                target: false,
                options: {
                    syncColormap: false,
                    syncInvertState: false
                }
            },
            hydrateSegSync
        ]
    },
    displaySets: [
        {
            options: {
                voi: {
                    custom: 'getPTVOIRange'
                },
                voiInverted: true
            },
            id: 'ptDisplaySet'
        }
    ]
};
const ptSAGITTAL = {
    viewportOptions: {
        viewportId: 'ptSAGITTAL',
        viewportType: 'volume',
        orientation: 'sagittal',
        background: [
            1,
            1,
            1
        ],
        toolGroupId: 'ptToolGroup',
        syncGroups: [
            cameraPositionSync('sagittalSync'),
            {
                type: 'voi',
                id: 'ptWLSync',
                source: true,
                target: true,
                options: {
                    syncColormap: true
                }
            },
            {
                type: 'voi',
                id: 'ptFusionWLSync',
                source: true,
                target: false,
                options: {
                    syncColormap: false,
                    syncInvertState: false
                }
            },
            hydrateSegSync
        ]
    },
    displaySets: [
        {
            options: {
                voi: {
                    custom: 'getPTVOIRange'
                },
                voiInverted: true
            },
            id: 'ptDisplaySet'
        }
    ]
};
const ptCORONAL = {
    viewportOptions: {
        viewportId: 'ptCORONAL',
        viewportType: 'volume',
        orientation: 'coronal',
        background: [
            1,
            1,
            1
        ],
        toolGroupId: 'ptToolGroup',
        syncGroups: [
            cameraPositionSync('coronalSync'),
            {
                type: 'voi',
                id: 'ptWLSync',
                source: true,
                target: true,
                options: {
                    syncColormap: true
                }
            },
            {
                type: 'voi',
                id: 'ptFusionWLSync',
                source: true,
                target: false,
                options: {
                    syncColormap: false,
                    syncInvertState: false
                }
            },
            hydrateSegSync
        ]
    },
    displaySets: [
        {
            options: {
                voi: {
                    custom: 'getPTVOIRange'
                },
                voiInverted: true
            },
            id: 'ptDisplaySet'
        }
    ]
};
const fusionAXIAL = {
    viewportOptions: {
        viewportId: 'fusionAXIAL',
        viewportType: 'volume',
        orientation: 'axial',
        toolGroupId: 'fusionToolGroup',
        initialImageOptions: {
            preset: 'first' // 'first', 'last', 'middle'
        },
        syncGroups: [
            cameraPositionSync('axialSync'),
            {
                type: 'voi',
                id: 'ctWLSync',
                source: false,
                target: true
            },
            {
                type: 'voi',
                id: 'fusionWLSync',
                source: true,
                target: true,
                options: {
                    syncColormap: true
                }
            },
            {
                type: 'voi',
                id: 'ptFusionWLSync',
                source: false,
                target: true,
                options: {
                    syncColormap: false,
                    syncInvertState: false
                }
            },
            hydrateSegSync
        ]
    },
    displaySets: [
        {
            id: 'ctDisplaySet'
        },
        {
            id: 'ptDisplaySet',
            options: {
                colormap: {
                    name: 'hsv',
                    // transparent so the CT shows through. Do NOT flatten this to a scalar —
                    // the legacy viewport renders this ramp and depends on it. The native
                    // ("next") viewport would apply the ramp literally (keeping the
                    // background transparent and preventing the 100% opacity slider from
                    // fully covering the CT), so the next path replaces this ramp with a
                    // flat scalar in getHangingProtocolModule instead of changing it here.
                    opacity: [
                        {
                            value: 0,
                            opacity: 0
                        },
                        {
                            value: 0.1,
                            opacity: 0.8
                        },
                        {
                            value: 1,
                            opacity: 0.9
                        }
                    ]
                },
                voi: {
                    custom: 'getPTVOIRange'
                }
            }
        }
    ]
};
const fusionSAGITTAL = {
    viewportOptions: {
        viewportId: 'fusionSAGITTAL',
        viewportType: 'volume',
        orientation: 'sagittal',
        toolGroupId: 'fusionToolGroup',
        //   index: 180,
        //   preset: 'middle', // 'first', 'last', 'middle'
        // },
        syncGroups: [
            cameraPositionSync('sagittalSync'),
            {
                type: 'voi',
                id: 'ctWLSync',
                source: false,
                target: true
            },
            {
                type: 'voi',
                id: 'fusionWLSync',
                source: true,
                target: true,
                options: {
                    syncColormap: true
                }
            },
            {
                type: 'voi',
                id: 'ptFusionWLSync',
                source: false,
                target: true,
                options: {
                    syncColormap: false,
                    syncInvertState: false
                }
            },
            hydrateSegSync
        ]
    },
    displaySets: [
        {
            id: 'ctDisplaySet'
        },
        {
            id: 'ptDisplaySet',
            options: {
                colormap: {
                    name: 'hsv',
                    // transparent so the CT shows through. Do NOT flatten this to a scalar —
                    // the legacy viewport renders this ramp and depends on it. The native
                    // ("next") viewport would apply the ramp literally (keeping the
                    // background transparent and preventing the 100% opacity slider from
                    // fully covering the CT), so the next path replaces this ramp with a
                    // flat scalar in getHangingProtocolModule instead of changing it here.
                    opacity: [
                        {
                            value: 0,
                            opacity: 0
                        },
                        {
                            value: 0.1,
                            opacity: 0.8
                        },
                        {
                            value: 1,
                            opacity: 0.9
                        }
                    ]
                },
                voi: {
                    custom: 'getPTVOIRange'
                }
            }
        }
    ]
};
const fusionCORONAL = {
    viewportOptions: {
        viewportId: 'fusionCoronal',
        viewportType: 'volume',
        orientation: 'coronal',
        toolGroupId: 'fusionToolGroup',
        //   index: 180,
        //   preset: 'middle', // 'first', 'last', 'middle'
        // },
        syncGroups: [
            cameraPositionSync('coronalSync'),
            {
                type: 'voi',
                id: 'ctWLSync',
                source: false,
                target: true
            },
            {
                type: 'voi',
                id: 'fusionWLSync',
                source: true,
                target: true,
                options: {
                    syncColormap: true
                }
            },
            {
                type: 'voi',
                id: 'ptFusionWLSync',
                source: false,
                target: true,
                options: {
                    syncColormap: false,
                    syncInvertState: false
                }
            },
            hydrateSegSync
        ]
    },
    displaySets: [
        {
            id: 'ctDisplaySet'
        },
        {
            id: 'ptDisplaySet',
            options: {
                colormap: {
                    name: 'hsv',
                    // transparent so the CT shows through. Do NOT flatten this to a scalar —
                    // the legacy viewport renders this ramp and depends on it. The native
                    // ("next") viewport would apply the ramp literally (keeping the
                    // background transparent and preventing the 100% opacity slider from
                    // fully covering the CT), so the next path replaces this ramp with a
                    // flat scalar in getHangingProtocolModule instead of changing it here.
                    opacity: [
                        {
                            value: 0,
                            opacity: 0
                        },
                        {
                            value: 0.1,
                            opacity: 0.8
                        },
                        {
                            value: 1,
                            opacity: 0.9
                        }
                    ]
                },
                voi: {
                    custom: 'getPTVOIRange'
                }
            }
        }
    ]
};
const mipSAGITTAL = {
    viewportOptions: {
        viewportId: 'mipSagittal',
        viewportType: 'volume',
        orientation: 'sagittal',
        background: [
            1,
            1,
            1
        ],
        toolGroupId: 'mipToolGroup',
        syncGroups: [
            {
                type: 'voi',
                id: 'ptWLSync',
                source: true,
                target: true,
                options: {
                    syncColormap: true
                }
            },
            {
                type: 'voi',
                id: 'ptFusionWLSync',
                source: true,
                target: false,
                options: {
                    syncColormap: false,
                    syncInvertState: false
                }
            },
            hydrateSegSync
        ],
        // can react on.
        customViewportProps: {
            // in mip and we set the scrollbar according to their rotation index
            // in the cornerstone extension.
            hideOverlays: true
        }
    },
    displaySets: [
        {
            options: {
                blendMode: 'MIP',
                slabThickness: 'fullVolume',
                voi: {
                    custom: 'getPTVOIRange'
                },
                voiInverted: true
            },
            id: 'ptDisplaySet'
        }
    ]
};


;// CONCATENATED MODULE: ../../extensions/tmtv/src/getHangingProtocolModule.ts

 /**
 * represents a 3x4 viewport layout configuration. The layout displays CT axial, sagittal, and coronal
 * images in the first row, PT axial, sagittal, and coronal images in the second row, and fusion axial,
 * sagittal, and coronal images in the third row. The fourth column is fully spanned by a MIP sagittal
 * image, covering all three rows. It has synchronizers for windowLevel for all CT and PT images, and
 * also camera synchronizer for each orientation
 */ 
const stage1 = {
    name: 'default',
    id: 'default',
    viewportStructure: {
        layoutType: 'grid',
        properties: {
            rows: 3,
            columns: 4,
            layoutOptions: [
                {
                    x: 0,
                    y: 0,
                    width: 1 / 4,
                    height: 1 / 3
                },
                {
                    x: 1 / 4,
                    y: 0,
                    width: 1 / 4,
                    height: 1 / 3
                },
                {
                    x: 2 / 4,
                    y: 0,
                    width: 1 / 4,
                    height: 1 / 3
                },
                {
                    x: 0,
                    y: 1 / 3,
                    width: 1 / 4,
                    height: 1 / 3
                },
                {
                    x: 1 / 4,
                    y: 1 / 3,
                    width: 1 / 4,
                    height: 1 / 3
                },
                {
                    x: 2 / 4,
                    y: 1 / 3,
                    width: 1 / 4,
                    height: 1 / 3
                },
                {
                    x: 0,
                    y: 2 / 3,
                    width: 1 / 4,
                    height: 1 / 3
                },
                {
                    x: 1 / 4,
                    y: 2 / 3,
                    width: 1 / 4,
                    height: 1 / 3
                },
                {
                    x: 2 / 4,
                    y: 2 / 3,
                    width: 1 / 4,
                    height: 1 / 3
                },
                {
                    x: 3 / 4,
                    y: 0,
                    width: 1 / 4,
                    height: 1
                }
            ]
        }
    },
    viewports: [
        ctAXIAL,
        ctSAGITTAL,
        ctCORONAL,
        ptAXIAL,
        ptSAGITTAL,
        ptCORONAL,
        fusionAXIAL,
        fusionSAGITTAL,
        fusionCORONAL,
        mipSAGITTAL
    ],
    createdDate: '2021-02-23T18:32:42.850Z'
}; /**
 * The layout displays CT axial image in the top-left viewport, fusion axial image
 * in the top-right viewport, PT axial image in the bottom-left viewport, and MIP
 * sagittal image in the bottom-right viewport. The layout follows a simple grid
 * pattern with 2 rows and 2 columns. It includes synchronizers as well.
 */ 
const stage2 = {
    name: 'Fusion 2x2',
    id: 'Fusion-2x2',
    viewportStructure: {
        layoutType: 'grid',
        properties: {
            rows: 2,
            columns: 2
        }
    },
    viewports: [
        ctAXIAL,
        fusionAXIAL,
        ptAXIAL,
        mipSAGITTAL
    ]
}; /**
 * The top row displays CT images in axial, sagittal, and coronal orientations from
 * left to right, respectively. The bottom row displays PT images in axial, sagittal,
 * and coronal orientations from left to right, respectively.
 * The layout follows a simple grid pattern with 2 rows and 3 columns.
 * It includes synchronizers as well.
 */ 
const stage3 = {
    name: '2x3-layout',
    id: '2x3-layout',
    viewportStructure: {
        layoutType: 'grid',
        properties: {
            rows: 2,
            columns: 3
        }
    },
    viewports: [
        ctAXIAL,
        ctSAGITTAL,
        ctCORONAL,
        ptAXIAL,
        ptSAGITTAL,
        ptCORONAL
    ]
}; /**
 * In this layout, the top row displays PT images in coronal, sagittal, and axial
 * orientations from left to right, respectively, followed by a MIP sagittal image
 * that spans both rows on the rightmost side. The bottom row displays fusion images
 * in coronal, sagittal, and axial orientations from left to right, respectively.
 * There is no viewport in the bottom row's rightmost position, as the MIP sagittal viewport
 * from the top row spans the full height of both rows.
 * It includes synchronizers as well.
 */ 
const stage4 = {
    name: '2x4-layout',
    id: '2x4-layout',
    viewportStructure: {
        layoutType: 'grid',
        properties: {
            rows: 2,
            columns: 4,
            layoutOptions: [
                {
                    x: 0,
                    y: 0,
                    width: 1 / 4,
                    height: 1 / 2
                },
                {
                    x: 1 / 4,
                    y: 0,
                    width: 1 / 4,
                    height: 1 / 2
                },
                {
                    x: 2 / 4,
                    y: 0,
                    width: 1 / 4,
                    height: 1 / 2
                },
                {
                    x: 3 / 4,
                    y: 0,
                    width: 1 / 4,
                    height: 1
                },
                {
                    x: 0,
                    y: 1 / 2,
                    width: 1 / 4,
                    height: 1 / 2
                },
                {
                    x: 1 / 4,
                    y: 1 / 2,
                    width: 1 / 4,
                    height: 1 / 2
                },
                {
                    x: 2 / 4,
                    y: 1 / 2,
                    width: 1 / 4,
                    height: 1 / 2
                }
            ]
        }
    },
    viewports: [
        ptCORONAL,
        ptSAGITTAL,
        ptAXIAL,
        mipSAGITTAL,
        fusionCORONAL,
        fusionSAGITTAL,
        fusionAXIAL
    ]
}; /**
 * This layout displays three fusion viewports: axial, sagittal, and coronal.
 * It follows a simple grid pattern with 1 row and 3 columns.
 */ 
// const stage0: AppTypes.HangingProtocol.ProtocolStage = {
//   name: 'Fusion 1x3',
//   viewportStructure: {
//     layoutType: 'grid',
//     properties: {
//       rows: 1,
//       columns: 3,
//     },
//   },
//   viewports: [fusionAXIAL, fusionSAGITTAL, fusionCORONAL],
// };
const ptCT = {
    id: '@ohif/extension-tmtv.hangingProtocolModule.ptCT',
    locked: true,
    name: 'Default',
    createdDate: '2021-02-23T19:22:08.894Z',
    modifiedDate: '2022-10-04T19:22:08.894Z',
    availableTo: {},
    editableBy: {},
    imageLoadStrategy: 'interleaveTopToBottom',
    protocolMatchingRules: [
        {
            attribute: 'ModalitiesInStudy',
            constraint: {
                contains: [
                    'CT',
                    'PT'
                ]
            }
        },
        {
            attribute: 'StudyDescription',
            constraint: {
                contains: 'PETCT'
            }
        },
        {
            attribute: 'StudyDescription',
            constraint: {
                contains: 'PET/CT'
            }
        }
    ],
    displaySetSelectors: {
        ctDisplaySet: {
            seriesMatchingRules: [
                {
                    attribute: 'Modality',
                    constraint: {
                        equals: {
                            value: 'CT'
                        }
                    },
                    required: true
                },
                {
                    attribute: 'isReconstructable',
                    constraint: {
                        equals: {
                            value: true
                        }
                    },
                    required: true
                },
                {
                    attribute: 'SeriesDescription',
                    constraint: {
                        contains: 'CT'
                    }
                },
                {
                    attribute: 'SeriesDescription',
                    constraint: {
                        contains: 'CT WB'
                    }
                }
            ]
        },
        ptDisplaySet: {
            seriesMatchingRules: [
                {
                    attribute: 'Modality',
                    constraint: {
                        equals: 'PT'
                    },
                    required: true
                },
                {
                    attribute: 'isReconstructable',
                    constraint: {
                        equals: {
                            value: true
                        }
                    },
                    required: true
                },
                {
                    attribute: 'SeriesDescription',
                    constraint: {
                        contains: 'Corrected'
                    }
                },
                {
                    weight: 2,
                    attribute: 'SeriesDescription',
                    constraint: {
                        doesNotContain: {
                            value: 'Uncorrected'
                        }
                    }
                }
            ]
        }
    },
    stages: [
        stage1,
        stage2,
        stage3,
        stage4
    ],
    numberOfPriorsReferenced: -1
};
function getHangingProtocolModule() {
    // path only, leaving the legacy ramp in hpViewports untouched. Done here (not at
    // module load) because the useNextViewports flag is set during cornerstone
    // preRegistration, which runs before this module is gathered.
    if ((0,src.isNextViewportsEnabled)()) {
        [
            fusionAXIAL,
            fusionSAGITTAL,
            fusionCORONAL
        ].forEach((viewport)=>{
            const ptDisplaySet = viewport.displaySets?.find((ds)=>ds.id === 'ptDisplaySet');
            const colormap = ptDisplaySet?.options?.colormap;
            if (colormap) {
                colormap.opacity = src.NEXT_FUSION_PT_OPACITY;
            }
        });
    }
    return [
        {
            name: ptCT.id,
            protocol: ptCT
        }
    ];
}
/* export default */ var src_getHangingProtocolModule = (getHangingProtocolModule);

// EXTERNAL MODULE: ../../node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(31085);
// EXTERNAL MODULE: ../../node_modules/react/index.js
var react = __webpack_require__(14041);
// EXTERNAL MODULE: ../../node_modules/react/compiler-runtime.js
var compiler_runtime = __webpack_require__(54005);
// EXTERNAL MODULE: ../core/src/index.ts + 74 modules
var core_src = __webpack_require__(83047);
// EXTERNAL MODULE: ../../node_modules/react-i18next/dist/es/index.js + 15 modules
var es = __webpack_require__(35261);
// EXTERNAL MODULE: ../ui-next/src/index.ts + 433 modules
var ui_next_src = __webpack_require__(38722);
;// CONCATENATED MODULE: ../../extensions/tmtv/src/utils/syncStartDateTime.ts
/**
 * calculate-suv reads RadiopharmaceuticalStartDateTime whenever it is present, so an edited
 * start time only takes effect once it is copied into the date-time (keeping its date and offset).
 * `startTime` is a DICOM TM value (HHMMSS.FFFFFF); this does not validate it.
 */ function syncStartDateTime(startDateTime, startTime) {
    if (!startDateTime || !startTime) {
        return startDateTime;
    }
    const offset = startDateTime.match(/[+-]\d{4}$/)?.[0] ?? '';
    return startDateTime.slice(0, 8) + startTime + offset;
}

;// CONCATENATED MODULE: ../../extensions/tmtv/src/Panels/PanelPetSUV.tsx








const DEFAULT_MEATADATA = {
    PatientWeight: null,
    PatientSex: null,
    SeriesTime: null,
    RadiopharmaceuticalInformationSequence: {
        RadionuclideTotalDose: null,
        RadionuclideHalfLife: null,
        RadiopharmaceuticalStartTime: null
    }
}; /*
 * PETSUV panel enables the user to modify the patient related information, such as
 * patient sex, patientWeight. This is allowed since
 * sometimes these metadata are missing or wrong. By changing them
 * @param param0
 * @returns
 */ 
// InputRow compound component
const InputRow = (t0)=>{
    const $ = (0,compiler_runtime.c)(8);
    let children;
    let className;
    let props;
    if ($[0] !== t0) {
        ({ children, className, ...props } = t0);
        $[0] = t0;
        $[1] = children;
        $[2] = className;
        $[3] = props;
    } else {
        children = $[1];
        className = $[2];
        props = $[3];
    }
    const t1 = `flex flex-row items-center space-x-4 ${className || ""}`;
    let t2;
    if ($[4] !== children || $[5] !== props || $[6] !== t1) {
        t2 = /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            className: t1,
            ...props,
            children: children
        });
        $[4] = children;
        $[5] = props;
        $[6] = t1;
        $[7] = t2;
    } else {
        t2 = $[7];
    }
    return t2;
}; // InputRow sub-components
InputRow.Label = ({ children, unit, className, ...props })=>/*#__PURE__*/ (0,jsx_runtime.jsxs)(ui_next_src.Label, {
        className: `min-w-32 flex-shrink-0 ${className || ''}`,
        ...props,
        children: [
            children,
            unit && /*#__PURE__*/ (0,jsx_runtime.jsxs)("span", {
                className: "text-muted-foreground",
                children: [
                    " ",
                    unit
                ]
            })
        ]
    });
InputRow.Input = ({ className, ...props })=>/*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Input, {
        className: `h-7 flex-1 ${className || ''}`,
        ...props
    }); // Set display names for better debugging
InputRow.Label.displayName = 'InputRow.Label';
InputRow.Input.displayName = 'InputRow.Input';
function PanelPetSUV() {
    const $ = (0,compiler_runtime.c)(98);
    const { commandsManager, servicesManager } = (0,core_src.useSystem)();
    const { t } = (0,es.useTranslation)("PanelSUV");
    const { displaySetService, hangingProtocolService } = servicesManager.services;
    const [metadata, setMetadata] = (0,react.useState)(DEFAULT_MEATADATA);
    const [ptDisplaySet, setPtDisplaySet] = (0,react.useState)(null);
    let t0;
    if ($[0] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = (metadata_0)=>{
            setMetadata((prevState)=>{
                const newState = {
                    ...prevState
                };
                Object.keys(metadata_0).forEach((key)=>{
                    if (typeof metadata_0[key] === "object") {
                        newState[key] = {
                            ...prevState[key],
                            ...metadata_0[key]
                        };
                    } else {
                        newState[key] = metadata_0[key];
                    }
                });
                return newState;
            });
        };
        $[0] = t0;
    } else {
        t0 = $[0];
    }
    const handleMetadataChange = t0;
    let t1;
    if ($[1] !== commandsManager) {
        t1 = (viewportMatchDetails)=>{
            const ptDisplaySet_0 = commandsManager.runCommand("getMatchingPTDisplaySet", {
                viewportMatchDetails
            });
            if (!ptDisplaySet_0) {
                return;
            }
            const metadata_1 = commandsManager.runCommand("getPTMetadata", {
                ptDisplaySet: ptDisplaySet_0
            });
            return {
                ptDisplaySet: ptDisplaySet_0,
                metadata: metadata_1
            };
        };
        $[1] = commandsManager;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    const getMatchingPTDisplaySet = t1;
    let t2;
    if ($[3] !== displaySetService || $[4] !== getMatchingPTDisplaySet || $[5] !== hangingProtocolService) {
        t2 = ()=>{
            const displaySets = displaySetService.getActiveDisplaySets();
            const { viewportMatchDetails: viewportMatchDetails_0 } = hangingProtocolService.getMatchDetails();
            if (!displaySets.length) {
                return;
            }
            const displaySetInfo = getMatchingPTDisplaySet(viewportMatchDetails_0);
            if (!displaySetInfo) {
                return;
            }
            const { ptDisplaySet: ptDisplaySet_1, metadata: metadata_2 } = displaySetInfo;
            setPtDisplaySet(ptDisplaySet_1);
            setMetadata(metadata_2);
        };
        $[3] = displaySetService;
        $[4] = getMatchingPTDisplaySet;
        $[5] = hangingProtocolService;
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
    if ($[8] !== getMatchingPTDisplaySet || $[9] !== hangingProtocolService) {
        t4 = ()=>{
            const { unsubscribe } = hangingProtocolService.subscribe(hangingProtocolService.EVENTS.PROTOCOL_CHANGED, (t5)=>{
                const { viewportMatchDetails: viewportMatchDetails_1 } = t5;
                const displaySetInfo_0 = getMatchingPTDisplaySet(viewportMatchDetails_1);
                if (!displaySetInfo_0) {
                    return;
                }
                const { ptDisplaySet: ptDisplaySet_2, metadata: metadata_3 } = displaySetInfo_0;
                setPtDisplaySet(ptDisplaySet_2);
                setMetadata(metadata_3);
            });
            return ()=>{
                unsubscribe();
            };
        };
        $[8] = getMatchingPTDisplaySet;
        $[9] = hangingProtocolService;
        $[10] = t4;
    } else {
        t4 = $[10];
    }
    let t5;
    if ($[11] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = [];
        $[11] = t5;
    } else {
        t5 = $[11];
    }
    (0,react.useEffect)(t4, t5);
    let t6;
    if ($[12] !== commandsManager || $[13] !== displaySetService || $[14] !== metadata || $[15] !== ptDisplaySet) {
        t6 = function updateMetadata() {
            if (!ptDisplaySet) {
                throw new Error("No ptDisplaySet found");
            }
            core_src.DicomMetadataStore.updateMetadataForSeries(ptDisplaySet.StudyInstanceUID, ptDisplaySet.SeriesInstanceUID, metadata);
            displaySetService.setDisplaySetMetadataInvalidated(ptDisplaySet.displaySetInstanceUID);
            setTimeout(()=>{
                commandsManager.runCommand("resetCrosshairs");
            }, 0);
        };
        $[12] = commandsManager;
        $[13] = displaySetService;
        $[14] = metadata;
        $[15] = ptDisplaySet;
        $[16] = t6;
    } else {
        t6 = $[16];
    }
    const updateMetadata = t6;
    let t7;
    if ($[17] !== t) {
        t7 = t("Patient Information");
        $[17] = t;
        $[18] = t7;
    } else {
        t7 = $[18];
    }
    let t8;
    if ($[19] !== t7) {
        t8 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.PanelSection.Header, {
            children: t7
        });
        $[19] = t7;
        $[20] = t8;
    } else {
        t8 = $[20];
    }
    let t9;
    if ($[21] !== t) {
        t9 = t("Patient Sex");
        $[21] = t;
        $[22] = t9;
    } else {
        t9 = $[22];
    }
    let t10;
    if ($[23] !== t9) {
        t10 = /*#__PURE__*/ (0,jsx_runtime.jsx)(InputRow.Label, {
            children: t9
        });
        $[23] = t9;
        $[24] = t10;
    } else {
        t10 = $[24];
    }
    const t11 = metadata.PatientSex || "";
    let t12;
    if ($[25] === Symbol.for("react.memo_cache_sentinel")) {
        t12 = (e)=>{
            handleMetadataChange({
                PatientSex: e.target.value
            });
        };
        $[25] = t12;
    } else {
        t12 = $[25];
    }
    let t13;
    if ($[26] !== t11) {
        t13 = /*#__PURE__*/ (0,jsx_runtime.jsx)(InputRow.Input, {
            value: t11,
            onChange: t12
        });
        $[26] = t11;
        $[27] = t13;
    } else {
        t13 = $[27];
    }
    let t14;
    if ($[28] !== t10 || $[29] !== t13) {
        t14 = /*#__PURE__*/ (0,jsx_runtime.jsxs)(InputRow, {
            children: [
                t10,
                t13
            ]
        });
        $[28] = t10;
        $[29] = t13;
        $[30] = t14;
    } else {
        t14 = $[30];
    }
    let t15;
    if ($[31] !== t) {
        t15 = t("Weight");
        $[31] = t;
        $[32] = t15;
    } else {
        t15 = $[32];
    }
    let t16;
    if ($[33] !== t15) {
        t16 = /*#__PURE__*/ (0,jsx_runtime.jsx)(InputRow.Label, {
            unit: "kg",
            children: t15
        });
        $[33] = t15;
        $[34] = t16;
    } else {
        t16 = $[34];
    }
    const t17 = metadata.PatientWeight || "";
    let t18;
    if ($[35] === Symbol.for("react.memo_cache_sentinel")) {
        t18 = (e_0)=>{
            handleMetadataChange({
                PatientWeight: e_0.target.value
            });
        };
        $[35] = t18;
    } else {
        t18 = $[35];
    }
    let t19;
    if ($[36] !== t17) {
        t19 = /*#__PURE__*/ (0,jsx_runtime.jsx)(InputRow.Input, {
            value: t17,
            onChange: t18,
            id: "weight-input"
        });
        $[36] = t17;
        $[37] = t19;
    } else {
        t19 = $[37];
    }
    let t20;
    if ($[38] !== t16 || $[39] !== t19) {
        t20 = /*#__PURE__*/ (0,jsx_runtime.jsxs)(InputRow, {
            children: [
                t16,
                t19
            ]
        });
        $[38] = t16;
        $[39] = t19;
        $[40] = t20;
    } else {
        t20 = $[40];
    }
    let t21;
    if ($[41] !== t) {
        t21 = t("Total Dose");
        $[41] = t;
        $[42] = t21;
    } else {
        t21 = $[42];
    }
    let t22;
    if ($[43] !== t21) {
        t22 = /*#__PURE__*/ (0,jsx_runtime.jsx)(InputRow.Label, {
            unit: "bq",
            children: t21
        });
        $[43] = t21;
        $[44] = t22;
    } else {
        t22 = $[44];
    }
    const t23 = metadata.RadiopharmaceuticalInformationSequence.RadionuclideTotalDose || "";
    let t24;
    if ($[45] === Symbol.for("react.memo_cache_sentinel")) {
        t24 = (e_1)=>{
            handleMetadataChange({
                RadiopharmaceuticalInformationSequence: {
                    RadionuclideTotalDose: e_1.target.value
                }
            });
        };
        $[45] = t24;
    } else {
        t24 = $[45];
    }
    let t25;
    if ($[46] !== t23) {
        t25 = /*#__PURE__*/ (0,jsx_runtime.jsx)(InputRow.Input, {
            value: t23,
            onChange: t24
        });
        $[46] = t23;
        $[47] = t25;
    } else {
        t25 = $[47];
    }
    let t26;
    if ($[48] !== t22 || $[49] !== t25) {
        t26 = /*#__PURE__*/ (0,jsx_runtime.jsxs)(InputRow, {
            children: [
                t22,
                t25
            ]
        });
        $[48] = t22;
        $[49] = t25;
        $[50] = t26;
    } else {
        t26 = $[50];
    }
    let t27;
    if ($[51] !== t) {
        t27 = t("Half Life");
        $[51] = t;
        $[52] = t27;
    } else {
        t27 = $[52];
    }
    let t28;
    if ($[53] !== t27) {
        t28 = /*#__PURE__*/ (0,jsx_runtime.jsx)(InputRow.Label, {
            unit: "s",
            children: t27
        });
        $[53] = t27;
        $[54] = t28;
    } else {
        t28 = $[54];
    }
    const t29 = metadata.RadiopharmaceuticalInformationSequence.RadionuclideHalfLife || "";
    let t30;
    if ($[55] === Symbol.for("react.memo_cache_sentinel")) {
        t30 = (e_2)=>{
            handleMetadataChange({
                RadiopharmaceuticalInformationSequence: {
                    RadionuclideHalfLife: e_2.target.value
                }
            });
        };
        $[55] = t30;
    } else {
        t30 = $[55];
    }
    let t31;
    if ($[56] !== t29) {
        t31 = /*#__PURE__*/ (0,jsx_runtime.jsx)(InputRow.Input, {
            value: t29,
            onChange: t30
        });
        $[56] = t29;
        $[57] = t31;
    } else {
        t31 = $[57];
    }
    let t32;
    if ($[58] !== t28 || $[59] !== t31) {
        t32 = /*#__PURE__*/ (0,jsx_runtime.jsxs)(InputRow, {
            children: [
                t28,
                t31
            ]
        });
        $[58] = t28;
        $[59] = t31;
        $[60] = t32;
    } else {
        t32 = $[60];
    }
    let t33;
    if ($[61] !== t) {
        t33 = t("Injection Time");
        $[61] = t;
        $[62] = t33;
    } else {
        t33 = $[62];
    }
    let t34;
    if ($[63] !== t33) {
        t34 = /*#__PURE__*/ (0,jsx_runtime.jsx)(InputRow.Label, {
            unit: "s",
            children: t33
        });
        $[63] = t33;
        $[64] = t34;
    } else {
        t34 = $[64];
    }
    const t35 = metadata.RadiopharmaceuticalInformationSequence.RadiopharmaceuticalStartTime || "";
    let t36;
    if ($[65] !== metadata.RadiopharmaceuticalInformationSequence.RadiopharmaceuticalStartDateTime) {
        t36 = (e_3)=>{
            handleMetadataChange({
                RadiopharmaceuticalInformationSequence: {
                    RadiopharmaceuticalStartTime: e_3.target.value,
                    RadiopharmaceuticalStartDateTime: syncStartDateTime(metadata.RadiopharmaceuticalInformationSequence.RadiopharmaceuticalStartDateTime, e_3.target.value)
                }
            });
        };
        $[65] = metadata.RadiopharmaceuticalInformationSequence.RadiopharmaceuticalStartDateTime;
        $[66] = t36;
    } else {
        t36 = $[66];
    }
    let t37;
    if ($[67] !== t35 || $[68] !== t36) {
        t37 = /*#__PURE__*/ (0,jsx_runtime.jsx)(InputRow.Input, {
            value: t35,
            onChange: t36
        });
        $[67] = t35;
        $[68] = t36;
        $[69] = t37;
    } else {
        t37 = $[69];
    }
    let t38;
    if ($[70] !== t34 || $[71] !== t37) {
        t38 = /*#__PURE__*/ (0,jsx_runtime.jsxs)(InputRow, {
            children: [
                t34,
                t37
            ]
        });
        $[70] = t34;
        $[71] = t37;
        $[72] = t38;
    } else {
        t38 = $[72];
    }
    let t39;
    if ($[73] !== t) {
        t39 = t("Acquisition Time");
        $[73] = t;
        $[74] = t39;
    } else {
        t39 = $[74];
    }
    let t40;
    if ($[75] !== t39) {
        t40 = /*#__PURE__*/ (0,jsx_runtime.jsx)(InputRow.Label, {
            unit: "s",
            children: t39
        });
        $[75] = t39;
        $[76] = t40;
    } else {
        t40 = $[76];
    }
    const t41 = metadata.SeriesTime || "";
    let t42;
    if ($[77] !== t41) {
        t42 = /*#__PURE__*/ (0,jsx_runtime.jsx)(InputRow.Input, {
            value: t41,
            onChange: _temp
        });
        $[77] = t41;
        $[78] = t42;
    } else {
        t42 = $[78];
    }
    let t43;
    if ($[79] !== t40 || $[80] !== t42) {
        t43 = /*#__PURE__*/ (0,jsx_runtime.jsxs)(InputRow, {
            children: [
                t40,
                t42
            ]
        });
        $[79] = t40;
        $[80] = t42;
        $[81] = t43;
    } else {
        t43 = $[81];
    }
    let t44;
    if ($[82] !== t) {
        t44 = t("Reload Data");
        $[82] = t;
        $[83] = t44;
    } else {
        t44 = $[83];
    }
    let t45;
    if ($[84] !== t44 || $[85] !== updateMetadata) {
        t45 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Button, {
            variant: "default",
            size: "sm",
            className: "self-end px-4",
            onClick: updateMetadata,
            children: t44
        });
        $[84] = t44;
        $[85] = updateMetadata;
        $[86] = t45;
    } else {
        t45 = $[86];
    }
    let t46;
    if ($[87] !== t14 || $[88] !== t20 || $[89] !== t26 || $[90] !== t32 || $[91] !== t38 || $[92] !== t43 || $[93] !== t45) {
        t46 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.PanelSection.Content, {
            children: /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                className: "bg-muted flex flex-col gap-3 p-2",
                children: [
                    t14,
                    t20,
                    t26,
                    t32,
                    t38,
                    t43,
                    t45
                ]
            })
        });
        $[87] = t14;
        $[88] = t20;
        $[89] = t26;
        $[90] = t32;
        $[91] = t38;
        $[92] = t43;
        $[93] = t45;
        $[94] = t46;
    } else {
        t46 = $[94];
    }
    let t47;
    if ($[95] !== t46 || $[96] !== t8) {
        t47 = /*#__PURE__*/ (0,jsx_runtime.jsx)(jsx_runtime.Fragment, {
            children: /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                className: "ohif-scrollbar flex min-h-0 flex-auto select-none flex-col justify-between overflow-auto",
                "data-cy": "petSUV-panel",
                children: /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                    className: "flex min-h-0 flex-1 flex-col bg-background text-base",
                    children: /*#__PURE__*/ (0,jsx_runtime.jsxs)(ui_next_src.PanelSection, {
                        defaultOpen: true,
                        children: [
                            t8,
                            t46
                        ]
                    })
                })
            })
        });
        $[95] = t46;
        $[96] = t8;
        $[97] = t47;
    } else {
        t47 = $[97];
    }
    return t47;
}
function _temp() {}

;// CONCATENATED MODULE: ../../extensions/tmtv/src/utils/handleROIThresholding.ts
const handleROIThresholding_handleROIThresholding = async ({ commandsManager, segmentationService })=>{
    const segmentations = segmentationService.getSegmentations();
    const tmtv = await commandsManager.run('calculateTMTV', {
        segmentations
    }); // add the tmtv to all the segment cachedStats, although it is a global
    // value but we don't have any other way to display it for now
    // Update all segmentations with the calculated TMTV
    segmentations.forEach((segmentation)=>{
        segmentation.cachedStats = {
            ...segmentation.cachedStats,
            tmtv
        };
        segmentationService.addOrUpdateSegmentation(segmentation);
    });
};

// EXTERNAL MODULE: ../core/src/utils/index.ts + 36 modules
var utils = __webpack_require__(40340);
;// CONCATENATED MODULE: ../../extensions/tmtv/src/Panels/PanelROIThresholdSegmentation/PanelROIThresholdExport.tsx








function PanelRoiThresholdSegmentation() {
    const $ = (0,compiler_runtime.c)(23);
    const { commandsManager, servicesManager } = (0,core_src.useSystem)();
    const { segmentationService } = servicesManager.services;
    const { segmentationsWithRepresentations: segmentationsInfo } = (0,src.useActiveViewportSegmentationRepresentations)();
    let t0;
    if ($[0] !== segmentationsInfo) {
        t0 = segmentationsInfo?.map(PanelROIThresholdExport_temp) || [];
        $[0] = segmentationsInfo;
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    const segmentationIds = t0;
    const segmentations = segmentationsInfo?.map(_temp2) || [];
    let t1;
    if ($[2] !== commandsManager || $[3] !== segmentationIds || $[4] !== segmentationService) {
        t1 = ()=>{
            const initialRun = async ()=>{
                for (const segmentationId of segmentationIds){
                    await handleROIThresholding_handleROIThresholding({
                        segmentationId,
                        commandsManager,
                        segmentationService
                    });
                }
            };
            initialRun();
        };
        $[2] = commandsManager;
        $[3] = segmentationIds;
        $[4] = segmentationService;
        $[5] = t1;
    } else {
        t1 = $[5];
    }
    let t2;
    if ($[6] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = [];
        $[6] = t2;
    } else {
        t2 = $[6];
    }
    (0,react.useEffect)(t1, t2);
    let t3;
    let t4;
    if ($[7] !== commandsManager || $[8] !== segmentationService) {
        t3 = ()=>{
            const debouncedHandleROIThresholding = (0,utils/* .debounce */.sg)(async (eventDetail)=>{
                const { segmentationId: segmentationId_0 } = eventDetail;
                await handleROIThresholding_handleROIThresholding({
                    segmentationId: segmentationId_0,
                    commandsManager,
                    segmentationService
                });
            }, 100);
            const dataModifiedCallback = (eventDetail_0)=>{
                debouncedHandleROIThresholding(eventDetail_0);
            };
            const dataModifiedSubscription = segmentationService.subscribe(segmentationService.EVENTS.SEGMENTATION_DATA_MODIFIED, dataModifiedCallback);
            return ()=>{
                dataModifiedSubscription.unsubscribe();
            };
        };
        t4 = [
            commandsManager,
            segmentationService
        ];
        $[7] = commandsManager;
        $[8] = segmentationService;
        $[9] = t3;
        $[10] = t4;
    } else {
        t3 = $[9];
        t4 = $[10];
    }
    (0,react.useEffect)(t3, t4);
    const stats = segmentationService.getSegmentationGroupStats(segmentationIds);
    const tmtvValue = stats?.tmtv;
    const handleExportCSV = ()=>{
        if (!segmentations.length) {
            return;
        }
        commandsManager.runCommand("exportTMTVReportCSV", {
            segmentations,
            tmtv: tmtvValue,
            config: {}
        });
    };
    const t5 = "mb-1 flex flex-col";
    const t6 = "invisible-scrollbar overflow-y-auto overflow-x-hidden";
    const t7 = "bg-popover flex items-baseline justify-between px-2 py-1";
    const t8 = "py-1";
    let t9;
    if ($[11] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = /*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
            className: "text-muted-foreground text-base font-bold uppercase",
            children: "TMTV: "
        });
        $[11] = t9;
    } else {
        t9 = $[11];
    }
    const t10 = "text-foreground";
    const t11 = tmtvValue ? `${tmtvValue.toFixed(3)} mL` : "";
    let t12;
    if ($[12] !== t11) {
        t12 = /*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
            className: t10,
            children: t11
        });
        $[12] = t11;
        $[13] = t12;
    } else {
        t12 = $[13];
    }
    let t13;
    if ($[14] !== t12 || $[15] !== t9) {
        t13 = /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            className: t8,
            children: [
                t9,
                t12
            ]
        });
        $[14] = t12;
        $[15] = t9;
        $[16] = t13;
    } else {
        t13 = $[16];
    }
    let t14;
    if ($[17] === Symbol.for("react.memo_cache_sentinel")) {
        t14 = /*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
            className: "pl-1",
            children: "CSV"
        });
        $[17] = t14;
    } else {
        t14 = $[17];
    }
    let t15;
    if ($[18] !== handleExportCSV) {
        t15 = /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            className: "flex items-center",
            children: /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Button, {
                dataCY: "exportTmtvCsvReport",
                size: "sm",
                variant: "ghost",
                onClick: handleExportCSV,
                children: t14
            })
        });
        $[18] = handleExportCSV;
        $[19] = t15;
    } else {
        t15 = $[19];
    }
    let t16;
    if ($[20] !== t13 || $[21] !== t15) {
        t16 = /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            className: t5,
            children: /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                className: t6,
                children: /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                    className: t7,
                    children: [
                        t13,
                        t15
                    ]
                })
            })
        });
        $[20] = t13;
        $[21] = t15;
        $[22] = t16;
    } else {
        t16 = $[22];
    }
    return t16;
}
function _temp2(info_0) {
    return info_0.segmentation;
}
function PanelROIThresholdExport_temp(info) {
    return info.segmentation.segmentationId;
}

;// CONCATENATED MODULE: ../../extensions/tmtv/src/Panels/PanelROIThresholdSegmentation/index.ts

/* export default */ var PanelROIThresholdSegmentation = (PanelRoiThresholdSegmentation);

;// CONCATENATED MODULE: ../../extensions/tmtv/src/Panels/index.tsx




// EXTERNAL MODULE: ../../extensions/default/src/index.ts + 165 modules
var default_src = __webpack_require__(8575);
;// CONCATENATED MODULE: ../../extensions/tmtv/src/Panels/PanelTMTV.tsx





function PanelTMTV(t0) {
    const $ = (0,compiler_runtime.c)(3);
    const { configuration } = t0;
    let t1;
    if ($[0] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = /*#__PURE__*/ (0,jsx_runtime.jsx)(PanelRoiThresholdSegmentation, {});
        $[0] = t1;
    } else {
        t1 = $[0];
    }
    let t2;
    if ($[1] !== configuration) {
        t2 = /*#__PURE__*/ (0,jsx_runtime.jsx)(jsx_runtime.Fragment, {
            children: /*#__PURE__*/ (0,jsx_runtime.jsx)(src.PanelSegmentation, {
                configuration: configuration,
                children: t1
            })
        });
        $[1] = configuration;
        $[2] = t2;
    } else {
        t2 = $[2];
    }
    return t2;
}

// EXTERNAL MODULE: ../i18n/src/index.js + 288 modules
var i18n_src = __webpack_require__(54887);
;// CONCATENATED MODULE: ../../extensions/tmtv/src/getPanelModule.tsx






function getPanelModule({ commandsManager, extensionManager, servicesManager }) {
    const { toolbarService } = servicesManager.services;
    const wrappedPanelPetSuv = ()=>{
        return /*#__PURE__*/ (0,jsx_runtime.jsx)(PanelPetSUV, {});
    };
    const wrappedROIThresholdToolbox = ()=>{
        return /*#__PURE__*/ (0,jsx_runtime.jsx)(default_src.Toolbox, {
            buttonSectionId: toolbarService.sections.roiThresholdToolbox,
            title: i18n_src["default"].t('ROIThresholdConfiguration:Threshold Tools')
        });
    };
    const wrappedROIThresholdExport = ()=>{
        return /*#__PURE__*/ (0,jsx_runtime.jsx)(PanelROIThresholdSegmentation, {});
    };
    const wrappedPanelTMTV = ()=>{
        return /*#__PURE__*/ (0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
            children: [
                /*#__PURE__*/ (0,jsx_runtime.jsx)(default_src.Toolbox, {
                    buttonSectionId: toolbarService.sections.roiThresholdToolbox,
                    title: i18n_src["default"].t('ROIThresholdConfiguration:Threshold Tools')
                }),
                /*#__PURE__*/ (0,jsx_runtime.jsx)(PanelTMTV, {
                    commandsManager: commandsManager,
                    servicesManager: servicesManager
                })
            ]
        });
    };
    return [
        {
            name: 'petSUV',
            iconName: 'tab-patient-info',
            iconLabel: 'Patient Info',
            label: 'Patient Info',
            component: wrappedPanelPetSuv
        },
        {
            name: 'tmtv',
            iconName: 'tab-segmentation',
            iconLabel: 'Segmentation',
            component: wrappedPanelTMTV
        },
        {
            name: 'tmtvBox',
            iconName: 'tab-segmentation',
            iconLabel: 'Segmentation',
            label: 'Segmentation Toolbox',
            component: wrappedROIThresholdToolbox
        },
        {
            name: 'tmtvExport',
            iconName: 'tab-segmentation',
            iconLabel: 'Segmentation',
            label: 'Segmentation Export',
            component: wrappedROIThresholdExport
        }
    ];
}
/* export default */ var src_getPanelModule = (getPanelModule);

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/index.js
var esm = __webpack_require__(17819);
;// CONCATENATED MODULE: ../../extensions/tmtv/src/utils/measurementServiceMappings/constants/supportedTools.js
/* export default */ var supportedTools = ([
    'RectangleROIStartEndThreshold',
    'CircleROIStartEndThreshold'
]);

;// CONCATENATED MODULE: ../../extensions/tmtv/src/utils/measurementServiceMappings/RectangleROIStartEndThreshold.js


const RectangleROIStartEndThreshold_RectangleROIStartEndThreshold = {
    toAnnotation: (measurement, definition)=>{},
    /**
   * Maps cornerstone annotation event data to measurement service format.
   *
   * @param {Object} cornerstone Cornerstone event data
   * @return {Measurement} Measurement instance
   */ toMeasurement: (csToolsEventDetail, displaySetService, cornerstoneViewportService)=>{
        const { annotation, viewportId } = csToolsEventDetail;
        const { metadata, data, annotationUID } = annotation;
        if (!metadata || !data) {
            console.warn('Length tool: Missing metadata or data');
            return null;
        }
        const { toolName, referencedImageId, FrameOfReferenceUID } = metadata;
        const validToolType = supportedTools.includes(toolName);
        if (!validToolType) {
            throw new Error('Tool not supported');
        }
        const { SOPInstanceUID, SeriesInstanceUID, StudyInstanceUID } = (0,src.getSOPInstanceAttributes)(referencedImageId, cornerstoneViewportService, viewportId);
        let displaySet;
        if (SOPInstanceUID) {
            displaySet = displaySetService.getDisplaySetForSOPInstanceUID(SOPInstanceUID, SeriesInstanceUID);
        } else {
            displaySet = displaySetService.getDisplaySetsForSeries(SeriesInstanceUID);
        }
        return {
            uid: annotationUID,
            SOPInstanceUID,
            FrameOfReferenceUID,
            metadata,
            referenceSeriesUID: SeriesInstanceUID,
            referenceStudyUID: StudyInstanceUID,
            toolName: metadata.toolName,
            displaySetInstanceUID: displaySet.displaySetInstanceUID,
            label: metadata.label,
            data: data.cachedStats,
            type: 'RectangleROIStartEndThreshold'
        };
    }
};
/* export default */ var measurementServiceMappings_RectangleROIStartEndThreshold = (RectangleROIStartEndThreshold_RectangleROIStartEndThreshold);

;// CONCATENATED MODULE: ../../extensions/tmtv/src/utils/measurementServiceMappings/CircleROIStartEndThreshold.js


const CircleROIStartEndThreshold_CircleROIStartEndThreshold = {
    toAnnotation: (measurement, definition)=>{},
    /**
   * Maps cornerstone annotation event data to measurement service format.
   *
   * @param {Object} cornerstone Cornerstone event data
   * @return {Measurement} Measurement instance
   */ toMeasurement: (csToolsEventDetail, displaySetService, cornerstoneViewportService)=>{
        const { annotation, viewportId } = csToolsEventDetail;
        const { metadata, data, annotationUID } = annotation;
        if (!metadata || !data) {
            console.warn('Length tool: Missing metadata or data');
            return null;
        }
        const { toolName, referencedImageId, FrameOfReferenceUID } = metadata;
        const validToolType = supportedTools.includes(toolName);
        if (!validToolType) {
            throw new Error('Tool not supported');
        }
        const { SOPInstanceUID, SeriesInstanceUID, StudyInstanceUID } = (0,src.getSOPInstanceAttributes)(referencedImageId, cornerstoneViewportService, viewportId);
        let displaySet;
        if (SOPInstanceUID) {
            displaySet = displaySetService.getDisplaySetForSOPInstanceUID(SOPInstanceUID, SeriesInstanceUID);
        } else {
            displaySet = displaySetService.getDisplaySetsForSeries(SeriesInstanceUID);
        }
        const { cachedStats } = data;
        return {
            uid: annotationUID,
            SOPInstanceUID,
            FrameOfReferenceUID,
            metadata,
            referenceSeriesUID: SeriesInstanceUID,
            referenceStudyUID: StudyInstanceUID,
            toolName: metadata.toolName,
            displaySetInstanceUID: displaySet.displaySetInstanceUID,
            label: metadata.label,
            data: data.cachedStats,
            type: 'CircleROIStartEndThreshold' // getReport,
        };
    }
};
/* export default */ var measurementServiceMappings_CircleROIStartEndThreshold = (CircleROIStartEndThreshold_CircleROIStartEndThreshold);

;// CONCATENATED MODULE: ../../extensions/tmtv/src/utils/measurementServiceMappings/measurementServiceMappingsFactory.js


const measurementServiceMappingsFactory = (measurementService, displaySetService, cornerstoneViewportService)=>{
    return {
        RectangleROIStartEndThreshold: {
            toAnnotation: measurementServiceMappings_RectangleROIStartEndThreshold.toAnnotation,
            toMeasurement: (csToolsAnnotation)=>measurementServiceMappings_RectangleROIStartEndThreshold.toMeasurement(csToolsAnnotation, displaySetService, cornerstoneViewportService),
            matchingCriteria: [
                {
                    valueType: measurementService.VALUE_TYPES.ROI_THRESHOLD_MANUAL
                }
            ]
        },
        CircleROIStartEndThreshold: {
            toAnnotation: measurementServiceMappings_CircleROIStartEndThreshold.toAnnotation,
            toMeasurement: (csToolsAnnotation)=>measurementServiceMappings_CircleROIStartEndThreshold.toMeasurement(csToolsAnnotation, displaySetService, cornerstoneViewportService),
            matchingCriteria: [
                {
                    valueType: measurementService.VALUE_TYPES.ROI_THRESHOLD_MANUAL
                }
            ]
        }
    };
};
/* export default */ var measurementServiceMappings_measurementServiceMappingsFactory = (measurementServiceMappingsFactory);

;// CONCATENATED MODULE: ../../extensions/tmtv/src/init.js



const { CORNERSTONE_3D_TOOLS_SOURCE_NAME, CORNERSTONE_3D_TOOLS_SOURCE_VERSION } = src.Enums; /**
 *
 * @param {Object} servicesManager
 * @param {Object} configuration
 * @param {Object|Array} configuration.csToolsConfig
 */ 
function init({ servicesManager }) {
    const { measurementService, displaySetService, cornerstoneViewportService } = servicesManager.services;
    (0,esm.addTool)(esm.RectangleROIStartEndThresholdTool);
    (0,esm.addTool)(esm.CircleROIStartEndThresholdTool);
    const { RectangleROIStartEndThreshold, CircleROIStartEndThreshold } = measurementServiceMappings_measurementServiceMappingsFactory(measurementService, displaySetService, cornerstoneViewportService);
    const csTools3DVer1MeasurementSource = measurementService.getSource(CORNERSTONE_3D_TOOLS_SOURCE_NAME, CORNERSTONE_3D_TOOLS_SOURCE_VERSION);
    measurementService.addMapping(csTools3DVer1MeasurementSource, 'RectangleROIStartEndThreshold', RectangleROIStartEndThreshold.matchingCriteria, RectangleROIStartEndThreshold.toAnnotation, RectangleROIStartEndThreshold.toMeasurement);
    measurementService.addMapping(csTools3DVer1MeasurementSource, 'CircleROIStartEndThreshold', CircleROIStartEndThreshold.matchingCriteria, CircleROIStartEndThreshold.toAnnotation, CircleROIStartEndThreshold.toMeasurement);
}

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/index.js
var dist_esm = __webpack_require__(62721);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/utils/dist/esm/index.js
var utils_dist_esm = __webpack_require__(20325);
;// CONCATENATED MODULE: ../../extensions/tmtv/src/utils/getThresholdValue.ts


function getRoiStats(displaySet, annotations) {
    const { imageIds } = displaySet;
    const ptVolumeInfo = dist_esm.cache.getVolumeContainingImageId(imageIds[0]);
    if (!ptVolumeInfo) {
        throw new Error('No volume found for display set');
    }
    const { volume } = ptVolumeInfo;
    const { voxelManager } = volume; // Todo: add support for other strategies
    const { fn, baseValue } = _getStrategyFn('max');
    let value = baseValue;
    const boundsIJK = esm.utilities.rectangleROITool.getBoundsIJKFromRectangleAnnotations(annotations, volume); // Use the voxelManager's forEach method to iterate over the bounds
    voxelManager.forEach(({ value: voxelValue })=>{
        value = fn(voxelValue, value);
    }, {
        boundsIJK
    });
    return value;
}
function getThresholdValues(annotationUIDs, ptDisplaySet, config) {
    if (config.strategy === 'range') {
        return {
            ptLower: Number(config.ptLower),
            ptUpper: Number(config.ptUpper),
            ctLower: Number(config.ctLower),
            ctUpper: Number(config.ctUpper)
        };
    }
    const { weight } = config;
    const annotations = annotationUIDs.map((annotationUID)=>esm.annotation.state.getAnnotation(annotationUID));
    const ptValue = getRoiStats(ptDisplaySet, annotations);
    return {
        ctLower: -Infinity,
        ctUpper: +Infinity,
        ptLower: weight * ptValue,
        ptUpper: +Infinity
    };
}
function _getStrategyFn(statistic) {
    const baseValue = -Infinity;
    const fn = (number, maxValue)=>{
        if (number > maxValue) {
            maxValue = number;
        }
        return maxValue;
    };
    return {
        fn,
        baseValue
    };
}
/* export default */ var getThresholdValue = (getThresholdValues);

;// CONCATENATED MODULE: ../../extensions/tmtv/src/utils/createAndDownloadTMTVReport.js

const { downloadCsv } = core_src.utils;
function createAndDownloadTMTVReport(segReport, additionalReportRows, options = {}) {
    const firstReport = segReport[Object.keys(segReport)[0]];
    const columns = Object.keys(firstReport);
    const csv = [
        columns.map((column)=>column.toLowerCase().startsWith('namedstats_') ? column.substring(11) : column).join(',')
    ];
    Object.values(segReport).forEach((segmentation)=>{
        const row = [];
        columns.forEach((column)=>{
            row.push(segmentation[column] && typeof segmentation[column] === 'object' ? Array.isArray(segmentation[column]) ? segmentation[column].join(' ') : segmentation[column].value && Array.isArray(segmentation[column].value) ? segmentation[column].value.join(' ') : segmentation[column].value ?? segmentation[column] : segmentation[column]);
        });
        csv.push(row.join(','));
    });
    csv.push('');
    csv.push('');
    csv.push('');
    csv.push(`Patient ID,${firstReport.PatientID}`);
    csv.push(`Study Date,${firstReport.StudyDate}`);
    csv.push('');
    additionalReportRows.forEach(({ key, value: values })=>{
        const temp = [];
        temp.push(`${key}`);
        Object.keys(values).forEach((k)=>{
            temp.push(`${k}`);
            temp.push(`${values[k]}`);
        });
        csv.push(temp.join(','));
    });
    downloadCsv(csv.join('\n'), {
        filename: options.filename ?? `${firstReport.PatientID}_tmtv.csv`
    });
}

// EXTERNAL MODULE: ../../node_modules/dcmjs/index.mjs
var dcmjs = __webpack_require__(60593);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/index.js + 80 modules
var adapters_dist_esm = __webpack_require__(98850);
;// CONCATENATED MODULE: ../../extensions/tmtv/src/utils/dicomRTAnnotationExport/RTStructureSet/dicomRTAnnotationExport.js



const { datasetToBlob } = dcmjs["default"].data;
const metadataProvider = core_src.classes.MetadataProvider;
function dicomRTAnnotationExport(annotations) {
    const dataset = adapters_dist_esm/* .adaptersRT.Cornerstone3D.RTSS.generateRTSSFromAnnotations */.f_.Cornerstone3D.RTSS.generateRTSSFromAnnotations(annotations, metadataProvider, core_src.DicomMetadataStore);
    const reportBlob = datasetToBlob(dataset); //Create a URL for the binary.
    var objectUrl = URL.createObjectURL(reportBlob);
    window.location.assign(objectUrl);
}

;// CONCATENATED MODULE: ../../extensions/tmtv/src/utils/dicomRTAnnotationExport/RTStructureSet/index.js

/* export default */ var RTStructureSet = (dicomRTAnnotationExport);

;// CONCATENATED MODULE: ../../extensions/tmtv/src/commandsModule.ts












const { SegmentationRepresentations } = esm.Enums;
const { formatPN } = core_src.utils;
const commandsModule_metadataProvider = core_src.classes.MetadataProvider;
const ROI_THRESHOLD_MANUAL_TOOL_IDS = [
    'RectangleROIStartEndThreshold',
    'RectangleROIThreshold',
    'CircleROIStartEndThreshold'
];
const commandsModule = ({ servicesManager, commandsManager, extensionManager })=>{
    const { viewportGridService, uiNotificationService, displaySetService, hangingProtocolService, toolGroupService, cornerstoneViewportService, segmentationService } = servicesManager.services;
    const utilityModule = extensionManager.getModuleEntry('@ohif/extension-cornerstone.utilityModule.common');
    const { getEnabledElement } = utilityModule.exports;
    function _getActiveViewportsEnabledElement() {
        const { activeViewportId } = viewportGridService.getState();
        const { element } = getEnabledElement(activeViewportId) || {};
        const enabledElement = dist_esm.getEnabledElement(element);
        return enabledElement;
    }
    function _getAnnotationsSelectedByToolNames(toolNames) {
        return toolNames.reduce((allAnnotationUIDs, toolName)=>{
            const annotationUIDs = esm.annotation.selection.getAnnotationsSelectedByToolName(toolName);
            return allAnnotationUIDs.concat(annotationUIDs);
        }, []);
    }
    const actions = {
        getMatchingPTDisplaySet: ({ viewportMatchDetails })=>{
            // the correct PT. For future, we should have a way to filter out the PTs
            // that are in the viewer layout (but then we have the problem of the attenuation
            // corrected PT vs the non-attenuation correct PT)
            let ptDisplaySet = null;
            for (const [, viewportDetails] of viewportMatchDetails){
                const { displaySetsInfo } = viewportDetails;
                const displaySets = displaySetsInfo.map(({ displaySetInstanceUID })=>displaySetService.getDisplaySetByUID(displaySetInstanceUID));
                if (!displaySets || displaySets.length === 0) {
                    continue;
                }
                ptDisplaySet = displaySets.find((displaySet)=>displaySet.Modality === 'PT');
                if (ptDisplaySet) {
                    break;
                }
            }
            return ptDisplaySet;
        },
        getPTMetadata: ({ ptDisplaySet })=>{
            const dataSource = extensionManager.getDataSources()[0];
            const imageIds = dataSource.getImageIdsForDisplaySet(ptDisplaySet);
            const firstImageId = imageIds[0];
            const instance = commandsModule_metadataProvider.get('instance', firstImageId);
            if (instance.Modality !== 'PT') {
                return;
            } // One item object, or a plain object (no [0]) after an SUV panel edit
            const radiopharmaceuticalInfo = (0,utils_dist_esm.asArray)(instance.RadiopharmaceuticalInformationSequence)[0];
            const metadata = {
                SeriesTime: instance.SeriesTime,
                Modality: instance.Modality,
                PatientSex: instance.PatientSex,
                PatientWeight: instance.PatientWeight,
                RadiopharmaceuticalInformationSequence: {
                    RadionuclideTotalDose: radiopharmaceuticalInfo.RadionuclideTotalDose,
                    RadionuclideHalfLife: radiopharmaceuticalInfo.RadionuclideHalfLife,
                    RadiopharmaceuticalStartTime: radiopharmaceuticalInfo.RadiopharmaceuticalStartTime,
                    RadiopharmaceuticalStartDateTime: radiopharmaceuticalInfo.RadiopharmaceuticalStartDateTime
                }
            };
            return metadata;
        },
        createNewLabelmapFromPT: async ({ label })=>{
            // using volumeLoader.createAndCacheDerivedVolume.
            const { viewportMatchDetails } = hangingProtocolService.getMatchDetails();
            const ptDisplaySet = actions.getMatchingPTDisplaySet({
                viewportMatchDetails
            });
            let withPTViewportId = null;
            for (const [viewportId, { displaySetsInfo }] of viewportMatchDetails.entries()){
                const isPT = displaySetsInfo.some(({ displaySetInstanceUID })=>displaySetInstanceUID === ptDisplaySet.displaySetInstanceUID);
                if (isPT) {
                    withPTViewportId = viewportId;
                    break;
                }
            }
            if (!ptDisplaySet) {
                uiNotificationService.error('No matching PT display set found');
                return;
            }
            const currentSegmentations = segmentationService.getSegmentationRepresentations(withPTViewportId);
            const displaySet = displaySetService.getDisplaySetByUID(ptDisplaySet.displaySetInstanceUID);
            const segmentationId = await segmentationService.createLabelmapForDisplaySet(displaySet, {
                label: `Segmentation ${currentSegmentations.length + 1}`,
                labelIsGenerated: true,
                segments: {
                    1: {
                        label: `${i18n_src["default"].t('Segment')} 1`,
                        active: true
                    }
                }
            });
            segmentationService.addSegmentationRepresentation(withPTViewportId, {
                segmentationId
            });
            return segmentationId;
        },
        thresholdSegmentationByRectangleROITool: ({ segmentationId, config, segmentIndex })=>{
            const segmentation = esm.segmentation.state.getSegmentation(segmentationId);
            const { representationData } = segmentation;
            const { displaySetMatchDetails: matchDetails } = hangingProtocolService.getMatchDetails();
            const ctDisplaySetMatch = matchDetails.get('ctDisplaySet');
            const ptDisplaySetMatch = matchDetails.get('ptDisplaySet');
            const ctDisplaySet = displaySetService.getDisplaySetByUID(ctDisplaySetMatch.displaySetInstanceUID);
            const ptDisplaySet = displaySetService.getDisplaySetByUID(ptDisplaySetMatch.displaySetInstanceUID);
            const { volumeId: segVolumeId } = representationData[SegmentationRepresentations.Labelmap];
            const labelmapVolume = dist_esm.cache.getVolume(segVolumeId);
            const annotationUIDs = _getAnnotationsSelectedByToolNames(ROI_THRESHOLD_MANUAL_TOOL_IDS);
            if (annotationUIDs.length === 0) {
                uiNotificationService.show({
                    title: 'Commands Module',
                    message: 'No ROIThreshold Tool is Selected',
                    type: 'error'
                });
                return;
            }
            const { ptLower, ptUpper, ctLower, ctUpper } = getThresholdValue(annotationUIDs, ptDisplaySet, config);
            const { imageIds: ptImageIds } = ptDisplaySet;
            const ptVolumeInfo = dist_esm.cache.getVolumeContainingImageId(ptImageIds[0]);
            if (!ptVolumeInfo) {
                uiNotificationService.error('No PT volume found');
                return;
            }
            const { imageIds: ctImageIds } = ctDisplaySet;
            const ctVolumeInfo = dist_esm.cache.getVolumeContainingImageId(ctImageIds[0]);
            if (!ctVolumeInfo) {
                uiNotificationService.error('No CT volume found');
                return;
            }
            const ptVolume = ptVolumeInfo.volume;
            const ctVolume = ctVolumeInfo.volume;
            return esm.utilities.segmentation.rectangleROIThresholdVolumeByRange(annotationUIDs, labelmapVolume, [
                {
                    volume: ptVolume,
                    lower: ptLower,
                    upper: ptUpper
                },
                {
                    volume: ctVolume,
                    lower: ctLower,
                    upper: ctUpper
                }
            ], {
                overwrite: true,
                segmentIndex,
                segmentationId
            });
        },
        calculateTMTV: async ({ segmentations })=>{
            const segmentationIds = segmentations.map((segmentation)=>segmentation.segmentationId);
            const stats = await esm.utilities.segmentation.computeMetabolicStats({
                segmentationIds,
                segmentIndex: 1
            });
            segmentationService.setSegmentationGroupStats(segmentationIds, stats);
            return stats;
        },
        exportTMTVReportCSV: async ({ segmentations, tmtv, config, options })=>{
            const segReport = commandsManager.runCommand('getSegmentationCSVReport', {
                segmentations
            });
            let total_tlg = 0;
            for(const segmentationId in segReport){
                const report = segReport[segmentationId];
                const tlg = report['namedStats_lesionGlycolysis'];
                total_tlg += tlg.value;
            }
            const additionalReportRows = [
                {
                    key: 'Total Lesion Glycolysis',
                    value: {
                        tlg: total_tlg.toFixed(4)
                    }
                },
                {
                    key: 'Threshold Configuration',
                    value: {
                        ...config
                    }
                }
            ];
            if (tmtv !== undefined) {
                additionalReportRows.unshift({
                    key: 'Total Metabolic Tumor Volume',
                    value: {
                        tmtv
                    }
                });
            }
            createAndDownloadTMTVReport(segReport, additionalReportRows, options);
        },
        setStartSliceForROIThresholdTool: ()=>{
            const { viewport } = _getActiveViewportsEnabledElement(); // Native ("next") viewports have no getCamera; the slice-center focal point
            // comes from the view reference. Bridged so both lanes work.
            const focalPoint = (0,src.getViewportFocalPoint)(viewport); // Native viewports may not resolve a focal point; writing undefined into the
            // annotation would invalidate its ROI-threshold coordinates.
            if (!focalPoint) {
                return;
            }
            const selectedAnnotationUIDs = _getAnnotationsSelectedByToolNames(ROI_THRESHOLD_MANUAL_TOOL_IDS);
            const annotationUID = selectedAnnotationUIDs[0];
            const annotation = esm.annotation.state.getAnnotation(annotationUID); // set the current focal point
            annotation.data.startCoordinate = focalPoint; // IMPORTANT: invalidate the toolData for the cached stat to get updated
            // and re-calculate the projection points
            annotation.invalidated = true;
            viewport.render();
        },
        setEndSliceForROIThresholdTool: ()=>{
            const { viewport } = _getActiveViewportsEnabledElement();
            const selectedAnnotationUIDs = _getAnnotationsSelectedByToolNames(ROI_THRESHOLD_MANUAL_TOOL_IDS);
            const annotationUID = selectedAnnotationUIDs[0];
            const annotation = esm.annotation.state.getAnnotation(annotationUID); // get the current focal point (bridged: native viewports use the view reference)
            const focalPointToEnd = (0,src.getViewportFocalPoint)(viewport);
            if (!focalPointToEnd) {
                return;
            }
            annotation.data.endCoordinate = focalPointToEnd; // IMPORTANT: invalidate the toolData for the cached stat to get updated
            // and re-calculate the projection points
            annotation.invalidated = true;
            viewport.render();
        },
        createTMTVRTReport: ()=>{
            const stateManager = esm.annotation.state.getAnnotationManager();
            const annotations = [];
            Object.keys(stateManager.annotations).forEach((frameOfReferenceUID)=>{
                const forAnnotations = stateManager.annotations[frameOfReferenceUID];
                const ROIAnnotations = ROI_THRESHOLD_MANUAL_TOOL_IDS.reduce((annotations, toolName)=>[
                        ...annotations,
                        ...forAnnotations[toolName] ?? []
                    ], []);
                annotations.push(...ROIAnnotations);
            });
            commandsManager.runCommand('exportRTReportForAnnotations', {
                annotations
            });
        },
        getSegmentationCSVReport: ({ segmentations })=>{
            if (!segmentations || !segmentations.length) {
                segmentations = segmentationService.getSegmentations();
            }
            const report = {};
            for (const segmentation of segmentations){
                const { label, segmentationId, representationData } = segmentation;
                const id = segmentationId;
                const segReport = {
                    id,
                    label
                };
                if (!representationData) {
                    report[id] = segReport;
                    continue;
                }
                const { cachedStats } = segmentation.segments[1] || {}; // Assuming we want stats from the first segment
                if (cachedStats) {
                    Object.entries(cachedStats).forEach(([key, value])=>{
                        if (typeof value !== 'object') {
                            segReport[key] = value;
                        } else {
                            Object.entries(value).forEach(([subKey, subValue])=>{
                                const newKey = `${key}_${subKey}`;
                                segReport[newKey] = subValue;
                            });
                        }
                    });
                }
                const labelmapVolume = segmentation.representationData[SegmentationRepresentations.Labelmap];
                if (!labelmapVolume) {
                    report[id] = segReport;
                    continue;
                }
                const referencedVolume = esm.utilities.segmentation.getReferenceVolumeForSegmentation(segmentationId);
                if (!referencedVolume) {
                    report[id] = segReport;
                    continue;
                }
                if (!referencedVolume.imageIds || !referencedVolume.imageIds.length) {
                    report[id] = segReport;
                    continue;
                }
                const firstImageId = referencedVolume.imageIds[0];
                const instance = core_src["default"].classes.MetadataProvider.get('instance', firstImageId);
                if (!instance) {
                    report[id] = segReport;
                    continue;
                }
                report[id] = {
                    ...segReport,
                    PatientID: instance.PatientID ?? '000000',
                    PatientName: formatPN(instance.PatientName),
                    StudyInstanceUID: instance.StudyInstanceUID,
                    SeriesInstanceUID: instance.SeriesInstanceUID,
                    StudyDate: instance.StudyDate
                };
            }
            return report;
        },
        exportRTReportForAnnotations: ({ annotations })=>{
            RTStructureSet(annotations);
        },
        setFusionPTColormap: ({ toolGroupId, colormap })=>{
            const toolGroup = toolGroupService.getToolGroup(toolGroupId);
            if (!toolGroup) {
                return;
            }
            const { viewportMatchDetails } = hangingProtocolService.getMatchDetails();
            const ptDisplaySet = actions.getMatchingPTDisplaySet({
                viewportMatchDetails
            });
            if (!ptDisplaySet) {
                return;
            }
            const fusionViewportIds = toolGroup.getViewportIds();
            const viewports = [];
            fusionViewportIds.forEach((viewportId)=>{
                commandsManager.runCommand('setViewportColormap', {
                    viewportId,
                    displaySetInstanceUID: ptDisplaySet.displaySetInstanceUID,
                    colormap: {
                        name: colormap
                    }
                });
                viewports.push(cornerstoneViewportService.getCornerstoneViewport(viewportId));
            });
            viewports.forEach((viewport)=>{
                viewport.render();
            });
        }
    };
    const definitions = {
        setEndSliceForROIThresholdTool: {
            commandFn: actions.setEndSliceForROIThresholdTool
        },
        setStartSliceForROIThresholdTool: {
            commandFn: actions.setStartSliceForROIThresholdTool
        },
        getMatchingPTDisplaySet: {
            commandFn: actions.getMatchingPTDisplaySet
        },
        getPTMetadata: {
            commandFn: actions.getPTMetadata
        },
        createNewLabelmapFromPT: {
            commandFn: actions.createNewLabelmapFromPT
        },
        thresholdSegmentationByRectangleROITool: {
            commandFn: actions.thresholdSegmentationByRectangleROITool
        },
        calculateTMTV: {
            commandFn: actions.calculateTMTV
        },
        exportTMTVReportCSV: {
            commandFn: actions.exportTMTVReportCSV
        },
        createTMTVRTReport: {
            commandFn: actions.createTMTVRTReport
        },
        getSegmentationCSVReport: {
            commandFn: actions.getSegmentationCSVReport
        },
        exportRTReportForAnnotations: {
            commandFn: actions.exportRTReportForAnnotations
        },
        setFusionPTColormap: {
            commandFn: actions.setFusionPTColormap
        }
    };
    return {
        actions,
        definitions,
        defaultContext: 'TMTV:CORNERSTONE'
    };
};
/* export default */ var src_commandsModule = (commandsModule);

;// CONCATENATED MODULE: ../../extensions/tmtv/src/Panels/PanelROIThresholdSegmentation/ROIThresholdConfiguration.tsx





const ROI_STAT = 'roi_stat';
const RANGE = 'range';
function ROIThresholdConfiguration(t0) {
    const $ = (0,compiler_runtime.c)(67);
    const { config, dispatch, runCommand } = t0;
    const { t } = (0,es.useTranslation)("ROIThresholdConfiguration");
    let t1;
    if ($[0] !== t) {
        t1 = t("Max");
        $[0] = t;
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    let t2;
    if ($[2] !== t) {
        t2 = t("Max");
        $[2] = t;
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    let t3;
    if ($[4] !== t1 || $[5] !== t2) {
        t3 = {
            value: ROI_STAT,
            label: t1,
            placeHolder: t2
        };
        $[4] = t1;
        $[5] = t2;
        $[6] = t3;
    } else {
        t3 = $[6];
    }
    let t4;
    if ($[7] !== t) {
        t4 = t("Range");
        $[7] = t;
        $[8] = t4;
    } else {
        t4 = $[8];
    }
    let t5;
    if ($[9] !== t) {
        t5 = t("Range");
        $[9] = t;
        $[10] = t5;
    } else {
        t5 = $[10];
    }
    let t6;
    if ($[11] !== t4 || $[12] !== t5) {
        t6 = {
            value: RANGE,
            label: t4,
            placeHolder: t5
        };
        $[11] = t4;
        $[12] = t5;
        $[13] = t6;
    } else {
        t6 = $[13];
    }
    let t7;
    if ($[14] !== t3 || $[15] !== t6) {
        t7 = [
            t3,
            t6
        ];
        $[14] = t3;
        $[15] = t6;
        $[16] = t7;
    } else {
        t7 = $[16];
    }
    const options = t7;
    let t8;
    if ($[17] !== dispatch) {
        t8 = (e)=>{
            let value = e.target.value;
            if (value === ".") {
                value = "0.";
            }
            if (isNaN(Number(value)) || Number(value) < 0 || Number(value) > 1) {
                return;
            }
            dispatch({
                type: "setWeight",
                payload: {
                    weight: value
                }
            });
        };
        $[17] = dispatch;
        $[18] = t8;
    } else {
        t8 = $[18];
    }
    const handlePercentageOfMaxSUVChange = t8;
    let t9;
    if ($[19] !== dispatch) {
        t9 = (value_0)=>{
            dispatch({
                type: "setStrategy",
                payload: {
                    strategy: value_0
                }
            });
        };
        $[19] = dispatch;
        $[20] = t9;
    } else {
        t9 = $[20];
    }
    const t10 = options.find((option)=>option.value === config.strategy)?.placeHolder;
    let t11;
    if ($[21] !== t10) {
        t11 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.SelectTrigger, {
            className: "w-full",
            children: /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.SelectValue, {
                placeholder: t10
            })
        });
        $[21] = t10;
        $[22] = t11;
    } else {
        t11 = $[22];
    }
    let t12;
    if ($[23] !== options) {
        t12 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.SelectContent, {
            className: "",
            children: options.map(ROIThresholdConfiguration_temp)
        });
        $[23] = options;
        $[24] = t12;
    } else {
        t12 = $[24];
    }
    let t13;
    if ($[25] !== config.strategy || $[26] !== t11 || $[27] !== t12 || $[28] !== t9) {
        t13 = /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            className: "flex min-w-0 flex-1 flex-col",
            children: /*#__PURE__*/ (0,jsx_runtime.jsxs)(ui_next_src.Select, {
                value: config.strategy,
                onValueChange: t9,
                children: [
                    t11,
                    t12
                ]
            })
        });
        $[25] = config.strategy;
        $[26] = t11;
        $[27] = t12;
        $[28] = t9;
        $[29] = t13;
    } else {
        t13 = $[29];
    }
    let t14;
    if ($[30] !== runCommand) {
        t14 = ()=>runCommand("setStartSliceForROIThresholdTool");
        $[30] = runCommand;
        $[31] = t14;
    } else {
        t14 = $[31];
    }
    let t15;
    if ($[32] !== t) {
        t15 = t("Start");
        $[32] = t;
        $[33] = t15;
    } else {
        t15 = $[33];
    }
    let t16;
    if ($[34] !== t14 || $[35] !== t15) {
        t16 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Button, {
            variant: "secondary",
            onClick: t14,
            children: t15
        });
        $[34] = t14;
        $[35] = t15;
        $[36] = t16;
    } else {
        t16 = $[36];
    }
    let t17;
    if ($[37] !== runCommand) {
        t17 = ()=>runCommand("setEndSliceForROIThresholdTool");
        $[37] = runCommand;
        $[38] = t17;
    } else {
        t17 = $[38];
    }
    let t18;
    if ($[39] !== t) {
        t18 = t("End");
        $[39] = t;
        $[40] = t18;
    } else {
        t18 = $[40];
    }
    let t19;
    if ($[41] !== t17 || $[42] !== t18) {
        t19 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Button, {
            variant: "secondary",
            onClick: t17,
            children: t18
        });
        $[41] = t17;
        $[42] = t18;
        $[43] = t19;
    } else {
        t19 = $[43];
    }
    let t20;
    if ($[44] !== t16 || $[45] !== t19) {
        t20 = /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            className: "flex-shrink-0",
            children: /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                className: "flex justify-end space-x-2",
                children: [
                    t16,
                    t19
                ]
            })
        });
        $[44] = t16;
        $[45] = t19;
        $[46] = t20;
    } else {
        t20 = $[46];
    }
    let t21;
    if ($[47] !== t13 || $[48] !== t20) {
        t21 = /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            className: "flex items-end space-x-3",
            children: [
                t13,
                t20
            ]
        });
        $[47] = t13;
        $[48] = t20;
        $[49] = t21;
    } else {
        t21 = $[49];
    }
    let t22;
    if ($[50] !== config.strategy || $[51] !== config.weight || $[52] !== handlePercentageOfMaxSUVChange || $[53] !== t) {
        t22 = config.strategy === ROI_STAT && /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            className: "mr-0",
            children: [
                /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                    className: "mb-2",
                    children: /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Label, {
                        children: t("Percentage of Max SUV")
                    })
                }),
                /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Input, {
                    "data-cy": "percentage-of-max-suv-input",
                    className: "w-full",
                    type: "text",
                    value: config.weight,
                    onChange: handlePercentageOfMaxSUVChange
                })
            ]
        });
        $[50] = config.strategy;
        $[51] = config.weight;
        $[52] = handlePercentageOfMaxSUVChange;
        $[53] = t;
        $[54] = t22;
    } else {
        t22 = $[54];
    }
    let t23;
    if ($[55] !== config.ctLower || $[56] !== config.ctUpper || $[57] !== config.ptLower || $[58] !== config.ptUpper || $[59] !== config.strategy || $[60] !== dispatch || $[61] !== t) {
        t23 = config.strategy !== ROI_STAT && /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            className: "mr-2 text-sm",
            children: /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                className: "flex flex-col space-y-2",
                children: [
                    /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Label, {
                        children: t("Lower & Upper Ranges")
                    }),
                    /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                        className: "flex items-center",
                        children: [
                            /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                                className: "w-10 text-left",
                                children: /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Label, {
                                    children: "CT"
                                })
                            }),
                            /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                                className: "flex flex-1 space-x-2",
                                children: [
                                    /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                                        className: "flex-1",
                                        children: /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Input, {
                                            className: "w-full",
                                            type: "text",
                                            value: config.ctLower,
                                            onChange: (e_0)=>{
                                                dispatch({
                                                    type: "setThreshold",
                                                    payload: {
                                                        ctLower: e_0.target.value
                                                    }
                                                });
                                            }
                                        })
                                    }),
                                    /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                                        className: "flex-1",
                                        children: /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Input, {
                                            className: "w-full",
                                            type: "text",
                                            value: config.ctUpper,
                                            onChange: (e_1)=>{
                                                dispatch({
                                                    type: "setThreshold",
                                                    payload: {
                                                        ctUpper: e_1.target.value
                                                    }
                                                });
                                            }
                                        })
                                    })
                                ]
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                        className: "flex items-center",
                        children: [
                            /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                                className: "w-10 text-left",
                                children: /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Label, {
                                    children: "PT"
                                })
                            }),
                            /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                                className: "flex flex-1 space-x-2",
                                children: [
                                    /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                                        className: "flex-1",
                                        children: /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Input, {
                                            className: "w-full",
                                            type: "text",
                                            value: config.ptLower,
                                            onChange: (e_2)=>{
                                                dispatch({
                                                    type: "setThreshold",
                                                    payload: {
                                                        ptLower: e_2.target.value
                                                    }
                                                });
                                            }
                                        })
                                    }),
                                    /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                                        className: "flex-1",
                                        children: /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Input, {
                                            className: "w-full",
                                            type: "text",
                                            value: config.ptUpper,
                                            onChange: (e_3)=>{
                                                dispatch({
                                                    type: "setThreshold",
                                                    payload: {
                                                        ptUpper: e_3.target.value
                                                    }
                                                });
                                            }
                                        })
                                    })
                                ]
                            })
                        ]
                    })
                ]
            })
        });
        $[55] = config.ctLower;
        $[56] = config.ctUpper;
        $[57] = config.ptLower;
        $[58] = config.ptUpper;
        $[59] = config.strategy;
        $[60] = dispatch;
        $[61] = t;
        $[62] = t23;
    } else {
        t23 = $[62];
    }
    let t24;
    if ($[63] !== t21 || $[64] !== t22 || $[65] !== t23) {
        t24 = /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            className: "bg-muted flex flex-col space-y-4 p-px",
            children: [
                t21,
                t22,
                t23
            ]
        });
        $[63] = t21;
        $[64] = t22;
        $[65] = t23;
        $[66] = t24;
    } else {
        t24 = $[66];
    }
    return t24;
}
function ROIThresholdConfiguration_temp(option_0) {
    return /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.SelectItem, {
        value: option_0.value,
        children: option_0.label
    }, option_0.value);
}
/* export default */ var PanelROIThresholdSegmentation_ROIThresholdConfiguration = (ROIThresholdConfiguration);

;// CONCATENATED MODULE: ../../extensions/tmtv/src/Panels/RectangleROIOptions.tsx









const LOWER_CT_THRESHOLD_DEFAULT = -1024;
const UPPER_CT_THRESHOLD_DEFAULT = 1024;
const LOWER_PT_THRESHOLD_DEFAULT = 2.5;
const UPPER_PT_THRESHOLD_DEFAULT = 100;
const WEIGHT_DEFAULT = 0.41; // a default weight for suv max often used in the literature
const DEFAULT_STRATEGY = ROI_STAT;
function reducer(state, action) {
    const { payload } = action;
    const { strategy, ctLower, ctUpper, ptLower, ptUpper, weight } = payload;
    switch(action.type){
        case 'setStrategy':
            return {
                ...state,
                strategy
            };
        case 'setThreshold':
            return {
                ...state,
                ctLower: ctLower ? ctLower : state.ctLower,
                ctUpper: ctUpper ? ctUpper : state.ctUpper,
                ptLower: ptLower ? ptLower : state.ptLower,
                ptUpper: ptUpper ? ptUpper : state.ptUpper
            };
        case 'setWeight':
            return {
                ...state,
                weight
            };
        default:
            return state;
    }
}
function RectangleROIOptions() {
    const $ = (0,compiler_runtime.c)(17);
    const { commandsManager } = (0,core_src.useSystem)();
    const segmentations = (0,src.useSegmentations)();
    const activeSegmentation = segmentations[0];
    const { t } = (0,es.useTranslation)("ROIThresholdConfiguration");
    let t0;
    if ($[0] !== commandsManager) {
        t0 = (commandName, t1)=>{
            const commandOptions = t1 === undefined ? {} : t1;
            return commandsManager.runCommand(commandName, commandOptions);
        };
        $[0] = commandsManager;
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    const runCommand = t0;
    let t1;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = {
            strategy: DEFAULT_STRATEGY,
            ctLower: LOWER_CT_THRESHOLD_DEFAULT,
            ctUpper: UPPER_CT_THRESHOLD_DEFAULT,
            ptLower: LOWER_PT_THRESHOLD_DEFAULT,
            ptUpper: UPPER_PT_THRESHOLD_DEFAULT,
            weight: WEIGHT_DEFAULT
        };
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    const [config, dispatch] = (0,react.useReducer)(reducer, t1);
    let t2;
    if ($[3] !== activeSegmentation || $[4] !== config || $[5] !== runCommand) {
        t2 = ()=>{
            if (!activeSegmentation) {
                return;
            }
            const segmentationId = activeSegmentation.segmentationId;
            const activeSegmentIndex = esm.segmentation.segmentIndex.getActiveSegmentIndex(segmentationId);
            runCommand("thresholdSegmentationByRectangleROITool", {
                segmentationId,
                config,
                segmentIndex: activeSegmentIndex
            });
        };
        $[3] = activeSegmentation;
        $[4] = config;
        $[5] = runCommand;
        $[6] = t2;
    } else {
        t2 = $[6];
    }
    const handleROIThresholding = t2;
    let t3;
    if ($[7] !== config || $[8] !== runCommand) {
        t3 = /*#__PURE__*/ (0,jsx_runtime.jsx)(PanelROIThresholdSegmentation_ROIThresholdConfiguration, {
            config: config,
            dispatch: dispatch,
            runCommand: runCommand
        });
        $[7] = config;
        $[8] = runCommand;
        $[9] = t3;
    } else {
        t3 = $[9];
    }
    let t4;
    if ($[10] !== activeSegmentation || $[11] !== handleROIThresholding || $[12] !== t) {
        t4 = activeSegmentation && /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Button, {
            variant: "default",
            className: "my-3 mr-auto w-20",
            onClick: handleROIThresholding,
            children: t("Run")
        });
        $[10] = activeSegmentation;
        $[11] = handleROIThresholding;
        $[12] = t;
        $[13] = t4;
    } else {
        t4 = $[13];
    }
    let t5;
    if ($[14] !== t3 || $[15] !== t4) {
        t5 = /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            className: "invisible-scrollbar mb-1 flex flex-col overflow-y-auto overflow-x-hidden",
            children: [
                t3,
                t4
            ]
        });
        $[14] = t3;
        $[15] = t4;
        $[16] = t5;
    } else {
        t5 = $[16];
    }
    return t5;
}
/* export default */ var Panels_RectangleROIOptions = (RectangleROIOptions);

;// CONCATENATED MODULE: ../../extensions/tmtv/src/getToolbarModule.tsx

function getToolbarModule() {
    return [
        {
            name: 'tmtv.RectangleROIThresholdOptions',
            defaultComponent: Panels_RectangleROIOptions
        }
    ];
}

// EXTERNAL MODULE: ../../node_modules/i18next/dist/esm/i18next.js + 3 modules
var i18next = __webpack_require__(96392);
;// CONCATENATED MODULE: ../../extensions/tmtv/src/toolGroupIds.ts
/**
 * The tool group ids used by the TMTV hanging protocols and mode. Defined in
 * the extension so both the extension (hanging protocol viewports, toolbar
 * buttons) and the mode (tool group creation) share one definition.
 */ const toolGroupIds = {
    CT: 'ctToolGroup',
    PT: 'ptToolGroup',
    Fusion: 'fusionToolGroup',
    MIP: 'mipToolGroup',
    default: 'default'
};
/* export default */ var src_toolGroupIds = ((/* unused pure expression or super */ null && (toolGroupIds)));

;// CONCATENATED MODULE: ../../extensions/tmtv/src/customizations/toolbarCustomization.ts



const { TOOLBAR_SECTIONS } = core_src.ToolbarService;
const MIN_SEGMENTATION_DRAWING_RADIUS = 0.5;
const MAX_SEGMENTATION_DRAWING_RADIUS = 99.5;
const setToolActiveToolbar = {
    commandName: 'setToolActiveToolbar',
    commandOptions: {
        toolGroupIds: [
            toolGroupIds.CT,
            toolGroupIds.PT,
            toolGroupIds.Fusion
        ]
    }
}; /**
 * Default toolbar buttons for the TMTV mode, registered as the
 * `tmtv.toolbarButtons` customization so `?customization=` modules can extend
 * or replace them.
 */ 
const toolbarButtons = [
    {
        id: 'MeasurementTools',
        uiType: 'ohif.toolButtonList',
        props: {
            buttonSection: true
        }
    },
    {
        id: 'SegmentationTools',
        uiType: 'ohif.toolBoxButton',
        props: {
            buttonSection: true
        }
    },
    {
        id: 'BrushTools',
        uiType: 'ohif.toolBoxButtonGroup',
        props: {
            buttonSection: true
        }
    },
    {
        id: 'AdvancedRenderingControls',
        uiType: 'ohif.advancedRenderingControls',
        props: {
            buttonSection: true
        }
    },
    {
        id: 'modalityLoadBadge',
        uiType: 'ohif.modalityLoadBadge',
        props: {
            icon: 'Status',
            label: i18next["default"].t('Buttons:Status'),
            tooltip: i18next["default"].t('Buttons:Status'),
            evaluate: {
                name: 'evaluate.modalityLoadBadge',
                hideWhenDisabled: true
            }
        }
    },
    {
        id: 'Colorbar',
        uiType: 'ohif.colorbar',
        props: {
            type: 'tool',
            label: i18next["default"].t('Buttons:Colorbar')
        }
    },
    {
        id: 'navigationComponent',
        uiType: 'ohif.navigationComponent',
        props: {
            icon: 'Navigation',
            label: i18next["default"].t('Buttons:Navigation'),
            tooltip: i18next["default"].t('Buttons:Navigate between segments/measurements and manage their visibility'),
            evaluate: {
                name: 'evaluate.navigationComponent',
                hideWhenDisabled: true
            }
        }
    },
    {
        id: 'windowLevelMenuEmbedded',
        uiType: 'ohif.windowLevelMenuEmbedded',
        props: {
            icon: 'WindowLevel',
            label: i18next["default"].t('Buttons:Window Level'),
            tooltip: i18next["default"].t('Buttons:Adjust window/level presets and customize image contrast settings'),
            evaluate: {
                name: 'evaluate.windowLevelMenuEmbedded',
                hideWhenDisabled: true
            }
        }
    },
    {
        id: 'trackingStatus',
        uiType: 'ohif.trackingStatus',
        props: {
            icon: 'TrackingStatus',
            label: i18next["default"].t('Buttons:Tracking Status'),
            tooltip: i18next["default"].t('Buttons:View and manage tracking status of measurements and annotations'),
            evaluate: {
                name: 'evaluate.trackingStatus',
                hideWhenDisabled: true
            }
        }
    },
    {
        id: 'Length',
        uiType: 'ohif.toolButton',
        props: {
            icon: 'tool-length',
            label: i18next["default"].t('Buttons:Length'),
            tooltip: i18next["default"].t('Buttons:Length Tool'),
            commands: setToolActiveToolbar,
            evaluate: 'evaluate.cornerstoneTool'
        }
    },
    {
        id: 'Bidirectional',
        uiType: 'ohif.toolButton',
        props: {
            icon: 'tool-bidirectional',
            label: i18next["default"].t('Buttons:Bidirectional'),
            tooltip: i18next["default"].t('Buttons:Bidirectional Tool'),
            commands: setToolActiveToolbar,
            evaluate: 'evaluate.cornerstoneTool'
        }
    },
    {
        id: 'ArrowAnnotate',
        uiType: 'ohif.toolButton',
        props: {
            icon: 'tool-annotate',
            label: i18next["default"].t('Buttons:Arrow Annotate'),
            tooltip: i18next["default"].t('Buttons:Arrow Annotate Tool'),
            commands: setToolActiveToolbar,
            evaluate: 'evaluate.cornerstoneTool'
        }
    },
    {
        id: 'EllipticalROI',
        uiType: 'ohif.toolButton',
        props: {
            icon: 'tool-ellipse',
            label: i18next["default"].t('Buttons:Ellipse'),
            tooltip: i18next["default"].t('Buttons:Ellipse Tool'),
            commands: setToolActiveToolbar,
            evaluate: 'evaluate.cornerstoneTool'
        }
    },
    {
        id: 'Zoom',
        uiType: 'ohif.toolButton',
        props: {
            icon: 'tool-zoom',
            label: i18next["default"].t('Buttons:Zoom'),
            commands: setToolActiveToolbar,
            evaluate: 'evaluate.cornerstoneTool'
        }
    },
    {
        id: 'WindowLevel',
        uiType: 'ohif.toolButton',
        props: {
            icon: 'tool-window-level',
            label: i18next["default"].t('Buttons:Window Level'),
            commands: setToolActiveToolbar,
            evaluate: 'evaluate.cornerstoneTool'
        }
    },
    {
        id: 'Crosshairs',
        uiType: 'ohif.toolButton',
        props: {
            icon: 'tool-crosshair',
            label: i18next["default"].t('Buttons:Crosshairs'),
            commands: setToolActiveToolbar,
            evaluate: 'evaluate.cornerstoneTool'
        }
    },
    {
        id: 'Pan',
        uiType: 'ohif.toolButton',
        props: {
            icon: 'tool-move',
            label: i18next["default"].t('Buttons:Pan'),
            commands: setToolActiveToolbar,
            evaluate: 'evaluate.cornerstoneTool'
        }
    },
    {
        id: 'RectangleROIStartEndThreshold',
        uiType: 'ohif.toolBoxButton',
        props: {
            icon: 'tool-create-threshold',
            label: i18next["default"].t('Buttons:Rectangle ROI Threshold'),
            commands: setToolActiveToolbar,
            evaluate: [
                'evaluate.cornerstone.segmentation',
                {
                    name: 'evaluate.cornerstoneTool',
                    disabledText: i18next["default"].t('Buttons:Select the PT Axial to enable this tool')
                }
            ],
            options: 'tmtv.RectangleROIThresholdOptions'
        }
    },
    {
        id: 'Brush',
        uiType: 'ohif.toolButton',
        props: {
            icon: 'icon-tool-brush',
            label: i18next["default"].t('Buttons:Brush'),
            evaluate: [
                {
                    name: 'evaluate.cornerstone.segmentation',
                    toolNames: [
                        'CircularBrush',
                        'SphereBrush'
                    ],
                    disabledText: i18next["default"].t('Buttons:Create new segmentation to enable this tool.')
                },
                {
                    name: 'evaluate.cornerstone.segmentation.synchronizeDrawingRadius',
                    radiusOptionId: 'brush-radius'
                }
            ],
            options: [
                {
                    name: i18next["default"].t('Buttons:Radius (mm)'),
                    id: 'brush-radius',
                    type: 'range',
                    explicitRunOnly: true,
                    min: MIN_SEGMENTATION_DRAWING_RADIUS,
                    max: MAX_SEGMENTATION_DRAWING_RADIUS,
                    step: 0.5,
                    value: 25,
                    commands: {
                        commandName: 'setBrushSize',
                        commandOptions: {
                            toolNames: [
                                'CircularBrush',
                                'SphereBrush'
                            ]
                        }
                    }
                },
                {
                    name: i18next["default"].t('Buttons:Shape'),
                    type: 'radio',
                    id: 'brush-mode',
                    value: 'CircularBrush',
                    values: [
                        {
                            value: 'CircularBrush',
                            label: i18next["default"].t('Buttons:Circle')
                        },
                        {
                            value: 'SphereBrush',
                            label: i18next["default"].t('Buttons:Sphere')
                        }
                    ],
                    commands: 'setToolActiveToolbar'
                }
            ]
        }
    },
    {
        id: 'Eraser',
        uiType: 'ohif.toolButton',
        props: {
            icon: 'icon-tool-eraser',
            label: i18next["default"].t('Buttons:Eraser'),
            evaluate: [
                {
                    name: 'evaluate.cornerstone.segmentation',
                    toolNames: [
                        'CircularEraser',
                        'SphereEraser'
                    ]
                },
                {
                    name: 'evaluate.cornerstone.segmentation.synchronizeDrawingRadius',
                    radiusOptionId: 'eraser-radius'
                }
            ],
            options: [
                {
                    name: i18next["default"].t('Buttons:Radius (mm)'),
                    id: 'eraser-radius',
                    type: 'range',
                    explicitRunOnly: true,
                    min: MIN_SEGMENTATION_DRAWING_RADIUS,
                    max: MAX_SEGMENTATION_DRAWING_RADIUS,
                    step: 0.5,
                    value: 25,
                    commands: {
                        commandName: 'setBrushSize',
                        commandOptions: {
                            toolNames: [
                                'CircularEraser',
                                'SphereEraser'
                            ]
                        }
                    }
                },
                {
                    name: i18next["default"].t('Buttons:Shape'),
                    type: 'radio',
                    id: 'eraser-mode',
                    value: 'CircularEraser',
                    values: [
                        {
                            value: 'CircularEraser',
                            label: i18next["default"].t('Buttons:Circle')
                        },
                        {
                            value: 'SphereEraser',
                            label: i18next["default"].t('Buttons:Sphere')
                        }
                    ],
                    commands: 'setToolActiveToolbar'
                }
            ]
        }
    },
    {
        id: 'Threshold',
        uiType: 'ohif.toolButton',
        props: {
            icon: 'icon-tool-threshold',
            label: i18next["default"].t('Buttons:Threshold Tool'),
            evaluate: [
                {
                    name: 'evaluate.cornerstone.segmentation',
                    toolNames: [
                        'ThresholdCircularBrush',
                        'ThresholdSphereBrush',
                        'ThresholdCircularBrushDynamic'
                    ]
                },
                {
                    name: 'evaluate.cornerstone.segmentation.synchronizeDrawingRadius',
                    radiusOptionId: 'threshold-radius'
                }
            ],
            options: [
                {
                    name: i18next["default"].t('Buttons:Radius (mm)'),
                    id: 'threshold-radius',
                    type: 'range',
                    explicitRunOnly: true,
                    min: MIN_SEGMENTATION_DRAWING_RADIUS,
                    max: MAX_SEGMENTATION_DRAWING_RADIUS,
                    step: 0.5,
                    value: 25,
                    commands: {
                        commandName: 'setBrushSize',
                        commandOptions: {
                            toolNames: [
                                'ThresholdCircularBrush',
                                'ThresholdSphereBrush',
                                'ThresholdCircularBrushDynamic'
                            ]
                        }
                    }
                },
                {
                    name: i18next["default"].t('Buttons:Threshold'),
                    type: 'radio',
                    id: 'dynamic-mode',
                    value: 'ThresholdRange',
                    values: [
                        {
                            value: 'ThresholdDynamic',
                            label: i18next["default"].t('Buttons:Dynamic')
                        },
                        {
                            value: 'ThresholdRange',
                            label: i18next["default"].t('Buttons:Range')
                        }
                    ],
                    commands: ({ value, commandsManager })=>{
                        if (value === 'ThresholdDynamic') {
                            commandsManager.run('setToolActive', {
                                toolName: 'ThresholdCircularBrushDynamic'
                            });
                        } else {
                            commandsManager.run('setToolActive', {
                                toolName: 'ThresholdCircularBrush'
                            });
                        }
                    }
                },
                {
                    name: i18next["default"].t('Buttons:Shape'),
                    type: 'radio',
                    id: 'eraser-mode',
                    value: 'ThresholdCircularBrush',
                    values: [
                        {
                            value: 'ThresholdCircularBrush',
                            label: i18next["default"].t('Buttons:Circle')
                        },
                        {
                            value: 'ThresholdSphereBrush',
                            label: i18next["default"].t('Buttons:Sphere')
                        }
                    ],
                    condition: ({ options })=>options.find((option)=>option.id === 'dynamic-mode').value === 'ThresholdRange',
                    commands: 'setToolActiveToolbar'
                },
                {
                    name: i18next["default"].t('ROIThresholdConfiguration:ThresholdRange'),
                    type: 'double-range',
                    id: 'threshold-range',
                    min: 0,
                    max: 50,
                    step: 0.5,
                    value: [
                        2.5,
                        50
                    ],
                    condition: ({ options })=>options.find((option)=>option.id === 'dynamic-mode').value === 'ThresholdRange',
                    commands: {
                        commandName: 'setThresholdRange',
                        commandOptions: {
                            toolNames: [
                                'ThresholdCircularBrush',
                                'ThresholdSphereBrush'
                            ]
                        }
                    }
                }
            ]
        }
    },
    {
        id: 'dataOverlayMenu',
        uiType: 'ohif.dataOverlayMenu',
        props: {
            icon: 'ViewportViews',
            label: i18next["default"].t('Buttons:Data Overlay'),
            tooltip: i18next["default"].t('Buttons:Configure data overlay options and manage foreground/background display sets'),
            evaluate: 'evaluate.dataOverlayMenu'
        }
    },
    {
        id: 'orientationMenu',
        uiType: 'ohif.orientationMenu',
        props: {
            icon: 'OrientationSwitch',
            label: i18next["default"].t('Buttons:Orientation'),
            tooltip: i18next["default"].t('Buttons:Change viewport orientation between axial, sagittal, coronal and reformat planes'),
            evaluate: {
                name: 'evaluate.orientationMenu' // hideWhenDisabled: true,
            }
        }
    },
    {
        id: 'windowLevelMenu',
        uiType: 'ohif.windowLevelMenu',
        props: {
            icon: 'WindowLevel',
            label: i18next["default"].t('Buttons:Window Level'),
            tooltip: i18next["default"].t('Buttons:Adjust window/level presets and customize image contrast settings'),
            evaluate: 'evaluate.windowLevelMenu'
        }
    },
    {
        id: 'voiManualControlMenu',
        uiType: 'ohif.voiManualControlMenu',
        props: {
            icon: 'WindowLevelAdvanced',
            label: i18next["default"].t('Buttons:Advanced Window Level'),
            tooltip: i18next["default"].t('Buttons:Advanced window/level settings with manual controls and presets'),
            evaluate: 'evaluate.voiManualControlMenu'
        }
    },
    {
        id: 'thresholdMenu',
        uiType: 'ohif.thresholdMenu',
        props: {
            icon: 'Threshold',
            label: i18next["default"].t('Buttons:Threshold'),
            tooltip: i18next["default"].t('Buttons:Image threshold settings'),
            evaluate: {
                name: 'evaluate.thresholdMenu',
                hideWhenDisabled: true
            }
        }
    },
    {
        id: 'opacityMenu',
        uiType: 'ohif.opacityMenu',
        props: {
            icon: 'Opacity',
            label: i18next["default"].t('Buttons:Opacity'),
            tooltip: i18next["default"].t('Buttons:Image opacity settings'),
            evaluate: {
                name: 'evaluate.opacityMenu',
                hideWhenDisabled: true
            }
        }
    }
]; /**
 * Default toolbar layout for the TMTV mode, registered as the
 * `tmtv.toolbarSections` customization.
 */ 
const toolbarSections = {
    [TOOLBAR_SECTIONS.primary]: [
        'MeasurementTools',
        'Zoom',
        'Pan',
        'WindowLevel',
        'Crosshairs'
    ],
    [TOOLBAR_SECTIONS.viewportActionMenu.topLeft]: [
        'orientationMenu',
        'dataOverlayMenu'
    ],
    [TOOLBAR_SECTIONS.viewportActionMenu.bottomMiddle]: [
        'AdvancedRenderingControls'
    ],
    AdvancedRenderingControls: [
        'windowLevelMenuEmbedded',
        'voiManualControlMenu',
        'Colorbar',
        'opacityMenu',
        'thresholdMenu'
    ],
    [TOOLBAR_SECTIONS.viewportActionMenu.topRight]: [
        'modalityLoadBadge',
        'trackingStatus',
        'navigationComponent'
    ],
    [TOOLBAR_SECTIONS.viewportActionMenu.bottomLeft]: [
        'windowLevelMenu'
    ],
    MeasurementTools: [
        'Length',
        'Bidirectional',
        'ArrowAnnotate',
        'EllipticalROI'
    ],
    ROIThresholdToolbox: [
        'SegmentationTools'
    ],
    SegmentationTools: [
        'RectangleROIStartEndThreshold',
        'BrushTools'
    ],
    BrushTools: [
        'Brush',
        'Eraser',
        'Threshold'
    ]
}; /**
 * TMTV-specific capability packs registered (at default scope) by the tmtv
 * extension. These are the TMTV mode's specialized toolbar buttons and layout;
 * the TMTV mode composes them by name in its own `toolbarButtons` /
 * `toolbarSections` instance arrays, and `?customization=` modules extend the
 * result through the `mode` phase.
 */ 
const toolbarCustomization = {
    'tmtv.toolbarButtons': toolbarButtons,
    'tmtv.toolbarSections': toolbarSections
};

/* export default */ var customizations_toolbarCustomization = (toolbarCustomization);

;// CONCATENATED MODULE: ../../extensions/tmtv/src/getCustomizationModule.ts
 /**
 * Registers the TMTV-specific capability packs (toolbar buttons and section
 * layout) so the TMTV mode can compose them by name and `?customization=`
 * modules can extend the result through the `mode` phase.
 */ 
function getCustomizationModule() {
    return [
        {
            name: 'default',
            value: {
                ...customizations_toolbarCustomization
            }
        }
    ];
}

;// CONCATENATED MODULE: ../../extensions/tmtv/src/log.ts
 /** The `ohif.extensionTmtv` logger of `@ohif/extension-tmtv`. Call `getLogger(...)` for an area. */ 
const extensionTmtvLog = core_src.ohifLog.getLogger('extensionTmtv');

;// CONCATENATED MODULE: ../../extensions/tmtv/src/index.tsx







 /**
 *
 */ 
const tmtvExtension = {
    id: id_id,
    preRegistration ({ servicesManager, commandsManager, extensionManager, configuration = {} }) {
        init({
            servicesManager,
            commandsManager,
            extensionManager,
            configuration
        });
    },
    getToolbarModule: getToolbarModule,
    getPanelModule: src_getPanelModule,
    getHangingProtocolModule: src_getHangingProtocolModule,
    getCustomizationModule: getCustomizationModule,
    getCommandsModule ({ servicesManager, commandsManager, extensionManager }) {
        return src_commandsModule({
            servicesManager,
            commandsManager,
            extensionManager
        });
    }
};
/* export default */ var tmtv_src = (tmtvExtension);




},

}]);