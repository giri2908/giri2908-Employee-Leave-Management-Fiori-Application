sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], (Controller,MessageToast) => {
    "use strict";

    return Controller.extend("project4.emp.project4.controller.login", {
        onInit() {
            this._oRouter = this.getOwnerComponent().getRouter();
            var oModel= new sap.ui.model.json.JSONModel();
            oModel.setData({
                email: "",
                password: ""
            });
            this.getView().setModel(oModel,"login");
            
        },
        onLogin:function(){
            var d = new Date();
            var year = String(d.getFullYear());  // "2025"
            var month = String(d.getMonth() + 1).padStart(2, "0"); // "12"
            var day = String(d.getDate()).padStart(2, "0"); // "04"
            var formattedDate = year + "-" + month + "-" + day;
            var email=this.getView().getModel("login").getProperty("/email");
            var password=this.getView().getModel("login").getProperty("/password");
            var loggedUser = null;
            var leaveBalance = null;
            var leaveRequests = null;
            var leaveRequest = [];
            var leaveHistory = [];
            var employees= this.getView().getModel().getProperty("/employees");
            for (let i = 0; i < employees.length; i++) {
                
               if (email == employees[i].email && password === employees[i].password) {
                    loggedUser=employees[i];
                    if (loggedUser.role === "Employee") {

                        leaveBalance = this.getView().getModel().getProperty("/leaveBalance");
                        leaveRequests = this.getView().getModel().getProperty("/leaveRequests");
                        for (let i =0; i < leaveBalance.length; i++) {
                        if(loggedUser.empId === leaveBalance[i].empId){
                        
                            var oLeave= this.getView().getModel("leaveBalance");
                            oLeave.setData({
                                empId: leaveBalance[i].empId,
                                casualLeave: leaveBalance[i].CasualLeave,
                                sickLeave: leaveBalance[i].SickLeave,
                                paidLeave: leaveBalance[i].PaidLeave

                            });
                            
                        }
                        }
                        for(let i = 0; i < leaveRequests.length; i++){
                            var lDate= (leaveRequests[i].fromDate).split("-");
                            if(loggedUser.empId === leaveRequests[i].empId){
                               if(lDate[0] > year)
                                {
                                    leaveRequest.push(leaveRequests[i]);
                                }else if (lDate[0] === year) {
                                    if(lDate[1] > month)
                                    {
                                        leaveRequest.push(leaveRequests[i]);
                                    }else if(lDate[1] === month){
                                        if(lDate[2] > day)
                                            {
                                                leaveRequest.push(leaveRequests[i]);
                                            }else if(lDate[2] === day){
                                                leaveRequest.push(leaveRequests[i]);
                                            }else {
                                                leaveHistory.push(leaveRequests[i]);
                                            }
                                            
                                    }else{
                                        leaveHistory.push(leaveRequests[i]);
                                    }
                                }else{
                                        leaveHistory.push(leaveRequests[i]);
                                    }
                                
                                
                                // this.getView().getModel("leaveHistory").setProperty("/leaveRequests",leaveHistory[i]);
                                //console.log(this.getView().getModel("leaveHistory").getData());
                            
                            }
                        }
                        console.log(leaveRequests);
                        this.getView().getModel("leaveStatus").setProperty("/leaveRequests",leaveRequest);
                        this.getView().getModel("leaveHistory").setProperty("/leaveRequests",leaveHistory);
                        
                        var sIndex = loggedUser.index
                        this._oRouter.navTo("employee",{
                            giri:sIndex
                        });
                        
                        
                    }
                    else{
                        this._oRouter.navTo("Admin"); 
                    }
                    
                    return;
               }   
            }
            
            
            if(!loggedUser){
                     MessageToast.show("! Invalid Username or Password");
               }
            
        }
    });
});