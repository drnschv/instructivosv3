/* global QUnit */
QUnit.config.autostart = false;

sap.ui.getCore().attachInit(function () {
	"use strict";

	sap.ui.require([
		"tecp/instructivosv3/test/unit/AllTests"
	], function () {
		QUnit.start();
	});
});
