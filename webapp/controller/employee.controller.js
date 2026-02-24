sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/core/Fragment",
    "sap/m/Dialog",
    "sap/m/List",
    "sap/m/StandardListItem",
    "sap/m/Button"
], (Controller,MessageToast,Fragment,Dialog,List,StandardListItem,Button) => {
    "use strict";

    return Controller.extend("project4.emp.project4.controller.employee", {
        onInit() {
            this._oRoute=this.getOwnerComponent().getRouter();
			this._oRoute.getRoute("employee").attachMatched(this.hero,this);

            // var oModel= new sap.ui.model.json.JSONModel();
            // oModel.setData({
            //     paidLeave: "",
            //     sickLeave: "",
            //     casualLeave: ""
            // });
            // this.getView().setModel(oModel,"balance");
            
           
        },
        hero:function(oEvent){
            var sIndex=oEvent.getParameter("arguments").giri;
            var sPath='/employees/'+sIndex;
            this.getView().bindElement(sPath);
         },

        
    //     _oDialog:null,
    //     onApplyLeave:function(){
    //             var oView = this.getView();
    // // Load fragment only once (performance)
    //             if (!this._oDialog) {
    //                 this._oDialog = sap.ui.xmlfragment(oView.getId(),"project4.emp.project4.fragments.applyleave", this );
    //                  oView.addDependent(this._oDialog);
    //             }
    //             console.log(this._oDialog instanceof sap.m.Dialog);
    //             this._oDialog.open();
    //     },
            onApplyLeave:function(){
                if(this.getView().byId("applyForm").getVisible()){
                    this.getView().byId("applyForm").setVisible(false);
                }else{
                    this.getView().byId("applyForm").setVisible(true);
                }
            },

            onDateChange: function () {
                var oFromDate = this.byId("fromDate").getDateValue();
                var oToDate = this.byId("toDate").getDateValue();
                    if (oFromDate && oToDate) {
                        if (oToDate < oFromDate) {
                            MessageToast.show("To Date cannot be before From Date");
                            this.byId("totalDays").setText("0 Days");
                            return;
                        }

                    var diffTime = oToDate.getTime() - oFromDate.getTime();
                    var days = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
                    this.byId("totalDays").setText(days + " Days");
                    }   
            },
            ApplyLeave:function(){
                var oFromDate = this.byId("fromDate").getDateValue();
                var oToDate = this.byId("toDate").getDateValue();
                if (!oFromDate || !oToDate) {
                        MessageToast.show("Please select both dates");
                return;
                }

                var name = this.getView().byId("header").getTitle();
                var empId = this.getView().byId("header").getNumber();
                var leaveType=this.getView().byId("leaveType").getSelectedItem().getProperty("text");
                var fYear = this.getView().byId("fromDate").getDateValue().getFullYear();
                var fMonth=String(this.getView().byId("fromDate").getDateValue().getMonth() + 1).padStart(2, "0");
                var fDay=String(this.getView().byId("fromDate").getDateValue().getDate() + 1).padStart(2, "0");
                var lYear = this.getView().byId("toDate").getDateValue().getFullYear();
                var lMonth=String(this.getView().byId("toDate").getDateValue().getMonth() + 1).padStart(2, "0");
                var lDay=String(this.getView().byId("toDate").getDateValue().getDate() + 1).padStart(2, "0");
                var fromDate = fYear + "-" + fMonth + "-" + fDay;
                var toDate = lYear + "-" + lMonth + "-" + lDay;
                var reason = this.getView().byId("Reason").getValue();
                var days=this.getView().byId("totalDays").getText();
               
                //var oEmployee = [];
                var oEmployee=this.getView().getModel().getProperty("/leaveRequests");
                var reqId = ((oEmployee[oEmployee.length-1].requestId).slice(0,3))+(parseInt((oEmployee[oEmployee.length-1].requestId).slice(-3))+1);
                var Requests ={
                    "requestId": reqId,
                    "empId": empId,
                    "employeeName": name,
                    "leaveType": leaveType,
                    "fromDate": fromDate,
                    "toDate": toDate,
                    "days": days ,
                    "reason": reason,
                    "status": "pending",
                    "comments": ""
                };
                oEmployee.push(Requests);
                this.getView().getModel().setProperty("/leaveRequests",oEmployee);
                var recentStatus=this.getView().getModel("leaveStatus").getProperty("/leaveRequests")
                recentStatus.push(Requests);
                this.getView().getModel("leaveStatus").setProperty("/leaveRequests",recentStatus);
                this.getView().getModel("leaveStatus").refresh(true);
                
                
                var balance = this.getView().getModel("leaveBalance").getData();
                if(leaveType === "Casual Leave"){balance.casualLeave = balance.casualLeave-(parseInt(days.slice(0,2)));}
                if(leaveType === "Paid Leave"){balance.paidLeave = balance.paidLeave-(parseInt(days.slice(0,2)));}
                if(leaveType === "Sick Leave"){balance.sickLeave = balance.sickLeave-(parseInt(days.slice(0,2)));}
                this.getView().getModel("leaveBalance").setData(balance);
                this.getView().getModel("leaveBalance").refresh(true);
                MessageToast.show("Leave Applied...");
                
            },



        	onViewHistory: function () {
			if (!this.oDefaultDialog) {
				this.oDefaultDialog = new Dialog({
					title: "Leave History",
					content: new List({
						items: {
							path: "leaveHistory>/leaveRequests",
							template: new StandardListItem({
								title: "{leaveHistory>fromDate} TO {leaveHistory>toDate}",
								description: "{leaveHistory>status}"
							})
						}
					}),
					endButton: new Button({
						text: "Close",
						press: function () {
							this.oDefaultDialog.close();
						}.bind(this)
					})
				});

				// to get access to the controller's model
				this.getView().addDependent(this.oDefaultDialog);
			}

			this.oDefaultDialog.open();
		},


    });
});



						