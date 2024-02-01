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
export default function data(letterReciver, giftReciver, visitWanted, dead, viewType, halalID) {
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

    if (letterReciver === "בחר" || letterReciver === undefined) {
      filter1 = beforfilter;
    } else if (letterReciver === "true") {
      filter1 = beforfilter.filter((el) => el.letterReciver === true);
    } else if (letterReciver === "false") {
      filter1 = beforfilter.filter((el) => el.letterReciver === false);
    }

    let filter2 = [];

    if (giftReciver === "בחר" || giftReciver === undefined) {
      filter2 = filter1;
    } else if (giftReciver === "true") {
      filter2 = filter1.filter((el) => el.giftReciver === true);
    } else if (giftReciver === "false") {
      filter2 = filter1.filter((el) => el.giftReciver === false);
    }

    let filter3 = [];

    if (visitWanted === "בחר" || visitWanted === undefined) {
      filter3 = filter2;
    } else if (visitWanted === "true") {
      filter3 = filter2.filter((el) => el.visitWanted === true);
    } else if (visitWanted === "false") {
      filter3 = filter2.filter((el) => el.visitWanted === false);
    }

    let filter4 = [];

    if (dead === "בחר" || dead === undefined) {
      filter4 = filter3;
    } else if (dead === "true") {
      filter4 = filter3.filter((el) => el.dead === true);
    } else if (dead === "false") {
      filter4 = filter3.filter((el) => el.dead === false);
    }

    // let filter5 = [];

    // if (statusre.status === "בחר" || statusre.status === undefined) {
    //   filter5 = filter4;
    // } else if (statusre.status === "5") {
    //   filter5 = filter4.filter((el) => el.status === 5);
    // } else if (statusre.status === "15") {
    //   filter5 = filter4.filter((el) => el.status === 15);
    // } else if (statusre.status === "25") {
    //   filter5 = filter4.filter((el) => el.status === 25);
    // } else if (statusre.status === "50") {
    //   filter5 = filter4.filter((el) => el.status === 50);
    // } else if (statusre.status === "75") {
    //   filter5 = filter4.filter((el) => el.status === 75);
    // } else if (statusre.status === "100") {
    //   filter5 = filter4.filter((el) => el.status === 100);
    // } else if (statusre.status === "888") {
    //   filter5 = filter4.filter((el) => el.status === 888);
    // } else if (statusre.status === "999") {
    //   filter5 = filter4.filter((el) => el.status === 999);
    // }

    // let filter6 = [];

    // if (typeclass.classReport === "בחר" || typeclass.classReport === undefined) {
    //   filter6 = filter5;
    // } else {
    //   filter6 = filter5.filter((el) => el.classReport === typeclass.classReport.id);
    // }

    setRequestDB(filter4);
  };

  useEffect(async () => {
    filteruse();
  }, [letterReciver, giftReciver, visitWanted, dead]);

  useEffect(async () => {
    let familysIDarray = [];
    // console.log(`params.id ${params.id}`);
    let axiosStr = "http://localhost:5000/authrityManagmentAPI/CasualtiesFamily/";
    if (viewType === "All") {
      axiosStr = "http://localhost:5000/authrityManagmentAPI/CasualtiesFamily/";
    } else if (viewType === "SoldiersKeva") {
      axiosStr = `http://localhost:5000/authrityManagmentAPI/CasualtiesFamily/findBySoldiersKeva/${params.id}`;
    } else if (viewType === "Halal") {
      axiosStr = `http://localhost:5000/authrityManagmentAPI/CasualtiesFamily/findByCasualtiesID/${params.id}`;
    }
    // console.log(`axiosStr ${axiosStr}`);
    axios
      .get(axiosStr)
      .then((response) => {
        familysIDarray = response.data.map((cf) => cf._id);
        axios
          .post(
            `http://localhost:5000/authrityManagmentAPI/CasualtiesFamily/getCasualtiesFamilyTableV`,
            familysIDarray
          )
          .then((r) => {
            console.log(r.data);
            setRequestDB(r.data);
            setOriginaldata(r.data);
          })
          .catch((error) => {
            console.log(error);
            setIsError(true);
          });
        // console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
        setIsError(true);
      });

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
  }, []);

  const getname = (idnum, arr) => {
    for (let i = 0; i < arr.length; i++) {
      if (arr[i]._id === idnum) return arr[i].name;
    }
    return "";
  };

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
    // console.log("currentHalal");
    // console.log(cf);
    ({
      // project: <Project image={LogoAsana} name="Asana" />,
      updatedDate: new Date(cf.updatedAt).toLocaleDateString(undefined, options).split(", ")[0],

      name_halal: cf.halal[0].name,
      personalnumber_halal: cf.halal[0].personalnumber,
      idnum_halal: cf.halal[0].idnum,
      rank_halal: cf.halal[0].rankD.length > 0 ? cf.halal[0].rankD[0].name : "",
      lastname_halal: cf.halal[0].lastname,
      pikod_halal: cf.halal[0].pikodD.length > 0 ? cf.halal[0].pikodD[0].name : "",
      pikod_kashak_halal:
        cf.halal[0].pikod_kashakD.length > 0 ? cf.halal[0].pikod_kashakD[0].name : "",
      date_death_halal: cf.halal[0].date_death,
      date_death_heb_halal:
        cf.halal[0].day_death_hebD.length > 0 &&
        cf.halal[0].month_death_hebD.length > 0 &&
        cf.halal[0].year_death_hebD.length > 0
          ? `${cf.halal[0].day_death_hebD[0].name} ${cf.halal[0].month_death_hebD[0].name} ${cf.halal[0].year_death_hebD[0].name}`
          : "",
      what_happend_halal:
        cf.halal[0].what_happendD.length > 0 ? cf.halal[0].what_happendD[0].name : "",
      Description_death_halal: cf.halal[0].Description_death,
      cemetery_halal: cf.halal[0].cemeteryD.length > 0 ? cf.halal[0].cemeteryD[0].name : "",
      plot_halal: cf.halal[0].plot,
      row_halal: cf.halal[0].row,
      grave_halal: cf.halal[0].grave,

      casualtiesInfo: `${cf.halal[0].name} ${cf.halal[0].lastname} - ${cf.halal[0].personalnumber}`,
      kevaInfo:
        cf.keva.length > 0
          ? `${cf.keva[0].firstName} ${cf.keva[0].lastName} - ${cf.keva[0].personalnumber}`
          : "",

      idNumber: cf.idNumber,

      relationship: cf.relationshipD.length > 0 ? cf.relationshipD[0].name : "",

      firstName: cf.firstName,
      lastName: cf.lastName,

      address: cf.address,
      city: cf.city,

      phoneNumber: cf.phoneNumber,
      phoneNumber2: cf.phoneNumber2,

      letterReciver_b: (
        <MDBadge
          badgeContent={cf.letterReciver ? "כן" : "לא"}
          color={cf.letterReciver ? "success" : "error"}
          variant="contained"
          container
        />
      ),
      giftReciver_b: (
        <MDBadge
          badgeContent={cf.giftReciver ? "כן" : "לא"}
          color={cf.giftReciver ? "success" : "error"}
          variant="contained"
          container
        />
      ),
      visitWanted_b: (
        <MDBadge
          badgeContent={cf.visitWanted ? "כן" : "לא"}
          color={cf.visitWanted ? "success" : "error"}
          variant="contained"
          container
        />
      ),
      dead_b: (
        <MDBadge
          badgeContent={cf.dead ? "כן" : "לא"}
          color={cf.dead ? "success" : "error"}
          variant="contained"
          container
        />
      ),

      letterReciver: cf.letterReciver ? "כן" : "לא",
      giftReciver: cf.giftReciver ? "כן" : "לא",
      visitWanted: cf.visitWanted ? "כן" : "לא",
      dead: cf.dead ? "כן" : "לא",

      note: cf.note,

      additionalInfo: (
        <Link to={`/casualtiesFamily/profile/${cf._id}`} key={cf._id}>
          <MDButton
            variant="gradient"
            color="mekatnar"
            circular="true"
            iconOnly="true"
            size="medium"
          >
            <Icon>edit</Icon>
          </MDButton>
        </Link>
      ),
    })
  );
  // console.log(`isError ${isError}`);
  return {
    //* the tables headers
    columns:
      viewType === "Halal"
        ? [
            { Header: "מספר זהות", accessor: "idNumber", align: "center" },
            { Header: "קירבה", accessor: "relationship", align: "center" },
            { Header: "שם פרטי", accessor: "firstName", align: "center" },
            {
              Header: "שם משפחה",
              accessor: "lastName",
              align: "center",
            },
            {
              Header: "כתובת",
              accessor: "address",
              align: "center",
            },
            {
              Header: "עיר",
              accessor: "city",
              align: "center",
            },
            {
              Header: "טלפון",
              accessor: "phoneNumber",
              align: "center",
            },
            {
              Header: "טלפון נוסף",
              accessor: "phoneNumber2",
              align: "center",
            },
            {
              Header: "מקבל מכתב",
              accessor: "letterReciver_b",
              align: "center",
            },
            {
              Header: "זכאי לשי",
              accessor: "giftReciver_b",
              align: "center",
            },
            {
              Header: "מעוניין בביקור",
              accessor: "visitWanted_b",
              align: "center",
            },
            {
              Header: "נפטר",
              accessor: "dead_b",
              align: "center",
            },
            { Header: "פרטי קשר הקבע", accessor: "kevaInfo", align: "center" },
            {
              Header: "תאריך עדכון",
              accessor: "updatedDate",
              align: "center",
            },
            {
              Header: "עריכה",
              accessor: "additionalInfo",
              align: "center",
            },
          ]
        : viewType === "SoldiersKeva"
        ? [
            { Header: "מספר זהות", accessor: "idNumber", align: "center" },
            { Header: "פרטי החלל", accessor: "casualtiesInfo", align: "center" },
            { Header: "קירבה", accessor: "relationship", align: "center" },
            { Header: "שם פרטי", accessor: "firstName", align: "center" },
            {
              Header: "שם משפחה",
              accessor: "lastName",
              align: "center",
            },
            {
              Header: "כתובת",
              accessor: "address",
              align: "center",
            },
            {
              Header: "עיר",
              accessor: "city",
              align: "center",
            },
            {
              Header: "טלפון",
              accessor: "phoneNumber",
              align: "center",
            },
            {
              Header: "טלפון נוסף",
              accessor: "phoneNumber2",
              align: "center",
            },
            {
              Header: "מקבל מכתב",
              accessor: "letterReciver_b",
              align: "center",
            },
            {
              Header: "זכאי לשי",
              accessor: "giftReciver_b",
              align: "center",
            },
            {
              Header: "מעוניין בביקור",
              accessor: "visitWanted_b",
              align: "center",
            },
            {
              Header: "נפטר",
              accessor: "dead_b",
              align: "center",
            },
            {
              Header: "הערות",
              accessor: "note",
              align: "center",
            },
            // {
            //   Header: "תאריך עדכון",
            //   accessor: "updatedDate",
            //   align: "center",
            // },
          ]
        : [
            { Header: "מספר זהות", accessor: "idNumber", align: "center" },
            { Header: "פרטי החלל", accessor: "casualtiesInfo", align: "center" },
            { Header: "פרטי קשר הקבע", accessor: "kevaInfo", align: "center" },
            { Header: "קירבה", accessor: "relationship", align: "center" },
            { Header: "שם פרטי", accessor: "firstName", align: "center" },
            {
              Header: "שם משפחה",
              accessor: "lastName",
              align: "center",
            },
            {
              Header: "כתובת",
              accessor: "address",
              align: "center",
            },
            {
              Header: "עיר",
              accessor: "city",
              align: "center",
            },
            {
              Header: "טלפון",
              accessor: "phoneNumber",
              align: "center",
            },
            {
              Header: "טלפון נוסף",
              accessor: "phoneNumber2",
              align: "center",
            },
            {
              Header: "מקבל מכתב",
              accessor: "letterReciver_b",
              align: "center",
            },
            {
              Header: "זכאי לשי",
              accessor: "giftReciver_b",
              align: "center",
            },
            {
              Header: "מעוניין בביקור",
              accessor: "visitWanted_b",
              align: "center",
            },
            {
              Header: "נפטר",
              accessor: "dead_b",
              align: "center",
            },
            {
              Header: "הערות",
              accessor: "note",
              align: "center",
            },
            // {
            //   Header: "תאריך עדכון",
            //   accessor: "updatedDate",
            //   align: "center",
            // },
          ],

    rows: dbRows,
    dbError: isError,
    setDBerror: setIsError,
  };
}
