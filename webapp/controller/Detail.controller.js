sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/routing/History"
], function (Controller, History) {
    "use strict";

    return Controller.extend("project4.controller.Detail", {
        onInit: function () {
            var oRouter = this.getOwnerComponent().getRouter();
            // This listens for when you navigate to this page
            oRouter.getRoute("RouteDetail").attachPatternMatched(this._onObjectMatched, this);
        },

        _onObjectMatched: function (oEvent) {
            // Get the argument 'empPath' we passed from View1 (e.g., "Employees-0")
            var sPath = oEvent.getParameter("arguments").empPath;
            
            // Convert "Employees-0" back to "/Employees/0"
            var sRealContextPath = "/" + sPath.replace("-", "/");

            // BIND the view to this specific employee
            this.getView().bindElement({
                path: sRealContextPath
            });
        },

        onNavBack: function () {
            var oHistory = History.getInstance();
            var sPreviousHash = oHistory.getPreviousHash();

            if (sPreviousHash !== undefined) {
                window.history.go(-1);
            } else {
                this.getOwnerComponent().getRouter().navTo("RouteView1", {}, true);
            }
        }
    });
});