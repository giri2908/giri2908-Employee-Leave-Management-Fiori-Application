sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], (Controller,MessageToast) => {
    "use strict";

    return Controller.extend("project4.emp.project4.controller.admin", {
        onInit() {
        },
        onApprove:function(oEvent){
            
            let oContext = oEvent.getSource().getBindingContext();
            oContext.getObject().status = "Approved";
            
            this.getView().getModel().refresh(true);
            MessageToast.show("Leave Approved");
        },
        onReject: function (oEvent) {
            let oContext = oEvent.getSource().getBindingContext();
            oContext.getObject().status = "Rejected";
            this.getView().getModel().refresh(true);
            MessageToast.show("Leave Rejected");
        }
        
    });
});
