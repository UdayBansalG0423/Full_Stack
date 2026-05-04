const mongoose = require('mongoose');
const passportLocalMongoose = require('passport-local-mongoose');

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true,
        trim: true,
    },
    country: {
        type: String,
        required: true,
        trim: true,
    },
    dietaryPreference: {
        type: String,
        required: true,
        enum: ['Vegetarian', 'Vegan', 'Non-Vegetarian', 'Eggetarian', 'Gluten-Free'],
    },
});

userSchema.plugin(passportLocalMongoose);

const User = mongoose.model('User', userSchema);

module.exports = User;