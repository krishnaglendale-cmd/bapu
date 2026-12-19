"use strict";
(globalThis["rspackChunk_ohif_app"] ||= []).push([[2894], {
23597(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ longitudinal_src),
  extensionDependencies: () => (/* binding */ extensionDependencies),
  initToolGroups: () => (/* reexport */ src.initToolGroups),
  longitudinalInstance: () => (/* binding */ longitudinalInstance),
  longitudinalRoute: () => (/* binding */ longitudinalRoute),
  modeInstance: () => (/* binding */ modeInstance),
  tracked: () => (/* binding */ tracked)
});

// EXTERNAL MODULE: ../../node_modules/i18next/dist/esm/i18next.js + 3 modules
var i18next = __webpack_require__(96392);
;// CONCATENATED MODULE: ../../modes/longitudinal/package.json
var package_namespaceObject = /*#__PURE__*/JSON.parse('{"UU":"@ohif/mode-longitudinal"}')
;// CONCATENATED MODULE: ../../modes/longitudinal/src/id.js

const id = package_namespaceObject.UU;


// EXTERNAL MODULE: ../../modes/basic/src/index.tsx + 4 modules
var src = __webpack_require__(42252);
;// CONCATENATED MODULE: ../../modes/longitudinal/src/index.ts



const tracked = {
    measurements: '@ohif/extension-measurement-tracking.panelModule.trackedMeasurements',
    thumbnailList: '@ohif/extension-measurement-tracking.panelModule.seriesList',
    viewport: '@ohif/extension-measurement-tracking.viewportModule.cornerstone-tracked'
};
const extensionDependencies = {
    ...src.extensionDependencies,
    '@ohif/extension-measurement-tracking': '^3.0.0'
};
const longitudinalInstance = {
    ...src.basicLayout,
    id: src.ohif.layout,
    props: {
        ...src.basicLayout.props,
        // `leftPanels` / `rightPanels` customizations so `mode` phase
        // blocks and global customizations can modify them.
        leftPanels: [
            tracked.thumbnailList
        ],
        rightPanels: [
            src.cornerstone.segmentation,
            tracked.measurements
        ],
        viewports: [
            {
                namespace: tracked.viewport,
                displaySetsToDisplay: src.basicLayout.props.viewports["0"].displaySetsToDisplay
            },
            ...src.basicLayout.props.viewports
        ]
    }
};
const longitudinalRoute = {
    ...src.basicRoute,
    path: 'longitudinal',
    /*init: ({ servicesManager, extensionManager }) => {
          //defaultViewerRouteInit
        },*/ layoutInstance: longitudinalInstance
};
const modeInstance = {
    ...src.modeInstance,
    // We should not be.
    id: id,
    routeName: 'viewer',
    displayName: i18next["default"].t('Modes:Basic Viewer'),
    routes: [
        longitudinalRoute
    ],
    extensions: extensionDependencies
};
const mode = {
    ...src.mode,
    id: id,
    modeInstance,
    extensionDependencies
};
/* export default */ var longitudinal_src = (mode);



},

}]);