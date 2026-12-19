"use strict";
(globalThis["rspackChunk_ohif_app"] ||= []).push([[347], {
58566(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ LegacyWorkList_LegacyWorkList)
});

// EXTERNAL MODULE: ../../node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(31085);
// EXTERNAL MODULE: ../../node_modules/react/index.js
var react = __webpack_require__(14041);
// EXTERNAL MODULE: ../../node_modules/classnames/index.js
var classnames = __webpack_require__(75754);
var classnames_default = /*#__PURE__*/__webpack_require__.n(classnames);
// EXTERNAL MODULE: ../../node_modules/react-router-dom/dist/index.mjs + 1 modules
var dist = __webpack_require__(22733);
// EXTERNAL MODULE: ../../node_modules/query-string/index.js + 3 modules
var query_string = __webpack_require__(86740);
// EXTERNAL MODULE: ../../node_modules/lodash.isequal/index.js
var lodash_isequal = __webpack_require__(18677);
var lodash_isequal_default = /*#__PURE__*/__webpack_require__.n(lodash_isequal);
// EXTERNAL MODULE: ../../node_modules/react-i18next/dist/es/index.js + 15 modules
var es = __webpack_require__(35261);
// EXTERNAL MODULE: ../../node_modules/i18next/dist/esm/i18next.js + 3 modules
var i18next = __webpack_require__(96392);
;// CONCATENATED MODULE: ./src/routes/LegacyWorkList/filtersMeta.js

const filtersMeta_filtersMeta = [
    {
        name: 'patientName',
        displayName: i18next["default"].t('StudyList:PatientName'),
        inputType: 'Text',
        isSortable: true,
        gridCol: 4
    },
    {
        name: 'mrn',
        displayName: i18next["default"].t('StudyList:MRN'),
        inputType: 'Text',
        isSortable: true,
        gridCol: 3
    },
    {
        name: 'studyDate',
        displayName: i18next["default"].t('StudyList:StudyDate'),
        inputType: 'DateRange',
        isSortable: true,
        gridCol: 5
    },
    {
        name: 'description',
        displayName: i18next["default"].t('StudyList:Description'),
        inputType: 'Text',
        isSortable: true,
        gridCol: 4
    },
    {
        name: 'modalities',
        displayName: i18next["default"].t('StudyList:Modality'),
        inputType: 'MultiSelect',
        inputProps: {
            options: [
                {
                    value: 'AR',
                    label: 'AR'
                },
                {
                    value: 'ASMT',
                    label: 'ASMT'
                },
                {
                    value: 'AU',
                    label: 'AU'
                },
                {
                    value: 'BDUS',
                    label: 'BDUS'
                },
                {
                    value: 'BI',
                    label: 'BI'
                },
                {
                    value: 'BMD',
                    label: 'BMD'
                },
                {
                    value: 'CR',
                    label: 'CR'
                },
                {
                    value: 'CT',
                    label: 'CT'
                },
                {
                    value: 'CTPROTOCOL',
                    label: 'CTPROTOCOL'
                },
                {
                    value: 'DG',
                    label: 'DG'
                },
                {
                    value: 'DOC',
                    label: 'DOC'
                },
                {
                    value: 'DX',
                    label: 'DX'
                },
                {
                    value: 'ECG',
                    label: 'ECG'
                },
                {
                    value: 'EPS',
                    label: 'EPS'
                },
                {
                    value: 'ES',
                    label: 'ES'
                },
                {
                    value: 'FID',
                    label: 'FID'
                },
                {
                    value: 'GM',
                    label: 'GM'
                },
                {
                    value: 'HC',
                    label: 'HC'
                },
                {
                    value: 'HD',
                    label: 'HD'
                },
                {
                    value: 'IO',
                    label: 'IO'
                },
                {
                    value: 'IOL',
                    label: 'IOL'
                },
                {
                    value: 'IVOCT',
                    label: 'IVOCT'
                },
                {
                    value: 'IVUS',
                    label: 'IVUS'
                },
                {
                    value: 'KER',
                    label: 'KER'
                },
                {
                    value: 'KO',
                    label: 'KO'
                },
                {
                    value: 'LEN',
                    label: 'LEN'
                },
                {
                    value: 'LS',
                    label: 'LS'
                },
                {
                    value: 'MG',
                    label: 'MG'
                },
                {
                    value: 'MR',
                    label: 'MR'
                },
                {
                    value: 'M3D',
                    label: 'M3D'
                },
                {
                    value: 'NM',
                    label: 'NM'
                },
                {
                    value: 'OAM',
                    label: 'OAM'
                },
                {
                    value: 'OCT',
                    label: 'OCT'
                },
                {
                    value: 'OP',
                    label: 'OP'
                },
                {
                    value: 'OPM',
                    label: 'OPM'
                },
                {
                    value: 'OPT',
                    label: 'OPT'
                },
                {
                    value: 'OPTBSV',
                    label: 'OPTBSV'
                },
                {
                    value: 'OPTENF',
                    label: 'OPTENF'
                },
                {
                    value: 'OPV',
                    label: 'OPV'
                },
                {
                    value: 'OSS',
                    label: 'OSS'
                },
                {
                    value: 'OT',
                    label: 'OT'
                },
                {
                    value: 'PLAN',
                    label: 'PLAN'
                },
                {
                    value: 'PR',
                    label: 'PR'
                },
                {
                    value: 'PT',
                    label: 'PT'
                },
                {
                    value: 'PX',
                    label: 'PX'
                },
                {
                    value: 'REG',
                    label: 'REG'
                },
                {
                    value: 'RESP',
                    label: 'RESP'
                },
                {
                    value: 'RF',
                    label: 'RF'
                },
                {
                    value: 'RG',
                    label: 'RG'
                },
                {
                    value: 'RTDOSE',
                    label: 'RTDOSE'
                },
                {
                    value: 'RTIMAGE',
                    label: 'RTIMAGE'
                },
                {
                    value: 'RTINTENT',
                    label: 'RTINTENT'
                },
                {
                    value: 'RTPLAN',
                    label: 'RTPLAN'
                },
                {
                    value: 'RTRAD',
                    label: 'RTRAD'
                },
                {
                    value: 'RTRECORD',
                    label: 'RTRECORD'
                },
                {
                    value: 'RTSEGANN',
                    label: 'RTSEGANN'
                },
                {
                    value: 'RTSTRUCT',
                    label: 'RTSTRUCT'
                },
                {
                    value: 'RWV',
                    label: 'RWV'
                },
                {
                    value: 'SEG',
                    label: 'SEG'
                },
                {
                    value: 'SM',
                    label: 'SM'
                },
                {
                    value: 'SMR',
                    label: 'SMR'
                },
                {
                    value: 'SR',
                    label: 'SR'
                },
                {
                    value: 'SRF',
                    label: 'SRF'
                },
                {
                    value: 'STAIN',
                    label: 'STAIN'
                },
                {
                    value: 'TEXTUREMAP',
                    label: 'TEXTUREMAP'
                },
                {
                    value: 'TG',
                    label: 'TG'
                },
                {
                    value: 'US',
                    label: 'US'
                },
                {
                    value: 'VA',
                    label: 'VA'
                },
                {
                    value: 'XA',
                    label: 'XA'
                },
                {
                    value: 'XC',
                    label: 'XC'
                }
            ]
        },
        isSortable: true,
        gridCol: 3
    },
    {
        name: 'accession',
        displayName: i18next["default"].t('StudyList:AccessionNumber'),
        inputType: 'Text',
        isSortable: true,
        gridCol: 3
    },
    {
        name: 'instances',
        displayName: i18next["default"].t('StudyList:Instances'),
        inputType: 'None',
        isSortable: false,
        gridCol: 2
    }
];
/* export default */ var LegacyWorkList_filtersMeta = (filtersMeta_filtersMeta);

// EXTERNAL MODULE: ./src/state/index.js + 1 modules
var state = __webpack_require__(10321);
// EXTERNAL MODULE: ./src/hooks/index.ts + 7 modules
var hooks = __webpack_require__(54066);
// EXTERNAL MODULE: ../core/src/index.ts + 74 modules
var src = __webpack_require__(83047);
// EXTERNAL MODULE: ../../node_modules/prop-types/index.js
var prop_types = __webpack_require__(61448);
var prop_types_default = /*#__PURE__*/__webpack_require__.n(prop_types);
;// CONCATENATED MODULE: ../ui/src/types/ThumbnailType.ts

/* export default */ var ThumbnailType = (prop_types_default().oneOf([
    'thumbnail',
    'thumbnailTracked',
    'thumbnailNoImage'
]));

;// CONCATENATED MODULE: ../ui/src/types/PatientInfoVisibility.ts
var PatientInfoVisibility_PatientInfoVisibility = /*#__PURE__*/ function(PatientInfoVisibility) {
    PatientInfoVisibility["VISIBLE"] = "visible";
    PatientInfoVisibility["VISIBLE_COLLAPSED"] = "visibleCollapsed";
    PatientInfoVisibility["DISABLED"] = "disabled";
    PatientInfoVisibility["VISIBLE_READONLY"] = "visibleReadOnly";
    return PatientInfoVisibility;
}({});

;// CONCATENATED MODULE: ../ui/src/types/Predicate.ts


;// CONCATENATED MODULE: ../ui/src/types/ContextMenuItem.ts


;// CONCATENATED MODULE: ../ui/src/types/ViewportActionCornersTypes.ts


;// CONCATENATED MODULE: ../ui/src/types/index.ts



// A few miscellaneous types declared inline here.



/**
 * StringNumber often comes back from DICOMweb for integer valued items.
 */ const StringNumber = prop_types_default().oneOfType([
    (prop_types_default()).string,
    (prop_types_default()).number
]);
/**
 * StringArray often comes back from dcmjs for single valued strings that
 * might have multiple values such as window level descriptions.
 */ const StringArray = prop_types_default().oneOfType([
    (prop_types_default()).string,
    (prop_types_default()).array
]);


;// CONCATENATED MODULE: ../ui/src/components/Typography/Typography.tsx




const Typography_baseClasses = 'm-0 leading-tight';
const defaultVariantMapping = {
    h1: 'h1',
    h2: 'h2',
    h3: 'h3',
    h4: 'h4',
    h5: 'h5',
    h6: 'h6',
    subtitle: 'h6',
    body: 'p'
};
const defaults = {
    align: 'inherit',
    color: 'initial',
    display: 'initial',
    gutterBottom: false,
    noWrap: false,
    paragraph: false,
    variant: 'body'
};
const Typography_classes = {
    variant: {
        h1: 'text-6xl',
        h2: 'text-5xl',
        h3: 'text-4xl',
        h4: 'text-3xl',
        h5: 'text-2xl',
        // Using px value temporarily until larger fontsize variables are finalized
        h6: 'text-[20px]',
        subtitle: 'text-lg',
        body: 'text-base',
        caption: 'text-xs',
        button: 'text-sm uppercase',
        overline: 'text-xs uppercase',
        srOnly: 'absolute h-0 w-0 hidden',
        inherit: ''
    },
    color: {
        initial: 'text-white',
        inherit: 'text-inherit',
        primary: 'text-primary-main',
        primaryActive: 'text-primary-active',
        primaryLight: 'text-primary-light',
        secondary: 'text-common-light',
        error: 'text-red-600'
    },
    align: {
        inherit: '',
        left: 'text-left',
        center: 'text-center',
        right: 'text-right',
        justify: 'text-justify'
    },
    display: {
        initial: '',
        block: 'block',
        inline: 'inline'
    },
    gutterBottom: {
        true: 'mb-3',
        false: ''
    },
    paragraph: {
        true: 'mb-3',
        false: ''
    },
    noWrap: {
        true: 'truncate',
        false: ''
    }
};
const Typography = ({ align = defaults.align, color = defaults.color, display = defaults.display, gutterBottom = defaults.gutterBottom, noWrap = defaults.noWrap, paragraph = defaults.paragraph, variant = defaults.variant, component, className, ...rest })=>{
    const Component = component || (paragraph ? 'p' : defaultVariantMapping[variant]) || 'span';
    return /*#__PURE__*/ (0,jsx_runtime.jsx)(Component, {
        className: classnames_default()(Typography_baseClasses, Typography_classes.variant[variant], Typography_classes.color[color], Typography_classes.align[align], Typography_classes.gutterBottom[gutterBottom], Typography_classes.paragraph[paragraph], Typography_classes.noWrap[noWrap], Typography_classes.display[display], className),
        ...rest
    });
};
Typography.propTypes = {
    component: (prop_types_default()).elementType,
    paragraph: (prop_types_default()).bool,
    display: prop_types_default().oneOf([
        'initial',
        'block',
        'inline'
    ]),
    variant: prop_types_default().oneOf([
        'h1',
        'h2',
        'h3',
        'h4',
        'h5',
        'h6',
        'subtitle',
        'body',
        'caption',
        'button',
        'overline',
        'srOnly',
        'inherit'
    ]),
    color: prop_types_default().oneOf([
        'initial',
        'inherit',
        'primary',
        'primaryActive',
        'secondary',
        'error',
        'primaryLight'
    ]),
    className: (prop_types_default()).string,
    children: (prop_types_default()).node,
    align: prop_types_default().oneOf([
        'inherit',
        'left',
        'center',
        'right',
        'justify'
    ]),
    gutterBottom: (prop_types_default()).bool,
    noWrap: (prop_types_default()).bool
};
/* export default */ var Typography_Typography = (Typography);

;// CONCATENATED MODULE: ../ui/src/components/Typography/index.js

/* export default */ var components_Typography = (Typography_Typography);

// EXTERNAL MODULE: ../ui-next/src/index.ts + 433 modules
var ui_next_src = __webpack_require__(38722);
;// CONCATENATED MODULE: ../ui/src/components/EmptyStudies/EmptyStudies.tsx







const EmptyStudies = ({ className = '' })=>{
    const { t } = (0,es.useTranslation)('StudyList');
    return /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
        className: classnames_default()('inline-flex flex-col items-center', className),
        children: [
            /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Icons.Magnifier, {
                className: "mb-4"
            }),
            /*#__PURE__*/ (0,jsx_runtime.jsx)(components_Typography, {
                className: "text-primary-light",
                variant: "h5",
                children: t('No studies available')
            })
        ]
    });
};
EmptyStudies.propTypes = {
    className: (prop_types_default()).string
};
/* export default */ var EmptyStudies_EmptyStudies = (EmptyStudies);

;// CONCATENATED MODULE: ../ui/src/components/EmptyStudies/index.js

/* export default */ var components_EmptyStudies = (EmptyStudies_EmptyStudies);

;// CONCATENATED MODULE: ../ui/src/components/Icon/getIcon.js

const ICONS = {};
function addIcon(iconName, iconSVG) {
    if (ICONS[iconName]) {
        console.warn(`Icon ${iconName} already exists.`);
    }
    ICONS[iconName] = iconSVG;
}
/**
 * Return the matching SVG Icon as a React Component.
 * Results in an inlined SVG Element. If there's no match,
 * return `null`
 */ function getIcon(key, props) {
    const icon = ICONS[key];
    if (!key || !icon) {
        return /*#__PURE__*/ react.createElement('div', null, 'Missing Icon ' + key);
    }
    if (typeof icon === 'string' && icon.endsWith('.png')) {
        return /*#__PURE__*/ react.createElement('img', {
            src: icon,
            ...props
        });
    } else {
        return /*#__PURE__*/ react.createElement(icon, props);
    }
}


;// CONCATENATED MODULE: ../ui/src/components/Icon/Icon.tsx




const Icon_Icon = ({ name, ...otherProps })=>{
    return /*#__PURE__*/ (0,jsx_runtime.jsx)(react.Fragment, {
        children: getIcon(name, {
            ...otherProps
        })
    });
};
Icon_Icon.propTypes = {
    name: (prop_types_default()).string.isRequired,
    className: (prop_types_default()).string
};
/* export default */ var components_Icon_Icon = ((/* unused pure expression or super */ null && (Icon_Icon)));

;// CONCATENATED MODULE: ../ui/src/components/Icon/index.js

/* export default */ var components_Icon = ((/* unused pure expression or super */ null && (Icon)));

;// CONCATENATED MODULE: ../ui/src/components/InputLabelWrapper/InputLabelWrapper.tsx





const baseLabelClassName = 'flex flex-col flex-1 text-white text-lg pl-1 select-none';
const spanClassName = 'flex flex-row items-center cursor-pointer focus:outline-none';
const sortIconMap = {
    descending: ()=>/*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Icons.SortingDescending, {
            className: "text-primary-main mx-2 w-2"
        }),
    ascending: ()=>/*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Icons.SortingAscending, {
            className: "text-primary-main mx-2 w-2"
        }),
    none: ()=>/*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Icons.Sorting, {
            className: "text-primary-main mx-2 w-2"
        })
};
const InputLabelWrapper = ({ label, isSortable, sortDirection, onLabelClick, className = '', children })=>{
    const onClickHandler = (e)=>{
        if (!isSortable) {
            return;
        }
        onLabelClick(e);
    };
    return /*#__PURE__*/ (0,jsx_runtime.jsxs)("label", {
        className: classnames_default()(baseLabelClassName, className),
        children: [
            /*#__PURE__*/ (0,jsx_runtime.jsxs)("span", {
                role: "button",
                className: spanClassName,
                onClick: onClickHandler,
                onKeyDown: onClickHandler,
                tabIndex: "0",
                children: [
                    label,
                    isSortable && sortIconMap[sortDirection]()
                ]
            }),
            /*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
                children: children
            })
        ]
    });
};
InputLabelWrapper.propTypes = {
    label: (prop_types_default()).string.isRequired,
    isSortable: (prop_types_default()).bool.isRequired,
    sortDirection: prop_types_default().oneOf([
        'ascending',
        'descending',
        'none'
    ]).isRequired,
    onLabelClick: (prop_types_default()).func.isRequired,
    className: (prop_types_default()).string,
    children: (prop_types_default()).node
};
/* export default */ var InputLabelWrapper_InputLabelWrapper = (InputLabelWrapper);

;// CONCATENATED MODULE: ../ui/src/components/InputLabelWrapper/index.js

/* export default */ var components_InputLabelWrapper = (InputLabelWrapper_InputLabelWrapper);

;// CONCATENATED MODULE: ../ui/src/components/InputDateRange/InputDateRange.tsx





const InputDateRange = ({ id, label, isSortable, sortDirection, onLabelClick = ()=>{}, value = {}, onChange })=>{
    const { startDate, endDate } = value;
    const onClickHandler = (event)=>{
        event.preventDefault();
        onLabelClick(event);
    };
    return /*#__PURE__*/ (0,jsx_runtime.jsx)(components_InputLabelWrapper, {
        label: label,
        isSortable: isSortable,
        sortDirection: sortDirection,
        onLabelClick: onClickHandler,
        className: "xl:min-w-[284px]",
        children: /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            className: "relative xl:max-w-[246px]",
            children: /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.DatePickerWithRange, {
                className: "mt-2 [&_input]:h-[34px] [&_input]:py-2 [&_input]:px-3",
                id: id,
                startDate: startDate,
                endDate: endDate,
                onChange: onChange
            })
        })
    });
};
InputDateRange.propTypes = {
    id: (prop_types_default()).string,
    label: (prop_types_default()).string.isRequired,
    isSortable: (prop_types_default()).bool.isRequired,
    sortDirection: prop_types_default().oneOf([
        'ascending',
        'descending',
        'none'
    ]).isRequired,
    onLabelClick: (prop_types_default()).func.isRequired,
    value: prop_types_default().shape({
        /** YYYYMMDD (19921022) */ startDate: (prop_types_default()).string,
        /** YYYYMMDD (19921022) */ endDate: (prop_types_default()).string
    }),
    onChange: (prop_types_default()).func.isRequired
};
/* export default */ var InputDateRange_InputDateRange = (InputDateRange);

;// CONCATENATED MODULE: ../ui/src/components/InputDateRange/index.js

/* export default */ var components_InputDateRange = (InputDateRange_InputDateRange);

;// CONCATENATED MODULE: ../ui/src/utils/getGridWidthClass.js
// This is really annoying, but we can't use string concatenation to produce names
// or the purger will purge stuff we need. This is a lazy workaground.
// The alternative would be to use the safelist, but then we would have to remember
// which components which entry in the safelist are used for.
// https://tailwindcss.com/docs/optimizing-for-production
function getGridWidthClass(gridCol) {
    const widthClasses = {
        1: 'w-1/24',
        2: 'w-2/24',
        3: 'w-3/24',
        4: 'w-4/24',
        5: 'w-5/24',
        6: 'w-6/24',
        7: 'w-7/24',
        8: 'w-8/24',
        9: 'w-9/24',
        10: 'w-10/24',
        11: 'w-11/24',
        12: 'w-12/24',
        13: 'w-13/24',
        14: 'w-14/24',
        15: 'w-15/24',
        16: 'w-16/24',
        17: 'w-17/24',
        18: 'w-18/24',
        19: 'w-19/24',
        20: 'w-20/24',
        21: 'w-21/24',
        22: 'w-22/24',
        23: 'w-23/24',
        24: 'w-24/24'
    };
    return widthClasses[gridCol];
}

;// CONCATENATED MODULE: ../ui/src/components/Label/Label.tsx




const Label = ({ children, className, text, ...rest })=>{
    const baseClasses = '';
    return /*#__PURE__*/ (0,jsx_runtime.jsxs)("label", {
        className: classnames_default()(baseClasses, className),
        ...rest,
        children: [
            text,
            children
        ]
    });
};
Label.propTypes = {
    children: (prop_types_default()).node
};
/* export default */ var Label_Label = (Label);

;// CONCATENATED MODULE: ../ui/src/components/Label/index.js

/* export default */ var components_Label = (Label_Label);

;// CONCATENATED MODULE: ../ui/src/components/Input/Input.tsx





const baseInputClasses = 'shadow transition duration-300 appearance-none border border-inputfield-main focus:border-inputfield-focus focus:outline-none disabled:border-inputfield-disabled rounded w-full py-2 px-3 text-sm text-white placeholder-inputfield-placeholder leading-tight';
const transparentClasses = {
    true: 'bg-transparent',
    false: 'bg-black'
};
const smallInputClasses = {
    true: 'input-small',
    false: ''
};
const Input = ({ id, label, containerClassName = '', labelClassName = '', className = '', transparent = false, smallInput = false, type = 'text', value, onChange, onFocus, autoFocus, onKeyPress, onKeyDown, readOnly, disabled, labelChildren, ...otherProps })=>{
    return /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
        className: classnames_default()('flex flex-1 flex-col', containerClassName),
        children: [
            /*#__PURE__*/ (0,jsx_runtime.jsx)(components_Label, {
                className: labelClassName,
                text: label,
                children: labelChildren
            }),
            /*#__PURE__*/ (0,jsx_runtime.jsx)("input", {
                "data-cy": `input-${id}`,
                className: classnames_default()(label && 'mt-2', className, baseInputClasses, transparentClasses[transparent], smallInputClasses[smallInput], {
                    'cursor-not-allowed': disabled
                }),
                disabled: disabled,
                readOnly: readOnly,
                autoFocus: autoFocus,
                type: type,
                value: value,
                onChange: onChange,
                onFocus: onFocus,
                onKeyPress: onKeyPress,
                onKeyDown: onKeyDown,
                ...otherProps
            })
        ]
    });
};
Input.propTypes = {
    id: (prop_types_default()).string,
    label: (prop_types_default()).string,
    containerClassName: (prop_types_default()).string,
    labelClassName: (prop_types_default()).string,
    className: (prop_types_default()).string,
    transparent: (prop_types_default()).bool,
    smallInput: (prop_types_default()).bool,
    type: (prop_types_default()).string,
    value: (prop_types_default()).any,
    onChange: (prop_types_default()).func,
    onFocus: (prop_types_default()).func,
    autoFocus: (prop_types_default()).bool,
    readOnly: (prop_types_default()).bool,
    onKeyPress: (prop_types_default()).func,
    onKeyDown: (prop_types_default()).func,
    disabled: (prop_types_default()).bool,
    labelChildren: (prop_types_default()).node
};
/* export default */ var Input_Input = (Input);

;// CONCATENATED MODULE: ../ui/src/components/Input/index.js

/* export default */ var components_Input = (Input_Input);

;// CONCATENATED MODULE: ../ui/src/components/InputText/InputText.tsx





const InputText = ({ id, label, isSortable = false, sortDirection = 'none', onLabelClick = ()=>{}, value = '', onChange })=>{
    return /*#__PURE__*/ (0,jsx_runtime.jsx)(components_InputLabelWrapper, {
        label: label,
        isSortable: isSortable,
        sortDirection: sortDirection,
        onLabelClick: onLabelClick,
        children: /*#__PURE__*/ (0,jsx_runtime.jsx)(components_Input, {
            id: id,
            className: "mt-2",
            type: "text",
            containerClassName: "mr-2",
            value: value,
            onChange: (event)=>{
                onChange(event.target.value);
            }
        })
    });
};
InputText.propTypes = {
    id: (prop_types_default()).string,
    label: (prop_types_default()).string.isRequired,
    isSortable: (prop_types_default()).bool,
    sortDirection: prop_types_default().oneOf([
        'ascending',
        'descending',
        'none'
    ]),
    onLabelClick: (prop_types_default()).func,
    value: (prop_types_default()).any,
    onChange: (prop_types_default()).func.isRequired
};
/* export default */ var InputText_InputText = (InputText);

;// CONCATENATED MODULE: ../ui/src/components/InputText/index.js

/* export default */ var components_InputText = (InputText_InputText);

// EXTERNAL MODULE: ../../node_modules/react-select/dist/react-select.esm.js + 52 modules
var react_select_esm = __webpack_require__(62333);
;// CONCATENATED MODULE: ../ui/src/components/Select/Select.css
// extracted by css-extract-rspack-plugin

;// CONCATENATED MODULE: ../ui/src/components/Select/Select.tsx







/**
 * Reorder options so items that START with the search text come first
 * (shortest first), then items that only contain the text. This order is
 * passed to react-select so the focused/highlighted option (e.g. on Enter) is correct.
 */ function orderOptionsByStartsWith(options, searchInput) {
    if (!options?.length || !searchInput?.trim()) return options ?? [];
    const input = searchInput.trim().toLowerCase();
    const startsWith = options.filter((opt)=>{
        const label = (opt.label ?? opt.value ?? '').toString().toLowerCase();
        return label.startsWith(input);
    });
    const containsOnly = options.filter((opt)=>{
        const label = (opt.label ?? opt.value ?? '').toString().toLowerCase();
        return label.includes(input) && !label.startsWith(input);
    });
    const rest = options.filter((opt)=>{
        const label = (opt.label ?? opt.value ?? '').toString().toLowerCase();
        return !label.includes(input);
    });
    startsWith.sort((a, b)=>{
        const lenA = (a.label ?? a.value ?? '').toString().length;
        const lenB = (b.label ?? b.value ?? '').toString().length;
        return lenA - lenB;
    });
    return [
        ...startsWith,
        ...containsOnly,
        ...rest
    ];
}
const MultiValue = (props)=>{
    const values = props.selectProps.value;
    const lastValue = values[values.length - 1];
    let label = props.data.label;
    if (lastValue.label !== label) {
        label += ', ';
    }
    return /*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
        children: label
    });
};
const Option = (props)=>{
    return /*#__PURE__*/ (0,jsx_runtime.jsx)(react_select_esm/* .components.Option */.dK.Option, {
        ...props,
        children: /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            className: "flex items-center",
            children: [
                /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                    className: "h-2 w-2",
                    children: props.isSelected ? /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Icons.ByName, {
                        name: 'checkbox-active'
                    }) : /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Icons.ByName, {
                        name: 'checkbox-default'
                    })
                }),
                /*#__PURE__*/ (0,jsx_runtime.jsx)("label", {
                    id: props.data.value,
                    className: "ml-3 mt-1",
                    children: /*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
                        children: props.value
                    })
                })
            ]
        })
    });
};
const Select = ({ id, className = '', closeMenuOnSelect = true, hideSelectedOptions = false, isClearable = true, isDisabled = false, isMulti = false, isSearchable = true, onChange, options, placeholder, noIcons = false, menuPlacement = 'auto', components = {}, value = [] })=>{
    const [filterInput, setFilterInput] = (0,react.useState)('');
    const orderedOptions = isSearchable ? orderOptionsByStartsWith(options, filterInput) : options;
    const _noIconComponents = {
        DropdownIndicator: ()=>null,
        IndicatorSeparator: ()=>null
    };
    let _components = isMulti ? {
        Option,
        MultiValue
    } : {};
    _components = noIcons ? {
        ..._components,
        ..._noIconComponents
    } : {
        ..._components,
        ...components
    };
    const selectedOptions = [];
    // Map array of values to an array of selected options
    if (value && Array.isArray(value)) {
        value.forEach((val)=>{
            const found = options.find((opt)=>opt.value === val);
            if (found) {
                selectedOptions.push(JSON.parse(JSON.stringify(found)));
            }
        });
    }
    return /*#__PURE__*/ (0,jsx_runtime.jsx)(react_select_esm/* ["default"] */.Ay, {
        inputId: `input-${id}`,
        className: classnames_default()(className, 'ohif-select customSelect__wrapper flex flex-1 flex-col'),
        "data-cy": `input-${id}`,
        classNamePrefix: "customSelect",
        isDisabled: isDisabled,
        isClearable: isClearable,
        isMulti: isMulti,
        isSearchable: isSearchable,
        menuPlacement: menuPlacement,
        closeMenuOnSelect: closeMenuOnSelect,
        hideSelectedOptions: hideSelectedOptions,
        components: _components,
        placeholder: placeholder,
        options: orderedOptions,
        blurInputOnSelect: true,
        menuPortalTarget: document.body,
        onInputChange: isSearchable ? setFilterInput : undefined,
        onMenuClose: isSearchable ? ()=>setFilterInput('') : undefined,
        styles: {
            menuPortal: (base)=>({
                    ...base,
                    zIndex: 9999
                })
        },
        value: value && Array.isArray(value) ? selectedOptions : value,
        onChange: (selectedOptions, { action })=>{
            if (selectedOptions === null) {
                return onChange(null, action);
            }
            const newSelection = !selectedOptions.length ? selectedOptions : selectedOptions.reduce((acc, curr)=>acc.concat([
                    curr.value
                ]), []);
            onChange(newSelection, action);
        }
    });
};
Select.propTypes = {
    className: (prop_types_default()).string,
    closeMenuOnSelect: (prop_types_default()).bool,
    hideSelectedOptions: (prop_types_default()).bool,
    isClearable: (prop_types_default()).bool,
    isDisabled: (prop_types_default()).bool,
    isMulti: (prop_types_default()).bool,
    isSearchable: (prop_types_default()).bool,
    noIcons: (prop_types_default()).bool,
    menuPlacement: prop_types_default().oneOf([
        'auto',
        'bottom',
        'top'
    ]),
    onChange: (prop_types_default()).func.isRequired,
    options: prop_types_default().arrayOf(prop_types_default().shape({
        value: (prop_types_default()).string,
        label: (prop_types_default()).string
    })),
    placeholder: (prop_types_default()).string,
    value: prop_types_default().oneOfType([
        prop_types_default().arrayOf((prop_types_default()).string),
        (prop_types_default()).any
    ])
};
/* export default */ var Select_Select = (Select);

;// CONCATENATED MODULE: ../ui/src/components/Select/index.js

/* export default */ var components_Select = (Select_Select);

;// CONCATENATED MODULE: ../ui/src/components/InputMultiSelect/InputMultiSelect.tsx





const InputMultiSelect = ({ id, label, isSortable, sortDirection, onLabelClick, value = [], placeholder = '', options = [], onChange })=>{
    return /*#__PURE__*/ (0,jsx_runtime.jsx)(components_InputLabelWrapper, {
        label: label,
        isSortable: isSortable,
        sortDirection: sortDirection,
        onLabelClick: onLabelClick,
        children: /*#__PURE__*/ (0,jsx_runtime.jsx)(components_Select, {
            id: id,
            placeholder: placeholder,
            className: "mt-2",
            options: options,
            value: value,
            isMulti: true,
            isClearable: false,
            isSearchable: true,
            closeMenuOnSelect: false,
            hideSelectedOptions: false,
            onChange: (selectedOptions, action)=>{
                switch(action){
                    case 'select-option':
                    case 'remove-value':
                    case 'deselect-option':
                    case 'clear':
                        onChange(selectedOptions);
                        break;
                    default:
                        break;
                }
            }
        })
    });
};
InputMultiSelect.propTypes = {
    id: (prop_types_default()).string,
    label: (prop_types_default()).string.isRequired,
    isSortable: (prop_types_default()).bool.isRequired,
    sortDirection: prop_types_default().oneOf([
        'ascending',
        'descending',
        'none'
    ]).isRequired,
    onLabelClick: (prop_types_default()).func.isRequired,
    onChange: (prop_types_default()).func.isRequired,
    placeholder: (prop_types_default()).string,
    /** Array of options to list as options */ options: prop_types_default().arrayOf(prop_types_default().shape({
        value: (prop_types_default()).string,
        label: (prop_types_default()).string
    })),
    /** Array of string values that exist in our list of options */ value: prop_types_default().arrayOf((prop_types_default()).string)
};
/* export default */ var InputMultiSelect_InputMultiSelect = (InputMultiSelect);

;// CONCATENATED MODULE: ../ui/src/components/InputMultiSelect/index.js

/* export default */ var components_InputMultiSelect = (InputMultiSelect_InputMultiSelect);

;// CONCATENATED MODULE: ../ui/src/components/InputGroup/InputGroup.tsx









const InputGroup = ({ inputMeta, values, onValuesChange, sorting, onSortingChange, isSortingEnabled })=>{
    const { sortBy, sortDirection } = sorting;
    const handleFilterLabelClick = (name)=>{
        if (isSortingEnabled) {
            let _sortDirection = 'descending';
            if (sortBy === name) {
                if (sortDirection === 'ascending') {
                    _sortDirection = 'descending';
                } else if (sortDirection === 'descending') {
                    _sortDirection = 'ascending';
                }
            }
            onSortingChange({
                sortBy: _sortDirection !== 'none' ? name : '',
                sortDirection: _sortDirection
            });
        }
    };
    const renderFieldInputComponent = ({ name, displayName, inputProps, isSortable, inputType })=>{
        const _isSortable = isSortable && isSortingEnabled;
        const _sortDirection = sortBy !== name ? 'none' : sortDirection;
        const onLabelClick = ()=>{
            handleFilterLabelClick(name);
        };
        const handleFieldChange = (newValue)=>{
            onValuesChange({
                ...values,
                [name]: newValue
            });
        };
        const handleDateRangeFieldChange = ({ startDate, endDate })=>{
            onValuesChange({
                ...values,
                [name]: {
                    startDate: startDate,
                    endDate: endDate
                }
            });
        };
        switch(inputType){
            case 'Text':
                return /*#__PURE__*/ (0,jsx_runtime.jsx)(components_InputText, {
                    id: name,
                    label: displayName,
                    isSortable: _isSortable,
                    sortDirection: _sortDirection,
                    onLabelClick: onLabelClick,
                    value: values[name],
                    onChange: handleFieldChange
                }, name);
            case 'MultiSelect':
                return /*#__PURE__*/ (0,jsx_runtime.jsx)(components_InputMultiSelect, {
                    id: name,
                    label: displayName,
                    isSortable: _isSortable,
                    sortDirection: _sortDirection,
                    onLabelClick: onLabelClick,
                    value: values[name],
                    onChange: handleFieldChange,
                    options: inputProps.options
                }, name);
            case 'DateRange':
                return /*#__PURE__*/ (0,jsx_runtime.jsx)(components_InputDateRange, {
                    id: name,
                    label: displayName,
                    isSortable: _isSortable,
                    sortDirection: _sortDirection,
                    onLabelClick: onLabelClick,
                    value: values[name],
                    onChange: handleDateRangeFieldChange
                }, name);
            case 'None':
                return /*#__PURE__*/ (0,jsx_runtime.jsx)(components_InputLabelWrapper, {
                    label: displayName,
                    isSortable: _isSortable,
                    sortDirection: _sortDirection,
                    onLabelClick: onLabelClick
                }, name);
            default:
                break;
        }
    };
    return /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
        className: "container relative m-auto flex flex-col",
        children: /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            className: "flex w-full flex-row",
            children: inputMeta.map((inputMeta)=>{
                return /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                    className: classnames_default()('pl-4 first:pl-12', getGridWidthClass(inputMeta.gridCol)),
                    children: renderFieldInputComponent(inputMeta)
                }, inputMeta.name);
            })
        })
    });
};
InputGroup.propTypes = {
    inputMeta: prop_types_default().arrayOf(prop_types_default().shape({
        name: (prop_types_default()).string.isRequired,
        displayName: (prop_types_default()).string.isRequired,
        inputType: prop_types_default().oneOf([
            'Text',
            'MultiSelect',
            'DateRange',
            'None'
        ]).isRequired,
        isSortable: (prop_types_default()).bool.isRequired,
        gridCol: prop_types_default().oneOf([
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9,
            10,
            11,
            12
        ]).isRequired,
        option: prop_types_default().arrayOf(prop_types_default().shape({
            value: (prop_types_default()).string,
            label: (prop_types_default()).string
        }))
    })).isRequired,
    values: (prop_types_default()).object.isRequired,
    onValuesChange: (prop_types_default()).func.isRequired,
    sorting: prop_types_default().shape({
        sortBy: (prop_types_default()).string,
        sortDirection: prop_types_default().oneOf([
            'ascending',
            'descending',
            'none'
        ])
    }).isRequired,
    onSortingChange: (prop_types_default()).func.isRequired,
    isSortingEnabled: (prop_types_default()).bool.isRequired
};
/* export default */ var InputGroup_InputGroup = (InputGroup);

;// CONCATENATED MODULE: ../ui/src/components/InputGroup/index.js

/* export default */ var components_InputGroup = (InputGroup_InputGroup);

;// CONCATENATED MODULE: ../ui/src/components/LegacyButton/LegacyButton.tsx




const LegacyButton_baseClasses = 'leading-none font-sans text-center justify-center items-center outline-none transition duration-300 ease-in-out focus:outline-none';
const LegacyButton_defaults = {
    color: 'default',
    disabled: false,
    fullWidth: false,
    rounded: 'medium',
    border: 'none',
    size: 'medium',
    type: 'button',
    variant: 'contained'
};
const roundedClasses = {
    none: '',
    small: 'rounded',
    medium: 'rounded-md',
    large: 'rounded-lg',
    full: 'rounded-full'
};
const variants = {
    text: {
        default: 'text-primary-light hover:bg-primary-light hover:text-white active:opacity-80 focus:bg-primary-light focus:text-white',
        primary: 'text-primary-main hover:bg-primary-main hover:text-white active:opacity-80 focus:bg-primary-main focus:text-white',
        secondary: 'text-secondary-light hover:bg-secondary-light hover:text-white active:opacity-80 focus:bg-secondary-light focus:text-white',
        white: 'text-white hover:bg-white hover:text-black active:opacity-80 focus:bg-white focus:text-black',
        black: 'text-black hover:bg-black hover:text-white focus:bg-black focus:text-white active:opacity-80'
    },
    outlined: {
        default: 'text-primary-light hover:bg-primary-light hover:text-black focus:text-black focus:bg-primary-light active:opacity-80',
        primary: 'text-primary-main hover:opacity-80 active:opacity-100 focus:opacity-80',
        secondary: 'text-secondary-light hover:opacity-80 active:opacity-100 focus:opacity-80',
        translucent: 'text-white hover:opacity-80 active:opacity-100 focus:opacity-80',
        white: 'text-black hover:bg-primary-main focus:bg-primary-main hover:border-black focus:border-black',
        black: 'text-white hover:bg-primary-main focus:bg-primary-main hover:border-black focus:border-black',
        primaryActive: 'text-primary-active hover:opacity-80 active:opacity-100 focus:opacity-80',
        primaryLight: 'border bg-transparent border-primary-main text-white hover:opacity-80 active:opacity-100 focus:opacity-80'
    },
    contained: {
        default: 'text-black hover:opacity-80 active:opacity-100 focus:opacity-80',
        primary: 'text-white hover:opacity-80 active:opacity-100 focus:opacity-80',
        primaryDark: 'text-primary-active hover:opacity-80 active:opacity-100 focus:opacity-80',
        secondary: 'text-white hover:opacity-80 active:opacity-100 focus:opacity-80',
        white: 'text-black hover:opacity-80 active:opacity-100 focus:opacity-80',
        black: 'text-white hover:opacity-80 active:opacity-100 focus:opacity-80',
        light: 'border text-black hover:opacity-80 active:opacity-100 focus:opacity-80'
    },
    disabled: {
        default: 'cursor-not-allowed opacity-50 text-black',
        primary: 'cursor-not-allowed opacity-50 text-white',
        secondary: 'cursor-not-allowed opacity-50 text-white',
        white: 'cursor-not-allowed opacity-50 text-black',
        black: 'cursor-not-allowed opacity-50 text-white',
        light: 'cursor-not-allowed opacity-50 border text-black'
    }
};
const defaultVariantBackGroundColor = {
    text: {
        default: '',
        primary: '',
        secondary: '',
        white: '',
        black: ''
    },
    outlined: {
        default: 'bg-transparent',
        primary: 'bg-transparent',
        secondary: 'bg-transparent',
        black: 'bg-black',
        white: ''
    },
    contained: {
        default: 'bg-primary-light',
        primary: 'bg-primary-main',
        primaryDark: 'bg-primary-dark',
        secondary: 'bg-secondary-light',
        white: 'bg-white',
        black: 'bg-black',
        light: 'bg-primary-light'
    },
    disabled: {
        default: 'bg-primary-light',
        primary: 'bg-primary-main',
        secondary: 'bg-secondary-light',
        white: 'bg-white',
        black: 'bg-black',
        light: 'bg-primary-light'
    }
};
const _getVariantClass = (variant, color, bgColor = null)=>{
    const defaultBackgroundColor = defaultVariantBackGroundColor[variant][color];
    if (!bgColor) {
        bgColor = defaultBackgroundColor;
    }
    return `${variants[variant][color]} ${bgColor}`;
};
const borderClasses = {
    none: '',
    light: 'border border-primary-light',
    primary: 'border border-primary-main',
    primaryActive: 'border border-primary-active',
    secondary: 'border border-secondary-light',
    white: 'border border-white',
    black: 'border border-black'
};
const sizeClasses = {
    small: 'py-2 px-2 text-sm min-w-md',
    medium: 'py-2 px-2 text-lg min-w-md',
    large: 'py-2 px-6 text-xl min-w-md',
    initial: ''
};
const fullWidthClasses = {
    true: 'flex w-full',
    false: 'inline-flex'
};
const LegacyButton = ({ children = '', variant = LegacyButton_defaults.variant, color = LegacyButton_defaults.color, border = LegacyButton_defaults.border, size = LegacyButton_defaults.size, rounded = LegacyButton_defaults.rounded, disabled = LegacyButton_defaults.disabled, type = LegacyButton_defaults.type, fullWidth = LegacyButton_defaults.fullWidth, bgColor = null, startIcon: startIconProp, endIcon: endIconProp, name, className, onClick = ()=>{}, /** TODO: All possible props should be explicitly defined -- avoid spreading props  */ ...rest })=>{
    const startIcon = startIconProp && /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
        className: "mr-2",
        children: /*#__PURE__*/ react.cloneElement(startIconProp, {
            className: classnames_default()('w-4 h-4 fill-current')
        })
    });
    const endIcon = endIconProp && /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
        className: "ml-2",
        children: /*#__PURE__*/ react.cloneElement(endIconProp, {
            className: classnames_default()('w-4 h-4 fill-current')
        })
    });
    const buttonElement = (0,react.useRef)(null);
    const handleOnClick = (e)=>{
        buttonElement.current.blur();
        if (!disabled) {
            onClick(e);
        }
    };
    const finalClassName = classnames_default()(LegacyButton_baseClasses, _getVariantClass(variant, color, bgColor), borderClasses[border], roundedClasses[rounded], sizeClasses[size], fullWidthClasses[fullWidth], className);
    return /*#__PURE__*/ (0,jsx_runtime.jsxs)("button", {
        className: finalClassName,
        disabled: disabled,
        ref: buttonElement,
        onClick: handleOnClick,
        type: type,
        "data-cy": `${name}-btn`,
        ...rest,
        children: [
            startIcon,
            children,
            endIcon
        ]
    });
};
LegacyButton.propTypes = {
    /** What is inside the button, can be text or react component */ children: (prop_types_default()).node,
    /** Callback to be called when the button is clicked  */ onClick: (prop_types_default()).func.isRequired,
    /** Button size  */ size: prop_types_default().oneOf([
        'small',
        'medium',
        'large',
        'initial',
        'inherit'
    ]),
    /** Button corner roundness  */ rounded: prop_types_default().oneOf([
        'none',
        'small',
        'medium',
        'large',
        'full'
    ]),
    variant: prop_types_default().oneOf([
        'text',
        'outlined',
        'contained',
        'disabled'
    ]),
    /* color prop must have all the possible keys of variants defined above */ color: prop_types_default().oneOf([
        'default',
        'primary',
        'primaryDark',
        'primaryActive',
        'secondary',
        'white',
        'black',
        'inherit',
        'light',
        'translucent'
    ]),
    border: prop_types_default().oneOf([
        'none',
        'light',
        'default',
        'primary',
        'primaryActive',
        'secondary',
        'white',
        'black'
    ]),
    /** Whether the button should have full width  */ fullWidth: (prop_types_default()).bool,
    /** Whether the button should be disabled  */ disabled: (prop_types_default()).bool,
    /** Button type  */ type: (prop_types_default()).string,
    name: (prop_types_default()).string,
    /** Button start icon name - if any icon is specified  */ startIcon: (prop_types_default()).node,
    /** Button end icon name - if any icon is specified  */ endIcon: (prop_types_default()).node,
    /** Additional TailwindCSS classnames */ className: (prop_types_default()).string,
    /** Background color for the button to override*/ bgColor: (prop_types_default()).string
};
/* export default */ var LegacyButton_LegacyButton = (LegacyButton);

;// CONCATENATED MODULE: ../ui/src/components/LegacyButton/index.js

/* export default */ var components_LegacyButton = (LegacyButton_LegacyButton);

;// CONCATENATED MODULE: ../ui/src/components/LegacyButtonGroup/LegacyButtonGroup.tsx




const baseButtonClass = 'border outline-none';
const LegacyButtonGroup_roundedClasses = {
    vertical: {
        none: '',
        small: 'first:rounded-t last:rounded-b',
        medium: 'first:rounded-t-md last:rounded-b-md',
        large: 'first:rounded-t-lg last:rounded-b-lg',
        full: 'first:rounded-t-full last:rounded-b-full'
    },
    horizontal: {
        none: '',
        small: 'first:rounded-l last:rounded-r',
        medium: 'first:rounded-l-md last:rounded-r-md',
        large: 'first:rounded-l-lg last:rounded-r-lg',
        full: 'first:rounded-l-full last:rounded-r-full'
    }
};
const LegacyButtonGroup_borderClasses = {
    text: {
        vertical: 'border-t-0 border-l-0 border-r-0 last:border-b-0',
        horizontal: 'border-l-0 border-t-0 border-b-0 last:border-r-0'
    },
    outlined: {
        vertical: 'border border-b-0 last:border-b',
        horizontal: 'border border-r-0 last:border-r'
    },
    contained: {
        vertical: 'border-t-0 border-l-0 border-r-0 last:border-b-0',
        horizontal: 'border-l-0 border-t-0 border-b-0 last:border-r-0'
    }
};
const variantClasses = {
    text: {
        default: 'border-primary-light',
        primary: 'border-primary-main',
        secondary: 'border-secondary-light',
        white: 'border-white',
        black: 'border-primary-main'
    },
    outlined: {
        default: '',
        primary: '',
        secondary: 'border border-secondary-light',
        white: '',
        black: 'border-primary-main group-hover:bg-primary-main group-hover:border-black'
    },
    contained: {
        default: 'border-white ',
        primary: 'border-white ',
        secondary: 'border-white ',
        white: 'border-black',
        black: 'border-primary-main'
    }
};
const orientationClasses = {
    vertical: 'flex-col',
    horizontal: 'flex-row'
};
const baseDisplayClass = 'inline-flex';
const fullWidthDisplayClass = 'flex';
// css class that are applied for buttons that not the first or last
const nonFirstLastClasses = {
    vertical: 'border-t-0 border-b-0',
    horizontal: 'border-l-0 last:border-r-0'
};
const LegacyButtonGroup = ({ children, className, disabled = false, fullWidth = false, color = 'default', orientation = 'horizontal', rounded = 'medium', size = 'medium', variant = 'outlined', splitBorder = true, ...other })=>{
    const ref = (0,react.useRef)(null);
    const buttonClasses = classnames_default()(baseButtonClass, LegacyButtonGroup_borderClasses[variant] && LegacyButtonGroup_borderClasses[variant][orientation], variantClasses[variant] && variantClasses[variant][color], LegacyButtonGroup_roundedClasses[orientation] && LegacyButtonGroup_roundedClasses[orientation][rounded]);
    return /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
        role: "group",
        className: classnames_default()('group', className, orientationClasses[orientation], fullWidth ? fullWidthDisplayClass : baseDisplayClass),
        ref: ref,
        ...other,
        children: react.Children.map(children, (child, index)=>{
            const isFirst = index === 0;
            const isLast = index === react.Children.count(children) - 1;
            const isNotFirstOrLast = !isFirst && !isLast;
            if (!/*#__PURE__*/ react.isValidElement(child)) {
                return null;
            }
            return /*#__PURE__*/ react.cloneElement(child, {
                className: classnames_default()(buttonClasses, child.props.className, !splitBorder && isNotFirstOrLast && nonFirstLastClasses[orientation], !splitBorder && isLast && 'last:border-l-0'),
                disabled: child.props.disabled || disabled,
                color: child.props.color || color,
                fullWidth,
                rounded: 'none',
                size: child.props.size || size,
                variant: child.props.variant || variant
            });
        })
    });
};
LegacyButtonGroup.propTypes = {
    children: (prop_types_default()).node.isRequired,
    className: (prop_types_default()).string,
    color: prop_types_default().oneOf([
        'default',
        'inherit',
        'primary',
        'secondary',
        'white',
        'black'
    ]),
    disabled: (prop_types_default()).bool,
    fullWidth: (prop_types_default()).bool,
    orientation: prop_types_default().oneOf([
        'vertical',
        'horizontal'
    ]),
    rounded: prop_types_default().oneOf([
        'none',
        'small',
        'medium',
        'large',
        'full'
    ]),
    size: prop_types_default().oneOf([
        'small',
        'medium',
        'large',
        'inherit'
    ]),
    variant: prop_types_default().oneOf([
        'text',
        'outlined',
        'contained'
    ])
};
/* export default */ var LegacyButtonGroup_LegacyButtonGroup = (LegacyButtonGroup);

;// CONCATENATED MODULE: ../ui/src/components/LegacyButtonGroup/index.js

/* export default */ var components_LegacyButtonGroup = (LegacyButtonGroup_LegacyButtonGroup);

;// CONCATENATED MODULE: ../ui/src/components/Table/Table.tsx




const Table = ({ children, className = '', fullWidth = true, style = {} })=>{
    const classes = {
        base: 'text-lg text-white',
        fullWidth: {
            true: 'w-full',
            false: ''
        }
    };
    return /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
        className: classnames_default()(classes.base, classes.fullWidth[fullWidth], className),
        style: style,
        children: children
    });
};
Table.propTypes = {
    fullWidth: (prop_types_default()).bool,
    children: (prop_types_default()).node.isRequired,
    className: (prop_types_default()).string,
    style: (prop_types_default()).object
};
/* export default */ var Table_Table = (Table);

;// CONCATENATED MODULE: ../ui/src/components/Table/index.js

/* export default */ var components_Table = (Table_Table);

;// CONCATENATED MODULE: ../ui/src/components/TableHead/TableHead.tsx




const TableHead = ({ children, className = '', style = {} })=>{
    return /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
        className: classnames_default()('bg-secondary-dark border-secondary-light flex border-b pr-2 font-bold', className),
        style: style,
        children: /*#__PURE__*/ react.isValidElement(children) ? /*#__PURE__*/ react.cloneElement(children, {
            isTableHead: true
        }) : children
    });
};
TableHead.propTypes = {
    children: function(props, propName, componentName) {
        const elements = react.Children.toArray(props.children);
        const isString = elements.some((child)=>typeof child === 'string');
        if (isString) {
            return new Error(`Failed prop type: Invalid prop ${propName} supplied to ${componentName}, expected a valid element instead of a string.`);
        }
        const isInvalidElement = elements.some((child)=>!/*#__PURE__*/ react.isValidElement(child));
        if (isInvalidElement) {
            return new Error(`Failed prop type: Invalid prop ${propName} supplied to ${componentName}, expected a valid node element.`);
        }
    },
    className: (prop_types_default()).string,
    style: (prop_types_default()).object
};
/* export default */ var TableHead_TableHead = (TableHead);

;// CONCATENATED MODULE: ../ui/src/components/TableHead/index.js

/* export default */ var components_TableHead = (TableHead_TableHead);

;// CONCATENATED MODULE: ../ui/src/components/TableBody/TableBody.tsx




const TableBody = ({ children, className = '', style = {} })=>{
    return /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
        className: classnames_default()('ohif-scrollbar mt-2 max-h-48 overflow-y-scroll', className),
        style: style,
        children: /*#__PURE__*/ react.isValidElement(children) ? /*#__PURE__*/ react.cloneElement(children, {
            isTableHead: false
        }) : children
    });
};
TableBody.propTypes = {
    children: function(props, propName, componentName) {
        const elements = react.Children.toArray(props.children);
        const isString = elements.some((child)=>typeof child === 'string');
        if (isString) {
            return new Error(`Failed prop type: Invalid prop ${propName} supplied to ${componentName}, expected a valid element instead of a string.`);
        }
        const isInvalidElement = elements.some((child)=>!/*#__PURE__*/ react.isValidElement(child));
        if (isInvalidElement) {
            return new Error(`Failed prop type: Invalid prop ${propName} supplied to ${componentName}, expected a valid node element.`);
        }
    },
    className: (prop_types_default()).string,
    style: (prop_types_default()).object
};
/* export default */ var TableBody_TableBody = (TableBody);

;// CONCATENATED MODULE: ../ui/src/components/TableBody/index.js

/* export default */ var components_TableBody = (TableBody_TableBody);

;// CONCATENATED MODULE: ../ui/src/components/TableRow/TableRow.tsx




const TableRow = ({ children, className = '', isTableHead = false, style = {} })=>{
    const childrens = react.Children.map(children, (child)=>{
        const isValidReactElement = /*#__PURE__*/ react.isValidElement(child);
        return isValidReactElement ? /*#__PURE__*/ react.cloneElement(child, {
            isTableHead,
            cellsNum: children.length
        }) : children;
    });
    return /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
        className: classnames_default()('flex w-full', className),
        style: style,
        children: childrens
    });
};
TableRow.propTypes = {
    isTableHead: (prop_types_default()).bool,
    children: function(props, propName, componentName) {
        const elements = react.Children.toArray(props.children);
        const isString = elements.some((child)=>typeof child === 'string');
        if (isString) {
            return new Error(`Failed prop type: Invalid prop ${propName} supplied to ${componentName}, expected a valid element instead of a string.`);
        }
        const isInvalidElement = elements.some((child)=>!/*#__PURE__*/ react.isValidElement(child));
        if (isInvalidElement) {
            return new Error(`Failed prop type: Invalid prop ${propName} supplied to ${componentName}, expected a valid node element.`);
        }
    },
    className: (prop_types_default()).string,
    style: (prop_types_default()).object
};
/* export default */ var TableRow_TableRow = (TableRow);

;// CONCATENATED MODULE: ../ui/src/components/TableRow/index.js

/* export default */ var components_TableRow = (TableRow_TableRow);

;// CONCATENATED MODULE: ../ui/src/components/TableCell/TableCell.tsx




const TableCell = ({ children, className = '', colSpan = 1, // ignored because we don't want to expose this prop
// eslint-disable-next-line react/prop-types
cellsNum, isTableHead = false, align = 'left', style = {} })=>{
    const classes = {
        align: {
            left: 'text-left',
            center: 'text-center',
            right: 'text-right',
            justify: 'text-justify'
        },
        isTableHead: {
            true: '',
            false: 'border-r border-secondary-light'
        }
    };
    return /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
        className: classnames_default()('break-all px-2 last:border-r-0', `w-${colSpan}/${cellsNum}`, classes.align[align], classes.isTableHead[isTableHead], className),
        style: style,
        children: children
    });
};
TableCell.propTypes = {
    align: prop_types_default().oneOf([
        'left',
        'center',
        'right',
        'justify'
    ]),
    children: (prop_types_default()).node.isRequired,
    className: (prop_types_default()).string,
    colSpan: (prop_types_default()).number,
    isTableHead: (prop_types_default()).bool,
    style: (prop_types_default()).object
};
/* export default */ var TableCell_TableCell = (TableCell);

;// CONCATENATED MODULE: ../ui/src/components/TableCell/index.js

/* export default */ var components_TableCell = (TableCell_TableCell);

;// CONCATENATED MODULE: ../ui/src/components/StudyListExpandedRow/StudyListExpandedRow.tsx








const StudyListExpandedRow = ({ seriesTableColumns, seriesTableDataSource, children })=>{
    return /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
        className: "w-full bg-black py-4 pl-12 pr-2",
        children: [
            /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                className: "block",
                children: children
            }),
            /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                className: "mt-4",
                children: /*#__PURE__*/ (0,jsx_runtime.jsxs)(components_Table, {
                    children: [
                        /*#__PURE__*/ (0,jsx_runtime.jsx)(components_TableHead, {
                            children: /*#__PURE__*/ (0,jsx_runtime.jsx)(components_TableRow, {
                                children: Object.keys(seriesTableColumns).map((columnKey)=>{
                                    return /*#__PURE__*/ (0,jsx_runtime.jsx)(components_TableCell, {
                                        children: seriesTableColumns[columnKey]
                                    }, columnKey);
                                })
                            })
                        }),
                        /*#__PURE__*/ (0,jsx_runtime.jsx)(components_TableBody, {
                            children: seriesTableDataSource.map((row, i)=>/*#__PURE__*/ (0,jsx_runtime.jsx)(components_TableRow, {
                                    children: Object.keys(row).map((cellKey)=>{
                                        const content = row[cellKey];
                                        return /*#__PURE__*/ (0,jsx_runtime.jsx)(components_TableCell, {
                                            className: "truncate",
                                            children: content
                                        }, cellKey);
                                    })
                                }, i))
                        })
                    ]
                })
            })
        ]
    });
};
StudyListExpandedRow.propTypes = {
    seriesTableDataSource: prop_types_default().arrayOf((prop_types_default()).object).isRequired,
    seriesTableColumns: (prop_types_default()).object.isRequired,
    children: (prop_types_default()).node.isRequired
};
/* export default */ var StudyListExpandedRow_StudyListExpandedRow = (StudyListExpandedRow);

;// CONCATENATED MODULE: ../ui/src/components/StudyListExpandedRow/index.js

/* export default */ var components_StudyListExpandedRow = (StudyListExpandedRow_StudyListExpandedRow);

;// CONCATENATED MODULE: ../ui/src/components/StudyListFilter/StudyListFilter.tsx








const StudyListFilter = ({ filtersMeta, filterValues, onChange, clearFilters, isFiltering, numOfStudies, onUploadClick, getDataSourceConfigurationComponent })=>{
    const { t } = (0,es.useTranslation)('StudyList');
    const { sortBy, sortDirection } = filterValues;
    const filterSorting = {
        sortBy,
        sortDirection
    };
    const setFilterSorting = (sortingValues)=>{
        onChange({
            ...filterValues,
            ...sortingValues
        });
    };
    const isSortingEnabled = numOfStudies > 0 && numOfStudies <= 100;
    return /*#__PURE__*/ (0,jsx_runtime.jsxs)(react.Fragment, {
        children: [
            /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                children: /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                    className: "bg-black",
                    children: /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                        className: "container relative mx-auto flex flex-col pt-5",
                        children: /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                            className: "mb-5 flex flex-row justify-between",
                            children: [
                                /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                                    className: "flex min-w-[1px] shrink flex-row items-center gap-6",
                                    children: [
                                        /*#__PURE__*/ (0,jsx_runtime.jsx)(components_Typography, {
                                            variant: "h6",
                                            className: "text-white",
                                            children: t('StudyList')
                                        }),
                                        getDataSourceConfigurationComponent && getDataSourceConfigurationComponent(),
                                        onUploadClick && /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                                            className: "text-primary-active flex cursor-pointer items-center gap-2 self-center text-lg font-semibold",
                                            onClick: onUploadClick,
                                            children: [
                                                /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Icons.Upload, {}),
                                                /*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
                                                    children: t('Upload')
                                                })
                                            ]
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                                    className: "flex h-[34px] flex-row items-center",
                                    children: [
                                        isFiltering && /*#__PURE__*/ (0,jsx_runtime.jsx)(components_LegacyButton, {
                                            rounded: "full",
                                            variant: "outlined",
                                            color: "primaryActive",
                                            border: "primaryActive",
                                            className: "mx-8",
                                            startIcon: /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Icons.Cancel, {}),
                                            onClick: clearFilters,
                                            children: t('ClearFilters')
                                        }),
                                        /*#__PURE__*/ (0,jsx_runtime.jsx)(components_Typography, {
                                            variant: "h6",
                                            className: "mr-2",
                                            "data-cy": 'num-studies',
                                            children: numOfStudies > 100 ? '>100' : numOfStudies
                                        }),
                                        /*#__PURE__*/ (0,jsx_runtime.jsx)(components_Typography, {
                                            variant: "h6",
                                            className: "text-primary-light",
                                            children: `${t('Studies')} `
                                        })
                                    ]
                                })
                            ]
                        })
                    })
                })
            }),
            /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                className: "sticky -top-1 z-10 mx-auto border-b-4 border-black",
                children: [
                    /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                        className: "bg-primary-dark pt-3 pb-3",
                        children: /*#__PURE__*/ (0,jsx_runtime.jsx)(components_InputGroup, {
                            inputMeta: filtersMeta,
                            values: filterValues,
                            onValuesChange: onChange,
                            sorting: filterSorting,
                            onSortingChange: setFilterSorting,
                            isSortingEnabled: isSortingEnabled
                        })
                    }),
                    numOfStudies > 100 && /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                        className: "container m-auto",
                        children: /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                            className: "bg-primary-main rounded-b py-1 text-center text-base",
                            children: /*#__PURE__*/ (0,jsx_runtime.jsx)("p", {
                                className: "text-white",
                                children: t('Filter list to 100 studies or less to enable sorting')
                            })
                        })
                    })
                ]
            })
        ]
    });
};
StudyListFilter.propTypes = {
    filtersMeta: prop_types_default().arrayOf(prop_types_default().shape({
        /** Identifier used to map a field to it's value in `filterValues` */ name: (prop_types_default()).string.isRequired,
        /** Friendly label for filter field */ displayName: (prop_types_default()).string.isRequired,
        /** One of the supported filter field input types */ inputType: prop_types_default().oneOf([
            'Text',
            'MultiSelect',
            'DateRange',
            'None'
        ]).isRequired,
        isSortable: (prop_types_default()).bool.isRequired,
        /** Size of filter field in a 12-grid system */ gridCol: prop_types_default().oneOf([
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9,
            10,
            11,
            12
        ]).isRequired,
        /** Options for a "MultiSelect" inputType */ option: prop_types_default().arrayOf(prop_types_default().shape({
            value: (prop_types_default()).string,
            label: (prop_types_default()).string
        }))
    })).isRequired,
    filterValues: (prop_types_default()).object.isRequired,
    numOfStudies: (prop_types_default()).number.isRequired,
    onChange: (prop_types_default()).func.isRequired,
    clearFilters: (prop_types_default()).func.isRequired,
    isFiltering: (prop_types_default()).bool.isRequired,
    onUploadClick: (prop_types_default()).func,
    getDataSourceConfigurationComponent: (prop_types_default()).func
};
/* export default */ var StudyListFilter_StudyListFilter = (StudyListFilter);

;// CONCATENATED MODULE: ../ui/src/components/StudyListFilter/index.js


;// CONCATENATED MODULE: ../ui/src/components/StudyListPagination/StudyListPagination.tsx








const StudyListPagination = ({ onChangePage, currentPage, perPage, onChangePerPage })=>{
    const { t } = (0,es.useTranslation)('StudyList');
    const navigateToPage = (page)=>{
        const toPage = page < 1 ? 1 : page;
        onChangePage(toPage);
    };
    const ranges = [
        {
            value: '25',
            label: '25'
        },
        {
            value: '50',
            label: '50'
        },
        {
            value: '100',
            label: '100'
        }
    ];
    const [selectedRange, setSelectedRange] = (0,react.useState)(ranges.find((r)=>r.value === perPage));
    const onSelectedRange = (selectedRange)=>{
        setSelectedRange(selectedRange);
        onChangePerPage(selectedRange.value);
    };
    return /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
        className: "bg-black py-10",
        children: /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            className: "container relative m-auto px-8",
            children: /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                className: "flex justify-between",
                children: [
                    /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                        className: "flex items-center",
                        children: [
                            /*#__PURE__*/ (0,jsx_runtime.jsx)(components_Select, {
                                id: "rows-per-page",
                                className: "border-primary-main relative mr-3 w-24",
                                options: ranges,
                                value: selectedRange,
                                isMulti: false,
                                isClearable: false,
                                isSearchable: false,
                                closeMenuOnSelect: false,
                                hideSelectedOptions: true,
                                onChange: onSelectedRange
                            }),
                            /*#__PURE__*/ (0,jsx_runtime.jsx)(components_Typography, {
                                className: "text-base opacity-60",
                                children: t('Results per page')
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                        className: "",
                        children: /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                            className: "flex items-center",
                            children: [
                                /*#__PURE__*/ (0,jsx_runtime.jsxs)(components_Typography, {
                                    className: "mr-4 text-base opacity-60",
                                    children: [
                                        t('Page'),
                                        " ",
                                        currentPage
                                    ]
                                }),
                                /*#__PURE__*/ (0,jsx_runtime.jsxs)(components_LegacyButtonGroup, {
                                    children: [
                                        /*#__PURE__*/ (0,jsx_runtime.jsx)(components_LegacyButton, {
                                            size: "initial",
                                            className: "px-4 py-2 text-base",
                                            color: "translucent",
                                            border: "primary",
                                            variant: "outlined",
                                            onClick: ()=>navigateToPage(1),
                                            children: `<<`
                                        }),
                                        /*#__PURE__*/ (0,jsx_runtime.jsx)(components_LegacyButton, {
                                            size: "initial",
                                            className: "py-2 px-2 text-base",
                                            color: "translucent",
                                            border: "primary",
                                            variant: "outlined",
                                            onClick: ()=>navigateToPage(currentPage - 1),
                                            children: t('Previous')
                                        }),
                                        /*#__PURE__*/ (0,jsx_runtime.jsx)(components_LegacyButton, {
                                            size: "initial",
                                            className: "py-2 px-4 text-base",
                                            color: "translucent",
                                            border: "primary",
                                            variant: "outlined",
                                            onClick: ()=>navigateToPage(currentPage + 1),
                                            children: t('Next')
                                        })
                                    ]
                                })
                            ]
                        })
                    })
                ]
            })
        })
    });
};
StudyListPagination.propTypes = {
    onChangePage: (prop_types_default()).func.isRequired,
    currentPage: (prop_types_default()).number.isRequired,
    perPage: (prop_types_default()).number.isRequired,
    onChangePerPage: (prop_types_default()).func.isRequired
};
/* export default */ var StudyListPagination_StudyListPagination = (StudyListPagination);

;// CONCATENATED MODULE: ../ui/src/components/StudyListPagination/index.js

/* export default */ var components_StudyListPagination = (StudyListPagination_StudyListPagination);

;// CONCATENATED MODULE: ../ui/src/components/StudyListTable/StudyListTableRow.tsx






const StudyListTableRow = (props)=>{
    const { tableData } = props;
    const { row, expandedContent, onClickRow, isExpanded, dataCY, clickableCY } = tableData;
    return /*#__PURE__*/ (0,jsx_runtime.jsx)(jsx_runtime.Fragment, {
        children: /*#__PURE__*/ (0,jsx_runtime.jsx)("tr", {
            className: "select-none",
            "data-cy": dataCY,
            children: /*#__PURE__*/ (0,jsx_runtime.jsx)("td", {
                className: classnames_default()('border-0 p-0', {
                    'border-secondary-light bg-primary-dark border-b': isExpanded
                }),
                children: /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                    className: classnames_default()('w-full transition duration-300', {
                        'border-primary-light hover:border-secondary-light mb-2 overflow-visible rounded border': isExpanded
                    }, {
                        'border-transparent': !isExpanded
                    }),
                    children: /*#__PURE__*/ (0,jsx_runtime.jsx)("table", {
                        className: classnames_default()('w-full p-4'),
                        children: /*#__PURE__*/ (0,jsx_runtime.jsxs)("tbody", {
                            children: [
                                /*#__PURE__*/ (0,jsx_runtime.jsx)("tr", {
                                    className: classnames_default()('hover:bg-secondary-main cursor-pointer transition duration-300', {
                                        'bg-primary-dark': !isExpanded
                                    }, {
                                        'bg-secondary-dark': isExpanded
                                    }),
                                    onClick: onClickRow,
                                    "data-cy": clickableCY,
                                    children: row.map((cell, index)=>{
                                        const { content, title, gridCol } = cell;
                                        return /*#__PURE__*/ (0,jsx_runtime.jsx)("td", {
                                            className: classnames_default()('truncate px-4 py-2 text-base', {
                                                'border-secondary-light border-b': !isExpanded
                                            }, getGridWidthClass(gridCol) || ''),
                                            style: {
                                                maxWidth: 0
                                            },
                                            title: title,
                                            children: /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                                                className: "flex",
                                                children: [
                                                    index === 0 && /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                                                        children: isExpanded ? /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Icons.ChevronOpen, {
                                                            className: "-mt-1 mr-4 inline-flex"
                                                        }) : /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Icons.ChevronClosed, {
                                                            className: "-mt-1 mr-4 inline-flex rotate-180"
                                                        })
                                                    }),
                                                    /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                                                        className: classnames_default()({
                                                            'overflow-hidden': true
                                                        }, {
                                                            truncate: true
                                                        }),
                                                        children: content
                                                    })
                                                ]
                                            })
                                        }, index);
                                    })
                                }),
                                isExpanded && /*#__PURE__*/ (0,jsx_runtime.jsx)("tr", {
                                    className: "max-h-0 w-full select-text overflow-hidden bg-black",
                                    children: /*#__PURE__*/ (0,jsx_runtime.jsx)("td", {
                                        colSpan: row.length,
                                        children: expandedContent
                                    })
                                })
                            ]
                        })
                    })
                })
            })
        })
    });
};
StudyListTableRow.propTypes = {
    tableData: prop_types_default().shape({
        /** A table row represented by an array of "cell" objects */ row: prop_types_default().arrayOf(prop_types_default().shape({
            key: (prop_types_default()).string.isRequired,
            /** Optional content to render in row's cell */ content: (prop_types_default()).node,
            /** Title attribute to use for provided content */ title: (prop_types_default()).string,
            gridCol: (prop_types_default()).number.isRequired
        })).isRequired,
        expandedContent: (prop_types_default()).node.isRequired,
        onClickRow: (prop_types_default()).func.isRequired,
        isExpanded: (prop_types_default()).bool.isRequired,
        dataCY: (prop_types_default()).string,
        clickableCY: (prop_types_default()).string
    })
};
/* export default */ var StudyListTable_StudyListTableRow = (StudyListTableRow);

;// CONCATENATED MODULE: ../ui/src/components/StudyListTable/StudyListTable.tsx




const StudyListTable_StudyListTable = ({ tableDataSource, querying })=>{
    return /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
        className: "bg-black",
        children: /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            className: "container relative m-auto",
            children: /*#__PURE__*/ (0,jsx_runtime.jsx)("table", {
                className: "w-full text-white",
                children: /*#__PURE__*/ (0,jsx_runtime.jsx)("tbody", {
                    "data-cy": "study-list-results",
                    "data-querying": querying,
                    children: tableDataSource.map((tableData, i)=>{
                        return /*#__PURE__*/ (0,jsx_runtime.jsx)(StudyListTable_StudyListTableRow, {
                            tableData: tableData
                        }, i);
                    })
                })
            })
        })
    });
};
StudyListTable_StudyListTable.propTypes = {
    tableDataSource: prop_types_default().arrayOf(prop_types_default().shape({
        row: (prop_types_default()).array.isRequired,
        expandedContent: (prop_types_default()).node.isRequired,
        querying: (prop_types_default()).bool,
        onClickRow: (prop_types_default()).func.isRequired,
        isExpanded: (prop_types_default()).bool.isRequired
    }))
};
/* export default */ var components_StudyListTable_StudyListTable = (StudyListTable_StudyListTable);

;// CONCATENATED MODULE: ../ui/src/components/StudyListTable/index.js


/* export default */ var components_StudyListTable = ((/* unused pure expression or super */ null && (StudyListTable)));


;// CONCATENATED MODULE: ../ui/src/components/Button/ButtonEnums.ts
var ButtonEnums_type = /*#__PURE__*/ function(type) {
    type["primary"] = "primary";
    type["secondary"] = "secondary";
    return type;
}(ButtonEnums_type || {});
var ButtonEnums_size = /*#__PURE__*/ function(size) {
    size["medium"] = "medium";
    size["smallTall"] = "smallTall";
    size["small"] = "small";
    return size;
}(ButtonEnums_size || {});
var ButtonEnums_orientation = /*#__PURE__*/ (/* unused pure expression or super */ null && (function(orientation) {
    orientation["horizontal"] = "horizontal";
    orientation["vertical"] = "vertical";
    return orientation;
}(ButtonEnums_orientation || {})));


// EXTERNAL MODULE: ../../node_modules/lodash.debounce/index.js
var lodash_debounce = __webpack_require__(30072);
var lodash_debounce_default = /*#__PURE__*/__webpack_require__.n(lodash_debounce);
// EXTERNAL MODULE: ../../node_modules/react-dom/index.js
var react_dom = __webpack_require__(43144);
;// CONCATENATED MODULE: ../ui/src/components/Tooltip/tooltip.css
// extracted by css-extract-rspack-plugin

;// CONCATENATED MODULE: ../ui/src/components/Tooltip/Tooltip.tsx








const arrowPositionStyle = {
    bottom: {
        top: -15,
        left: '50%',
        transform: 'translateX(-50%)'
    },
    'bottom-left': {
        top: -15,
        left: 5
    },
    'bottom-right': {
        top: -15,
        right: 5
    },
    right: {
        top: 'calc(50% - 8px)',
        left: -15,
        transform: 'rotate(270deg)'
    },
    left: {
        top: 'calc(50% - 8px)',
        right: -15,
        transform: 'rotate(-270deg)'
    },
    top: {
        bottom: -15,
        left: '50%',
        transform: 'translateX(-50%) rotate(180deg)'
    }
};
const Tooltip = ({ content, secondaryContent = null, isSticky = false, position = 'bottom', className, tight = false, children, isDisabled = false, tooltipBoxClassName, // time to show/hide the tooltip on mouse over and  mouse out events (default: 300ms)
showHideDelay = 300, onHide })=>{
    const [isActive, setIsActive] = (0,react.useState)(false);
    const isOpen = (0,react.useMemo)(()=>(isSticky || isActive) && !isDisabled, [
        isSticky,
        isActive,
        isDisabled
    ]);
    const { t } = (0,es.useTranslation)('Buttons');
    const tooltipContainer = document.getElementById('react-portal');
    const [coords, setCoords] = (0,react.useState)({
        x: 999999,
        y: 999999
    });
    const parentRef = (0,react.useRef)(null);
    const tooltipRef = (0,react.useRef)(null);
    const handleMouseOverDebounced = (0,react.useMemo)(()=>lodash_debounce_default()(()=>setIsActive(true), showHideDelay), [
        showHideDelay
    ]);
    const handleMouseOutDebounced = (0,react.useMemo)(()=>lodash_debounce_default()(()=>setIsActive(false), showHideDelay), [
        showHideDelay
    ]);
    const handleMouseOver = ()=>{
        handleMouseOutDebounced.cancel();
        handleMouseOverDebounced();
    };
    const handleMouseOut = ()=>{
        handleMouseOverDebounced.cancel();
        handleMouseOutDebounced();
    };
    (0,react.useEffect)(()=>{
        return ()=>{
            handleMouseOverDebounced.cancel();
            handleMouseOutDebounced.cancel();
        };
    }, [
        handleMouseOverDebounced,
        handleMouseOutDebounced
    ]);
    (0,react.useEffect)(()=>{
        if (!isOpen && onHide) {
            onHide();
        }
    }, [
        isOpen,
        onHide
    ]);
    (0,react.useEffect)(()=>{
        if (parentRef.current && tooltipRef.current) {
            const parentRect = parentRef.current.getBoundingClientRect();
            const tooltipRect = tooltipRef.current.getBoundingClientRect();
            const parentWidth = parentRect.width;
            const parentHeight = parentRect.height;
            const tooltipWidth = tooltipRect.width;
            let newX = 0;
            let newY = 0;
            switch(position){
                case 'bottom':
                    newX = parentRect.left + parentWidth / 2;
                    newY = parentRect.top + parentHeight;
                    break;
                case 'top':
                    newX = parentRect.left + parentWidth / 2;
                    newY = parentRect.top - parentHeight * 2;
                    break;
                case 'right':
                    newX = parentRect.left + parentWidth;
                    newY = parentRect.top + parentHeight / 2;
                    break;
                case 'left':
                    newX = parentRect.left - tooltipWidth - 10;
                    newY = parentRect.top + parentHeight / 2;
                    break;
                case 'bottom-left':
                    newX = parentRect.left;
                    newY = parentRect.top + parentHeight;
                    break;
                case 'bottom-right':
                    newX = parentRect.left - tooltipWidth + parentWidth;
                    newY = parentRect.top + parentHeight;
                    break;
                default:
                    break;
            }
            setCoords({
                x: newX,
                y: newY
            });
        }
    }, [
        isOpen,
        position,
        parentRef.current,
        tooltipRef.current
    ]);
    const tooltipContent = /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
        className: classnames_default()(`tooltip tooltip-${position} block`, 'z-50'),
        style: {
            position: 'fixed',
            top: coords.y,
            left: isOpen ? coords.x : 999999
        },
        children: /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            ref: tooltipRef,
            className: classnames_default()('tooltip-box bg-primary-dark border-secondary-light w-max-content relative inset-x-auto top-full rounded border text-base text-white', {
                'py-[6px] px-[8px]': !tight
            }, tooltipBoxClassName),
            children: [
                /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                    children: typeof content === 'string' ? t(content) : content
                }),
                /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                    className: "text-aqua-pale",
                    children: typeof secondaryContent === 'string' ? t(secondaryContent) : secondaryContent
                }),
                /*#__PURE__*/ (0,jsx_runtime.jsx)("svg", {
                    className: "text-primary-dark stroke-secondary-light absolute h-4",
                    style: arrowPositionStyle[position],
                    xmlns: "http://www.w3.org/2000/svg",
                    viewBox: "0 0 24 24",
                    children: /*#__PURE__*/ (0,jsx_runtime.jsx)("path", {
                        fill: "currentColor",
                        d: "M24 22l-12-20l-12 20"
                    })
                })
            ]
        })
    });
    return /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
        ref: parentRef,
        className: classnames_default()('relative', className),
        onMouseOver: handleMouseOver,
        onFocus: handleMouseOver,
        onMouseOut: handleMouseOut,
        onBlur: handleMouseOut,
        role: "tooltip",
        children: [
            children,
            tooltipContainer && /*#__PURE__*/ react_dom.createPortal(tooltipContent, tooltipContainer)
        ]
    });
};
Tooltip.propTypes = {
    isDisabled: (prop_types_default()).bool,
    content: prop_types_default().oneOfType([
        (prop_types_default()).node,
        (prop_types_default()).func
    ]),
    secondaryContent: prop_types_default().oneOfType([
        (prop_types_default()).node,
        (prop_types_default()).func
    ]),
    position: prop_types_default().oneOf([
        'bottom',
        'bottom-left',
        'bottom-right',
        'left',
        'right',
        'top'
    ]),
    isSticky: (prop_types_default()).bool,
    tight: (prop_types_default()).bool,
    children: (prop_types_default()).node.isRequired,
    className: (prop_types_default()).string,
    tooltipBoxClassName: (prop_types_default()).string,
    showHideDelay: (prop_types_default()).number,
    onHide: (prop_types_default()).func
};
/* export default */ var Tooltip_Tooltip = (Tooltip);

;// CONCATENATED MODULE: ../ui/src/components/Button/Button.tsx






const Button_sizeClasses = {
    [(/* inlined export .size.small */"small")]: 'h-[26px] text-[13px]',
    [(/* inlined export .size.smallTall */"smallTall")]: 'h-[32px] text-[13px]',
    [(/* inlined export .size.medium */"medium")]: 'h-[32px] text-[14px]'
};
const layoutClasses = 'box-content inline-flex flex-row items-center justify-center gap-[5px] justify center px-[10px] outline-none rounded';
const baseFontTextClasses = 'leading-[1.2] font-sans text-center whitespace-nowrap';
const fontTextClasses = {
    [(/* inlined export .type.primary */"primary")]: classnames_default()(baseFontTextClasses, 'font-semibold'),
    [(/* inlined export .type.secondary */"secondary")]: classnames_default()(baseFontTextClasses, 'font-400')
};
const baseEnabledEffectClasses = 'transition duration-300 ease-in-out focus:outline-none';
const enabledEffectClasses = {
    [(/* inlined export .type.primary */"primary")]: classnames_default()(baseEnabledEffectClasses, 'hover:bg-customblue-80 active:bg-customblue-40'),
    [(/* inlined export .type.secondary */"secondary")]: classnames_default()(baseEnabledEffectClasses, 'hover:bg-customblue-50 active:bg-customblue-20')
};
const baseEnabledClasses = 'text-white';
const enabledClasses = {
    [(/* inlined export .type.primary */"primary")]: classnames_default()('bg-primary-main', baseEnabledClasses, enabledEffectClasses[(/* inlined export .type.primary */"primary")]),
    [(/* inlined export .type.secondary */"secondary")]: classnames_default()('bg-customblue-30', baseEnabledClasses, enabledEffectClasses[(/* inlined export .type.secondary */"secondary")])
};
const disabledClasses = 'bg-inputfield-placeholder text-common-light cursor-default';
const Button_defaults = {
    color: 'default',
    disabled: false,
    rounded: 'small',
    size: (/* inlined export .size.medium */"medium"),
    type: (/* inlined export .type.primary */"primary")
};
const Button = ({ children = '', size = Button_defaults.size, disabled = Button_defaults.disabled, type = Button_defaults.type, startIcon: startIconProp, endIcon: endIconProp, name, className, onClick = ()=>{}, dataCY, startIconTooltip = null, endIconTooltip = null })=>{
    dataCY = dataCY || `${name}-btn`;
    const startIcon = startIconProp && /*#__PURE__*/ (0,jsx_runtime.jsx)(jsx_runtime.Fragment, {
        children: /*#__PURE__*/ react.cloneElement(startIconProp, {
            className: classnames_default()('w-4 h-4 fill-current', startIconProp?.props?.className)
        })
    });
    const endIcon = endIconProp && /*#__PURE__*/ (0,jsx_runtime.jsx)(jsx_runtime.Fragment, {
        children: /*#__PURE__*/ react.cloneElement(endIconProp, {
            className: classnames_default()('w-4 h-4 fill-current', endIconProp?.props?.className)
        })
    });
    const buttonElement = (0,react.useRef)(null);
    const handleOnClick = (e)=>{
        buttonElement.current.blur();
        if (!disabled) {
            onClick(e);
        }
    };
    const finalClassName = classnames_default()(layoutClasses, fontTextClasses[type], disabled ? disabledClasses : enabledClasses[type], Button_sizeClasses[size], children ? 'min-w-[32px]' : '', className);
    return /*#__PURE__*/ (0,jsx_runtime.jsxs)("button", {
        className: finalClassName,
        disabled: disabled,
        ref: buttonElement,
        onClick: handleOnClick,
        "data-cy": dataCY,
        children: [
            startIconTooltip ? /*#__PURE__*/ (0,jsx_runtime.jsx)(Tooltip_Tooltip, {
                content: startIconTooltip,
                children: startIcon
            }) : startIcon,
            children,
            endIconTooltip ? /*#__PURE__*/ (0,jsx_runtime.jsx)(Tooltip_Tooltip, {
                content: endIconTooltip,
                children: endIcon
            }) : endIcon
        ]
    });
};
Button.propTypes = {
    /** What is inside the button, can be text or react component */ children: (prop_types_default()).node,
    /** Callback to be called when the button is clicked  */ onClick: (prop_types_default()).func.isRequired,
    /** Button size  */ size: prop_types_default().oneOf([
        (/* inlined export .size.medium */"medium"),
        (/* inlined export .size.small */"small")
    ]),
    /** Whether the button should be disabled  */ disabled: (prop_types_default()).bool,
    /** Button type  */ type: prop_types_default().oneOf([
        (/* inlined export .type.primary */"primary"),
        (/* inlined export .type.secondary */"secondary")
    ]),
    name: (prop_types_default()).string,
    /** Button start icon name - if any icon is specified  */ startIcon: (prop_types_default()).node,
    /** Button end icon name - if any icon is specified  */ endIcon: (prop_types_default()).node,
    /** Additional TailwindCSS classnames */ className: (prop_types_default()).string,
    /** Tooltip for the start icon */ startIconTooltip: (prop_types_default()).node,
    /** Tooltip for the end icon */ endIconTooltip: (prop_types_default()).node,
    /** Data attribute for testing */ dataCY: (prop_types_default()).string
};
/* export default */ var Button_Button = (Button);

;// CONCATENATED MODULE: ../ui/src/components/Button/index.js



/* export default */ var components_Button = (Button_Button);

;// CONCATENATED MODULE: ../ui/src/components/ContextMenu/ContextMenu.tsx





const ContextMenu = ({ items, ...props })=>{
    if (!items) {
        return null;
    }
    return /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
        "data-cy": "context-menu",
        className: "bg-secondary-dark relative z-50 block w-48 rounded",
        onContextMenu: (e)=>e.preventDefault(),
        children: items.map((item, index)=>/*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                "data-cy": "context-menu-item",
                onClick: ()=>item.action(item, props),
                style: {
                    justifyContent: 'space-between'
                },
                className: "hover:bg-primary-dark border-primary-dark flex cursor-pointer items-center border-b px-4 py-3 transition duration-300 last:border-b-0",
                children: [
                    /*#__PURE__*/ (0,jsx_runtime.jsx)(components_Typography, {
                        children: item.label
                    }),
                    item.iconRight && /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Icons.ByName, {
                        name: item.iconRight,
                        className: "inline text-white"
                    })
                ]
            }, index))
    });
};
ContextMenu.propTypes = {
    defaultPosition: prop_types_default().shape({
        x: (prop_types_default()).number,
        y: (prop_types_default()).number
    }),
    items: prop_types_default().arrayOf(prop_types_default().shape({
        label: (prop_types_default()).string.isRequired,
        action: (prop_types_default()).func.isRequired
    }))
};
/* export default */ var ContextMenu_ContextMenu = ((/* unused pure expression or super */ null && (ContextMenu)));

;// CONCATENATED MODULE: ../ui/src/components/ContextMenu/index.ts


;// CONCATENATED MODULE: ../ui/src/components/InputFilterText/InputFilterText.tsx





/**
 * A component to use as the input for text to filter by/on. A debounced callback is automatically provided
 * so that the filtering in-turn will be debounced. There is also a straight onChange callback when the filter value is
 * required immediately and NOT debounced. The debounce time is also configurable.
 */ const InputFilterText_InputFilterText = ({ className, value = '', placeholder, onDebounceChange, onChange, debounceTime = 200 })=>{
    const [filterValue, setFilterValue] = useState(value);
    const searchInputRef = useRef(null);
    const debouncedOnChange = useMemo(()=>{
        return debounce(onDebounceChange || (()=>{}), debounceTime);
    }, []);
    // This allows for the filter value to be updated via the props.
    useEffect(()=>setFilterValue(value), [
        value
    ]);
    useEffect(()=>{
        return debouncedOnChange?.cancel();
    }, []);
    const handleFilterTextChanged = useCallback((value)=>{
        setFilterValue(value);
        if (onChange) {
            onChange(value);
        }
        if (onDebounceChange) {
            debouncedOnChange(value);
        }
    }, []);
    return /*#__PURE__*/ _jsxs("label", {
        className: classNames('relative', className),
        children: [
            /*#__PURE__*/ _jsx("span", {
                className: "absolute inset-y-0 left-0 flex items-center pl-2",
                children: /*#__PURE__*/ _jsx(Icons.Search, {})
            }),
            /*#__PURE__*/ _jsx("input", {
                ref: searchInputRef,
                type: "text",
                className: "border-inputfield-main focus:border-inputfield-focus disabled:border-inputfield-disabled placeholder:text-inputfield-placeholder block w-full appearance-none rounded-md border bg-black py-2 px-9 text-base leading-tight shadow transition duration-300 focus:outline-none",
                placeholder: placeholder,
                onChange: (event)=>handleFilterTextChanged(event.target.value),
                autoComplete: "off",
                value: filterValue
            }),
            /*#__PURE__*/ _jsx("span", {
                className: "absolute inset-y-0 right-0 flex items-center pr-2",
                children: /*#__PURE__*/ _jsx(Icons.Clear, {
                    className: classNames('cursor-pointer', filterValue ? '' : 'hidden'),
                    onClick: ()=>{
                        searchInputRef.current.value = '';
                        handleFilterTextChanged('');
                    }
                })
            })
        ]
    });
};
/* export default */ var components_InputFilterText_InputFilterText = ((/* unused pure expression or super */ null && (InputFilterText_InputFilterText)));

;// CONCATENATED MODULE: ../ui/src/components/InputFilterText/index.js

/* export default */ var components_InputFilterText = ((/* unused pure expression or super */ null && (InputFilterText)));

;// CONCATENATED MODULE: ../ui/src/components/index.js

























;// CONCATENATED MODULE: ../ui/src/index.js

/** COMPONENTS */ 
/** These are mostly used in the docs */ 


// EXTERNAL MODULE: ./src/utils/preserveQueryParameters.ts
var preserveQueryParameters = __webpack_require__(98004);
;// CONCATENATED MODULE: ./src/routes/LegacyWorkList/LegacyWorkList.tsx
'use no memo'; // Deprecated: mounted only when workList.variant is 'legacy', and removed in a

// future release along with that customization id.
//
// Opted out of the React Compiler: this is the 3.13 study list kept as it was, and
// its two eslint-disable comments on exhaustive-deps would make the compiler skip it
// anyway. It runs on its own useMemo calls, as it did in 3.13.





 //








const LegacyWorkList_PatientInfoVisibility = PatientInfoVisibility_PatientInfoVisibility;
const { sortBySeriesDate } = src.utils;
const seriesInStudiesMap = new Map(); /**
 * TODO:
 * - debounce `setFilterValues` (150ms?)
 */ 
function LegacyWorkList({ data: studies, dataTotal: studiesTotal, isLoadingData, dataSource, hotkeysManager, dataPath, onRefresh, servicesManager }) {
    const { show, hide } = (0,ui_next_src.useModal)();
    const { t } = (0,es.useTranslation)(); // ~ Modes
    const [appConfig] = (0,state/* .useAppConfig */.r)(); // ~ Filters
    const searchParams = (0,hooks/* .useSearchParams */.ok)();
    const navigate = (0,dist.useNavigate)();
    const STUDIES_LIMIT = 101;
    const queryFilterValues = _getQueryFilterValues(searchParams);
    const [sessionQueryFilterValues, updateSessionQueryFilterValues] = (0,ui_next_src.useSessionStorage)({
        key: 'queryFilterValues',
        defaultValue: queryFilterValues,
        // so on systems that do not support unload events a user will NOT be able to alter any existing filter
        // in the URL, load the page and have it apply.
        clearOnUnload: true
    });
    const [filterValues, _setFilterValues] = (0,react.useState)({
        ...LegacyWorkList_defaultFilterValues,
        ...sessionQueryFilterValues
    });
    const debouncedFilterValues = (0,hooks/* .useDebounce */.d7)(filterValues, 200);
    const { resultsPerPage, pageNumber, sortBy, sortDirection } = filterValues; /*
   * The default sort value keep the filters synchronized with runtime conditional sorting
   * Only applied if no other sorting is specified and there are less than 101 studies
   */ 
    const canSort = studiesTotal < STUDIES_LIMIT;
    const shouldUseDefaultSort = sortBy === '' || !sortBy;
    const sortModifier = sortDirection === 'descending' ? 1 : -1;
    const defaultSortValues = shouldUseDefaultSort && canSort ? {
        sortBy: 'studyDate',
        sortDirection: 'ascending'
    } : {};
    const { customizationService } = servicesManager.services;
    const sortedStudies = (0,react.useMemo)(()=>{
        if (!canSort) {
            return studies;
        }
        return [
            ...studies
        ].sort((s1, s2)=>{
            if (shouldUseDefaultSort) {
                const ascendingSortModifier = -1;
                return ((0,ui_next_src.parseStudyDateTimestamp)(s1.date, s1.time) - (0,ui_next_src.parseStudyDateTimestamp)(s2.date, s2.time)) * ascendingSortModifier;
            }
            const s1Prop = s1[sortBy];
            const s2Prop = s2[sortBy];
            if (typeof s1Prop === 'string' && typeof s2Prop === 'string') {
                return s1Prop.localeCompare(s2Prop) * sortModifier;
            } else if (typeof s1Prop === 'number' && typeof s2Prop === 'number') {
                return (s1Prop > s2Prop ? 1 : -1) * sortModifier;
            } else if (!s1Prop && s2Prop) {
                return -1 * sortModifier;
            } else if (!s2Prop && s1Prop) {
                return 1 * sortModifier;
            } else if (sortBy === 'studyDate') {
                return ((0,ui_next_src.parseStudyDateTimestamp)(s1.date, s1.time) - (0,ui_next_src.parseStudyDateTimestamp)(s2.date, s2.time)) * sortModifier;
            }
            return 0;
        });
    }, [
        canSort,
        studies,
        shouldUseDefaultSort,
        sortBy,
        sortModifier
    ]); // ~ Rows & Studies
    const [expandedRows, setExpandedRows] = (0,react.useState)([]);
    const [studiesWithSeriesData, setStudiesWithSeriesData] = (0,react.useState)([]);
    const numOfStudies = studiesTotal;
    const querying = (0,react.useMemo)(()=>{
        return isLoadingData || expandedRows.length > 0;
    }, [
        isLoadingData,
        expandedRows
    ]);
    const setFilterValues = (val)=>{
        if (filterValues.pageNumber === val.pageNumber) {
            val.pageNumber = 1;
        }
        _setFilterValues(val);
        updateSessionQueryFilterValues(val);
        setExpandedRows([]);
    };
    const onPageNumberChange = (newPageNumber)=>{
        const oldPageNumber = filterValues.pageNumber;
        const rollingPageNumberMod = Math.floor(101 / filterValues.resultsPerPage);
        const rollingPageNumber = oldPageNumber % rollingPageNumberMod;
        const isNextPage = newPageNumber > oldPageNumber;
        const hasNextPage = Math.max(rollingPageNumber, 1) * resultsPerPage < numOfStudies;
        if (isNextPage && !hasNextPage) {
            return;
        }
        setFilterValues({
            ...filterValues,
            pageNumber: newPageNumber
        });
    };
    const onResultsPerPageChange = (newResultsPerPage)=>{
        setFilterValues({
            ...filterValues,
            pageNumber: 1,
            resultsPerPage: Number(newResultsPerPage)
        });
    }; // Set body style
    (0,react.useEffect)(()=>{
        document.body.classList.add('bg-black');
        return ()=>{
            document.body.classList.remove('bg-black');
        };
    }, []); // Sync URL query parameters with filters
    (0,react.useEffect)(()=>{
        if (!debouncedFilterValues) {
            return;
        }
        const queryString = {};
        Object.keys(LegacyWorkList_defaultFilterValues).forEach((key)=>{
            const defaultValue = LegacyWorkList_defaultFilterValues[key];
            const currValue = debouncedFilterValues[key]; // TODO: nesting/recursion?
            if (key === 'studyDate') {
                if (currValue.startDate && defaultValue.startDate !== currValue.startDate) {
                    queryString.startDate = currValue.startDate;
                }
                if (currValue.endDate && defaultValue.endDate !== currValue.endDate) {
                    queryString.endDate = currValue.endDate;
                }
            } else if (key === 'modalities' && currValue.length) {
                queryString.modalities = currValue.join(',');
            } else if (currValue !== defaultValue) {
                queryString[key] = currValue;
            }
        });
        (0,preserveQueryParameters/* .preserveQueryStrings */.rW)(queryString);
        const search = query_string/* ["default"].stringify */.A.As(queryString, {
            skipNull: true,
            skipEmptyString: true
        });
        navigate({
            pathname: '/',
            search: search ? `?${search}` : undefined
        }); // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        debouncedFilterValues
    ]); // Query for series information
    (0,react.useEffect)(()=>{
        const fetchSeries = async (studyInstanceUid)=>{
            try {
                const series = await dataSource.query.series.search(studyInstanceUid);
                seriesInStudiesMap.set(studyInstanceUid, sortBySeriesDate(series));
                setStudiesWithSeriesData([
                    ...studiesWithSeriesData,
                    studyInstanceUid
                ]);
            } catch (ex) {
                console.warn(ex);
            }
        }; // TODO: WHY WOULD YOU USE AN INDEX OF 1?!
        // Note: expanded rows index begins at 1
        for(let z = 0; z < expandedRows.length; z++){
            const expandedRowIndex = expandedRows[z] - 1;
            const studyInstanceUid = sortedStudies[expandedRowIndex].studyInstanceUid;
            if (studiesWithSeriesData.includes(studyInstanceUid)) {
                continue;
            }
            fetchSeries(studyInstanceUid);
        } // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        expandedRows,
        studies
    ]);
    const isFiltering = (filterValues, defaultFilterValues)=>{
        return !lodash_isequal_default()(filterValues, defaultFilterValues);
    };
    const rollingPageNumberMod = Math.floor(101 / resultsPerPage);
    const rollingPageNumber = (pageNumber - 1) % rollingPageNumberMod;
    const offset = resultsPerPage * rollingPageNumber;
    const offsetAndTake = offset + resultsPerPage;
    const tableDataSource = sortedStudies.map((study, key)=>{
        const rowKey = key + 1;
        const isExpanded = expandedRows.some((k)=>k === rowKey);
        const { studyInstanceUid, accession, modalities, instances, description, mrn, patientName, date, time } = study;
        const studyDate = (0,ui_next_src.formatDICOMDate)(date, {
            fallbackFormat: 'MMM-DD-YYYY',
            invalidFallback: ''
        });
        const studyTime = (0,ui_next_src.formatDICOMTime)(time, {
            invalidFallback: ''
        });
        const makeCopyTooltipCell = (textValue)=>{
            if (!textValue) {
                return '';
            }
            return /*#__PURE__*/ (0,jsx_runtime.jsxs)(ui_next_src.Tooltip, {
                children: [
                    /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.TooltipTrigger, {
                        asChild: true,
                        children: /*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
                            className: "cursor-pointer truncate",
                            children: textValue
                        })
                    }),
                    /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.TooltipContent, {
                        side: "bottom",
                        children: /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                            className: "flex items-center justify-between gap-2",
                            children: [
                                textValue,
                                /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Clipboard, {
                                    children: textValue
                                })
                            ]
                        })
                    })
                ]
            });
        };
        return {
            dataCY: `studyRow-${studyInstanceUid}`,
            clickableCY: studyInstanceUid,
            row: [
                {
                    key: 'patientName',
                    content: patientName ? makeCopyTooltipCell(patientName) : null,
                    gridCol: 4
                },
                {
                    key: 'mrn',
                    content: makeCopyTooltipCell(mrn),
                    gridCol: 3
                },
                {
                    key: 'studyDate',
                    content: /*#__PURE__*/ (0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
                        children: [
                            studyDate && /*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
                                className: "mr-4",
                                children: studyDate
                            }),
                            studyTime && /*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
                                children: studyTime
                            })
                        ]
                    }),
                    title: `${studyDate || ''} ${studyTime || ''}`,
                    gridCol: 5
                },
                {
                    key: 'description',
                    content: makeCopyTooltipCell(description),
                    gridCol: 4
                },
                {
                    key: 'modality',
                    content: modalities,
                    title: modalities,
                    gridCol: 3
                },
                {
                    key: 'accession',
                    content: makeCopyTooltipCell(accession),
                    gridCol: 3
                },
                {
                    key: 'instances',
                    content: /*#__PURE__*/ (0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
                        children: [
                            /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Icons.GroupLayers, {
                                className: classnames_default()('mr-2 inline-flex w-4', {
                                    'text-primary': isExpanded,
                                    'text-secondary-light': !isExpanded
                                })
                            }),
                            instances
                        ]
                    }),
                    title: (instances || 0).toString(),
                    gridCol: 2
                }
            ],
            // not clicked on.
            expandedContent: /*#__PURE__*/ (0,jsx_runtime.jsx)(components_StudyListExpandedRow, {
                seriesTableColumns: {
                    description: t('StudyList:Description'),
                    seriesNumber: t('StudyList:Series'),
                    modality: t('StudyList:Modality'),
                    instances: t('StudyList:Instances')
                },
                seriesTableDataSource: seriesInStudiesMap.has(studyInstanceUid) ? seriesInStudiesMap.get(studyInstanceUid).map((s)=>{
                    return {
                        description: s.description || '(empty)',
                        seriesNumber: s.seriesNumber ?? '',
                        modality: s.modality || '',
                        instances: s.numSeriesInstances || ''
                    };
                }) : [],
                children: /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                    className: "flex flex-row gap-2",
                    children: (appConfig.groupEnabledModesFirst ? appConfig.loadedModes.sort((a, b)=>{
                        const isValidA = a.isValidMode({
                            modalities: modalities.replaceAll('/', '\\'),
                            study
                        }).valid;
                        const isValidB = b.isValidMode({
                            modalities: modalities.replaceAll('/', '\\'),
                            study
                        }).valid;
                        return isValidB - isValidA;
                    }) : appConfig.loadedModes).map((mode, i)=>{
                        if (mode.hide) {
                            return null;
                        }
                        const modalitiesToCheck = modalities.replaceAll('/', '\\');
                        const { valid: isValidMode, description: invalidModeDescription } = mode.isValidMode({
                            modalities: modalitiesToCheck,
                            study
                        });
                        if (isValidMode === null) {
                            return null;
                        } // TODO: Modes need a default/target route? We mostly support a single one for now.
                        // We should also be using the route path, but currently are not
                        // mode.routeName
                        // mode.routes[x].path
                        // Don't specify default data source, and it should just be picked up... (this may not currently be the case)
                        // How do we know which params to pass? Today, it's just StudyInstanceUIDs and configUrl if exists
                        const query = new URLSearchParams();
                        if (filterValues.configUrl) {
                            query.append('configUrl', filterValues.configUrl);
                        }
                        query.append('StudyInstanceUIDs', studyInstanceUid);
                        (0,preserveQueryParameters/* .preserveQueryParameters */.Nn)(query);
                        return mode.displayName && /*#__PURE__*/ (0,jsx_runtime.jsx)(dist.Link, {
                            className: isValidMode ? '' : 'cursor-not-allowed',
                            to: `${mode.routeName}${dataPath || ''}?${query.toString()}`,
                            onClick: (event)=>{
                                // For example, the event bubbles up when the icon embedded in the disabled button is clicked.
                                if (!isValidMode) {
                                    event.preventDefault();
                                }
                            },
                            children: /*#__PURE__*/ (0,jsx_runtime.jsx)(components_Button, {
                                type: (/* inlined export .type.primary */"primary"),
                                size: (/* inlined export .size.smallTall */"smallTall"),
                                disabled: !isValidMode,
                                startIconTooltip: !isValidMode ? /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                                    className: "font-inter flex w-[206px] whitespace-normal text-left text-xs font-normal text-white",
                                    children: invalidModeDescription
                                }) : null,
                                startIcon: isValidMode ? /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Icons.LaunchArrow, {
                                    className: "!h-[20px] !w-[20px] text-black"
                                }) : /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Icons.LaunchInfo, {
                                    className: "!h-[20px] !w-[20px] text-black"
                                }),
                                onClick: ()=>{},
                                dataCY: `mode-${mode.routeName}-${studyInstanceUid}`,
                                className: !isValidMode && 'bg-[#222d44]',
                                children: mode.displayName
                            })
                        }, i);
                    })
                })
            }),
            onClickRow: ()=>setExpandedRows((s)=>isExpanded ? s.filter((n)=>rowKey !== n) : [
                        ...s,
                        rowKey
                    ]),
            isExpanded
        };
    });
    const hasStudies = numOfStudies > 0;
    const AboutModal = customizationService.getCustomization('ohif.aboutModal');
    const UserPreferencesModal = customizationService.getCustomization('ohif.userPreferencesModal');
    const menuOptions = [
        {
            title: AboutModal?.menuTitle ?? t('Header:About'),
            icon: 'info',
            onClick: ()=>show({
                    content: AboutModal,
                    title: AboutModal?.title ?? t('AboutModal:About OHIF Viewer'),
                    containerClassName: AboutModal?.containerClassName ?? 'max-w-md'
                })
        },
        {
            title: UserPreferencesModal.menuTitle ?? t('Header:Preferences'),
            icon: 'settings',
            onClick: ()=>show({
                    content: UserPreferencesModal,
                    title: UserPreferencesModal.title ?? t('UserPreferencesModal:User preferences'),
                    containerClassName: UserPreferencesModal?.containerClassName ?? 'flex max-w-4xl p-6 flex-col'
                })
        }
    ];
    if (appConfig.oidc) {
        menuOptions.push({
            icon: 'power-off',
            title: t('Header:Logout'),
            onClick: ()=>{
                navigate(`/logout?redirect_uri=${encodeURIComponent(window.location.href)}`);
            }
        });
    }
    const LoadingIndicatorProgress = customizationService.getCustomization('ui.loadingIndicatorProgress');
    const DicomUploadComponent = customizationService.getCustomization('dicomUploadComponent');
    const uploadProps = DicomUploadComponent && dataSource.getConfig()?.dicomUploadEnabled ? {
        title: 'Upload files',
        containerClassName: DicomUploadComponent?.containerClassName,
        closeButton: true,
        shouldCloseOnEsc: false,
        shouldCloseOnOverlayClick: false,
        content: ()=>/*#__PURE__*/ (0,jsx_runtime.jsx)(DicomUploadComponent, {
                dataSource: dataSource,
                onComplete: ()=>{
                    hide();
                    onRefresh();
                },
                onStarted: ()=>{
                    show({
                        ...uploadProps,
                        closeButton: false
                    });
                }
            })
    } : undefined;
    const dataSourceConfigurationComponent = customizationService.getCustomization('ohif.dataSourceConfigurationComponent');
    return /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
        className: "flex h-screen flex-col bg-black",
        children: [
            /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Header, {
                isSticky: true,
                menuOptions: menuOptions,
                isReturnEnabled: false,
                WhiteLabeling: appConfig.whiteLabeling,
                showPatientInfo: LegacyWorkList_PatientInfoVisibility.DISABLED
            }),
            /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Onboarding, {}),
            /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.InvestigationalUseDialog, {
                dialogConfiguration: appConfig?.investigationalUseDialog
            }),
            /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                className: "flex h-full flex-col overflow-y-auto",
                children: /*#__PURE__*/ (0,jsx_runtime.jsxs)(ui_next_src.ScrollArea, {
                    children: [
                        /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                            className: "flex grow flex-col",
                            children: /*#__PURE__*/ (0,jsx_runtime.jsx)(StudyListFilter_StudyListFilter, {
                                numOfStudies: pageNumber * resultsPerPage > 100 ? 101 : numOfStudies,
                                filtersMeta: LegacyWorkList_filtersMeta,
                                filterValues: {
                                    ...filterValues,
                                    ...defaultSortValues
                                },
                                onChange: setFilterValues,
                                clearFilters: ()=>setFilterValues(LegacyWorkList_defaultFilterValues),
                                isFiltering: isFiltering(filterValues, LegacyWorkList_defaultFilterValues),
                                onUploadClick: uploadProps ? ()=>show(uploadProps) : undefined,
                                getDataSourceConfigurationComponent: dataSourceConfigurationComponent ? ()=>dataSourceConfigurationComponent() : undefined
                            })
                        }),
                        hasStudies ? /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                            className: "flex grow flex-col",
                            children: [
                                /*#__PURE__*/ (0,jsx_runtime.jsx)(components_StudyListTable_StudyListTable, {
                                    tableDataSource: tableDataSource.slice(offset, offsetAndTake),
                                    numOfStudies: numOfStudies,
                                    querying: querying,
                                    filtersMeta: LegacyWorkList_filtersMeta
                                }),
                                /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                                    className: "grow",
                                    children: /*#__PURE__*/ (0,jsx_runtime.jsx)(components_StudyListPagination, {
                                        onChangePage: onPageNumberChange,
                                        onChangePerPage: onResultsPerPageChange,
                                        currentPage: pageNumber,
                                        perPage: resultsPerPage
                                    })
                                })
                            ]
                        }) : /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                            className: "flex flex-col items-center justify-center pt-48",
                            children: appConfig.showLoadingIndicator && isLoadingData ? /*#__PURE__*/ (0,jsx_runtime.jsx)(LoadingIndicatorProgress, {
                                className: 'h-full w-full bg-black'
                            }) : /*#__PURE__*/ (0,jsx_runtime.jsx)(components_EmptyStudies, {})
                        })
                    ]
                })
            })
        ]
    });
}
const LegacyWorkList_defaultFilterValues = {
    patientName: '',
    mrn: '',
    studyDate: {
        startDate: null,
        endDate: null
    },
    description: '',
    modalities: [],
    accession: '',
    sortBy: '',
    sortDirection: 'none',
    pageNumber: 1,
    resultsPerPage: 25,
    datasources: ''
};
function _tryParseInt(str, defaultValue) {
    let retValue = defaultValue;
    if (str && str.length > 0) {
        if (!isNaN(str)) {
            retValue = parseInt(str);
        }
    }
    return retValue;
}
function _getQueryFilterValues(params) {
    const newParams = new URLSearchParams();
    for (const [key, value] of params){
        newParams.set(key.toLowerCase(), value);
    }
    params = newParams;
    const queryFilterValues = {
        patientName: params.get('patientname'),
        mrn: params.get('mrn'),
        studyDate: {
            startDate: params.get('startdate') || null,
            endDate: params.get('enddate') || null
        },
        description: params.get('description'),
        modalities: params.get('modalities') ? params.get('modalities').split(',') : [],
        accession: params.get('accession'),
        sortBy: params.get('sortby'),
        sortDirection: params.get('sortdirection'),
        pageNumber: _tryParseInt(params.get('pagenumber'), undefined),
        resultsPerPage: _tryParseInt(params.get('resultsperpage'), undefined),
        datasources: params.get('datasources'),
        configUrl: params.get('configurl')
    }; // Delete null/undefined keys
    Object.keys(queryFilterValues).forEach((key)=>queryFilterValues[key] == null && delete queryFilterValues[key]);
    return queryFilterValues;
}
/* export default */ var LegacyWorkList_LegacyWorkList = (LegacyWorkList);


},

}]);