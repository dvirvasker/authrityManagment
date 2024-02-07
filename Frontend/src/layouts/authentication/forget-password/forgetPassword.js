/* eslint-disable no-underscore-dangle */
/* eslint-disable react/no-unescaped-entities */
/* eslint-disable no-else-return */
/* eslint-disable no-nested-ternary */
/* eslint-disable react/jsx-no-bind */
/* eslint-disable import/no-unresolved */
/* eslint-disable import/no-duplicates */
/* eslint-disable no-unused-vars */
/* eslint-disable react/jsx-curly-brace-presence */
/**
=========================================================
* Material Dashboard 2 React - v2.1.0
=========================================================

* Product Page: https://www.creative-tim.com/product/material-dashboard-react
* Copyright 2022 Creative Tim (https://www.creative-tim.com)

Coded by www.creative-tim.com

 =========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
*/

// react-router-dom components
import { Link, Navigate, Outlet } from "react-router-dom";

// @mui material components
import Card from "@mui/material/Card";
// import Checkbox from "@mui/material/Checkbox";

// Material Dashboard 2 React components
import MDBox from "components/MDBox";
import MDButton from "components/MDButton";
import MDInput from "components/MDInput";
import MDTypography from "components/MDTypography";

// Authentication layout components
import CoverLayout from "layouts/authentication/components/CoverLayout";

import { FormControl } from "@mui/material";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import { useEffect, useState } from "react";

import { Icons, ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
// Dialog
import { Dialog, DialogContent, DialogContentText, DialogTitle, Modal } from "@mui/material";

import { authenticate, isAuthenticated, signin, signout, updateRefreshCount } from "auth/index";

// Images
import bgImage from "assets/images/paintingdesertBackgroundImage.jpg";
// import bgImage from "assets/images/skydesertBackgroundImage.jpg";
// import bgImage from "assets/images/desertBackgroundImage.jpg";
import axios from "axios";
import { Form, Input } from "reactstrap";

// import bgImage from "assets/images/max-burger-DMRQmC8gRBs-unsplash.jpg";

// ? Hozla user ==> 0
// ? ToraHailit user ==> 3
function ForgetPassword() {
  const [users, setUsers] = useState([]);
  const [signUpData, setSignUpData] = useState({
    email: "",
    errortype: "",
    error: false,
    successmsg: false,
    loading: false,
    NavigateToReferrer: false,
  });

  function handleChange(evt) {
    const { value } = evt.target;
    setSignUpData({ ...signUpData, [evt.target.name]: value });
  }

  //   useEffect(() => {
  //     axios
  //       .get(`http://localhost:5000/TapiTableApi/users/`)
  //       .then((response) => {
  //         setUsers(response.data);
  //       })
  //       .catch((error) => {
  //         console.log(error);
  //         console.log(error.code);
  //       });
  //   }, []);

  //* ------------------Pop up models messages--------------------------

  const handleCloseSuccsecModal = () => {
    setSignUpData({
      ...signUpData,
      loading: false,
      error: false,
      successmsg: false,
      NavigateToReferrer: true,
    });
  };

  const handleCloseLoadingModal = () => {
    setSignUpData({ ...signUpData, loading: false });
  };
  const handleCloseErrorModal = () => {
    setSignUpData({
      ...signUpData,
      loading: false,
      error: false,
      successmsg: false,
      NavigateToReferrer: false,
    });
  };

  // eslint-disable-next-line react/no-unstable-nested-components
  function NavigateUser() {
    if (signUpData.NavigateToReferrer) {
      return <Navigate to="/authentication/sign-in" />;
    }
  }

  const showSuccess = () => (
    <Dialog
      open={signUpData.successmsg}
      onClose={handleCloseSuccsecModal}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
    >
      <MDBox
        variant="gradient"
        bgColor="mekatnar"
        coloredShadow="mekatnar"
        borderRadius="l"
        // mx={2}
        // mt={2}
        p={3}
        // mb={2}
        textAlign="center"
      >
        <MDTypography variant="h1" fontWeight="medium" color="white" mt={1}>
          נשלח מייל לכתובת מייל שהזנת
        </MDTypography>
        <MDButton onClick={handleCloseSuccsecModal} variant="gradient" color="light">
          סגירה
        </MDButton>
      </MDBox>
    </Dialog>
  );
  const showError = () => (
    <Dialog
      open={signUpData.error}
      onClose={handleCloseErrorModal}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
    >
      <MDBox
        variant="gradient"
        bgColor="error"
        coloredShadow="error"
        borderRadius="l"
        // mx={2}
        // mt={2}
        p={3}
        // mb={2}
        textAlign="center"
      >
        <MDTypography variant="h1" fontWeight="medium" color="white" mt={1}>
          שגיאה בשליחת מייל
        </MDTypography>

        <DialogContent>
          <MDTypography variant="h6" fontWeight="medium" color="white" mt={1}>
            וודא שהינך רשום למערכת, במידה וכן נסה שנית מאוחר יותר
          </MDTypography>
          <MDButton onClick={handleCloseErrorModal} variant="gradient" color="light">
            סגירה
          </MDButton>
        </DialogContent>
      </MDBox>
    </Dialog>
  );
  const showLoading = () => (
    <Dialog
      open={signUpData.loading}
      onClose={handleCloseLoadingModal}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
    >
      <MDBox
        variant="gradient"
        bgColor="mekatnar"
        coloredShadow="mekatnar"
        borderRadius="l"
        // mx={2}
        // mt={2}
        p={3}
        px={5}
        // mb={2}
        textAlign="center"
      >
        <MDTypography variant="h1" fontWeight="medium" color="white" mt={1}>
          בטעינה
        </MDTypography>

        <DialogContent>
          <MDTypography variant="h5" fontWeight="medium" color="white" mt={1}>
            ההרשמה תיקח מספר רגעים...
          </MDTypography>
        </DialogContent>
      </MDBox>
    </Dialog>
  );

  //* ------------------Pop up models messages - end--------------------------

  //* ------------------Send data to server--------------------------
  // eslint-disable-next-line consistent-return
  const CheckSignUpForm = (event) => {
    event.preventDefault();
    let flag = true;
    const ErrorReason = [];

    if (signUpData.email === "") {
      flag = false;
      ErrorReason.push("לא הוזן כתובת מייל");
      // toast.error(ErrorReason);
    }
    if (!signUpData.email.endsWith("@army.idf.il") || signUpData.email.length < 13) {
      flag = false;
      ErrorReason.push("כתובת מייל לא תקינה");
      // toast.error(ErrorReason);
    }
    // else {
    //   flag = false;
    //   const newStr = signUpData.email.slice(0, -12);
    //   ErrorReason.push(newStr);
    // }

    if (flag !== true) {
      ErrorReason.forEach((reason) => {
        toast.error(reason);
        // setData({ ...data, loading: false, successmsg: false, error: true });
      });
      return false;
    } else {
      return true;
      // setData({ ...data, loading: false, successmsg: true, error: false });
    }
  };

  const SendFormData = async (event) => {
    event.preventDefault();
    setSignUpData({
      ...signUpData,
      loading: true,
      successmsg: false,
      error: false,
      NavigateToReferrer: false,
    });
    const newUser = {
      email: signUpData.email,
    };
    const newStr = signUpData.email.split("@")[0];
    // let password = users.map((u) => {
    //   if (u.personalnumber === newStr) {
    //     password = u.password;
    //   }
    //   return password;
    // });
    await axios
      .get(`http://localhost:5000/authrityManagmentAPI/getuserbypersonalnumber/${newStr}`)
      .then((res) => {
        console.log(res.data);
        if (res.data !== null) {
          axios
            .post(`http://localhost:5000/authrityManagmentAPI/sendemail/forgetPassword`, {
              mail: [signUpData.email],
              password: res.data.password,
            })
            .catch((error) => {
              console.log(error);
            });
        }
        setSignUpData({
          ...signUpData,
          loading: false,
          error: false,
          successmsg: true,
          NavigateToReferrer: false,
        });
      })
      .catch((error) => {
        console.log(error);
        setSignUpData({
          ...signUpData,
          loading: false,
          error: true,
          successmsg: false,
          NavigateToReferrer: false,
        });
      });
  };

  const onSubmit = (event) => {
    event.preventDefault();
    if (CheckSignUpForm(event)) {
      SendFormData(event);
    }
  };

  //* ------------------Send data to server - end--------------------------
  const forgetpassword = () => (
    <Card>
      <MDBox
        variant="gradient"
        bgColor="mekatnar"
        borderRadius="lg"
        coloredShadow="success"
        mx={2}
        mt={-3}
        p={3}
        mb={1}
        textAlign="center"
      >
        <MDTypography variant="h4" fontWeight="medium" color="white" mt={1}>
          {`קבלת סיסמא`}
        </MDTypography>
      </MDBox>
      <MDBox pt={4} pb={3} px={3}>
        <MDTypography display="block" variant="button" my={1}>
          הזן כתובת מייל שלך לקבלת הסיסמא
        </MDTypography>
        <MDBox component="form" role="form" onSubmit={onSubmit}>
          <MDBox mb={2}>
            <MDInput
              required
              type="text"
              name="email"
              onChange={handleChange}
              variant="standard"
              label="מייל"
              value={signUpData.email}
              fullWidth
            />
          </MDBox>
          <MDBox mt={4} mb={1}>
            <MDButton variant="gradient" color="mekatnar" type="submit" fullWidth>
              שלח מייל
            </MDButton>
          </MDBox>
        </MDBox>
      </MDBox>
    </Card>
  );

  return (
    <CoverLayout image={bgImage}>
      {/* //! fot the pop up warning windoes */}
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
      {showError()}
      {showSuccess()}
      {showLoading()}
      {NavigateUser()}

      {forgetpassword()}
      <Outlet />
    </CoverLayout>
  );
}
export default ForgetPassword;
