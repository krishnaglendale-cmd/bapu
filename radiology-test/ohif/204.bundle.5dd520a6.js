"use strict";
(globalThis["rspackChunk_ohif_app"] ||= []).push([[204], {
36975(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
var react__rspack_import_0_namespace_cache;
var react_dom__rspack_import_1_namespace_cache;
var react_jsx_runtime__rspack_import_2_namespace_cache;
__webpack_require__.r(__webpack_exports__);
/* import */ var react__rspack_import_0 = __webpack_require__(14041);
/* import */ var react_dom__rspack_import_1 = __webpack_require__(43144);
/* import */ var react_jsx_runtime__rspack_import_2 = __webpack_require__(31085);
/* import */ var _ohif_core__rspack_import_3 = __webpack_require__(83047);
/* import */ var _ohif_ui_next__rspack_import_4 = __webpack_require__(38722);
/* import */ var _ohif_i18n__rspack_import_5 = __webpack_require__(54887);
/* import */ var _ohif_extension_default__rspack_import_6 = __webpack_require__(8575);
/* import */ var _ohif_extension_cornerstone__rspack_import_7 = __webpack_require__(18057);
/* import */ var _cornerstonejs_core__rspack_import_8 = __webpack_require__(62721);
/* import */ var _cornerstonejs_tools__rspack_import_9 = __webpack_require__(17819);
/* import */ var _cornerstonejs_utils__rspack_import_10 = __webpack_require__(20325);
/* import */ var _cornerstonejs_metadata__rspack_import_11 = __webpack_require__(61174);
/* import */ var dcmjs__rspack_import_12 = __webpack_require__(60593);
/* import */ var loglevel__rspack_import_13 = __webpack_require__(55880);
/* import */ var loglevel__rspack_import_13_default = /*#__PURE__*/__webpack_require__.n(loglevel__rspack_import_13);
/* import */ var gl_matrix__rspack_import_14 = __webpack_require__(50341);
/* import */ var react_router__rspack_import_15 = __webpack_require__(20486);
/* import */ var react_router_dom__rspack_import_16 = __webpack_require__(22733);
/* import */ var i18next__rspack_import_17 = __webpack_require__(96392);
/* import */ var react_i18next__rspack_import_18 = __webpack_require__(35261);
// platform/app/src/runtimeShared.ts
// v1 shared-dependency contract for runtime-loaded (UMD) plugins: the host
// assigns its singleton copies to window, keyed by FULL package name. Plugin
// bundles list these as externals (.rspack/pluginExternals.js) and resolve
// them from these globals — e.g. @ohif/ui-next's own UMD build externalizes
// '@ohif/ui-next', which the global assigned here satisfies. MUST stay in
// sync with pluginExternals.hostSharedPackages — enforced by
// runtimeShared.test.js.
//
// Namespace imports are deliberate: consumers get both named exports and the
// bundler's __esModule/default interop, so a plugin's `import React from
// 'react'` resolves window['react'].default and `import { useState }`
// resolves the named export.
//
// Freeze note: every package listed here (and its public API surface) is part
// of the plugin-facing contract from the moment it ships. Runtime plugins
// bind to these globals without being rebuilt against the host, so removing
// an entry, renaming exports, or making breaking API changes in a shared
// package breaks already-published plugins. Treat additions as permanent and
// coordinate any change with a major version of the contract. Moving a
// shared third-party package to a new major version is such a change too:
// runtimeShared.test.js pins those majors, and fails until the migration
// guide and the documented shared versions are updated.
//
// Every extension and mode compiled into the viewer is ALSO put on window, by
// the generated plugin loader once it has loaded (sharePlugin in
// runtimeExtensionLoader.ts; extensions loaded on demand appear only then).
// Those globals are a second tier with no compatibility promise; this list is
// the stable one, assigned before the first runtime plugin is fetched
// (shareHostPackages in runtimeExtensionLoader.ts).
//
// @ohif/i18n is shared because runtime extensions dereference it during
// module evaluation (e.g. dicom-pdf). @ohif/ui is intentionally NOT shared:
// it is legacy and a forbidden import for runtime plugins. React Router and
// i18next are shared so a plugin uses the host's Router and its one i18next
// instance; a plugin's own copy of either sees neither. loglevel is shared so
// that the root level applies to the loggers of plugins, OHIF, Cornerstone3D
// and dcmjs: after rootLog.setLevel, rootLog.rebuild() updates the existing
// loggers, except a logger that has its own level.



















const shared = {
    react: /*#__PURE__*/ (react__rspack_import_0_namespace_cache || (react__rspack_import_0_namespace_cache = __webpack_require__.t(react__rspack_import_0, 2))),
    'react-dom': /*#__PURE__*/ (react_dom__rspack_import_1_namespace_cache || (react_dom__rspack_import_1_namespace_cache = __webpack_require__.t(react_dom__rspack_import_1, 2))),
    'react/jsx-runtime': /*#__PURE__*/ (react_jsx_runtime__rspack_import_2_namespace_cache || (react_jsx_runtime__rspack_import_2_namespace_cache = __webpack_require__.t(react_jsx_runtime__rspack_import_2, 2))),
    '@ohif/core': _ohif_core__rspack_import_3,
    '@ohif/ui-next': _ohif_ui_next__rspack_import_4,
    '@ohif/i18n': _ohif_i18n__rspack_import_5,
    '@ohif/extension-default': _ohif_extension_default__rspack_import_6,
    '@ohif/extension-cornerstone': _ohif_extension_cornerstone__rspack_import_7,
    '@cornerstonejs/core': _cornerstonejs_core__rspack_import_8,
    '@cornerstonejs/tools': _cornerstonejs_tools__rspack_import_9,
    '@cornerstonejs/utils': _cornerstonejs_utils__rspack_import_10,
    '@cornerstonejs/metadata': _cornerstonejs_metadata__rspack_import_11,
    dcmjs: dcmjs__rspack_import_12,
    loglevel: loglevel__rspack_import_13,
    'gl-matrix': gl_matrix__rspack_import_14,
    'react-router': react_router__rspack_import_15,
    'react-router-dom': react_router_dom__rspack_import_16,
    i18next: i18next__rspack_import_17,
    'react-i18next': react_i18next__rspack_import_18
};
Object.entries(shared).forEach(([name, mod])=>{
    window[name] = mod;
});


},

}]);