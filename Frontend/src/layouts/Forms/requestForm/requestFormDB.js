/* eslint-disable no-shadow */
/* eslint-disable eqeqeq */
/* eslint-disable react/prop-types */
/* eslint-disable no-plusplus */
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

import CasualtiesFamilyTable from "layouts/tables/casualtiesFamilyTable";

import axios from "axios";
import React, { useEffect, useState } from "react";
import { DragDropContext, Draggable, Droppable } from "react-beautiful-dnd";
import { Link, Navigate, Outlet, useNavigate, useParams } from "react-router-dom";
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
import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";
import { authenticate, isAuthenticated, signin } from "auth/index";
import MDProgress from "components/MDProgress";
import { m } from "framer-motion";
const { user } = isAuthenticated();

// console.log("Hozla Print Request Form");
// console.log(user);

// FIXME_ARMY - all the alam wans need to be fixed

export default function CasualtiesFamilyFormDB() {
  const params = useParams();
  const navigate = useNavigate();

  const [soldiersKevaList, setSoldiersKevaList] = useState([]);
  const [relationshipList, setRelationshipList] = useState([]);

  const [data, setData] = useState({
    error: false,
    successmsg: false,
    loading: false,
    NavigateToReferrer: false,
  });

  const [reportData, setReportData] = useState({});
  const [currentSoldiersKeva, setCurrentSoldiersKeva] = useState({ label: "", id: "" });

  const inputRef = React.useRef(null);

  useEffect(() => {
    let soldiersKevaTemp = "";
    axios
      .get(`http://localhost:5000/authrityManagmentAPI/CasualtiesFamily/${params.id}`)
      .then((response) => {
        setReportData(response.data);
        soldiersKevaTemp = response.data.soldiersKeva;
      })
      .catch((error) => {
        setData({
          ...data,
          error: true,
          successmsg: false,
          loading: false,
          NavigateToReferrer: false,
        });
      });

    axios
      .get(`http://localhost:5000/authrityManagmentAPI/SoldiersKeva/`)
      .then((response) => {
        const temp = response.data.map((item) => ({
          label: `${item.firstName} ${item.lastName} - ${item.personalnumber}`,
          id: item._id,
        }));
        setSoldiersKevaList(temp);
        // console.log(response.data);
        console.log(`soldiersKevaTemp ${soldiersKevaTemp}`);
        if (soldiersKevaTemp !== "") {
          temp.forEach((item) => {
            // console.log(item);
            // console.log("&&&&&&&&&&&&&&&&&&&&&");
            // console.log(item.id === classReportTemp);
            // console.log("fsdfsasdfsadfsadfdsf");
            // console.log(reportData);
            if (item.id === soldiersKevaTemp) {
              console.log(` found`);
              console.log(item);
              setCurrentSoldiersKeva(item);
            }
          });
        }
      })
      .catch((error) => {
        console.log(error);
      });

    axios
      .get(`http://localhost:5000/authrityManagmentAPI/relationship/`)
      .then((response) => {
        setRelationshipList(response.data);
        // console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  function handleChange(evt) {
    const { value } = evt.target;

    setReportData({ ...reportData, [evt.target.name]: value });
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

    if (data.idNumber === "") {
      flag = false;
      ErrorReason.push("אנא הכנס מספר תעודת זהות");
    }

    if (data.relationship === "") {
      flag = false;
      ErrorReason.push("אנא הכנס פרטי שאר");
    }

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

  const SendFormData = async (event) => {
    event.preventDefault();

    setData({
      ...data,
      loading: true,
      successmsg: false,
      error: false,
      NavigateToReferrer: false,
    });
    const requestData = {
      idNumber: reportData.idNumber,

      soldiersKeva: reportData.soldiersKeva,

      casualties: reportData.casualties,
      // casualtiesPersonalnumber: data.casualtiesPersonalnumber,

      firstName: reportData.firstName,
      lastName: reportData.lastName,

      phoneNumber: reportData.phoneNumber,
      phoneNumber2: reportData.phoneNumber2,

      relationship: reportData.relationship,

      address: reportData.address,
      city: reportData.city,

      letterReciver: reportData.letterReciver,
      giftReciver: reportData.giftReciver,
      visitWanted: reportData.visitWanted,
      dead: reportData.dead,
      note: reportData.note,
    };
    console.log(requestData);
    axios
      .put(
        `http://localhost:5000/authrityManagmentAPI/CasualtiesFamily/update/${params.id}`,
        requestData
      )
      .then((response) => {
        // axios
        //   .post(`http://localhost:5000/authrityManagmentAPI/sendemail`, {
        //     mail: mails,
        //     type: getWorkStuts(response.data.status)[0],
        //     msd: reportData.msd,
        //     reportID: params.id,
        //     zadik: reportData.zadik,
        //     amlah: reportData.amlah,
        //   })
        //   .then(() => {
        //     if (response.data.status == 50) {
        //       axios
        //         .post(`http://localhost:5000/authrityManagmentAPI/user/getEmilListSourceHoli`, {
        //           source_holi: response.data.source_holi,
        //         })
        //         .then((r) => {
        //           console.log(r.data);
        //           axios
        //             .post(`http://localhost:5000/authrityManagmentAPI/sendemail/sourceHoli`, {
        //               mail: r.data,
        //               msd: reportData.msd,
        //               reportID: params.id,
        //               zadik: reportData.zadik,
        //               amlah: reportData.amlah,
        //             })
        //             .catch((error) => {
        //               console.log(error);
        //             });
        //         })
        //         .catch((error) => {
        //           console.log(error);
        //         });
        //     }
        //   })
        //   .catch((error) => {
        //     console.log(error);
        //   });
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
        console.log(error);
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
      navigate(-1);
      // return <Navigate to="/HomePage" />;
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
          פרטי קרוב החלל עודכנו בהצלחה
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

  const getname = (idnum, arr) => {
    for (let i = 0; i < arr.length; i++) {
      if (arr[i]._id === idnum) return arr[i].name;
    }
    return "";
  };

  const casualtiesFamilyDB = () => (
    <Container className="" dir="rtl">
      <Row className="justify-content-center">
        <Col lg="8" md="8">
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
                  טופס עדכון פרטי קרוב החלל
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
                      <h6 style={{}}>מספר תעודת זהות</h6>
                      <Input
                        placeholder="מספר תעודת זהות"
                        type="string"
                        name="idNumber"
                        value={reportData.idNumber}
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
                      <h6 style={{}}>קירבה</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="relationship"
                        type="select"
                        value={reportData.relationship}
                        onChange={handleChange}
                      >
                        <option defult value="">
                          בחר
                        </option>
                        {relationshipList.map((rl) => (
                          <option value={rl._id}>{rl.name}</option>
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
                      <h6 style={{}}>שם פרטי</h6>
                      <Input
                        placeholder="שם פרטי"
                        type="string"
                        name="firstName"
                        value={reportData.firstName}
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
                      <h6 style={{}}>שם משפחה</h6>
                      <Input
                        placeholder="שם משפחה"
                        type="string"
                        name="lastName"
                        value={reportData.lastName}
                        onChange={handleChange}
                      />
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
                      <h6 style={{}}>כתובת</h6>
                      <Input
                        placeholder="כתובת"
                        type="string"
                        name="address"
                        value={reportData.address}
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
                      <h6 style={{}}>עיר</h6>
                      <Input
                        placeholder="עיר"
                        type="string"
                        name="city"
                        value={reportData.city}
                        onChange={handleChange}
                      />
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
                      <h6 style={{}}> מספר טלפון</h6>
                      <Input
                        placeholder="מספר טלפון"
                        type="string"
                        name="phoneNumber"
                        value={reportData.phoneNumber}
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
                      <h6 style={{}}>מספר טלפון נוסף</h6>
                      <Input
                        placeholder="מספר טלפון נוסף"
                        type="string"
                        name="phoneNumber2"
                        value={reportData.phoneNumber2}
                        onChange={handleChange}
                      />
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
                      <h6 style={{}}>מקבל מכתב</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="letterReciver"
                        type="select"
                        value={reportData.letterReciver}
                        onChange={handleChange}
                      >
                        <option defult value="">
                          בחר
                        </option>
                        <option value={true}>כן</option>
                        <option value={false}>לא</option>
                      </Input>
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>זכאי לשי</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="giftReciver"
                        type="select"
                        value={reportData.giftReciver}
                        onChange={handleChange}
                      >
                        <option defult value="">
                          בחר
                        </option>
                        <option value={true}>כן</option>
                        <option value={false}>לא</option>
                      </Input>
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>מעוניין בביקור</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="visitWanted"
                        type="select"
                        value={reportData.visitWanted}
                        onChange={handleChange}
                      >
                        <option defult value="">
                          בחר
                        </option>
                        <option value={true}>כן</option>
                        <option value={false}>לא</option>
                      </Input>
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>נפטר</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="dead"
                        type="select"
                        value={reportData.dead}
                        onChange={handleChange}
                      >
                        <option defult value="">
                          בחר
                        </option>
                        <option value={true}>כן</option>
                        <option value={false}>לא</option>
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
                      <h6 style={{}}>קשר קבע</h6>
                      <Autocomplete
                        disablePortal
                        id="soldiersKeva"
                        name="soldiersKeva"
                        options={soldiersKevaList}
                        value={currentSoldiersKeva}
                        selectOnFocus
                        onChange={(event, newValue) => {
                          console.log(newValue);
                          setReportData({ ...reportData, soldiersKeva: newValue?.id });
                          setCurrentSoldiersKeva(newValue);
                        }} // sx={{ width: 300 }}
                        renderInput={(params) => <TextField {...params} label="בחר" />}
                      />
                    </Col>
                  </Row>
                </FormGroup>
                <FormGroup>
                  <Row>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        marginTop: "1rem",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>הערות</h6>
                      <Input
                        placeholder="הערות"
                        type="textarea"
                        name="note"
                        value={reportData.note}
                        onChange={handleChange}
                      />
                    </Col>
                  </Row>
                </FormGroup>

                <FormGroup>
                  <Row>
                    <Col>
                      <div style={{ paddingRight: "200px" }}>
                        <MDButton
                          color="success"
                          size="large"
                          onClick={onSubmit}
                          className="btn-new-blue"
                          type="submit"
                          startIcon={<Icon fontSize="small">done</Icon>}
                        >
                          שמור שינויים
                        </MDButton>
                      </div>
                    </Col>
                    <Col>
                      <div style={{ paddingLeft: "200px" }}>
                        <MDButton
                          color="error"
                          size="large"
                          className="btn-new-blue"
                          startIcon={<Icon fontSize="small">clear</Icon>}
                          onClick={() => navigate(-1)}
                        >
                          אל תשמור שינויים
                        </MDButton>
                      </div>
                    </Col>
                  </Row>
                </FormGroup>
              </Form>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <MDBox pt={6} pb={3}>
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

        {casualtiesFamilyDB()}
      </MDBox>
      <Footer />
      <Outlet />
    </DashboardLayout>
  );
}
