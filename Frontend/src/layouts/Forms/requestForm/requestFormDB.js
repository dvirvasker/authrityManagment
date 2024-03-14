/* eslint-disable prefer-const */
/* eslint-disable no-nested-ternary */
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

import FileDownload from "js-file-download";

// import CasualtiesFamilyTable from "layouts/tables/casualtiesFamilyTable";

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
  createFilterOptions,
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
import profilesListData from "layouts/profile/data/profilesListData";
const { user } = isAuthenticated();

// console.log("Hozla Print Request Form");
// console.log(user);

// FIXME_ARMY - all the alam wans need to be fixed
const filter = createFilterOptions();

export default function RequestFormDB() {
  const params = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState({
    error: false,
    successmsg: false,
    loading: false,
    NavigateToReferrer: false,
  });

  const [reportData, setReportData] = useState({ requiredTasks: ["מבחן בטיחות"] });
  const [existingProfessionIdList, setExistingProfessionIdList] = useState([]);
  const [professionIdList, setProfessionIdList] = useState([]);
  const [currentExistingProfessionId, setCurrentExistingProfessionId] = useState({
    label: "",
    id: "",
  });
  const [currentProfessionId, setCurrentProfessionId] = useState({
    label: "",
    id: "",
    stagesData: [],
  });
  const [existingServiceType, setExistingServiceType] = useState("בחר");
  const [bankData, setBankData] = useState({});
  const [pikods, setPikods] = useState([]);
  const [ogdas, setOgdas] = useState([]);
  const [hativas, setHativas] = useState([]);
  const [gdods, setGdods] = useState([]);

  const [chosenPikod, setChosenPikod] = useState("בחר");
  const [chosenOgda, setChosenOgda] = useState("בחר");
  const [chosenHativa, setChosenHativa] = useState("בחר");
  const [chosenGdod, setChosenGdod] = useState("בחר");

  const [showFileRecomendation, setShowFileRecomendation] = useState(false);
  const [showFileExtra, setShowFileExtra] = useState(false);
  const [recomendationfilesFromDB, setRecomendationFilesFromDB] = useState([]);
  const [extraFilesFromDB, setExtraFilesFromDB] = useState([]);

  const [requiredTasksArray, setRequiredTasksArray] = useState([
    "מבחן בטיחות",
    "מבחן מעשי",
    "מבחן עיוני",
  ]);
  const [temptasks, settemptasks] = useState({});
  const [tempRequiredTasks, settempRequiredTasks] = useState({ "מבחן בטיחות": true });
  const inputRef = React.useRef(null);

  let filteredOgdas = ogdas.filter((ogda) => ogda.pikodId === chosenPikod);
  let filteredHativas = hativas.filter((hativa) => hativa.ogdaId === chosenOgda);
  let filteredGdods = gdods.filter((gdod) => gdod.hativaId === chosenHativa);

  const rankOption = [
    { id: "טוראי", value: "טוראי" },
    { id: `רב"ט`, value: `רב"ט` },
    { id: `סמל`, value: `סמל` },
    { id: `סמ"ר`, value: `סמ"ר` },
    { id: `רס"ל`, value: `רס"ל` },
    { id: `רס"ר`, value: `רס"ר` },
    { id: `רס"ם`, value: `רס"ם` },
    { id: `רס"ב`, value: `רס"ב` },
    { id: `רנ"ג`, value: `רנ"ג` },
    { id: `קר"ף`, value: `קר"ף` },
    { id: `סג"מ`, value: `סג"מ` },
    { id: `סגן`, value: `סגן` },
    { id: `סרן`, value: `סרן` },
    { id: `רס"ן`, value: `רס"ן` },
    { id: `סא"ל`, value: `סא"ל` },
    { id: `אל"מ`, value: `אל"מ` },
    { id: `תא"ל`, value: `תא"ל` },
    { id: `אלוף`, value: `אלוף` },
    { id: `קמ"א`, value: `קמ"א` },
    { id: `קא"ב`, value: `קא"ב` },
    { id: `קא"מ`, value: `קא"מ` },
  ];

  const stageOption = [
    { id: "07", value: "07" },
    { id: "09", value: "09" },
    { id: "10", value: "10" },
    { id: "11", value: "11" },
    { id: "12", value: "12" },
  ];

  const serviceOption = [
    { id: "sadir", value: "חובה" },
    { id: "keva", value: "קבע" },
    { id: "miloohim", value: "מילואים" },
  ];
  useEffect(() => {
    axios
      .get(`http://localhost:5000/authrityManagmentAPI/get_banks`)
      .then((response) => {
        setBankData(response.data.data);
        setPikods(
          Object.entries(response.data.data.Unit_bank.pikods).map(([key, value]) => ({
            ...value,
            id: key,
          }))
        );
        setOgdas(
          Object.entries(response.data.data.Unit_bank.ogdas).map(([key, value]) => ({
            ...value,
            id: key,
          }))
        );
        setHativas(
          Object.entries(response.data.data.Unit_bank.hativas).map(([key, value]) => ({
            ...value,
            id: key,
          }))
        );
        setGdods(
          Object.entries(response.data.data.Unit_bank.gdods).map(([key, value]) => ({
            ...value,
            id: key,
          }))
        );
      })
      .catch((error) => {});
  }, []);
  useEffect(() => {
    let exisitingProfessionIdTemp = "";
    let professionIdTemp = "";
    let flag = false;
    axios
      .get(`http://localhost:5000/authrityManagmentAPI/Request/find/${params.id}`)
      .then((response2) => {
        if (response2.data.status == 25) {
          setReportData({ ...response2.data, requiredTasks: ["מבחן בטיחות"] });
        } else {
          setReportData({ ...response2.data });
        }
        professionIdTemp = response2.data.professionId;
        exisitingProfessionIdTemp = response2.data.existingProfessionId;
        setExistingServiceType(response2.data.serviceType);

        let initialTasks = {};
        response2.data.tasks?.forEach((task) => {
          initialTasks[task] = true;
        });
        settemptasks(initialTasks);

        if (
          Object.keys(bankData).length !== 0 &&
          (response2.data.gdodId != undefined || response2.data.gdodId != "")
        ) {
          const gdod = bankData.Unit_bank.gdods[response2.data.gdodId];
          // console.log(gdod);
          // console.log(gdod);
          if (gdod) {
            const hativa = bankData.Unit_bank.hativas[gdod.hativaId];
            const ogda = bankData.Unit_bank.ogdas[hativa.ogdaId];
            const pikod = bankData.Unit_bank.pikods[ogda.pikodId];
            setChosenGdod(response2.data.gdodId);
            setChosenHativa(gdod.hativaId);
            setChosenOgda(hativa.ogdaId);
            setChosenPikod(ogda.pikodId);

            // console.log(pikod);
            // console.log(ogda);
            // console.log(hativa);
            // console.log(gdod);
          }
        }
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
      .get(`http://localhost:5000/authrityManagmentAPI/Profession/fullData`)
      .then((response) => {
        const temp = response.data.map((item) => ({
          label: `${item.name} - ${item.number}`,
          id: item._id,
          stagesData: item.stagesData,
        }));
        setProfessionIdList(temp);
        // console.log(response.data);
        if (professionIdTemp !== "") {
          temp.forEach((item) => {
            // console.log(item);
            // console.log("&&&&&&&&&&&&&&&&&&&&&");
            // console.log(item.id === classReportTemp);
            // console.log("fsdfsasdfsadfsadfdsf");
            // console.log(reportData);
            if (item.id === professionIdTemp) {
              // console.log(` found`);
              // console.log(item);
              setCurrentProfessionId(item);
            }
          });
        }
      })
      .catch((error) => {
        console.log(error);
      });
    axios
      .get(`http://localhost:5000/authrityManagmentAPI/existingProfession/fullData`)
      .then((response) => {
        const temp = response.data.map((item) => ({
          label: `${item.name} - ${item.number}`,
          id: item._id,
        }));
        setExistingProfessionIdList(temp);
        // console.log(response.data);
        if (exisitingProfessionIdTemp !== "") {
          temp.forEach((item) => {
            if (item.id === exisitingProfessionIdTemp) {
              setCurrentExistingProfessionId(item);
              flag = true;
            }
          });
          if (!flag) {
            setCurrentExistingProfessionId({
              label: exisitingProfessionIdTemp,
              id: exisitingProfessionIdTemp,
            });
          }
        }
      })
      .catch((error) => {
        console.log(error);
      });
  }, [bankData]);

  const getFilesRecomendation = () => {
    if (
      !(
        reportData.recommandationFileId == null ||
        reportData.recommandationFileId == "" ||
        reportData.recommandationFileId == undefined
      )
    ) {
      axios
        .get(
          `http://localhost:5000/authrityManagmentAPI/getMultipleFiles/${reportData.recommandationFileId}`
        )
        .then((response) => {
          setRecomendationFilesFromDB(response.data.files);
          console.log(response.data);
          console.log(`files: ${response.data}`);
          setShowFileRecomendation(true);
        })
        .catch((err) => {
          console.log(err);
        });
    }
  };

  const getFilesExtra = () => {
    if (reportData.files.length > 0) {
      reportData.files.forEach((fileId) => {
        axios
          .get(`http://localhost:5000/authrityManagmentAPI/getMultipleFiles/${fileId}`)
          .then((response) => {
            setExtraFilesFromDB(response.data.files);
            console.log(`files: ${response.data}`);
            setShowFileExtra(true);
          })
          .catch((err) => {
            console.log(err);
          });
      });
    }
  };

  function openFileANewWindows(filePath, fileName) {
    // const fileURL = window.URL.createObjectURL(new Blob([response.data]));
    // const fileLink = document.createElement('a');
    // fileLink.href = fileURL;
    // const fileName = response.headers['content-disposition'].substring(22, 52);
    // fileLink.setAttribute('download', fileName);
    // fileLink.setAttribute('target', '_blank');
    // document.body.appendChild(fileLink);
    // fileLink.click();
    // fileLink.remove();

    // e.preventDefault();
    const urlPath = filePath;
    const newUrlPath = urlPath.slice(8);
    // console.log(`Frontend ${newUrlPath}`);
    axios
      .get(`http://localhost:5000/authrityManagmentAPI/downloadPDFFile/${newUrlPath}`, {
        responseType: "blob",
      })
      .then((res) => {
        FileDownload(res.data, fileName);
      });
  }

  function handleChange(evt) {
    const { value } = evt.target;
    if (evt.target.name === "stageId" || evt.target.name === "professionId") {
      setReportData({ ...reportData, [evt.target.name]: value, tasks: [] });
      settemptasks({});
    }
    if (evt.target.name === "existingServiceType") {
      setExistingServiceType(evt.target.value);
      setReportData({ ...reportData, serviceType: value });
    } else if (evt.target.name === "standInCritia") {
      setReportData({
        ...reportData,
        [evt.target.name]: value,
        requiredTasks: value == "true" ? ["מבחן בטיחות"] : [],
        appointmentDate: null,
        doneSafetyTest: "",

        donePracticalTest: "",
        doneTheoreticTest: "",
        isQualified: "",
      });
    } else {
      setReportData({ ...reportData, [evt.target.name]: value });
    }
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
    if (
      user.admin == "6" ||
      (user.personalnumber == reportData.personalnumberCreator && reportData.status == 25)
    ) {
      if (chosenGdod == "" || chosenGdod == "בחר") {
        flag = false;
        ErrorReason.push("אנא מלא איזה גדוד");
      }
      if (!currentExistingProfessionId) {
        flag = false;
        ErrorReason.push("אנא מלא מקצוע קיים");
      }
      if (reportData.fullNameCreator == "") {
        flag = false;
        ErrorReason.push("אנא מלא שם מגיש בקשה");
      }
      if (reportData.firstName == "") {
        flag = false;
        ErrorReason.push("אנא הכנס שם פרטי");
      }
      if (reportData.lastName == "") {
        flag = false;
        ErrorReason.push("אנא הכנס שם משפחה");
      }
      if (
        reportData.personalPhoneNumber == "" ||
        !/^\d{10}$/.test(reportData.personalPhoneNumber)
      ) {
        flag = false;
        ErrorReason.push("אנא הכנס מספר טלפון תקין");
      }
      if (reportData.rank == "" || reportData.rank == "בחר") {
        flag = false;
        ErrorReason.push("אנא הכנס דרגה");
      }

      const c = reportData.personalnumberCreator.charAt(0);
      const d = reportData.signaturePersonalnumber.charAt(0);
      const theNumbers = reportData.personalnumber.substring(1);
      const theNumbers2 = reportData.signaturePersonalnumber.substring(1);
      if (
        reportData.personalnumberCreator == "" ||
        reportData.personalnumberCreator.length < 8 ||
        !(
          c.toLowerCase() === "s" ||
          c.toLowerCase() === "c" ||
          c.toLowerCase() === "o" ||
          c.toLowerCase() === "m"
        )
      ) {
        flag = false;
        ErrorReason.push("s1234567 - אנא הזן מספר אישי תקין כדוגמה");
      }
      if (!/^\d+$/.test(theNumbers)) {
        flag = false;
        ErrorReason.push("שבע הספרות המ.א לאחר האות צריכים להיות מספרים");
      }
      if (
        reportData.recommandationFileId == "" &&
        (reportData.signaturePersonalnumber == "" ||
          reportData.signaturePersonalnumber.length < 8 ||
          !(
            d.toLowerCase() === "s" ||
            d.toLowerCase() === "c" ||
            d.toLowerCase() === "o" ||
            d.toLowerCase() === "m"
          ))
      ) {
        flag = false;
        ErrorReason.push("s1234567 - אנא הזן מספר אישי תקין של הממליץ כדוגמה");
      }
      if (reportData.recommandationFileId == "" && !/^\d+$/.test(theNumbers2)) {
        flag = false;
        ErrorReason.push("שבע ספרות המ.א של הממליץ לאחר האות צריכים להיות מספרים");
      }
      if (
        reportData.personalnumber == "" ||
        reportData.personalnumber.length != 7 ||
        !/^\d+$/.test(reportData.personalnumber)
      ) {
        flag = false;
        ErrorReason.push("אנא הכנס מספר אישי תקין עבור מתמודד לקידום מקצועי כדוגמה - 1234567");
      }
      if (reportData.medicalProfile == "" || reportData.medicalProfile == 0) {
        flag = false;
        ErrorReason.push("אנא הכנס פרופיל רפואי תקין");
      }
      if (!existingServiceType || existingServiceType == "בחר") {
        flag = false;
        ErrorReason.push("אנא מלא סוג שירות ");
      }
      if (
        reportData.recommandationFileId == "" &&
        (reportData.signatureName == "" ||
          reportData.signatureRole == "" ||
          reportData.signaturePersonalnumber == "" ||
          reportData.signatureRank == "" ||
          reportData.recommandation == "")
      ) {
        flag = false;
        ErrorReason.push("אנא השלם את פרטי החוות דעת - ע”י מילוי השדות ו/או העלאת הקובץ");
      }
      if (!currentProfessionId) {
        flag = false;
        ErrorReason.push("יש למלא מקצוע מבוקש לקידום");
      }
      if (
        professionIdList.find((profession) => profession.label == currentProfessionId?.label)
          ?.stagesData?.length !== 0
      ) {
        if (reportData.stageId == "") {
          flag = false;
          ErrorReason.push("יש למלא שלב מקצועי מבוקש לקידום");
        }
      }

      if (reportData.stageId) {
        if (
          Object.keys(temptasks).filter((task) => temptasks[task] === true).length == 0 &&
          professionIdList
            .find((profession) => profession.label == currentProfessionId?.label)
            ?.stagesData.find((stage) => stage._id == reportData.stageId)?.tasks?.length > 0
        ) {
          flag = false;
          ErrorReason.push("יש לבחור לפחות מטלה אחת");
        }
      }
    }

    if (
      reportData.standInCritia == "" &&
      !(user.personalnumber == reportData.personalnumberCreator && reportData.status == 25) &&
      !(user.admin == 6 && reportData.status == 25)
    ) {
      flag = false;
      ErrorReason.push("אנא מלא את השדה עמידה בקריטריונים");
    }

    if (
      // reportData.status == 25 &&
      reportData.standInCritia == "true" &&
      reportData.requiredTasks.length == 0
    ) {
      flag = false;
      ErrorReason.push(" אנא בחר מטלה אחת לפחות ");
    }

    if (reportData.isQualified == "true") {
      let flagTemp = true;
      for (let index = 0; index < reportData.requiredTasks.length; index++) {
        const element = reportData.requiredTasks[index];
        if (element == "מבחן בטיחות") {
          if (reportData.doneSafetyTest != "done") flagTemp = false;
        } else if (element == "מבחן מעשי") {
          if (reportData.donePracticalTest != "done") flagTemp = false;
        } else if (element == "מבחן עיוני") {
          if (reportData.doneTheoreticTest != "done") flagTemp = false;
        }
      }
      if (!flagTemp) {
        flag = false;
        ErrorReason.push("לא ניתן להזין הסמכה - המתמודד לא ביצע מטלות נדרשות");
      }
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

  const handleCheckboxChange = (e, itemId) => {
    if (e.target.name === "tasks") {
      const updatedCheckedItems = { ...temptasks, [itemId]: !temptasks[itemId] };
      settemptasks(updatedCheckedItems);
      if (reportData?.tasks?.indexOf(itemId) != -1) {
        reportData?.tasks?.splice(reportData?.tasks?.indexOf(itemId), 1);
      } else {
        reportData?.tasks?.push(itemId);
      }
    } else {
      const isChecked = tempRequiredTasks[itemId]; // This will be false if itemId doesn't exist
      const updatedCheckedItems = { ...tempRequiredTasks, [itemId]: !isChecked };

      settempRequiredTasks(updatedCheckedItems);
      if (reportData.requiredTasks.indexOf(itemId) != -1) {
        reportData.requiredTasks.splice(reportData.requiredTasks.indexOf(itemId), 1);
      } else {
        reportData.requiredTasks.push(itemId);
      }
    }
  };
  // remade function but not sure if works on army so left the last one
  // const handleCheckboxChange = (itemId) => {
  //   // Check if the itemId exists in tempRequiredTasks
  //   const isChecked = tempRequiredTasks[itemId]; // This will be false if itemId doesn't exist

  //   // Toggle the value of the checkbox item
  //   const updatedCheckedItems = { ...tempRequiredTasks, [itemId]: !isChecked };

  //   // Update the state with the updatedCheckedItems
  //   settempRequiredTasks(updatedCheckedItems);

  //   // Check if the itemId is in the reportData.requiredTasks array
  //   const index = reportData.requiredTasks.indexOf(itemId);

  //   if (index !== -1) {
  //     // If the itemId is found, remove it from the array
  //     reportData.requiredTasks.splice(index, 1);
  //   } else {
  //     // If the itemId is not found, add it to the array
  //     reportData.requiredTasks.push(itemId);
  //   }
  // };

  function getNewStatus() {
    // ! status options:
    // ? 25 - 20 ממתין להתייחסות בה"ד
    // ? 50 - ממתין לזימון
    // ? 75 -  נקבע זימון
    // ? 85 - ביצע מבחן
    // ? 100 - הוסמך
    // ? 888 - לא עומד בקריטריונים
    // ? 999 - לא הוסמך
    let status = 25;
    // ? status here can be 25, 50, 75, 85, 100, 888, 999
    if (
      // document.getElementById("selalm").options[document.getElementById("selalm").selectedIndex]
      //   .value == "true" &&
      document.getElementById("standInCritia")?.options[
        document.getElementById("standInCritia")?.selectedIndex
      ]?.value == "true"
    ) {
      // ? status here is that we stand in the critia and also.... - 75, 85, 100, 999
      if (
        document.getElementById("doneSafetyTest")?.options[
          document.getElementById("doneSafetyTest")?.selectedIndex
        ]?.value == "done" ||
        document.getElementById("donePracticalTest")?.options[
          document.getElementById("donePracticalTest")?.selectedIndex
        ]?.value == "done" ||
        document.getElementById("doneTheoreticTest")?.options[
          document.getElementById("doneTheoreticTest")?.selectedIndex
        ]?.value == "done"
      ) {
        // ? status here is that we done a test so at least - 85, 100, 999
        if (
          document.getElementById("isQualified")?.options[
            document.getElementById("isQualified")?.selectedIndex
          ]?.value == "true"
        ) {
          // ? status here is that we are qualified - 100
          status = 100;
        } else if (
          document.getElementById("isQualified")?.options[
            document.getElementById("isQualified")?.selectedIndex
          ]?.value == "false"
        ) {
          // ? status here is that we are NOT qualified - 999
          status = 999;
        } else {
          // ? status here is that we just done the test - 85
          status = 85;
        }
      } else {
        if (
          document.getElementById("isQualified")?.options[
            document.getElementById("isQualified")?.selectedIndex
          ]?.value == "true"
        ) {
          // ? status here is that we are qualified - 100
          status = 100;
        } else if (
          document.getElementById("isQualified")?.options[
            document.getElementById("isQualified")?.selectedIndex
          ]?.value == "false"
        ) {
          // ? status here is that we are NOT qualified - 999
          status = 999;
        } else {
          // ? status here is that we stand in the critia - 50
          status = 50;
          if (reportData.appointmentDate != null) {
            // ? status here is that we have an appointment date - 75 (at least)
            status = 75;
          }
        }
      }
    } else {
      // ? status here is that we do not stand in the critia - 888
      if (
        document.getElementById("isQualified")?.options[
          document.getElementById("isQualified")?.selectedIndex
        ]?.value == "true"
      ) {
        // ? status here is that we are qualified - 100
        status = 100;
      } else if (
        document.getElementById("isQualified")?.options[
          document.getElementById("isQualified")?.selectedIndex
        ]?.value == "false"
      ) {
        // ? status here is that we are NOT qualified - 999
        status = 999;
      } else {
        if (
          (user.personalnumber == reportData.personalnumberCreator && reportData.status == 25) ||
          (user.admin == 6 && reportData.status == 25)
        ) {
          status = 25;
        } else {
          status = 888;
        }
      }
    }
    console.log(`getNewStatus - status: ${status}`);
    return status;
  }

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
      firstName: reportData.firstName,
      lastName: reportData.lastName,
      rank: reportData.rank,
      existingProfessionId: currentExistingProfessionId?.label,
      existingStageId: reportData.existingStageId,
      existingServiceType,
      declaration: reportData.declaration,
      fullNameCreator: reportData.fullNameCreator,
      requestID: reportData.requestID,
      personalnumber: reportData.personalnumber,
      personalnumberCreator: reportData.personalnumberCreator,
      medicalProfile: reportData.medicalProfile,
      personalPhoneNumber: reportData.personalPhoneNumber,

      gdodId: chosenGdod,
      professionId: currentProfessionId.id,
      stageId: reportData.stageId,

      tasks: Object.keys(temptasks).filter((task) => temptasks[task] === true),
      requiredTasks: reportData.requiredTasks,
      recommandation: reportData.recommandation,
      recommandationFileId: reportData.recommandationFileId,
      signatureName: reportData.signatureName,
      signatureRole: reportData.signatureRole,
      signatureRank: reportData.signatureRank,
      signaturePersonalnumber: reportData.signaturePersonalnumber,

      files: reportData.files,

      standInCritia: reportData.standInCritia,

      appointmentDate: reportData.appointmentDate,

      doneSafetyTest: reportData.doneSafetyTest,
      donePracticalTest: reportData.donePracticalTest,
      doneTheoreticTest: reportData.doneTheoreticTest,

      status: await getNewStatus(),
      isQualified: reportData.isQualified,

      note: reportData.note,
    };
    axios
      .put(`http://localhost:5000/authrityManagmentAPI/Request/update/${params.id}`, requestData)
      .then((response) => {
        axios
          .post(`http://localhost:5000/authrityManagmentAPI/sendemail/statusMail`, {
            mail: [
              // `${response.data.personalnumber}@army.idf.il`,
              // `${response.data.personalnumberCreator}@army.idf.il`,
              `tony.personn@gmail.com`,
            ],
            type: getWorkStuts(response.data.status)[0],
            requestID: response.data.requestID,
            reportIDdb: params.id,
          })
          .then(() => {
            if (response.data.status == 50 && response.data.appointmentDate != null) {
              axios
                .post(`http://localhost:5000/authrityManagmentAPI/sendemail/appointmentDateMail`, {
                  mail: [
                    // `${response.data.personalnumber}@army.idf.il`,
                    // `${response.data.personalnumberCreator}@army.idf.il`,
                    `tony.personn@gmail.com`,
                  ],
                  requestID: response.data.requestID,
                  reportIDdb: params.id,
                  chosenDate: response.data.appointmentDate
                    .split("T")[0]
                    .split("-")
                    .reverse()
                    .join("/"),
                })
                .catch((error) => {
                  console.log(error);
                });
            }
          })
          .catch((error) => {
            console.log(error);
          });
        setData({
          ...data,
          loading: false,
          error: false,
          successmsg: true,
          NavigateToReferrer: false,
        });
        // toast.success(`הטופס נשלח בהצלחה`);
        // history.push(`/signin`);
        // console.log(response.data);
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
          פרטי הטופס עודכנו בהצלחה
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

  const getWorkStuts = (value) => {
    let stutus = '20 ממתין להתייחסות בה"ד';
    let color = "info";
    if (value == 25) {
      stutus = '20 ממתין להתייחסות בה"ד';
      color = "info";
    } else if (value == 50) {
      stutus = "ממתין לזימון";
      color = "warning";
    } else if (value == 75) {
      stutus = "נקבע זימון";
      color = "primary";
    } else if (value == 85) {
      stutus = "ביצע מבחן";
      color = "info";
    } else if (value == 100) {
      stutus = "הוסמך";
      color = "success";
    } else if (value == 888) {
      stutus = "לא עומד בקריטריונים";
      color = "error";
    } else if (value == 999) {
      stutus = "לא הוסמך";
      color = "error";
    }
    return [stutus, color];
  };

  const Progress = ({ color, value }) => (
    <MDBox display="flex" alignItems="center">
      {/* <MDTypography variant="caption" color={color} fontWeight="medium">
        {value}%
      </MDTypography> */}

      <MDBox ml={0.5} width="60rem">
        <MDProgress variant="gradient" color={color} value={value} />
      </MDBox>
    </MDBox>
  );

  const isDisabled = (inputName, status) => {
    /*
    ! ---------edit all----------
    ? 0 – קה"ד
    ? 1 – מפקד מסגרת

    ! ---------edit all----------
    ? 2 – מנחה הכשרות חילי

    ! ---------no edit only view----------
    ? 3 – רמ"ד פיתוח המקצועיות
    ? 4 – נציג יחידה
    ? 5 - משתמש פיקוד
    ? 6 - מנהל מערכת
     */
    let flag = false;

    if (user.admin == 0 || user.admin == 1 || user.admin == 2 || user.admin == 6) {
      flag = false;
      // } else if (user.admin == 2) {
      //   if (
      //     inputName === "standInCritia" ||
      //     inputName === "requiredTasks" ||
      //     inputName === "note" ||
      //     inputName === "appointmentDate"
      //   ) {
      //     flag = false;
      //   } else {
      //     flag = true;
      //   }
    } else if (user.admin == 3 || user.admin == 4 || user.admin == 5) {
      flag = true;
    }

    return flag;
  };

  const requestFormDB = () => (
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
                  טופס מספר : {reportData.requestID}
                </MDTypography>
              </MDBox>
              <MDBox
                sx={{
                  justifyContent: "center",
                  alignContent: "center",
                  textAlign: "center",
                }}
                my={2}
              >
                <MDTypography
                  alignItems="center"
                  component="h3"
                  color={getWorkStuts(reportData.status)[1]}
                  fontWeight="medium"
                >
                  סטטוס הבקשה: {getWorkStuts(reportData.status)[0]}
                </MDTypography>
                <Progress
                  variant="gradient"
                  color={getWorkStuts(reportData.status)[1]}
                  value={reportData.status >= 125 ? 100 : reportData.status}
                />
              </MDBox>
              <Form
                style={{ textAlign: "right", paddingBottom: "1rem", paddingTop: "1rem" }}
                role="form"
              >
                <FormGroup>
                  <h6 style={{ fontWeight: "bold" }}>פרטי מגיש הבקשה</h6>
                  <Row
                    style={{
                      marginBottom: "1rem",
                    }}
                  >
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>שם</h6>
                      <Input
                        placeholder="שם מגיש בקשה"
                        type="string"
                        name="fullNameCreator"
                        value={reportData.fullNameCreator}
                        onChange={handleChange}
                        disabled={
                          !(
                            user.admin == 6 ||
                            (user.personalnumber == reportData.personalnumberCreator &&
                              reportData.status == 25)
                          )
                        }
                      />
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>מספר אישי</h6>
                      <Input
                        placeholder="מספר אישי מגיש הבקשה"
                        type="string"
                        name="personalnumberCreator"
                        value={reportData.personalnumberCreator}
                        onChange={handleChange}
                        disabled={
                          !(
                            user.admin == 6 ||
                            (user.personalnumber == reportData.personalnumberCreator &&
                              reportData.status == 25)
                          )
                        }
                      />
                    </Col>
                  </Row>
                  <h6 style={{ fontWeight: "bold" }}>מתמודד לקידום מקצועי</h6>
                  <Row
                    style={{
                      marginTop: "1rem",
                      marginBottom: "1rem",
                    }}
                  >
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
                        disabled={
                          !(
                            user.admin == 6 ||
                            (user.personalnumber == reportData.personalnumberCreator &&
                              reportData.status == 25)
                          )
                        }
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
                        disabled={
                          !(
                            user.admin == 6 ||
                            (user.personalnumber == reportData.personalnumberCreator &&
                              reportData.status == 25)
                          )
                        }
                      />
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>דרגה</h6>
                      <Input
                        placeholder="דרגה"
                        type="select"
                        name="rank"
                        value={reportData.rank}
                        onChange={handleChange}
                        disabled={
                          !(
                            user.admin == 6 ||
                            (user.personalnumber == reportData.personalnumberCreator &&
                              reportData.status == 25)
                          )
                        }
                      >
                        <option value="בחר">בחר</option>
                        {rankOption.map((rank) => (
                          <>
                            <option value={rank.id}>{rank.value}</option>
                          </>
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
                      <h6 style={{}}>מ.א.</h6>
                      <Input
                        placeholder="מ.א. מתמודד לקידום מקצועי"
                        type="string"
                        name="personalnumber"
                        value={reportData.personalnumber}
                        onChange={handleChange}
                        disabled={
                          !(
                            user.admin == 6 ||
                            (user.personalnumber == reportData.personalnumberCreator &&
                              reportData.status == 25)
                          )
                        }
                      />
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>מס' טלפון</h6>
                      <Input
                        placeholder="מס' טלפון"
                        type="string"
                        name="personalPhoneNumber"
                        value={reportData.personalPhoneNumber}
                        onChange={handleChange}
                        maxlength="10"
                        disabled={
                          !(
                            user.admin == 6 ||
                            (user.personalnumber == reportData.personalnumberCreator &&
                              reportData.status == 25)
                          )
                        }
                      />
                    </Col>
                  </Row>
                </FormGroup>
                <FormGroup>
                  <Row
                    style={{
                      marginTop: "1rem",
                      marginBottom: "1rem",
                    }}
                  >
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>מקצוע קיים</h6>
                      {/* <Input
                        placeholder="מקצוע קיים"
                        type="string"
                        name="existingProfessionId"
                        value={currentExistingProfessionId}
                        onChange={handleChange}
                        disabled
                      /> */}
                      {/* <Autocomplete
                        disablePortal
                        id="existingProfessionId"
                        name="existingProfessionId"
                        options={existingProfessionIdList}
                        value={currentExistingProfessionId}
                        selectOnFocus
                        disabled={user.admin != 6 && user.admin !=4}
                        onChange={(event, newValue) => {
                          console.log(newValue);
                          setData({
                            ...reportData,
                            existingProfessionId: newValue,
                          });
                          setCurrentExistingProfessionId(newValue);
                        }} // sx={{ width: 300 }}
                        renderInput={(params) => <TextField {...params} label="בחר" />}
                      /> */}
                      <Autocomplete
                        value={currentExistingProfessionId}
                        onChange={(event, newValue) => {
                          if (typeof newValue === "string") {
                            setCurrentExistingProfessionId({
                              label: newValue,
                            });
                          } else if (newValue && newValue.inputValue) {
                            // Create a new value from the user input
                            setCurrentExistingProfessionId({
                              label: newValue.inputValue,
                            });
                          } else {
                            setCurrentExistingProfessionId(newValue);
                          }
                        }}
                        filterOptions={(options, params) => {
                          const filtered = filter(options, params);

                          const { inputValue } = params;
                          // Suggest the creation of a new value
                          const isExisting = options.some((option) => inputValue === option.label);
                          if (inputValue !== "" && !isExisting) {
                            filtered.push({
                              inputValue,
                              label: `הוסף - ${inputValue}`,
                            });
                          }

                          return filtered;
                        }}
                        selectOnFocus
                        clearOnBlur
                        handleHomeEndKeys
                        id="existingProfessionId"
                        options={existingProfessionIdList}
                        getOptionLabel={(option) => {
                          // Value selected with enter, right from the input
                          if (typeof option === "string") {
                            return option;
                          }
                          // Add "xxx" option created dynamically
                          if (option.inputValue) {
                            return option.inputValue;
                          }
                          // Regular option
                          return option.label;
                        }}
                        renderOption={(props, option) => <li {...props}>{option.label}</li>}
                        sx={{ width: 300 }}
                        freeSolo
                        forcePopupIcon={true}
                        disabled={
                          !(
                            user.admin == 6 ||
                            (user.personalnumber == reportData.personalnumberCreator &&
                              reportData.status == 25)
                          )
                        }
                        renderInput={(params) => (
                          <TextField {...params} label="בחר או הוסף מקצוע" />
                        )}
                      />
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>שלב מקצוע</h6>
                      <Input
                        placeholder="שלב מקצוע"
                        type="select"
                        name="existingStageId"
                        value={reportData.existingStageId}
                        onChange={handleChange}
                        disabled={
                          !(
                            user.admin == 6 ||
                            (user.personalnumber == reportData.personalnumberCreator &&
                              reportData.status == 25)
                          )
                        }
                      >
                        <option value="בחר">בחר</option>
                        {stageOption.map((rank) => (
                          <>
                            <option value={rank.id}>{rank.value}</option>
                          </>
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
                      <h6 style={{}}>פרופיל רפואי</h6>
                      <Input
                        placeholder="פרופיל רפואי"
                        type="select"
                        name="medicalProfile"
                        value={reportData.medicalProfile}
                        onChange={handleChange}
                        disabled={
                          !(
                            user.admin == 6 ||
                            (user.personalnumber == reportData.personalnumberCreator &&
                              reportData.status == 25)
                          )
                        }
                      >
                        <option value="">בחר</option>
                        <option value="21">21</option>
                        <option value="45">45</option>
                        <option value="64">64</option>
                        <option value="72">72</option>
                        <option value="82">82</option>
                        <option value="97">97</option>
                      </Input>
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>סוג שירות</h6>
                      <Input
                        placeholder="סוג שירות"
                        type="select"
                        name="existingServiceType"
                        value={reportData.serviceType}
                        onChange={handleChange}
                        disabled={
                          !(
                            user.admin == 6 ||
                            (user.personalnumber == reportData.personalnumberCreator &&
                              reportData.status == 25)
                          )
                        }
                      >
                        <option value="בחר">בחר</option>
                        {serviceOption.map((service) => (
                          <>
                            <option value={service.id}>{service.value}</option>
                          </>
                        ))}
                      </Input>
                    </Col>
                  </Row>
                </FormGroup>
                <FormGroup>
                  <Row
                    style={{
                      marginTop: "1rem",
                      marginBottom: "1rem",
                    }}
                  >
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6>פיקוד</h6>
                      <Input
                        placeholder="פיקוד"
                        type="select"
                        name="pikod"
                        value={chosenPikod}
                        onChange={(evt) => {
                          setChosenPikod(evt.target.value);
                          setChosenOgda("בחר");
                          filteredOgdas = [];
                          setChosenHativa("בחר");
                          filteredHativas = [];
                          setChosenGdod("בחר");
                          filteredGdods = [];
                        }}
                        disabled={
                          !(
                            user.admin == 6 ||
                            (user.personalnumber == reportData.personalnumberCreator &&
                              reportData.status == 25)
                          ) && chosenOgda !== "בחר"
                        }
                      >
                        <option value="בחר">בחר</option>
                        {pikods.map((pikod) => (
                          <>
                            <option value={pikod.id}>{pikod.name}</option>
                          </>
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
                      <h6>אוגדה</h6>
                      <Input
                        placeholder="אוגדה"
                        type="select"
                        name="ogda"
                        value={chosenOgda}
                        onChange={(evt) => {
                          setChosenOgda(evt.target.value);
                          setChosenHativa("בחר");
                          filteredHativas = [];
                          setChosenGdod("בחר");
                          filteredGdods = [];
                        }}
                        disabled={
                          !(
                            user.admin == 6 ||
                            (user.personalnumber == reportData.personalnumberCreator &&
                              reportData.status == 25)
                          ) || chosenPikod == "בחר"
                        }
                      >
                        <option value="בחר">בחר</option>
                        {filteredOgdas.map((ogda) => (
                          <>
                            <option value={ogda.id}>{ogda.name}</option>
                          </>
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
                      <h6 style={{}}>חטיבה</h6>
                      <Input
                        placeholder="חטיבה"
                        type="select"
                        name="hativa"
                        value={chosenHativa}
                        onChange={(evt) => {
                          setChosenHativa(evt.target.value);
                          setChosenGdod("בחר");
                          filteredGdods = [];
                        }}
                        disabled={
                          !(
                            user.admin == 6 ||
                            (user.personalnumber == reportData.personalnumberCreator &&
                              reportData.status == 25)
                          ) ||
                          chosenPikod == "בחר" ||
                          chosenOgda == "בחר"
                        }
                      >
                        <option value="בחר">בחר</option>
                        {filteredHativas.map((hativa) => (
                          <>
                            <option value={hativa.id}>{hativa.name}</option>
                          </>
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
                      <h6 style={{}}>גדוד</h6>
                      <Input
                        placeholder="גדוד"
                        type="select"
                        name="gdod"
                        value={chosenGdod}
                        onChange={(evt) => {
                          setChosenGdod(evt.target.value);
                        }}
                        // disabled={chosenHativa === "בחר"}
                        disabled={
                          !(
                            user.admin == 6 ||
                            (user.personalnumber == reportData.personalnumberCreator &&
                              reportData.status == 25)
                          ) ||
                          chosenPikod == "בחר" ||
                          chosenOgda == "בחר" ||
                          chosenHativa == "בחר"
                        }
                      >
                        <option value="בחר">בחר</option>
                        {filteredGdods.map((gdod) => (
                          <>
                            <option value={gdod.id}>{gdod.name}</option>
                          </>
                        ))}
                      </Input>
                    </Col>
                  </Row>
                </FormGroup>
                <FormGroup>
                  <Row
                    style={{
                      marginTop: "1rem",
                      marginBottom: "1rem",
                    }}
                  >
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>מקצוע מבוקש לקידום</h6>
                      <Autocomplete
                        disablePortal
                        id="professionId"
                        name="professionId"
                        options={professionIdList}
                        value={currentProfessionId}
                        selectOnFocus
                        disabled={
                          !(
                            user.admin == 6 ||
                            (user.personalnumber == reportData.personalnumberCreator &&
                              reportData.status == 25)
                          )
                        }
                        onChange={(event, newValue) => {
                          setData({
                            ...reportData,
                            professionId: newValue,
                            stageId: "",
                            tasks: [],
                          });
                          setCurrentProfessionId(newValue);
                          settemptasks({});
                          setReportData({
                            ...reportData,
                            stageId: "",
                          });
                        }} // sx={{ width: 300 }}
                        renderInput={(params) => <TextField {...params} label="בחר" />}
                      />
                    </Col>

                    {currentProfessionId &&
                      professionIdList.find(
                        (profession) => profession.label == currentProfessionId?.label
                      )?.stagesData?.length !== 0 && (
                        <Col
                          style={{
                            justifyContent: "right",
                            alignContent: "right",
                            textAlign: "right",
                          }}
                        >
                          <h6 style={{}}>שלב מקצועי מבוקש לקידום</h6>
                          <Input
                            // placeholder={textPlaceHolderInputs[5]}
                            name="stageId"
                            type="select"
                            value={reportData.stageId}
                            onChange={handleChange}
                            disabled={
                              !(
                                user.admin == 6 ||
                                (user.personalnumber == reportData.personalnumberCreator &&
                                  reportData.status == 25)
                              )
                            }
                          >
                            <option defult value="">
                              בחר
                            </option>
                            {currentProfessionId?.stagesData?.map((rl) => (
                              <option value={rl._id}>{rl.name}</option>
                            ))}
                          </Input>
                        </Col>
                      )}
                  </Row>
                </FormGroup>
                <FormGroup>
                  <Row
                    style={{
                      marginTop: "1rem",
                      marginBottom: "1rem",
                    }}
                  >
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        marginTop: "1rem",
                        textAlign: "right",
                      }}
                    >
                      {reportData.tasks?.length !== 0 ||
                      professionIdList
                        .find((profession) => profession.label == currentProfessionId?.label)
                        ?.stagesData.find((stage) => stage._id == reportData.stageId)?.tasks
                        ?.length > 0 ? (
                        <h6 style={{}}>ביצוע מטלות</h6>
                      ) : (
                        ""
                      )}
                      {/* {reportData.tasks?.map((rl) => (
                          <h6 style={{}}>{rl}</h6>
                        ))}
                        {console.log(reportData.tasks)}
                        {console.log(
                          currentProfessionId?.stagesData[
                            currentProfessionId?.stagesData?.indexOf(reportData.stageId)
                          ]?.tasks
                        )}
                        {console.log(
                          currentProfessionId?.stagesData?.findIndex(
                            (item) => item._id == reportData.stageId
                          )
                        )} */}
                      {reportData.tasks?.length !== 0 ||
                      professionIdList
                        .find((profession) => profession.label == currentProfessionId?.label)
                        ?.stagesData.find((stage) => stage._id == reportData.stageId)?.tasks
                        ?.length > 0
                        ? professionIdList
                            .find((profession) => profession.label == currentProfessionId?.label)
                            ?.stagesData.find((stage) => stage._id == reportData.stageId)
                            ?.tasks?.map((rl) => (
                              <h6 style={{}}>
                                <Input
                                  type="checkbox"
                                  name="tasks"
                                  value={rl}
                                  checked={temptasks[rl] || false}
                                  onChange={(e) => handleCheckboxChange(e, rl)}
                                  disabled={
                                    !(
                                      user.admin == 6 ||
                                      (user.personalnumber == reportData.personalnumberCreator &&
                                        reportData.status == 25)
                                    )
                                  }
                                />
                                {rl}
                              </h6>
                            ))
                        : ""}
                    </Col>
                  </Row>
                </FormGroup>
                {reportData.status == 25 || user.admin == "6" ? (
                  <>
                    <FormGroup>
                      <h6 style={{ fontWeight: "bold" }}>הצהרת מתמודד לקידום המקצועי</h6>
                      <Col
                        style={{
                          justifyContent: "right",
                          alignContent: "right",
                          marginTop: "1rem",
                          textAlign: "right",
                        }}
                      >
                        <h6 style={{}}>
                          <Input
                            type="checkbox"
                            name="tasks"
                            // value={data.declaration}
                            checked={reportData.declaration}
                            disabled={
                              !(
                                user.admin == 6 ||
                                (user.personalnumber == reportData.personalnumberCreator &&
                                  reportData.status == 25)
                              )
                            }

                            // onChange={() => setData({ ...data, declaration: !data.declaration })}
                          />
                          המתמודד לקידום מקצועי מכיר שההכשרה אינה מזכה בשעות לגמו"ש
                        </h6>
                      </Col>
                    </FormGroup>
                    <FormGroup>
                      <h5 style={{}}>חוות דעת והמלצות</h5>
                      <FormGroup>
                        {showFileRecomendation === false ? (
                          <MDButton
                            color="mekatnar"
                            variant="outlined"
                            onClick={getFilesRecomendation}
                          >
                            {reportData.recommandationFileId != ""
                              ? "לחץ לפתיחה"
                              : "אין קבצי חווד להורדה"}{" "}
                          </MDButton>
                        ) : (
                          <FormText variant="body2" color="mekatnar">
                            לחץ כדי להוריד
                          </FormText>
                        )}
                        {recomendationfilesFromDB &&
                          recomendationfilesFromDB.map((file, index) => (
                            <FormGroup>
                              <MDBox
                                bgColor="light"
                                borderRadius="lg"
                                opacity={5}
                                shadow="lg"
                                variant="contained"
                                p={1}
                              >
                                <MDAlert color="mekatnar">
                                  <MDButton
                                    dir="ltr"
                                    iconOnly
                                    variant="text"
                                    onClick={() =>
                                      openFileANewWindows(file.filePath, file.fileName)
                                    }
                                  >
                                    <Icon fontSize="small">download</Icon>&nbsp;
                                  </MDButton>
                                  <MDBox color="light">
                                    {/* <MDTypography variant="h6" color="light">{index}</MDTypography> */}
                                    <MDTypography variant="h6" color="white">
                                      {file.fileName}
                                    </MDTypography>
                                    <MDTypography variant="body2" color="white">
                                      {file.fileSize}
                                    </MDTypography>
                                  </MDBox>
                                </MDAlert>
                              </MDBox>
                            </FormGroup>
                          ))}
                      </FormGroup>
                    </FormGroup>
                    <FormGroup>
                      <Row
                        style={{
                          marginTop: "1rem",
                          marginBottom: "1rem",
                        }}
                      >
                        <Col
                          style={{
                            justifyContent: "right",
                            alignContent: "right",
                            textAlign: "right",
                          }}
                        >
                          <h6 style={{}}>חוות דעת מפקד (רס"ן ומעלה)</h6>
                          <Input
                            placeholder='חוות דעת מפקד (רס"ן ומעלה)'
                            type="textarea"
                            name="recommandation"
                            value={reportData.recommandation}
                            onChange={handleChange}
                            disabled={
                              !(
                                user.admin == 6 ||
                                (user.personalnumber == reportData.personalnumberCreator &&
                                  reportData.status == 25)
                              )
                            }
                          />
                        </Col>
                      </Row>
                      <Row
                        style={{
                          marginTop: "1rem",
                          marginBottom: "1rem",
                        }}
                      >
                        <h6
                          style={{
                            justifyContent: "center",
                            alignContent: "center",
                            textAlign: "center",
                          }}
                        >
                          פרטי ממליץ הבקשה (רס"ן ומעלה)
                        </h6>
                        <Col
                          style={{
                            justifyContent: "right",
                            alignContent: "right",
                            textAlign: "right",
                          }}
                        >
                          <h6 style={{}}>מספר אישי</h6>
                          <Input
                            placeholder="מספר אישי"
                            type="string"
                            name="signaturePersonalnumber"
                            value={reportData.signaturePersonalnumber}
                            onChange={handleChange}
                            disabled={
                              !(
                                user.admin == 6 ||
                                (user.personalnumber == reportData.personalnumberCreator &&
                                  reportData.status == 25)
                              )
                            }
                          />
                        </Col>
                        <Col
                          style={{
                            justifyContent: "right",
                            alignContent: "right",
                            textAlign: "right",
                          }}
                        >
                          <h6 style={{}}>דרגה</h6>
                          <Input
                            placeholder="דרגה"
                            type="string"
                            name="signatureRank"
                            value={reportData.signatureRank}
                            onChange={handleChange}
                            disabled={
                              !(
                                user.admin == 6 ||
                                (user.personalnumber == reportData.personalnumberCreator &&
                                  reportData.status == 25)
                              )
                            }

                            // helperText='רס"ן ומעלה'
                          />
                        </Col>
                        <Col
                          style={{
                            justifyContent: "right",
                            alignContent: "right",
                            textAlign: "right",
                          }}
                        >
                          <h6 style={{}}>שם מלא</h6>
                          <Input
                            placeholder="שם מלא "
                            type="string"
                            name="signatureName"
                            value={reportData.signatureName}
                            onChange={handleChange}
                            disabled={
                              !(
                                user.admin == 6 ||
                                (user.personalnumber == reportData.personalnumberCreator &&
                                  reportData.status == 25)
                              )
                            }
                          />
                        </Col>
                        <Col
                          style={{
                            justifyContent: "right",
                            alignContent: "right",
                            textAlign: "right",
                          }}
                        >
                          <h6 style={{}}>תפקיד</h6>
                          <Input
                            placeholder="תפקיד"
                            type="string"
                            name="signatureRole"
                            value={reportData.signatureRole}
                            onChange={handleChange}
                            disabled={
                              !(
                                user.admin == 6 ||
                                (user.personalnumber == reportData.personalnumberCreator &&
                                  reportData.status == 25)
                              )
                            }
                          />
                        </Col>
                      </Row>
                      <Row
                        style={{
                          marginTop: "1rem",
                          marginBottom: "1rem",
                        }}
                      >
                        <Col
                          style={{
                            justifyContent: "right",
                            alignContent: "right",
                            textAlign: "right",
                            marginTop: "1rem",
                          }}
                        >
                          <h6 style={{}}>מסמכים נוספים</h6>
                          <FormGroup>
                            {showFileExtra === false ? (
                              <MDButton color="mekatnar" variant="outlined" onClick={getFilesExtra}>
                                {reportData.files?.length != 0
                                  ? "לחץ לפתיחה"
                                  : "אין קבצי חווד להורדה"}{" "}
                              </MDButton>
                            ) : (
                              <FormText variant="body2" color="mekatnar">
                                לחץ כדי להוריד
                              </FormText>
                            )}
                            {extraFilesFromDB &&
                              extraFilesFromDB.map((file, index) => (
                                <FormGroup>
                                  <MDBox
                                    bgColor="light"
                                    borderRadius="lg"
                                    opacity={5}
                                    shadow="lg"
                                    variant="contained"
                                    p={1}
                                  >
                                    <MDAlert color="mekatnar">
                                      <MDButton
                                        dir="ltr"
                                        iconOnly
                                        variant="text"
                                        onClick={() =>
                                          openFileANewWindows(file.filePath, file.fileName)
                                        }
                                      >
                                        <Icon fontSize="small">download</Icon>&nbsp;
                                      </MDButton>
                                      <MDBox color="light">
                                        {/* <MDTypography variant="h6" color="light">{index}</MDTypography> */}
                                        <MDTypography variant="h6" color="white">
                                          {file.fileName}
                                        </MDTypography>
                                        <MDTypography variant="body2" color="white">
                                          {file.fileSize}
                                        </MDTypography>
                                      </MDBox>
                                    </MDAlert>
                                  </MDBox>
                                </FormGroup>
                              ))}
                          </FormGroup>
                        </Col>
                      </Row>
                    </FormGroup>
                  </>
                ) : (
                  ""
                )}
                <MDBox
                  sx={{
                    justifyContent: "center",
                    alignContent: "center",
                    textAlign: "center",
                  }}
                  my={2}
                >
                  <MDTypography
                    alignItems="center"
                    component="h1"
                    color="mekatnar"
                    fontWeight="medium"
                  >
                    התייחסות בה"ד 20{" "}
                  </MDTypography>
                </MDBox>
                <FormGroup>
                  <Row
                    style={{
                      marginTop: "1rem",
                      marginBottom: "1rem",
                    }}
                  >
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>עמידה בקריטריונים</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        id="standInCritia"
                        name="standInCritia"
                        type="select"
                        value={reportData.standInCritia}
                        onChange={handleChange}
                        // disabled={
                        //   !(user.admin == 0 || user.admin == 1 || user.admin == 2) ||
                        //   reportData.status != 25
                        // }
                        disabled={isDisabled("standInCritia", reportData.status)}
                      >
                        <option disabled defult value="">
                          בחר
                        </option>
                        <option defult value="true">
                          עומד בקריטריונים{" "}
                        </option>
                        <option defult value="false">
                          לא עומד בקריטריונים
                        </option>
                      </Input>
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>תאריך זימון</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="appointmentDate"
                        type="date"
                        min={new Date().toISOString().split("T")[0]}
                        value={
                          reportData.appointmentDate != null
                            ? reportData.appointmentDate?.split("T")[0]
                            : reportData.appointmentDate
                        }
                        onChange={handleChange}
                        // disabled={
                        //   !(user.admin == 0 || user.admin == 1 || user.admin == 2) ||
                        //   reportData.status == 100 ||
                        //   reportData.status == 888 ||
                        //   reportData.status == 999
                        // }
                        disabled={isDisabled("appointmentDate", reportData.status)}
                      />
                    </Col>
                    <Row
                      style={{
                        marginTop: "1rem",
                        marginBottom: "1rem",
                      }}
                    >
                      <Col
                        style={{
                          justifyContent: "right",
                          alignContent: "right",
                          marginTop: "1rem",
                          textAlign: "right",
                        }}
                      >
                        {/* TODO-add by array from aggregation */}
                        <h6 style={{}}>ביצוע מטלות</h6>
                        {requiredTasksArray?.map((rl) => (
                          <h6 style={{}}>
                            <Input
                              type="checkbox"
                              name="requiredTasks"
                              value={rl}
                              checked={reportData.requiredTasks?.includes(rl) || false}
                              onChange={(e) => handleCheckboxChange(e, rl)}
                              // disabled={
                              //   !(user.admin == 0 || user.admin == 1 || user.admin == 2) ||
                              //   reportData.status != 25
                              // }
                              disabled={
                                isDisabled("requiredTasks", reportData.status) ||
                                reportData.standInCritia != "true"
                              }
                            />
                            {rl}
                          </h6>
                        ))}
                      </Col>
                    </Row>
                  </Row>
                  <Row
                    style={{
                      marginTop: "1rem",
                      marginBottom: "1rem",
                    }}
                  >
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>הערות</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="note"
                        type="textarea"
                        value={reportData.note}
                        onChange={handleChange}
                        // disabled={
                        //   !(user.admin == 0 || user.admin == 1 || user.admin == 2) ||
                        //   reportData.status != 25
                        // }
                        disabled={isDisabled("note", reportData.status)}
                      />
                    </Col>
                  </Row>
                </FormGroup>
                {(reportData.status == 75 ||
                  reportData.status == 85 ||
                  reportData.status == 100 ||
                  reportData.status == 999) &&
                  reportData.standInCritia == "true" && (
                    <>
                      <MDBox
                        sx={{
                          justifyContent: "center",
                          alignContent: "center",
                          textAlign: "center",
                        }}
                        my={2}
                      >
                        <MDTypography
                          alignItems="center"
                          component="h1"
                          color="mekatnar"
                          fontWeight="medium"
                        >
                          ניהול הסמכת מתמודד לקידום מקצועי 'חרבות ברזל'{" "}
                        </MDTypography>
                      </MDBox>
                      <FormGroup>
                        <Row
                          style={{
                            marginTop: "1rem",
                            marginBottom: "1rem",
                          }}
                          my={2}
                        >
                          <MDBox
                            sx={{
                              justifyContent: "center",
                              alignContent: "center",
                              textAlign: "center",
                            }}
                            my={2}
                          >
                            <h6 style={{ fontWeight: "bold" }}>השלמת מטלות נדרשות </h6>{" "}
                          </MDBox>
                          <Col
                            style={{
                              justifyContent: "right",
                              alignContent: "right",
                              textAlign: "right",
                            }}
                          >
                            <h6 style={{}}>מבחן בטיחות</h6>
                            <Input
                              // placeholder={textPlaceHolderInputs[5]}
                              name="doneSafetyTest"
                              id="doneSafetyTest"
                              type="select"
                              value={reportData.doneSafetyTest}
                              onChange={handleChange}
                              disabled={isDisabled("doneSafetyTest", reportData.status)}
                            >
                              <option defult value="">
                                בחר
                              </option>
                              <option defult value="done">
                                ביצע
                              </option>
                              <option defult value="notDone">
                                לא ביצע
                              </option>
                              <option defult value="irrelevant">
                                לא רלוונטי
                              </option>
                            </Input>
                          </Col>
                          <Col
                            style={{
                              justifyContent: "right",
                              alignContent: "right",
                              textAlign: "right",
                            }}
                          >
                            <h6 style={{}}>מבחן מעשי</h6>
                            <Input
                              // placeholder={textPlaceHolderInputs[5]}
                              name="donePracticalTest"
                              id="donePracticalTest"
                              type="select"
                              value={reportData.donePracticalTest}
                              onChange={handleChange}
                              // disabled={!(user.admin == 0 || user.admin == 1)}
                              disabled={isDisabled("donePracticalTest", reportData.status)}
                            >
                              <option disabled defult value="">
                                בחר
                              </option>
                              <option defult value="done">
                                ביצע
                              </option>
                              <option defult value="notDone">
                                לא ביצע
                              </option>
                              <option defult value="irrelevant">
                                לא רלוונטי
                              </option>
                            </Input>
                          </Col>
                          <Col
                            style={{
                              justifyContent: "right",
                              alignContent: "right",
                              textAlign: "right",
                            }}
                          >
                            <h6 style={{}}>מבחן עיוני</h6>
                            <Input
                              // placeholder={textPlaceHolderInputs[5]}
                              name="doneTheoreticTest"
                              id="doneTheoreticTest"
                              type="select"
                              value={reportData.doneTheoreticTest}
                              onChange={handleChange}
                              disabled={isDisabled("doneTheoreticTest", reportData.status)}
                              // disabled={!(user.admin == 0 || user.admin == 1)}
                            >
                              <option disabled defult value="">
                                בחר
                              </option>
                              <option defult value="done">
                                ביצע
                              </option>
                              <option defult value="notDone">
                                לא ביצע
                              </option>
                              <option defult value="irrelevant">
                                לא רלוונטי
                              </option>
                            </Input>
                          </Col>
                        </Row>
                      </FormGroup>
                      <FormGroup>
                        <Row
                          style={{
                            marginTop: "1rem",
                            marginBottom: "1rem",
                          }}
                        >
                          <Col
                            style={{
                              justifyContent: "center",
                              alignContent: "center",
                              textAlign: "center",
                            }}
                          >
                            <h6 style={{ fontWeight: "bold" }}>סטטוס הסמכה</h6>
                            <Input
                              // placeholder={textPlaceHolderInputs[5]}
                              name="isQualified"
                              id="isQualified"
                              type="select"
                              value={reportData.isQualified}
                              onChange={handleChange}
                              // disabled={!(user.admin == 0 || user.admin == 1)}
                              disabled={isDisabled("isQualified", reportData.status)}
                            >
                              <option disabled defult value="">
                                בחר
                              </option>
                              <option defult value="true">
                                הוסמך{" "}
                              </option>
                              <option defult value="false">
                                לא הוסמך{" "}
                              </option>
                            </Input>
                          </Col>
                        </Row>
                      </FormGroup>
                    </>
                  )}
                <FormGroup>
                  <Row
                    style={{
                      marginTop: "1rem",
                      marginBottom: "1rem",
                    }}
                  >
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

        {requestFormDB()}
      </MDBox>
      <Footer />
      <Outlet />
    </DashboardLayout>
  );
}
