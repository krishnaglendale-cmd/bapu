"use strict";
(globalThis["rspackChunk_ohif_app"] ||= []).push([[2478], {
8813(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ viewports_OHIFCornerstonePdfViewport)
});

// EXTERNAL MODULE: ../../node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(31085);
// EXTERNAL MODULE: ../../node_modules/react/compiler-runtime.js
var compiler_runtime = __webpack_require__(54005);
// EXTERNAL MODULE: ../../node_modules/react/index.js
var react = __webpack_require__(14041);
// EXTERNAL MODULE: ../../node_modules/react-i18next/dist/es/index.js + 15 modules
var es = __webpack_require__(35261);
// EXTERNAL MODULE: ../core/src/index.ts + 74 modules
var src = __webpack_require__(83047);
;// CONCATENATED MODULE: ../../extensions/dicom-pdf/src/viewports/OHIFCornerstonePdfViewport.css
// extracted by css-extract-rspack-plugin

;// CONCATENATED MODULE: ../../extensions/dicom-pdf/src/viewports/OHIFCornerstonePdfViewport.tsx





 /** Translation keys in the EncapsulatedDocument namespace, by failure reason. */ 
const FAILURE_MESSAGE_KEYS = {
    'unsupported-type': 'This document type cannot be displayed',
    'signature-mismatch': 'Document content does not match its declared type',
    'retrieve-failed': 'Unable to retrieve this document',
    aborted: 'Loading document...'
};
function OHIFCornerstonePdfViewport(t0) {
    const $ = (0,compiler_runtime.c)(20);
    const { displaySets, viewportId: t1 } = t0;
    const viewportId = t1 === undefined ? "pdf-viewport" : t1;
    const [embeddedDocument, setEmbeddedDocument] = (0,react.useState)(null);
    const [failure, setFailure] = (0,react.useState)(null);
    const viewportElementRef = (0,react.useRef)(null);
    const { register: registerViewportElement, unregister: unregisterViewportElement } = (0,src.useViewportElementRegistration)(viewportId);
    const { t } = (0,es.useTranslation)("EncapsulatedDocument");
    const [style, setStyle] = (0,react.useState)("pdf-yes-click");
    let t2;
    if ($[0] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = ()=>{
            setStyle("pdf-yes-click");
        };
        $[0] = t2;
    } else {
        t2 = $[0];
    }
    const makePdfScrollable = t2;
    let t3;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = ()=>{
            setStyle("pdf-no-click");
        };
        $[1] = t3;
    } else {
        t3 = $[1];
    }
    const makePdfDropTarget = t3;
    let t4;
    if ($[2] !== unregisterViewportElement) {
        t4 = ()=>{
            document.body.addEventListener("drag", makePdfDropTarget);
            return function cleanup() {
                document.body.removeEventListener("drag", makePdfDropTarget);
                unregisterViewportElement();
            };
        };
        $[2] = unregisterViewportElement;
        $[3] = t4;
    } else {
        t4 = $[3];
    }
    let t5;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = [];
        $[4] = t5;
    } else {
        t5 = $[4];
    }
    (0,react.useEffect)(t4, t5);
    if (displaySets && displaySets.length > 1) {
        throw new Error("OHIFCornerstonePdfViewport: only one display set is supported for dicom pdf right now");
    }
    const { getDocument, label } = displaySets[0];
    let t6;
    let t7;
    if ($[5] !== getDocument) {
        t6 = ()=>{
            let isCancelled = false;
            let revokeUrl;
            const abortController = new AbortController();
            const load = async ()=>{
                const result = await getDocument({
                    signal: abortController.signal
                });
                if (isCancelled) {
                    if (result.ok) {
                        result.revoke();
                    }
                    return;
                }
                if (!result.ok) {
                    setEmbeddedDocument(null);
                    setFailure(result.reason);
                    return;
                }
                revokeUrl = result.revoke;
                setEmbeddedDocument({
                    url: result.url,
                    documentType: result.documentType
                });
                setFailure(null);
            };
            setEmbeddedDocument(null);
            setFailure(null);
            load();
            return ()=>{
                isCancelled = true;
                abortController.abort();
                revokeUrl?.();
            };
        };
        t7 = [
            getDocument
        ];
        $[5] = getDocument;
        $[6] = t6;
        $[7] = t7;
    } else {
        t6 = $[6];
        t7 = $[7];
    }
    (0,react.useEffect)(t6, t7);
    let t8;
    if ($[8] !== registerViewportElement) {
        t8 = (el)=>{
            viewportElementRef.current = el;
            if (el) {
                registerViewportElement(el);
            }
        };
        $[8] = registerViewportElement;
        $[9] = t8;
    } else {
        t8 = $[9];
    }
    let t9;
    if ($[10] !== embeddedDocument || $[11] !== failure || $[12] !== label || $[13] !== style || $[14] !== t) {
        t9 = embeddedDocument ? renderDocument(embeddedDocument, style, t, label) : /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            className: "flex h-full w-full items-center justify-center",
            children: t(failure ? FAILURE_MESSAGE_KEYS[failure] : "Loading document...")
        });
        $[10] = embeddedDocument;
        $[11] = failure;
        $[12] = label;
        $[13] = style;
        $[14] = t;
        $[15] = t9;
    } else {
        t9 = $[15];
    }
    let t10;
    if ($[16] !== t8 || $[17] !== t9 || $[18] !== viewportId) {
        t10 = /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            className: "bg-primary-black text-foreground h-full w-full",
            onClick: makePdfScrollable,
            ref: t8,
            "data-viewport-id": viewportId,
            children: t9
        });
        $[16] = t8;
        $[17] = t9;
        $[18] = viewportId;
        $[19] = t10;
    } else {
        t10 = $[19];
    }
    return t10;
}
function renderDocument({ url, documentType }, style, t, label) {
    // in practice PDF, whose built-in browser viewer will not run in a sandboxed
    // browsing context. The type attribute now matches the Blob type exactly,
    // because loadDisplayableDocument set both from the same allowlist entry.
    if (documentType.strategy === 'object') {
        return /*#__PURE__*/ (0,jsx_runtime.jsx)("object", {
            data: url,
            type: documentType.mimeType,
            className: style,
            children: /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                children: t('No viewer installed for {{mimeType}}', {
                    mimeType: documentType.mimeType
                })
            })
        });
    }
    return /*#__PURE__*/ (0,jsx_runtime.jsx)("iframe", {
        src: url,
        title: label || t('Encapsulated document'),
        className: `${style} border-0`,
        sandbox: documentType.sandbox ?? '',
        referrerPolicy: "no-referrer",
        allow: ""
    });
}
/* export default */ var viewports_OHIFCornerstonePdfViewport = (OHIFCornerstonePdfViewport);


},

}]);