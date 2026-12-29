sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "../model/formatter"
],
    /**
     * @param {typeof sap.ui.core.mvc.Controller} Controller
     */
    function (Controller, formatter) {
        "use strict";

        return Controller.extend("tecp.instructivosv3.controller.MianView", {
            
            formatter: formatter,

            //------------
            onInit: function () {

            },

            //--------------
            onGrupoPress: function (oEvent) {
                var oCtx = oEvent.getSource().getBindingContext();
                var sIdgrupo = oCtx.getProperty("Idgrupo");

                this.getOwnerComponent().getRouter().navTo("Subgrupos", {
                    idgrupo: sIdgrupo
                });
            }


        });
    });
