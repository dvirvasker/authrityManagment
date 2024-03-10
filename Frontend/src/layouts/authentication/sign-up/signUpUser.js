/* eslint-disable eqeqeq */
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
import { Link, Navigate, Outlet, useNavigate } from "react-router-dom";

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
function SignUpUser() {
  const navigate = useNavigate();
  const validFirstCharacters = ["s", "m", "c", "o"];

  const [signUpData, setSignUpData] = useState({
    firstName: "",
    lastName: "",
    personalnumber: "",

    admin: "",
    frame: null,
    pikod: null,

    password: "",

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

  const [frames, setFrames] = useState([]);
  useEffect(() => {
    axios
      .get(`http://localhost:5000/authrityManagmentAPI/Frame/find`)
      .then((response) => {
        setFrames(response.data);
        // console.log(response.data)
      })
      .catch((error) => {
        console.log(error);
        console.log(error.code);
      });
  }, []);

  const [pikods, setPikods] = useState([]);
  useEffect(() => {
    axios
      .get(`http://localhost:5000/authrityManagmentAPI/get_banks`)
      .then((response) => {
        setPikods(
          Object.entries(response.data.data.Unit_bank.pikods).map(([key, value]) => ({
            ...value,
            id: key,
          }))
        );
      })
      .catch((error) => {
        console.log(error);
        console.log(error.code);
      });
  }, []);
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
      errortype: "",
      loading: false,
      error: false,
      successmsg: false,
      NavigateToReferrer: false,
    });
  };

  // eslint-disable-next-line react/no-unstable-nested-components
  function NavigateUser() {
    if (signUpData.NavigateToReferrer) {
      navigate("/RequestTable");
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
          נרשמת בהצלחה למערכת
        </MDTypography>
        <MDButton onClick={handleCloseSuccsecModal} variant="gradient" color="light">
          {signUpData.admin === "1" ? "סגירה" : "מעבר לאתר"}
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
          {signUpData.errortype == "300"
            ? "משתמש עם המספר אישי כבר קיים, נסה להתחבר במקום"
            : "שגיאה בהרשמה"}
        </MDTypography>

        <DialogContent>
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

    // if (signUpData.personalnumber === "" || signUpData.personalnumber.length <= 8) {
    //   flag = false;
    //   ErrorReason.push("s1234567 - אנא הזן מספר אישי תקין כדוגמה");
    //   // toast.error(ErrorReason);
    // }
    if (signUpData.password === "") {
      flag = false;
      ErrorReason.push("אנא הכנס סיסמא");
      // toast.error(ErrorReason);
    }
    // if (signUpData.personalnumber.length >= 8) {
    //   flag = false;
    //   ErrorReason.push("אנא וודא כי המספר האישי תקין");
    //   // toast.error(ErrorReason);
    // }
    if (signUpData.firstName === "") {
      flag = false;
      ErrorReason.push("אנא הכנס שם פרטי");
      // toast.error(ErrorReason);
    }
    if (signUpData.lastName === "") {
      flag = false;
      ErrorReason.push("אנא הכנס שם משפחה");
      // toast.error(ErrorReason);
    }
    if (signUpData.admin === "") {
      flag = false;
      ErrorReason.push("אנא בחר סוג משתמש ");
      // toast.error(ErrorReason);
    }

    if (signUpData.admin === "1" && signUpData.frame == null) {
      flag = false;
      ErrorReason.push("אנא בחר סוג משתמש ");
      // toast.error(ErrorReason);
    }
    if (signUpData.admin === "5" && signUpData.pikod == null) {
      flag = false;
      ErrorReason.push("אנא בחר אזור פיקוד ");
      // toast.error(ErrorReason);
    }
    const c = signUpData.personalnumber.charAt(0);
    const theNumbers = signUpData.personalnumber.substring(1);
    if (
      signUpData.personalnumber === "" ||
      signUpData.personalnumber.length < 8 ||
      !(
        c.toLowerCase() === "s" ||
        c.toLowerCase() === "c" ||
        c.toLowerCase() === "o" ||
        c.toLowerCase() === "m"
      )
    ) {
      flag = false;
      ErrorReason.push("s1234567 - אנא הזן מספר אישי תקין כדוגמה");
      // toast.error(ErrorReason);
    }
    if (!/^\d+$/.test(theNumbers)) {
      flag = false;
      ErrorReason.push("שבע הספרות המ.א לאחר האות צריכים להיות מספרים");
    }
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
    setSignUpData({ ...signUpData, loading: true, successmsg: false, error: false });
    const newUser = {
      firstName: signUpData.firstName,
      lastName: signUpData.lastName,
      personalnumber: signUpData.personalnumber,
      admin: signUpData.admin,
      approved: signUpData.admin == "4",
      password: signUpData.password,
      frame: signUpData.admin == "1" ? signUpData.frame : null,
      pikod: signUpData.admin == "5" ? signUpData.pikod : null,
    };
    await axios
      .post(`http://localhost:5000/authrityManagmentAPI/signup`, newUser)
      .then((res) => {
        // console.log(`gotten new user from sign up`);
        // console.log(`${res.data}`);
        // console.log({ personalnumber: res.data.user.personalnumber });
        // console.log(res.data.user.personalnumber);
        if (signUpData.admin === "4") {
          authenticate(res.data);
        }
        setSignUpData({ ...signUpData, loading: false, error: false, successmsg: true });
        const count = parseInt(localStorage.getItem("RefreshCount"), 10) + 1;
        updateRefreshCount(count);
      })
      .catch((error) => {
        console.log(error.message);
        if (error.message == "Request failed with status code 300") {
          setSignUpData({
            ...signUpData,
            errortype: "300",
            loading: false,
            error: true,
            successmsg: false,
          });
        } else {
          setSignUpData({ ...signUpData, loading: false, error: true, successmsg: false });
        }
      });
  };

  const onSubmit = (event) => {
    event.preventDefault();
    if (CheckSignUpForm(event)) {
      SendFormData(event);
    }
  };

  //* ------------------Send data to server - end--------------------------
  const singUpUser = () => (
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
          {`הרשמה למערכת לקידום מקצועי`}
        </MDTypography>
        {/* <MDTypography display="block" variant="button" color="white" my={1}>
          הגיע הזמן להירשם אלינו 😉
        </MDTypography> */}
      </MDBox>
      <MDBox pt={4} pb={3} px={3}>
        <MDBox component="form" role="form" onSubmit={onSubmit}>
          <MDBox mb={2}>
            <MDInput
              required
              type="text"
              name="personalnumber"
              onChange={handleChange}
              variant="standard"
              label="מספר אישי"
              value={signUpData.personalnumber}
              fullWidth
              inputProps={{ maxLength: 8 }}
              error={
                signUpData.personalnumber.length > 0 &&
                !validFirstCharacters.includes(signUpData.personalnumber.charAt(0).toLowerCase())
              }
              helperText={
                signUpData.personalnumber.length > 0 &&
                !validFirstCharacters.includes(signUpData.personalnumber.charAt(0).toLowerCase())
                  ? "smco נא להזין מספר אישי עם קידומת"
                  : ""
              }
            />
          </MDBox>
          <MDBox mb={2}>
            <MDInput
              required
              type="text"
              name="firstName"
              label="שם פרטי"
              variant="standard"
              value={signUpData.firstName}
              onChange={handleChange}
              fullWidth
            />
          </MDBox>
          <MDBox mb={2}>
            <MDInput
              required
              type="text"
              name="lastName"
              label="שם משפחה"
              variant="standard"
              value={signUpData.lastName}
              onChange={handleChange}
              fullWidth
            />
          </MDBox>
          <MDBox mb={2}>
            <MDInput
              required
              type="text"
              name="password"
              onChange={handleChange}
              variant="standard"
              label="סיסמא"
              value={signUpData.password}
              fullWidth
            />
          </MDBox>
          <FormControl required>
            <InputLabel id="demo-simple-select-autowidth-label">בחר הרשאה</InputLabel>
            <Select
              required
              labelId="demo-simple-select-autowidth-label"
              name="admin"
              id="demo-simple-select-autowidth"
              value={signUpData.admin}
              onChange={handleChange}
              autoWidth
              label="בחר הרשאה"
              sx={{ height: 50, minWidth: 150 }}
            >
              <MenuItem value="0">קה"ד</MenuItem>
              <MenuItem value="1">מפקד מסגרת</MenuItem>
              <MenuItem value="2">מנחה הכשרות חילי</MenuItem>
              <MenuItem value="3">רמ"ד פיתוח המקצועיות</MenuItem>
              <MenuItem value="4">נציג יחידה</MenuItem>
              <MenuItem value="5">משתמש פיקוד</MenuItem>
              <MenuItem value="6">מנהל מערכת</MenuItem>
            </Select>
          </FormControl>
          {signUpData.admin == "5" && (
            <>
              <MDBox my={2}>
                <FormControl required>
                  <InputLabel id="pikod">בחר פיקוד</InputLabel>
                  <Select
                    required
                    labelId="pikod"
                    name="pikod"
                    id="pikod"
                    value={signUpData.pikod}
                    onChange={handleChange}
                    autoWidth
                    label="בחר פיקוד"
                    sx={{ height: 50, minWidth: 150 }}
                  >
                    {pikods.map((pikod) => (
                      <MenuItem value={pikod.id}>{pikod.name}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </MDBox>
            </>
          )}
          {signUpData.admin == "1" && (
            <MDBox my={2}>
              <FormControl required>
                <InputLabel id="frame">בחר מסגרת</InputLabel>
                <Select
                  required
                  labelId="frame"
                  name="frame"
                  id="frame"
                  value={signUpData.frame}
                  onChange={handleChange}
                  autoWidth
                  label="בחר מסגרת"
                  sx={{ height: 50, minWidth: 150 }}
                >
                  {frames.map((frame) => (
                    <MenuItem value={frame._id}>{frame.name}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </MDBox>
          )}

          <MDBox mt={4} mb={1}>
            <MDButton variant="gradient" color="mekatnar" type="submit" fullWidth>
              הירשם
            </MDButton>
          </MDBox>
          <MDBox mt={3} mb={1} textAlign="center">
            <MDTypography variant="button" color="text">
              <MDTypography
                component={Link}
                to="/authentication/sign-in"
                variant="button"
                color="mekatnar"
                fontWeight="medium"
                textGradient
              >
                להתחברות לחץ כאן
              </MDTypography>
            </MDTypography>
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

      {singUpUser()}
      <Outlet />
    </CoverLayout>
  );
}
export default SignUpUser;
