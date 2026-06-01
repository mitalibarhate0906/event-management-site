"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "app/api/inquiry/route";
exports.ids = ["app/api/inquiry/route"];
exports.modules = {

/***/ "mongoose":
/*!***************************!*\
  !*** external "mongoose" ***!
  \***************************/
/***/ ((module) => {

module.exports = require("mongoose");

/***/ }),

/***/ "next/dist/compiled/next-server/app-page.runtime.dev.js":
/*!*************************************************************************!*\
  !*** external "next/dist/compiled/next-server/app-page.runtime.dev.js" ***!
  \*************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/compiled/next-server/app-page.runtime.dev.js");

/***/ }),

/***/ "next/dist/compiled/next-server/app-route.runtime.dev.js":
/*!**************************************************************************!*\
  !*** external "next/dist/compiled/next-server/app-route.runtime.dev.js" ***!
  \**************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/compiled/next-server/app-route.runtime.dev.js");

/***/ }),

/***/ "child_process":
/*!********************************!*\
  !*** external "child_process" ***!
  \********************************/
/***/ ((module) => {

module.exports = require("child_process");

/***/ }),

/***/ "crypto":
/*!*************************!*\
  !*** external "crypto" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("crypto");

/***/ }),

/***/ "dns":
/*!**********************!*\
  !*** external "dns" ***!
  \**********************/
/***/ ((module) => {

module.exports = require("dns");

/***/ }),

/***/ "events":
/*!*************************!*\
  !*** external "events" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("events");

/***/ }),

/***/ "fs":
/*!*********************!*\
  !*** external "fs" ***!
  \*********************/
/***/ ((module) => {

module.exports = require("fs");

/***/ }),

/***/ "http":
/*!***********************!*\
  !*** external "http" ***!
  \***********************/
/***/ ((module) => {

module.exports = require("http");

/***/ }),

/***/ "https":
/*!************************!*\
  !*** external "https" ***!
  \************************/
/***/ ((module) => {

module.exports = require("https");

/***/ }),

/***/ "net":
/*!**********************!*\
  !*** external "net" ***!
  \**********************/
/***/ ((module) => {

module.exports = require("net");

/***/ }),

/***/ "os":
/*!*********************!*\
  !*** external "os" ***!
  \*********************/
/***/ ((module) => {

module.exports = require("os");

/***/ }),

/***/ "path":
/*!***********************!*\
  !*** external "path" ***!
  \***********************/
/***/ ((module) => {

module.exports = require("path");

/***/ }),

/***/ "stream":
/*!*************************!*\
  !*** external "stream" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("stream");

/***/ }),

/***/ "tls":
/*!**********************!*\
  !*** external "tls" ***!
  \**********************/
/***/ ((module) => {

module.exports = require("tls");

/***/ }),

/***/ "url":
/*!**********************!*\
  !*** external "url" ***!
  \**********************/
/***/ ((module) => {

module.exports = require("url");

/***/ }),

/***/ "util":
/*!***********************!*\
  !*** external "util" ***!
  \***********************/
/***/ ((module) => {

module.exports = require("util");

/***/ }),

/***/ "zlib":
/*!***********************!*\
  !*** external "zlib" ***!
  \***********************/
/***/ ((module) => {

module.exports = require("zlib");

/***/ }),

/***/ "(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Finquiry%2Froute&page=%2Fapi%2Finquiry%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Finquiry%2Froute.js&appDir=C%3A%5CUsers%5Crites%5CDownloads%5Cwedding%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5Crites%5CDownloads%5Cwedding&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!":
/*!*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Finquiry%2Froute&page=%2Fapi%2Finquiry%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Finquiry%2Froute.js&appDir=C%3A%5CUsers%5Crites%5CDownloads%5Cwedding%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5Crites%5CDownloads%5Cwedding&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D! ***!
  \*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   originalPathname: () => (/* binding */ originalPathname),\n/* harmony export */   patchFetch: () => (/* binding */ patchFetch),\n/* harmony export */   requestAsyncStorage: () => (/* binding */ requestAsyncStorage),\n/* harmony export */   routeModule: () => (/* binding */ routeModule),\n/* harmony export */   serverHooks: () => (/* binding */ serverHooks),\n/* harmony export */   staticGenerationAsyncStorage: () => (/* binding */ staticGenerationAsyncStorage)\n/* harmony export */ });\n/* harmony import */ var next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/dist/server/future/route-modules/app-route/module.compiled */ \"(rsc)/./node_modules/next/dist/server/future/route-modules/app-route/module.compiled.js\");\n/* harmony import */ var next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var next_dist_server_future_route_kind__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next/dist/server/future/route-kind */ \"(rsc)/./node_modules/next/dist/server/future/route-kind.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next/dist/server/lib/patch-fetch */ \"(rsc)/./node_modules/next/dist/server/lib/patch-fetch.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var C_Users_rites_Downloads_wedding_app_api_inquiry_route_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./app/api/inquiry/route.js */ \"(rsc)/./app/api/inquiry/route.js\");\n\n\n\n\n// We inject the nextConfigOutput here so that we can use them in the route\n// module.\nconst nextConfigOutput = \"\"\nconst routeModule = new next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__.AppRouteRouteModule({\n    definition: {\n        kind: next_dist_server_future_route_kind__WEBPACK_IMPORTED_MODULE_1__.RouteKind.APP_ROUTE,\n        page: \"/api/inquiry/route\",\n        pathname: \"/api/inquiry\",\n        filename: \"route\",\n        bundlePath: \"app/api/inquiry/route\"\n    },\n    resolvedPagePath: \"C:\\\\Users\\\\rites\\\\Downloads\\\\wedding\\\\app\\\\api\\\\inquiry\\\\route.js\",\n    nextConfigOutput,\n    userland: C_Users_rites_Downloads_wedding_app_api_inquiry_route_js__WEBPACK_IMPORTED_MODULE_3__\n});\n// Pull out the exports that we need to expose from the module. This should\n// be eliminated when we've moved the other routes to the new format. These\n// are used to hook into the route.\nconst { requestAsyncStorage, staticGenerationAsyncStorage, serverHooks } = routeModule;\nconst originalPathname = \"/api/inquiry/route\";\nfunction patchFetch() {\n    return (0,next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__.patchFetch)({\n        serverHooks,\n        staticGenerationAsyncStorage\n    });\n}\n\n\n//# sourceMappingURL=app-route.js.map//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9ub2RlX21vZHVsZXMvbmV4dC9kaXN0L2J1aWxkL3dlYnBhY2svbG9hZGVycy9uZXh0LWFwcC1sb2FkZXIuanM/bmFtZT1hcHAlMkZhcGklMkZpbnF1aXJ5JTJGcm91dGUmcGFnZT0lMkZhcGklMkZpbnF1aXJ5JTJGcm91dGUmYXBwUGF0aHM9JnBhZ2VQYXRoPXByaXZhdGUtbmV4dC1hcHAtZGlyJTJGYXBpJTJGaW5xdWlyeSUyRnJvdXRlLmpzJmFwcERpcj1DJTNBJTVDVXNlcnMlNUNyaXRlcyU1Q0Rvd25sb2FkcyU1Q3dlZGRpbmclNUNhcHAmcGFnZUV4dGVuc2lvbnM9dHN4JnBhZ2VFeHRlbnNpb25zPXRzJnBhZ2VFeHRlbnNpb25zPWpzeCZwYWdlRXh0ZW5zaW9ucz1qcyZyb290RGlyPUMlM0ElNUNVc2VycyU1Q3JpdGVzJTVDRG93bmxvYWRzJTVDd2VkZGluZyZpc0Rldj10cnVlJnRzY29uZmlnUGF0aD10c2NvbmZpZy5qc29uJmJhc2VQYXRoPSZhc3NldFByZWZpeD0mbmV4dENvbmZpZ091dHB1dD0mcHJlZmVycmVkUmVnaW9uPSZtaWRkbGV3YXJlQ29uZmlnPWUzMCUzRCEiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7O0FBQXNHO0FBQ3ZDO0FBQ2M7QUFDaUI7QUFDOUY7QUFDQTtBQUNBO0FBQ0Esd0JBQXdCLGdIQUFtQjtBQUMzQztBQUNBLGNBQWMseUVBQVM7QUFDdkI7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDQTtBQUNBLFlBQVk7QUFDWixDQUFDO0FBQ0Q7QUFDQTtBQUNBO0FBQ0EsUUFBUSxpRUFBaUU7QUFDekU7QUFDQTtBQUNBLFdBQVcsNEVBQVc7QUFDdEI7QUFDQTtBQUNBLEtBQUs7QUFDTDtBQUN1SDs7QUFFdkgiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9hdXJlbGlhbi1ldmVudHMvP2FlYjkiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgQXBwUm91dGVSb3V0ZU1vZHVsZSB9IGZyb20gXCJuZXh0L2Rpc3Qvc2VydmVyL2Z1dHVyZS9yb3V0ZS1tb2R1bGVzL2FwcC1yb3V0ZS9tb2R1bGUuY29tcGlsZWRcIjtcbmltcG9ydCB7IFJvdXRlS2luZCB9IGZyb20gXCJuZXh0L2Rpc3Qvc2VydmVyL2Z1dHVyZS9yb3V0ZS1raW5kXCI7XG5pbXBvcnQgeyBwYXRjaEZldGNoIGFzIF9wYXRjaEZldGNoIH0gZnJvbSBcIm5leHQvZGlzdC9zZXJ2ZXIvbGliL3BhdGNoLWZldGNoXCI7XG5pbXBvcnQgKiBhcyB1c2VybGFuZCBmcm9tIFwiQzpcXFxcVXNlcnNcXFxccml0ZXNcXFxcRG93bmxvYWRzXFxcXHdlZGRpbmdcXFxcYXBwXFxcXGFwaVxcXFxpbnF1aXJ5XFxcXHJvdXRlLmpzXCI7XG4vLyBXZSBpbmplY3QgdGhlIG5leHRDb25maWdPdXRwdXQgaGVyZSBzbyB0aGF0IHdlIGNhbiB1c2UgdGhlbSBpbiB0aGUgcm91dGVcbi8vIG1vZHVsZS5cbmNvbnN0IG5leHRDb25maWdPdXRwdXQgPSBcIlwiXG5jb25zdCByb3V0ZU1vZHVsZSA9IG5ldyBBcHBSb3V0ZVJvdXRlTW9kdWxlKHtcbiAgICBkZWZpbml0aW9uOiB7XG4gICAgICAgIGtpbmQ6IFJvdXRlS2luZC5BUFBfUk9VVEUsXG4gICAgICAgIHBhZ2U6IFwiL2FwaS9pbnF1aXJ5L3JvdXRlXCIsXG4gICAgICAgIHBhdGhuYW1lOiBcIi9hcGkvaW5xdWlyeVwiLFxuICAgICAgICBmaWxlbmFtZTogXCJyb3V0ZVwiLFxuICAgICAgICBidW5kbGVQYXRoOiBcImFwcC9hcGkvaW5xdWlyeS9yb3V0ZVwiXG4gICAgfSxcbiAgICByZXNvbHZlZFBhZ2VQYXRoOiBcIkM6XFxcXFVzZXJzXFxcXHJpdGVzXFxcXERvd25sb2Fkc1xcXFx3ZWRkaW5nXFxcXGFwcFxcXFxhcGlcXFxcaW5xdWlyeVxcXFxyb3V0ZS5qc1wiLFxuICAgIG5leHRDb25maWdPdXRwdXQsXG4gICAgdXNlcmxhbmRcbn0pO1xuLy8gUHVsbCBvdXQgdGhlIGV4cG9ydHMgdGhhdCB3ZSBuZWVkIHRvIGV4cG9zZSBmcm9tIHRoZSBtb2R1bGUuIFRoaXMgc2hvdWxkXG4vLyBiZSBlbGltaW5hdGVkIHdoZW4gd2UndmUgbW92ZWQgdGhlIG90aGVyIHJvdXRlcyB0byB0aGUgbmV3IGZvcm1hdC4gVGhlc2Vcbi8vIGFyZSB1c2VkIHRvIGhvb2sgaW50byB0aGUgcm91dGUuXG5jb25zdCB7IHJlcXVlc3RBc3luY1N0b3JhZ2UsIHN0YXRpY0dlbmVyYXRpb25Bc3luY1N0b3JhZ2UsIHNlcnZlckhvb2tzIH0gPSByb3V0ZU1vZHVsZTtcbmNvbnN0IG9yaWdpbmFsUGF0aG5hbWUgPSBcIi9hcGkvaW5xdWlyeS9yb3V0ZVwiO1xuZnVuY3Rpb24gcGF0Y2hGZXRjaCgpIHtcbiAgICByZXR1cm4gX3BhdGNoRmV0Y2goe1xuICAgICAgICBzZXJ2ZXJIb29rcyxcbiAgICAgICAgc3RhdGljR2VuZXJhdGlvbkFzeW5jU3RvcmFnZVxuICAgIH0pO1xufVxuZXhwb3J0IHsgcm91dGVNb2R1bGUsIHJlcXVlc3RBc3luY1N0b3JhZ2UsIHN0YXRpY0dlbmVyYXRpb25Bc3luY1N0b3JhZ2UsIHNlcnZlckhvb2tzLCBvcmlnaW5hbFBhdGhuYW1lLCBwYXRjaEZldGNoLCAgfTtcblxuLy8jIHNvdXJjZU1hcHBpbmdVUkw9YXBwLXJvdXRlLmpzLm1hcCJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Finquiry%2Froute&page=%2Fapi%2Finquiry%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Finquiry%2Froute.js&appDir=C%3A%5CUsers%5Crites%5CDownloads%5Cwedding%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5Crites%5CDownloads%5Cwedding&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!\n");

/***/ }),

/***/ "(rsc)/./app/api/inquiry/route.js":
/*!**********************************!*\
  !*** ./app/api/inquiry/route.js ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   POST: () => (/* binding */ POST),\n/* harmony export */   dynamic: () => (/* binding */ dynamic)\n/* harmony export */ });\n/* harmony import */ var next_server__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/server */ \"(rsc)/./node_modules/next/dist/api/server.js\");\n/* harmony import */ var _lib_db__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../lib/db */ \"(rsc)/./lib/db.js\");\n/* harmony import */ var _models_Inquiry__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../models/Inquiry */ \"(rsc)/./models/Inquiry.js\");\n/* harmony import */ var _utils_email__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../utils/email */ \"(rsc)/./utils/email.js\");\nconst dynamic = \"force-dynamic\";\n\n\n\n\nasync function POST(req) {\n    try {\n        await (0,_lib_db__WEBPACK_IMPORTED_MODULE_1__[\"default\"])();\n        const { name, email, phone, eventType, message } = await req.json();\n        if (!name || !email || !phone || !message) {\n            return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n                error: \"Please provide all required fields: name, email, phone, and message.\"\n            }, {\n                status: 400\n            });\n        }\n        // Create inquiry record in Database\n        const inquiry = await _models_Inquiry__WEBPACK_IMPORTED_MODULE_2__[\"default\"].create({\n            name,\n            email,\n            phone,\n            eventType: eventType || \"Other\",\n            message\n        });\n        // Dispatches customer receipt and admin alerts in background\n        await (0,_utils_email__WEBPACK_IMPORTED_MODULE_3__.sendInquiryEmails)({\n            name,\n            email,\n            phone,\n            eventType,\n            message\n        });\n        return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n            success: true,\n            message: \"Your inquiry has been successfully transmitted. A curation concierge will connect with you soon.\",\n            inquiry\n        }, {\n            status: 201\n        });\n    } catch (error) {\n        console.error(\"Inquiry Submission API Error:\", error);\n        return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n            error: error.message || \"Internal server error during inquiry transmission.\"\n        }, {\n            status: 500\n        });\n    }\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9hcHAvYXBpL2lucXVpcnkvcm91dGUuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7O0FBQU8sTUFBTUEsVUFBVSxnQkFBZ0I7QUFFSTtBQUNIO0FBQ007QUFDVztBQUVsRCxlQUFlSyxLQUFLQyxHQUFHO0lBQzVCLElBQUk7UUFDRixNQUFNSixtREFBU0E7UUFDZixNQUFNLEVBQUVLLElBQUksRUFBRUMsS0FBSyxFQUFFQyxLQUFLLEVBQUVDLFNBQVMsRUFBRUMsT0FBTyxFQUFFLEdBQUcsTUFBTUwsSUFBSU0sSUFBSTtRQUVqRSxJQUFJLENBQUNMLFFBQVEsQ0FBQ0MsU0FBUyxDQUFDQyxTQUFTLENBQUNFLFNBQVM7WUFDekMsT0FBT1YscURBQVlBLENBQUNXLElBQUksQ0FDdEI7Z0JBQUVDLE9BQU87WUFBdUUsR0FDaEY7Z0JBQUVDLFFBQVE7WUFBSTtRQUVsQjtRQUVBLG9DQUFvQztRQUNwQyxNQUFNQyxVQUFVLE1BQU1aLHVEQUFPQSxDQUFDYSxNQUFNLENBQUM7WUFDbkNUO1lBQ0FDO1lBQ0FDO1lBQ0FDLFdBQVdBLGFBQWE7WUFDeEJDO1FBQ0Y7UUFFQSw2REFBNkQ7UUFDN0QsTUFBTVAsK0RBQWlCQSxDQUFDO1lBQUVHO1lBQU1DO1lBQU9DO1lBQU9DO1lBQVdDO1FBQVE7UUFFakUsT0FBT1YscURBQVlBLENBQUNXLElBQUksQ0FBQztZQUN2QkssU0FBUztZQUNUTixTQUFTO1lBQ1RJO1FBQ0YsR0FBRztZQUFFRCxRQUFRO1FBQUk7SUFDbkIsRUFBRSxPQUFPRCxPQUFPO1FBQ2RLLFFBQVFMLEtBQUssQ0FBQyxpQ0FBaUNBO1FBQy9DLE9BQU9aLHFEQUFZQSxDQUFDVyxJQUFJLENBQ3RCO1lBQUVDLE9BQU9BLE1BQU1GLE9BQU8sSUFBSTtRQUFxRCxHQUMvRTtZQUFFRyxRQUFRO1FBQUk7SUFFbEI7QUFDRiIsInNvdXJjZXMiOlsid2VicGFjazovL2F1cmVsaWFuLWV2ZW50cy8uL2FwcC9hcGkvaW5xdWlyeS9yb3V0ZS5qcz8xNmFkIl0sInNvdXJjZXNDb250ZW50IjpbImV4cG9ydCBjb25zdCBkeW5hbWljID0gJ2ZvcmNlLWR5bmFtaWMnO1xuXG5pbXBvcnQgeyBOZXh0UmVzcG9uc2UgfSBmcm9tICduZXh0L3NlcnZlcic7XG5pbXBvcnQgY29ubmVjdERCIGZyb20gJy4uLy4uLy4uL2xpYi9kYic7XG5pbXBvcnQgSW5xdWlyeSBmcm9tICcuLi8uLi8uLi9tb2RlbHMvSW5xdWlyeSc7XG5pbXBvcnQgeyBzZW5kSW5xdWlyeUVtYWlscyB9IGZyb20gJy4uLy4uLy4uL3V0aWxzL2VtYWlsJztcblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIFBPU1QocmVxKSB7XG4gIHRyeSB7XG4gICAgYXdhaXQgY29ubmVjdERCKCk7XG4gICAgY29uc3QgeyBuYW1lLCBlbWFpbCwgcGhvbmUsIGV2ZW50VHlwZSwgbWVzc2FnZSB9ID0gYXdhaXQgcmVxLmpzb24oKTtcblxuICAgIGlmICghbmFtZSB8fCAhZW1haWwgfHwgIXBob25lIHx8ICFtZXNzYWdlKSB7XG4gICAgICByZXR1cm4gTmV4dFJlc3BvbnNlLmpzb24oXG4gICAgICAgIHsgZXJyb3I6ICdQbGVhc2UgcHJvdmlkZSBhbGwgcmVxdWlyZWQgZmllbGRzOiBuYW1lLCBlbWFpbCwgcGhvbmUsIGFuZCBtZXNzYWdlLicgfSxcbiAgICAgICAgeyBzdGF0dXM6IDQwMCB9XG4gICAgICApO1xuICAgIH1cblxuICAgIC8vIENyZWF0ZSBpbnF1aXJ5IHJlY29yZCBpbiBEYXRhYmFzZVxuICAgIGNvbnN0IGlucXVpcnkgPSBhd2FpdCBJbnF1aXJ5LmNyZWF0ZSh7XG4gICAgICBuYW1lLFxuICAgICAgZW1haWwsXG4gICAgICBwaG9uZSxcbiAgICAgIGV2ZW50VHlwZTogZXZlbnRUeXBlIHx8ICdPdGhlcicsXG4gICAgICBtZXNzYWdlXG4gICAgfSk7XG5cbiAgICAvLyBEaXNwYXRjaGVzIGN1c3RvbWVyIHJlY2VpcHQgYW5kIGFkbWluIGFsZXJ0cyBpbiBiYWNrZ3JvdW5kXG4gICAgYXdhaXQgc2VuZElucXVpcnlFbWFpbHMoeyBuYW1lLCBlbWFpbCwgcGhvbmUsIGV2ZW50VHlwZSwgbWVzc2FnZSB9KTtcblxuICAgIHJldHVybiBOZXh0UmVzcG9uc2UuanNvbih7XG4gICAgICBzdWNjZXNzOiB0cnVlLFxuICAgICAgbWVzc2FnZTogJ1lvdXIgaW5xdWlyeSBoYXMgYmVlbiBzdWNjZXNzZnVsbHkgdHJhbnNtaXR0ZWQuIEEgY3VyYXRpb24gY29uY2llcmdlIHdpbGwgY29ubmVjdCB3aXRoIHlvdSBzb29uLicsXG4gICAgICBpbnF1aXJ5XG4gICAgfSwgeyBzdGF0dXM6IDIwMSB9KTtcbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICBjb25zb2xlLmVycm9yKCdJbnF1aXJ5IFN1Ym1pc3Npb24gQVBJIEVycm9yOicsIGVycm9yKTtcbiAgICByZXR1cm4gTmV4dFJlc3BvbnNlLmpzb24oXG4gICAgICB7IGVycm9yOiBlcnJvci5tZXNzYWdlIHx8ICdJbnRlcm5hbCBzZXJ2ZXIgZXJyb3IgZHVyaW5nIGlucXVpcnkgdHJhbnNtaXNzaW9uLicgfSxcbiAgICAgIHsgc3RhdHVzOiA1MDAgfVxuICAgICk7XG4gIH1cbn1cbiJdLCJuYW1lcyI6WyJkeW5hbWljIiwiTmV4dFJlc3BvbnNlIiwiY29ubmVjdERCIiwiSW5xdWlyeSIsInNlbmRJbnF1aXJ5RW1haWxzIiwiUE9TVCIsInJlcSIsIm5hbWUiLCJlbWFpbCIsInBob25lIiwiZXZlbnRUeXBlIiwibWVzc2FnZSIsImpzb24iLCJlcnJvciIsInN0YXR1cyIsImlucXVpcnkiLCJjcmVhdGUiLCJzdWNjZXNzIiwiY29uc29sZSJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(rsc)/./app/api/inquiry/route.js\n");

/***/ }),

/***/ "(rsc)/./lib/db.js":
/*!*******************!*\
  !*** ./lib/db.js ***!
  \*******************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var mongoose__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! mongoose */ \"mongoose\");\n/* harmony import */ var mongoose__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(mongoose__WEBPACK_IMPORTED_MODULE_0__);\n\nconst MONGODB_URI = process.env.MONGODB_URI;\nif (!MONGODB_URI) {\n    throw new Error(\"Please define the MONGODB_URI environment variable inside .env.local\");\n}\n/**\n * Global is used here to maintain a cached connection across hot reloads\n * in development. This prevents connections from growing exponentially\n * during API Route usage.\n */ let cached = global.mongoose;\nif (!cached) {\n    cached = global.mongoose = {\n        conn: null,\n        promise: null\n    };\n}\nasync function connectDB() {\n    if (cached.conn) {\n        return cached.conn;\n    }\n    if (!cached.promise) {\n        const opts = {\n            bufferCommands: false\n        };\n        cached.promise = mongoose__WEBPACK_IMPORTED_MODULE_0___default().connect(MONGODB_URI, opts).then((mongooseInstance)=>{\n            console.log(\"MongoDB successfully connected.\");\n            return mongooseInstance;\n        });\n    }\n    try {\n        cached.conn = await cached.promise;\n    } catch (e) {\n        cached.promise = null;\n        console.error(\"MongoDB connection error:\", e);\n        throw e;\n    }\n    return cached.conn;\n}\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (connectDB);\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9saWIvZGIuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7O0FBQWdDO0FBRWhDLE1BQU1DLGNBQWNDLFFBQVFDLEdBQUcsQ0FBQ0YsV0FBVztBQUUzQyxJQUFJLENBQUNBLGFBQWE7SUFDaEIsTUFBTSxJQUFJRyxNQUFNO0FBQ2xCO0FBRUE7Ozs7Q0FJQyxHQUNELElBQUlDLFNBQVNDLE9BQU9OLFFBQVE7QUFFNUIsSUFBSSxDQUFDSyxRQUFRO0lBQ1hBLFNBQVNDLE9BQU9OLFFBQVEsR0FBRztRQUFFTyxNQUFNO1FBQU1DLFNBQVM7SUFBSztBQUN6RDtBQUVBLGVBQWVDO0lBQ2IsSUFBSUosT0FBT0UsSUFBSSxFQUFFO1FBQ2YsT0FBT0YsT0FBT0UsSUFBSTtJQUNwQjtJQUVBLElBQUksQ0FBQ0YsT0FBT0csT0FBTyxFQUFFO1FBQ25CLE1BQU1FLE9BQU87WUFDWEMsZ0JBQWdCO1FBQ2xCO1FBRUFOLE9BQU9HLE9BQU8sR0FBR1IsdURBQWdCLENBQUNDLGFBQWFTLE1BQU1HLElBQUksQ0FBQyxDQUFDQztZQUN6REMsUUFBUUMsR0FBRyxDQUFDO1lBQ1osT0FBT0Y7UUFDVDtJQUNGO0lBRUEsSUFBSTtRQUNGVCxPQUFPRSxJQUFJLEdBQUcsTUFBTUYsT0FBT0csT0FBTztJQUNwQyxFQUFFLE9BQU9TLEdBQUc7UUFDVlosT0FBT0csT0FBTyxHQUFHO1FBQ2pCTyxRQUFRRyxLQUFLLENBQUMsNkJBQTZCRDtRQUMzQyxNQUFNQTtJQUNSO0lBRUEsT0FBT1osT0FBT0UsSUFBSTtBQUNwQjtBQUVBLGlFQUFlRSxTQUFTQSxFQUFDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vYXVyZWxpYW4tZXZlbnRzLy4vbGliL2RiLmpzPzNkYzkiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IG1vbmdvb3NlIGZyb20gJ21vbmdvb3NlJztcblxuY29uc3QgTU9OR09EQl9VUkkgPSBwcm9jZXNzLmVudi5NT05HT0RCX1VSSTtcblxuaWYgKCFNT05HT0RCX1VSSSkge1xuICB0aHJvdyBuZXcgRXJyb3IoJ1BsZWFzZSBkZWZpbmUgdGhlIE1PTkdPREJfVVJJIGVudmlyb25tZW50IHZhcmlhYmxlIGluc2lkZSAuZW52LmxvY2FsJyk7XG59XG5cbi8qKlxuICogR2xvYmFsIGlzIHVzZWQgaGVyZSB0byBtYWludGFpbiBhIGNhY2hlZCBjb25uZWN0aW9uIGFjcm9zcyBob3QgcmVsb2Fkc1xuICogaW4gZGV2ZWxvcG1lbnQuIFRoaXMgcHJldmVudHMgY29ubmVjdGlvbnMgZnJvbSBncm93aW5nIGV4cG9uZW50aWFsbHlcbiAqIGR1cmluZyBBUEkgUm91dGUgdXNhZ2UuXG4gKi9cbmxldCBjYWNoZWQgPSBnbG9iYWwubW9uZ29vc2U7XG5cbmlmICghY2FjaGVkKSB7XG4gIGNhY2hlZCA9IGdsb2JhbC5tb25nb29zZSA9IHsgY29ubjogbnVsbCwgcHJvbWlzZTogbnVsbCB9O1xufVxuXG5hc3luYyBmdW5jdGlvbiBjb25uZWN0REIoKSB7XG4gIGlmIChjYWNoZWQuY29ubikge1xuICAgIHJldHVybiBjYWNoZWQuY29ubjtcbiAgfVxuXG4gIGlmICghY2FjaGVkLnByb21pc2UpIHtcbiAgICBjb25zdCBvcHRzID0ge1xuICAgICAgYnVmZmVyQ29tbWFuZHM6IGZhbHNlLFxuICAgIH07XG5cbiAgICBjYWNoZWQucHJvbWlzZSA9IG1vbmdvb3NlLmNvbm5lY3QoTU9OR09EQl9VUkksIG9wdHMpLnRoZW4oKG1vbmdvb3NlSW5zdGFuY2UpID0+IHtcbiAgICAgIGNvbnNvbGUubG9nKCdNb25nb0RCIHN1Y2Nlc3NmdWxseSBjb25uZWN0ZWQuJyk7XG4gICAgICByZXR1cm4gbW9uZ29vc2VJbnN0YW5jZTtcbiAgICB9KTtcbiAgfVxuXG4gIHRyeSB7XG4gICAgY2FjaGVkLmNvbm4gPSBhd2FpdCBjYWNoZWQucHJvbWlzZTtcbiAgfSBjYXRjaCAoZSkge1xuICAgIGNhY2hlZC5wcm9taXNlID0gbnVsbDtcbiAgICBjb25zb2xlLmVycm9yKCdNb25nb0RCIGNvbm5lY3Rpb24gZXJyb3I6JywgZSk7XG4gICAgdGhyb3cgZTtcbiAgfVxuXG4gIHJldHVybiBjYWNoZWQuY29ubjtcbn1cblxuZXhwb3J0IGRlZmF1bHQgY29ubmVjdERCO1xuIl0sIm5hbWVzIjpbIm1vbmdvb3NlIiwiTU9OR09EQl9VUkkiLCJwcm9jZXNzIiwiZW52IiwiRXJyb3IiLCJjYWNoZWQiLCJnbG9iYWwiLCJjb25uIiwicHJvbWlzZSIsImNvbm5lY3REQiIsIm9wdHMiLCJidWZmZXJDb21tYW5kcyIsImNvbm5lY3QiLCJ0aGVuIiwibW9uZ29vc2VJbnN0YW5jZSIsImNvbnNvbGUiLCJsb2ciLCJlIiwiZXJyb3IiXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///(rsc)/./lib/db.js\n");

/***/ }),

/***/ "(rsc)/./models/Inquiry.js":
/*!***************************!*\
  !*** ./models/Inquiry.js ***!
  \***************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var mongoose__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! mongoose */ \"mongoose\");\n/* harmony import */ var mongoose__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(mongoose__WEBPACK_IMPORTED_MODULE_0__);\n\nconst InquirySchema = new (mongoose__WEBPACK_IMPORTED_MODULE_0___default().Schema)({\n    name: {\n        type: String,\n        required: [\n            true,\n            \"Please provide your full name\"\n        ],\n        trim: true\n    },\n    email: {\n        type: String,\n        required: [\n            true,\n            \"Please provide your email address\"\n        ],\n        trim: true,\n        lowercase: true,\n        match: [\n            /^\\w+([\\.-]?\\w+)*@\\w+([\\.-]?\\w+)*(\\.\\w{2,3})+$/,\n            \"Please fill a valid email address\"\n        ]\n    },\n    phone: {\n        type: String,\n        required: [\n            true,\n            \"Please provide a contact phone number\"\n        ],\n        trim: true\n    },\n    eventType: {\n        type: String,\n        required: [\n            true,\n            \"Please select an event category\"\n        ],\n        enum: [\n            \"Wedding\",\n            \"Party\",\n            \"Sport\",\n            \"Other\"\n        ],\n        default: \"Other\"\n    },\n    budget: {\n        type: Number,\n        default: null\n    },\n    eventDate: {\n        type: Date,\n        default: null\n    },\n    status: {\n        type: String,\n        enum: [\n            \"New\",\n            \"Contacted\",\n            \"In Progress\",\n            \"Confirmed\",\n            \"Completed\",\n            \"Rejected\"\n        ],\n        default: \"New\"\n    },\n    message: {\n        type: String,\n        required: [\n            true,\n            \"Please outline your details or question\"\n        ],\n        trim: true\n    },\n    createdAt: {\n        type: Date,\n        default: Date.now\n    }\n});\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((mongoose__WEBPACK_IMPORTED_MODULE_0___default().models).Inquiry || mongoose__WEBPACK_IMPORTED_MODULE_0___default().model(\"Inquiry\", InquirySchema));\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9tb2RlbHMvSW5xdWlyeS5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7QUFBZ0M7QUFFaEMsTUFBTUMsZ0JBQWdCLElBQUlELHdEQUFlLENBQUM7SUFDeENHLE1BQU07UUFDSkMsTUFBTUM7UUFDTkMsVUFBVTtZQUFDO1lBQU07U0FBZ0M7UUFDakRDLE1BQU07SUFDUjtJQUNBQyxPQUFPO1FBQ0xKLE1BQU1DO1FBQ05DLFVBQVU7WUFBQztZQUFNO1NBQW9DO1FBQ3JEQyxNQUFNO1FBQ05FLFdBQVc7UUFDWEMsT0FBTztZQUNMO1lBQ0E7U0FDRDtJQUNIO0lBQ0FDLE9BQU87UUFDTFAsTUFBTUM7UUFDTkMsVUFBVTtZQUFDO1lBQU07U0FBd0M7UUFDekRDLE1BQU07SUFDUjtJQUNBSyxXQUFXO1FBQ1RSLE1BQU1DO1FBQ05DLFVBQVU7WUFBQztZQUFNO1NBQWtDO1FBQ25ETyxNQUFNO1lBQUM7WUFBVztZQUFTO1lBQVM7U0FBUTtRQUM1Q0MsU0FBUztJQUNYO0lBQ0FDLFFBQVE7UUFDTlgsTUFBTVk7UUFDTkYsU0FBUztJQUNYO0lBQ0FHLFdBQVc7UUFDVGIsTUFBTWM7UUFDTkosU0FBUztJQUNYO0lBQ0FLLFFBQVE7UUFDTmYsTUFBTUM7UUFDTlEsTUFBTTtZQUFDO1lBQU87WUFBYTtZQUFlO1lBQWE7WUFBYTtTQUFXO1FBQy9FQyxTQUFTO0lBQ1g7SUFDQU0sU0FBUztRQUNQaEIsTUFBTUM7UUFDTkMsVUFBVTtZQUFDO1lBQU07U0FBMEM7UUFDM0RDLE1BQU07SUFDUjtJQUNBYyxXQUFXO1FBQ1RqQixNQUFNYztRQUNOSixTQUFTSSxLQUFLSSxHQUFHO0lBQ25CO0FBQ0Y7QUFFQSxpRUFBZXRCLHdEQUFlLENBQUN3QixPQUFPLElBQUl4QixxREFBYyxDQUFDLFdBQVdDLGNBQWNBLEVBQUMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9hdXJlbGlhbi1ldmVudHMvLi9tb2RlbHMvSW5xdWlyeS5qcz8wZTk1Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBtb25nb29zZSBmcm9tICdtb25nb29zZSc7XG5cbmNvbnN0IElucXVpcnlTY2hlbWEgPSBuZXcgbW9uZ29vc2UuU2NoZW1hKHtcbiAgbmFtZTogeyBcbiAgICB0eXBlOiBTdHJpbmcsIFxuICAgIHJlcXVpcmVkOiBbdHJ1ZSwgJ1BsZWFzZSBwcm92aWRlIHlvdXIgZnVsbCBuYW1lJ10sXG4gICAgdHJpbTogdHJ1ZVxuICB9LFxuICBlbWFpbDogeyBcbiAgICB0eXBlOiBTdHJpbmcsIFxuICAgIHJlcXVpcmVkOiBbdHJ1ZSwgJ1BsZWFzZSBwcm92aWRlIHlvdXIgZW1haWwgYWRkcmVzcyddLFxuICAgIHRyaW06IHRydWUsXG4gICAgbG93ZXJjYXNlOiB0cnVlLFxuICAgIG1hdGNoOiBbXG4gICAgICAvXlxcdysoW1xcLi1dP1xcdyspKkBcXHcrKFtcXC4tXT9cXHcrKSooXFwuXFx3ezIsM30pKyQvLFxuICAgICAgJ1BsZWFzZSBmaWxsIGEgdmFsaWQgZW1haWwgYWRkcmVzcydcbiAgICBdXG4gIH0sXG4gIHBob25lOiB7IFxuICAgIHR5cGU6IFN0cmluZyxcbiAgICByZXF1aXJlZDogW3RydWUsICdQbGVhc2UgcHJvdmlkZSBhIGNvbnRhY3QgcGhvbmUgbnVtYmVyJ10sXG4gICAgdHJpbTogdHJ1ZVxuICB9LFxuICBldmVudFR5cGU6IHsgXG4gICAgdHlwZTogU3RyaW5nLFxuICAgIHJlcXVpcmVkOiBbdHJ1ZSwgJ1BsZWFzZSBzZWxlY3QgYW4gZXZlbnQgY2F0ZWdvcnknXSxcbiAgICBlbnVtOiBbJ1dlZGRpbmcnLCAnUGFydHknLCAnU3BvcnQnLCAnT3RoZXInXSxcbiAgICBkZWZhdWx0OiAnT3RoZXInXG4gIH0sXG4gIGJ1ZGdldDoge1xuICAgIHR5cGU6IE51bWJlcixcbiAgICBkZWZhdWx0OiBudWxsXG4gIH0sXG4gIGV2ZW50RGF0ZToge1xuICAgIHR5cGU6IERhdGUsXG4gICAgZGVmYXVsdDogbnVsbFxuICB9LFxuICBzdGF0dXM6IHtcbiAgICB0eXBlOiBTdHJpbmcsXG4gICAgZW51bTogWydOZXcnLCAnQ29udGFjdGVkJywgJ0luIFByb2dyZXNzJywgJ0NvbmZpcm1lZCcsICdDb21wbGV0ZWQnLCAnUmVqZWN0ZWQnXSxcbiAgICBkZWZhdWx0OiAnTmV3J1xuICB9LFxuICBtZXNzYWdlOiB7IFxuICAgIHR5cGU6IFN0cmluZywgXG4gICAgcmVxdWlyZWQ6IFt0cnVlLCAnUGxlYXNlIG91dGxpbmUgeW91ciBkZXRhaWxzIG9yIHF1ZXN0aW9uJ10sXG4gICAgdHJpbTogdHJ1ZVxuICB9LFxuICBjcmVhdGVkQXQ6IHsgXG4gICAgdHlwZTogRGF0ZSwgXG4gICAgZGVmYXVsdDogRGF0ZS5ub3cgXG4gIH1cbn0pO1xuXG5leHBvcnQgZGVmYXVsdCBtb25nb29zZS5tb2RlbHMuSW5xdWlyeSB8fCBtb25nb29zZS5tb2RlbCgnSW5xdWlyeScsIElucXVpcnlTY2hlbWEpO1xuIl0sIm5hbWVzIjpbIm1vbmdvb3NlIiwiSW5xdWlyeVNjaGVtYSIsIlNjaGVtYSIsIm5hbWUiLCJ0eXBlIiwiU3RyaW5nIiwicmVxdWlyZWQiLCJ0cmltIiwiZW1haWwiLCJsb3dlcmNhc2UiLCJtYXRjaCIsInBob25lIiwiZXZlbnRUeXBlIiwiZW51bSIsImRlZmF1bHQiLCJidWRnZXQiLCJOdW1iZXIiLCJldmVudERhdGUiLCJEYXRlIiwic3RhdHVzIiwibWVzc2FnZSIsImNyZWF0ZWRBdCIsIm5vdyIsIm1vZGVscyIsIklucXVpcnkiLCJtb2RlbCJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(rsc)/./models/Inquiry.js\n");

/***/ }),

/***/ "(rsc)/./utils/email.js":
/*!************************!*\
  !*** ./utils/email.js ***!
  \************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   sendInquiryEmails: () => (/* binding */ sendInquiryEmails)\n/* harmony export */ });\n/* harmony import */ var nodemailer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! nodemailer */ \"(rsc)/./node_modules/nodemailer/lib/nodemailer.js\");\n\nconst transporter = nodemailer__WEBPACK_IMPORTED_MODULE_0__.createTransport({\n    host: process.env.EMAIL_HOST || \"smtp.gmail.com\",\n    port: parseInt(process.env.EMAIL_PORT || \"587\"),\n    secure: process.env.EMAIL_PORT === \"465\",\n    auth: {\n        user: process.env.EMAIL_USER || \"\",\n        pass: process.env.EMAIL_PASS || \"\"\n    }\n});\n/**\n * Sends notification email to Admin and receipt confirmation to Submitting User\n */ async function sendInquiryEmails({ name, email, phone, eventType, message }) {\n    const adminEmail = process.env.ADMIN_EMAIL || process.env.EMAIL_USER || \"admin@aurelian.com\";\n    // 1. Email to Admin\n    const adminMailOptions = {\n        from: `\"Aurelian Alerts\" <${process.env.EMAIL_USER || \"no-reply@aurelian.com\"}>`,\n        to: adminEmail,\n        subject: `👑 New Luxury Event Inquiry - ${name} (${eventType})`,\n        html: `\n      <div style=\"font-family: 'Georgia', serif; background-color: #0c0b09; color: #ede9e0; padding: 40px; border-radius: 8px; border: 1px solid #d4af37;\">\n        <h2 style=\"color: #d4af37; border-bottom: 1px solid #d4af37; padding-bottom: 10px; font-family: 'Times New Roman', serif;\">👑 AURELIAN Luxury Curation Inquiry</h2>\n        <p>You have received a new luxury event inquiry from the website contact form.</p>\n        <table style=\"width: 100%; border-collapse: collapse; margin-top: 20px; color: #ede9e0;\">\n          <tr>\n            <td style=\"padding: 10px; font-weight: bold; width: 30%; border-bottom: 1px solid #222;\">Name:</td>\n            <td style=\"padding: 10px; border-bottom: 1px solid #222;\">${name}</td>\n          </tr>\n          <tr>\n            <td style=\"padding: 10px; font-weight: bold; border-bottom: 1px solid #222;\">Email:</td>\n            <td style=\"padding: 10px; border-bottom: 1px solid #222;\"><a href=\"mailto:${email}\" style=\"color: #d4af37;\">${email}</a></td>\n          </tr>\n          <tr>\n            <td style=\"padding: 10px; font-weight: bold; border-bottom: 1px solid #222;\">Phone:</td>\n            <td style=\"padding: 10px; border-bottom: 1px solid #222;\">${phone}</td>\n          </tr>\n          <tr>\n            <td style=\"padding: 10px; font-weight: bold; border-bottom: 1px solid #222;\">Event Category:</td>\n            <td style=\"padding: 10px; border-bottom: 1px solid #222;\">${eventType}</td>\n          </tr>\n          <tr>\n            <td style=\"padding: 10px; font-weight: bold; vertical-align: top;\">Vision / Message:</td>\n            <td style=\"padding: 10px;\">${message.replace(/\\n/g, \"<br>\")}</td>\n          </tr>\n        </table>\n        <div style=\"margin-top: 30px; text-align: center;\">\n          <p style=\"font-size: 12px; color: rgba(255, 255, 255, 0.4); margin-bottom: 15px;\">Please log in to your dashboard to manage services and inquiries.</p>\n        </div>\n      </div>\n    `\n    };\n    // 2. Email to User (Confirmation)\n    const userMailOptions = {\n        from: `\"AURELIAN Events\" <${process.env.EMAIL_USER || \"no-reply@aurelian.com\"}>`,\n        to: email,\n        subject: `✨ Journey Initiated with AURELIAN | Luxury Event Management`,\n        html: `\n      <div style=\"font-family: 'Georgia', serif; background-color: #0c0b09; color: #ede9e0; padding: 40px; border-radius: 8px; border: 1px solid rgba(212, 175, 55, 0.2);\">\n        <div style=\"text-align: center; margin-bottom: 30px;\">\n          <h1 style=\"color: #d4af37; font-size: 32px; letter-spacing: 4px; margin: 0; font-family: 'Times New Roman', serif;\">AURELIAN</h1>\n          <p style=\"color: rgba(237, 233, 224, 0.5); font-size: 10px; letter-spacing: 6px; text-transform: uppercase; margin-top: 5px;\">Luxury Event Management</p>\n        </div>\n        \n        <p style=\"font-size: 16px; line-height: 1.8;\">Dear ${name},</p>\n        \n        <p style=\"font-size: 16px; line-height: 1.8;\">Thank you for initiating your journey with AURELIAN. We have successfully received your inquiry regarding curation for your upcoming <strong>${eventType}</strong>.</p>\n        \n        <p style=\"font-size: 16px; line-height: 1.8; font-style: italic; color: #d4af37; padding: 15px; border-left: 2px solid #d4af37; background-color: rgba(212, 175, 55, 0.05);\">\n          \"We orchestrate every detail with cinematic precision and ethereal elegance, ensuring your unique story is told through timeless aesthetics.\"\n        </p>\n        \n        <p style=\"font-size: 16px; line-height: 1.8;\">Our luxury event concierge team is currently reviewing your vision. A curation specialist will reach out to you within 24 hours to schedule an initial private consultation.</p>\n        \n        <p style=\"font-size: 16px; line-height: 1.8;\">Here is a transcript of your submitted details:</p>\n        <blockquote style=\"margin: 20px 0; padding: 15px 20px; background-color: rgba(255, 255, 255, 0.02); border-radius: 4px; font-size: 14px; border: 1px solid rgba(255, 255, 255, 0.05); color: #c5c2bb; font-style: italic;\">\n          \"${message.replace(/\\n/g, \"<br>\")}\"\n        </blockquote>\n        \n        <p style=\"font-size: 16px; line-height: 1.8; margin-top: 40px;\">Warmest regards,</p>\n        <p style=\"font-size: 16px; line-height: 1.2; font-weight: bold; color: #d4af37;\">The Aurelian Concierge</p>\n        <p style=\"font-size: 10px; color: rgba(255, 255, 255, 0.3); margin-top: 40px; border-top: 1px solid rgba(255, 255, 255, 0.1); padding-top: 20px; text-align: center; letter-spacing: 2px; text-transform: uppercase;\">\n          © 2026 Aurelian Events. All rights reserved. Confidential and Elite Event Design.\n        </p>\n      </div>\n    `\n    };\n    try {\n        // If SMTP credentials aren't set in .env.local, skip sending and just log to server\n        if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {\n            console.log(\"----------------------------------------------------\");\n            console.log(\"EMAIL SIMULATION TRIGGERED (SMTP credentials not set)\");\n            console.log(`To: ${email}`);\n            console.log(`Inquiry Subject: ${eventType} Curation`);\n            console.log(\"----------------------------------------------------\");\n            return true;\n        }\n        await transporter.sendMail(adminMailOptions);\n        await transporter.sendMail(userMailOptions);\n        console.log(`Inquiry confirmation email sent successfully to ${email}.`);\n        return true;\n    } catch (error) {\n        console.error(\"Email Dispatch Warning:\", error);\n        // Don't fail the request if just the email fails, database saving is priority\n        return false;\n    }\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi91dGlscy9lbWFpbC5qcyIsIm1hcHBpbmdzIjoiOzs7OztBQUFvQztBQUVwQyxNQUFNQyxjQUFjRCx1REFBMEIsQ0FBQztJQUM3Q0csTUFBTUMsUUFBUUMsR0FBRyxDQUFDQyxVQUFVLElBQUk7SUFDaENDLE1BQU1DLFNBQVNKLFFBQVFDLEdBQUcsQ0FBQ0ksVUFBVSxJQUFJO0lBQ3pDQyxRQUFRTixRQUFRQyxHQUFHLENBQUNJLFVBQVUsS0FBSztJQUNuQ0UsTUFBTTtRQUNKQyxNQUFNUixRQUFRQyxHQUFHLENBQUNRLFVBQVUsSUFBSTtRQUNoQ0MsTUFBTVYsUUFBUUMsR0FBRyxDQUFDVSxVQUFVLElBQUk7SUFDbEM7QUFDRjtBQUVBOztDQUVDLEdBQ00sZUFBZUMsa0JBQWtCLEVBQUVDLElBQUksRUFBRUMsS0FBSyxFQUFFQyxLQUFLLEVBQUVDLFNBQVMsRUFBRUMsT0FBTyxFQUFFO0lBQ2hGLE1BQU1DLGFBQWFsQixRQUFRQyxHQUFHLENBQUNrQixXQUFXLElBQUluQixRQUFRQyxHQUFHLENBQUNRLFVBQVUsSUFBSTtJQUV4RSxvQkFBb0I7SUFDcEIsTUFBTVcsbUJBQW1CO1FBQ3ZCQyxNQUFNLENBQUMsbUJBQW1CLEVBQUVyQixRQUFRQyxHQUFHLENBQUNRLFVBQVUsSUFBSSx3QkFBd0IsQ0FBQyxDQUFDO1FBQ2hGYSxJQUFJSjtRQUNKSyxTQUFTLENBQUMsOEJBQThCLEVBQUVWLEtBQUssRUFBRSxFQUFFRyxVQUFVLENBQUMsQ0FBQztRQUMvRFEsTUFBTSxDQUFDOzs7Ozs7O3NFQU8yRCxFQUFFWCxLQUFLOzs7O3NGQUlTLEVBQUVDLE1BQU0sMEJBQTBCLEVBQUVBLE1BQU07Ozs7c0VBSTFELEVBQUVDLE1BQU07Ozs7c0VBSVIsRUFBRUMsVUFBVTs7Ozt1Q0FJM0MsRUFBRUMsUUFBUVEsT0FBTyxDQUFDLE9BQU8sUUFBUTs7Ozs7OztJQU9wRSxDQUFDO0lBQ0g7SUFFQSxrQ0FBa0M7SUFDbEMsTUFBTUMsa0JBQWtCO1FBQ3RCTCxNQUFNLENBQUMsbUJBQW1CLEVBQUVyQixRQUFRQyxHQUFHLENBQUNRLFVBQVUsSUFBSSx3QkFBd0IsQ0FBQyxDQUFDO1FBQ2hGYSxJQUFJUjtRQUNKUyxTQUFTLENBQUMsMkRBQTJELENBQUM7UUFDdEVDLE1BQU0sQ0FBQzs7Ozs7OzsyREFPZ0QsRUFBRVgsS0FBSzs7bU1BRWlJLEVBQUVHLFVBQVU7Ozs7Ozs7Ozs7V0FVcE0sRUFBRUMsUUFBUVEsT0FBTyxDQUFDLE9BQU8sUUFBUTs7Ozs7Ozs7O0lBU3hDLENBQUM7SUFDSDtJQUVBLElBQUk7UUFDRixvRkFBb0Y7UUFDcEYsSUFBSSxDQUFDekIsUUFBUUMsR0FBRyxDQUFDUSxVQUFVLElBQUksQ0FBQ1QsUUFBUUMsR0FBRyxDQUFDVSxVQUFVLEVBQUU7WUFDdERnQixRQUFRQyxHQUFHLENBQUM7WUFDWkQsUUFBUUMsR0FBRyxDQUFDO1lBQ1pELFFBQVFDLEdBQUcsQ0FBQyxDQUFDLElBQUksRUFBRWQsTUFBTSxDQUFDO1lBQzFCYSxRQUFRQyxHQUFHLENBQUMsQ0FBQyxpQkFBaUIsRUFBRVosVUFBVSxTQUFTLENBQUM7WUFDcERXLFFBQVFDLEdBQUcsQ0FBQztZQUNaLE9BQU87UUFDVDtRQUVBLE1BQU0vQixZQUFZZ0MsUUFBUSxDQUFDVDtRQUMzQixNQUFNdkIsWUFBWWdDLFFBQVEsQ0FBQ0g7UUFDM0JDLFFBQVFDLEdBQUcsQ0FBQyxDQUFDLGdEQUFnRCxFQUFFZCxNQUFNLENBQUMsQ0FBQztRQUN2RSxPQUFPO0lBQ1QsRUFBRSxPQUFPZ0IsT0FBTztRQUNkSCxRQUFRRyxLQUFLLENBQUMsMkJBQTJCQTtRQUN6Qyw4RUFBOEU7UUFDOUUsT0FBTztJQUNUO0FBQ0YiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9hdXJlbGlhbi1ldmVudHMvLi91dGlscy9lbWFpbC5qcz9iY2M4Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBub2RlbWFpbGVyIGZyb20gJ25vZGVtYWlsZXInO1xuXG5jb25zdCB0cmFuc3BvcnRlciA9IG5vZGVtYWlsZXIuY3JlYXRlVHJhbnNwb3J0KHtcbiAgaG9zdDogcHJvY2Vzcy5lbnYuRU1BSUxfSE9TVCB8fCAnc210cC5nbWFpbC5jb20nLFxuICBwb3J0OiBwYXJzZUludChwcm9jZXNzLmVudi5FTUFJTF9QT1JUIHx8ICc1ODcnKSxcbiAgc2VjdXJlOiBwcm9jZXNzLmVudi5FTUFJTF9QT1JUID09PSAnNDY1JyxcbiAgYXV0aDoge1xuICAgIHVzZXI6IHByb2Nlc3MuZW52LkVNQUlMX1VTRVIgfHwgJycsXG4gICAgcGFzczogcHJvY2Vzcy5lbnYuRU1BSUxfUEFTUyB8fCAnJyxcbiAgfSxcbn0pO1xuXG4vKipcbiAqIFNlbmRzIG5vdGlmaWNhdGlvbiBlbWFpbCB0byBBZG1pbiBhbmQgcmVjZWlwdCBjb25maXJtYXRpb24gdG8gU3VibWl0dGluZyBVc2VyXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzZW5kSW5xdWlyeUVtYWlscyh7IG5hbWUsIGVtYWlsLCBwaG9uZSwgZXZlbnRUeXBlLCBtZXNzYWdlIH0pIHtcbiAgY29uc3QgYWRtaW5FbWFpbCA9IHByb2Nlc3MuZW52LkFETUlOX0VNQUlMIHx8IHByb2Nlc3MuZW52LkVNQUlMX1VTRVIgfHwgJ2FkbWluQGF1cmVsaWFuLmNvbSc7XG5cbiAgLy8gMS4gRW1haWwgdG8gQWRtaW5cbiAgY29uc3QgYWRtaW5NYWlsT3B0aW9ucyA9IHtcbiAgICBmcm9tOiBgXCJBdXJlbGlhbiBBbGVydHNcIiA8JHtwcm9jZXNzLmVudi5FTUFJTF9VU0VSIHx8ICduby1yZXBseUBhdXJlbGlhbi5jb20nfT5gLFxuICAgIHRvOiBhZG1pbkVtYWlsLFxuICAgIHN1YmplY3Q6IGDwn5GRIE5ldyBMdXh1cnkgRXZlbnQgSW5xdWlyeSAtICR7bmFtZX0gKCR7ZXZlbnRUeXBlfSlgLFxuICAgIGh0bWw6IGBcbiAgICAgIDxkaXYgc3R5bGU9XCJmb250LWZhbWlseTogJ0dlb3JnaWEnLCBzZXJpZjsgYmFja2dyb3VuZC1jb2xvcjogIzBjMGIwOTsgY29sb3I6ICNlZGU5ZTA7IHBhZGRpbmc6IDQwcHg7IGJvcmRlci1yYWRpdXM6IDhweDsgYm9yZGVyOiAxcHggc29saWQgI2Q0YWYzNztcIj5cbiAgICAgICAgPGgyIHN0eWxlPVwiY29sb3I6ICNkNGFmMzc7IGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjZDRhZjM3OyBwYWRkaW5nLWJvdHRvbTogMTBweDsgZm9udC1mYW1pbHk6ICdUaW1lcyBOZXcgUm9tYW4nLCBzZXJpZjtcIj7wn5GRIEFVUkVMSUFOIEx1eHVyeSBDdXJhdGlvbiBJbnF1aXJ5PC9oMj5cbiAgICAgICAgPHA+WW91IGhhdmUgcmVjZWl2ZWQgYSBuZXcgbHV4dXJ5IGV2ZW50IGlucXVpcnkgZnJvbSB0aGUgd2Vic2l0ZSBjb250YWN0IGZvcm0uPC9wPlxuICAgICAgICA8dGFibGUgc3R5bGU9XCJ3aWR0aDogMTAwJTsgYm9yZGVyLWNvbGxhcHNlOiBjb2xsYXBzZTsgbWFyZ2luLXRvcDogMjBweDsgY29sb3I6ICNlZGU5ZTA7XCI+XG4gICAgICAgICAgPHRyPlxuICAgICAgICAgICAgPHRkIHN0eWxlPVwicGFkZGluZzogMTBweDsgZm9udC13ZWlnaHQ6IGJvbGQ7IHdpZHRoOiAzMCU7IGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjMjIyO1wiPk5hbWU6PC90ZD5cbiAgICAgICAgICAgIDx0ZCBzdHlsZT1cInBhZGRpbmc6IDEwcHg7IGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjMjIyO1wiPiR7bmFtZX08L3RkPlxuICAgICAgICAgIDwvdHI+XG4gICAgICAgICAgPHRyPlxuICAgICAgICAgICAgPHRkIHN0eWxlPVwicGFkZGluZzogMTBweDsgZm9udC13ZWlnaHQ6IGJvbGQ7IGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjMjIyO1wiPkVtYWlsOjwvdGQ+XG4gICAgICAgICAgICA8dGQgc3R5bGU9XCJwYWRkaW5nOiAxMHB4OyBib3JkZXItYm90dG9tOiAxcHggc29saWQgIzIyMjtcIj48YSBocmVmPVwibWFpbHRvOiR7ZW1haWx9XCIgc3R5bGU9XCJjb2xvcjogI2Q0YWYzNztcIj4ke2VtYWlsfTwvYT48L3RkPlxuICAgICAgICAgIDwvdHI+XG4gICAgICAgICAgPHRyPlxuICAgICAgICAgICAgPHRkIHN0eWxlPVwicGFkZGluZzogMTBweDsgZm9udC13ZWlnaHQ6IGJvbGQ7IGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjMjIyO1wiPlBob25lOjwvdGQ+XG4gICAgICAgICAgICA8dGQgc3R5bGU9XCJwYWRkaW5nOiAxMHB4OyBib3JkZXItYm90dG9tOiAxcHggc29saWQgIzIyMjtcIj4ke3Bob25lfTwvdGQ+XG4gICAgICAgICAgPC90cj5cbiAgICAgICAgICA8dHI+XG4gICAgICAgICAgICA8dGQgc3R5bGU9XCJwYWRkaW5nOiAxMHB4OyBmb250LXdlaWdodDogYm9sZDsgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkICMyMjI7XCI+RXZlbnQgQ2F0ZWdvcnk6PC90ZD5cbiAgICAgICAgICAgIDx0ZCBzdHlsZT1cInBhZGRpbmc6IDEwcHg7IGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjMjIyO1wiPiR7ZXZlbnRUeXBlfTwvdGQ+XG4gICAgICAgICAgPC90cj5cbiAgICAgICAgICA8dHI+XG4gICAgICAgICAgICA8dGQgc3R5bGU9XCJwYWRkaW5nOiAxMHB4OyBmb250LXdlaWdodDogYm9sZDsgdmVydGljYWwtYWxpZ246IHRvcDtcIj5WaXNpb24gLyBNZXNzYWdlOjwvdGQ+XG4gICAgICAgICAgICA8dGQgc3R5bGU9XCJwYWRkaW5nOiAxMHB4O1wiPiR7bWVzc2FnZS5yZXBsYWNlKC9cXG4vZywgJzxicj4nKX08L3RkPlxuICAgICAgICAgIDwvdHI+XG4gICAgICAgIDwvdGFibGU+XG4gICAgICAgIDxkaXYgc3R5bGU9XCJtYXJnaW4tdG9wOiAzMHB4OyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI+XG4gICAgICAgICAgPHAgc3R5bGU9XCJmb250LXNpemU6IDEycHg7IGNvbG9yOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuNCk7IG1hcmdpbi1ib3R0b206IDE1cHg7XCI+UGxlYXNlIGxvZyBpbiB0byB5b3VyIGRhc2hib2FyZCB0byBtYW5hZ2Ugc2VydmljZXMgYW5kIGlucXVpcmllcy48L3A+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYCxcbiAgfTtcblxuICAvLyAyLiBFbWFpbCB0byBVc2VyIChDb25maXJtYXRpb24pXG4gIGNvbnN0IHVzZXJNYWlsT3B0aW9ucyA9IHtcbiAgICBmcm9tOiBgXCJBVVJFTElBTiBFdmVudHNcIiA8JHtwcm9jZXNzLmVudi5FTUFJTF9VU0VSIHx8ICduby1yZXBseUBhdXJlbGlhbi5jb20nfT5gLFxuICAgIHRvOiBlbWFpbCxcbiAgICBzdWJqZWN0OiBg4pyoIEpvdXJuZXkgSW5pdGlhdGVkIHdpdGggQVVSRUxJQU4gfCBMdXh1cnkgRXZlbnQgTWFuYWdlbWVudGAsXG4gICAgaHRtbDogYFxuICAgICAgPGRpdiBzdHlsZT1cImZvbnQtZmFtaWx5OiAnR2VvcmdpYScsIHNlcmlmOyBiYWNrZ3JvdW5kLWNvbG9yOiAjMGMwYjA5OyBjb2xvcjogI2VkZTllMDsgcGFkZGluZzogNDBweDsgYm9yZGVyLXJhZGl1czogOHB4OyBib3JkZXI6IDFweCBzb2xpZCByZ2JhKDIxMiwgMTc1LCA1NSwgMC4yKTtcIj5cbiAgICAgICAgPGRpdiBzdHlsZT1cInRleHQtYWxpZ246IGNlbnRlcjsgbWFyZ2luLWJvdHRvbTogMzBweDtcIj5cbiAgICAgICAgICA8aDEgc3R5bGU9XCJjb2xvcjogI2Q0YWYzNzsgZm9udC1zaXplOiAzMnB4OyBsZXR0ZXItc3BhY2luZzogNHB4OyBtYXJnaW46IDA7IGZvbnQtZmFtaWx5OiAnVGltZXMgTmV3IFJvbWFuJywgc2VyaWY7XCI+QVVSRUxJQU48L2gxPlxuICAgICAgICAgIDxwIHN0eWxlPVwiY29sb3I6IHJnYmEoMjM3LCAyMzMsIDIyNCwgMC41KTsgZm9udC1zaXplOiAxMHB4OyBsZXR0ZXItc3BhY2luZzogNnB4OyB0ZXh0LXRyYW5zZm9ybTogdXBwZXJjYXNlOyBtYXJnaW4tdG9wOiA1cHg7XCI+THV4dXJ5IEV2ZW50IE1hbmFnZW1lbnQ8L3A+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICBcbiAgICAgICAgPHAgc3R5bGU9XCJmb250LXNpemU6IDE2cHg7IGxpbmUtaGVpZ2h0OiAxLjg7XCI+RGVhciAke25hbWV9LDwvcD5cbiAgICAgICAgXG4gICAgICAgIDxwIHN0eWxlPVwiZm9udC1zaXplOiAxNnB4OyBsaW5lLWhlaWdodDogMS44O1wiPlRoYW5rIHlvdSBmb3IgaW5pdGlhdGluZyB5b3VyIGpvdXJuZXkgd2l0aCBBVVJFTElBTi4gV2UgaGF2ZSBzdWNjZXNzZnVsbHkgcmVjZWl2ZWQgeW91ciBpbnF1aXJ5IHJlZ2FyZGluZyBjdXJhdGlvbiBmb3IgeW91ciB1cGNvbWluZyA8c3Ryb25nPiR7ZXZlbnRUeXBlfTwvc3Ryb25nPi48L3A+XG4gICAgICAgIFxuICAgICAgICA8cCBzdHlsZT1cImZvbnQtc2l6ZTogMTZweDsgbGluZS1oZWlnaHQ6IDEuODsgZm9udC1zdHlsZTogaXRhbGljOyBjb2xvcjogI2Q0YWYzNzsgcGFkZGluZzogMTVweDsgYm9yZGVyLWxlZnQ6IDJweCBzb2xpZCAjZDRhZjM3OyBiYWNrZ3JvdW5kLWNvbG9yOiByZ2JhKDIxMiwgMTc1LCA1NSwgMC4wNSk7XCI+XG4gICAgICAgICAgXCJXZSBvcmNoZXN0cmF0ZSBldmVyeSBkZXRhaWwgd2l0aCBjaW5lbWF0aWMgcHJlY2lzaW9uIGFuZCBldGhlcmVhbCBlbGVnYW5jZSwgZW5zdXJpbmcgeW91ciB1bmlxdWUgc3RvcnkgaXMgdG9sZCB0aHJvdWdoIHRpbWVsZXNzIGFlc3RoZXRpY3MuXCJcbiAgICAgICAgPC9wPlxuICAgICAgICBcbiAgICAgICAgPHAgc3R5bGU9XCJmb250LXNpemU6IDE2cHg7IGxpbmUtaGVpZ2h0OiAxLjg7XCI+T3VyIGx1eHVyeSBldmVudCBjb25jaWVyZ2UgdGVhbSBpcyBjdXJyZW50bHkgcmV2aWV3aW5nIHlvdXIgdmlzaW9uLiBBIGN1cmF0aW9uIHNwZWNpYWxpc3Qgd2lsbCByZWFjaCBvdXQgdG8geW91IHdpdGhpbiAyNCBob3VycyB0byBzY2hlZHVsZSBhbiBpbml0aWFsIHByaXZhdGUgY29uc3VsdGF0aW9uLjwvcD5cbiAgICAgICAgXG4gICAgICAgIDxwIHN0eWxlPVwiZm9udC1zaXplOiAxNnB4OyBsaW5lLWhlaWdodDogMS44O1wiPkhlcmUgaXMgYSB0cmFuc2NyaXB0IG9mIHlvdXIgc3VibWl0dGVkIGRldGFpbHM6PC9wPlxuICAgICAgICA8YmxvY2txdW90ZSBzdHlsZT1cIm1hcmdpbjogMjBweCAwOyBwYWRkaW5nOiAxNXB4IDIwcHg7IGJhY2tncm91bmQtY29sb3I6IHJnYmEoMjU1LCAyNTUsIDI1NSwgMC4wMik7IGJvcmRlci1yYWRpdXM6IDRweDsgZm9udC1zaXplOiAxNHB4OyBib3JkZXI6IDFweCBzb2xpZCByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMDUpOyBjb2xvcjogI2M1YzJiYjsgZm9udC1zdHlsZTogaXRhbGljO1wiPlxuICAgICAgICAgIFwiJHttZXNzYWdlLnJlcGxhY2UoL1xcbi9nLCAnPGJyPicpfVwiXG4gICAgICAgIDwvYmxvY2txdW90ZT5cbiAgICAgICAgXG4gICAgICAgIDxwIHN0eWxlPVwiZm9udC1zaXplOiAxNnB4OyBsaW5lLWhlaWdodDogMS44OyBtYXJnaW4tdG9wOiA0MHB4O1wiPldhcm1lc3QgcmVnYXJkcyw8L3A+XG4gICAgICAgIDxwIHN0eWxlPVwiZm9udC1zaXplOiAxNnB4OyBsaW5lLWhlaWdodDogMS4yOyBmb250LXdlaWdodDogYm9sZDsgY29sb3I6ICNkNGFmMzc7XCI+VGhlIEF1cmVsaWFuIENvbmNpZXJnZTwvcD5cbiAgICAgICAgPHAgc3R5bGU9XCJmb250LXNpemU6IDEwcHg7IGNvbG9yOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMyk7IG1hcmdpbi10b3A6IDQwcHg7IGJvcmRlci10b3A6IDFweCBzb2xpZCByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMSk7IHBhZGRpbmctdG9wOiAyMHB4OyB0ZXh0LWFsaWduOiBjZW50ZXI7IGxldHRlci1zcGFjaW5nOiAycHg7IHRleHQtdHJhbnNmb3JtOiB1cHBlcmNhc2U7XCI+XG4gICAgICAgICAgwqkgMjAyNiBBdXJlbGlhbiBFdmVudHMuIEFsbCByaWdodHMgcmVzZXJ2ZWQuIENvbmZpZGVudGlhbCBhbmQgRWxpdGUgRXZlbnQgRGVzaWduLlxuICAgICAgICA8L3A+XG4gICAgICA8L2Rpdj5cbiAgICBgLFxuICB9O1xuXG4gIHRyeSB7XG4gICAgLy8gSWYgU01UUCBjcmVkZW50aWFscyBhcmVuJ3Qgc2V0IGluIC5lbnYubG9jYWwsIHNraXAgc2VuZGluZyBhbmQganVzdCBsb2cgdG8gc2VydmVyXG4gICAgaWYgKCFwcm9jZXNzLmVudi5FTUFJTF9VU0VSIHx8ICFwcm9jZXNzLmVudi5FTUFJTF9QQVNTKSB7XG4gICAgICBjb25zb2xlLmxvZygnLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLScpO1xuICAgICAgY29uc29sZS5sb2coJ0VNQUlMIFNJTVVMQVRJT04gVFJJR0dFUkVEIChTTVRQIGNyZWRlbnRpYWxzIG5vdCBzZXQpJyk7XG4gICAgICBjb25zb2xlLmxvZyhgVG86ICR7ZW1haWx9YCk7XG4gICAgICBjb25zb2xlLmxvZyhgSW5xdWlyeSBTdWJqZWN0OiAke2V2ZW50VHlwZX0gQ3VyYXRpb25gKTtcbiAgICAgIGNvbnNvbGUubG9nKCctLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tJyk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gICAgXG4gICAgYXdhaXQgdHJhbnNwb3J0ZXIuc2VuZE1haWwoYWRtaW5NYWlsT3B0aW9ucyk7XG4gICAgYXdhaXQgdHJhbnNwb3J0ZXIuc2VuZE1haWwodXNlck1haWxPcHRpb25zKTtcbiAgICBjb25zb2xlLmxvZyhgSW5xdWlyeSBjb25maXJtYXRpb24gZW1haWwgc2VudCBzdWNjZXNzZnVsbHkgdG8gJHtlbWFpbH0uYCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgY29uc29sZS5lcnJvcignRW1haWwgRGlzcGF0Y2ggV2FybmluZzonLCBlcnJvcik7XG4gICAgLy8gRG9uJ3QgZmFpbCB0aGUgcmVxdWVzdCBpZiBqdXN0IHRoZSBlbWFpbCBmYWlscywgZGF0YWJhc2Ugc2F2aW5nIGlzIHByaW9yaXR5XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG59XG4iXSwibmFtZXMiOlsibm9kZW1haWxlciIsInRyYW5zcG9ydGVyIiwiY3JlYXRlVHJhbnNwb3J0IiwiaG9zdCIsInByb2Nlc3MiLCJlbnYiLCJFTUFJTF9IT1NUIiwicG9ydCIsInBhcnNlSW50IiwiRU1BSUxfUE9SVCIsInNlY3VyZSIsImF1dGgiLCJ1c2VyIiwiRU1BSUxfVVNFUiIsInBhc3MiLCJFTUFJTF9QQVNTIiwic2VuZElucXVpcnlFbWFpbHMiLCJuYW1lIiwiZW1haWwiLCJwaG9uZSIsImV2ZW50VHlwZSIsIm1lc3NhZ2UiLCJhZG1pbkVtYWlsIiwiQURNSU5fRU1BSUwiLCJhZG1pbk1haWxPcHRpb25zIiwiZnJvbSIsInRvIiwic3ViamVjdCIsImh0bWwiLCJyZXBsYWNlIiwidXNlck1haWxPcHRpb25zIiwiY29uc29sZSIsImxvZyIsInNlbmRNYWlsIiwiZXJyb3IiXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///(rsc)/./utils/email.js\n");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, ["vendor-chunks/next","vendor-chunks/nodemailer"], () => (__webpack_exec__("(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Finquiry%2Froute&page=%2Fapi%2Finquiry%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Finquiry%2Froute.js&appDir=C%3A%5CUsers%5Crites%5CDownloads%5Cwedding%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5Crites%5CDownloads%5Cwedding&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!")));
module.exports = __webpack_exports__;

})();