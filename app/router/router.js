const express = require("express");
const Router = express.Router;
var multer = require("multer");
const {
  verifyToken,
  verifyAdminRole,
} = require("../middlewares/authentication");
const { adminloginSchema } = require("../validator/validatator");
const { adminLogin } = require("../controllers/admin.controller");

const { errHandle } = require("../helpers/index");
const { routes } = require("../routes/routes");
const router = Router();
//admin related api's
router.post(routes.v1.admin.login, [adminloginSchema], errHandle(adminLogin));

module.exports = router;
