/* eslint-disable no-self-assign */
/* eslint-disable react/jsx-boolean-value */
/* eslint-disable no-underscore-dangle */
/* eslint-disable no-param-reassign */
/* eslint-disable react/jsx-no-useless-fragment */
/* eslint-disable import/no-unresolved */
/* eslint-disable no-lonely-if */
/* eslint-disable camelcase */
/* eslint-disable prettier/prettier */
/* eslint-disable no-console */
/* eslint-disable react/no-array-index-key */
/* eslint-disable react/function-component-definition */
/* eslint-disable react/no-unstable-nested-components */
/* eslint-disable react/no-unescaped-entities */
/* eslint-disable no-use-before-define */
/* eslint-disable react/button-has-type */
/* eslint-disable react/jsx-no-bind */
/* eslint-disable consistent-return */
/* eslint-disable import/newline-after-import */
/* eslint-disable import/no-extraneous-dependencies */
/* eslint-disable no-unused-vars */
// TODO check mult-files
// Material Dashboard 2 React components
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Icon from "@mui/material/Icon";
import NativeSelect from "@mui/material/NativeSelect";
import MDBox from "components/MDBox";
import MDButton from "components/MDButton";
import MDInput from "components/MDInput";
import MDTypography from "components/MDTypography";
import Dropzone from "react-dropzone-uploader";
import Popup from "reactjs-popup";
// import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
// import DialogContent from "@mui/material/DialogContent";
// import DialogTitle from "@mui/material/DialogTitle";
import FormControl from "@mui/material/FormControl";
import Grid from "@mui/material/Grid";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import OutlinedInput from "@mui/material/OutlinedInput";

// Material Dashboard 2 React example components
import Footer from "examples/Footer";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";

import axios from "axios";
import React, { useEffect, useState } from "react";
import { DragDropContext, Draggable, Droppable } from "react-beautiful-dnd";
import { Link, Navigate, Outlet, useNavigate } from "react-router-dom";
// import { Upload } from "antd-upload";
// import { multipleFilesUpload } from "../../data/api";

import TextareaAutosize from "@mui/base/TextareaAutosize";
import { produce } from "immer";
import { generate } from "shortid";

import { useDropzone } from "react-dropzone";
import { Icons, ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  // Button,
  Card,
  CardBody,
  CardHeader,
  Col,
  Container,
  Form,
  FormGroup,
  FormText,
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  Label,
  Row,
} from "reactstrap";

// Material Dashboard 2 React Components
import {
  Autocomplete,
  Dialog,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Modal,
  Select,
  TextField,
} from "@mui/material";
import MDAlert from "components/MDAlert";
import { DropzoneAreaBase } from "material-ui-dropzone";
import { DropzoneArea } from "react-mui-dropzone";

// for file upload from Data
import { singleFileUpload } from "Data/api";

// user and auth import
import { authenticate, isAuthenticated, signin } from "auth/index";
const { user } = isAuthenticated();

// console.log("Hozla Print Request Form");
// console.log(user);

export default function SoldierKevaForm() {
  const navigate = useNavigate();
  // const currentDate = new Date();
  // console.log(currentDate);
  // let dateString = "";
  // let minDateString = "";
  // if (currentDate.getMonth() + 1 >= 10) {
  //   if (currentDate.getDate() >= 10) {
  //     dateString = `${currentDate.getFullYear()}-${
  //       currentDate.getMonth() + 1
  //     }-${currentDate.getDate()}`;
  //   } else {
  //     dateString = `${currentDate.getFullYear()}-${
  //       currentDate.getMonth() + 1
  //     }-0${currentDate.getDate()}`;
  //   }
  // } else {
  //   if (currentDate.getDate() >= 10) {
  //     dateString = `${currentDate.getFullYear()}-0${
  //       currentDate.getMonth() + 1
  //     }-${currentDate.getDate()}`;
  //   } else {
  //     dateString = `${currentDate.getFullYear()}-0${
  //       currentDate.getMonth() + 1
  //     }-0${currentDate.getDate()}`;
  //   }
  // }
  // if (currentDate.getMonth() + 1 >= 10) {
  //   if (currentDate.getDate() + 1 >= 10) {
  //     minDateString = `${currentDate.getFullYear()}-${currentDate.getMonth() + 1}-${
  //       currentDate.getDate() + 1
  //     }`;
  //   } else {
  //     minDateString = `${currentDate.getFullYear()}-${currentDate.getMonth() + 1}-0${
  //       currentDate.getDate() + 1
  //     }`;
  //   }
  // } else {
  //   if (currentDate.getDate() + 1 >= 10) {
  //     minDateString = `${currentDate.getFullYear()}-0${currentDate.getMonth() + 1}-${
  //       currentDate.getDate() + 1
  //     }`;
  //   } else {
  //     minDateString = `${currentDate.getFullYear()}-0${currentDate.getMonth() + 1}-0${
  //       currentDate.getDate() + 1
  //     }`;
  //   }
  // }
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [fileLimit, setFileLimit] = useState(false);
  const [file, setFile] = useState([]);

  const [ranks, setRanks] = useState([]);

  const [pikods, setPikods] = useState([]);
  const [pikod_kashaks, setPikodKashaks] = useState([]);
  const [units, setUnits] = useState([]);

  // const [ogdas, setOgdas] = useState([]);
  // const [hativas, setHativas] = useState([]);
  // const [gdods, setGdods] = useState([]);

  const [data, setData] = useState({
    personalnumber: "",

    rank: "",

    firstName: "",
    lastName: "",

    phoneNumber: "",

    pikod: "",
    // ogda: "",
    // hativa: "",
    // gdod: "",
    unit: "",
    pikod_kashak: "",

    // shar: "",

    error: false,
    successmsg: false,
    loading: false,
    NavigateToReferrer: false,
  });

  useEffect(() => {
    axios
      .get(`http://localhost:5000/authrityManagmentAPI/ranks/`)
      .then((response) => {
        setRanks(response.data);
        // console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

    axios
      .get(`http://localhost:5000/authrityManagmentAPI/Pikod/pikod`)
      .then((response) => {
        setPikods(response.data);
        // console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

    axios
      .get(`http://localhost:5000/authrityManagmentAPI/pikodKashak`)
      .then((response) => {
        setPikodKashaks(response.data);
        // console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

    axios.get(`http://localhost:5000/authrityManagmentAPI/unit`).then((response) => {
      setUnits(response.data);
      // console.log(response.data);
    });

    // axios
    //   .get(`http://localhost:5000/authrityManagmentAPI/Ogda/ogda`)
    //   .then((response) => {
    //     setOgdas(response.data);
    //     // console.log(response.data);
    //   })
    //   .catch((error) => {
    //     console.log(error);
    //   });

    // axios
    //   .get(`http://localhost:5000/authrityManagmentAPI/Hativa/hativa`)
    //   .then((response) => {
    //     setHativas(response.data);
    //     // console.log(response.data);
    //   })
    //   .catch((error) => {
    //     console.log(error);
    //   });

    // axios
    //   .get(`http://localhost:5000/authrityManagmentAPI/Gdod/gdod`)
    //   .then((response) => {
    //     setGdods(response.data);
    //     // console.log(response.data);
    //   })
    //   .catch((error) => {
    //     console.log(error);
    //   });
  }, []);

  // useEffect(() => {
  //   axios
  //     .post(`http://localhost:5000/authrityManagmentAPI/Ogda/ogda/ogdotByPikodId`, { pikod: data.pikod })
  //     .then((response) => {
  //       setOgdas(response.data);
  //       // console.log(response.data);
  //     })
  //     .catch((error) => {
  //       console.log(error);
  //     });
  // }, [data.pikod]);

  // useEffect(() => {
  //   axios
  //     .post(`http://localhost:5000/authrityManagmentAPI/Hativa/hativa/hativasbyogdaid`, { ogda: data.ogda })
  //     .then((response) => {
  //       setHativas(response.data);
  //       // console.log(response.data);
  //     })
  //     .catch((error) => {
  //       console.log(error);
  //     });
  // }, [data.ogda]);

  // useEffect(() => {
  //   axios
  //     .post(`http://localhost:5000/authrityManagmentAPI/Gdod/gdod/gdodsByHativaId`, { hativa: data.hativa })
  //     .then((response) => {
  //       setGdods(response.data);
  //       // console.log(response.data);
  //     })
  //     .catch((error) => {
  //       console.log(error);
  //     });
  // }, [data.hativa]);

  function handleChange(evt) {
    const { value } = evt.target;

    setData({ ...data, [evt.target.name]: value });
  }

  const onSubmit = (event) => {
    event.preventDefault();
    if (CheckFormData(event)) {
      SendFormData(event);
    }
  };
  const CheckFormData = () => {
    let flag = true;
    const ErrorReason = [];

    if (data.personalnumber === "") {
      flag = false;
      ErrorReason.push("אנא הכנס מספר אישי");
    }

    if (data.rank === "") {
      flag = false;
      ErrorReason.push("אנא הכנס דרגה");
    }

    if (data.firstName === "") {
      flag = false;
      ErrorReason.push("אנא הכנס שם פרטי");
    }

    if (data.lastName === "") {
      flag = false;
      ErrorReason.push("אנא הכנס שם משפחה");
    }

    if (data.phoneNumber === "") {
      flag = false;
      ErrorReason.push("אנא הכנס מספר טלפון");
    }

    // if (data.pikod === "") {
    //   flag = false;
    //   ErrorReason.push("אנא בחר פיקוד");
    // }

    // if (data.ogda === "") {
    //   flag = false;
    //   ErrorReason.push("אנא בחר אוגדה");
    // }

    // if (data.hativa === "") {
    //   flag = false;
    //   ErrorReason.push("אנא בחר חטיבה");
    // }

    // if (data.gdod === "") {
    //   flag = false;
    //   ErrorReason.push("אנא בחר גדוד");
    // }

    // if (data.shar === "") {
    //   flag = false;
    //   ErrorReason.push("אנא הכנס פרטי שאר");
    // }

    if (flag !== true) {
      ErrorReason.forEach((reason) => {
        toast.error(reason);
        return false;
        // setData({ ...data, loading: false, successmsg: false, error: true });
      });
    } else {
      return true;
      // setData({ ...data, loading: false, successmsg: true, error: false });
    }
  };

  const SendFormData = (event) => {
    event.preventDefault();
    setData({
      ...data,
      loading: true,
      successmsg: false,
      error: false,
      NavigateToReferrer: false,
    });
    const requestData = {
      personalnumber: data.personalnumber,
      rank: data.rank,
      firstName: data.firstName,
      lastName: data.lastName,
      phoneNumber: data.phoneNumber,
      pikod: data.pikod,
      // ogda: data.ogda,
      // hativa: data.hativa,
      // gdod: data.gdod,
      unit: data.unit,
      pikod_kashak: data.pikod_kashak,

      // shar: data.shar,
    };

    console.log(requestData);
    axios
      .post(`http://localhost:5000/authrityManagmentAPI/SoldiersKeva/add`, requestData)
      .then((response) => {
        setData({
          ...data,
          loading: false,
          error: false,
          successmsg: true,
          NavigateToReferrer: false,
        });
        // toast.success(`הטופס נשלח בהצלחה`);
        // history.push(`/signin`);
        console.log(response.data);
      })
      .catch((error) => {
        // console.log(error);
        setData({
          ...data,
          errortype: error.response,
          loading: false,
          error: true,
          NavigateToReferrer: false,
        });
      });
  };

  const handleCloseSuccsecModal = () => {
    setData({ ...data, loading: false, error: false, successmsg: false, NavigateToReferrer: true });
  };
  const handleCloseLoadingModal = () => {
    setData({ ...data, loading: false });
  };
  const handleCloseErrorModal = () => {
    setData({
      ...data,
      loading: false,
      error: false,
      successmsg: false,
      NavigateToReferrer: false,
    });
  };
  const NavigateUser = () => {
    if (data.NavigateToReferrer) {
      navigate("/casualtiesTable");
      // window.location.href = window.location.href;
    }
  };

  const showSuccess = () => (
    <Dialog
      open={data.successmsg}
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
          הוספת איש קבע הסתיימה בהצלחה
        </MDTypography>
      </MDBox>
    </Dialog>
  );
  const showError = () => (
    <Dialog
      open={data.error}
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
          שגיאה בשליחת הבקשה
        </MDTypography>

        <DialogContent>
          <MDTypography variant="h6" fontWeight="medium" color="white" mt={1}>
            אנא נסה שנית מאוחר יותר
          </MDTypography>
        </DialogContent>
      </MDBox>
    </Dialog>
  );
  const showLoading = () => (
    <Dialog
      open={data.loading}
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
            שליחת הטופס תיקח מספר רגעים...
          </MDTypography>
        </DialogContent>
      </MDBox>
    </Dialog>
  );

  const soldierKevaForm = () => (
    <Container className="" dir="rtl">
      <Row className="justify-content-center">
        <Col lg="12" md="12">
          <Card className="shadow border-0">
            <CardBody className="px-lg-8 py-lg-10">
              <MDBox
                variant="gradient"
                bgColor="mekatnar"
                borderRadius="lg"
                coloredShadow="mekatnar"
                mx={2}
                mt={-3}
                p={3}
                mb={1}
                textAlign="center"
              >
                <MDTypography variant="h4" fontWeight="medium" color="white" mt={1}>
                  טופס הוספת איש קבע
                </MDTypography>
              </MDBox>
              <Form
                style={{ textAlign: "right", paddingBottom: "1rem", paddingTop: "1rem" }}
                role="form"
              >
                <FormGroup>
                  <Row>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}> מספר אישי*</h6>
                      <Input
                        placeholder="מספר אישי"
                        type="string"
                        name="personalnumber"
                        value={data.personalnumber}
                        onChange={handleChange}
                      />
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>דרגה*</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="rank"
                        type="select"
                        value={data.rank}
                        onChange={handleChange}
                      >
                        <option defult value="">
                          בחר
                        </option>
                        {ranks.map((rank) => (
                          <option value={rank._id}>{rank.name}</option>
                        ))}{" "}
                      </Input>
                    </Col>
                  </Row>
                </FormGroup>
                <FormGroup>
                  <Row>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>שם פרטי *</h6>
                      <Input
                        placeholder="שם פרטי"
                        type="string"
                        name="firstName"
                        value={data.firstName}
                        onChange={handleChange}
                      />
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>שם משפחה *</h6>
                      <Input
                        placeholder="שם משפחה"
                        type="string"
                        name="lastName"
                        value={data.lastName}
                        onChange={handleChange}
                      />
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}> מספר טלפון*</h6>
                      <Input
                        placeholder="מספר טלפון"
                        type="string"
                        name="phoneNumber"
                        value={data.phoneNumber}
                        onChange={handleChange}
                      />
                    </Col>
                  </Row>
                </FormGroup>
                {/* <FormGroup>
                  <Row>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>פרטי שאר</h6>
                      <Input
                        placeholder="פרטי שאר"
                        type="string"
                        name="shar"
                        value={data.shar}
                        onChange={handleChange}
                      />
                    </Col>
                  </Row>
                </FormGroup> */}
                <FormGroup>
                  <Row>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>פיקוד *</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="pikod"
                        type="select"
                        value={data.pikod}
                        onChange={handleChange}
                        // disabled={data.ogda !== ""}
                      >
                        <option defult value="">
                          בחר
                        </option>
                        {pikods.map((pikod) => (
                          <option value={pikod._id}>{pikod.name}</option>
                        ))}{" "}
                      </Input>
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>פיקוד לפי קש"ק*</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="pikod_kashak"
                        type="select"
                        value={data.pikod_kashak}
                        onChange={handleChange}
                        // disabled={data.ogda_kashak !== ""}
                      >
                        <option defult value="">
                          בחר
                        </option>
                        {pikod_kashaks.map((pikod) => (
                          <option value={pikod._id}>{pikod.name}</option>
                        ))}
                      </Input>
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>יחידה*</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="unit"
                        type="select"
                        value={data.unit}
                        onChange={handleChange}
                        // disabled={data.ogda_kashak !== ""}
                      >
                        <option defult value="">
                          בחר
                        </option>
                        {units.map((unit) => (
                          <option value={unit._id}>{unit.name}</option>
                        ))}{" "}
                      </Input>
                    </Col>

                    {/* <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>אוגדה *</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="ogda"
                        type="select"
                        value={data.ogda}
                        onChange={handleChange}
                        disabled={data.hativa !== ""}
                      >
                        <option defult value="">
                          בחר
                        </option>
                        {ogdas.map((ogda) => (
                          <option value={ogda._id}>{ogda.name}</option>
                        ))}{" "}
                      </Input>
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>חטיבה *</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="hativa"
                        type="select"
                        value={data.hativa}
                        onChange={handleChange}
                        disabled={data.gdod !== ""}
                      >
                        <option defult value="">
                          בחר
                        </option>
                        {hativas.map((hativa) => (
                          <option value={hativa._id}>{hativa.name}</option>
                        ))}{" "}
                      </Input>
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>גדוד *</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="gdod"
                        type="select"
                        value={data.gdod}
                        onChange={handleChange}
                      >
                        <option defult value="">
                          בחר
                        </option>
                        {gdods.map((gdod) => (
                          <option value={gdod._id}>{gdod.name}</option>
                        ))}{" "}
                      </Input>
                    </Col> */}
                  </Row>
                </FormGroup>
                <div className="text-center">
                  <MDButton
                    color="mekatnar"
                    size="large"
                    onClick={onSubmit}
                    className="btn-new-blue"
                    type="submit"
                  >
                    שלח בקשה
                    <Icon fontSize="small">upload</Icon>&nbsp;
                  </MDButton>
                </div>
              </Form>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );

  return (
    <MDBox>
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

      {soldierKevaForm()}
      <Outlet />
    </MDBox>
  );
}
