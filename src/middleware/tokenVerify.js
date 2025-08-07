const { sendResponse } = require("../utils/helper");
const jwt = require("jsonwebtoken");


module.exports.verifyToken = (req, res, next) => {
    const authtoken = req.headers["authorization"];
    if (!authtoken) {
      return res.status(401).send(sendResponse(false, null, "Token not found"));
    }
    const token = authtoken.split(" ")[1];
  
    jwt.verify(token, process.env.JWT_SECRET, (error, decoded) => {
      if (error) {
        return res.status(401).send(sendResponse(false, null, "Invalid token"));
      }
      req.user = decoded;
      next();
    });
  };