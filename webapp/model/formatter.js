sap.ui.define([], function () {
	"use strict";

	return {

		/**
		 * Rounds the number unit value to 2 digits
		 * @public
		 * @param {string} sValue the number string to be rounded
		 * @returns {string} sValue with 2 digits rounded
		 */
		numberUnit : function (sValue) {
			if (!sValue) {
				return "";
			}
			return parseFloat(sValue).toFixed(2);
		},

		countryFlag2: function (sLand1, sGrupo) {
            var sService = this.getView().getModel().sServiceUrl;
            var sEntity = "/GruposSet(Land1='" + sLand1 + "',Grupo='" + sGrupo + "')";
            return sService + sEntity + "/$value";
        },

        grupoFlag: function (sGrupo) {
            var sRootPath = jQuery.sap.getModulePath("tecp.instructivosv3");
            var sPath = "";
            switch (sGrupo) {
                case "G01":
                    sPath = "../img/documentacion.png";
                    break;
                case "G02":
                    sPath = "../img/instructivos.png";
                    break;
                case "G03":
                    sPath = "../img/politicas.png";
                    break;
                default:
                    sPath = "../img/Instructivos.png";
                    break;
            }
            return sPath;
        },

        /**
         * Devuelve el ícono de SAPUI5 según extensión o MIME type
         */
        formatFileIcon: function (sNombreArchivo) {

            var sImage = "";

            // Validación por si viene nulo, vacío o sin extensión
            if (!sNombreArchivo || typeof sNombreArchivo !== "string" || !sNombreArchivo.includes(".")) {
                return "sap-icon://document";
            }

            // Extraemos lo que está después del último punto (ej: "reporte.v2.xlsx" -> "XLSX")
            const sExtension = sNombreArchivo.split(".").pop().toUpperCase().trim();

            switch (sExtension) {
                case "MOV":
                case "MP4":
                case "MPEG":
                    sImage = "../img/video.png";                   
                    break;
                default:
                sImage = "../img/pdf.png";    
                    break;
                    
            }

            return sImage || "../img/pdf.png";
        }





	};

});