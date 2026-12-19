/* BAPU radiology TEST copy of the free OHIF viewer (v3.14.0, MIT licence), 19 Dec 2026.
   Reads only what the radiologist's case screen hands it: a list of the case's DICOM links (dicomjson),
   or files the radiologist picks from their own computer (dicomlocal). No other server is contacted. */
window.config = {
  name: 'bapu-radiology-test',
  routerBasename: '/bapu/radiology-test/ohif',
  extensions: [],
  modes: [],
  customizationService: {},
  showStudyList: false,
  maxNumberOfWebWorkers: 3,
  showWarningMessageForCrossOrigin: false,
  showCPUFallbackMessage: false,
  // No WebGL on this device (old phone, locked-down browser): draw the picture on the CPU instead of leaving it black.
  useCPURendering: (function () { try { var c = document.createElement('canvas'); return !(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return true; } })(),
  showLoadingIndicator: true,
  strictZSpacingForVolumeViewport: true,
  maxNumRequests: { interaction: 100, thumbnail: 5, prefetch: 25 },
  investigationalUseDialog: { option: 'never' },
  defaultDataSourceName: 'dicomjson',
  dataSources: [
    { namespace: '@ohif/extension-default.dataSourcesModule.dicomjson', sourceName: 'dicomjson',
      configuration: { friendlyName: 'BAPU test case files', name: 'json' } },
    { namespace: '@ohif/extension-default.dataSourcesModule.dicomlocal', sourceName: 'dicomlocal',
      configuration: { friendlyName: 'Files on this computer' } },
  ],
};
