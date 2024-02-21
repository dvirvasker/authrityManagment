/* eslint-disable no-param-reassign */
/* eslint-disable eqeqeq */
/* eslint-disable no-nested-ternary */
/* eslint-disable camelcase */
/* eslint-disable prefer-destructuring */
/* eslint-disable no-plusplus */
/* eslint-disable no-underscore-dangle */
/* eslint-disable no-console */
/* eslint-disable no-unused-vars */
/* eslint-disable react/jsx-no-useless-fragment */
/* eslint-disable react/prop-types */
/* eslint-disable react/function-component-definition */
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

// @mui material components
import Icon from "@mui/material/Icon";

// Material Dashboard 2 React components
import MDBadge from "components/MDBadge";
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
// import MDAvatar from "components/MDAvatar";
import axios from "axios";
import MDButton from "components/MDButton";
import MDProgress from "components/MDProgress";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

// user and auth import
import { HDate } from "@hebcal/core";
import { authenticate, isAuthenticated, signin } from "auth/index";

const { user } = isAuthenticated();
// Images
// import LogoAsana from "assets/images/small-logos/logo-asana.svg";
// import logoGithub from "assets/images/small-logos/github.svg";
// import logoAtlassian from "assets/images/small-logos/logo-atlassian.svg";
// import logoSlack from "assets/images/small-logos/logo-slack.svg";
// import logoSpotify from "assets/images/small-logos/logo-spotify.svg";
// import logoInvesion from "assets/images/small-logos/logo-invision.svg";

// export default function data(merhavAmlah, typetakala, sourceHoliya, urgents, statusre, typeclass) {

export default function data(
  requestType,
  pikods,
  ogda,
  hativa,
  gdod,
  frame,
  professions,
  statusre,
  titleTable
) {
  // const Project = ({ image, name }) => (
  //   <MDBox display="flex" alignItems="center" lineHeight={1}>
  //     <MDAvatar src={image} name={name} size="sm" variant="rounded" />
  //     <MDTypography display="block" variant="button" fontWeight="medium" ml={1} lineHeight={1}>
  //       {name}
  //     </MDTypography>
  //   </MDBox>
  // );
  const params = useParams();

  const [isError, setIsError] = useState(false);
  const [requestDB, setRequestDB] = useState([]);
  const [originaldata, setOriginaldata] = useState([]);

  const [bankData, setBankData] = useState({});
  const [pikodss, setPikods] = useState([]);
  const [ogdas, setOgdas] = useState([]);
  const [hativas, setHativas] = useState([]);
  const [gdods, setGdods] = useState([]);

  // const [relationshipsDB, setRelationshipsDB] = useState([]);
  // const [ranks, setRanks] = useState([]);
  // const [familyStatus, setFamilyStatus] = useState([]);
  // const [forces, setForces] = useState([]);
  // const [typeService, setTypeService] = useState([]);
  // const [professions, setProfession] = useState([]);
  // const [minoritys, setMinority] = useState([]);
  // const [mainFall, setMainFall] = useState([]);
  // const [cemeterys, setCemetery] = useState([]);

  // const [pikods, setPikods] = useState([]);
  // const [ogdas, setOgdas] = useState([]);
  // const [hativas, setHativas] = useState([]);
  // const [gdods, setGdods] = useState([]);

  const [halals, setHalals] = useState([]);

  const filteruse = () => {
    const beforfilter = originaldata;
    // console.log(beforfilter);
    let filter1 = [];
    // console.log(pikods);
    if (pikods == "בחר" || pikods == undefined || pikods == "") {
      filter1 = beforfilter;
    } else {
      filter1 = beforfilter.filter((el) => el.pikodId == pikods);
    }

    let filter2 = [];
    // console.log(ogda);

    if (ogda == "בחר" || ogda == undefined || ogda == "") {
      filter2 = filter1;
    } else {
      filter2 = beforfilter.filter((el) => el.ogdaId == ogda);
    }

    let filter3 = [];
    // console.log(hativa);

    if (hativa == "בחר" || hativa == undefined || hativa == "") {
      filter3 = filter2;
    } else {
      filter3 = filter2.filter((el) => el.hativaId == hativa);
    }

    let filter4 = [];
    // console.log(gdod);

    if (gdod == "בחר" || gdod == undefined || gdod == "") {
      filter4 = filter3;
    } else {
      filter4 = filter3.filter((el) => el.gdodId == gdod);
    }

    let filter5 = [];

    filter5 =
      statusre === 0 || statusre.length === 0
        ? filter4
        : filter4.filter((order) => statusre.includes(order.status));

    let filter6 = [];

    // console.log(frame);
    // console.log(
    //   frame.frame == "בחר" || frame.frame == undefined || frame.frame == null || frame.frame == ""
    // );
    if (
      frame.frame == "בחר" ||
      frame.frame == undefined ||
      frame.frame == null ||
      frame.frame == ""
    ) {
      filter6 = filter5;
    } else {
      filter6 = filter5.filter((el) => el.professionId_n[0].frameId == frame.frame.id);
    }
    // console.log(filter6);

    let filter7 = [];

    // console.log(professions);
    // console.log(
    //   professions.professions == "בחר" ||
    //     professions.professions == undefined ||
    //     professions.professions == null ||
    //     professions.professions == ""
    // );
    if (
      professions.professions == "בחר" ||
      professions.professions == undefined ||
      professions.professions == null ||
      professions.professions == ""
    ) {
      filter7 = filter6;
    } else {
      filter7 = filter6.filter((el) => el.professionId == professions.professions.id);
    }
    // console.log(filter7);
    setRequestDB(filter7);
  };

  useEffect(async () => {
    filteruse();
  }, [pikods, ogda, hativa, gdod, professions, statusre]);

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

  useEffect(async () => {
    const familysIDarray = [];
    // console.log(`params.id ${params.id}`);
    let axiosStr = "http://localhost:5000/authrityManagmentAPI/Request/getRequestFullData";
    let axiosType = "get";
    if (
      requestType == "all" ||
      requestType == undefined ||
      requestType == "" ||
      requestType == null ||
      requestType.length == 0
    ) {
      if (user.admin == "4") {
        axiosStr = `http://localhost:5000/authrityManagmentAPI/Request/getRequestFullDataID/${user.personalnumber}`;
        axiosType = "get";
      } else if (user.admin == "1") {
        axiosStr = `http://localhost:5000/authrityManagmentAPI/Request/getRequestFullDataByFrame/${user.frame}`;
        axiosType = "get";
      } else {
        axiosStr = `http://localhost:5000/authrityManagmentAPI/Request/getRequestFullData`;
        axiosType = "get";
      }
    } else if (requestType.length != 0) {
      if (user.admin == "1") {
        axiosStr = `http://localhost:5000/authrityManagmentAPI/Request/getRequestFullDataByStatusByFrame/${user.frame}`;
        axiosType = "post";
      } else {
        axiosStr = `http://localhost:5000/authrityManagmentAPI/Request/getRequestFullDataByStatus`;
        axiosType = "post";
      }
    }
    console.log(axiosStr);
    console.log(requestType);
    if (axiosType === "post") {
      axios
        .post(axiosStr, { status: requestType })
        .then((response) => {
          if (Object.keys(bankData).length !== 0) {
            response.data.forEach((r) => {
              const gdodT = bankData.Unit_bank.gdods[r.gdodId];
              r.gdodName = gdodT.name;
              r.hativaId = gdodT.hativaId;
              const hativaT = bankData.Unit_bank.hativas[r.hativaId];
              r.hativaName = hativaT.name;
              r.ogdaId = hativaT.ogdaId;
              const ogdaT = bankData.Unit_bank.ogdas[r.ogdaId];
              r.ogdaName = ogdaT.name;
              r.pikodId = ogdaT.pikodId;
              const pikodT = bankData.Unit_bank.pikods[r.pikodId];
              r.pikodName = pikodT.name;
              // console.log(r);
            });
            // console.log(response.data);
            setRequestDB(response.data);
            setOriginaldata(response.data);
          }
        })
        .catch((error) => {
          console.log(error);
          setIsError(true);
        });
    } else if (axiosType === "get") {
      axios
        .get(axiosStr, { status: requestType })
        .then((response) => {
          if (Object.keys(bankData).length !== 0) {
            response.data.forEach((r) => {
              const gdodT = bankData.Unit_bank.gdods[r.gdodId];
              r.gdodName = gdodT.name;
              r.hativaId = gdodT.hativaId;
              const hativaT = bankData.Unit_bank.hativas[r.hativaId];
              r.hativaName = hativaT.name;
              r.ogdaId = hativaT.ogdaId;
              const ogdaT = bankData.Unit_bank.ogdas[r.ogdaId];
              r.ogdaName = ogdaT.name;
              r.pikodId = ogdaT.pikodId;
              const pikodT = bankData.Unit_bank.pikods[r.pikodId];
              r.pikodName = pikodT.name;
              // console.log(r);
            });
            // console.log(response.data);
            setRequestDB(response.data);
            setOriginaldata(response.data);
          }
        })
        .catch((error) => {
          console.log(error);
          setIsError(true);
        });
    }

    // axios
    //   .get(`http://localhost:5000/authrityManagmentAPI/relationship/`)
    //   .then((response) => {
    //     setRelationshipsDB(response.data);
    //     // console.log(response.data);
    //   })
    //   .catch((error) => {
    //     console.log(error);
    //   });

    // axios
    //   .get(`http://localhost:5000/authrityManagmentAPI/ranks/`)
    //   .then((response) => {
    //     setRanks(response.data);
    //     // console.log(response.data);
    //   })
    //   .catch((error) => {
    //     console.log(error);
    //   });

    // axios
    //   .get(`http://localhost:5000/authrityManagmentAPI/mainfalls`)
    //   .then((response) => {
    //     setMainFall(response.data);
    //     // console.log(response.data);
    //   })
    //   .catch((error) => {
    //     console.log(error);
    //   });

    // axios
    //   .get(`http://localhost:5000/authrityManagmentAPI/cemetery`)
    //   .then((response) => {
    //     setCemetery(response.data);
    //     // console.log(response.data);
    //   })
    //   .catch((error) => {
    //     console.log(error);
    //   });

    // axios
    //   .get(`http://localhost:5000/authrityManagmentAPI/Pikod/pikod`)
    //   .then((response) => {
    //     setPikods(response.data);
    //     // console.log(response.data);
    //   })
    //   .catch((error) => {
    //     console.log(error);
    //   });
  }, [bankData, requestType, titleTable]);

  const getname = (idnum, arr) => {
    for (let i = 0; i < arr.length; i++) {
      if (arr[i]._id === idnum) return arr[i].name;
    }
    return "";
  };
  const Progress = ({ color, value }) => (
    <MDBox display="flex" alignItems="center">
      <MDTypography variant="caption" color="text" fontWeight="medium">
        {value}%
      </MDTypography>
      <MDBox ml={0.5} width="9rem">
        <MDProgress variant="gradient" color={color} value={value} />
      </MDBox>
    </MDBox>
  );
  const options = {
    // weekday: 'long', // or 'short', 'narrow'
    year: "numeric",
    month: "numeric", // or 'short', 'narrow'
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    // second: 'numeric',
    // timeZoneName: 'short', // or 'long'
  };

  const dbRows = requestDB.map((cf, index) =>
    // console.log(cf.professionId_n);
    // console.log(cf);
    ({
      // updatedDate: new Date(cf.updatedAt).toLocaleDateString(undefined, options).split(", ")[0],
      requestID: cf.requestID,
      fullNameCreator: cf.fullNameCreator,
      firstName: cf.firstName,
      lastName: cf.lastName,
      personalnumberCreator: cf.personalnumberCreator,
      personalnumber: cf.personalnumber,
      gdod: cf.gdodName,
      ogda: cf.ogdaName,
      hativa: cf.hativaName,
      pikod: cf.pikodName,
      gdodid: cf.gdodId,
      ogdaid: cf.ogdaId,
      hativaid: cf.hativaId,
      pikodid: cf.pikodId,
      statusStr: getWorkStuts(cf.status)[0],
      professionId:
        user.admin == "1"
          ? cf.professionId_n
            ? cf.professionId_n.name
            : ""
          : cf.professionId_n.length > 0
          ? cf.professionId_n[0].name
          : "",
      stageId: cf.stageId_n.length > 0 ? cf.stageId_n[0].name : "",
      appointmentDate: cf.appointmentDate != null ? cf.appointmentDate.split("T")[0] : "",
      createdAt: cf.createdAt != null ? cf.createdAt.split("T")[0] : "",
      updatedAt: cf.updatedAt != null ? cf.updatedAt.split("T")[0] : "",
      status: (
        <>
          <MDTypography component="p" variant="caption" color="text" fontWeight="medium">
            {getWorkStuts(cf.status)[0]}
          </MDTypography>
          <Progress
            variant="gradient"
            color={getWorkStuts(cf.status)[1]}
            value={cf.status > 100 ? 100 : cf.status}
          />
        </>
      ),
      additionalInfo: (
        <Link to={`/Requests/${cf._id}`} key={cf._id}>
          <MDButton
            variant="gradient"
            color="mekatnar"
            circular="true"
            iconOnly="true"
            size="medium"
          >
            {user.admin === "0" || user.admin === "2" || user.admin === "4" ? (
              <Icon>edit</Icon>
            ) : (
              <Icon>info </Icon>
            )}
          </MDButton>
        </Link>
      ),
    })
  );
  // console.log(`isError ${isError}`);
  // הרשאת המשתמש.
  // 0 – קה"ד
  // 1 – מפקד מסגרת
  // 2 – מנחה הכשרות חילי
  // 3 – רמ"ד פיתוח המקצועיות
  // 4 – נציג יחידה

  return {
    //* the tables headers
    columns:
      requestType[0] == "50"
        ? [
            {
              Header: "מספר אסמכתא",
              accessor: "requestID",
              align: "center",
            },
            {
              Header: "מ.א. מתמודד לקידום מקצועי",
              accessor: "personalnumber",
              align: "center",
            },
            {
              Header: "שם פרטי מתמודד לקידום מקצועי",
              accessor: "firstName",
              align: "center",
            },
            {
              Header: "שם משפחה מתמודד לקידום מקצועי",
              accessor: "lastName",
              align: "center",
            },
            {
              Header: "פיקוד",
              accessor: "pikod",
              align: "center",
            },
            {
              Header: "אוגדה",
              accessor: "ogda",
              align: "center",
            },
            {
              Header: "חטיבה",
              accessor: "hativa",
              align: "center",
            },
            {
              Header: "גדוד",
              accessor: "gdod",
              align: "center",
            },
            {
              Header: "מקצוע מבוקש",
              accessor: "professionId",
              align: "center",
            },
            {
              Header: "שלב מקצועי מבוקש",
              accessor: "stageId",
              align: "center",
            },
            // {
            //   Header: "סטטוס הבקשה",
            //   accessor: "status",
            //   align: "center",
            // },
            {
              Header: "תאריך זימון",
              accessor: "appointmentDate",
              align: "center",
            },
            {
              Header: "עריכה",
              accessor: "additionalInfo",
              align: "center",
            },
          ]
        : user.admin === "0" || user.admin === "1" || user.admin === "2" || user.admin === "4"
        ? [
            {
              Header: "מספר אסמכתא",
              accessor: "requestID",
              align: "center",
            },
            {
              Header: "מ.א. מתמודד לקידום מקצועי",
              accessor: "personalnumber",
              align: "center",
            },
            {
              Header: "שם פרטי מתמודד לקידום מקצועי",
              accessor: "firstName",
              align: "center",
            },
            {
              Header: "שם משפחה מתמודד לקידום מקצועי",
              accessor: "lastName",
              align: "center",
            },
            {
              Header: "פיקוד",
              accessor: "pikod",
              align: "center",
            },
            {
              Header: "אוגדה",
              accessor: "ogda",
              align: "center",
            },
            {
              Header: "חטיבה",
              accessor: "hativa",
              align: "center",
            },
            {
              Header: "גדוד",
              accessor: "gdod",
              align: "center",
            },
            {
              Header: "מקצוע מבוקש",
              accessor: "professionId",
              align: "center",
            },
            {
              Header: "שלב מקצועי מבוקש",
              accessor: "stageId",
              align: "center",
            },
            {
              Header: "סטטוס הבקשה",
              accessor: "status",
              align: "center",
            },
            // {
            //   Header: "תאריך זימון",
            //   accessor: "appointmentDate",
            //   align: "center",
            // },
            {
              Header: "עריכה",
              accessor: "additionalInfo",
              align: "center",
            },
          ]
        : [
            {
              Header: "מספר אסמכתא",
              accessor: "requestID",
              align: "center",
            },
            {
              Header: "מ.א. מתמודד לקידום מקצועי",
              accessor: "personalnumber",
              align: "center",
            },
            {
              Header: "שם פרטי מתמודד לקידום מקצועי",
              accessor: "firstName",
              align: "center",
            },
            {
              Header: "שם משפחה מתמודד לקידום מקצועי",
              accessor: "lastName",
              align: "center",
            },
            {
              Header: "פיקוד",
              accessor: "pikod",
              align: "center",
            },
            {
              Header: "אוגדה",
              accessor: "ogda",
              align: "center",
            },
            {
              Header: "חטיבה",
              accessor: "hativa",
              align: "center",
            },
            {
              Header: "גדוד",
              accessor: "gdod",
              align: "center",
            },
            {
              Header: "מקצוע מבוקש",
              accessor: "professionId",
              align: "center",
            },
            {
              Header: "שלב מקצועי מבוקש",
              accessor: "stageId",
              align: "center",
            },
            {
              Header: "סטטוס הבקשה",
              accessor: "status",
              align: "center",
            },
            {
              Header: "תאריך זימון",
              accessor: "appointmentDate",
              align: "center",
            },
            {
              Header: "פרטים נוספים",
              accessor: "additionalInfo",
              align: "center",
            },
          ],

    rows: dbRows,
    dbError: isError,
    setDBerror: setIsError,
  };
}
