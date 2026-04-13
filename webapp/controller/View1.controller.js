sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/m/MessageToast",
    "sap/m/Dialog",
    "sap/m/Label",
    "sap/m/Input",
    "sap/m/Button"
], function (Controller, Filter, FilterOperator, MessageToast, Dialog, Label, Input, Button) {
    "use strict";

    return Controller.extend("project4.controller.View1", {

        onSearch: function (oEvent) {
            // Use getParameter("newValue") for SearchField 'liveChange' or 'search'
            var sQuery = oEvent.getParameter("query") || oEvent.getParameter("newValue");
            var aFilter = [];
            
            if (sQuery && sQuery.length > 0) {
                // Case-insensitive search on "name"
                aFilter.push(new Filter("name", FilterOperator.Contains, sQuery));
            }
            
            var oTable = this.byId("idEmployeeTable");
            var oBinding = oTable.getBinding("items");
            
            if (oBinding) {
                oBinding.filter(aFilter);
            }
        },

        onAddEmployee: function () {
            // Using View-dependent IDs for better scoping
            if (!this.pDialog) {
                this.pDialog = new Dialog({
                    title: "Add New Employee",
                    content: [
                        new Label({ text: "Name", labelFor: "newName" }),
                        new Input(this.getView().createId("newName"), { placeholder: "e.g. Rama Rao" }),
                        
                        new Label({ text: "Role", labelFor: "newRole" }),
                        new Input(this.getView().createId("newRole"), { placeholder: "e.g. Developer" }),
                        
                        new Label({ text: "Salary", labelFor: "newSalary" }),
                        new Input(this.getView().createId("newSalary"), { type: "Number", placeholder: "0.00" })
                    ],
                    beginButton: new Button({
                        text: "Save",
                        type: "Emphasized",
                        press: function () {
                            this._saveNewEmployee();
                            this.pDialog.close();
                        }.bind(this)
                    }),
                    endButton: new Button({
                        text: "Cancel",
                        press: function () { 
                            this.pDialog.close(); 
                        }.bind(this)
                    })
                });
                
                // Adds the dialog to the lifecycle of the view
                this.getView().addDependent(this.pDialog);
            }
            this.pDialog.open();
        },

        _saveNewEmployee: function () {
            var oModel = this.getView().getModel();
            var aEmployees = oModel.getProperty("/Employees") || [];
            
            // Accessing inputs via this.byId() because we used createId() above
            var sName = this.byId("newName").getValue();
            var sRole = this.byId("newRole").getValue();
            var sSalary = this.byId("newSalary").getValue();

            if (!sName) {
                MessageToast.show("Name is required!");
                return;
            }

            var oNewEmp = {
                name: sName,
                role: sRole,
                salary: parseInt(sSalary) || 0,
                empId: "E0" + (aEmployees.length + 1),
                status: "Active",
                address: "Not Provided",
                study: "Not Provided",
                marriage: "Not Provided"
            };

            // Create a copy of the array to trigger model update properly
            var aNewData = aEmployees.concat([oNewEmp]);
            oModel.setProperty("/Employees", aNewData);
            
            // Clear inputs for next time
            this.byId("newName").setValue("");
            this.byId("newRole").setValue("");
            this.byId("newSalary").setValue("");

            MessageToast.show("Employee Added!");
        },

        onRowPress: function (oEvent) {
            var oItem = oEvent.getSource();
            var oRouter = this.getOwnerComponent().getRouter();
            
            // Get the data path (e.g., "Employees/0")
            var sPath = oItem.getBindingContext().getPath(); 
            
            // substring(1) removes the leading "/"
            // replaceAll("/", "-") is safer for routing parameters
            var sCleanPath = sPath.substring(1).replaceAll("/", "-");

            oRouter.navTo("RouteDetail", {
                empPath: sCleanPath
            });
        }
    });
});