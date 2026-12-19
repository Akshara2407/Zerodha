const {model} = require("mongoose");
const {OrdersSchemas} = require("../schemas/OrdersSchema");

const OrdersModel = new model("order", OrdersSchemas);

module.exports = {OrdersModel};