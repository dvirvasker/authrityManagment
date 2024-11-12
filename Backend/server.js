/* eslint-disable spaced-comment */
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const mongoose = require("mongoose");
const ejs = require("ejs");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");
const path = require("path");

// ! --------------- nodemailer --------------------

const nodemailer = require("nodemailer");
const hbs = require("nodemailer-express-handlebars");

const viewPath = path.resolve(__dirname, "./templates/views/");
const partialsPath = path.resolve(__dirname, "./templates/partials");

// ! -----------------------------------
require("dotenv").config();

//app config
const app = express();
const port = process.env.PORT || 5000;
app.set("view engine", "ejs");

app.use(cors());
app.use(bodyParser.json());
app.use(express.json());
// !
app.use(morgan("dev"));
app.use(cookieParser());
// !
app.use("/uploads", express.static("uploads")); // to acsses the uploades folder in the server
// Configure Mongo
// const dbUrl = "mongodb://localhost/HozlaDB";
const dbUrl = process.env.DB_URL;

// Connect to Mongo with Mongoose
// Connect to Mongo with Mongoose
mongoose
  .connect(dbUrl, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    // useCreateIndex: true,
  })
  .then(() =>
    console.log("MongoDB database connection established successfully")
  )
  .catch((err) => console.log(err));

//user routes
const authRoutes = require("./routes/authentication/auth");
const userRoutes = require("./routes/authentication/users");
app.use("/authrityManagmentAPI", authRoutes);
app.use("/authrityManagmentAPI", userRoutes);

// const Pikod = require("./routes/units/pikod");
// app.use("/authrityManagmentAPI/Pikod", Pikod);

// const Ogda = require("./routes/units/ogda");
// app.use("/authrityManagmentAPI/Ogda", Ogda);

// const Hativa = require("./routes/units/hativa");
// app.use("/authrityManagmentAPI/Hativa", Hativa);

// const Gdod = require("./routes/units/gdod");
// app.use("/authrityManagmentAPI/Gdod", Gdod);

const Profession = require("./routes/professions/professions");
app.use("/authrityManagmentAPI/Profession", Profession);

const ExistingProfession = require("./routes/professions/existingProfessions");
app.use("/authrityManagmentAPI/ExistingProfession", ExistingProfession);

const Frame = require("./routes/frames/frames");
app.use("/authrityManagmentAPI/Frame", Frame);

const Stage = require("./routes/stages/stages");
app.use("/authrityManagmentAPI/Stage", Stage);

const Request = require("./routes/requests/requests");
app.use("/authrityManagmentAPI/Request", Request);

const SystemCanEdit = require("./routes/AdminCanEdit/canEditSystem");
app.use("/authrityManagmentAPI/System", SystemCanEdit);

//* file uploader Routes
// upload files
const fileuploaderRoutes = require("./routes/fileuploader/fileuploader");
app.use("/authrityManagmentAPI", fileuploaderRoutes);

const Gdod = require("./models/units/gdod");
const Hativa = require("./models/units/hativa");
const Ogda = require("./models/units/ogda");
const Pikod = require("./models/units/pikod");

const Magad = require("./models/magads/magad");
const Magadal = require("./models/magads/magadal");
const Makat = require("./models/magads/makat");
const Mkabaz = require("./models/magads/mkabaz");

const { getMagadTree } = require("./on_run_req/getMagadal");
const { getUnitTree } = require("./on_run_req/getUnitTree");
const { getUser1user2Mails } = require("./controllers/requests/requests");
const { getEmilLusertype } = require("./controllers/authentication/user");

let Magadal_bank = {};
let Unit_bank = {};
const getMagadal_bank = async () => {
  const res = await getMagadTree();
  // console.log(res);
  return res;
};

const getUnit_bank = async () => {
  const res = await getUnitTree();
  // console.log(res);
  return res;
};

async function getBanks() {
  [Magadal_bank, Unit_bank] = await Promise.all([
    getMagadal_bank(),
    getUnit_bank(),
  ]);
}
getBanks().then(() => {
  console.log(Magadal_bank);
  console.log(Unit_bank);
});

app.get("/api/get_banks", async (req, res) => {
  res.json({ data: { Unit_bank, Magadal_bank } });
});

//! ----------------- nodemailer --------------------
app.use(express.static(path.join(__dirname, "./public")));
app.post("/authrityManagmentAPI/sendemail/statusMail", async (req, res) => {
  console.log(req.body);
  const { mail } = req.body;
  const { type } = req.body;
  const { requestID } = req.body;
  const { reportIDdb } = req.body;
  let temp = [];
  if (type == "הוסמך") {
    temp = await getEmilLusertype("3");
  }
  // const mailList = mail.map((m) => m.mail);
  const mailList = mail.concat(await temp);
  res.status(200).json("mailList");
  // console.log("statusMail - mailList:");
  // console.log(mailList);
  sendStatusMail(mailList, type, requestID, reportIDdb);
});
app.post(
  "/authrityManagmentAPI/sendemail/user1user2NewRequestMail",
  async (req, res) => {
    console.log(req.body);
    const mails = await getUser1user2Mails(req.body.professionId);
    // console.log("user1user2NewRequestMail - mails:");
    console.log(mails);
    const { requestID } = req.body;
    const { reportIDdb } = req.body;
    // const mailList = mail.map((m) => m.mail);
    res.status(200).json("mails");

    sendUser1user2NewRequestMail(mails, requestID, reportIDdb);
  }
);
app.post("/authrityManagmentAPI/sendemail/appointmentDateMail", (req, res) => {
  // console.log("sendemail/sourceHoli");
  console.log(req.body);
  // const { sourceHoli } = req.body;
  const { mail } = req.body;
  const { chosenDate } = req.body;
  const { requestID } = req.body;
  const { reportIDdb } = req.body;
  // const mailList = mail.map((m) => m.mail);
  res.status(200).send({
    status: "200",
    message: "appointmentDateMail - Mail Sent!",
  });
  sendAppointmentDateMail(mail, requestID, reportIDdb, chosenDate);
});
app.post("/authrityManagmentAPI/sendemail/forgetPassword", (req, res) => {
  console.log("sendemail/forgetPassword");
  console.log(req.body);
  // const { sourceHoli } = req.body;
  const { mail } = req.body;
  const { password } = req.body;
  // const mailList = mail.map((m) => m.mail);
  res.status(200).send({
    status: "200",
    message: "Mail Sent!",
  });
  sendEmailForgetPassword(mail, password);
});
//FIXME_ARMY -  - uncomand the  process.env.MAIL and process.env.MAIL_PASS lines (the working mail and pass in the army)
const transport = nodemailer.createTransport({
  service: "Outlook",
  // logger: true,
  // debug: true,
  // FIXME_ARMY - uncomand the host and the port, a copy from the given one in the manual
  // host: "",
  // port: ,
  auth: {
    // user: "mail@outlook.com",
    // user: "mail@outlook.com",
    user: process.env.MAIL,
    // pass: "pass",
    pass: process.env.MAIL_PASS,
  },
});

const sendStatusMail = (mail, type, requestID, reportIDdb) => {
  ejs.renderFile(
    __dirname + "/templates/status.ejs",
    { type, requestID, reportIDdb },
    (err, data) => {
      if (err) {
        console.log(err);
      } else {
        var mailOptions = {
          // from: "mail@outlook.com",
          from: process.env.MAIL,
          to: mail,
          subject: `עדכון סטאטוס לבקשה מספר: ${requestID}`,
          html: data,
          attachments: [
            {
              filename: "Logo.png",
              path: path.resolve(
                __dirname,
                "./image/AuthrityManagmentLogo.png"
              ),
              cid: "logo", //my mistake was putting "cid:logo@cid" here!
            },
          ],
          // text: type,
          // template: "index",
          // attachments: [
          //   { filename: "abc.jpg", path: path.resolve(__dirname, "./image/abc.jpg") },
          // ],
        };

        transport.sendMail(mailOptions, (error, info) => {
          if (error) {
            return console.log(error);
          }
          console.log("Message sent: %s", info.messageId);
        });
      }
    }
  );
};

const sendUser1user2NewRequestMail = (mails, requestID, reportIDdb) => {
  ejs.renderFile(
    __dirname + "/templates/user1user2NewRequest.ejs",
    { requestID, reportIDdb },
    (err, data) => {
      if (err) {
        console.log(err);
      } else {
        var mailOptions = {
          from: process.env.MAIL,
          to: mails,
          subject: `  נפתחה בקשה חדשה במערכת שמספרה: ${requestID}`,
          html: data,
          attachments: [
            {
              filename: "Logo.png",
              path: path.resolve(
                __dirname,
                "./image/AuthrityManagmentLogo.png"
              ),
              cid: "logo", //my mistake was putting "cid:logo@cid" here!
            },
          ],
          // text: type,
          // template: "index",
          // attachments: [
          //   { filename: "abc.jpg", path: path.resolve(__dirname, "./image/abc.jpg") },
          // ],
        };

        transport.sendMail(mailOptions, (error, info) => {
          if (error) {
            return console.log(error);
          }
          console.log("Message sent: %s", info.messageId);
        });
      }
    }
  );
};

const sendAppointmentDateMail = (mail, requestID, reportIDdb, chosenDate) => {
  ejs.renderFile(
    __dirname + "/templates/appointmentDate.ejs",
    { requestID, reportIDdb, chosenDate },
    (err, data) => {
      if (err) {
        console.log(err);
      } else {
        var mailOptions = {
          // from: "mail@outlook.com",
          from: process.env.MAIL,
          to: mail,
          subject: `עדכון תאריך הזימון לבקשה מספר: ${requestID}`,
          html: data,
          attachments: [
            {
              filename: "Logo.png",
              path: path.resolve(
                __dirname,
                "./image/AuthrityManagmentLogo.png"
              ),
              cid: "logo", //my mistake was putting "cid:logo@cid" here!
            },
          ],
          // text: type,
          // template: "index",
          // attachments: [
          //   { filename: "abc.jpg", path: path.resolve(__dirname, "./image/abc.jpg") },
          // ],
        };

        transport.sendMail(mailOptions, (error, info) => {
          if (error) {
            return console.log(error);
          }
          console.log("Message sent: %s", info.messageId);
        });
      }
    }
  );
};

const sendEmailForgetPassword = (mail, pass) => {
  ejs.renderFile(
    __dirname + "/templates/forgetPassword.ejs",
    { pass },
    (err, data) => {
      if (err) {
        console.log(err);
      } else {
        var mailOptions = {
          // from: "mail@outlook.com",
          from: process.env.MAIL,
          to: mail,
          subject: `מערכת ללקידום מקצועי - בקשת סיסמא`,
          html: data,
          attachments: [
            {
              filename: "Logo.png",
              path: path.resolve(
                __dirname,
                "./image/AuthrityManagmentLogo.png"
              ),
              cid: "logo", //my mistake was putting "cid:logo@cid" here!
            },
          ],
          // text: type,
          // template: "index",
          // attachments: [
          //   { filename: "abc.jpg", path: path.resolve(__dirname, "./image/abc.jpg") },
          // ],
        };

        transport.sendMail(mailOptions, (error, info) => {
          if (error) {
            return console.log(error);
          }
          console.log("Message sent: %s", info.messageId);
        });
      }
    }
  );
};
// ! -------------------------------------

if (process.env.NODE_ENV === "production") {
  //set static folder
  app.use(express.static("frontend/build"));
  app.get("*", (req, res) => {
    res.sendFile(path.resolve(__dirname, "frontend", "build", "index.html"));
  });
}

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});

//to run type: npm run devStart
