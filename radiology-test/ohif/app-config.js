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
  showCPUFallbackMessage: true,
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
