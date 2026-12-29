sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "../model/formatter"
], function (Controller, formatter) {
    "use strict";

    return Controller.extend("tecp.instructivosv3.controller.Subgrupos", {

        formatter: formatter,
        
        onInit: function () {
            this.getOwnerComponent().getRouter()
                .getRoute("Subgrupos")
                .attachPatternMatched(this._onRouteMatched, this);
        },

        getGroup: function (oContext) {
            var sKey = oContext.getProperty("Archivo");
            var oReturn = {};      
            var sExtension = sKey.split(".").pop().toUpperCase().trim();

            switch (sExtension) {
                case "MOV" : 
                case "MP4":
                    oReturn = { key: "VIDEO", text: "Videos" };
                    break;    
                default:
                    oReturn = { key: "INSTRUC", text: "Instructivos" };
            }

            return oReturn;
            
        },

        getGroupHeader: function (oGroup) {
            return new sap.m.GroupHeaderListItem({
                title: oGroup.text || oGroup.key,
                upperCase: false
            });
        },

        onModificarArchivo: async function (oEvent) {
            // 1) Contexto de la fila
            var oContext = oEvent.getSource().getBindingContext();
            if (!oContext) {
                sap.m.MessageToast.show("No se pudo obtener el registro");
                return;
            }

            // 2) Cargar el fragment una sola vez (singleton)
            if (!this._oEditDialog) {
                try {
                    this._oEditDialog = await this.loadFragment({
                        name: "tecp.instructivosv3.view.fragments.EditarArchivo"
                    });

                    // Guardar path original para rollback
                    this._oEditDialog.attachAfterClose(function () {
                        this._sOriginalPath = null;
                    }.bind(this));
                } catch (oError) {
                    sap.m.MessageBox.error("No se pudo cargar el diálogo: " + oError.message);
                    return;
                }
            }

            // 3) Guardar path y bindear contexto
            this._sOriginalPath = oContext.getPath();
            this._oEditDialog.bindElement(this._sOriginalPath);

            var oResourceBundle = this.getOwnerComponent().getModel("i18n").getResourceBundle();

            if ( oContext.getProperty("Borrado") === 'X' ) {
                this.byId("id-satatus-visibilidad").setText(oResourceBundle.getText("noVisible"));
                this.byId("id-satatus-visibilidad").setState("Error");

            } else {
                this.byId("id-satatus-visibilidad").setText(oResourceBundle.getText("visible"));
                this.byId("id-satatus-visibilidad").setState("Success");

            }

            // 4) Abrir
            this._oEditDialog.open();

        },


        // cambia entre Visible a No visible
        onBorradoChange: function (oEvent) {
            var oObjectStatus = oEvent.getSource();
            var oResourceBundle = this.getOwnerComponent().getModel("i18n").getResourceBundle();
            if (oObjectStatus.getState() === 'Success') {
                oObjectStatus.setState("Error");
                oObjectStatus.setText(oResourceBundle.getText("noVisible"));
            } else {
                oObjectStatus.setState("Success");
                oObjectStatus.setText(oResourceBundle.getText("visible"));
            }
            
        },

        


        // save ne editar archivo
        onSaveArchivo: function (oEvent) {
            var oDialog = this.byId("editArchivoDialog"); 
            var oContext = oDialog.getBindingContext();
            var oNewData = {};
            var sState = "";
            
            if (oContext) {
                var oData = oContext.getObject();
                oNewData.Idgrupo = oData.Idgrupo;
                oNewData.Idsubgrupo = oData.Idsubgrupo;
                oNewData.Archivo = oData.Archivo;
                
                oNewData.Nombre = this.byId("id-input-nombre").getValue();
                oNewData.Descripcion = this.byId("id-textarea-descripcion").getValue();
                sState = this.byId("id-satatus-visibilidad").getState(); 
                oNewData.Borrado = (sState === "Success" ? '' : 'X');
                
                console.log(oNewData);

            }

            
            
        },

        // close editar archivo
        onCancelArchivo: function () {
            this.byId("editArchivoDialog").close();
        },



        //-----------------------------------------
        //
        //-----------------------------------------

        _onRouteMatched: function (oEvent) {
            var sIdgrupo = oEvent.getParameter("arguments").idgrupo;

            this.getView().bindElement({
                path: "/Grupo('" + sIdgrupo + "')",
                parameters: {
                    expand: "to_Subgrupos"
                },
                events: {
                    dataRequested: function () {
                        this.getView().setBusy(true);
                    }.bind(this),
                    dataReceived: function () {
                        this.getView().setBusy(false);
                    }.bind(this)
                }
            });
        },

        onNavBack: function () {
            this.getOwnerComponent().getRouter().navTo("Grupos");
        }

    });
});