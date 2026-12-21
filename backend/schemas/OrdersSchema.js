const {Schema} = require("mongoose");

const OrdersSchemas = new Schema ({

    name: String,
    qty: Number,
    price: Number,
    mode: String,

     user: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    }

});

module.exports = {OrdersSchemas};