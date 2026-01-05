const {test: base} = require('@playwright/test');

exports.test =base.extend({
    apiBaseUrl : async ({}, use, testInfo)=>{
        const baseUrlLAPI = testInfo.project.use.baseURLApi;
        await use (baseUrlLAPI);
    }
});
exports.expect = base.expect;