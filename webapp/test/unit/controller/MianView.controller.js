/*global QUnit*/

sap.ui.define([
	"tecp/instructivosv3/controller/MianView.controller"
], function (Controller) {
	"use strict";

	QUnit.module("MianView Controller");

	QUnit.test("I should test the MianView controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
